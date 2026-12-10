import assert from 'node:assert/strict';
import test from 'node:test';

import { extrairTextoMensagem, horarioEnvio, parseVcard, timestampParaMs } from '../src/inbound/evolution/conteudo.js';
import { erroIngestaoDefinitivo, respostaErroIngestao } from '../src/inbound/evolution/ingestaoResposta.js';
import { buildIngestaoPayload, organizeEvolutionWebhook } from '../src/inbound/evolution/organize.js';

const VCARD_CATIVA =
  'BEGIN:VCARD\nVERSION:3.0\nN:;RH - Cativa;;;\nFN:RH - Cativa\nitem1.TEL;waid=554399680739:+55 43 9968-0739\n' +
  'item1.X-ABLabel:Celular\nX-WA-BIZ-DESCRIPTION:Cooperativa Agroindustrial de Londrina - Cativa\nX-WA-BIZ-NAME:RH - Cativa\nEND:VCARD';

test('vCard: nome, telefone com waid e descrição', () => {
  const c = parseVcard(VCARD_CATIVA);
  assert.equal(c.nome, 'RH - Cativa');
  assert.deepEqual(c.telefones, [{ exibicao: '+55 43 9968-0739', waid: '554399680739' }]);
  assert.equal(c.descricao, 'Cooperativa Agroindustrial de Londrina - Cativa');
});

test('contactMessage vira texto legível no formato do card do chat', () => {
  const texto = extrairTextoMensagem({ contactMessage: { displayName: 'RH - Cativa', vcard: VCARD_CATIVA } });
  assert.equal(texto, '👤 RH - Cativa\n📞 +55 43 9968-0739\nCooperativa Agroindustrial de Londrina - Cativa');
});

test('contactMessage com waid diferente do número exibido guarda o waid', () => {
  const vcard = 'BEGIN:VCARD\nFN:Fulano\nTEL;type=CELL;waid=5511999990000:(11) 99999-0000\nEND:VCARD';
  assert.equal(extrairTextoMensagem({ contactMessage: { vcard } }), '👤 Fulano\n📞 (11) 99999-0000 (wa 5511999990000)');
});

test('contactsArrayMessage: um bloco por contato', () => {
  const texto = extrairTextoMensagem({
    contactsArrayMessage: {
      contacts: [
        { displayName: 'A', vcard: 'BEGIN:VCARD\nFN:A\nTEL;waid=5511911112222:+55 11 91111-2222\nEND:VCARD' },
        { displayName: 'B', vcard: 'BEGIN:VCARD\nFN:B\nEND:VCARD' },
      ],
    },
  });
  assert.equal(texto, '👤 A\n📞 +55 11 91111-2222\n\n👤 B');
});

test('buttonsMessage: corpo, opções e rodapé no formato de botões', () => {
  const texto = extrairTextoMensagem({
    buttonsMessage: {
      contentText: 'Escolha uma opção',
      footerText: 'Atendimento',
      buttons: [{ buttonText: { displayText: 'Sim' } }, { buttonText: { displayText: 'Não' } }],
    },
  });
  assert.equal(texto, 'Escolha uma opção\n\n• Sim\n• Não\n_Atendimento_');
});

test('locationMessage: nome, endereço e link do mapa', () => {
  const texto = extrairTextoMensagem({
    locationMessage: { degreesLatitude: -23.3, degreesLongitude: -51.16, name: 'Cativa', address: 'Londrina - PR' },
  });
  assert.equal(texto, '📍 Localização: Cativa\nLondrina - PR\nhttps://maps.google.com/?q=-23.3,-51.16');
});

test('templateMessage: conteúdo e botões do template', () => {
  const texto = extrairTextoMensagem({
    templateMessage: {
      hydratedTemplate: {
        hydratedContentText: 'Seu pedido saiu para entrega',
        hydratedFooterText: 'Loja X',
        hydratedButtons: [
          { quickReplyButton: { displayText: 'Ok' } },
          { urlButton: { displayText: 'Rastrear', url: 'https://x.com/r' } },
        ],
      },
    },
  });
  assert.equal(texto, 'Seu pedido saiu para entrega\n\n• Ok\n• Rastrear (https://x.com/r)\n_Loja X_');
});

test('interactiveMessage (native flow), produto, álbum e respostas', () => {
  assert.equal(
    extrairTextoMensagem({
      interactiveMessage: {
        body: { text: 'Pague pelo link' },
        nativeFlowMessage: {
          buttons: [{ name: 'cta_url', buttonParamsJson: '{"display_text":"Pagar","url":"https://p.com"}' }],
        },
      },
    }),
    'Pague pelo link\n\n• Pagar (https://p.com)',
  );
  assert.equal(
    extrairTextoMensagem({ productMessage: { product: { title: 'Camiseta', priceAmount1000: 59900, currencyCode: 'BRL' } } }),
    '🛍️ Camiseta\nR$ 59,90',
  );
  assert.match(extrairTextoMensagem({ albumMessage: { expectedImageCount: 3 } }), /^🖼️ Álbum com 3 fotos/);
  assert.equal(extrairTextoMensagem({ buttonsResponseMessage: { selectedDisplayText: 'Sim' } }), 'Sim');
  assert.equal(extrairTextoMensagem({ listResponseMessage: { title: 'Plano B' } }), 'Plano B');
});

