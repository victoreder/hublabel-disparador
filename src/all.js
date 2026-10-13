import { startEvolution } from './apps/evolution.js';
import { startInbound } from './apps/inbound.js';
import { startMeta } from './apps/meta.js';
import { runServices } from './runtime.js';

// Modo tudo em um: Meta + Evolution/UazAPI + inbound num único container/processo.
// Não rode junto com os serviços separados (index.js, workers/evolution.js, inbound.js) na mesma
// instalação: os disparos e crons seriam executados em dobro.
runServices('tudo em um', [startInbound, startMeta, startEvolution]);
