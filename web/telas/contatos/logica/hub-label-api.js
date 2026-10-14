/**
 * Roteamento Evolution vs UazAPI para conexões não oficiais.
 * Uso: incluir antes dos scripts das páginas; funções ficam em window.HubLabelApi.
 */
(function (global) {
  var EVOLUTION_DEFAULT = '__HUB_EVOLUTION_URL__';
  var cachedUazUrl = null;

  function normalizeProvedor(conexao) {
    if (!conexao) return 'evolution';
    if (conexao.apiOficial === true || conexao.ApiOficial === true) return 'oficial';
    var p = (conexao.provedorApi || conexao.ProvedorApi || '').toString().trim().toLowerCase();
    if (p === 'uazapi') return 'uazapi';
    if (p === 'oficial') return 'oficial';
    var nome = String(conexao.instanceName || conexao.instance_name || '').toLowerCase();
    if (nome.indexOf('uazapi-') === 0) return 'uazapi';
    return 'evolution';
  }

  function isUazapi(conexao) {
    return normalizeProvedor(conexao) === 'uazapi';
  }

  function baseUrl(conexao) {
    if (isUazapi(conexao)) {
      var u = (conexao.urlApi || conexao.UrlApi || cachedUazUrl || '').toString().trim().replace(/\/+$/, '');
      return u || null;
    }
    return EVOLUTION_DEFAULT;
  }

  function instanceToken(conexao) {
    return (conexao && (conexao.Apikey || conexao.apikey || '')) || '';
  }

  function authHeaders(conexao) {
    var token = instanceToken(conexao);
    if (isUazapi(conexao)) {
      return { token: token, 'Content-Type': 'application/json' };
    }
    return { apikey: token, 'Content-Type': 'application/json' };
  }

  async function ensureUrlApi(conexao) {
    var cx = Object.assign({}, conexao || {});
    if (!isUazapi(cx)) return cx;
    cx.provedorApi = 'uazapi';
    if (cx.urlApi || cx.UrlApi) {
      cx.urlApi = (cx.urlApi || cx.UrlApi).toString().trim().replace(/\/+$/, '');
      return cx;
    }
    if (cachedUazUrl) {
      cx.urlApi = cachedUazUrl;
      return cx;
    }
    if (global.supabase && typeof global.supabase.rpc === 'function') {
      try {
        var res = await global.supabase.rpc('obter_url_uazapi');
        if (res && res.data) {
          cachedUazUrl = String(res.data).trim().replace(/\/+$/, '');
          cx.urlApi = cachedUazUrl;
        }
      } catch (e) {}
    }
    return cx;
  }

  function isTruthyConnectedFlag(value) {
    return value === true || value === 1 || value === '1' || value === 'true';
  }

  function extractUazStatusString(statusPayload) {
    if (!statusPayload || typeof statusPayload !== 'object') return '';
    if (isTruthyConnectedFlag(statusPayload.connected) || isTruthyConnectedFlag(statusPayload.loggedIn) || isTruthyConnectedFlag(statusPayload.loggedin)) {
      return 'connected';
    }
    var instance = statusPayload.instance;
    if (instance && typeof instance === 'object') {
      if (isTruthyConnectedFlag(instance.connected) || isTruthyConnectedFlag(instance.loggedIn)) return 'connected';
    }
    var status = statusPayload.status;
    if (status && typeof status === 'object') {
      if (isTruthyConnectedFlag(status.connected) || isTruthyConnectedFlag(status.loggedIn)) return 'connected';
      status = status.state || status.status || '';
    }
    if (!status && instance && typeof instance === 'object') {
      status = instance.status || instance.state || '';
    }
    if (status && typeof status === 'object') status = status.state || status.status || '';
    if (!status) status = statusPayload.state || statusPayload.connection || '';
    return typeof status === 'object' ? '' : String(status || '');
  }

  function mapUazStatusToEvolutionShape(statusPayload) {
    var status = extractUazStatusString(statusPayload).toLowerCase();
    var open = (
      status === 'connected' ||
      status === 'open' ||
      status === 'online' ||
      status === 'authenticated'
    );
    return {
      raw: statusPayload,
      instance: { state: open ? 'open' : status === 'connecting' ? 'connecting' : 'close' },
      uazStatus: status,
    };
  }

  function isOpenState(statusData) {
    if (!statusData) return false;
    if (isTruthyConnectedFlag(statusData.connected) || isTruthyConnectedFlag(statusData.loggedIn) || isTruthyConnectedFlag(statusData.loggedin)) return true;
    if (statusData.raw && (isTruthyConnectedFlag(statusData.raw.connected) || isTruthyConnectedFlag(statusData.raw.loggedIn))) return true;
    if (extractUazStatusString(statusData.raw || statusData).toLowerCase() === 'connected') return true;
    var state = (
      (statusData.instance && statusData.instance.state) ||
      statusData.state ||
      statusData.status ||
      statusData.connectionState ||
      ''
    );
    state = String(state).toLowerCase();
    return state === 'open' || state === 'connected' || state === 'online' || state === 'authenticated';
  }

  async function fetchContacts(conexao, contactScope) {
    var cx = await ensureUrlApi(conexao);
    if (!isUazapi(cx)) {
      throw new Error('A busca direta de contatos está disponível apenas para conexões UAZAPI');
    }
    var base = baseUrl(cx);
    if (!base) throw new Error('URL da UazAPI ausente na conexão');
    var scope = ['address_book', 'outside_address_book', 'all'].indexOf(contactScope) >= 0
      ? contactScope
      : 'all';
    var res = await fetch(base + '/contacts?contactScope=' + encodeURIComponent(scope), {
      method: 'GET',
      headers: authHeaders(cx),
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      throw new Error(data.message || data.error || ('Erro UAZAPI: HTTP ' + res.status));
    }
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.contacts)) return data.contacts;
    if (Array.isArray(data.data)) return data.data;
    return [];
  }

  /**
   * Lista todos os grupos de uma conexão UAZAPI (POST /group/list, paginado).
   * Retorna objetos no formato Evolution: [{ id, subject, owner, announce, isCommunity }]
   */
  async function fetchGroups(conexao) {
    var cx = await ensureUrlApi(conexao);
    if (!isUazapi(cx)) {
      throw new Error('A busca direta de grupos está disponível apenas para conexões UAZAPI');
    }
    var base = baseUrl(cx);
    if (!base) throw new Error('URL da UazAPI ausente na conexão');
    var LIMIT = 1000;
    var all = [];
    for (var offset = 0; offset < 100000; offset += LIMIT) {
      var res = await fetch(base + '/group/list', {
        method: 'POST',
        headers: authHeaders(cx),
        body: JSON.stringify({ limit: LIMIT, offset: offset, noParticipants: true }),
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) {
        throw new Error(data.message || data.error || ('Erro UAZAPI: HTTP ' + res.status));
      }
      var page = Array.isArray(data) ? data
        : Array.isArray(data.groups) ? data.groups
          : Array.isArray(data.data) ? data.data
            : [];
      all = all.concat(page);
      var total = data.pagination && Number(data.pagination.totalRecords);
      if (page.length < LIMIT || (total && all.length >= total)) break;
    }
    return all.map(function (g) {
      return {
        id: g.JID || g.jid || g.id || '',
        subject: g.Name || g.name || g.subject || '',
        owner: g.OwnerPN || g.OwnerJID || g.owner || null,
        announce: g.IsAnnounce === true || g.announce === true,
        isCommunity: g.IsParent === true || g.isCommunity === true,
      };
    });
  }

  async function connectionState(conexao, instanceName, options) {
    options = options || {};
    var cx = await ensureUrlApi(conexao);
    var name = instanceName || cx.instanceName;
    var base = baseUrl(cx);
    if (isUazapi(cx)) {
      if (!base) throw new Error('URL da UazAPI ausente na conexão');
      var res = await fetch(base + '/instance/status', {
        method: 'GET',
        headers: authHeaders(cx),
        signal: options.signal,
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(data.message || data.error || 'Falha status UazAPI');
      return mapUazStatusToEvolutionShape(data);
    }
    var resE = await fetch(base + '/instance/connectionState/' + encodeURIComponent(name), {
      method: 'GET',
      headers: { apikey: instanceToken(cx) },
      signal: options.signal,
    });
    return resE.json().catch(function () { return {}; });
  }

  function mapUazCheckToEvolutionShape(data, numbers) {
    var list = Array.isArray(data)
      ? data
      : Array.isArray(data && data.result)
        ? data.result
        : Array.isArray(data && data.numbers)
          ? data.numbers
          : data
            ? [data]
            : [];
    var cleaned = (numbers || []).map(function (n) { return String(n || '').replace(/\D/g, ''); });
    if (!list.length) {
      return cleaned.map(function (number) {
        return { number: number, exists: false, jid: '' };
      });
    }
    return list.map(function (item, i) {
      var o = item || {};
      var jid = String(o.jid || o.JID || o.wa_chatid || '').trim();
      var number = String(o.number || o.query || o.phone || cleaned[i] || '').replace(/\D/g, '');
      var exists = !!(o.exists ?? o.isInWhatsapp ?? o.isWA ?? o.onWhatsapp ?? (jid && jid.indexOf('@') !== -1));
      if (!jid && exists && number) jid = number + '@s.whatsapp.net';
      return {
        exists: exists,
        jid: jid,
        number: number,
        lid: o.lid || o.jidLid || o.lidJid || undefined,
      };
    });
  }

  /**
   * Verifica se números existem no WhatsApp.
   * Retorna array no formato Evolution: [{ exists, jid, number }]
   */
  async function checkWhatsAppNumbers(conexao, numbers) {
    var cx = await ensureUrlApi(conexao);
    var cleaned = (numbers || [])
      .map(function (n) { return String(n || '').replace(/\D/g, ''); })
      .filter(function (n) { return n.length >= 10; });
    if (!cleaned.length) return [];

    if (isUazapi(cx)) {
      var base = baseUrl(cx);
      if (!base) throw new Error('URL da UazAPI ausente na conexão');
      var res = await fetch(base + '/chat/check', {
        method: 'POST',
        headers: authHeaders(cx),
        body: JSON.stringify({ numbers: cleaned }),
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(data.message || data.error || ('HTTP ' + res.status));
      return mapUazCheckToEvolutionShape(data, cleaned);
    }

    var name = cx.instanceName || cx.instance_name || '';
    var resE = await fetch(EVOLUTION_DEFAULT + '/chat/whatsappNumbers/' + encodeURIComponent(name), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: instanceToken(cx),
      },
      body: JSON.stringify({ numbers: cleaned }),
    });
    var dataE = await resE.json().catch(function () { return []; });
    if (!resE.ok) {
      var msg = (dataE && (dataE.message || dataE.error)) || ('HTTP ' + resE.status);
      throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }
    return Array.isArray(dataE) ? dataE : mapUazCheckToEvolutionShape(dataE, cleaned);
  }

  async function connectQr(conexao, instanceName) {
    var cx = await ensureUrlApi(conexao);
    var name = instanceName || cx.instanceName;
    var base = baseUrl(cx);
    if (isUazapi(cx)) {
      if (!base) throw new Error('URL da UazAPI ausente na conexão');
      var res = await fetch(base + '/instance/connect', {
        method: 'POST',
        headers: authHeaders(cx),
        body: '{}',
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(data.message || data.error || 'Falha ao gerar QR UazAPI');
      return {
        base64: data.qrcode || data.qrCode || data.base64 || null,
        qrcode: data.qrcode || data.qrCode || data.base64 || null,
        raw: data,
      };
    }
    var resE = await fetch(base + '/instance/connect/' + encodeURIComponent(name), {
      method: 'GET',
      headers: { apikey: instanceToken(cx) },
    });
    var dataE = await resE.json().catch(function () { return {}; });
    return {
      base64: dataE.base64 || dataE.qrcode || null,
      qrcode: dataE.base64 || dataE.qrcode || null,
      raw: dataE,
    };
  }

  async function logout(conexao, instanceName) {
    var cx = await ensureUrlApi(conexao);
    var name = instanceName || cx.instanceName;
    var base = baseUrl(cx);
    if (isUazapi(cx)) {
      return fetch(base + '/instance/disconnect', {
        method: 'POST',
        headers: authHeaders(cx),
        body: '{}',
      });
    }
    return fetch(base + '/instance/logout/' + encodeURIComponent(name), {
      method: 'DELETE',
      headers: { apikey: instanceToken(cx) },
    });
  }

  async function deleteInstance(conexao, instanceName) {
    var cx = await ensureUrlApi(conexao);
    var name = instanceName || cx.instanceName;
    var base = baseUrl(cx);
    if (isUazapi(cx)) {
      return fetch(base + '/instance', {
        method: 'DELETE',
        headers: authHeaders(cx),
      });
    }
    return fetch(base + '/instance/delete/' + encodeURIComponent(name), {
      method: 'DELETE',
      headers: { apikey: instanceToken(cx) },
    });
  }

  /**
   * Envia menu interativo (botões / lista / enquete / carrossel) via UazAPI.
   * POST {urlApi}/send/menu — body: number, type, text, choices[], footerText?, imageButton?
   * choices (button): "Título|id" | "Título|https://..." | "Título|call:+55..." | "Título|copy:CODE"
   */
  async function sendMenu(conexao, payload) {
    var cx = await ensureUrlApi(conexao);
    if (!isUazapi(cx)) {
      throw new Error('Envio de botões disponível apenas para conexões UazAPI');
    }
    var base = baseUrl(cx);
    if (!base) throw new Error('URL da UazAPI ausente na conexão');
    var number = String((payload && payload.number) || '').replace(/\D/g, '');
    if (!number) throw new Error('Número do destinatário inválido');
    var type = String((payload && payload.type) || 'button').trim().toLowerCase() || 'button';
    var text = String((payload && payload.text) || '').trim();
    if (!text) throw new Error('Texto da mensagem é obrigatório');
    var choices = Array.isArray(payload && payload.choices) ? payload.choices.filter(Boolean) : [];
    if (!choices.length) throw new Error('Informe ao menos um botão');
    if (type === 'button' && choices.length > 3) {
      throw new Error('Máximo de 3 botões por mensagem');
    }
    var body = {
      number: number,
      type: type,
      text: text,
      choices: choices,
    };
    var footer = payload && payload.footerText != null ? String(payload.footerText).trim() : '';
    if (footer) body.footerText = footer;
    var imageButton = payload && payload.imageButton != null ? String(payload.imageButton).trim() : '';
    if (imageButton) body.imageButton = imageButton;
    if (payload && payload.listButton) body.listButton = String(payload.listButton).trim();
    if (payload && payload.selectableCount != null) body.selectableCount = payload.selectableCount;
    if (payload && payload.replyid) body.replyid = payload.replyid;

    var res = await fetch(base + '/send/menu', {
      method: 'POST',
      headers: authHeaders(cx),
      body: JSON.stringify(body),
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      throw new Error(data.message || data.error || ('HTTP ' + res.status));
    }
    return data;
  }

  global.HubLabelApi = {
    EVOLUTION_DEFAULT: EVOLUTION_DEFAULT,
    normalizeProvedor: normalizeProvedor,
    isUazapi: isUazapi,
    baseUrl: baseUrl,
    instanceToken: instanceToken,
    authHeaders: authHeaders,
    ensureUrlApi: ensureUrlApi,
    isOpenState: isOpenState,
    connectionState: connectionState,
    fetchContacts: fetchContacts,
    fetchGroups: fetchGroups,
    checkWhatsAppNumbers: checkWhatsAppNumbers,
    connectQr: connectQr,
    logout: logout,
    deleteInstance: deleteInstance,
    sendMenu: sendMenu,
  };
})(typeof window !== 'undefined' ? window : globalThis);
