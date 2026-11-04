import {
  deleteTemplateMetaRow,
  fetchConexaoApiOficialById,
  fetchTemplateMeta,
  insertTemplateMeta,
} from '../../supabase.js';
import { parseTemplateComponentes } from '../../resolvePayload.js';
import { supabase } from '../../supabase.js';
import { metaDelete, metaGet, metaPost } from './graph.js';
import { HttpError } from './httpError.js';
import { prepareTemplateComponentsForMeta } from './templateMedia.js';

const VALID_CATEGORIES = ['MARKETING', 'UTILITY', 'AUTHENTICATION'];

const TEMPLATE_LIST_FIELDS =
  'id,name,language,status,category,components,rejected_reason,quality_score';
const TEMPLATE_PAGE_LIMIT = 100;

function buildVariaveisCampos(body) {
  const fromBody =
    body?.variaveisCampos && typeof body.variaveisCampos === 'object' ? body.variaveisCampos : {};

  const variaveisCampos = {
    body: fromBody.body ?? {},
    header: fromBody.header ?? {},
    buttons: Array.isArray(fromBody.buttons) ? fromBody.buttons : [],
  };

  const headerMidia = body?.headerMidia ?? fromBody.headerMidia;
  if (headerMidia && typeof headerMidia === 'object') {
    variaveisCampos.headerMidia = headerMidia;
  }

  return variaveisCampos;
}

function buildComponentesSalvar(body, components) {
  return {
    componentes: components,
    variaveisCampos: buildVariaveisCampos(body),
  };
}

function assertConexaoApiOficial(conexao) {
  if (!conexao?.access_token || !conexao?.waba_id) {
    throw new HttpError('Conexao nao encontrada em SAAS_Conexoes.');
  }
  if (!conexao.apiOficial) {
    throw new HttpError('Conexao nao e API Oficial.');
  }
}

/**
 * Grava o id da Meta no template recém-criado. O status da resposta só entra se o
 * webhook ainda não tiver trazido um (continua PENDING).
 */
async function atualizarTemplateCriado(templateId, metaRes) {
  const metaTemplateId = metaRes?.id ? String(metaRes.id) : null;
  if (metaTemplateId) {
    await supabase.from('SAAS_Templates_Meta').update({ metaTemplateId }).eq('id', templateId);
  }
  if (metaRes?.status && metaRes.status !== 'PENDING') {
    await supabase
      .from('SAAS_Templates_Meta')
      .update({ status: metaRes.status })
      .eq('id', templateId)
      .eq('status', 'PENDING');
  }
  const { data } = await supabase.from('SAAS_Templates_Meta').select('status').eq('id', templateId).maybeSingle();
  return data ?? {};
}

export async function handleCreateTemplate(body, { metaGraphApiVersion }) {
  const conexaoId = body.conexaoId || body.conexao_id;
  const name = body.name;
  const language = body.language || 'pt_BR';
  const category = body.category || 'MARKETING';
  const components = body.components;

  if (!conexaoId) throw new HttpError('Campo conexaoId obrigatorio.');
  if (!name || typeof name !== 'string') throw new HttpError('Campo name obrigatorio.');
  if (!Array.isArray(components) || !components.length) {
    throw new HttpError('Campo components obrigatorio (array).');
  }
  if (!VALID_CATEGORIES.includes(category)) {
    throw new HttpError('category deve ser MARKETING, UTILITY ou AUTHENTICATION.');
  }

  const conexao = await fetchConexaoApiOficialById(conexaoId);
  assertConexaoApiOficial(conexao);

  const metaComponents = await prepareTemplateComponentsForMeta({
    body,
    components,
    accessToken: conexao.access_token,
    metaGraphApiVersion,
  });

  // Grava antes de mandar à Meta: o webhook de status (às vezes instantâneo) só
  // atualiza templates que já existem no banco — não cria template vindo da Meta.
  const row = await insertTemplateMeta({
    conexaoId,
    wabaId: conexao.waba_id,
    nome: name,
    idioma: language,
    categoria: category,
    status: 'PENDING',
    componentes: buildComponentesSalvar(body, components),
    variaveisCampos: buildVariaveisCampos(body),
  });

  let metaRes;
  try {
    metaRes = await metaPost({
      version: metaGraphApiVersion,
      path: `${conexao.waba_id}/message_templates`,
      accessToken: conexao.access_token,
      body: { name, language, category, components: metaComponents },
    });
  } catch (error) {
    await deleteTemplateMetaRow(row.id).catch(() => {});
    throw error;
  }

  const final = await atualizarTemplateCriado(row.id, metaRes);

  return {
    ok: true,
    templateId: row.id || null,
    conexaoId,
    nome: name,
    idioma: language,
    categoria: category,
    status: final.status || metaRes.status || 'PENDING',
    metaTemplateId: metaRes.id || null,
  };
}