test('texto, legendas e embrulhos continuam funcionando', () => {
  assert.equal(extrairTextoMensagem({ conversation: 'oi' }), 'oi');
  assert.equal(extrairTextoMensagem({ extendedTextMessage: { text: 'link' } }), 'link');
  assert.equal(extrairTextoMensagem({ videoMessage: { caption: 'vídeo' } }), 'vídeo');
  assert.equal(
    extrairTextoMensagem({ documentWithCaptionMessage: { message: { documentMessage: { caption: 'contrato' } } } }),
    'contrato',
  );
  assert.equal(extrairTextoMensagem({ ephemeralMessage: { message: { conversation: 'temporária' } } }), 'temporária');
  assert.equal(extrairTextoMensagem({ imageMessage: {} }), '');
});

test('timestampParaMs aceita segundos, ms, string e Long', () => {
  assert.equal(timestampParaMs(1763572800), 1763572800000);
  assert.equal(timestampParaMs('1763572800'), 1763572800000);
  assert.equal(timestampParaMs(1763572800000), 1763572800000);
  assert.equal(timestampParaMs({ low: 1763572800, high: 0, unsigned: false }), 1763572800000);
  assert.equal(timestampParaMs(null), null);
  assert.equal(timestampParaMs(0), null);
});

test('horarioEnvio: usa o horário de envio e recusa os não confiáveis', () => {
  const agoraMs = Date.parse('2026-11-20T19:03:00Z');
  const envio = Date.parse('2026-11-19T17:20:00Z') / 1000;

  assert.deepEqual(horarioEnvio({ messageTimestamp: envio, fromMe: false, messageId: 'ABCD', agoraMs }), {
    createdAt: '2026-11-19T17:20:00.000Z',
    horarioIncerto: false,
  });
  // Enviada pela Evolution/painel (3EB0...): horário confiável.
  assert.equal(horarioEnvio({ messageTimestamp: envio, fromMe: true, messageId: '3EB0AA11', agoraMs }).horarioIncerto, false);
  // Enviada de outro aparelho: messageTimestamp é a hora de sincronização.
  assert.deepEqual(horarioEnvio({ messageTimestamp: envio, fromMe: true, messageId: '3A5F00', agoraMs }), {
    createdAt: null,
    horarioIncerto: true,
  });
  // Futuro: não confiável.
  assert.equal(horarioEnvio({ messageTimestamp: agoraMs / 1000 + 3600, fromMe: false, messageId: 'X', agoraMs }).createdAt, null);
  // Até 1 min adiantado: aceita, limitado ao agora.
  assert.equal(
    horarioEnvio({ messageTimestamp: agoraMs / 1000 + 30, fromMe: false, messageId: 'X', agoraMs }).createdAt,
    new Date(agoraMs).toISOString(),
  );
  assert.deepEqual(horarioEnvio({ messageTimestamp: undefined, fromMe: false, messageId: 'X', agoraMs }), {
    createdAt: null,
    horarioIncerto: true,
  });
});

test('webhook Evolution do card de contato chega com texto e horário no payload da ingestão', () => {
  const body = {
    event: 'messages.upsert',
    instance: 'cx0300',
    data: {
      key: { remoteJid: '554391363329@s.whatsapp.net', fromMe: false, id: 'ACDEF123' },
      pushName: 'RH - Cativa',
      message: { contactMessage: { displayName: 'RH - Cativa', vcard: VCARD_CATIVA } },
      messageType: 'contactMessage',
      messageTimestamp: Date.parse('2026-11-18T15:26:00Z') / 1000,
    },
  };
  const organized = organizeEvolutionWebhook(body);
  const payload = buildIngestaoPayload({ conexao: { id: 300, contaId: 'c' }, organized });
  assert.equal(payload.data.messageType, 'contactMessage');
  assert.match(payload.data.conversation, /^👤 RH - Cativa\n📞 \+55 43 9968-0739/);
  assert.equal(payload.data.createdAt, '2026-11-18T15:26:00.000Z');
  assert.equal(payload.data.horarioIncerto, false);
});

test('tipo embrulhado vira o tipo real (documento com legenda)', () => {
  const organized = organizeEvolutionWebhook({
    data: {
      key: { remoteJid: '5511999990000@s.whatsapp.net', fromMe: false, id: 'X1' },
      message: { documentWithCaptionMessage: { message: { documentMessage: { caption: 'nota', fileName: 'n.pdf' } } } },
      messageType: 'documentWithCaptionMessage',
    },
  });
  assert.equal(organized.messageType, 'documentMessage');
  assert.equal(organized.conversation, 'nota');
});

test('erro transitório da ingestão volta 503 para a Evolution reenviar', () => {
  assert.equal(erroIngestaoDefinitivo({ ok: false, error: 'telefone é obrigatório' }), true);
  assert.equal(respostaErroIngestao({ ok: false, error: 'telefone é obrigatório' }).status, 200);
  assert.equal(respostaErroIngestao({ ok: false, error: 'canceling statement due to statement timeout', sqlstate: '57014' }).status, 503);
  assert.equal(respostaErroIngestao({ ok: false, error: 'deadlock detected', sqlstate: '40P01' }).status, 503);
});
