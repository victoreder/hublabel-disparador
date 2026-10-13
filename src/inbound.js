import { startInbound } from './apps/inbound.js';
import { runServices } from './runtime.js';

// Telas, ações e webhooks. Modo tudo em um: src/all.js
runServices('inbound', [startInbound]);
