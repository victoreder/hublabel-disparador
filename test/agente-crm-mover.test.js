import test from 'node:test';
import assert from 'node:assert/strict';

process.env.SUPABASE_SERVICE_ROLE_KEY ??= 'test';
process.env.SUPABASE_URL ??= 'http://localhost';

const { isMovimentoCrm, manterUltimoMovimentoCrm } = await import('../src/inbound/agent/actions.js');

const mover = (quadroId, etapaId) => ({
  type: 'action',
  content: { tipo: 'crm', dados: { modo: 'mover', quadroId, etapaId } },
});

test('vários movimentos no mesmo quadro: fica só o último', () => {
  const segs = [
    { type: 'text', content: 'Oi' },
    mover(1, 10),
    mover(1, 11),
    { type: 'action', content: { tipo: 'adicionar-etiqueta', dados: { etiquetaId: 3 } } },
    mover(1, 12),
  ];
  const out = manterUltimoMovimentoCrm(segs);
  assert.equal(out.length, 3);
  assert.deepEqual(
    out.filter((s) => isMovimentoCrm(s.content)).map((s) => s.content.dados.etapaId),
    [12],
  );
});

test('quadros diferentes mantêm um movimento cada; criar/preencher não são cortados', () => {
  const criar = { type: 'action', content: { tipo: 'crm', dados: { modo: 'criar', quadroId: 1, etapaId: 9 } } };
  const preencher = { type: 'action', content: { tipo: 'crm-preencher', dados: { quadroId: 1 } } };
  const out = manterUltimoMovimentoCrm([criar, mover(1, 10), mover(2, 20), preencher, mover(1, 11)]);
  assert.deepEqual(out, [criar, mover(2, 20), preencher, mover(1, 11)]);
});

test('isMovimentoCrm reconhece aliases e chip antigo só com etapaId', () => {
  assert.equal(isMovimentoCrm({ tipo: 'crm_mover', dados: {} }), true);
  assert.equal(isMovimentoCrm({ tipo: 'crm', dados: { etapaId: 5 } }), true);
  assert.equal(isMovimentoCrm({ tipo: 'crm', dados: { etapaId: 5, observacoes: true } }), false);
  assert.equal(isMovimentoCrm({ tipo: 'crm-criar', dados: { etapaId: 5 } }), false);
});
