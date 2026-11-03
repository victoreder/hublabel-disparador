/**
 * Aviso "Cadastre sua chave de IA" das telas que usam IA (planos com "iaChaveCliente").
 *
 * Define `window.hubExigirChaveIa()`: pergunta a POST /config-ia-conta (com a
 * sessão — ver authScript.js) e resolve `true` quando a IA pode ser usada. Se o
 * plano usa a chave do cliente e a conta ainda não cadastrou, mostra um aviso com
 * o botão para Configurações > Inteligência Artificial e resolve `false`.
 * Falha de rede não bloqueia: o servidor recusa a chamada de IA de qualquer jeito.
 */

/** Telas com ações de IA (criar agente, gerar mensagens/e-mail). */
export const TELAS_COM_CHAVE_IA = new Set([
  'agentes-ia',
  'disparos-individuais',
  'disparos-grupos',
  'disparos-email',
  'disparos-apioficial',
]);

export function buildChaveIaScript({ backUrl, cor }) {
  const base = String(backUrl).replace(/\/+$/, '');
  const cfg = JSON.stringify({
    url: `${base}/config-ia-conta`,
    pagina: `${base}/configuracoes?aba=ia`,
    cor: `#${cor}`,
  }).replace(/</g, '\\u003c');

  return `<script>(function(){
var C=${cfg};
function aviso(){
if(document.getElementById('hubAvisoChaveIa'))return;
var css='#hubAvisoChaveIa{position:fixed;inset:0;z-index:2147482500;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Arial,sans-serif}'+
'#hubAvisoChaveIa .hci-box{width:100%;max-width:420px;box-sizing:border-box;background:#fff;color:#0f172a;border-radius:16px;box-shadow:0 25px 50px -12px rgba(15,23,42,.45);padding:22px}'+
'#hubAvisoChaveIa .hci-ico{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:'+C.cor+'1a;color:'+C.cor+';margin-bottom:12px}'+
'#hubAvisoChaveIa b{display:block;font-size:16px;font-weight:800;margin:0 0 6px}'+
'#hubAvisoChaveIa p{margin:0;font-size:14px;line-height:1.5;color:#64748b}'+
'#hubAvisoChaveIa .hci-acoes{display:flex;gap:8px;margin-top:18px}'+
'#hubAvisoChaveIa a,#hubAvisoChaveIa button{flex:1;text-align:center;border-radius:10px;padding:10px 12px;font-size:14px;font-weight:700;cursor:pointer;text-decoration:none;font-family:inherit}'+
'#hubAvisoChaveIa a{background:'+C.cor+';color:#fff;border:0}'+
'#hubAvisoChaveIa button{background:transparent;color:#475569;border:1px solid #e2e8f0}'+
'body.dark-mode #hubAvisoChaveIa .hci-box{background:#1e293b;color:#f1f5f9}body.dark-mode #hubAvisoChaveIa p{color:#94a3b8}body.dark-mode #hubAvisoChaveIa button{color:#cbd5e1;border-color:#334155}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.id='hubAvisoChaveIa';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
w.innerHTML='<div class="hci-box"><div class="hci-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></div>'+
'<b>Cadastre sua chave de IA primeiro</b><p>Seu plano usa a sua própria API key da OpenAI. Cadastre a chave em Configurações &gt; Inteligência Artificial para usar a IA.</p>'+
'<div class="hci-acoes"><button type="button">Agora não</button><a href="'+C.pagina+'">Ir para Configurações</a></div></div>';
document.body.appendChild(w);
function fechar(){w.remove();st.remove();}
w.querySelector('button').addEventListener('click',fechar);
w.addEventListener('click',function(e){if(e.target===w)fechar();});
}
window.hubExigirChaveIa=function(){
return fetch(C.url,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
.then(function(r){return r.ok?r.json():null;})
.then(function(info){if(info&&info.iaChaveCliente&&!info.configurada){aviso();return false;}return true;})
.catch(function(){return true;});
};
})();</script>`;
}
