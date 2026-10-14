/**
 * Aviso "Nova versão disponível" das telas do sistema (igual ao n8n).
 *
 * Pergunta a GET /sistema/versao (com a sessão — ver authScript.js); se houver
 * versão nova e quem está logado é o super admin, mostra um cartão no canto da
 * tela com link para a aba Atualizações do painel admin. "Agora não" esconde o aviso até sair a próxima
 * versão. A resposta fica 10 min no sessionStorage para não consultar a cada tela
 * (só quando veio completa: sem a última versão, a próxima tela pergunta de novo).
 */
export function buildAvisoAtualizacaoScript({ backUrl, sessionKey, cor }) {
  const base = String(backUrl).replace(/\/+$/, '');
  const cfg = JSON.stringify({
    url: `${base}/sistema/versao`,
    pagina: `${base}/adminpannel#atualizacoes`,
    key: sessionKey,
    cor: `#${cor}`,
  }).replace(/</g, '\\u003c');

  return `<script>(function(){
var C=${cfg};
var CACHE='hub_versao',DISP='hub_versao_dispensada',TTL=10*60*1000;
function ler(s,k){try{return s.getItem(k);}catch(e){return null;}}
function gravar(s,k,v){try{s.setItem(k,v);}catch(e){}}
function temSessao(){try{var s=JSON.parse(ler(localStorage,C.key)||'null');return !!(s&&(s.access_token||(s.currentSession&&s.currentSession.access_token)));}catch(e){return false;}}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
function mostrar(v){
if(!v||!v.disponivel||!v.ultima||ler(localStorage,DISP)===v.ultima||document.getElementById('hubAvisoVersao'))return;
var css='#hubAvisoVersao{position:fixed;right:16px;bottom:16px;z-index:2147482000;width:calc(100% - 32px);max-width:340px;box-sizing:border-box;background:#fff;color:#0f172a;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 20px 40px -12px rgba(15,23,42,.35);padding:16px;font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",Arial,sans-serif}'+
'#hubAvisoVersao .hav-top{display:flex;gap:12px;align-items:flex-start}'+
'#hubAvisoVersao .hav-ico{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:'+C.cor+'1a;color:'+C.cor+'}'+
'#hubAvisoVersao b{display:block;font-size:14px;font-weight:800;margin:0 0 2px}'+
'#hubAvisoVersao p{margin:0;font-size:13px;line-height:1.45;color:#64748b}'+
'#hubAvisoVersao .hav-acoes{display:flex;gap:8px;margin-top:12px}'+
'#hubAvisoVersao a,#hubAvisoVersao button{flex:1;text-align:center;border-radius:9px;padding:9px 10px;font-size:13px;font-weight:700;cursor:pointer;text-decoration:none;font-family:inherit}'+
'#hubAvisoVersao a{background:'+C.cor+';color:#fff;border:0}'+
'#hubAvisoVersao button{background:transparent;color:#475569;border:1px solid #e2e8f0}'+
'body.dark-mode #hubAvisoVersao{background:#1e293b;color:#f1f5f9;border-color:#334155}body.dark-mode #hubAvisoVersao p{color:#94a3b8}body.dark-mode #hubAvisoVersao button{color:#cbd5e1;border-color:#334155}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.id='hubAvisoVersao';w.setAttribute('role','status');
w.innerHTML='<div class="hav-top"><div class="hav-ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg></div>'+
'<div><b>Nova versão disponível</b><p>A versão '+esc(v.ultima)+' já pode ser instalada. Você está na '+esc(v.atual)+'.</p></div></div>'+
'<div class="hav-acoes"><button type="button">Agora não</button><a href="'+esc(C.pagina)+'">Como atualizar</a></div>';
document.body.appendChild(w);
w.querySelector('button').addEventListener('click',function(){gravar(localStorage,DISP,v.ultima);w.remove();st.remove();});
}
function iniciar(){
if(!temSessao())return;
try{var c=JSON.parse(ler(sessionStorage,CACHE)||'null');if(c&&Date.now()-c.em<TTL)return mostrar(c.v);}catch(e){}
fetch(C.url).then(function(r){return r.ok?r.json():null;}).then(function(v){
if(!v)return;
// Só guarda resposta completa: sem a última versão (servidor fora), a próxima tela pergunta de novo.
if(v.ultima||!v.superAdmin)gravar(sessionStorage,CACHE,JSON.stringify({em:Date.now(),v:v}));
mostrar(v);
}).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();</script>`;
}
