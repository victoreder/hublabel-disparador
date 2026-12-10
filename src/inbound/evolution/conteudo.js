/**
 * Texto legível das mensagens do WhatsApp (payload Baileys/Evolution).
 *
 * Antes só conversation, extendedTextMessage e a legenda de imagem eram lidos: card de contato,
 * botões, localização, template, lista, produto, álbum etc. viravam linha vazia no chat.
 * O texto gerado aqui vai para SAAS_Mensagens.mensagem — o chat, a lista de conversas, o CRM e o
 * agente de IA passam a enxergar o conteúdo sem precisar de coluna nova.
 *
 * Formatos que o chat reconhece para desenhar o balão:
 *  - card de contato: blocos "👤 <nome>" seguidos de linhas "📞 <telefone>" (um bloco por contato);
 *  - botões/lista: corpo, linhas "• <opção>" e rodapé "_<texto>_" (ver formatButtonsMessageHtml).
 */

/** Wrappers que só embrulham a mensagem de verdade. */
const WRAPPERS = [
  'ephemeralMessage',
  'viewOnceMessage',
  'viewOnceMessageV2',
  'viewOnceMessageV2Extension',
  'documentWithCaptionMessage',
  'deviceSentMessage',
  'editedMessage',
  'botInvokeMessage',
  'lottieStickerMessage',
  'groupMentionedMessage',
];

export function unwrapMessage(message) {
  let atual = message;
  for (let i = 0; i < 6 && atual && typeof atual === 'object'; i += 1) {
    const wrapper = WRAPPERS.find((k) => atual[k]?.message);
    if (!wrapper) break;
    atual = atual[wrapper].message;
  }
  return atual && typeof atual === 'object' ? atual : {};
}

const limpo = (v) => (typeof v === 'string' ? v.trim() : '');

function juntar(partes, sep = '\n') {
  return partes.map(limpo).filter(Boolean).join(sep);
}

function linhasOpcoes(opcoes) {
  return opcoes.map(limpo).filter(Boolean).map((o) => `• ${o}`);
}

function rodape(texto) {
  const t = limpo(texto);
  return t ? `_${t.replace(/_/g, ' ')}_` : '';
}

/** Corpo + opções + rodapé, no formato que o chat desenha como botões. */
function textoComOpcoes({ titulo, corpo, opcoes = [], footer }) {
  const linhas = linhasOpcoes(opcoes);
  const blocoCorpo = juntar([titulo ? `*${limpo(titulo)}*` : '', corpo]);
  const partes = [blocoCorpo, linhas.join('\n')].filter(Boolean);
  let texto = partes.join('\n\n');
  // Rodapé só é reconhecido depois das opções; sem opções vira uma linha comum.
  const r = linhas.length ? rodape(footer) : limpo(footer);
  if (r) texto = texto ? `${texto}\n${r}` : r;
  return texto;
}

/* ----------------------------- vCard ----------------------------- */

function desescaparVcard(v) {
  return String(v || '')
    .replace(/\\n/gi, ' ')
    .replace(/\\([,;\\])/g, '$1')
    .trim();
}

/** Lê FN/N, telefones (com waid), e-mail e organização de um vCard. */
export function parseVcard(vcard) {
  const texto = String(vcard || '').replace(/\r\n[ \t]/g, '').replace(/\r/g, '');
  const contato = { nome: '', telefones: [], emails: [], organizacao: '', descricao: '' };
  for (const linhaBruta of texto.split('\n')) {
    const linha = linhaBruta.trim();
    const idx = linha.indexOf(':');
    if (idx <= 0) continue;
    const chaveCompleta = linha.slice(0, idx);
    const valor = desescaparVcard(linha.slice(idx + 1));
    // "item1.TEL;waid=55...;type=CELL" → nome "TEL", parâmetros "waid=..."
    const [chaveComGrupo, ...params] = chaveCompleta.split(';');
    const chave = chaveComGrupo.replace(/^[^.]*\./, '').toUpperCase();
    if (!valor && chave !== 'TEL') continue;

    if (chave === 'FN') contato.nome = valor;
    else if (chave === 'N' && !contato.nome) contato.nome = valor.split(';').filter(Boolean).reverse().join(' ').trim();
    else if (chave === 'TEL') {
      const waid = params.map((p) => p.match(/^waid=(\d+)$/i)?.[1]).find(Boolean) || '';
      const exibicao = valor || (waid ? `+${waid}` : '');
      if (exibicao) contato.telefones.push({ exibicao, waid });
    } else if (chave === 'EMAIL') contato.emails.push(valor);
    else if (chave === 'ORG') contato.organizacao = valor.replace(/;+$/, '').replace(/;/g, ' - ');
    else if (chave === 'X-WA-BIZ-DESCRIPTION') contato.descricao = valor;
    else if (chave === 'X-WA-BIZ-NAME' && !contato.nome) contato.nome = valor;
  }
  return contato;
}

