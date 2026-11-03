import { config } from './config.js';
import { logger } from './logger.js';
import { buildTemplateChatPreview } from './chatMessage.js';
import {
  MetaApiError,
  isRecipientPhoneError,
  isSenderNotRegisteredError,
  sendTemplateMessage,
  sendWithRetries,
} from './meta.js';
import {
  formatPhoneForLog,
  getPhoneCandidatesForMeta,
  getPhoneCandidatesForValidatedContact,
  normalizePhone,
} from './phone.js';
import { buildMetaTemplateMessage, buildTemplateComponents } from './template.js';
import {
  resolveTemplatePayload,
  parseTemplateComponentes,
  extractVariableIndexes,
  getComponentText,
  assertTemplateTextParameters,
} from './resolvePayload.js';
import {
  assertContaAtiva,
  claimDetail,
  ContaBloqueadaError,
  fetchCamposPersonalizados,
  fetchConexao,
  fetchContato,
  fetchContatoValoresCampos,
  fetchDisparo,
  fetchActiveDisparoIds,
  fetchPendingDetails,
  fetchTemplateMeta,
  isDisparoEligible,
  markDetailFailed,
  markDetailSent,
  releaseDetail,
  registrarEnvioCobranca,
  saveTemplateMessageToChat,
} from './supabase.js';

const MSG_CONTATO_INEXISTENTE = 'Contato inexistente';
const MSG_VARIAVEL_TEMPLATE_VAZIA = 'Variável do template sem valor';
const MSG_REMETENTE_NAO_REGISTRADO =
  'Número da conexão não registrado na Meta (status Pendente). Reconecte a conexão API Oficial.';

function parseRespostaHttp(raw) {
  if (raw == null) return {};
  if (typeof raw === 'object') return raw;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) || {};
    } catch {
      return {};
    }
  }
  return {};
}

function mergeRespostaHttpForSent(previous, resultBody, { phoneUsed, phoneOriginal }) {
  const prev = parseRespostaHttp(previous);
  const metaMessageId = resultBody?.messages?.[0]?.id ?? prev.metaMessageId ?? null;
  const merged = {
    ...prev,
    ...resultBody,
    metaMessageId,
    _phoneUsed: phoneUsed,
    _phoneOriginal: phoneOriginal,
  };

  // Preserva flags do retry via webhook (131026); sem isso o detalhe reentra em pending para sempre.
  if (prev._webhookPhoneRetry === true) {
    merged._webhookPhoneRetry = true;
    merged._phoneUsedBeforeRetry = prev._phoneUsedBeforeRetry ?? prev._phoneUsed ?? null;
    merged._phoneOverride = prev._phoneOverride ?? null;
    merged._webhookFailedAt = prev._webhookFailedAt ?? null;
    merged._webhookFailedWamid = prev._webhookFailedWamid ?? null;
  }

  return merged;
}

function isWebhookPhoneRetryResend(respostaHttp) {
  const prev = parseRespostaHttp(respostaHttp);
  return prev._webhookPhoneRetry === true || Boolean(normalizePhone(prev._phoneOverride));
}

function formatDispatchError(error) {
  if (!(error instanceof MetaApiError)) return error.message;
  if (isSenderNotRegisteredError(error)) return MSG_REMETENTE_NAO_REGISTRADO;

  const details = String(error.body?.error?.error_data?.details || '');
  if (details.includes('missing text value')) {
    return MSG_VARIAVEL_TEMPLATE_VAZIA;
  }

  return error.message;
}

