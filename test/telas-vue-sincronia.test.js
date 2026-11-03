import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// As telas em Vue (web/telas/<slug>) são geradas do HTML de public/pages/<slug>.html por
// scripts/migrar-tela-vue.mjs. Enquanto o HTML antigo for o plano B, uma mudança numa tela precisa
// chegar às duas versões: este teste gera cada tela de novo a partir do HTML atual e compara com o que
// está em web/. Se falhar, rode `node scripts/migrar-tela-vue.mjs <slug> --forcar` e confira com
// `npm run test:telas -- --vue <slug>`.

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Telas ajustadas à mão depois de geradas: não dá para regerar (mudança nelas é feita no Vue e no HTML). */
const FEITAS_A_MAO = new Set([
  'asnn883b28d23dmifbudom', // promover o primeiro super admin: reescrita em Vue de verdade
  'acesso-bloqueado',
]);

function arquivos(pasta) {
  const lista = [];
  (function andar(p) {
    for (const nome of readdirSync(p)) {
      const c = join(p, nome);
      if (statSync(c).isDirectory()) andar(c);
      else lista.push(relative(pasta, c));
    }
  })(pasta);
  return lista.sort();
}

const telas = readdirSync(join(raiz, 'web/telas')).filter((t) => !FEITAS_A_MAO.has(t)).sort();

test('telas em Vue estão em dia com o HTML de public/pages', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'telas-sincronia-'));
  try {
    const desatualizadas = [];
    for (const slug of telas) {
      execFileSync(process.execPath, [join(raiz, 'scripts/migrar-tela-vue.mjs'), slug, `--destino=${tmp}`], { stdio: 'pipe' });
      const atual = join(raiz, 'web/telas', slug);
      const gerada = join(tmp, slug);
      const a = arquivos(atual);
      const g = arquivos(gerada);
      const iguais =
        a.join('\n') === g.join('\n') && a.every((f) => readFileSync(join(atual, f)).equals(readFileSync(join(gerada, f))));
      if (!iguais) desatualizadas.push(slug);
    }
    assert.deepEqual(desatualizadas, [], `telas em Vue desatualizadas em relação a public/pages: ${desatualizadas.join(', ')}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
