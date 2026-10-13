import { startEvolution } from '../apps/evolution.js';
import { runServices } from '../runtime.js';

// Disparador Evolution/UazAPI. Modo tudo em um: src/all.js
runServices('Evolution', [startEvolution]);