export function createWorker() {
  let running = false;
  let stopped = false;
  let loopPromise = null;

  const stats = {
    processed: 0,
    sent: 0,
    failed: 0,
    skipped: 0,
    lastActivityAt: null,
    lastError: null,
    lastIdleReason: null,
    lastEligibleDisparoIds: null,
  };

  async function start() {
    if (running) return;
    running = true;
    stopped = false;
    logger.info('Worker iniciado', {
      sendIntervalMs: config.sendIntervalMs,
      pollIdleMs: config.pollIdleMs,
      maxRetries: config.maxRetries,
      metaGraphApiVersion: config.metaGraphApiVersion,
    });
    loopPromise = runLoop();
  }

  async function stop() {
    stopped = true;
    if (loopPromise) await loopPromise;
    running = false;
    logger.info('Worker parado');
  }

  function getStats() {
    return { ...stats, running };
  }

  async function runLoop() {
    while (!stopped) {
      try {
        const didWork = await processNext();
        stats.lastActivityAt = new Date().toISOString();
        if (!didWork) {
          await sleep(config.pollIdleMs);
        }
      } catch (error) {
        stats.lastError = error.message;
        logger.error('Erro no loop do worker', { message: error.message, stack: error.stack });
        await sleep(config.pollIdleMs);
      }
    }
  }

  async function processNext() {
    const disparoIds = await fetchActiveDisparoIds();
    if (!disparoIds.length) {
      stats.lastIdleReason = 'sem_disparos_apioficial_elegiveis';
      stats.lastEligibleDisparoIds = null;
      return false;
    }

    const candidates = await fetchPendingDetails(disparoIds, 1);
    if (!candidates.length) {
      stats.lastIdleReason = 'sem_detalhes_pending_na_janela';
      stats.lastEligibleDisparoIds = disparoIds.slice(0, 20);
      return false;
    }

    stats.lastIdleReason = null;
    stats.lastEligibleDisparoIds = null;

    const candidate = candidates[0];
    if (stopped) return true;

    const claimed = await claimDetail(candidate.id);
    if (!claimed) return false;

    await processClaimedDetail(claimed);
    await sleep(config.sendIntervalMs);
    return true;
  }

  async function processClaimedDetail(detail) {
    stats.processed += 1;

    try {
      const disparo = await fetchDisparo(detail.idDisparo);
      if (!isDisparoEligible(disparo)) {
        await releaseDetail(detail.id);
        stats.skipped += 1;
        logger.info('Detalhe liberado — disparo inativo, expirado, não é apioficial ou agendado no futuro', {
          detailId: detail.id,
          disparoId: detail.idDisparo,
          tipoDisparo: disparo?.TipoDisparo ?? null,
          statusDisparo: disparo?.StatusDisparo ?? null,
        });
        return;
      }

      await assertContaAtiva(disparo.contaId);

      const result = await sendDetail(detail);

      const metaMessageId = result.body?.messages?.[0]?.id ?? null;
      const respostaHttpMerged = mergeRespostaHttpForSent(detail.respostaHttp, result.body, {
        phoneUsed: result.phoneUsed,
        phoneOriginal: result.phoneOriginal,
      });

      await markDetailSent(detail.id, {
        statusHttp: result.status,
        respostaHttp: respostaHttpMerged,
      });
      if (metaMessageId) {
        try {
          await registrarEnvioCobranca({
            wamid: metaMessageId,
            conexaoId: detail.idConexao,
            contaId: result.contaId,
            telefone: result.phoneUsed,
            disparoId: detail.idDisparo,
            detalheId: detail.id,
            categoriaTemplate: result.categoriaTemplate,
          });
        } catch (cobrancaError) {
          logger.warn('Disparo enviado, mas falhou ao registrar custo', {
            detailId: detail.id,
            message: cobrancaError.message,
          });
        }
      }
      const mostrarMensagem = disparo?.mostrarMensagem !== false;
      const salvarNoChat = !isWebhookPhoneRetryResend(detail.respostaHttp);
      if (metaMessageId && result.chat && mostrarMensagem && salvarNoChat) {
        try {
          const chatResult = await saveTemplateMessageToChat({
            conexaoId: detail.idConexao,
            contaId: result.contaId,
            // Sempre o telefone do contato no banco — phoneUsed pode ser variante com/sem 9 só para a Meta.
            telefone: result.phoneOriginal || result.phoneUsed,
            mensagem: result.chat.mensagem,
            tipoMensagem: result.chat.tipoMensagem,
            metaMessageId,
            arquivoUrl: result.chat.arquivoUrl,
            nomeContato: result.nomeContato,
          });
          logger.info('Template salvo no chat', {
            detailId: detail.id,
            conversaId: chatResult?.conversaId ?? null,
            mensagemId: chatResult?.mensagemId ?? null,
            tipoMensagem: result.chat.tipoMensagem,
          });
        } catch (chatError) {
          logger.warn('Disparo enviado, mas falhou ao salvar no chat', {
            detailId: detail.id,
            message: chatError.message,
          });
        }
      } else if (metaMessageId && result.chat && mostrarMensagem && !salvarNoChat) {
        logger.info('Reenvio webhook (telefone alternativo): mensagem não duplicada no chat', {
          detailId: detail.id,
          disparoId: detail.idDisparo,
          metaMessageId,
        });
      } else if (metaMessageId && result.chat && !mostrarMensagem) {
        logger.info('Mensagem do disparo não salva no chat (mostrarMensagem=false)', {
          detailId: detail.id,
          disparoId: detail.idDisparo,
        });
      }

      stats.sent += 1;
      logger.info('Mensagem enviada', {
        detailId: detail.id,
        disparoId: detail.idDisparo,
        metaMessageId,
        telefone: formatPhoneForLog(result.phoneUsed),
      });
    } catch (error) {
      if (error instanceof ContaBloqueadaError) {
        await releaseDetail(detail.id);
        stats.skipped += 1;
        logger.info('Detalhe liberado — conta bloqueada', {
          detailId: detail.id,
          disparoId: detail.idDisparo,
          contaId: error.contaId,
        });
        return;
      }

      stats.failed += 1;
      stats.lastError = error.message;

      const statusHttp = error instanceof MetaApiError ? error.status : null;
      const respostaHttp = error instanceof MetaApiError ? error.body : null;

      // Número sem WhatsApp / inválido (erro de destinatário da Meta, após tentar
      // as variantes com/sem 9): salva como "Contato inexistente".
      const contatoInexistente = isRecipientPhoneError(error);
      const mensagemErro = contatoInexistente ? MSG_CONTATO_INEXISTENTE : formatDispatchError(error);

      await markDetailFailed(detail.id, {
        statusHttp,
        mensagemErro,
        respostaHttp: {
          ...parseRespostaHttp(detail.respostaHttp),
          ...(respostaHttp ?? {}),
        },
      });

      logger.error('Falha ao enviar mensagem', {
        detailId: detail.id,
        disparoId: detail.idDisparo,
        message: error.message,
        mensagemErro,
        contatoInexistente,
        statusHttp,
        metaErrorCode: error instanceof MetaApiError ? error.body?.error?.code ?? null : null,
        metaErrorDetails: error instanceof MetaApiError ? error.body?.error?.error_data?.details ?? null : null,
      });
    }
  }

  return { start, stop, getStats };
}

