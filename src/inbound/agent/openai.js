import { logger } from '../../logger.js';
import { normalizeTipo } from './actions.js';
import { supportsCustomTemperature } from './config.js';
import { resolverModeloAgente } from './modelos.js';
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

/**
 * Tool no formato da Responses API: o `function` do chat/completions vira campos
 * do próprio item. strict: false mantém os schemas atuais (no modo estrito todo
 * parâmetro teria de ser obrigatório).
 */
export function toolParaResponses(tool) {
  if (tool?.type !== 'function' || !tool.function) return tool;
  const { name, description, parameters } = tool.function;
  return {
    type: 'function',
    name,
    ...(description ? { description } : {}),
    parameters: parameters || { type: 'object', properties: {} },
    strict: false,
  };
}

/** Texto final de uma resposta da Responses API (itens `message` → `output_text`). */
export function textoDaResposta(json) {
  return (json?.output || [])
    .filter((item) => item?.type === 'message')
    .flatMap((item) => item.content || [])
    .filter((parte) => parte?.type === 'output_text' && typeof parte.text === 'string')
    .map((parte) => parte.text)
    .join('');
}

/** Chamadas de função pedidas pelo modelo nesta rodada. */
export function chamadasDeFuncao(json) {
  return (json?.output || []).filter((item) => item?.type === 'function_call');
}

/**
 * Itens da resposta a devolver no `input` da rodada seguinte. Com store: false,
 * o raciocínio volta cifrado (reasoning.encrypted_content) e o modelo continua
 * de onde parou depois da ferramenta; `id` de mensagem/raciocínio não é guardado
 * pela OpenAI, então não vai junto.
 */
export function itensParaProximaRodada(json) {
  return (json?.output || [])
    .filter((item) => ['reasoning', 'function_call', 'message'].includes(item?.type))
    .map((item) => {
      if (item.type === 'function_call') {
        return {
          type: 'function_call',
          call_id: item.call_id,
          name: item.name,
          arguments: item.arguments ?? '{}',
        };
      }
      if (item.type === 'reasoning') {
        const { id, status, ...resto } = item;
        return resto;
      }
      return { role: 'assistant', content: textoDaResposta({ output: [item] }) };
    });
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

  // Responses API (/v1/responses): nos modelos GPT-6 o chat/completions só aceita
  // tools sem raciocínio — aqui o modelo usa ferramentas raciocinando.
  const tools = buildToolDefinitions(job, agente).map(toolParaResponses);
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
      input: messages,
      store: false,
    };
    // Modelos de raciocínio (os mesmos que não aceitam temperatura).
    if (!supportsCustomTemperature(model)) body.include = ['reasoning.encrypted_content'];

    if (supportsCustomTemperature(model)) {
      body.temperature = Number(agente.criatividade ?? 0.7);
    }

    if (tools.length) {
      body.tools = tools;
    }
    if (knowledgeRewriteRequested && tools.length) {
      body.tool_choice = 'none';
    } else if (
      rounds === 1 &&
      forceKnowledgeOnFirstRound &&
      tools.some((tool) => tool.name === 'consultar_conhecimento')
    ) {
      body.tool_choice = { type: 'function', name: 'consultar_conhecimento' };
    }

    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${agentConfig.openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal,
    });

    const json = await response.json().catch(() => ({}));
    if (!response.ok || json?.status === 'failed') {
      const error = new Error(json?.error?.message || 'Falha no chat OpenAI');
      error.code = json?.error?.code;
      error.status = response.status;
      throw error;
    }

    totalTokens += Number(json.usage?.total_tokens ?? 0);

    const calls = chamadasDeFuncao(json);
    if (calls.length) {
      messages.push(...itensParaProximaRodada(json));

      const toolResults = await Promise.all(
        calls.map(async (call) => {
          let args = {};
          try {
            args = JSON.parse(call.arguments || '{}');
          } catch {
            args = {};
          }

          const toolName = call.name;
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

          return { id: call.call_id, toolName, toolResult };
        }),
      );

      for (const item of toolResults) {
        if (item.toolName) toolsExecuted.push(item.toolName);
        messages.push({
          type: 'function_call_output',
          call_id: item.id,
          output: typeof item.toolResult === 'string' ? item.toolResult : JSON.stringify(item.toolResult ?? ''),
        });
      }
      continue;
    }

    const rawContent = textoDaResposta(json);
    if (!rawContent.trim() && json?.status === 'incomplete') {
      throw new Error(`OpenAI interrompeu a resposta (${json?.incomplete_details?.reason || 'incompleta'})`);
    }
    const message = { content: rawContent };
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
