import {
  buildFieldResolver,
  extractVariableIndexes,
  findEmptyTemplateTextParameters,
  getComponentText,
  getTemplateVariaveisCampos,
  parseTemplateComponentes,
  resolveTemplatePayload,
} from '../../resolvePayload.js';
import { logger } from '../../logger.js';
import { supabase } from '../../supabase.js';
import { HttpError } from '../meta/httpError.js';
import { recuperarComponentesTemplate } from '../meta/templates.js';

/**
 * POST /enviar-template — envia um template da API Oficial a partir do chat/CRM.
 * Port do fluxo n8n: f_meta_preparar_envio_template → monta componentes →
 * Graph API → marca a mensagem como enviada em SAAS_Mensagens.
 */

const MEDIA_FORMATS = ['image', 'video', 'document'];

function buildHeaderParameter(type, link) {
  switch (String(type || 'image').toLowerCase()) {
    case 'video':
      return { type: 'video', video: { link } };
    case 'document':
      return { type: 'document', document: { link } };
    default:
      return { type: 'image', image: { link } };
  }
}

function buildButtonComponent(button) {
  if (!button || button.index == null) return null;
  const index = String(button.index);
  const type = String(button.type || '').toLowerCase();
  if (type === 'url') {
    return {
      type: 'button',
      sub_type: 'url',
      index,
      parameters: [{ type: 'text', text: String(button.payload ?? '') }],
    };
  }
  if (type === 'quick_reply') {
    return {
      type: 'button',
      sub_type: 'quick_reply',
      index,
      parameters: [{ type: 'payload', payload: String(button.payload ?? '') }],
    };
  }
  return null;
}

function linkHttp(value) {
  const link = String(value ?? '').trim();
  return /^https?:\/\//i.test(link) ? link : null;
}

/**
 * Link da mídia do cabeçalho (IMAGE/VIDEO/DOCUMENT). A Meta exige o parâmetro no envio
 * mesmo que a mídia tenha sido enviada na criação do template. Ordem: campo do contato
 * vinculado em variaveisCampos.header → mídia salva na tela de templates (headerMidia) →
 * link no próprio componente → exemplo cadastrado na Meta (header_handle).
 */
function resolveHeaderMediaLink(headerComponent, variaveisCampos, resolveField) {
  const headerMap = variaveisCampos.header;
  if (headerMap && typeof headerMap === 'object' && !Array.isArray(headerMap)) {
    const keys = Object.keys(headerMap).sort((a, b) => Number(a) - Number(b));
    const mapped = keys.length ? linkHttp(resolveField(headerMap[keys[0]])) : null;
    if (mapped) return mapped;
  }
  const candidates = [
    variaveisCampos.headerMidia?.link,
    headerComponent?.link,
    headerComponent?.url,
    headerComponent?.example?.header_url?.[0],
    headerComponent?.example?.header_handle?.[0],
  ];
  for (const candidate of candidates) {
    const link = linkHttp(candidate);
    if (link) return link;
  }
  return null;
}

/** Variáveis {{n}} do template sem campo vinculado em variaveisCampos. */
export function listarVariaveisSemVinculo(templateComponentes, templateVariaveisCampos) {
  const { components } = parseTemplateComponentes(templateComponentes);
  const variaveisCampos = getTemplateVariaveisCampos(templateComponentes, templateVariaveisCampos);
  const byType = (type) => components.find((c) => String(c?.type || '').toUpperCase() === type);
  const vinculado = (mapping, idx) => {
    const ref = mapping?.[String(idx)] ?? mapping?.[idx];
    return ref != null && String(ref).trim() !== '';
  };

  const faltando = [];
  for (const idx of extractVariableIndexes(getComponentText(byType('BODY')))) {
    if (!vinculado(variaveisCampos.body, idx)) faltando.push(`corpo {{${idx}}}`);
  }
  const header = byType('HEADER');
  if (String(header?.format || 'TEXT').toUpperCase() === 'TEXT') {
    for (const idx of extractVariableIndexes(getComponentText(header))) {
      if (!vinculado(variaveisCampos.header, idx)) faltando.push(`cabeçalho {{${idx}}}`);
    }
  }
  const buttonsMap = Array.isArray(variaveisCampos.buttons) ? variaveisCampos.buttons : [];
  (byType('BUTTONS')?.buttons || []).forEach((button, index) => {
    if (String(button?.type || '').toUpperCase() !== 'URL' || !/\{\{\d+\}\}/.test(button.url || '')) return;
    const item = buttonsMap.find((b) => Number(b?.index ?? b?.idx) === index);
    const ref = item?.campoPadrao ?? item?.fieldId ?? item?.idCampo ?? item?.campoId;
    if (ref == null || String(ref).trim() === '') faltando.push(`botão "${button.text || index + 1}"`);
  });
  return faltando;
}

