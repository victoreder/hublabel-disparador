/**
 * Módulo que as telas otimizadas importam no lugar do supabase-js do CDN (ver otimizar.js).
 * Reexporta a biblioteca (mesma versão, 2.95.0) e só muda uma coisa no cliente criado:
 *
 * `auth.getUser()` sem argumento vai ao servidor de Auth a cada chamada, e as telas chamam
 * de 3 a 8 vezes ao abrir (menu, admin, conta...), além de a cada ação (ex.: responder no
 * chat). Aqui o resultado fica guardado por 60 s para o mesmo token de sessão: chamadas
 * simultâneas viram uma só, token novo (renovação/login) busca de novo, e logout ou
 * alteração do usuário limpa o cache. Erro nunca fica guardado.
 */
export function buildSupabaseTelasModule(supabaseJsUrl) {
  const url = JSON.stringify(supabaseJsUrl);
  return `import * as base from ${url};
export * from ${url};

const TTL_GET_USER_MS = 60000;

function copiar(res) {
  try { return typeof structuredClone === 'function' ? structuredClone(res) : res; } catch (e) { return res; }
}

function cacheGetUser(auth) {
  const original = auth.getUser.bind(auth);
  let cache = null;
  auth.getUser = async function (jwt) {
    if (jwt !== undefined) return original(jwt);
    let token = null;
    try {
      const { data } = await auth.getSession();
      token = (data && data.session && data.session.access_token) || null;
    } catch (e) {}
    if (!token) return original();
    const agora = Date.now();
    if (!cache || cache.token !== token || agora - cache.em >= TTL_GET_USER_MS) {
      const promessa = original().then(
        (res) => {
          if (!res || res.error || !res.data || !res.data.user) {
            if (cache && cache.promessa === promessa) cache = null;
          }
          return res;
        },
        (err) => {
          if (cache && cache.promessa === promessa) cache = null;
          throw err;
        },
      );
      cache = { token, em: agora, promessa };
    }
    return copiar(await cache.promessa);
  };
  auth.onAuthStateChange((evento) => {
    if (evento === 'SIGNED_OUT' || evento === 'USER_UPDATED' || evento === 'SIGNED_IN') cache = null;
  });
}

export function createClient(supabaseUrl, supabaseKey, options) {
  const client = base.createClient(supabaseUrl, supabaseKey, options);
  try { cacheGetUser(client.auth); } catch (e) {}
  return client;
}
`;
}
