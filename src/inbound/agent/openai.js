import { logger } from '../../logger.js';
import { normalizeTipo } from './actions.js';
import { supportsCustomTemperature } from './config.js';
import {
  exigeRaciocinioNoneComTools,
  isErroRaciocinioComTools,
  marcarSemRaciocinioComTools,
  resolverModeloAgente,
} from './modelos.js';
import { extractActionsFromText } from './parseActions.js';
import { executeTool, buildToolDefinitions } from './tools.js';
import { shouldForceKnowledgeTool } from './knowledgeIntent.js';
import {
  KNOWLEDGE_REWRITE_PROMPT,
  looksLikeRawKnowledgeDump,
} from './knowledgePresentation.js';
import { searchKnowledge } from './rag.js';
import { removerDescricoesImagem } from './imageInput.js';

const HTTP_RESULT_MAX_CHARS = 12_000;

function buildHttpFollowUpMessage(results) {
  let payload = JSON.stringify(results, null, 2);
  if (payload.length > HTTP_RESULT_MAX_CHARS) {
    payload = `${payload.slice(0, HTTP_RESULT_MAX_CHARS)}\n...[truncado]`;
  }
  return [
    'Resultado da(s) requisição(ões) HTTP:',
    '```json',
    payload,
    '```',
    'Com base nesses dados, responda agora ao usuário de forma natural e útil.',
    'Use apenas informações presentes no JSON. Não invente.',
    'Não emita novamente [[acao:ferramenta-http]] para a mesma consulta.',
    'Não diga que "fez uma requisição/API" — fale só com as informações relevantes.',
  ].join('\n');
}