/** Monta o payload da Graph API a partir do retorno de f_meta_preparar_envio_template. */
export function buildTemplatePayload(prep) {
  const { template, contato } = prep;
  const valoresCampos = Array.isArray(prep.valoresCampos) ? prep.valoresCampos : [];
  const camposPersonalizados = Array.isArray(prep.camposPersonalizados) ? prep.camposPersonalizados : [];

  const telefone = String(contato?.telefone || '').replace(/\D/g, '');
  if (!telefone) throw new HttpError('Contato sem telefone valido.', 400);

  const semVinculo = listarVariaveisSemVinculo(template.componentes, template.variaveisCampos);
  if (semVinculo.length) {
    throw new HttpError(
      `Template "${template.nome}" tem variável sem campo vinculado: ${semVinculo.join(', ')}. ` +
        'Vincule as variáveis em Configurações > Templates API Oficial.',
      400,
    );
  }

  const resolved = resolveTemplatePayload({
    templateComponentes: template.componentes,
    templateVariaveisCampos: template.variaveisCampos,
    contato,
    valoresCampos,
    camposPersonalizados,
  });

  const issues = findEmptyTemplateTextParameters({
    payload: resolved,
    templateComponentes: template.componentes,
  });
  if (issues.length) {
    const resumo = issues
      .map((i) => (i.component === 'button' ? `botão URL ${i.position}` : `${i.component} {{${i.variable}}}`))
      .join(', ');
    throw new HttpError(`Variável do template sem valor para este contato: ${resumo}`, 400);
  }

  const { components } = parseTemplateComponentes(template.componentes);
  const headerComponent = components.find((c) => String(c?.type || '').toUpperCase() === 'HEADER');
  const headerFormat = String(headerComponent?.format || '').toLowerCase();

  const metaComponents = [];
  if (MEDIA_FORMATS.includes(headerFormat)) {
    const resolveField = buildFieldResolver({
      contato,
      valoresPorCampo: new Map(valoresCampos.map((row) => [Number(row.idCampo), row.valor])),
      camposPorId: new Map(camposPersonalizados.map((row) => [Number(row.id), row])),
    });
    const variaveisCampos = getTemplateVariaveisCampos(template.componentes, template.variaveisCampos);
    const link = resolveHeaderMediaLink(headerComponent, variaveisCampos, resolveField);
    if (!link) {
      throw new HttpError(
        `Template "${template.nome}" tem cabeçalho de ${headerFormat} sem mídia cadastrada. ` +
          'Anexe a mídia do cabeçalho em Configurações > Templates API Oficial.',
        400,
      );
    }
    metaComponents.push({ type: 'header', parameters: [buildHeaderParameter(headerFormat, link)] });
  } else if (resolved.header?.type === 'text' && resolved.header?.text != null) {
    metaComponents.push({
      type: 'header',
      parameters: [{ type: 'text', text: String(resolved.header.text) }],
    });
  }

  if (resolved.body.length > 0) {
    metaComponents.push({
      type: 'body',
      parameters: resolved.body.map((text) => ({ type: 'text', text: String(text ?? '') })),
    });
  }

  for (const button of resolved.buttons) {
    const component = buildButtonComponent(button);
    if (component) metaComponents.push(component);
  }

  return {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: telefone,
    type: 'template',
    template: {
      name: template.nome,
      language: { code: template.idioma || 'pt_BR' },
      ...(metaComponents.length > 0 ? { components: metaComponents } : {}),
    },
  };
}

/** Texto do erro da Graph API, com o código (ex.: "(#132012) ... — detalhes"). */
export function mensagemErroMeta(metaRes, status) {
  const err = metaRes?.error;
  if (!err) return `Meta respondeu ${status}`;
  const base = err.error_user_msg || err.message || `Meta respondeu ${status}`;
  const codigo = err.code != null && !String(base).includes(`#${err.code}`) ? `(#${err.code}) ` : '';
  const detalhes = err.error_data?.details;
  return `${codigo}${base}${detalhes && !String(base).includes(detalhes) ? ` — ${detalhes}` : ''}`;
}