function textoContato({ displayName, vcard }) {
  const c = parseVcard(vcard);
  const nome = c.nome || limpo(displayName) || 'Contato';
  const linhas = [`👤 ${nome}`];
  for (const tel of c.telefones) {
    // O waid é o número no WhatsApp; vai junto para o chat abrir a conversa certa.
    const digitos = tel.exibicao.replace(/\D/g, '');
    linhas.push(tel.waid && tel.waid !== digitos ? `📞 ${tel.exibicao} (wa ${tel.waid})` : `📞 ${tel.exibicao}`);
  }
  for (const email of c.emails) linhas.push(`✉️ ${email}`);
  const extra = c.descricao || c.organizacao;
  if (extra && extra !== nome) linhas.push(extra);
  return linhas.join('\n');
}

/* ----------------------------- tipos ----------------------------- */

function textoLocalizacao(loc, ao_vivo = false) {
  const lat = Number(loc.degreesLatitude);
  const lng = Number(loc.degreesLongitude);
  const temCoord = Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0);
  const titulo = ao_vivo ? '📍 Localização em tempo real' : '📍 Localização';
  return juntar([
    juntar([titulo, limpo(loc.name)], ': '),
    loc.address,
    loc.caption,
    temCoord ? `https://maps.google.com/?q=${lat},${lng}` : limpo(loc.url),
  ]);
}

function botoesNativeFlow(nativeFlow) {
  const botoes = Array.isArray(nativeFlow?.buttons) ? nativeFlow.buttons : [];
  return botoes.map((b) => {
    let params = {};
    try {
      params = JSON.parse(b.buttonParamsJson || '{}');
    } catch {
      params = {};
    }
    const rotulo = limpo(params.display_text) || limpo(params.title) || '';
    if (params.url && rotulo) return `${rotulo} (${params.url})`;
    if (params.phone_number && rotulo) return `${rotulo} (${params.phone_number})`;
    if (params.copy_code) return `${rotulo || 'Copiar código'}: ${params.copy_code}`;
    if (Array.isArray(params.sections)) {
      return params.sections
        .flatMap((s) => (Array.isArray(s.rows) ? s.rows.map((r) => limpo(r.title)) : []))
        .filter(Boolean)
        .join(' | ') || rotulo;
    }
    return rotulo;
  });
}

function textoInteractive(im) {
  const header = im.header || {};
  const corpo = im.body?.text;
  const cards = Array.isArray(im.carouselMessage?.cards) ? im.carouselMessage.cards : [];
  if (cards.length) {
    const blocos = cards.map((card, i) =>
      textoComOpcoes({
        titulo: card.header?.title || `Cartão ${i + 1}`,
        corpo: card.body?.text,
        opcoes: botoesNativeFlow(card.nativeFlowMessage),
        footer: card.footer?.text,
      }),
    );
    return juntar([corpo, ...blocos], '\n\n');
  }
  return textoComOpcoes({
    titulo: header.title || header.subtitle,
    corpo,
    opcoes: botoesNativeFlow(im.nativeFlowMessage),
    footer: im.footer?.text,
  });
}

function textoTemplate(tm) {
  const h = tm.hydratedTemplate || tm.hydratedFourRowTemplate || tm.fourRowTemplate || {};
  if (tm.interactiveMessageTemplate) return textoInteractive(tm.interactiveMessageTemplate);
  const opcoes = (Array.isArray(h.hydratedButtons) ? h.hydratedButtons : []).map((b) => {
    if (b.quickReplyButton) return b.quickReplyButton.displayText;
    if (b.urlButton) return juntar([b.urlButton.displayText, b.urlButton.url ? `(${b.urlButton.url})` : ''], ' ');
    if (b.callButton) return juntar([b.callButton.displayText, b.callButton.phoneNumber ? `(${b.callButton.phoneNumber})` : ''], ' ');
    return '';
  });
  return textoComOpcoes({
    titulo: h.hydratedTitleText || h.titleText,
    corpo: h.hydratedContentText || h.contentText?.highlyStructuredMessage?.namespace || h.content?.text,
    opcoes,
    footer: h.hydratedFooterText || h.footerText,
  });
}

