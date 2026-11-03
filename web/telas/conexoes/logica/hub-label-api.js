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

  function isTruthyConnectedFlag(v) {
    return v === true || v === 1 || v === '1' || v === 'true';
  }

  function isUazOpenStatus(status) {
    status = String(status || '').toLowerCase();
    return (
      status === 'connected' ||
      status === 'open' ||
      status === 'online' ||
      status === 'authenticated' ||
      status === 'inchat' ||
      status === 'in_chat'
    );
  }

  function extractUazStatusString(statusPayload) {
    if (!statusPayload || typeof statusPayload !== 'object') return '';
    if (isTruthyConnectedFlag(statusPayload.connected) || isTruthyConnectedFlag(statusPayload.loggedIn) || isTruthyConnectedFlag(statusPayload.loggedin)) {
      return 'connected';
    }
    var inst = statusPayload.instance;
    if (inst && typeof inst === 'object') {
      if (isTruthyConnectedFlag(inst.connected) || isTruthyConnectedFlag(inst.loggedIn)) return 'connected';
    }
    var st = statusPayload.status;
    if (st && typeof st === 'object') {
      if (isTruthyConnectedFlag(st.connected) || isTruthyConnectedFlag(st.loggedIn)) return 'connected';
      st = st.state || st.status || '';
    }
    if (!st && inst && typeof inst === 'object') {
      st = inst.status || inst.state || '';
    }
    if (st && typeof st === 'object') st = st.state || st.status || '';
    if (!st) st = statusPayload.state || statusPayload.connection || '';
    if (st && typeof st === 'object') return '';
    return String(st || '');
  }

  function mapUazStatusToEvolutionShape(statusPayload) {
    var status = extractUazStatusString(statusPayload).toLowerCase();
    var open = isUazOpenStatus(status);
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
    if (isUazOpenStatus(extractUazStatusString(statusData.raw || statusData))) return true;
    var state = (
      (statusData.instance && statusData.instance.state) ||
      statusData.state ||
      (typeof statusData.status === 'string' ? statusData.status : '') ||
      statusData.connectionState ||
      ''
    );
    return isUazOpenStatus(state);
  }

  async function connectionState(conexao, instanceName, options) {
    options = options || {};
    var merged = Object.assign({}, conexao || {}, {
      instanceName: instanceName || (conexao && (conexao.instanceName || conexao.instance_name))
    });
    var cx = await ensureUrlApi(merged);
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

  function normalizeQrImage(value) {
    if (value == null || typeof value !== 'string') return null;
    var s = value.trim();
    if (!s) return null;
    if (s.indexOf('data:image') === 0) return s;
    if (s.indexOf('iVBOR') === 0 || s.indexOf('/9j/') === 0) {
      return 'data:image/png;base64,' + s;
    }
    if (s.length > 100 && /^[A-Za-z0-9+/=\s]+$/.test(s)) {
      return 'data:image/png;base64,' + s.replace(/\s/g, '');
    }
    return null;
  }

  function extractQrBase64(data, depth) {
    if (depth == null) depth = 0;
    if (depth > 4 || data == null) return null;
    var fromStr = normalizeQrImage(data);
    if (fromStr) return fromStr;
    if (typeof data !== 'object') return null;
    var keys = ['base64', 'qrcode', 'qrCode', 'qr', 'QR', 'qrcodeBase64', 'qrBase64'];
    for (var i = 0; i < keys.length; i++) {
      var hit = extractQrBase64(data[keys[i]], depth + 1);
      if (hit) return hit;
    }
    var nests = ['instance', 'status', 'data', 'result', 'response'];
    for (var j = 0; j < nests.length; j++) {
      var hit2 = extractQrBase64(data[nests[j]], depth + 1);
      if (hit2) return hit2;
    }
    return null;
  }

  async function connectQr(conexao, instanceName) {
    var merged = Object.assign({}, conexao || {}, {
      instanceName: instanceName || (conexao && (conexao.instanceName || conexao.instance_name))
    });
    var cx = await ensureUrlApi(merged);
    var name = instanceName || cx.instanceName;
    var base = baseUrl(cx);
    if (isUazapi(cx)) {
      if (!base) throw new Error('URL da UazAPI ausente na conexão');
      var headers = authHeaders(cx);
      var res = await fetch(base + '/instance/connect', {
        method: 'POST',
        headers: headers,
        body: '{}',
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(data.message || data.error || 'Falha ao gerar QR UazAPI');
      var qr = extractQrBase64(data);
      if (!qr) {
        var fallbacks = ['/instance/status', '/instance/connect', '/instance/qrcode'];
        for (var f = 0; f < fallbacks.length && !qr; f++) {
          var rFall = await fetch(base + fallbacks[f], { method: 'GET', headers: headers });
          var dFall = await rFall.json().catch(function () { return {}; });
          qr = extractQrBase64(dFall);
          if (qr) data = dFall;
        }
      }
      if (!qr) {
        await new Promise(function (resolve) { setTimeout(resolve, 600); });
        var rSt = await fetch(base + '/instance/status', { method: 'GET', headers: headers });
        var dSt = await rSt.json().catch(function () { return {}; });
        qr = extractQrBase64(dSt);
        if (qr) data = dSt;
      }
      return {
        base64: qr,
        qrcode: qr,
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

  function extractPhoneFromPayload(data) {
    if (!data || typeof data !== 'object') return '';
    var raw = data.raw && typeof data.raw === 'object' ? data.raw : data;
    var candidates = [
      raw.phone, raw.Phone, raw.number, raw.wid, raw.jid, raw.owner, raw.wuid, raw.ownerJid,
      raw.user && (raw.user.id || raw.user.jid || raw.user.phone || raw.user.number),
      raw.instance && (raw.instance.owner || raw.instance.wuid || raw.instance.phone || raw.instance.jid),
      raw.status && (raw.status.phone || raw.status.jid || raw.status.wid),
      raw.info && (raw.info.phone || raw.info.jid || raw.info.wid)
    ];
    for (var i = 0; i < candidates.length; i++) {
      var v = candidates[i];
      if (v == null) continue;
      var s = String(v).trim();
      if (!s) continue;
      s = s.replace(/@.*/, '').replace(/:.*$/, '').replace(/\D/g, '');
      if (s.length >= 10 && s.length <= 15) return s;
    }
    return '';
  }

  function extractPhotoFromPayload(data) {
    if (!data || typeof data !== 'object') return '';
    var raw = data.raw && typeof data.raw === 'object' ? data.raw : data;
    var candidates = [
      raw.profilePicUrl, raw.profilePictureUrl, raw.profilePic, raw.imgUrl, raw.picture, raw.avatar, raw.url,
      raw.user && (raw.user.profilePicUrl || raw.user.profilePictureUrl || raw.user.imgUrl),
      raw.instance && (raw.instance.profilePicUrl || raw.instance.profilePictureUrl),
      raw.status && (raw.status.profilePicUrl || raw.status.profilePictureUrl)
    ];
    for (var i = 0; i < candidates.length; i++) {
      var v = candidates[i];
      if (typeof v === 'string' && /^https?:\/\//i.test(v.trim())) return v.trim();
    }
    return '';
  }

  async function fetchInstanceProfile(conexao, instanceName) {
    var cx = await ensureUrlApi(Object.assign({}, conexao || {}, {
      instanceName: instanceName || (conexao && (conexao.instanceName || conexao.instance_name))
    }));
    var statusData = await connectionState(cx, instanceName);
    var phone = extractPhoneFromPayload(statusData);
    var foto = extractPhotoFromPayload(statusData);
    var base = baseUrl(cx);
    if (isUazapi(cx) && base && phone && !foto) {
      var picPaths = [
        '/contact/profilepic?number=' + encodeURIComponent(phone),
        '/misc/profile-pic?number=' + encodeURIComponent(phone)
      ];
      for (var i = 0; i < picPaths.length && !foto; i++) {
        try {
          var r = await fetch(base + picPaths[i], { method: 'GET', headers: authHeaders(cx) });
          var d = await r.json().catch(function () { return {}; });
          foto = extractPhotoFromPayload(d);
          if (!foto && typeof d.url === 'string' && /^https?:\/\//i.test(d.url)) foto = d.url.trim();
        } catch (e) {}
      }
    }
    return { phone: phone, foto: foto, raw: statusData };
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
    checkWhatsAppNumbers: checkWhatsAppNumbers,
    extractQrBase64: extractQrBase64,
    connectQr: connectQr,
    logout: logout,
    deleteInstance: deleteInstance,
    sendMenu: sendMenu,
    extractPhoneFromPayload: extractPhoneFromPayload,
    extractPhotoFromPayload: extractPhotoFromPayload,
    fetchInstanceProfile: fetchInstanceProfile,
  };
})(typeof window !== 'undefined' ? window : globalThis);
