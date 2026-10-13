// Supabase Realtime simulado (protocolo Phoenix, vsn 2.0.0 em JSON) via routeWebSocket do Playwright.
// Aceita os canais que as telas abrem e permite empurrar eventos postgres_changes e broadcast.

function tipoColuna(v) {
  if (typeof v === 'number') return Number.isInteger(v) ? 'int8' : 'float8';
  if (typeof v === 'boolean') return 'bool';
  if (v !== null && typeof v === 'object') return 'jsonb';
  return 'text';
}

export function criarRealtimeFalso() {
  const sockets = new Set();
  /** topic → { ws, joinRef, bindings: [{ id, event, schema, table, filter }] } */
  const canais = new Map();
  let proximoId = 1000;
  const recebidos = [];

  function enviar(ws, msg) {
    ws.send(JSON.stringify(msg));
  }

  function handler(ws) {
    sockets.add(ws);
    ws.onMessage((raw) => {
      let msg;
      try {
        msg = JSON.parse(String(raw));
      } catch {
        return;
      }
      const [joinRef, ref, topic, event, payload] = msg;
      recebidos.push({ topic, event });
      if (topic === 'phoenix' && event === 'heartbeat') {
        return enviar(ws, [null, ref, 'phoenix', 'phx_reply', { status: 'ok', response: {} }]);
      }
      if (event === 'phx_join') {
        const pcs = (payload?.config?.postgres_changes ?? []).map((pc) => ({ ...pc, id: proximoId++ }));
        canais.set(topic, { ws, joinRef, bindings: pcs });
        return enviar(ws, [joinRef, ref, topic, 'phx_reply', { status: 'ok', response: { postgres_changes: pcs } }]);
      }
      if (event === 'phx_leave') {
        canais.delete(topic);
        return enviar(ws, [joinRef, ref, topic, 'phx_reply', { status: 'ok', response: {} }]);
      }
      // access_token e outros: só confirma.
      if (ref) enviar(ws, [joinRef, ref, topic, 'phx_reply', { status: 'ok', response: {} }]);
    });
    ws.onClose(() => {
      sockets.delete(ws);
      for (const [topic, c] of canais) if (c.ws === ws) canais.delete(topic);
    });
  }

  /** Evento postgres_changes (como o Supabase manda com a publicação ligada). */
  function postgres(table, type, record, oldRecord = {}) {
    const columns = Object.keys({ ...oldRecord, ...record }).map((name) => ({
      name,
      type: tipoColuna(record[name] ?? oldRecord[name]),
    }));
    let entregues = 0;
    for (const [topic, c] of canais) {
      const ids = c.bindings
        .filter((b) => (b.schema ?? 'public') === 'public' && b.table === table && (b.event === '*' || b.event === type))
        .map((b) => b.id);
      if (!ids.length) continue;
      entregues += 1;
      enviar(c.ws, [
        null,
        null,
        topic,
        'postgres_changes',
        {
          ids,
          data: {
            schema: 'public',
            table,
            commit_timestamp: new Date().toISOString(),
            type,
            columns,
            record: type === 'DELETE' ? null : record,
            old_record: oldRecord,
            errors: null,
          },
        },
      ]);
    }
    return entregues;
  }

  /** Evento broadcast (trigger no banco com realtime.send), para todos os canais abertos. */
  function broadcast(event, payload) {
    for (const [topic, c] of canais) {
      enviar(c.ws, [null, null, topic, 'broadcast', { type: 'broadcast', event, payload }]);
    }
  }

  return { handler, postgres, broadcast, canais, recebidos };
}