function formatarPreco(produto) {
  const valor = Number(produto.priceAmount1000);
  if (!Number.isFinite(valor) || valor <= 0) return '';
  const moeda = limpo(produto.currencyCode) || 'BRL';
  try {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda }).format(valor / 1000);
  } catch {
    return `${moeda} ${(valor / 1000).toFixed(2)}`;
  }
}

function textoProduto(pm) {
  const p = pm.product || {};
  return juntar([
    `🛍️ ${limpo(p.title) || 'Produto'}`,
    formatarPreco(p),
    p.description,
    pm.body,
    p.url,
    pm.footer,
  ]);
}

function textoAlbum(am) {
  const fotos = Number(am.expectedImageCount) || 0;
  const videos = Number(am.expectedVideoCount) || 0;
  const partes = [];
  if (fotos) partes.push(`${fotos} ${fotos === 1 ? 'foto' : 'fotos'}`);
  if (videos) partes.push(`${videos} ${videos === 1 ? 'vídeo' : 'vídeos'}`);
  return `🖼️ Álbum${partes.length ? ` com ${partes.join(' e ')}` : ''} (os itens chegam como mensagens separadas)`;
}

/**
 * Texto da mensagem (ou '' quando não há o que mostrar, ex.: mídia sem legenda).
 * Recebe data.message do webhook (Evolution/Baileys).
 */
export function extrairTextoMensagem(rawMessage) {
  const m = unwrapMessage(rawMessage);

  if (limpo(m.conversation)) return limpo(m.conversation);
  if (m.extendedTextMessage) return limpo(m.extendedTextMessage.text);

  for (const tipo of ['imageMessage', 'videoMessage', 'documentMessage', 'audioMessage', 'stickerMessage', 'ptvMessage']) {
    if (m[tipo]) return limpo(m[tipo].caption);
  }

  if (m.contactMessage) return textoContato(m.contactMessage);
  if (m.contactsArrayMessage) {
    const lista = Array.isArray(m.contactsArrayMessage.contacts) ? m.contactsArrayMessage.contacts : [];
    return lista.map(textoContato).join('\n\n');
  }
  if (m.locationMessage) return textoLocalizacao(m.locationMessage);
  if (m.liveLocationMessage) return textoLocalizacao(m.liveLocationMessage, true);

  if (m.buttonsMessage) {
    const b = m.buttonsMessage;
    return textoComOpcoes({
      titulo: b.text || b.documentMessage?.fileName,
      corpo: b.contentText,
      opcoes: (Array.isArray(b.buttons) ? b.buttons : []).map((x) => x.buttonText?.displayText),
      footer: b.footerText,
    });
  }
  if (m.listMessage) {
    const l = m.listMessage;
    const opcoes = (Array.isArray(l.sections) ? l.sections : []).flatMap((s) =>
      (Array.isArray(s.rows) ? s.rows : []).map((r) => juntar([r.title, r.description], ' — ')),
    );
    return textoComOpcoes({
      titulo: l.title,
      corpo: juntar([l.description, l.buttonText ? `[${limpo(l.buttonText)}]` : '']),
      opcoes,
      footer: l.footerText,
    });
  }
  if (m.templateMessage) return textoTemplate(m.templateMessage);
  if (m.interactiveMessage) return textoInteractive(m.interactiveMessage);
  if (m.highlyStructuredMessage) return limpo(m.highlyStructuredMessage.hydratedHsm?.hydratedTemplate?.hydratedContentText);

  // Respostas do contato a botões/listas/templates
  if (m.buttonsResponseMessage) return limpo(m.buttonsResponseMessage.selectedDisplayText) || limpo(m.buttonsResponseMessage.selectedButtonId);
  if (m.templateButtonReplyMessage) return limpo(m.templateButtonReplyMessage.selectedDisplayText) || limpo(m.templateButtonReplyMessage.selectedId);
  if (m.listResponseMessage) {
    const r = m.listResponseMessage;
    return limpo(r.title) || limpo(r.singleSelectReply?.selectedRowId) || limpo(r.description);
  }
  if (m.interactiveResponseMessage) {
    const r = m.interactiveResponseMessage;
    let params = {};
    try {
      params = JSON.parse(r.nativeFlowResponseMessage?.paramsJson || '{}');
    } catch {
      params = {};
    }
    return limpo(r.body?.text) || limpo(params.title) || limpo(params.display_text) || limpo(params.id);
  }

  if (m.productMessage) return textoProduto(m.productMessage);
  if (m.albumMessage) return textoAlbum(m.albumMessage);

  const enquete = m.pollCreationMessage || m.pollCreationMessageV2 || m.pollCreationMessageV3 || m.pollCreationMessageV4;
  if (enquete) {
    return textoComOpcoes({
      titulo: `📊 ${limpo(enquete.name) || 'Enquete'}`,
      opcoes: (Array.isArray(enquete.options) ? enquete.options : []).map((o) => o.optionName),
    });
  }
  if (m.eventMessage) {
    const e = m.eventMessage;
    const inicio = Number(e.startTime) ? new Date(Number(e.startTime) * 1000) : null;
    return juntar([
      `📅 ${limpo(e.name) || 'Evento'}`,
      inicio && !Number.isNaN(inicio.getTime())
        ? inicio.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })
        : '',
      e.description,
      e.location ? textoLocalizacao(e.location) : '',
    ]);
  }
  if (m.orderMessage) {
    const o = m.orderMessage;
    const itens = Number(o.itemCount) || 0;
    return juntar([`🧾 Pedido${o.orderTitle ? `: ${limpo(o.orderTitle)}` : ''}`, itens ? `${itens} ${itens === 1 ? 'item' : 'itens'}` : '', o.message]);
  }
  if (m.groupInviteMessage) {
    return juntar([`👥 Convite para o grupo ${limpo(m.groupInviteMessage.groupName)}`.trim(), m.groupInviteMessage.caption]);
  }
  if (m.requestPhoneNumberMessage) return '📱 Pedido para compartilhar o número de telefone';
  if (m.call || m.callLogMesssage || m.callLogMessage) return '📞 Ligação';

  return '';
}