async function sendDetail(detail) {
  if (!detail.idConexao) {
    throw new Error('Detalhe sem idConexao');
  }

  const templateId = Number.parseInt(String(detail.Mensagem ?? '').trim(), 10);
  if (!Number.isFinite(templateId)) {
    throw new Error(`Mensagem deve conter o id numérico do template (recebido: ${detail.Mensagem})`);
  }

  const contato = await fetchContato(detail.idContato);
  const [conexao, template, valoresCampos, camposPersonalizados] = await Promise.all([
    fetchConexao(detail.idConexao),
    fetchTemplateMeta(templateId),
    fetchContatoValoresCampos(detail.idContato),
    contato?.contaId ? fetchCamposPersonalizados(contato.contaId) : Promise.resolve([]),
  ]);

  if (!conexao) throw new Error(`Conexão ${detail.idConexao} não encontrada`);
  if (!conexao.apiOficial) throw new Error(`Conexão ${detail.idConexao} não é API Oficial`);
  if (!conexao.access_token || !conexao.phone_number_id) {
    throw new Error(`Conexão ${detail.idConexao} sem access_token ou phone_number_id`);
  }

  if (!contato) throw new Error(`Contato ${detail.idContato} não encontrado`);

  if (!template) throw new Error(`Template ${templateId} não encontrado em SAAS_Templates_Meta`);
  if (!template.nome) throw new Error(`Template ${templateId} sem nome`);

  // A Cloud API da Meta não expõe verificação de existência de número (o antigo
  // /contacts era da API On-Premises, descontinuada). Como as ferramentas de API
  // Oficial, apenas normalizamos DDI/DDD e enviamos, tentando as variantes com/sem
  // o 9 (BR). Números sem WhatsApp voltam como erro de destinatário no envio.
  const contatoEnvio = contato;

  const { candidates: phoneCandidates, resolution: phoneResolution } = getPhoneCandidatesForDetail(
    contatoEnvio.telefone,
    detail.respostaHttp,
    contato.validado === true,
  );
  if (!phoneCandidates.length) {
    throw new Error(`Telefone inválido para contato ${detail.idContato}`);
  }

  if (phoneResolution && phoneResolution.phone !== phoneResolution.original) {
    logger.info('Telefone BR ajustado antes do envio', {
      contatoId: detail.idContato,
      original: phoneResolution.original,
      enviando: phoneResolution.phone,
      acao: phoneResolution.action,
    });
  }

  if (phoneResolution?.action === 'webhook-retry') {
    logger.info('Reenvio após webhook failed (131026) com telefone alternativo', {
      detailId: detail.id,
      telefoneAnterior: detail.respostaHttp?._phoneUsedBeforeRetry ?? null,
      telefoneOverride: phoneResolution.phone,
    });
  }

  const payload = resolveTemplatePayload({
    templateComponentes: template.componentes,
    templateVariaveisCampos: template.variaveisCampos,
    contato: contatoEnvio,
    valoresCampos,
    camposPersonalizados,
  });

  const { components: templateParts } = parseTemplateComponentes(template.componentes);
  const bodyComponent = templateParts.find((c) => String(c?.type || '').toUpperCase() === 'BODY');
  const headerComponent = templateParts.find((c) => String(c?.type || '').toUpperCase() === 'HEADER');
  const requiredBodyVars = extractVariableIndexes(getComponentText(bodyComponent));
  if (requiredBodyVars.length > 0 && (!payload.body || payload.body.length < requiredBodyVars.length)) {
    throw new Error(
      `Template exige ${requiredBodyVars.length} variável(is) no body; variaveisCampos resolveu ${payload.body?.length ?? 0}`,
    );
  }

  const headerFormat = String(headerComponent?.format || '').toLowerCase();
  if (['image', 'video', 'document'].includes(headerFormat) && !String(detail.KeyRedis || '').trim()) {
    throw new Error(
      `Template exige mídia no header (${headerFormat}) mas KeyRedis está vazio no detalhe ${detail.id}`,
    );
  }

  const headerIndexes = extractVariableIndexes(getComponentText(headerComponent));
  if (headerFormat === 'text' && headerIndexes.length > 0) {
    const headerValue = payload.header?.text;
    if (headerValue == null || String(headerValue).trim() === '') {
      throw new Error(
        `Template exige variável no header de texto; variaveisCampos não resolveu valor para o detalhe ${detail.id}`,
      );
    }
  }

  assertTemplateTextParameters(payload, template.componentes);

  const components = buildTemplateComponents(payload, detail.KeyRedis);
  const chat = buildTemplateChatPreview(template.componentes, payload, detail.KeyRedis, template.nome);
  if (!chat.mensagem || chat.usadoFallbackNome) {
    logger.warn('Preview do template sem BODY.text em SAAS_Templates_Meta.componentes', {
      detailId: detail.id,
      templateId,
      templateNome: template.nome,
      componentesVazios: templateParts.length === 0,
      mensagemPreview: chat.mensagem,
    });
  }
  const contaId = conexao.contaId || contatoEnvio.contaId;
  if (!contaId) {
    throw new Error(`Conta não encontrada para conexão ${detail.idConexao} / contato ${detail.idContato}`);
  }
  await assertContaAtiva(contaId);

  let lastError;
  for (let i = 0; i < phoneCandidates.length; i += 1) {
    const phone = phoneCandidates[i];
    const metaPayload = buildMetaTemplateMessage({
      phone,
      templateName: template.nome,
      language: template.idioma,
      components,
    });

    try {
      const result = await sendWithRetries(
        () =>
          sendTemplateMessage({
            phoneNumberId: conexao.phone_number_id,
            accessToken: conexao.access_token,
            payload: metaPayload,
          }),
        { maxRetries: config.maxRetries },
      );

      if (i > 0) {
        logger.info('Enviado com variante alternativa de telefone', {
          detailId: detail.id,
          tentativa: phoneCandidates[0],
          usado: phone,
        });
      }

      return {
        ...result,
        phoneUsed: phone,
        phoneOriginal: phoneResolution?.original ?? normalizePhone(contatoEnvio.telefone),
        phoneVariantIndex: i,
        chat,
        contaId,
        categoriaTemplate: template.categoria ?? null,
        nomeContato: contatoEnvio.nome ?? null,
      };
    } catch (error) {
      lastError = error;
      const hasAlternate = i < phoneCandidates.length - 1;
      if (hasAlternate && isRecipientPhoneError(error)) {
        logger.warn('Falha no telefone, tentando variante BR (nono dígito)', {
          detailId: detail.id,
          telefoneEnviado: phone,
          telefoneLegivel: formatPhoneForLog(phone),
          message: error.message,
          proximoEnviado: phoneCandidates[i + 1],
          proximoLegivel: formatPhoneForLog(phoneCandidates[i + 1]),
          metaErrorDetails: error.body?.error?.error_data?.details ?? null,
        });
        continue;
      }
      throw error;
    }
  }

  throw lastError ?? new Error('Falha ao enviar: nenhuma variante de telefone funcionou');
}

function getPhoneCandidatesForDetail(rawPhone, respostaHttp, contatoValidado = false) {
  // Contato validado é imutável, inclusive em reenvio originado por webhook.
  if (contatoValidado) {
    return getPhoneCandidatesForValidatedContact(rawPhone);
  }

  const override = normalizePhone(respostaHttp?._phoneOverride);
  if (override) {
    return {
      candidates: [override],
      resolution: {
        phone: override,
        action: 'webhook-retry',
        original: normalizePhone(respostaHttp?._phoneUsedBeforeRetry ?? rawPhone),
      },
    };
  }

  return getPhoneCandidatesForMeta(rawPhone);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