export async function runAgentChat({
  agentConfig,
  job,
  agente,
  systemPrompt,
  history,
  userMessage,
  signal,
}) {
  if (signal?.aborted) {
    const err = new Error('Aborted');
    err.name = 'AbortError';
    throw err;
  }

  const tools = buildToolDefinitions(job, agente);
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history,
    { role: 'user', content: userMessage },
  ];

  // Cache restrito a este turno: o RAG só é executado quando o modelo chama a
  // ferramenta e consultas idênticas não geram embeddings/buscas duplicadas.
  const knowledgeSearchCache = new Map();
  const searchKnowledgeOnDemand = (config, agenteId, question) => {
    const key = `${agenteId}:${String(question || '').trim().toLowerCase()}`;
    if (!knowledgeSearchCache.has(key)) {
      knowledgeSearchCache.set(key, searchKnowledge(config, agenteId, question));
    }
    return knowledgeSearchCache.get(key);
  };

  const model = resolverModeloAgente(agente.modelo);
  const toolsExecuted = [];
  // A descrição da imagem sempre cita "imagem", "cor", etc. — não pode forçar a busca no
  // conhecimento como se o contato tivesse perguntado sobre produto.
  const forceKnowledgeOnFirstRound = shouldForceKnowledgeTool(
    removerDescricoesImagem(job?.conversaId, userMessage),
    { products: agente?.produtos },
  );
  let totalTokens = 0;
  let knowledgeRewriteRequested = false;

  let rounds = 0;
  while (rounds < agentConfig.maxToolRounds) {
    if (signal?.aborted) {
      const err = new Error('Aborted');
      err.name = 'AbortError';
      throw err;
    }
    rounds += 1;

    const body = {
      model,
      messages,
    };

    if (supportsCustomTemperature(model)) {
      body.temperature = Number(agente.criatividade ?? 0.7);
    }

    if (tools.length) {
      body.tools = tools;
      if (exigeRaciocinioNoneComTools(model)) body.reasoning_effort = 'none';
    }
    if (knowledgeRewriteRequested && tools.length) {
      body.tool_choice = 'none';
    } else if (
      rounds === 1 &&
      forceKnowledgeOnFirstRound &&
      tools.some((tool) => tool.function?.name === 'consultar_conhecimento')
    ) {
      body.tool_choice = {
        type: 'function',
        function: { name: 'consultar_conhecimento' },
      };
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${agentConfig.openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal,
    });

    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      // Modelo novo que recusa tools com raciocínio: repete a rodada com
      // reasoning_effort 'none' em vez de deixar o cliente sem resposta.
      if (
        body.tools &&
        !body.reasoning_effort &&
        isErroRaciocinioComTools(json?.error?.message)
      ) {
        marcarSemRaciocinioComTools(model);
        logger.warn('Agente IA: modelo recusou tools com raciocínio — repetindo com reasoning_effort none', {
          model,
          agenteId: agente?.id ?? null,
          conversaId: job?.conversaId ?? null,
        });
        rounds -= 1;
        continue;
      }
      const error = new Error(json?.error?.message || 'Falha no chat OpenAI');
      error.code = json?.error?.code;
      error.status = response.status;
      throw error;
    }

    totalTokens += Number(json.usage?.total_tokens ?? 0);

    const choice = json.choices?.[0];
    const message = choice?.message;
    if (!message) throw new Error('OpenAI retornou resposta vazia');

    if (message.tool_calls?.length) {
      messages.push(message);

      const toolResults = await Promise.all(
        message.tool_calls.map(async (call) => {
          let args = {};
          try {
            args = JSON.parse(call.function?.arguments || '{}');
          } catch {
            args = {};
          }

          const toolName = call.function?.name;
          let toolResult;
          try {
            toolResult = await executeTool(toolName, args, {
              job,
              agente,
              agentConfig,
              searchKnowledge: searchKnowledgeOnDemand,
              history,
              userMessage,
            });
          } catch (error) {
            logger.warn('Falha em tool do agente', {
              tool: toolName,
              message: error.message,
            });
            toolResult = JSON.stringify({ success: false, error: error.message });
          }

          return { id: call.id, toolName, toolResult };
        }),
      );

      for (const item of toolResults) {
        if (item.toolName) toolsExecuted.push(item.toolName);
        messages.push({
          role: 'tool',
          tool_call_id: item.id,
          content: item.toolResult,
        });
      }
      continue;
    }

    const content = message.content?.trim() || '';

    // Se o modelo emitiu [[acao:ferramenta-http]] em vez da tool, executa e devolve
    // o resultado para ele responder com os dados (mesmo ciclo do tool_calls).
    const httpActions = extractActionsFromText(content).filter(
      (acao) => normalizeTipo(acao?.tipo) === 'ferramenta-http',
    );
    if (
      httpActions.length &&
      !toolsExecuted.includes('REQUISICAO_DINAMICA') &&
      rounds < agentConfig.maxToolRounds
    ) {
      messages.push({ role: 'assistant', content: message.content || content });

      const results = await Promise.all(
        httpActions.map(async (acao) => {
          try {
            const raw = await executeTool('REQUISICAO_DINAMICA', acao.dados || {}, {
              job,
              agente,
              agentConfig,
              searchKnowledge: searchKnowledgeOnDemand,
            });
            try {
              return JSON.parse(raw);
            } catch {
              return { success: false, error: 'Resposta HTTP inválida', raw };
            }
          } catch (error) {
            logger.warn('Falha ao executar HTTP via marcador [[acao:]]', {
              message: error.message,
            });
            return { success: false, error: error.message };
          }
        }),
      );

      toolsExecuted.push('REQUISICAO_DINAMICA');
      messages.push({
        role: 'user',
        content: buildHttpFollowUpMessage(results),
      });

      logger.info('HTTP via [[acao:]] — resultado devolvido ao agente', {
        conversaId: job?.conversaId,
        qtd: results.length,
      });
      continue;
    }

    if (
      toolsExecuted.includes('consultar_conhecimento') &&
      !knowledgeRewriteRequested &&
      looksLikeRawKnowledgeDump(content) &&
      rounds < agentConfig.maxToolRounds
    ) {
      messages.push({ role: 'assistant', content: message.content || content });
      messages.push({ role: 'system', content: KNOWLEDGE_REWRITE_PROMPT });
      knowledgeRewriteRequested = true;
      logger.info('Agente: resposta bruta do conhecimento enviada para reescrita', {
        conversaId: job?.conversaId,
      });
      continue;
    }

    return {
      content,
      toolsExecuted,
      totalTokens,
    };
  }

  throw new Error('Limite de rodadas de ferramentas do agente atingido');
}