/* ------------------------- horário de envio ------------------------- */

/** messageTimestamp do Baileys: número (s ou ms), string ou Long { low, high }. */
export function timestampParaMs(valor) {
  if (valor == null || valor === '') return null;
  let n;
  if (typeof valor === 'object') {
    if (typeof valor.toNumber === 'function') n = valor.toNumber();
    else if (Number.isFinite(Number(valor.low))) n = (Number(valor.high) || 0) * 2 ** 32 + (Number(valor.low) >>> 0);
    else return null;
  } else {
    n = Number(valor);
  }
  if (!Number.isFinite(n) || n <= 0) return null;
  return n < 1e12 ? n * 1000 : n;
}

/** Tolerância para relógio adiantado do celular/servidor antes de considerar "no futuro". */
const FUTURO_TOLERANCIA_MS = 60_000;

/**
 * Horário real de envio da mensagem.
 *
 * Mensagens enviadas pelo próprio número a partir de outro aparelho (fromMe=true e id que não
 * começa com 3EB0, prefixo das enviadas pela Evolution/web) chegam com messageTimestamp igual à
 * hora de sincronização, não à de envio — nesse caso o horário não é confiável. Também não se
 * aceita horário no futuro.
 *
 * Retorna { createdAt: ISO | null, horarioIncerto: boolean }. createdAt null + horarioIncerto true
 * = não deu para determinar (o banco grava a hora de chegada e marca a linha).
 */
export function horarioEnvio({ messageTimestamp, fromMe, messageId, agoraMs = Date.now() }) {
  const ms = timestampParaMs(messageTimestamp);
  if (ms == null) return { createdAt: null, horarioIncerto: true };

  const id = String(messageId || '').toUpperCase();
  if (fromMe && !id.startsWith('3EB0')) return { createdAt: null, horarioIncerto: true };

  if (ms > agoraMs + FUTURO_TOLERANCIA_MS) return { createdAt: null, horarioIncerto: true };

  return { createdAt: new Date(Math.min(ms, agoraMs)).toISOString(), horarioIncerto: false };
}
