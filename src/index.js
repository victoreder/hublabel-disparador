import { startMeta } from './apps/meta.js';
import { runServices } from './runtime.js';

// Disparador Meta (API Oficial). Modo tudo em um: src/all.js
runServices('meta', [startMeta]);
