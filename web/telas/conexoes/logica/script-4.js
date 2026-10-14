import { documentoCarregando, documentoCarregado } from '@/nucleo/legado.js';

// Enquanto este código roda, document.readyState é 'loading' (como no <script> do HTML antigo).
documentoCarregando();
(function initMetaOAuth() {
  const N8N_TOKEN_URL = (typeof window.getWebhookBaseUrl === "function"
      ? window.getWebhookBaseUrl()
      : "__HUB_BACK_URL__") + "/meta-token";

  let metaAppId = null;
  let metaConfigId = null;
  let metaFbInited = false;
  let metaConfigCarregada = false;
  let metaConfigUiLiberada = false;
  let sessionData = null;
  let pendingAuthCode = null;
  let embeddedSignupEvent = null;
  let embeddedSignupFalha = null;
  let sessionWaitTimer = null;
  // Espera máxima pelo evento FINISH (com waba_id/phone_number_id) depois que o code chega.
  // O code expira em 30s, então a espera precisa ser curta.
  const SESSION_WAIT_MS = 2500;
  let metaConectando = false;
  let metaPendingNomeConexao = null;
  let metaReconexaoConexaoId = null;
  const MSG_SELECAO_NUMERO = "Não foi possível salvar o número, por favor tente novamente, sem sair da aba durante o processo.";
  const MSG_MISSING_PERMISSION = "A Meta recusou por falta de permissão. No popup, aceite todas as permissões pedidas, selecione a conta WhatsApp Business e o número, e tente conectar de novo. Se persistir, peça ao administrador do Business Manager para conceder acesso ao app nesta WABA.";

  function tryInitMetaFb() {
    if (metaFbInited || !window.metaSdkReady || !metaAppId || typeof FB === "undefined") return;
    FB.init({
      appId: metaAppId,
      autoLogAppEvents: true,
      xfbml: true,
      version: "v25.0"
    });
    metaFbInited = true;
  }
  window.tryInitMetaFb = tryInitMetaFb;

  async function loadMetaSdkConfig() {
    if (!window.supabase) return false;
    try {
      const ehSuperAdmin = typeof window.usuarioEhSuperAdminPlataforma === 'function'
        ? await window.usuarioEhSuperAdminPlataforma()
        : false;
      const { data: rpcData, error } = await window.supabase.rpc("get_config_api_oficial_sdk");
      if (error) {
        console.error("Erro ao carregar config API Oficial:", error);
        metaConfigCarregada = false;
        metaConfigUiLiberada = false;
        return false;
      }
      let data = rpcData;
      if ((!data || !data.app_id || !data.config_id) && ehSuperAdmin) {
        const { data: row, error: rowError } = await window.supabase
          .from("SAAS_Config_ApiOficial")
          .select("app_id, config_id, visivel")
          .eq("id", 1)
          .maybeSingle();
        if (!rowError && row && row.app_id && row.config_id) {
          data = {
            app_id: row.app_id,
            config_id: row.config_id,
            visivel: row.visivel === true
          };
        }
      }
      if (!data || !data.app_id || !data.config_id) {
        metaConfigCarregada = false;
        metaConfigUiLiberada = false;
        return false;
      }
      metaAppId = data.app_id;
      metaConfigId = data.config_id;
      const visivel = data.visivel === true;
      metaConfigUiLiberada = visivel || ehSuperAdmin;
      metaConfigCarregada = metaConfigUiLiberada;
      if (metaConfigCarregada) {
        tryInitMetaFb();
      }
      if (typeof window.aplicarVisibilidadeOpcaoApiOficialConexao === 'function') {
        window.aplicarVisibilidadeOpcaoApiOficialConexao();
      }
      return metaConfigUiLiberada;
    } catch (err) {
      console.error("Erro ao carregar config API Oficial:", err);
      metaConfigCarregada = false;
      metaConfigUiLiberada = false;
      return false;
    }
  }

  async function aguardarMetaConfig() {
    for (let i = 0; i < 30; i++) {
      if (metaConfigCarregada) return true;
      if (window.supabase) {
        const ok = await loadMetaSdkConfig();
        if (ok) return true;
      }
      await new Promise(function (r) { setTimeout(r, 200); });
    }
    return metaConfigCarregada;
  }

  function origemFacebookPermitida(origin) {
    return origin === "https://www.facebook.com"
      || origin === "https://web.facebook.com"
      || origin === "https://business.facebook.com";
  }

  function normalizarSessionData(raw) {
    if (!raw) return null;
    var obj = raw;
    if (typeof raw === "string") {
      try { obj = JSON.parse(raw); } catch (e) { return null; }
    }
    if (!obj || typeof obj !== "object") return null;
    var nested = obj.data && typeof obj.data === "object" ? obj.data : null;
    var waba = obj.waba_id || obj.wabaId || (nested && (nested.waba_id || nested.wabaId)) || null;
    var phone = obj.phone_number_id || obj.phoneNumberId || (nested && (nested.phone_number_id || nested.phoneNumberId)) || null;
    var biz = obj.business_id || obj.businessId || (nested && (nested.business_id || nested.businessId)) || null;
    if (!waba && !phone) return null;
    return {
      waba_id: waba ? String(waba) : null,
      phone_number_id: phone ? String(phone) : null,
      business_id: biz ? String(biz) : null
    };
  }

  var EVENTOS_CONCLUSAO_EMBEDDED = {
    FINISH: true,
    FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING: true,
    FINISH_ONLY_WABA: true
  };

  function limparSessionWaitTimer() {
    if (sessionWaitTimer) {
      clearTimeout(sessionWaitTimer);
      sessionWaitTimer = null;
    }
  }

  function tentarEnviarMetaToken() {
    if (!pendingAuthCode) return false;
    limparSessionWaitTimer();
    var code = pendingAuthCode;
    pendingAuthCode = null;
    enviarMetaTokenParaN8n(code);
    return true;
  }

  window.addEventListener("message", function (event) {
    if (!origemFacebookPermitida(event.origin)) return;
    try {
      const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      if (!data || data.type !== "WA_EMBEDDED_SIGNUP") return;
      if (data.event && EVENTOS_CONCLUSAO_EMBEDDED[data.event]) {
        embeddedSignupEvent = data.event;
        sessionData = normalizarSessionData(data.data) || normalizarSessionData(data) || sessionData;
        if (metaConectando) {
          mostrarMetaConfigurandoOverlay(
            "Configurando API Oficial",
            "Aguarde... estamos salvando a conexão e configurando o webhook da Meta."
          );
        }
        tentarEnviarMetaToken();
      } else if (data.event === "CANCEL" || data.event === "ERROR") {
        var info = data.data || {};
        embeddedSignupFalha = {
          event: data.event,
          current_step: info.current_step || null,
          error_message: info.error_message || null,
          error_code: info.error_code || null,
          session_id: info.session_id || null
        };
        console.warn("Embedded Signup " + data.event + ":", embeddedSignupFalha);
      }
    } catch (e) {}
  });

  function mensagemFalhaEmbeddedSignup() {
    var f = embeddedSignupFalha;
    if (!f) return "Conexão cancelada.";
    if (f.error_message) {
      var msg = "A Meta retornou um erro: " + f.error_message;
      if (f.error_code) msg += " (código " + f.error_code + ")";
      if (f.session_id) msg += ". ID da sessão: " + f.session_id;
      return msg;
    }
    if (f.current_step) {
      return "Conexão cancelada na etapa \"" + f.current_step + "\". Conclua todas as etapas na janela da Meta para conectar.";
    }
    return "Conexão cancelada.";
  }

  const META_OAUTH_ERRORS = {
    whitelabel_notify_failed: "Não foi possível concluir a conexão após a autorização na Meta. Tente novamente.",
    internal_error: "Erro interno ao conectar com a Meta. Tente novamente em instantes.",
    meta_oauth_error: "A Meta recusou ou cancelou a autorização.",
    missing_code: "Autorização incompleta. Clique em Conectar API Oficial e tente de novo.",
    missing_waba_ids: MSG_SELECAO_NUMERO,
    missing_permission: MSG_MISSING_PERMISSION,
    token_exchange_failed: "Não foi possível trocar o código de autorização por token. Tente novamente.",
    subscribe_failed: "Não foi possível inscrever o app na conta WhatsApp Business.",
    webhook_override_failed: "Conexão autorizada, mas falhou ao configurar o webhook de mensagens.",
    save_failed: "Autorização concluída, mas não foi possível salvar a conexão no sistema."
  };

  function traduzirMensagemErroMeta(texto) {
    var msg = texto == null ? "" : String(texto);
    msg = msg.replace(/^Error:\s*/i, "").trim();
    if (/missing permission/i.test(msg) || /\(#200\)/.test(msg)) {
      return MSG_MISSING_PERMISSION;
    }
    return msg;
  }

  function getMetaOAuthErrorMessage(reason, message) {
    var traduzida = traduzirMensagemErroMeta(message);
    if (traduzida) {
      return traduzida;
    }
    if (reason && META_OAUTH_ERRORS[reason]) {
      return META_OAUTH_ERRORS[reason];
    }
    if (reason) {
      return "Não foi possível conectar a API Oficial (" + reason + ").";
    }
    return "Não foi possível conectar a API Oficial.";
  }

  function getWebhookBasePath() {
    const pathname = window.location.pathname;
    if (pathname === "/webhook" || pathname.startsWith("/webhook/")) {
      return "/webhook";
    }

    const menuWithWebhook = document.querySelector(
      '.menu-item[onclick*="/webhook/"], [href*="/webhook/"], [onclick*="' + window.location.origin + '/webhook/"]'
    );
    if (menuWithWebhook) {
      return "/webhook";
    }

    return "";
  }

  function getConexoesApiPath() {
    return getWebhookBasePath() + "/conexoes";
  }

  function cleanMetaOAuthQueryParams() {
    history.replaceState({}, "", getConexoesApiPath());
  }

  function handleMetaOAuthReturn() {
    const params = new URLSearchParams(window.location.search);

      if (params.get("meta_oauth") === "ok") {
      var conexaoId = params.get("conexaoId");
      if (conexaoId) {
        sessionStorage.setItem("metaUltimaConexaoId", conexaoId);
        window.metaUltimaConexaoId = conexaoId;
        if (typeof window.sincronizarMetaPerfilPosConexao === "function") {
          window.sincronizarMetaPerfilPosConexao(conexaoId);
        }
      }
      cleanMetaOAuthQueryParams();
      if (typeof showSuccess === "function") {
        showSuccess("API Oficial conectada com sucesso!");
      }
      if (typeof carregarConexoes === "function") {
        carregarConexoes();
      }
      return;
    }

    if (params.get("meta_oauth") === "erro") {
      const reason = params.get("meta_oauth_reason");
      cleanMetaOAuthQueryParams();
      if (typeof showError === "function") {
        showError(getMetaOAuthErrorMessage(reason));
      }
    }
  }

  function setMetaButtonLoading(loading) {
    var btnModal = document.getElementById("btnConectarApiOficialModal");
    if (!btnModal) return;
    btnModal.disabled = loading;
    btnModal.setAttribute("aria-busy", loading ? "true" : "false");
    if (loading) {
      if (!btnModal.dataset.originalHtml) {
        btnModal.dataset.originalHtml = btnModal.innerHTML;
      }
      btnModal.textContent = "Conectando...";
    } else if (btnModal.dataset.originalHtml) {
      btnModal.innerHTML = btnModal.dataset.originalHtml;
    }
  }

  function mostrarMetaConfigurandoOverlay(titulo, texto) {
    var overlay = document.getElementById("metaConfigurandoOverlay");
    var tituloEl = document.getElementById("metaConfigurandoTitulo");
    var textoEl = document.getElementById("metaConfigurandoTexto");
    if (tituloEl) tituloEl.textContent = titulo || "Configurando API Oficial";
    if (textoEl) textoEl.textContent = texto || "Aguarde enquanto finalizamos a conexão com a Meta...";
    if (overlay) overlay.classList.add("is-visible");
  }

  function ocultarMetaConfigurandoOverlay() {
    var overlay = document.getElementById("metaConfigurandoOverlay");
    if (overlay) overlay.classList.remove("is-visible");
  }

  async function concluirMetaOAuthSucesso(conexaoId) {
    mostrarMetaConfigurandoOverlay(
      "Configurando API Oficial",
      "Conexão autorizada. Atualizando a lista, aguarde..."
    );
    if (conexaoId != null && conexaoId !== "") {
      sessionStorage.setItem("metaUltimaConexaoId", String(conexaoId));
      window.metaUltimaConexaoId = conexaoId;
      if (typeof window.sincronizarMetaPerfilPosConexao === "function") {
        try {
          window.sincronizarMetaPerfilPosConexao(conexaoId);
        } catch (e) {}
      }
    }
    if (typeof carregarConexoes === "function") {
      try {
        await carregarConexoes();
      } catch (e) {
        console.error("Erro ao atualizar conexões após Meta:", e);
      }
    }
    ocultarMetaConfigurandoOverlay();
    if (typeof showSuccess === "function") {
      showSuccess("API Oficial conectada com sucesso!");
    }
  }

  function concluirMetaOAuthErro(reason, message) {
    ocultarMetaConfigurandoOverlay();
    var texto = getMetaOAuthErrorMessage(reason, message);
    if (typeof showError === "function") {
      showError(texto);
    } else {
      alert(texto);
    }
  }

  function redirectMetaOAuthResult(ok, reason, conexaoId) {
    const base = getConexoesApiPath();
    if (ok) {
      var url = base + "?meta_oauth=ok";
      if (conexaoId != null && conexaoId !== "") {
        url += "&conexaoId=" + encodeURIComponent(conexaoId);
      }
      window.location.href = url;
      return;
    }
    window.location.href =
      base + "?meta_oauth=erro&meta_oauth_reason=" +
      encodeURIComponent(reason || "erro");
  }

  function getContaIdFromCookie() {
    const value = "; " + document.cookie;
    const parts = value.split("; userId=");
    if (parts.length === 2) {
      return parts.pop().split(";").shift() || null;
    }
    return null;
  }

  function metaLoginPermitido() {
    return window.location.protocol === "https:";
  }

  function mensagemErroHttpsMeta() {
    var host = window.location.hostname;
    var porta = window.location.port ? ":" + window.location.port : "";
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
      return "A Meta exige HTTPS. No localhost, pare o servidor e rode: npm run dev:https — depois acesse https://" + host + porta + window.location.pathname;
    }
    return "A conexão com a Meta exige HTTPS. Acesse esta página pelo domínio seguro (ex.: __HUB_BACK_ORIGIN__).";
  }

  function resetMetaConexaoUi(ocultarOverlay) {
    metaConectando = false;
    pendingAuthCode = null;
    limparSessionWaitTimer();
    setMetaButtonLoading(false);
    if (ocultarOverlay !== false) {
      ocultarMetaConfigurandoOverlay();
    }
  }

  function processMetaLoginResponse(response) {
    if (!response.authResponse || !response.authResponse.code) {
      var msgFalha = mensagemFalhaEmbeddedSignup();
      if (typeof showError === "function") {
        showError(msgFalha);
      } else {
        alert(msgFalha);
      }
      resetMetaConexaoUi();
      return;
    }

    pendingAuthCode = response.authResponse.code;
    // O evento FINISH (com os IDs da WABA/número) pode chegar depois do code.
    // Se ainda não chegou, espera um pouco; o listener envia assim que ele chegar.
    if (sessionData) {
      tentarEnviarMetaToken();
      return;
    }
    limparSessionWaitTimer();
    sessionWaitTimer = setTimeout(function () {
      sessionWaitTimer = null;
      tentarEnviarMetaToken();
    }, SESSION_WAIT_MS);
  }

  async function enviarMetaTokenParaN8n(authCode) {
    if (!authCode) {
      if (typeof showError === "function") {
        showError(MSG_SELECAO_NUMERO);
      } else {
        alert(MSG_SELECAO_NUMERO);
      }
      resetMetaConexaoUi();
      return;
    }

    mostrarMetaConfigurandoOverlay(
      "Configurando API Oficial",
      "Aguarde... estamos salvando a conexão e configurando o webhook da Meta."
    );

    var contaId = null;
    try {
      if (typeof obterUserIdComStatus === "function") {
        contaId = await obterUserIdComStatus();
      }
    } catch (err) {
      if (err && err.message === "STATUS_BLOQUEADO") {
        resetMetaConexaoUi();
        return;
      }
      console.error("Erro ao obter contaId:", err);
    }
    if (!contaId) {
      contaId = getContaIdFromCookie();
    }

    var nomeInput = document.getElementById("apiOficialNomeConexaoInput");
    var nomeConexao = metaPendingNomeConexao ||
      (nomeInput && nomeInput.value.trim()) ||
      "WhatsApp Oficial";

    var payload = {
      code: authCode,
      waba_id: (sessionData && sessionData.waba_id) || null,
      phone_number_id: (sessionData && sessionData.phone_number_id) || null,
      business_id: (sessionData && sessionData.business_id) || null,
      NomeConexao: nomeConexao,
      flowType: metaTipoNumero === "coexistencia" ? "coexistence" : "standard",
      embeddedSignupEvent: embeddedSignupEvent ||
        (metaTipoNumero === "coexistencia" ? "FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING" : "FINISH")
    };

    if (metaReconexaoConexaoId != null) {
      payload.conexaoId = metaReconexaoConexaoId;
    } else if (contaId) {
      payload.contaId = contaId;
    }

    fetch(N8N_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () {
          return { ok: false, reason: "internal_error" };
        });
      })
      .then(function (data) {
        if (data.ok) {
          var conexaoId = data.conexaoId;
          metaPendingNomeConexao = null;
          metaReconexaoConexaoId = null;
          return concluirMetaOAuthSucesso(conexaoId);
        }
        var msgErro = data.message;
        if (!msgErro && data.error) {
          msgErro = typeof data.error === "string" ? data.error : data.error.message;
        }
        concluirMetaOAuthErro(data.reason || "internal_error", msgErro);
      })
      .catch(function (error) {
        console.error("Erro ao conectar API Oficial:", error);
        concluirMetaOAuthErro("internal_error");
      })
      .finally(function () {
        resetMetaConexaoUi(false);
      });
  }

  // 'novo' = API Oficial padrao (sem featureType); 'coexistencia' = numero do app WhatsApp Business.
  // Coexistencia exige Acesso Avancado no app da Meta; sem ele o popup da erro #2655111.
  var metaTipoNumero = "novo";

  function prepararConexaoApiOficial(nomeConexao, conexaoId, tipoNumero) {
    metaPendingNomeConexao = nomeConexao || null;
    metaReconexaoConexaoId = conexaoId != null ? conexaoId : null;
    metaTipoNumero = tipoNumero === "coexistencia" ? "coexistencia" : "novo";
  }

  function limparMetaPendente() {
    metaPendingNomeConexao = null;
    metaReconexaoConexaoId = null;
    metaTipoNumero = "novo";
  }

  async function conectarWhatsApp() {
    if (metaConectando) return;

    metaConectando = true;
    sessionData = null;
    pendingAuthCode = null;
    embeddedSignupEvent = null;
    embeddedSignupFalha = null;
    limparSessionWaitTimer();
    setMetaButtonLoading(true);

    var fbLoginStarted = false;

    try {
      const configOk = await aguardarMetaConfig();
      if (!configOk || !metaConfigId) {
        if (typeof showError === "function") {
          showError("API Oficial não configurada. O administrador deve preencher App ID e Config ID no painel admin.");
        } else {
          alert("API Oficial não configurada. O administrador deve preencher App ID e Config ID no painel admin.");
        }
        return;
      }

      if (typeof FB === "undefined" || !metaFbInited) {
        if (typeof showError === "function") {
          showError("SDK da Meta ainda não carregou. Aguarde alguns segundos e tente novamente.");
        } else {
          alert("SDK da Meta ainda não carregou. Aguarde alguns segundos e tente novamente.");
        }
        return;
      }

      if (!metaLoginPermitido()) {
        var msgHttps = mensagemErroHttpsMeta();
        if (typeof showError === "function") {
          showError(msgHttps);
        } else {
          alert(msgHttps);
        }
        return;
      }

      mostrarMetaConfigurandoOverlay(
        "Conectando API Oficial",
        "Conclua a autorização na tela da Meta. Depois disso, aguarde a configuração automática..."
      );

      var metaExtras = { setup: {}, sessionInfoVersion: "3" };
      if (metaTipoNumero === "coexistencia") {
        metaExtras.featureType = "whatsapp_business_app_onboarding";
      }

      FB.login(
        function (response) {
          processMetaLoginResponse(response);
        },
        {
          config_id: metaConfigId,
          response_type: "code",
          override_default_response_type: true,
          redirect_uri: (typeof window.getWebhookBaseUrl === "function" ? window.getWebhookBaseUrl() : "__HUB_BACK_URL__") + "/conexoes",
          extras: metaExtras
        }
      );
      fbLoginStarted = true;
    } catch (prepErr) {
      console.error("Erro ao preparar conexão Meta:", prepErr);
      if (typeof showError === "function") {
        showError("Não foi possível iniciar a conexão com a Meta.");
      } else {
        alert("Não foi possível iniciar a conexão com a Meta.");
      }
    } finally {
      if (!fbLoginStarted) {
        resetMetaConexaoUi();
      }
    }
  }

  function bindMetaOAuthButton() {
    /* Conexão API Oficial via modal (btnConectarApiOficialModal) */
  }

  window.handleMetaOAuthReturn = handleMetaOAuthReturn;
  window.conectarWhatsApp = conectarWhatsApp;
  window.prepararConexaoApiOficial = prepararConexaoApiOficial;
  window.limparMetaPendente = limparMetaPendente;
  window.metaReconectarApiOficial = function (conexaoId, nomeConexao, tipoNumero) {
    prepararConexaoApiOficial(nomeConexao, conexaoId, tipoNumero);
    conectarWhatsApp();
  };

  function initMetaOAuthPage() {
    bindMetaOAuthButton();
    loadMetaSdkConfig().then(function () {
      if (typeof window.aplicarVisibilidadeOpcaoApiOficialConexao === 'function') {
        window.aplicarVisibilidadeOpcaoApiOficialConexao();
      }
    });
  }

  window.isConfigApiOficialDisponivel = function () { return metaConfigUiLiberada; };
  window.verificarOuCarregarConfigApiOficial = loadMetaSdkConfig;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMetaOAuthPage);
  } else {
    initMetaOAuthPage();
  }
})();

documentoCarregado();
