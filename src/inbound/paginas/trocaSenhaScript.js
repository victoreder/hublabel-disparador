/**
 * Popup "Crie uma nova senha" das telas do sistema.
 *
 * Quem entra com a senha padrão recebe `trocarSenha: true` no login e a tela de
 * login marca `localStorage.hub_trocar_senha = '1'`. Enquanto a marca existir
 * (e houver sessão), qualquer tela do sistema abre este popup, sem botão de
 * fechar, até a senha nova ser gravada em POST /auth/trocar-senha — o token da
 * sessão vai no header pelo script de authScript.js.
 */

/** Telas públicas / sem sessão: não recebem o popup. */
export const TELAS_SEM_TROCA_SENHA = new Set([
  'login',
  'cadastrar',
  'redefinir-senha',
  'acesso-bloqueado',
  'politica-de-privacidade',
  'termos-de-uso',
  'asnn883b28d23dmifbudom',
]);

export function buildTrocaSenhaScript({ backUrl, sessionKey, cor }) {
  const cfg = JSON.stringify({
    url: `${String(backUrl).replace(/\/+$/, '')}/auth/trocar-senha`,
    key: sessionKey,
    cor: `#${cor}`,
    login: `${String(backUrl).replace(/\/+$/, '')}/login`,
  }).replace(/</g, '\\u003c');

  return `<script>(function(){
var C=${cfg};
var FLAG='hub_trocar_senha';
function ler(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function temSessao(){try{var s=JSON.parse(ler(C.key)||'null');return !!(s&&(s.access_token||(s.currentSession&&s.currentSession.access_token)));}catch(e){return false;}}
function abrir(){
if(ler(FLAG)!=='1'||!temSessao()||document.getElementById('hubTrocaSenha'))return;
var css='#hubTrocaSenha{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.65);font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Arial,sans-serif}'+
'#hubTrocaSenha .hts-box{width:100%;max-width:420px;background:#fff;color:#0f172a;border-radius:16px;box-shadow:0 25px 50px -12px rgba(0,0,0,.35);padding:24px;box-sizing:border-box}'+
'#hubTrocaSenha .hts-ico{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;background:'+C.cor+'1a;color:'+C.cor+'}'+
'#hubTrocaSenha h3{margin:0 0 6px;font-size:20px;font-weight:800}'+
'#hubTrocaSenha p{margin:0 0 16px;font-size:14px;line-height:1.5;color:#64748b}'+
'#hubTrocaSenha label{display:block;font-size:13px;font-weight:700;color:#334155;margin:0 0 6px}'+
'#hubTrocaSenha input{width:100%;box-sizing:border-box;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:14px;margin:0 0 14px;color:#0f172a;background:#fff;outline:none}'+
'#hubTrocaSenha input:focus{border-color:'+C.cor+';box-shadow:0 0 0 4px '+C.cor+'22}'+
'#hubTrocaSenha .hts-erro{display:none;color:#dc2626;font-size:13px;font-weight:600;margin:-4px 0 12px}'+
'#hubTrocaSenha button{width:100%;border:0;border-radius:10px;padding:12px;font-size:14px;font-weight:800;color:#fff;background:'+C.cor+';cursor:pointer}'+
'#hubTrocaSenha button[disabled]{opacity:.7;cursor:default}'+
'body.dark-mode #hubTrocaSenha .hts-box{background:#1e293b;color:#f1f5f9}body.dark-mode #hubTrocaSenha label{color:#cbd5e1}body.dark-mode #hubTrocaSenha input{background:#0f172a;border-color:#334155;color:#f1f5f9}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.id='hubTrocaSenha';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','htsTitulo');
w.innerHTML='<form class="hts-box" novalidate>'+
'<div class="hts-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></div>'+
'<h3 id="htsTitulo">Crie uma nova senha</h3>'+
'<p>Você entrou com a senha padrão. Por segurança, defina uma senha só sua para continuar usando o sistema.</p>'+
'<label for="htsNova">Nova senha</label><input type="password" id="htsNova" autocomplete="new-password" placeholder="Mínimo de 8 caracteres">'+
'<label for="htsConf">Confirme a nova senha</label><input type="password" id="htsConf" autocomplete="new-password" placeholder="Repita a nova senha">'+
'<div class="hts-erro" id="htsErro"></div>'+
'<button type="submit" id="htsSalvar">Salvar nova senha</button></form>';
document.body.appendChild(w);
var nova=w.querySelector('#htsNova'),conf=w.querySelector('#htsConf'),erro=w.querySelector('#htsErro'),btn=w.querySelector('#htsSalvar');
function msg(t){erro.textContent=t||'';erro.style.display=t?'block':'none';}
setTimeout(function(){nova.focus();},50);
w.querySelector('form').addEventListener('submit',function(ev){
ev.preventDefault();
if(nova.value.length<8){msg('A nova senha precisa ter pelo menos 8 caracteres.');nova.focus();return;}
if(nova.value!==conf.value){msg('As senhas não conferem.');conf.focus();return;}
msg('');btn.disabled=true;btn.textContent='Salvando...';
fetch(C.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({novaSenha:nova.value})})
.then(function(r){return r.json().catch(function(){return {};}).then(function(b){return {r:r,b:b};});})
.then(function(x){
if(x.r.ok&&x.b&&x.b.ok){try{localStorage.removeItem(FLAG);}catch(e){}
w.querySelector('form').innerHTML='<div class="hts-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div><h3>Senha alterada!</h3><p>Use a nova senha nos próximos acessos.</p>';
setTimeout(function(){w.remove();st.remove();},1600);return;}
if(x.r.status===401){msg('Sua sessão expirou. Entre novamente para trocar a senha.');setTimeout(function(){location.href=C.login;},2000);return;}
msg((x.b&&x.b.error)||'Não foi possível trocar a senha. Tente novamente.');})
.catch(function(){msg('Não foi possível conectar. Verifique sua internet.');})
.then(function(){btn.disabled=false;btn.textContent='Salvar nova senha';});
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',abrir);else abrir();
})();</script>`;
}

/** Coloca o script antes do </body> (o popup precisa do DOM). */
export function injectTrocaSenhaScript(html, script) {
  const idx = html.toLowerCase().lastIndexOf('</body>');
  if (idx < 0) return html + script;
  return html.slice(0, idx) + script + html.slice(idx);
}