/** Confere se a conexão e o contato do envio pertencem à conta de quem chamou. */
export async function verificarDonoTemplate(body, contaId) {
  const [conexao, contato] = await Promise.all([
    supabase.from('SAAS_Conexões').select('contaId').eq('id', body.idConexao).maybeSingle(),
    supabase.from('SAAS_Contatos').select('contaId').eq('id', body.idContato).maybeSingle(),
  ]);
  if (conexao.error || contato.error) {
    throw new HttpError(`Erro ao validar envio: ${(conexao.error || contato.error).message}`, 500);
  }
  if (!conexao.data || !contato.data) throw new HttpError('Conexão ou contato não encontrado.', 404);
  if (conexao.data.contaId !== contaId || contato.data.contaId !== contaId) {
    throw new HttpError('Conexão ou contato de outra conta.', 403);
  }
}

/**
 * Marca a mensagem do chat como falha, com o motivo. A coluna metaErro é opcional
 * (instalações antigas não têm): sem ela fica só metaStatus = 'failed'.
 */
async function registrarFalhaMensagem(idMensagem, motivo) {
  if (!idMensagem) return;
  const base = { enviada: false, metaStatus: 'failed' };
  const { error } = await supabase
    .from('SAAS_Mensagens')
    .update({ ...base, metaErro: String(motivo || '').slice(0, 1000) })
    .eq('id', idMensagem);
  if (!error) return;
  if (/metaErro/.test(error.message || '') || error.code === 'PGRST204' || error.code === '42703') {
    await supabase.from('SAAS_Mensagens').update(base).eq('id', idMensagem);
  } else {
    logger.warn('[enviar-template] falha ao registrar erro na mensagem', { idMensagem, error: error.message });
  }
}

export async function enviarTemplate(body, { graphVersion }) {
  const { data: prep, error } = await supabase.rpc('f_hub_meta_preparar_envio_template', {
    p_body: body ?? {},
  });
  if (error) throw new HttpError(`Erro ao preparar template: ${error.message}`, 500);
  if (!prep?.ok) throw new HttpError(prep?.error || 'Falha ao preparar dados do template.', 400);

  let payload;
  try {
    if (!parseTemplateComponentes(prep.template.componentes).components.length) {
      // Template sem estrutura salva (ex.: sincronizado por versão antiga): busca na Meta e grava.
      const componentes = await recuperarComponentesTemplate({
        templateId: prep.template.id,
        conexaoId: prep.conexao.id,
        nome: prep.template.nome,
        idioma: prep.template.idioma,
        componentesAtuais: prep.template.componentes,
        metaGraphApiVersion: graphVersion,
      });
      prep.template = { ...prep.template, componentes };
    }
    payload = buildTemplatePayload(prep);
  } catch (err) {
    await registrarFalhaMensagem(prep.idMensagem, err.message);
    throw err;
  }

  const res = await fetch(
    `https://graph.facebook.com/${graphVersion}/${prep.conexao.phone_number_id}/messages`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${prep.conexao.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    },
  );
  const metaRes = await res.json().catch(() => ({}));
  if (!res.ok || metaRes.error) {
    const message = mensagemErroMeta(metaRes, res.status);
    logger.warn('[enviar-template] Meta recusou', {
      idMensagem: prep.idMensagem,
      template: prep.template.nome,
      code: metaRes.error?.code ?? null,
      message,
    });
    await registrarFalhaMensagem(prep.idMensagem, message);
    throw new HttpError(message, 502);
  }

  const metaMessageId = metaRes.messages?.[0]?.id || null;
  if (!metaMessageId) {
    await registrarFalhaMensagem(prep.idMensagem, 'Meta nao retornou message id.');
    throw new HttpError('Meta nao retornou message id.', 502);
  }

  const { error: updError } = await supabase
    .from('SAAS_Mensagens')
    .update({
      enviada: true,
      tipoMensagem: 'conversation',
      metaMessageId,
      metaStatus: 'sent',
    })
    .eq('id', prep.idMensagem);
  if (updError) throw new HttpError(`Template enviado, mas falhou ao salvar: ${updError.message}`, 500);

  return { ok: true, idMensagem: prep.idMensagem, metaMessageId, metaStatus: 'sent' };
}