export async function handleDeleteTemplate(body, { metaGraphApiVersion }) {
  const conexaoId = body.conexaoId || body.conexao_id;
  const templateId = body.templateId || body.template_id;

  if (!conexaoId) throw new HttpError('Campo conexaoId obrigatorio.');
  if (!templateId) throw new HttpError('Campo templateId obrigatorio.');

  const conexao = await fetchConexaoApiOficialById(conexaoId);
  assertConexaoApiOficial(conexao);

  const template = await fetchTemplateMeta(templateId);
  if (!template?.id) throw new HttpError('Template nao encontrado em SAAS_Templates_Meta.');
  if (String(template.conexaoId) !== String(conexaoId)) {
    throw new HttpError('Template nao pertence a esta conexao.');
  }

  let metaExcluido = false;
  let metaAviso = null;

  const qs = { name: template.nome };
  if (template.metaTemplateId) qs.hsm_id = template.metaTemplateId;

  try {
    const res = await metaDelete({
      version: metaGraphApiVersion,
      path: `${conexao.waba_id}/message_templates`,
      accessToken: conexao.access_token,
      query: qs,
    });

    if (res.success) {
      metaExcluido = true;
    } else {
      throw new HttpError('Falha ao excluir template na Meta.');
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    const notFound = /not found|does not exist|404|nao encontrado|não encontrado/i.test(msg);
    if (notFound) {
      metaAviso = msg || 'Template ja inexistente na Meta.';
    } else {
      throw error;
    }
  }

  await deleteTemplateMetaRow(templateId);

  return {
    ok: true,
    conexaoId,
    templateId: template.id,
    nome: template.nome,
    idioma: template.idioma,
    metaTemplateId: template.metaTemplateId,
    metaExcluido,
    metaAviso,
    supabaseExcluido: true,
  };
}

/**
 * Busca na Meta a estrutura (components) de um template salvo sem ela e grava em
 * SAAS_Templates_Meta, mantendo os vínculos de variáveis. Devolve o novo `componentes`.
 */
export async function recuperarComponentesTemplate({
  templateId,
  conexaoId,
  nome,
  idioma,
  componentesAtuais,
  metaGraphApiVersion,
}) {
  const conexao = await fetchConexaoApiOficialById(conexaoId);
  assertConexaoApiOficial(conexao);

  const page = await metaGet({
    version: metaGraphApiVersion,
    path: `${conexao.waba_id}/message_templates`,
    accessToken: conexao.access_token,
    query: { name: nome, fields: TEMPLATE_LIST_FIELDS, limit: String(TEMPLATE_PAGE_LIMIT) },
  });
  const lista = Array.isArray(page?.data) ? page.data : [];
  const tpl =
    lista.find((t) => t?.name === nome && (t.language || 'pt_BR') === (idioma || 'pt_BR')) ||
    lista.find((t) => t?.name === nome);
  const components = Array.isArray(tpl?.components) ? tpl.components : [];
  if (!components.length) {
    throw new HttpError(
      `Template "${nome}" sem estrutura salva e não encontrado na Meta. Exclua e crie o template novamente pelo sistema.`,
      400,
    );
  }

  const componentes = {
    componentes: components,
    variaveisCampos: parseTemplateComponentes(componentesAtuais).variaveisCampos,
  };
  const { error } = await supabase.from('SAAS_Templates_Meta').update({ componentes }).eq('id', templateId);
  if (error) throw new HttpError(`Erro ao salvar estrutura do template: ${error.message}`, 500);
  return componentes;
}
