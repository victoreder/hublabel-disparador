import { verificarMostrarMenuAdmin, navigateToPage, normalizeMenuOcultarId, applyMenuOcultarClasses, initMenuOcultar, clearMenuOcultarCache } from '@/nucleo/menu.js';
import { getCookie, setCookie } from '@/nucleo/cookies.js';
// ============================================
        // CONFIGURAÇÃO SUPABASE COM USERID CUSTOMIZADO
        // ============================================
        // 
        // Este código usa contaId de uma tabela customizada (nao do schema auth).
        // Para funcionar corretamente:
        //
        // 1. SEMPRE filtre por contaId nas queries:
        //    .eq('contaId', currentUserId)
        //
        // 2. SEMPRE filtre por contaId no Realtime:
        //    filter: `contaId=eq.${currentUserId}`
        //
        // 3. O Realtime funciona perfeitamente com filtros - apenas eventos
        //    que correspondem ao filtro serao recebidos.
        //
        // 4. RLS pode ser desabilitado ou usado como camada extra de segurança.
        //
        // ============================================

        // Importar Supabase via CDN ESM
        import { createClient } from 'virtual:supabase-telas';

        /**
         * Inicializa o cliente Supabase global (window.supabaseClient)
         * Esta função deve ser chamada uma vez no carregamento da pagina
         */
        function initSupabase() {
            if (window.supabaseClient) {
                return window.supabaseClient;
            }

            console.log('🔧 Inicializando Supabase Client...');
            window.supabaseClient = createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY, {
                auth: {
                    persistSession: true,
                    autoRefreshToken: true,
                    detectSessionInUrl: true,
                    storage: window.localStorage
                },
                // Heartbeat do Realtime num Web Worker: com a aba em segundo plano o navegador
                // segura os timers da página, o heartbeat atrasa e o servidor derruba o socket.
                realtime: { worker: true }
            });

            // Também definir window.supabase para compatibilidade
            window.supabase = window.supabaseClient;

            console.log('✅ Supabase Client inicializado');
            return window.supabaseClient;
        }

        // Inicializar Supabase imediatamente (cliente único)
        const supabase = initSupabase();

        let currentUserId = null;  // Armazena o ID da tabela SAAS_Usuarios (nao o auth_user_id)
        let currentConversationId = null;
        let currentContactName = null;  // Nome ou telefone do contato atual
        let currentConversationFotoPerfil = null;  // Foto de perfil da conversa (avatar nas mensagens recebidas)
        let currentConversationStatus = 'aberto';  // Status de atendimento da conversa atual (aberto, aguardando, fechado)
        let currentConversationPhone = null;      // Telefone da conversa (para detalhes e salvar contato)
        let currentConversationContatoId = null;  // id em SAAS_Contatos (nome salvo na tabela de contatos)
        let currentConversationValidado = false;
        let contactDetailsExtrasLoadSeq = 0;  // evita race ao trocar de conversa (CRM/etiquetas)
        let chatCampoValorModalRowId = null;  // id da linha em SAAS_Valores_Campos_Personalizados ao editar no painel do chat
        let replyingToMessageId = null;  // ID da mensagem que está sendo respondida (null se nao estiver respondendo)
        let replyingToPreviewAuthor = null;  // Nome do autor para o preview (ex.: "Voce", nome do contato)
        let replyingToPreviewText = null;    // Texto do preview (ex.: "Áudio", "Imagem", ou texto da mensagem)
        let signatureActive = false;  // Assinatura: incluir nome nas mensagens de texto (estado em cookie)
        let conversationsSubscription = null;
        /** Canal privado "chat-conta:<contaId>": aviso do banco quando a conversa muda de dono/setor/status. */
        let conversationsContaBroadcastSubscription = null;
        let conversationsContaBroadcastTopico = null;
        /**
         * unsubscribe() do realtime-js é assíncrono: o canal só sai da lista quando o servidor
         * confirma. Pedir de novo o mesmo tópico antes disso devolve o canal que está saindo e a
         * inscrição nova morre junto com ele (ex.: reabrir a mesma conversa). Tópico único evita.
         */
        let realtimeTopicoSeq = 0;
        function topicoRealtimeUnico(base) {
            realtimeTopicoSeq += 1;
            return base + ':' + Date.now().toString(36) + '-' + realtimeTopicoSeq;
        }
        let messagesSubscription = null;
        let conversationsReloadTimer = null;
        /** contaId usado na última inscrição Realtime da sidebar (reinscreve se mudar). */
        let conversationsRealtimeContaId = null;
        /** Evita múltiplos listeners globais ao trocar de conversa (painel de emojis). */
        let chatEmojiPickerGlobalListenersBound = false;

        // Filtro e paginação de conversas (status + conexao + 20 por vez, carregar mais ao rolar para o final)
        const CONVERSATIONS_PAGE_SIZE = 20;
        let currentConversationsStatusFilter = 'aberto';
        /** Ids de conexao aplicados na lista (vazio = todas). Sincronizado em readChatFiltersFromDom ao aplicar filtros. */
        let currentConversationsConexaoIds = [];
        /** Ids de setor aplicados na lista (vazio = todos). Sincronizado em readChatFiltersFromDom. */
        let currentConversationsSetorIds = [];
        let currentConversationConexaoName = null;     // Nome da conexao da conversa atual (header e detalhes)
        let currentConversationAtendenteNome = null;   // Nome do atendente atribuído (painel de detalhes)
        let currentConversationAtendenteId = null;     // SAAS_Usuarios.id do atendente (UUID)
        let currentConversationSetorId = null;         // SAAS_Setores.id
        let currentConversationSetorNome = null;
        let currentConversationIdAgente = null;        // SAAS_AgentesIA.id vinculado à conversa
        let currentConversationAgenteNome = null;
        let currentConversationConexaoPhone = null;     // Telefone da conexao da conversa atual (detalhes)
        let currentConversationConexaoId = null;        // id da conexao da conversa atual
        let currentConversationApiOficial = false;      // true se a conexao usa API Oficial Meta
        let currentConversationIsUazapi = false;         // true se a conexao usa UazAPI (botões /send/menu)
        let apiOficialWindowBlocked = false;            // bloqueio da janela de 24h (API Oficial)
        let chatTemplatesCache = [];                    // templates aprovados da conexao atual
        let chatTemplateSelectedId = null;                // template selecionado no modal
        let currentConversationNota = '';               // Nota/observações da conversa (painel de detalhes)
        let currentContactDetailsCrmCards = [];         // Cards de CRM do painel de detalhes
        let currentContactDetailsCrmEditCardId = null;  // Card selecionado no modal de edicao de CRM
        let currentConversationSavedContactName = '';   // Nome salvo em SAAS_Contatos para avatar recebido
        let currentSignedUserName = '';                 // Nome do usuário logado para avatar enviado
        let currentSignedUserEmail = '';                // Email do usuário logado para fallback de avatar enviado
        let userConnectionsCache = [];                 // Lista { id, NomeConexao, Telefone } do usuário
        let conversationsPaginationState = {
            offset: 0,
            hasMore: true,
            isLoadingMore: false,
            scrollListenerAttached: false
        };
        let conversationsSearchReloadTimer = null;
        let userIdFromAuthCache = null;
        let userIdFromAuthCacheAt = 0;
        let userIdFromAuthPromise = null;
        let conversationCountsTimer = null;
        let conversationCountsRequestInFlight = false;
        let lastConversationCountsKey = null;
        /** Pedido de contagem que chegou enquanto outra estava em andamento (roda ao terminar). */
        let conversationCountsPending = false;
        /** Recarga da lista pelo Realtime: uma por vez, a última pedida sempre roda. */
        let conversationsReloadInFlight = false;
        let conversationsReloadPending = false;
        let conversationsReloadFirstAt = 0;
        let conversationsCountsForcedAt = 0;
        /** Cada carga da lista (não-append) ganha um número; resposta de carga antiga não sobrescreve a nova. */
        let conversationsLoadGeneration = 0;
        let selectConversationSeq = 0;
        const conversationDetailsCache = new Map();
        const contaUsuariosNomeCache = new Map();
        let contaUsuariosNomeCacheContaId = null;
        let contaUsuariosNomeCachePromise = null;

        function getAtendenteNomeFromRow(row) {
            if (!row) return '';
            let emb = row.atendente_usuario;
            if (Array.isArray(emb)) emb = emb[0] || null;
            if (emb && emb.nome != null && String(emb.nome).trim()) return String(emb.nome).trim();
            if (row.atendente_nome != null && String(row.atendente_nome).trim()) return String(row.atendente_nome).trim();
            const id = row.atendente != null && row.atendente !== '' ? String(row.atendente) : '';
            if (id && contaUsuariosNomeCache.has(id)) {
                const n = contaUsuariosNomeCache.get(id);
                if (n) return n;
            }
            return '';
        }

        /** Aplica id/nome do atendente a partir de uma linha de conversa (lista ou detalhe). */
        async function applyAtendenteStateFromRow(row, contaId) {
            if (!row || row.atendente == null || row.atendente === '') return false;
            currentConversationAtendenteId = String(row.atendente);
            const nomeEmb = getAtendenteNomeFromRow(row);
            if (nomeEmb) {
                currentConversationAtendenteNome = nomeEmb;
                return true;
            }
            const resolved = await resolveAtendenteNomeById(row.atendente, contaId || currentUserId || row.contaId);
            if (resolved) currentConversationAtendenteNome = resolved;
            return true;
        }

        /**
         * Garante atendente no estado atual: usa seed da lista/cache e, se preciso, busca só a coluna.
         */
        async function ensureCurrentConversationAtendente(conversaIdNum, seedRow, contaId) {
            if (currentConversationAtendenteId) {
                if (!currentConversationAtendenteNome) {
                    const resolved = await resolveAtendenteNomeById(currentConversationAtendenteId, contaId || currentUserId);
                    if (resolved) currentConversationAtendenteNome = resolved;
                }
                return;
            }
            if (seedRow && seedRow.atendente != null && seedRow.atendente !== '') {
                await applyAtendenteStateFromRow(seedRow, contaId);
                if (currentConversationAtendenteId) return;
            }
            if (isNaN(conversaIdNum)) return;
            try {
                const { data, error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('atendente, atendente_usuario:SAAS_Usuarios!atendente(nome)')
                    .eq('id', conversaIdNum)
                    .maybeSingle();
                if (!error && data) await applyAtendenteStateFromRow(data, contaId);
            } catch (e) {
                console.warn('ensureCurrentConversationAtendente:', e);
            }
            if (!currentConversationAtendenteId) {
                try {
                    const { data, error } = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .select('atendente')
                        .eq('id', conversaIdNum)
                        .maybeSingle();
                    if (!error && data) await applyAtendenteStateFromRow(data, contaId);
                } catch (e2) {
                    console.warn('ensureCurrentConversationAtendente (bare):', e2);
                }
            }
        }

        function getSetorNomeFromRow(row) {
            if (!row) return '';
            let emb = row.setor;
            if (Array.isArray(emb)) emb = emb[0] || null;
            if (emb && emb.nome != null && String(emb.nome).trim()) return String(emb.nome).trim();
            if (row.setor_nome != null && String(row.setor_nome).trim()) return String(row.setor_nome).trim();
            return '';
        }

        /** Aplica id/nome do setor a partir de uma linha de conversa (lista ou detalhe). */
        async function applySetorStateFromRow(row, contaId) {
            if (!row || row.setorId == null || row.setorId === '') return false;
            currentConversationSetorId = String(row.setorId);
            const nomeEmb = getSetorNomeFromRow(row);
            if (nomeEmb) {
                currentConversationSetorNome = nomeEmb;
                return true;
            }
            const resolved = await resolveSetorNomeById(row.setorId, contaId || currentUserId || row.contaId);
            if (resolved) currentConversationSetorNome = resolved;
            return true;
        }

        /**
         * Garante setor no estado atual: usa seed da lista/cache e, se preciso, busca só a coluna.
         */
        async function ensureCurrentConversationSetor(conversaIdNum, seedRow, contaId) {
            if (currentConversationSetorId) {
                if (!currentConversationSetorNome) {
                    const resolved = await resolveSetorNomeById(currentConversationSetorId, contaId || currentUserId);
                    if (resolved) currentConversationSetorNome = resolved;
                }
                return;
            }
            if (seedRow && seedRow.setorId != null && seedRow.setorId !== '') {
                await applySetorStateFromRow(seedRow, contaId);
                if (currentConversationSetorId) return;
            }
            if (isNaN(conversaIdNum)) return;
            try {
                const { data, error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('setorId, setor:SAAS_Setores!setorId(nome, cor)')
                    .eq('id', conversaIdNum)
                    .maybeSingle();
                if (!error && data) await applySetorStateFromRow(data, contaId);
            } catch (e) {
                console.warn('ensureCurrentConversationSetor:', e);
            }
            if (!currentConversationSetorId) {
                try {
                    const { data, error } = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .select('setorId')
                        .eq('id', conversaIdNum)
                        .maybeSingle();
                    if (!error && data) await applySetorStateFromRow(data, contaId);
                } catch (e2) {
                    console.warn('ensureCurrentConversationSetor (bare):', e2);
                }
            }
        }

        function getAgenteNomeFromRow(row) {
            if (!row) return '';
            let emb = row.SAAS_AgentesIA || row.agenteIa || row.agente;
            if (Array.isArray(emb)) emb = emb[0] || null;
            if (emb && emb.nome != null && String(emb.nome).trim()) return String(emb.nome).trim();
            if (row.agente_nome != null && String(row.agente_nome).trim()) return String(row.agente_nome).trim();
            return '';
        }

        /** Aplica id/nome do agente IA a partir de uma linha de conversa (lista ou detalhe). */
        async function applyAgenteStateFromRow(row, contaId) {
            if (!row || row.idAgente == null || row.idAgente === '') return false;
            currentConversationIdAgente = String(row.idAgente);
            const nomeEmb = getAgenteNomeFromRow(row);
            if (nomeEmb) {
                currentConversationAgenteNome = nomeEmb;
                return true;
            }
            const resolved = await resolveAgenteNomeByIdForDetails(row.idAgente, contaId || currentUserId || row.contaId);
            if (resolved) currentConversationAgenteNome = resolved;
            return true;
        }

        /**
         * Garante agente IA no estado atual: usa seed da lista/cache e, se preciso, busca só a coluna.
         */
        async function ensureCurrentConversationAgente(conversaIdNum, seedRow, contaId) {
            if (currentConversationIdAgente) {
                if (!currentConversationAgenteNome) {
                    const resolved = await resolveAgenteNomeByIdForDetails(currentConversationIdAgente, contaId || currentUserId);
                    if (resolved) currentConversationAgenteNome = resolved;
                }
                return;
            }
            if (seedRow && seedRow.idAgente != null && seedRow.idAgente !== '') {
                await applyAgenteStateFromRow(seedRow, contaId);
                if (currentConversationIdAgente) return;
            }
            if (isNaN(conversaIdNum)) return;
            try {
                const { data, error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idAgente, SAAS_AgentesIA!idAgente(id, nome)')
                    .eq('id', conversaIdNum)
                    .maybeSingle();
                if (!error && data) await applyAgenteStateFromRow(data, contaId);
            } catch (e) {
                console.warn('ensureCurrentConversationAgente:', e);
            }
            if (!currentConversationIdAgente) {
                try {
                    const { data, error } = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .select('idAgente')
                        .eq('id', conversaIdNum)
                        .maybeSingle();
                    if (!error && data) await applyAgenteStateFromRow(data, contaId);
                } catch (e2) {
                    console.warn('ensureCurrentConversationAgente (bare):', e2);
                }
            }
        }

        async function ensureContaUsuariosNomeCache(contaId) {
            if (!contaId) return contaUsuariosNomeCache;
            if (contaUsuariosNomeCacheContaId === contaId && contaUsuariosNomeCache.size > 0) {
                return contaUsuariosNomeCache;
            }
            if (contaUsuariosNomeCachePromise) return contaUsuariosNomeCachePromise;
            contaUsuariosNomeCachePromise = (async () => {
                try {
                    const { data, error } = await supabase
                        .from('SAAS_Usuarios')
                        .select('id, nome, Email')
                        .eq('contaId', contaId);
                    if (!error && data) {
                        contaUsuariosNomeCache.clear();
                        data.forEach(u => {
                            const uid = String(u.id);
                            const nome = String((u.nome && u.nome.trim()) || (u.Email && u.Email.trim()) || '').trim();
                            contaUsuariosNomeCache.set(uid, nome);
                        });
                        contaUsuariosNomeCacheContaId = contaId;
                    }
                } catch (e) {
                    console.warn('Cache nomes de usuários da conta:', e);
                } finally {
                    contaUsuariosNomeCachePromise = null;
                }
                return contaUsuariosNomeCache;
            })();
            return contaUsuariosNomeCachePromise;
        }

        async function resolveAtendenteNomeById(atendenteId, contaId) {
            if (atendenteId == null || atendenteId === '') return null;
            const id = String(atendenteId);
            await ensureContaUsuariosNomeCache(contaId || currentUserId);
            const cached = contaUsuariosNomeCache.get(id);
            if (cached) return cached;
            try {
                const { data } = await supabase
                    .from('SAAS_Usuarios')
                    .select('id, nome, Email')
                    .eq('id', id)
                    .maybeSingle();
                if (data) {
                    const nome = String((data.nome && data.nome.trim()) || (data.Email && data.Email.trim()) || '').trim();
                    contaUsuariosNomeCache.set(id, nome);
                    return nome || null;
                }
            } catch (e) {
                console.warn('Resolver nome do atendente:', e);
            }
            return null;
        }

        function enrichConversationsAtendenteNomes(conversations) {
            if (!Array.isArray(conversations)) return;
            conversations.forEach(conv => {
                if (!conv || conv.atendente == null || conv.atendente === '') return;
                const nome = getAtendenteNomeFromRow(conv);
                if (!nome) return;
                if (!conv.atendente_usuario) conv.atendente_usuario = { nome };
                else conv.atendente_usuario.nome = nome;
            });
        }

        /** Cache das primeiras 20 conversas por aba (aberto/aguardando/fechado/agente-ia) para troca instantânea. */
        let conversationsCacheByStatus = {
            aberto: null,
            aguardando: null,
            fechado: null,
            'agente-ia': null
        };

        /** Filtros avançados (etiquetas + CRM) na lista de conversas */
        let chatFilterEtiquetaIds = [];
        let chatFilterEtiquetaMode = 'or';
        let chatFilterQuadroId = null;
        let chatFilterEtapaIds = [];
        let chatFilterSomenteNaoLidas = false;
        let chatFilterUltimaMensagemCliente = false;
        let chatFiltersPanelOptionsLoaded = false;
        /** CRM: true = lista de etapas visível; false = barra resumo (como quadro) quando há etapas marcadas */
        let chatFilterCrmEtapasPickerExpanded = true;

        function hasConversationAdvancedFilters() {
            const hasEt = Array.isArray(chatFilterEtiquetaIds) && chatFilterEtiquetaIds.length > 0;
            const hasQ = chatFilterQuadroId != null && chatFilterQuadroId !== '' && !Number.isNaN(Number(chatFilterQuadroId));
            return hasEt || hasQ;
        }

        function hasConversationsSearchFilter() {
            const input = document.getElementById('searchInput');
            const raw = input && input.value ? String(input.value).trim() : '';
            return raw.length > 0;
        }

        function hasConversationQuickFilters() {
            return chatFilterSomenteNaoLidas || chatFilterUltimaMensagemCliente;
        }

        function shouldSkipConversationCache() {
            return (currentConversationsConexaoIds && currentConversationsConexaoIds.length > 0)
                || (currentConversationsSetorIds && currentConversationsSetorIds.length > 0)
                || hasConversationAdvancedFilters()
                || hasConversationQuickFilters()
                || hasConversationsSearchFilter();
        }

        function cacheConversationListDetails(rows) {
            if (!Array.isArray(rows) || rows.length === 0) return;
            rows.forEach(row => {
                if (!row || row.id == null) return;
                conversationDetailsCache.set(String(row.id), row);
            });
        }

        /** Escapa % e _ para padrões ilike no PostgREST. */
        function escapeForPostgrestIlike(value) {
            return String(value).replace(/\\/g, '\\\\').replace(/%/g, '\\%').replace(/_/g, '\\_');
        }

        /**
         * Contatos da conta cujo nome ou telefone batem com o texto da busca (lista de conversas).
         * Retorna null se o campo de busca estiver vazio.
         */
        /** A lista e as contagens resolvem a mesma busca; o resultado vale por alguns segundos. */
        const CONVERSATIONS_SEARCH_CACHE_MS = 5000;
        let conversationsSearchContatosCache = null;

        async function resolveContatoIdsFromConversationsSearch(contaId) {
            const input = document.getElementById('searchInput');
            const raw = (input && input.value) ? String(input.value).trim() : '';
            if (!raw) return null;
            const cacheKey = String(contaId) + '\n' + raw;
            const cached = conversationsSearchContatosCache;
            if (cached && cached.key === cacheKey && performance.now() - cached.at < CONVERSATIONS_SEARCH_CACHE_MS) {
                return cached.promise;
            }
            const promise = resolveContatoIdsFromConversationsSearchUncached(contaId, raw);
            conversationsSearchContatosCache = { key: cacheKey, at: performance.now(), promise };
            promise.then(r => {
                if (r === null && conversationsSearchContatosCache && conversationsSearchContatosCache.promise === promise) {
                    conversationsSearchContatosCache = null;
                }
            }, () => {
                if (conversationsSearchContatosCache && conversationsSearchContatosCache.promise === promise) {
                    conversationsSearchContatosCache = null;
                }
            });
            return promise;
        }

        async function resolveContatoIdsFromConversationsSearchUncached(contaId, raw) {
            const term = raw.toLowerCase();
            const termDigits = raw.replace(/\D/g, '');
            const orParts = [];
            const seen = new Set();
            const add = (p) => {
                if (!seen.has(p)) {
                    seen.add(p);
                    orParts.push(p);
                }
            };
            if (term.length > 0) {
                const e = escapeForPostgrestIlike(term);
                add(`nome.ilike.%${e}%`);
                add(`telefone.ilike.%${e}%`);
            }
            if (termDigits.length > 0) {
                const ed = escapeForPostgrestIlike(termDigits);
                add(`telefone.ilike.%${ed}%`);
            }
            if (orParts.length === 0) return null;
            const { data, error } = await supabase
                .from('SAAS_Contatos')
                .select('id')
                .eq('contaId', contaId)
                .or(orParts.join(','));
            if (error) {
                console.warn('Busca contatos (filtro na lista):', error);
                return null;
            }
            return [...new Set((data || []).map(r => r.id).filter(id => id != null))];
        }

        /**
         * Cláusula .or(...) em SAAS_Conversas_Agentes: contato bate na busca OU telefone da conversa bate.
         * Retorna null se nao houver texto de busca.
         */
        async function buildConversationsSearchOrFilter(contaId) {
            const input = document.getElementById('searchInput');
            const raw = (input && input.value) ? String(input.value).trim() : '';
            if (!raw) return null;
            const term = raw.toLowerCase();
            const termDigits = raw.replace(/\D/g, '');
            const orParts = [];
            const seen = new Set();
            const add = (p) => {
                if (!seen.has(p)) {
                    seen.add(p);
                    orParts.push(p);
                }
            };
            const contactIds = await resolveContatoIdsFromConversationsSearch(contaId);
            if (contactIds && contactIds.length > 0) {
                add(`contatoId.in.(${contactIds.map(Number).filter(n => !Number.isNaN(n)).join(',')})`);
            }
            if (term.length > 0) {
                const e = escapeForPostgrestIlike(term);
                add(`telefone.ilike.%${e}%`);
            }
            if (termDigits.length > 0) {
                const ed = escapeForPostgrestIlike(termDigits);
                if (ed !== escapeForPostgrestIlike(term)) {
                    add(`telefone.ilike.%${ed}%`);
                }
            }
            if (orParts.length === 0) return null;
            return orParts.join(',');
        }

        /**
         * Filtro avançado (etiqueta/CRM) + texto de busca para lista/contagens de conversas.
         * @returns {Object} contatoIds/searchOr
         */
        async function resolveConversationListFilters(opcoes) {
            const accountId = currentUserId;
            // semBusca: a get_chat_lista faz a busca no banco; o filtro .or(...) só é montado se precisar do caminho antigo.
            const semBusca = !!(opcoes && opcoes.semBusca);
            let contatoIds = null;
            if (hasConversationAdvancedFilters()) {
                contatoIds = await resolveFilteredContatoIdsForChat();
                if (!contatoIds || contatoIds.length === 0) {
                    return { contatoIds: [], searchOr: null };
                }
            }
            let searchOr = null;
            if (!semBusca && hasConversationsSearchFilter()) {
                try {
                    searchOr = await buildConversationsSearchOrFilter(accountId);
                } catch (e) {
                    console.warn('buildConversationsSearchOrFilter:', e);
                }
            }
            return { contatoIds, searchOr };
        }

        const CHAT_FILTER_ACCORDION_IDS = {
            conexao: ['chatFilterAccordionBtnConexao', 'chatFilterAccordionBodyConexao', 'chatFilterAccordionConexao'],
            setor: ['chatFilterAccordionBtnSetor', 'chatFilterAccordionBodySetor', 'chatFilterAccordionSetor'],
            etiquetas: ['chatFilterAccordionBtnEtiquetas', 'chatFilterAccordionBodyEtiquetas', 'chatFilterAccordionEtiquetas'],
            crm: ['chatFilterAccordionBtnCrm', 'chatFilterAccordionBodyCrm', 'chatFilterAccordionCrm']
        };

        function collapseChatFilterAccordionsExcept(which) {
            Object.keys(CHAT_FILTER_ACCORDION_IDS).forEach(key => {
                if (key === which) return;
                const row = CHAT_FILTER_ACCORDION_IDS[key];
                const btn = document.getElementById(row[0]);
                const body = document.getElementById(row[1]);
                const root = document.getElementById(row[2]);
                if (!btn || !body || !root) return;
                body.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                root.classList.remove('is-open');
            });
        }

        function toggleChatFilterAccordion(which) {
            const row = CHAT_FILTER_ACCORDION_IDS[which];
            if (!row) return;
            const btn = document.getElementById(row[0]);
            const body = document.getElementById(row[1]);
            const root = document.getElementById(row[2]);
            if (!btn || !body || !root) return;
            const willOpen = body.hasAttribute('hidden');
            if (willOpen) {
                collapseChatFilterAccordionsExcept(which);
                body.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
                root.classList.add('is-open');
            } else {
                body.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                root.classList.remove('is-open');
            }
        }

        function openChatFilterAccordion(which) {
            const row = CHAT_FILTER_ACCORDION_IDS[which];
            if (!row) return;
            const btn = document.getElementById(row[0]);
            const body = document.getElementById(row[1]);
            const root = document.getElementById(row[2]);
            if (!btn || !body || !root) return;
            body.removeAttribute('hidden');
            btn.setAttribute('aria-expanded', 'true');
            root.classList.add('is-open');
        }

        function collapseAllChatFilterAccordions() {
            Object.keys(CHAT_FILTER_ACCORDION_IDS).forEach(which => {
                const row = CHAT_FILTER_ACCORDION_IDS[which];
                const btn = document.getElementById(row[0]);
                const body = document.getElementById(row[1]);
                const root = document.getElementById(row[2]);
                if (!btn || !body || !root) return;
                body.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                root.classList.remove('is-open');
            });
        }

        function refreshChatFilterSectionSummaries() {
            const sumCx = document.getElementById('chatFilterSummaryConexao');
            const rootCx = document.getElementById('chatFilterAccordionConexao');
            if (sumCx) {
                const n = document.querySelectorAll('.chat-filter-conexao-cb:checked').length;
                sumCx.textContent = n ? (n === 1 ? '1 conexao' : n + ' conexoes') : '';
                rootCx?.classList.toggle('chat-filter-accordion--has-value', n > 0);
            }
            const sumSt = document.getElementById('chatFilterSummarySetor');
            const rootSt = document.getElementById('chatFilterAccordionSetor');
            if (sumSt) {
                const n = document.querySelectorAll('.chat-filter-setor-cb:checked').length;
                sumSt.textContent = n ? (n === 1 ? '1 setor' : n + ' setores') : '';
                rootSt?.classList.toggle('chat-filter-accordion--has-value', n > 0);
            }
            const sumEt = document.getElementById('chatFilterSummaryEtiquetas');
            const rootEt = document.getElementById('chatFilterAccordionEtiquetas');
            if (sumEt) {
                const n = document.querySelectorAll('.chat-filter-etiqueta-cb:checked').length;
                sumEt.textContent = n ? (n === 1 ? '1 selecionada' : n + ' selecionadas') : '';
                rootEt?.classList.toggle('chat-filter-accordion--has-value', n > 0);
            }
            const sumCrm = document.getElementById('chatFilterSummaryCrm');
            const rootCrm = document.getElementById('chatFilterAccordionCrm');
            if (sumCrm) {
                const qr = document.querySelector('input[name="chatFilterQuadroRadio"]:checked');
                const hasQ = !!(qr && qr.value);
                let qname = '';
                if (hasQ) {
                    const lab = qr.closest('label.chat-filter-quadro-label');
                    const nm = lab && lab.querySelector('.chat-filter-quadro-name');
                    qname = nm ? String(nm.textContent || '').trim() : '';
                }
                const ne = document.querySelectorAll('.chat-filter-etapa-cb:checked').length;
                const parts = [];
                if (qname) parts.push(qname);
                if (ne) parts.push(ne === 1 ? '1 etapa' : ne + ' etapas');
                sumCrm.textContent = parts.join(' · ');
                rootCrm?.classList.toggle('chat-filter-accordion--has-value', hasQ || ne > 0);
            }
        }

        function openChatFilterAccordionsWithActiveSelections() {
            if (document.querySelectorAll('.chat-filter-conexao-cb:checked').length > 0) openChatFilterAccordion('conexao');
            if (document.querySelectorAll('.chat-filter-setor-cb:checked').length > 0) openChatFilterAccordion('setor');
            if (document.querySelectorAll('.chat-filter-etiqueta-cb:checked').length > 0) openChatFilterAccordion('etiquetas');
            const qr = document.querySelector('input[name="chatFilterQuadroRadio"]:checked');
            const hasQ = qr && qr.value;
            const ne = document.querySelectorAll('.chat-filter-etapa-cb:checked').length;
            if (hasQ || ne > 0) openChatFilterAccordion('crm');
        }

        function updateConversationsFilterToggleActive() {
            const btn = document.getElementById('conversationsFilterToggleBtn');
            if (!btn) return;
            const active = hasConversationAdvancedFilters()
                || hasConversationQuickFilters()
                || (currentConversationsConexaoIds && currentConversationsConexaoIds.length > 0)
                || (currentConversationsSetorIds && currentConversationsSetorIds.length > 0)
                || hasConversationsSearchFilter();
            btn.classList.toggle('conversations-filter-btn--has-active-filters', active);
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            if (active && !expanded) {
                btn.title = 'Filtros ativos — clique para ver ou ajustar';
                btn.setAttribute('aria-label', 'Filtros ativos — abrir painel de filtros');
            } else {
                btn.title = 'Filtros';
                btn.setAttribute('aria-label', 'Filtros');
            }
            refreshChatFilterSectionSummaries();
        }

        async function resolveFilteredContatoIdsForChat() {
            const accountId = currentUserId;
            if (!accountId) return null;
            let setE = null;
            let setC = null;

            if (chatFilterEtiquetaIds.length > 0) {
                const { data, error } = await supabase
                    .from('SAAS_Contatos_Etiquetas')
                    .select('contatoId, etiquetaId')
                    .eq('contaId', accountId)
                    .in('etiquetaId', chatFilterEtiquetaIds.map(Number));
                if (error) throw error;
                const rows = data || [];
                if (chatFilterEtiquetaMode === 'and') {
                    const need = new Set(chatFilterEtiquetaIds.map(Number));
                    const map = new Map();
                    rows.forEach(r => {
                        const cid = Number(r.contatoId);
                        if (!cid) return;
                        if (!map.has(cid)) map.set(cid, new Set());
                        map.get(cid).add(Number(r.etiquetaId));
                    });
                    setE = new Set();
                    map.forEach((tags, cid) => {
                        if ([...need].every(t => tags.has(t))) setE.add(cid);
                    });
                } else {
                    setE = new Set(rows.map(r => Number(r.contatoId)).filter(Boolean));
                }
            }

            const qid = chatFilterQuadroId != null && chatFilterQuadroId !== '' ? Number(chatFilterQuadroId) : null;
            if (qid && !Number.isNaN(qid)) {
                let qry = supabase
                    .from('SAAS_Cards_Quadros')
                    .select('contatoId')
                    .eq('quadroId', qid)
                    .not('contatoId', 'is', null);
                if (Array.isArray(chatFilterEtapaIds) && chatFilterEtapaIds.length > 0) {
                    qry = qry.in('etapaQuadroId', chatFilterEtapaIds.map(Number));
                }
                const { data: cards, error: errC } = await qry;
                if (errC) throw errC;
                setC = new Set((cards || []).map(r => Number(r.contatoId)).filter(Boolean));
            }

            if (setE === null && setC === null) return null;
            if (setE !== null && setC !== null) {
                return [...setE].filter(id => setC.has(id));
            }
            if (setE !== null) return [...setE];
            return [...setC];
        }

        function readChatFiltersFromDom() {
            const modeEl = document.querySelector('input[name="chatEtiquetaMode"]:checked');
            chatFilterEtiquetaMode = modeEl && modeEl.value === 'and' ? 'and' : 'or';
            chatFilterEtiquetaIds = [...document.querySelectorAll('.chat-filter-etiqueta-cb:checked')]
                .map(cb => parseInt(cb.value, 10))
                .filter(n => !Number.isNaN(n));
            currentConversationsConexaoIds = [...document.querySelectorAll('.chat-filter-conexao-cb:checked')]
                .map(cb => parseInt(cb.value, 10))
                .filter(n => !Number.isNaN(n));
            currentConversationsSetorIds = [...document.querySelectorAll('.chat-filter-setor-cb:checked')]
                .map(cb => parseInt(cb.value, 10))
                .filter(n => !Number.isNaN(n));
            const qr = document.querySelector('input[name="chatFilterQuadroRadio"]:checked');
            const qv = qr && qr.value ? parseInt(qr.value, 10) : null;
            chatFilterQuadroId = qv && !Number.isNaN(qv) ? qv : null;
            chatFilterEtapaIds = [...document.querySelectorAll('.chat-filter-etapa-cb:checked')]
                .map(cb => parseInt(cb.value, 10))
                .filter(n => !Number.isNaN(n));
            const naoLidasEl = document.getElementById('chatFilterSomenteNaoLidas');
            chatFilterSomenteNaoLidas = !!(naoLidasEl && naoLidasEl.checked);
            const ultimaClienteEl = document.getElementById('chatFilterUltimaMensagemCliente');
            chatFilterUltimaMensagemCliente = !!(ultimaClienteEl && ultimaClienteEl.checked);
        }

        function getSelectedChatFilterQuadroId() {
            const r = document.querySelector('input[name="chatFilterQuadroRadio"]:checked');
            if (!r || !r.value) return null;
            const n = parseInt(r.value, 10);
            return Number.isNaN(n) ? null : n;
        }

        function syncChatFilterCrmUi() {
            const qid = getSelectedChatFilterQuadroId();
            const pickerWrap = document.getElementById('chatFilterQuadroPickerWrap');
            const quadroChosenBar = document.getElementById('chatFilterCrmQuadroChosenBar');
            const quadroChosenLabel = document.getElementById('chatFilterCrmQuadroChosenLabel');
            const etapasSection = document.getElementById('chatFilterEtapasSection');
            const etapasPickerWrap = document.getElementById('chatFilterEtapasPickerWrap');
            const etapasChosenBar = document.getElementById('chatFilterCrmEtapasChosenBar');
            const etapasChosenLabel = document.getElementById('chatFilterCrmEtapasChosenLabel');
            if (!pickerWrap || !quadroChosenBar || !quadroChosenLabel) return;

            if (!qid) {
                quadroChosenLabel.textContent = '';
                quadroChosenBar.setAttribute('hidden', '');
                pickerWrap.removeAttribute('hidden');
                etapasSection?.setAttribute('hidden', '');
                etapasChosenBar?.setAttribute('hidden', '');
                etapasPickerWrap?.removeAttribute('hidden');
                return;
            }

            const qr = document.querySelector(`input[name="chatFilterQuadroRadio"][value="${qid}"]`);
            const lab = qr && qr.closest('label.chat-filter-quadro-label');
            const nm = lab && lab.querySelector('.chat-filter-quadro-name');
            quadroChosenLabel.textContent = nm ? String(nm.textContent || '').trim() : ('Quadro ' + qid);
            pickerWrap.setAttribute('hidden', '');
            quadroChosenBar.removeAttribute('hidden');

            if (!etapasSection || !etapasPickerWrap || !etapasChosenBar || !etapasChosenLabel) return;
            etapasSection.removeAttribute('hidden');

            const checked = document.querySelectorAll('#chatFilterEtapasList .chat-filter-etapa-cb:checked');
            const n = checked.length;
            if (n === 0) {
                chatFilterCrmEtapasPickerExpanded = true;
                etapasChosenBar.setAttribute('hidden', '');
                etapasPickerWrap.removeAttribute('hidden');
                return;
            }
            const showEtapasSummary = !chatFilterCrmEtapasPickerExpanded;
            if (showEtapasSummary) {
                const names = [...checked].map(cb => {
                    const el = cb.closest('label.chat-filter-etapa-label')?.querySelector('.chat-filter-etapa-name');
                    return el ? String(el.textContent || '').trim() : '';
                }).filter(Boolean);
                let summary = '';
                if (names.length <= 2) summary = names.join(', ');
                else summary = names.slice(0, 2).join(', ') + ' +' + (names.length - 2);
                etapasChosenLabel.textContent = summary || (n === 1 ? '1 etapa' : n + ' etapas');
                etapasChosenBar.removeAttribute('hidden');
                etapasPickerWrap.setAttribute('hidden', '');
            } else {
                etapasChosenBar.setAttribute('hidden', '');
                etapasPickerWrap.removeAttribute('hidden');
            }
        }

        function syncChatFilterCrmQuadroPickerUi() {
            syncChatFilterCrmUi();
        }

        function applyConexaoIdsToConversationQuery(q) {
            const ids = currentConversationsConexaoIds;
            if (!ids || ids.length === 0) return q;
            if (ids.length === 1) return q.eq('idConexao', ids[0]);
            return q.in('idConexao', ids);
        }

        function applySetorIdsToConversationQuery(q) {
            const ids = currentConversationsSetorIds;
            if (!ids || ids.length === 0) return q;
            if (ids.length === 1) return q.eq('setorId', ids[0]);
            return q.in('setorId', ids);
        }

        function applyChatFilterConexoesSearchFilter() {
            const input = document.getElementById('chatFilterConexoesSearch');
            const wrap = document.getElementById('conexaoFilterList');
            if (!input || !wrap) return;
            const raw = (input.value || '').trim();
            const q = raw.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
            wrap.querySelectorAll('label.chat-filter-conexao-label').forEach(label => {
                const t = (label.textContent || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
                label.style.display = !q || t.includes(q) ? 'flex' : 'none';
            });
        }

        function setChatFilterConexoesSearchUiVisible(show) {
            const searchWrap = document.getElementById('chatFilterConexoesSearchWrap');
            const searchInput = document.getElementById('chatFilterConexoesSearch');
            if (!searchWrap || !searchInput) return;
            if (show) {
                searchWrap.removeAttribute('hidden');
            } else {
                searchWrap.setAttribute('hidden', '');
                searchInput.value = '';
            }
        }

        function applyChatFilterSetoresSearchFilter() {
            const input = document.getElementById('chatFilterSetoresSearch');
            const wrap = document.getElementById('setorFilterList');
            if (!input || !wrap) return;
            const raw = (input.value || '').trim();
            const q = raw.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
            wrap.querySelectorAll('label.chat-filter-setor-label').forEach(label => {
                const t = (label.textContent || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
                label.style.display = !q || t.includes(q) ? 'flex' : 'none';
            });
        }

        function setChatFilterSetoresSearchUiVisible(show) {
            const searchWrap = document.getElementById('chatFilterSetoresSearchWrap');
            const searchInput = document.getElementById('chatFilterSetoresSearch');
            if (!searchWrap || !searchInput) return;
            if (show) {
                searchWrap.removeAttribute('hidden');
            } else {
                searchWrap.setAttribute('hidden', '');
                searchInput.value = '';
            }
        }

        function applyChatFilterEtiquetasSearchFilter() {
            const input = document.getElementById('chatFilterEtiquetasSearch');
            const wrap = document.getElementById('chatFilterEtiquetasList');
            if (!input || !wrap) return;
            const raw = (input.value || '').trim();
            const q = raw.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
            wrap.querySelectorAll('label.chat-filter-etiqueta-label').forEach(label => {
                const t = (label.textContent || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
                label.style.display = !q || t.includes(q) ? 'flex' : 'none';
            });
        }

        function setChatFilterEtiquetasSearchUiVisible(show) {
            const searchWrap = document.getElementById('chatFilterEtiquetasSearchWrap');
            const searchInput = document.getElementById('chatFilterEtiquetasSearch');
            if (!searchWrap || !searchInput) return;
            if (show) {
                searchWrap.removeAttribute('hidden');
            } else {
                searchWrap.setAttribute('hidden', '');
                searchInput.value = '';
            }
        }

        async function loadChatFilterEtiquetasUi() {
            const wrap = document.getElementById('chatFilterEtiquetasList');
            if (!wrap || !currentUserId) return;
            const { data, error } = await supabase
                .from('SAAS_Etiquetas')
                .select('id, nome')
                .eq('contaId', currentUserId)
                .order('nome');
            if (error) {
                wrap.innerHTML = '<span class="chat-filter-hint">Erro ao carregar etiquetas</span>';
                setChatFilterEtiquetasSearchUiVisible(false);
                refreshChatFilterSectionSummaries();
                return;
            }
            if (!data || data.length === 0) {
                wrap.innerHTML = '<span class="chat-filter-hint">Nenhuma etiqueta</span>';
                setChatFilterEtiquetasSearchUiVisible(false);
                refreshChatFilterSectionSummaries();
                return;
            }
            wrap.innerHTML = data.map(e => {
                const checked = chatFilterEtiquetaIds.includes(Number(e.id)) ? ' checked' : '';
                return `<label class="chat-filter-etiqueta-label"><input type="checkbox" class="chat-filter-etiqueta-cb" value="${e.id}"${checked}>${escapeHtml(e.nome || '—')}</label>`;
            }).join('');
            setChatFilterEtiquetasSearchUiVisible(data.length > 10);
            applyChatFilterEtiquetasSearchFilter();
            refreshChatFilterSectionSummaries();
        }

        async function loadChatFilterQuadrosUi() {
            const listEl = document.getElementById('chatFilterQuadroPickerList');
            if (!listEl || !currentUserId) return;
            const domQ = getSelectedChatFilterQuadroId();
            const preserve = domQ != null ? String(domQ) : (chatFilterQuadroId != null ? String(chatFilterQuadroId) : '');
            const { data, error } = await supabase
                .from('SAAS_Quadros')
                .select('id, nome')
                .eq('contaId', currentUserId)
                .order('nome');
            if (error) {
                listEl.innerHTML = '<span class="chat-filter-hint">Erro ao carregar quadros</span>';
                syncChatFilterCrmQuadroPickerUi();
                refreshChatFilterSectionSummaries();
                return;
            }
            if (!data || data.length === 0) {
                listEl.innerHTML = '<span class="chat-filter-hint">Nenhum quadro</span>';
                syncChatFilterCrmQuadroPickerUi();
                refreshChatFilterSectionSummaries();
                return;
            }
            listEl.innerHTML = data.map(q => {
                const checked = preserve && String(q.id) === preserve ? ' checked' : '';
                const nome = escapeHtml(q.nome || ('Quadro ' + q.id));
                return `<label class="chat-filter-quadro-label"><input type="radio" name="chatFilterQuadroRadio" class="chat-filter-quadro-radio" value="${q.id}"${checked}><span class="chat-filter-quadro-name">${nome}</span></label>`;
            }).join('');
            syncChatFilterCrmQuadroPickerUi();
            await loadChatFilterEtapasUiForSelectedQuadro();
            refreshChatFilterSectionSummaries();
        }

        async function loadChatFilterEtapasUiForSelectedQuadro() {
            const wrap = document.getElementById('chatFilterEtapasList');
            if (!wrap) return;
            const qid = getSelectedChatFilterQuadroId();
            if (!qid || Number.isNaN(qid)) {
                wrap.innerHTML = '<span class="chat-filter-hint">Selecione um quadro</span>';
                syncChatFilterCrmUi();
                refreshChatFilterSectionSummaries();
                return;
            }
            const { data, error } = await supabase
                .from('SAAS_Etapas_Quadros')
                .select('id, nome, ordem')
                .eq('quadroId', qid)
                .order('ordem');
            if (error) {
                wrap.innerHTML = '<span class="chat-filter-hint">Erro ao carregar etapas</span>';
                syncChatFilterCrmUi();
                refreshChatFilterSectionSummaries();
                return;
            }
            if (!data || data.length === 0) {
                wrap.innerHTML = '<span class="chat-filter-hint">Nenhuma etapa neste quadro</span>';
                syncChatFilterCrmUi();
                refreshChatFilterSectionSummaries();
                return;
            }
            wrap.innerHTML = data.map(e => {
                const checked = chatFilterEtapaIds.includes(Number(e.id)) ? ' checked' : '';
                const nome = escapeHtml(e.nome || ('Etapa ' + e.id));
                return `<label class="chat-filter-etapa-label"><input type="checkbox" class="chat-filter-etapa-cb" value="${e.id}"${checked}><span class="chat-filter-etapa-name">${nome}</span></label>`;
            }).join('');
            const nc = wrap.querySelectorAll('.chat-filter-etapa-cb:checked').length;
            chatFilterCrmEtapasPickerExpanded = nc === 0;
            syncChatFilterCrmUi();
            refreshChatFilterSectionSummaries();
        }

        async function ensureChatFilterOptionsLoaded() {
            if (!currentUserId || chatFiltersPanelOptionsLoaded) return;
            try {
                await Promise.all([loadChatFilterEtiquetasUi(), loadChatFilterQuadrosUi(), loadUserConnections(), loadChatFilterSetoresUi()]);
                chatFiltersPanelOptionsLoaded = true;
            } catch (e) {
                console.warn('ensureChatFilterOptionsLoaded:', e);
            }
        }

        function toggleConversationsFiltersPanel(ev) {
            if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
            const panel = document.getElementById('conversationsFiltersPanel');
            const btn = document.getElementById('conversationsFilterToggleBtn');
            if (!panel || !btn) return;
            const open = !panel.classList.contains('open');
            panel.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open && currentUserId) {
                ensureChatFilterOptionsLoaded();
                refreshChatFilterSectionSummaries();
            }
            updateConversationsFilterToggleActive();
        }

        function applyChatConversationFilters() {
            readChatFiltersFromDom();
            conversationsPaginationState.offset = 0;
            conversationsPaginationState.hasMore = true;
            loadConversations(currentConversationsStatusFilter, false);
            updateConversationsFilterToggleActive();
            openChatFilterAccordionsWithActiveSelections();
        }

        async function clearChatConversationFilters() {
            chatFilterEtiquetaIds = [];
            chatFilterEtiquetaMode = 'or';
            chatFilterQuadroId = null;
            chatFilterEtapaIds = [];
            chatFilterCrmEtapasPickerExpanded = true;
            chatFilterSomenteNaoLidas = false;
            chatFilterUltimaMensagemCliente = false;
            currentConversationsConexaoIds = [];
            currentConversationsSetorIds = [];
            const orRadio = document.querySelector('input[name="chatEtiquetaMode"][value="or"]');
            if (orRadio) orRadio.checked = true;
            const naoLidasEl = document.getElementById('chatFilterSomenteNaoLidas');
            if (naoLidasEl) naoLidasEl.checked = false;
            const ultimaClienteEl = document.getElementById('chatFilterUltimaMensagemCliente');
            if (ultimaClienteEl) ultimaClienteEl.checked = false;
            document.querySelectorAll('.chat-filter-etiqueta-cb').forEach(cb => { cb.checked = false; });
            document.querySelectorAll('.chat-filter-conexao-cb').forEach(cb => { cb.checked = false; });
            document.querySelectorAll('.chat-filter-setor-cb').forEach(cb => { cb.checked = false; });
            document.querySelectorAll('input[name="chatFilterQuadroRadio"]').forEach(r => { r.checked = false; });
            const etapasWrap = document.getElementById('chatFilterEtapasList');
            if (etapasWrap) etapasWrap.innerHTML = '<span class="chat-filter-hint">Selecione um quadro</span>';
            syncChatFilterCrmQuadroPickerUi();
            if (chatFiltersPanelOptionsLoaded && currentUserId) {
                try {
                    await Promise.all([loadChatFilterEtiquetasUi(), loadUserConnections(), loadChatFilterQuadrosUi(), loadChatFilterSetoresUi()]);
                } catch (e) { /* ignore */ }
            }
            collapseAllChatFilterAccordions();
            conversationsPaginationState.offset = 0;
            conversationsPaginationState.hasMore = true;
            loadConversations(currentConversationsStatusFilter, false);
            updateConversationsFilterToggleActive();
        }

        window.toggleConversationsFiltersPanel = toggleConversationsFiltersPanel;
        window.toggleChatFilterAccordion = toggleChatFilterAccordion;
        window.applyChatConversationFilters = applyChatConversationFilters;
        window.clearChatConversationFilters = clearChatConversationFilters;

        // Paginação de mensagens (estilo WhatsApp: 20 por vez, carregar mais ao rolar para cima)
        const MESSAGES_PAGE_SIZE = 20;
        let messagesPaginationState = {
            oldestLoadedCreatedAt: null,
            hasMoreMessages: true,
            isLoadingMore: false,
            scrollListenerAttached: false
        };

        // Estado do gravador de áudio
        let audioRecorderState = {
            mediaRecorder: null,
            stream: null,
            chunks: [],
            startTime: null,
            timerInterval: null,
            pausedDuration: 0,
            pausedAt: null,
            analyser: null,
            animationFrameId: null
        };

        // Estado do preview de mídia
        let mediaPreviewState = {
            file: null,
            mediaType: null
        };

        /**
         * Busca o ID da tabela SAAS_Usuarios baseado no auth_user_id do Supabase Auth
         * @returns {Promise<string|null>} O ID da tabela SAAS_Usuarios ou null se nao encontrado
         */
        // Flag global para indicar que o status está bloqueado (evita toasts)
        let statusBloqueado = false;
        let hasRedirected = false;
        const LOGIN_URL = '__HUB_BACK_URL__/login';

        function redirectToLogin() {
            if (hasRedirected || statusBloqueado) return;
            hasRedirected = true;
            window.location.replace(LOGIN_URL);
        }

        async function ensureAuthenticated() {
            if (hasRedirected || statusBloqueado) return false;
            if (!window.supabase) {
                redirectToLogin();
                return false;
            }
            try {
                const { data: { session }, error } = await window.supabase.auth.getSession();
                if (error || !session || !session.access_token) {
                    redirectToLogin();
                    return false;
                }
            } catch (e) {
                redirectToLogin();
                return false;
            }
            return true;
        }

        async function getUserIdFromAuth() {
            try {
                const now = Date.now();
                if (userIdFromAuthCache && (now - userIdFromAuthCacheAt) < 120000) {
                    return userIdFromAuthCache;
                }
                if (userIdFromAuthPromise) {
                    return await userIdFromAuthPromise;
                }
                userIdFromAuthPromise = (async () => {
                // Obter auth_user_id do Supabase Auth
                const { data: { user }, error: authError } = await supabase.auth.getUser();
                if (authError || !user || !user.id) {
                    console.warn('⚠️ Erro ao obter usuário do Supabase Auth:', authError);
                    return null;
                }

                const authUserId = user.id;  // Este é o auth_user_id

                // Buscar na tabela SAAS_Usuarios o registro onde auth_user_id = user.id (id e status)
                const { data: usuarioData, error: usuarioError } = await supabase
                    .from('SAAS_Usuarios')
                    .select('contaId, SAAS_Contas!SAAS_Usuarios_contaId_fkey(status)')
                    .eq('auth_user_id', authUserId)
                    .single();

                if (usuarioError || !usuarioData || !usuarioData.contaId) {
                    console.error('❌ Erro ao buscar usuário na tabela SAAS_Usuarios:', usuarioError);
                    return null;
                }

                const status = usuarioData?.SAAS_Contas?.status;
                if (status === false) {
                    console.warn('⚠️ Usuário com status inativo. Redirecionando para acesso-bloqueado.');
                    // Redirecionar imediatamente (nao aguardar)
                    logoutAndRedirectAcessoBloqueado();
                    // Lançar erro especial que será ignorado nos catch blocks
                    throw new Error('STATUS_BLOQUEADO');
                }

                    userIdFromAuthCache = usuarioData.contaId;
                    userIdFromAuthCacheAt = Date.now();
                    return usuarioData.contaId;
                })();
                const resolved = await userIdFromAuthPromise;
                userIdFromAuthPromise = null;
                return resolved;
            } catch (error) {
                userIdFromAuthPromise = null;
                // Se for erro de status bloqueado, re-lançar
                if (error.message === 'STATUS_BLOQUEADO') {
                    throw error;
                }
                console.error('❌ Erro ao buscar contaId da tabela SAAS_Usuarios:', error);
            return null;
            }
        }

        /**
         * Retorna a função do usuário logado (admin | membro).
         * @returns {Promise<string|null>} 'admin', 'membro' ou null
         */
        /**
         * Consultas iguais disparadas ao mesmo tempo (ex.: cabeçalho e painel do contato ao abrir
         * uma conversa) viram uma só. Nada fica guardado depois: a próxima chamada busca de novo.
         */
        const consultasEmAndamento = new Map();
        function juntarConsulta(chave, fn) {
            if (consultasEmAndamento.has(chave)) return consultasEmAndamento.get(chave);
            const promessa = Promise.resolve().then(fn).finally(() => {
                if (consultasEmAndamento.get(chave) === promessa) consultasEmAndamento.delete(chave);
            });
            consultasEmAndamento.set(chave, promessa);
            return promessa;
        }

        /**
         * Listas da conta que o chat só lê e quase não mudam (setores, agentes, usuários, etiquetas,
         * conexão): guardadas por 60 s em vez de buscadas a cada conversa aberta. Resposta com erro
         * não fica guardada. Devolve { data, error } como o supabase-js (data é cópia).
         */
        const LISTAS_CONTA_TTL_MS = 60000;
        const listasContaCache = new Map();
        function listaDaConta(chave, consulta) {
            const agora = performance.now();
            const c = listasContaCache.get(chave);
            if (!c || agora - c.em >= LISTAS_CONTA_TTL_MS) {
                const promessa = Promise.resolve().then(consulta).then((res) => {
                    if (!res || res.error) listasContaCache.delete(chave);
                    return res;
                }, (err) => {
                    listasContaCache.delete(chave);
                    throw err;
                });
                listasContaCache.set(chave, { em: agora, promessa });
            }
            return listasContaCache.get(chave).promessa.then((res) => ({
                ...res,
                data: Array.isArray(res?.data) ? res.data.slice() : res?.data
            }));
        }

        /** Linha de SAAS_Usuarios do usuário logado (id, função, nome): uma consulta por sessão. */
        const usuarioLogadoCache = new Map();
        async function getUsuarioLogadoCampo(campo) {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user?.id) return null;
            if (!usuarioLogadoCache.has(user.id)) {
                const promessa = supabase
                    .from('SAAS_Usuarios')
                    .select('id, funcao, nome')
                    .eq('auth_user_id', user.id)
                    .single()
                    .then(({ data, error }) => {
                        if (error || !data) usuarioLogadoCache.delete(user.id);
                        return data || null;
                    }, () => {
                        usuarioLogadoCache.delete(user.id);
                        return null;
                    });
                usuarioLogadoCache.set(user.id, promessa);
            }
            const linha = await usuarioLogadoCache.get(user.id);
            return linha?.[campo] ?? null;
        }

        async function getCurrentUserFuncao() {
            try {
                return await getUsuarioLogadoCampo('funcao');
            } catch (e) {
                return null;
            }
        }

        /**
         * Retorna o id da linha SAAS_Usuarios (para vincular atendente na conversa).
         * @returns {Promise<string|null>} SAAS_Usuarios.id ou null
         */
        async function getUsuarioIdFromAuth() {
            try {
                return await getUsuarioLogadoCampo('id');
            } catch (e) {
                return null;
            }
        }

        /**
         * Vincula o atendente (usuário logado) à conversa na coluna atendente.
         * Chamado ao abrir atendimento e ao responder mensagem.
         * @param {string|number} conversaId - ID da conversa
         */
        async function vincularAtendenteConversa(conversaId) {
            const id = parseInt(conversaId, 10);
            if (isNaN(id)) return;
            const usuarioId = await getUsuarioIdFromAuth();
            if (!usuarioId) return;
            try {
                const { error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update({ atendente: usuarioId })
                    .eq('id', id);
                if (error) {
                    console.warn('Erro ao vincular atendente:', error);
                    return;
                }
                currentConversationAtendenteId = String(usuarioId);
                const nome = (await getCurrentUserName()) || '';
                currentConversationAtendenteNome = nome.trim() || null;
                const convItem = document.querySelector('.conversation-item[data-conversation-id="' + id + '"]');
                if (convItem) {
                    convItem.setAttribute('data-atendente-id', escapeDataAttr(String(usuarioId)));
                    const nameRow = convItem.querySelector('.conversation-name-block');
                    const tip = nome.trim() || 'Atendente atribuído';
                    const icon = nameRow && nameRow.querySelector('.conversation-atendente-icon');
                    if (icon) {
                        icon.setAttribute('data-atendente-nome', escapeDataAttr(tip));
                    } else if (nameRow) {
                        nameRow.insertAdjacentHTML('beforeend',
                            '<span class="conversation-atendente-icon" data-atendente-nome="' + escapeDataAttr(tip) + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>');
                    }
                }
            } catch (e) {
                console.warn('Erro ao vincular atendente:', e);
            }
        }

        // verificarMostrarMenuAdmin: web/nucleo/menu.js
        
        // Configurar auth listeners IMEDIATAMENTE após inicializar Supabase
        // Isso garante que INITIAL_SESSION seja capturado
        let _initAlreadyLoadedConversations = false;
        /** Carga da lista iniciada pelo SIGNED_IN (o init reaproveita em vez de carregar de novo). */
        let _signedInConversationsLoad = null;

        function setupAuthListeners() {
            supabase.auth.onAuthStateChange((event, session) => {
                console.log('Auth state changed:', event);

                if (event === 'INITIAL_SESSION') {
                    if (session && session.user) {
                        verificarMostrarMenuAdmin();
                        getUserIdFromAuth().then(contaId => {
                            if (contaId) {
                                currentUserId = contaId;
                            }
                        }).catch(error => {
                            if (error.message !== 'STATUS_BLOQUEADO') {
                                console.error('Erro ao obter contaId:', error);
                            }
                        });
                    }
                }

                if (event === 'TOKEN_REFRESHED') {
                    // Apenas atualizar contaId, sem recarregar conversas (evita loops)
                    if (session && session.user) {
                        getUserIdFromAuth().then(contaId => {
                            if (contaId) currentUserId = contaId;
                        });
                    }
                }

                if (event === 'SIGNED_IN') {
                    if (session && session.user) verificarMostrarMenuAdmin();
                    if (session && session.user) {
                        getUserIdFromAuth().then(contaId => {
                            if (contaId) {
                                currentUserId = contaId;
                                // Só carregar conversas no SIGNED_IN se init() ainda nao fez
                                if (!_initAlreadyLoadedConversations && document.readyState !== 'loading') {
                                    _initAlreadyLoadedConversations = true;
                                    _signedInConversationsLoad = loadConversations();
                                }
                            }
                        });
                    }
                }

                if (event === 'SIGNED_OUT') {
                    console.log('Usuário deslogado');
                    currentUserId = null;
                    userIdFromAuthCache = null;
                    userIdFromAuthCacheAt = 0;
                    userIdFromAuthPromise = null;
                    conversationDetailsCache.clear();
                    _initAlreadyLoadedConversations = false;
                    if (conversationsSubscription) {
                        conversationsSubscription.unsubscribe();
                        conversationsSubscription = null;
                    }
                    if (conversationsContaBroadcastSubscription) {
                        conversationsContaBroadcastSubscription.unsubscribe();
                        conversationsContaBroadcastSubscription = null;
                        conversationsContaBroadcastTopico = null;
                    }
                    if (messagesSubscription) {
                        messagesSubscription.unsubscribe();
                        messagesSubscription = null;
                    }
                    redirectToLogin();
                }
            });
        }

        // Chamar setupAuthListeners IMEDIATAMENTE
        setupAuthListeners();

        // Função mantida para compatibilidade (ja inicializado acima)

        // Função removida - nao usar mais getSecureUserId()
        // Usar apenas auth.uid() do Supabase Auth

        // Variáveis globais
        // currentUserId será definido pelo Supabase Auth (auth.uid())
        // currentConversationId ja declarado acima

        /**
         * Seleciona uma conversa e exibe a área de chat
         * @param {string} conversationId - ID da conversa
         * @param {string} contactName - Nome do contato
         */
        function isApiOficialTruthy(value) {
            return value === true || value === 'true' || value === 1 || value === '1';
        }

        /** Aplica nome/telefone da conexao a partir de um objeto de conexao (embed ou cache). */
        function applyConexaoDisplayFromConn(conn) {
            if (!conn) return;
            const nome = (conn.NomeConexao || conn.instanceName || conn.Telefone || '').trim();
            const tel = (conn.Telefone || '').trim();
            if (nome) currentConversationConexaoName = nome;
            if (tel) currentConversationConexaoPhone = tel;
        }

        /** Resolve conexao da conversa atual (nome/telefone, API Oficial e UazAPI). */
        async function resolveConversationApiOficialFromRow(conversaRow) {
            currentConversationApiOficial = false;
            currentConversationIsUazapi = false;
            if (!conversaRow || conversaRow.idConexao == null || conversaRow.idConexao === '') return;

            currentConversationConexaoId = conversaRow.idConexao;
            let cxData = conversaRow.SAAS_Conexões || null;
            if (Array.isArray(cxData)) cxData = cxData[0] || null;

            let hasApiFlag = false;
            if (cxData) {
                applyConexaoDisplayFromConn(cxData);
                if (cxData.apiOficial !== undefined && cxData.apiOficial !== null) {
                    currentConversationApiOficial = isApiOficialTruthy(cxData.apiOficial);
                    hasApiFlag = true;
                }
                if (window.HubLabelApi && typeof window.HubLabelApi.isUazapi === 'function') {
                    currentConversationIsUazapi = window.HubLabelApi.isUazapi(cxData);
                }
            }

            const idNum = Number(conversaRow.idConexao);
            if (Number.isFinite(idNum)) {
                if ((!userConnectionsCache || userConnectionsCache.length === 0) && currentUserId) {
                    try { await loadUserConnections(); } catch (_) {}
                }
                const cached = (userConnectionsCache || []).find(x => Number(x.id) === idNum);
                if (cached) {
                    applyConexaoDisplayFromConn(cached);
                    if (!hasApiFlag && cached.apiOficial !== undefined && cached.apiOficial !== null) {
                        currentConversationApiOficial = isApiOficialTruthy(cached.apiOficial);
                        hasApiFlag = true;
                    }
                    if (window.HubLabelApi && typeof window.HubLabelApi.isUazapi === 'function') {
                        currentConversationIsUazapi = window.HubLabelApi.isUazapi(cached);
                    }
                }
            }

            const needsName = !currentConversationConexaoName;
            const needsPhone = !currentConversationConexaoPhone;
            const needsProvedor = !currentConversationApiOficial && !currentConversationIsUazapi;
            if (!(hasApiFlag && !needsName && !needsPhone && !needsProvedor)) {
                try {
                    const { data: conn, error } = await listaDaConta('conexao|' + conversaRow.idConexao, () => supabase
                        .from('SAAS_Conexões')
                        .select('apiOficial, NomeConexao, Telefone, instanceName, "provedorApi", "urlApi"')
                        .eq('id', conversaRow.idConexao)
                        .maybeSingle());
                    if (!error && conn) {
                        if (!hasApiFlag) currentConversationApiOficial = isApiOficialTruthy(conn.apiOficial);
                        applyConexaoDisplayFromConn(conn);
                        if (window.HubLabelApi && typeof window.HubLabelApi.isUazapi === 'function') {
                            currentConversationIsUazapi = window.HubLabelApi.isUazapi(conn);
                        }
                    }
                } catch (err) {
                    console.warn('resolveConversationApiOficialFromRow:', err);
                }
            }

            if (!currentConversationConexaoName && Number.isFinite(idNum)) {
                currentConversationConexaoName = 'Conexao ' + idNum;
            }
        }

        function syncChatSwitchLoadingPosition() {
            const el = document.getElementById('chatSwitchLoading');
            const area = document.getElementById('chatArea');
            if (!el || !area || el.hidden) return;
            const r = area.getBoundingClientRect();
            el.style.top = r.top + 'px';
            el.style.left = r.left + 'px';
            el.style.width = r.width + 'px';
            el.style.height = r.height + 'px';
        }

        function setChatSwitchLoading(on, message) {
            const el = document.getElementById('chatSwitchLoading');
            const textEl = document.getElementById('chatSwitchLoadingText');
            if (!el) return;
            if (textEl && message) textEl.textContent = message;
            if (on) {
                el.hidden = false;
                el.classList.add('is-visible');
                syncChatSwitchLoadingPosition();
            } else {
                el.classList.remove('is-visible');
                el.hidden = true;
            }
        }

        if (!window.__chatSwitchLoadingResizeBound) {
            window.__chatSwitchLoadingResizeBound = true;
            window.addEventListener('resize', syncChatSwitchLoadingPosition);
        }

        async function selectConversation(conversationId, contactNameFromList) {
            const selectSeq = ++selectConversationSeq;
            let contactName = contactNameFromList || 'Sem nome';
            console.log(`📱 Selecionando conversa: ${conversationId} - ${contactName}`);
            setChatSwitchLoading(true, 'Carregando conversa...');

            try { exitForwardSelectMode(); } catch (_) {}
            
            currentConversationId = conversationId;
            currentContactName = contactName;

            // No mobile: esconder lista de conversas e mostrar área do chat
            const conversationsListEl = document.getElementById('conversationsList');
            if (conversationsListEl && window.innerWidth <= 768) {
                conversationsListEl.classList.remove('show');
            }

            // Capturar email para avatar enviado sem bloquear a abertura da conversa
            supabase.auth.getUser().then(({ data }) => {
                const user = data && data.user ? data.user : null;
                currentSignedUserEmail = user && user.email ? String(user.email).trim() : '';
            }).catch(() => {});

            // Marcar conversa como lida sem bloquear o carregamento do chat
            if (conversationId) {
                const conversaIdNum = parseInt(conversationId);
                if (!isNaN(conversaIdNum)) {
                    supabase
                        .from('SAAS_Conversas_Agentes')
                        .update({ lida: true })
                        .eq('id', conversaIdNum)
                        .then(({ error: updateError }) => {
                            if (updateError) {
                                console.error('❌ Erro ao marcar conversa como lida:', updateError);
                            } else {
                                const selectedConvItem = document.querySelector(`[data-conversation-id="${conversationId}"]`);
                                const unreadBadge = selectedConvItem && selectedConvItem.querySelector('.conversation-unread');
                                if (unreadBadge) unreadBadge.remove();
                            }
                        })
                        .catch((error) => {
                            console.error('❌ Erro ao atualizar status de leitura:', error);
                        });
                }
            }

            // Atualizar UI - destacar conversa selecionada
            document.querySelectorAll('.conversation-item').forEach(item => {
                item.classList.remove('active');
            });
            const selectedItem = document.querySelector(`[data-conversation-id="${conversationId}"]`);
            if (selectedItem) {
                selectedItem.classList.add('active');
            }

            // Ocultar mensagem vazia
            const chatEmpty = document.getElementById('chatEmpty');
            if (chatEmpty) {
                chatEmpty.style.display = 'none';
            }

            // Criar estrutura de chat se nao existir
            const chatArea = document.getElementById('chatArea');
            if (!chatArea) {
                console.error('Elemento chatArea nao encontrado');
                setChatSwitchLoading(false);
                return;
            }

            // Seed do atendente a partir da lista/cache (antes de zerar o estado)
            const cachedBeforeOpen = conversationDetailsCache.get(String(conversationId)) || null;
            const domAtendenteId = selectedItem ? (selectedItem.getAttribute('data-atendente-id') || '') : '';
            const domIcon = selectedItem ? selectedItem.querySelector('.conversation-atendente-icon') : null;
            const domAtendenteNomeRaw = domIcon ? (domIcon.getAttribute('data-atendente-nome') || '') : '';
            const seedAtendenteRow = (cachedBeforeOpen && cachedBeforeOpen.atendente != null && cachedBeforeOpen.atendente !== '')
                ? cachedBeforeOpen
                : (domAtendenteId
                    ? {
                        atendente: domAtendenteId,
                        atendente_nome: (domAtendenteNomeRaw && domAtendenteNomeRaw !== 'Atendente atribuído')
                            ? domAtendenteNomeRaw
                            : null
                    }
                    : null);
            const domSetorId = selectedItem ? (selectedItem.getAttribute('data-setor-id') || '') : '';
            const seedSetorRow = (cachedBeforeOpen && cachedBeforeOpen.setorId != null && cachedBeforeOpen.setorId !== '')
                ? cachedBeforeOpen
                : (domSetorId ? { setorId: domSetorId, setor_nome: null } : null);
            const domAgenteId = selectedItem ? (selectedItem.getAttribute('data-agente-id') || '') : '';
            const domAgenteTag = selectedItem ? selectedItem.querySelector('.conversation-agente-ia-tag') : null;
            const domAgenteNomeRaw = domAgenteTag
                ? ((domAgenteTag.getAttribute('title') || domAgenteTag.textContent || '').trim())
                : '';
            const seedAgenteRow = (cachedBeforeOpen && cachedBeforeOpen.idAgente != null && cachedBeforeOpen.idAgente !== '')
                ? cachedBeforeOpen
                : (domAgenteId
                    ? {
                        idAgente: domAgenteId,
                        agente_nome: (domAgenteNomeRaw && domAgenteNomeRaw !== 'IA') ? domAgenteNomeRaw : null
                    }
                    : null);

            // Buscar telefone, foto, nome, status e conexao da conversa (sempre dados frescos ao abrir)
            currentConversationPhone = null;
            currentConversationFotoPerfil = null;
            currentConversationStatus = 'aberto';
            currentConversationConexaoName = null;
            currentConversationConexaoPhone = null;
            currentConversationConexaoId = null;
            currentConversationApiOficial = false;
            currentConversationIsUazapi = false;
            apiOficialWindowBlocked = false;
            chatTemplatesCache = [];
            chatTemplateSelectedId = null;
            currentConversationNota = '';
            currentConversationAtendenteNome = null;
            currentConversationAtendenteId = null;
            currentConversationSetorId = null;
            currentConversationSetorNome = null;
            currentConversationIdAgente = null;
            currentConversationAgenteNome = null;
            // Nao zerar contatoId se a lista ja tem o vinculo (mesmo id do icone CRM).
            // Zerar aqui gerava race: painel de detalhes lia contatoId null e CRM ficava vazio.
            const preContatoIdRaw = selectedItem ? selectedItem.getAttribute('data-contato-id') : '';
            const preContatoIdNum = preContatoIdRaw ? Number(preContatoIdRaw) : NaN;
            currentConversationContatoId = Number.isFinite(preContatoIdNum) && preContatoIdNum > 0 ? preContatoIdNum : null;
            currentConversationValidado = false;
            let nomeSalvoEmContato = '';
            try {
                const conversaIdNum = parseInt(conversationId);
                if (!isNaN(conversaIdNum)) {
                    let contaIdOpen = currentUserId;
                    if (!contaIdOpen) {
                        try {
                            contaIdOpen = await getUserIdFromAuth();
                            if (contaIdOpen) currentUserId = contaIdOpen;
                        } catch (authErr) {
                            if (authErr && authErr.message === 'STATUS_BLOQUEADO') {
                                if (selectSeq === selectConversationSeq) setChatSwitchLoading(false);
                                return;
                            }
                        }
                    }
                    if (selectSeq !== selectConversationSeq) return;
                    const resp = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .select('id, telefone, fotoPerfil, statusAtendimento, idConexao, nota, contatoId, atendente, setorId, idAgente, contaId, contato:SAAS_Contatos!contatoId(nome, validado, telefone, fotoPerfil, contaId), atendente_usuario:SAAS_Usuarios!atendente(nome), setor:SAAS_Setores!setorId(nome, cor), SAAS_AgentesIA!idAgente(id, nome), SAAS_Conexões!idConexao(NomeConexao, Telefone, apiOficial)')
                        .eq('id', conversaIdNum)
                        .single();
                    if (selectSeq !== selectConversationSeq) return;
                    let r = resp.data || null;
                    if (resp.error && !r) {
                        console.warn('⚠️ Erro ao buscar dados da conversa (select completo):', resp.error);
                        const { data: bareRow, error: bareErr } = await supabase
                            .from('SAAS_Conversas_Agentes')
                            .select('id, telefone, fotoPerfil, statusAtendimento, idConexao, nota, contatoId, atendente, setorId, idAgente, contaId')
                            .eq('id', conversaIdNum)
                            .maybeSingle();
                        if (selectSeq !== selectConversationSeq) return;
                        if (!bareErr && bareRow) r = bareRow;
                    }
                    if (r) {
                        cacheConversationListDetails([r]);
                        let contatoIdAtual = r.contatoId != null ? r.contatoId : null;
                        let telefoneAtual = r.telefone ? String(r.telefone).trim() : '';
                        let validado = !!(r.contato && r.contato.validado === true);
                        let nomeContato = (r.contato && r.contato.nome != null) ? String(r.contato.nome).trim() : '';

                        // O contato (da mesma conta) já vem na consulta da conversa — mesma linha que
                        // fetchFreshContatoTelefoneForChat buscaria. Só busca de novo se não veio.
                        const contatoEmbutido = !!(r.contato && r.contato.telefone !== undefined
                            && r.contato.contaId != null && String(r.contato.contaId) === String(contaIdOpen));
                        let hasMsgsPromise = null;
                        const iniciarHasMsgs = () => {
                            if (!hasMsgsPromise) {
                                hasMsgsPromise = conversationHasMessages(conversaIdNum);
                                hasMsgsPromise.catch(() => {});
                            }
                            return hasMsgsPromise;
                        };
                        // Sem o contato embutido, "tem mensagens?" sai junto com a busca do contato.
                        if (!contatoEmbutido) iniciarHasMsgs();
                        if (contaIdOpen && contatoIdAtual) {
                            const ctFresh = contatoEmbutido ? r.contato : await fetchFreshContatoTelefoneForChat(contaIdOpen, contatoIdAtual);
                            if (selectSeq !== selectConversationSeq) return;
                            if (ctFresh) {
                                if (ctFresh.telefone) telefoneAtual = String(ctFresh.telefone).trim();
                                validado = ctFresh.validado === true;
                                if (ctFresh.nome != null && String(ctFresh.nome).trim()) nomeContato = String(ctFresh.nome).trim();
                                if (ctFresh.fotoPerfil != null && String(ctFresh.fotoPerfil).trim()) currentConversationFotoPerfil = String(ctFresh.fotoPerfil).trim();
                                if (telefoneAtual && telefoneAtual !== String(r.telefone || '').trim()) {
                                    await supabase
                                        .from('SAAS_Conversas_Agentes')
                                        .update({ telefone: telefoneAtual })
                                        .eq('id', conversaIdNum)
                                        .eq('contaId', contaIdOpen);
                                    r.telefone = telefoneAtual;
                                    if (r.contato) r.contato.telefone = telefoneAtual;
                                    conversationDetailsCache.set(String(conversationId), r);
                                }
                            }
                        }

                        // "Tem mensagens?" só decide algo para número ainda não validado.
                        const hasMsgs = (contaIdOpen && !validado && telefoneAtual) ? await iniciarHasMsgs() : true;
                        if (selectSeq !== selectConversationSeq) return;
                        if (contaIdOpen && !hasMsgs && !validado && telefoneAtual) {
                            const preCheck = await ensureContactPhoneValidatedChat(contaIdOpen, {
                                contatoId: contatoIdAtual,
                                telefone: telefoneAtual,
                                conversaId: conversaIdNum
                            });
                            if (selectSeq !== selectConversationSeq) return;
                            if (preCheck.ok) {
                                if (preCheck.telefoneJid) telefoneAtual = String(preCheck.telefoneJid).trim();
                                if (preCheck.contatoId) contatoIdAtual = preCheck.contatoId;
                                if (!preCheck.skipped) {
                                    validado = true;
                                    const ctAfter = contatoIdAtual
                                        ? await fetchFreshContatoTelefoneForChat(contaIdOpen, contatoIdAtual)
                                        : null;
                                    if (selectSeq !== selectConversationSeq) return;
                                    if (ctAfter) {
                                        if (ctAfter.telefone) telefoneAtual = String(ctAfter.telefone).trim();
                                        if (ctAfter.nome != null && String(ctAfter.nome).trim()) nomeContato = String(ctAfter.nome).trim();
                                        if (ctAfter.fotoPerfil != null && String(ctAfter.fotoPerfil).trim()) currentConversationFotoPerfil = String(ctAfter.fotoPerfil).trim();
                                    }
                                }
                            }
                        }

                        // Contato ja existe na agenda (telefone), mas conversa ainda sem contatoId:
                        // vincula e trata como ja salvo (so editar, sem "Salvar/Adicionar").
                        if (!contatoIdAtual && contaIdOpen && telefoneAtual) {
                            try {
                                const existingByPhone = await findExistingContactByPhoneForChat(contaIdOpen, telefoneAtual, null);
                                if (selectSeq !== selectConversationSeq) return;
                                if (existingByPhone?.id) {
                                    contatoIdAtual = existingByPhone.id;
                                    await supabase
                                        .from('SAAS_Conversas_Agentes')
                                        .update({ contatoId: contatoIdAtual })
                                        .eq('id', conversaIdNum)
                                        .eq('contaId', contaIdOpen);
                                    const ctLinked = await fetchFreshContatoTelefoneForChat(contaIdOpen, contatoIdAtual);
                                    if (selectSeq !== selectConversationSeq) return;
                                    if (ctLinked) {
                                        if (ctLinked.telefone) telefoneAtual = String(ctLinked.telefone).trim();
                                        validado = ctLinked.validado === true || validado;
                                        if (ctLinked.nome != null && String(ctLinked.nome).trim()) nomeContato = String(ctLinked.nome).trim();
                                        if (ctLinked.fotoPerfil != null && String(ctLinked.fotoPerfil).trim()) {
                                            currentConversationFotoPerfil = String(ctLinked.fotoPerfil).trim();
                                        }
                                    }
                                }
                            } catch (linkExistingErr) {
                                console.warn('⚠️ Falha ao vincular contato existente à conversa:', linkExistingErr);
                            }
                        }

                        if (telefoneAtual) currentConversationPhone = telefoneAtual.replace(/'/g, "\\'");
                        if (!currentConversationFotoPerfil && r.contato && r.contato.fotoPerfil) currentConversationFotoPerfil = String(r.contato.fotoPerfil).trim();
                        if (!currentConversationFotoPerfil && r.fotoPerfil) currentConversationFotoPerfil = String(r.fotoPerfil).trim();
                        if (r.statusAtendimento) currentConversationStatus = normalizeStatusAtendimento(r.statusAtendimento);
                        currentConversationNota = normalizeConversationNotaFromApi(r.nota);
                        const cidFromConv = contatoIdAtual != null ? Number(contatoIdAtual) : NaN;
                        currentConversationContatoId = Number.isFinite(cidFromConv) && cidFromConv > 0 ? cidFromConv : (contatoIdAtual != null ? contatoIdAtual : null);
                        currentConversationValidado = validado;
                        if (!nomeContato && contatoIdAtual) {
                            const { data: ct } = await supabase
                                .from('SAAS_Contatos')
                                .select('nome')
                                .eq('id', contatoIdAtual)
                                .maybeSingle();
                            if (selectSeq !== selectConversationSeq) return;
                            if (ct && ct.nome != null) nomeContato = String(ct.nome).trim();
                        }
                        nomeSalvoEmContato = nomeContato;
                        if (nomeContato) contactName = nomeContato;
                        else if (telefoneAtual) contactName = cleanPhoneNumber(telefoneAtual);
                        currentContactName = contactName;
                        await resolveConversationApiOficialFromRow(r);
                        if (selectSeq !== selectConversationSeq) return;
                        // Atendente, setor e agente são independentes (cada um preenche o seu estado).
                        await Promise.all([
                            applyAtendenteStateFromRow(r, contaIdOpen || r.contaId),
                            applySetorStateFromRow(r, contaIdOpen || r.contaId),
                            applyAgenteStateFromRow(r, contaIdOpen || r.contaId)
                        ]);
                        if (selectSeq !== selectConversationSeq) return;
                    } else {
                        // Só sem a linha da conversa: a linha (completa ou só colunas) já traz
                        // atendente/setor/agente — vazio ali é vazio de verdade. Antes estas três
                        // buscas rodavam sempre e refaziam 2 consultas cada quando o campo era vazio.
                        await ensureCurrentConversationAtendente(conversaIdNum, seedAtendenteRow, contaIdOpen);
                        if (selectSeq !== selectConversationSeq) return;
                        await ensureCurrentConversationSetor(conversaIdNum, seedSetorRow, contaIdOpen);
                        if (selectSeq !== selectConversationSeq) return;
                        await ensureCurrentConversationAgente(conversaIdNum, seedAgenteRow, contaIdOpen);
                        if (selectSeq !== selectConversationSeq) return;
                    }
                }
            } catch (error) {
                console.warn('⚠️ Erro ao buscar dados da conversa:', error);
                try {
                    const conversaIdNum = parseInt(conversationId);
                    await ensureCurrentConversationAtendente(conversaIdNum, seedAtendenteRow, currentUserId);
                    await ensureCurrentConversationSetor(conversaIdNum, seedSetorRow, currentUserId);
                    await ensureCurrentConversationAgente(conversaIdNum, seedAgenteRow, currentUserId);
                } catch (_) {}
            }

            if (selectSeq !== selectConversationSeq) return;

            // Se a busca completa falhou/omitiu a conexao, tenta resolver so com idConexao
            if (!currentConversationConexaoName && currentConversationId) {
                try {
                    const conversaIdNum = parseInt(currentConversationId);
                    if (!isNaN(conversaIdNum) && currentConversationConexaoId == null) {
                        const { data: bareCx } = await supabase
                            .from('SAAS_Conversas_Agentes')
                            .select('idConexao')
                            .eq('id', conversaIdNum)
                            .maybeSingle();
                        if (bareCx && bareCx.idConexao != null) {
                            await resolveConversationApiOficialFromRow(bareCx);
                        }
                    } else if (currentConversationConexaoId != null) {
                        await resolveConversationApiOficialFromRow({
                            idConexao: currentConversationConexaoId,
                            SAAS_Conexões: null
                        });
                    }
                } catch (cxFallbackErr) {
                    console.warn('⚠️ Fallback conexao da conversa:', cxFallbackErr);
                }
            }

            // Avatar do header com foto de perfil ou iniciais
            const headerAvatarContent = currentConversationFotoPerfil
                ? `${getInitials(contactName)}<img class="contact-avatar-img" src="${escapeHtml(currentConversationFotoPerfil)}" alt="${escapeHtml(contactName)}" onerror="this.remove()">`
                : getInitials(contactName);
            const displayPhone = (currentConversationPhone || '').replace(/\\'/g, "'");
            const phoneWithoutSuffix = (displayPhone || '').replace(/@s\.whatsapp\.net/gi, '').trim();
            const contactDetailsPhoneDisplay = phoneWithoutSuffix || '—';
            const hasRealName = !!(nomeSalvoEmContato && nomeSalvoEmContato.trim());
            currentConversationSavedContactName = hasRealName ? String(nomeSalvoEmContato).trim() : '';
            const contactDetailsNomeDisplay = hasRealName ? nomeSalvoEmContato : contactDetailsPhoneDisplay;
            const [currentUserFuncao, currentUserName, mySaasUsuarioId] = await Promise.all([
                getCurrentUserFuncao(),
                getCurrentUserName(),
                getUsuarioIdFromAuth()
            ]);
            const showDeleteButton = currentUserFuncao === 'admin';
            currentSignedUserName = (currentUserName || '').trim();
            const atendIdStr = currentConversationAtendenteId ? String(currentConversationAtendenteId) : '';
            const myIdStr = mySaasUsuarioId ? String(mySaasUsuarioId) : '';
            const pillIsMe = !!(atendIdStr && myIdStr && atendIdStr === myIdStr);
            let atribuicaoPillInner;
            if (pillIsMe) {
                const nm = (currentConversationAtendenteNome || currentUserName || 'Voce').trim();
                atribuicaoPillInner = 'Voce (' + escapeHtml(nm) + ')';
            } else if (currentConversationAtendenteId) {
                atribuicaoPillInner = escapeHtml((currentConversationAtendenteNome || 'Atendente atribuído').trim());
            } else {
                atribuicaoPillInner = escapeHtml('Sem atendente atribuído');
            }
            const hasNotaForHeader = conversationNotaTemConteudoVisivel(currentConversationNota);

            chatArea.innerHTML = `
                <div class="chat-header-stack">
                <div class="chat-header" id="chatHeader" onclick="window.openChatHeaderContactDetails(event)">
                    <button type="button" class="chat-header-back-mobile" onclick="window.showConversationsListOnMobile()" title="Voltar para conversas" aria-label="Voltar para conversas">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    </button>
                    <div class="chat-header-contact-hit">
                    <div class="chat-header-info">
                        <div class="chat-header-avatar">
                            ${headerAvatarContent}
                        </div>
                        <div class="chat-header-name-wrap">
                            <div class="chat-header-name">${contactName}</div>
                            <button type="button" class="chat-header-nota-btn" id="chatHeaderNotaBtn" onclick="window.toggleContactDetailsDropdown(event)" aria-label="Esta conversa tem observações. Abrir dados do contato." ${hasNotaForHeader ? '' : 'hidden'}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="13" y2="15"/></svg>
                            </button>
                            ${currentConversationConexaoName ? `<span class="chat-header-conexao-tag" id="chatHeaderConexaoTag">${escapeHtml(currentConversationConexaoName)}</span>` : ''}
                        </div>
                    </div>
                    </div>
                    <div class="chat-header-center">
                        <div class="chat-header-atribuicao-pill">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                            <span id="chatHeaderAtendentePillText">${atribuicaoPillInner}</span>
                        </div>
                    </div>
                    <div class="chat-header-right">
                        <div class="chat-header-status-actions">${getHeaderStatusButtonsHtml()}</div>
                        <div class="chat-header-menu-wrap">
                            <button type="button" class="chat-header-menu-btn" onclick="window.toggleContactDetailsDropdown(event)" title="Dados do contato" aria-label="Dados do contato">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                        </button>
                    </div>
                    </div>
                </div>
                <div id="chatHeaderMetaMount"></div>
                </div>
                <div class="chat-search-bar" id="chatSearchBar">
                    <input type="text" id="chatSearchInput" placeholder="Pesquisar nesta conversa..." autocomplete="off">
                    <button type="button" class="chat-search-bar-close" onclick="window.closeConversationSearch()" title="Fechar pesquisa" aria-label="Fechar">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>
                <div class="forward-select-bar" id="forwardSelectBar" role="toolbar" aria-label="Seleção para encaminhar">
                    <button type="button" class="forward-select-bar-cancel" id="forwardSelectCancelBtn" onclick="window.exitForwardSelectMode()" title="Cancelar" aria-label="Cancelar seleção">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                    <span class="forward-select-bar-count" id="forwardSelectCountLabel">1 selecionada</span>
                    <button type="button" class="forward-select-bar-action" id="forwardSelectActionBtn" onclick="window.openForwardMessageModalFromSelection()" title="Encaminhar" aria-label="Encaminhar selecionadas">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 14 20 9 15 4"></polyline><path d="M4 20v-7a4 4 0 0 1 4-4h12"></path></svg>
                    </button>
                </div>
                <div class="chat-messages" id="chatMessages">
                    <div class="messages-skeleton" id="messagesLoading" style="display: flex;">
                        <div class="skeleton-row received">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble short"></div>
                    </div>
                        <div class="skeleton-row sent">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble medium"></div>
                        </div>
                        <div class="skeleton-row received">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble long"></div>
                        </div>
                        <div class="skeleton-row sent">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble short"></div>
                        </div>
                        <div class="skeleton-row received">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble medium"></div>
                        </div>
                        <div class="skeleton-row sent">
                            <div class="skeleton-avatar"></div>
                            <div class="skeleton-bubble long"></div>
                        </div>
                    </div>
                </div>
                <div class="reply-preview" id="replyPreview">
                    <div class="reply-preview-content">
                        <div class="reply-preview-label">Respondendo</div>
                        <div class="reply-preview-text" id="replyPreviewText"></div>
                    </div>
                    <button class="reply-preview-close" onclick="cancelReply()" title="Cancelar resposta">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="api-oficial-window-banner" id="apiOficialWindowBanner" hidden>
                    <p class="api-oficial-window-banner-text">Contato fora da janela de 24h, para iniciar uma conversa envie um template de mensagem aprovado.</p>
                </div>
                <div class="chat-input-area" id="chatInputArea">
                    <div class="api-oficial-template-input-bar" id="apiOficialTemplateInputBar" hidden>
                        <button type="button" class="api-oficial-template-btn api-oficial-template-btn--block" onclick="openChatTemplateModal()">Enviar template</button>
                    </div>
                    <button type="button" class="chat-add-media-btn" id="addMediaButton" title="Mais opções" aria-label="Mais opções">+</button>
                    <button type="button" class="chat-quick-replies-btn" id="quickRepliesButton" title="Respostas rápidas">/</button>
                    <div class="chat-emoji-picker-wrap">
                        <button type="button" class="chat-emoji-btn" id="emojiPickerButton" title="Emojis" aria-label="Emojis" aria-expanded="false" aria-controls="emojiPickerPanel" aria-haspopup="dialog">
                            <span class="chat-emoji-btn-icon" aria-hidden="true">😊</span>
                        </button>
                        <div class="emoji-picker-panel" id="emojiPickerPanel" role="dialog" aria-label="Emojis">
                            <div class="emoji-picker-tabs" id="emojiPickerTabs" role="tablist"></div>
                            <div class="emoji-picker-grid" id="emojiPickerGrid"></div>
                        </div>
                    </div>
                    <button type="button" class="chat-signature-btn" id="signatureButton" title="Assinatura: incluir nome nas mensagens de texto" aria-label="Assinatura">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <div class="quick-replies-menu" id="quickRepliesMenu">
                        <div class="quick-replies-list" id="quickRepliesList"></div>
                    </div>
                    <div class="media-options-menu" id="mediaOptionsMenu">
                        <div class="media-option-item media-option-mobile-only" data-media-type="quick-reply">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                            <span>Respostas rápidas</span>
                        </div>
                        <div class="media-option-item media-option-mobile-only" data-media-type="emoji">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
                            <span>Emojis</span>
                        </div>
                        <div class="media-option-item media-option-mobile-only" data-media-type="signature" id="mediaOptionSignature">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                            <span>${signatureActive ? 'Assinatura (ligada)' : 'Assinatura'}</span>
                        </div>
                        <div class="media-option-item media-option-after-mobile-tools" data-media-type="image">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                            <span>Enviar Imagem</span>
                        </div>
                        <div class="media-option-item" data-media-type="video">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                            <span>Enviar Vídeo</span>
                        </div>
                        <div class="media-option-item" data-media-type="document">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
                            <span>Enviar Documento</span>
                        </div>
                        <div class="media-option-item" data-media-type="audio">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                            <span>Enviar Áudio</span>
                        </div>
                        ${(currentConversationIsUazapi || currentConversationApiOficial) ? `<div class="media-option-item media-option-divider-top" data-media-type="buttons">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>
                            <span>Botões</span>
                        </div>` : ''}
                        ${currentConversationApiOficial ? `<div class="media-option-item media-option-divider-top" data-media-type="template">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
                            <span>Enviar template</span>
                        </div>` : ''}
                    </div>
                    <input type="file" id="mediaFileInput" accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt" style="display: none;">
                    <div class="chat-input-wrap" id="chatInputWrap">
                        <div class="chat-input-outer">
                            <textarea class="chat-input" id="messageInput" rows="1" placeholder="Digite uma mensagem… / para atalhos" oninput="window.autoResizeMessageInput()" onkeydown="handleKeyPress(event)"></textarea>
                        </div>
                        <button type="button" class="chat-mic-btn" id="micButton" title="Gravar áudio" aria-label="Gravar áudio">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                        </button>
                        <button type="button" class="chat-send-btn" id="sendButton" onclick="sendMessage()" title="Enviar mensagem">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                    </div>
                    <div class="chat-audio-recorder" id="chatAudioRecorder" style="display: none;">
                        <div class="audio-recorder-waves" id="audioRecorderWaves">
                            <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>
                        </div>
                        <span class="audio-recorder-timer" id="audioRecorderTimer">0:00</span>
                        <div class="audio-recorder-actions">
                            <button type="button" class="audio-recorder-btn audio-recorder-cancel" id="audioRecorderCancel" title="Cancelar" aria-label="Cancelar">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                            </button>
                            <button type="button" class="audio-recorder-btn audio-recorder-pause" id="audioRecorderPause" title="Pausar" aria-label="Pausar">
                                <span class="icon-pause"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg></span>
                                <span class="icon-play" style="display:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg></span>
                            </button>
                            <button type="button" class="audio-recorder-btn audio-recorder-send" id="audioRecorderSend" title="Enviar áudio" aria-label="Enviar áudio">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="contact-details-overlay" id="contactDetailsOverlay" onclick="window.closeContactDetailsPanel(event)">
                    <div class="contact-details-panel" onclick="event.stopPropagation()">
                        <div class="contact-details-panel-header">
                            <button type="button" class="contact-details-panel-close" onclick="window.closeContactDetailsPanel()" aria-label="Fechar">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                            </button>
                            <h2 class="contact-details-panel-title">Dados do contato</h2>
                        </div>
                        <div class="contact-details-panel-body">
                            <div class="contact-details-avatar-wrap">
                                <div class="contact-details-avatar">${getInitials(contactName)}${currentConversationFotoPerfil ? `<img class="contact-avatar-img" src="${escapeHtml(currentConversationFotoPerfil)}" alt="${escapeHtml(contactName)}" onerror="this.remove()">` : ''}</div>
                                <div class="contact-details-phone">${hasRealName ? escapeHtml(contactName) : buildContactDetailsPhoneLineHtml(contactDetailsPhoneDisplay, currentConversationValidado)}</div>
                                ${hasRealName ? `<div class="contact-details-name">${buildContactDetailsPhoneLineHtml(contactDetailsPhoneDisplay, currentConversationValidado)}</div>` : ''}
                            </div>
                            <div class="contact-details-actions">
                                <button type="button" class="contact-details-action-btn" onclick="window.closeContactDetailsPanel(); window.openConversationSearch();" title="Pesquisar nesta conversa">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                                    Pesquisar
                                </button>
                                <button type="button" class="contact-details-action-btn" onclick="window.closeContactDetailsPanel(); if(window.openSaveContactModal) window.openSaveContactModal('${(currentConversationPhone || '').replace(/'/g, "\\'")}');" title="Editar contato">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                                    Editar
                                </button>
                                <button type="button" class="contact-details-action-btn" id="contactDetailsPixelBtn" onclick="window.openPixelEventoModal()" title="Enviar evento para o pixel da Meta" hidden>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                                    Pixel
                                </button>
                            </div>
                            <div class="contact-details-section contact-details-section--after-actions">
                                <h3 class="contact-details-section-heading">Conexao e atendimento</h3>
                                <div class="contact-details-conexao-wrap">
                                    <div class="contact-details-conexao-label">Conexao</div>
                                    <div class="contact-details-conexao-tag" id="contactDetailsConexaoNomeDisplay">${escapeHtml(currentConversationConexaoName || '—')}</div>
                                    <div class="contact-details-conexao-phone" id="contactDetailsConexaoPhoneDisplay"><span>Telefone</span> ${escapeHtml(currentConversationConexaoPhone || '—')}</div>
                                </div>
                                <div class="contact-details-conexao-wrap contact-details-atendente-wrap" style="margin-top:12px;">
                                    <div class="contact-details-conexao-label-row">
                                        <div class="contact-details-conexao-label">Atendente</div>
                                        <button type="button" class="contact-details-atendente-edit-btn" id="contactDetailsTransferToggleBtn" aria-label="Editar atendente" title="Editar atendente" aria-expanded="false" onclick="window.toggleContactDetailsTransferEditor(event)" hidden>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                                        </button>
                                    </div>
                                    <div class="contact-details-conexao-tag" id="contactDetailsAtendenteNomeDisplay">${escapeHtml(currentConversationAtendenteNome || '—')}</div>
                                    <div id="contactDetailsTransferMount"></div>
                                </div>
                                <div class="contact-details-conexao-wrap contact-details-setor-wrap" style="margin-top:12px;">
                                    <div class="contact-details-conexao-label-row">
                                        <div class="contact-details-conexao-label">Setor</div>
                                        <button type="button" class="contact-details-atendente-edit-btn" id="contactDetailsSetorToggleBtn" aria-label="Editar setor" title="Editar setor" aria-expanded="false" onclick="window.toggleContactDetailsSetorEditor(event)" hidden>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                                        </button>
                                    </div>
                                    <div class="contact-details-conexao-tag" id="contactDetailsSetorNomeDisplay">${escapeHtml(currentConversationSetorNome || '—')}</div>
                                    <div id="contactDetailsSetorMount"></div>
                                </div>
                                <div class="contact-details-conexao-wrap contact-details-agente-wrap" style="margin-top:12px;">
                                    <div class="contact-details-conexao-label-row">
                                        <div class="contact-details-conexao-label">Agente IA</div>
                                        <button type="button" class="contact-details-atendente-edit-btn" id="contactDetailsAgenteToggleBtn" aria-label="Editar agente" title="Editar agente" aria-expanded="false" onclick="window.toggleContactDetailsAgenteEditor(event)" hidden>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
                                        </button>
                                    </div>
                                    <div class="contact-details-conexao-tag" id="contactDetailsAgenteNomeDisplay">${escapeHtml(currentConversationAgenteNome || '—')}</div>
                                    <div id="contactDetailsAgenteMount"></div>
                                </div>
                            </div>
                            <div class="contact-details-section" id="contactDetailsEtiquetasSection">
                                <h3 class="contact-details-section-heading">Etiquetas</h3>
                                <div class="contact-detail-etiquetas-wrap">
                                    <div class="contact-detail-etiquetas-bar">
                                        <div id="contactDetailsEtiquetasChipsMount" class="contact-detail-etiquetas-chips"></div>
                                        <button type="button" class="contact-detail-etiqueta-add" id="contactDetailsEtiquetasPickerToggle" onclick="window.toggleContactDetailsEtiquetasPicker(event)" aria-expanded="false" aria-controls="contactDetailsEtiquetasPickerPanel" hidden>+</button>
                                    </div>
                                    <div id="contactDetailsEtiquetasPickerPanel" class="contact-detail-etiqueta-picker" role="region" aria-label="Etiquetas disponíveis" hidden>
                                        <p class="contact-detail-etiqueta-picker-head">Todas as etiquetas</p>
                                        <input type="search" id="contactDetailsEtiquetasSearch" class="chat-filter-tag-search-input contact-details-etiquetas-search" placeholder="Buscar etiqueta..." autocomplete="off" aria-label="Buscar etiqueta">
                                        <div id="contactDetailsEtiquetasMount" class="contact-detail-etiqueta-picker-list"></div>
                                    </div>
                                </div>
                            </div>
                            <div class="contact-details-section" id="contactDetailsCrmSection">
                                <h3 class="contact-details-section-heading">CRM</h3>
                                <p class="contact-details-section-hint">Quadro e etapa de cada card. Toque para abrir o card no CRM.</p>
                                <div class="contact-details-crm-bar">
                                    <div class="contact-details-crm-listwrap">
                                        <div id="contactDetailsCrmMount" class="contact-details-dynamic-mount">Carregando…</div>
                                    </div>
                                    <button type="button" class="contact-detail-etiqueta-add" id="contactDetailsCrmAddBtn" onclick="window.openContactDetailsCrmAddModal()" title="Adicionar ao CRM" aria-label="Adicionar card no CRM" hidden>+</button>
                                </div>
                            </div>
                            <div class="contact-details-section" id="contactDetailsCustomFieldsSection">
                                <h3 class="contact-details-section-heading">Campos personalizados</h3>
                                <p class="contact-details-section-hint">Valores preenchidos para este contato ou grupo na agenda.</p>
                                <div class="contact-details-cf-bar">
                                    <div class="contact-details-cf-listwrap">
                                        <div id="contactDetailsCustomFieldsMount" class="contact-details-dynamic-mount">Carregando…</div>
                                    </div>
                                    <button type="button" class="contact-details-cf-icon-btn" id="contactDetailsCustomFieldsAddBtn" onclick="window.openChatCampoValorModal()" title="Adicionar valor" aria-label="Adicionar campo" hidden>+</button>
                                </div>
                            </div>
                            <div class="contact-details-section" id="contactDetailsFavoritesSection">
                                <h3 class="contact-details-section-heading">Mensagens favoritas</h3>
                                <p class="contact-details-section-hint">Toque para ir à mensagem no chat.</p>
                                <div id="contactDetailsFavoritesMount" class="contact-details-dynamic-mount">Carregando…</div>
                            </div>
                            <div class="contact-details-section">
                                <h3 class="contact-details-section-heading">Nota da conversa</h3>
                                <div class="contact-details-nota-pad" role="region" aria-label="Bloco de notas">
                                    <div class="contact-details-nota-wrap">
                                        <textarea id="contactDetailsNotaInput" class="contact-details-nota-input" rows="4" placeholder="Adicione observações sobre esta conversa...">${escapeHtml(currentConversationNota || '')}</textarea>
                                        <button type="button" id="contactDetailsNotaSaveBtn" class="contact-details-nota-save" onclick="window.saveContactNota()" title="Salvar nota" hidden>Salvar</button>
                                    </div>
                                </div>
                            </div>
                            ${showDeleteButton ? `<div class="contact-details-delete-wrap">
                                <button type="button" class="contact-details-delete-btn" onclick="window.deleteConversation()" title="Excluir esta conversa e todas as mensagens">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                                    Excluir conversa
                                </button>
                            </div>` : ''}
                        </div>
                    </div>
                </div>
            `;

            // Carregar mensagens imediatamente após montar a estrutura base.
            loadMessages(conversationId);
            updateChatHeaderNotaIndicator();
            void updateChatHeaderAtendentePill();
            void populateContactDetailsSidePanelExtras();
            void atualizarBotaoPixelChat();
            setupContactDetailsNotaSaveVisibility();

            // Carregar metadados pesados do cabeçalho (etiquetas/CRM) em segundo plano
            // para nao atrasar a troca imediata entre conversas.
            void (async () => {
                try {
                    let contaIdHdr = currentUserId;
                    if (!contaIdHdr) {
                        contaIdHdr = await getUserIdFromAuth();
                        if (contaIdHdr) currentUserId = contaIdHdr;
                    }
                    const cHdr = currentConversationContatoId;
                    if (!contaIdHdr || !cHdr) return;
                    const [bundleHdr, crmHdr] = await Promise.all([
                        fetchChatContactEtiquetasBundle(cHdr, contaIdHdr),
                        fetchCrmCardsForChatContactDetails(cHdr, currentConversationPhone)
                    ]);
                    if (String(currentConversationId) !== String(conversationId)) return;
                    const mount = document.getElementById('chatHeaderMetaMount');
                    if (!mount) return;
                    mount.innerHTML = buildChatHeaderMetaOuterHtml(bundleHdr, crmHdr);
                } catch (hdrErr) {
                    if (hdrErr && hdrErr.message === 'STATUS_BLOQUEADO') return;
                    console.warn('Cabeçalho (etiquetas/CRM):', hdrErr);
                }
            })();

            // Anexar listeners do gravador de áudio, menu de mídia e respostas rápidas (elementos criados no chat)
            setupAudioRecorderListeners();
            setupMediaMenuListeners();
            setupQuickRepliesListeners();
            setupEmojiPickerListeners();
            setupSignatureButton();

            // Listener da pesquisa na conversa
            const searchInput = document.getElementById('chatSearchInput');
            if (searchInput) searchInput.addEventListener('input', runConversationSearch);
            autoResizeMessageInput();
            void updateApiOficialWindowState();
        }

        /**
         * Texto enviado por mim, editável no menu (janela 15 min).
         * messageEvolutionId / enviada podem ainda nao estar no DOM; submitEditMessageUpdate sincroniza pelo Supabase.
         */
        function isMessageDomEligibleForEdit(messageEl) {
            if (!messageEl || !messageEl.classList.contains('sent')) return false;
            if (messageEl.getAttribute('data-message-apagada') === '1') return false;
            const mid = messageEl.getAttribute('data-message-id');
            if (!mid || String(mid).indexOf('temp-') === 0) return false;
            const tipo = (messageEl.getAttribute('data-message-tipo') || '').toLowerCase();
            const allowedTipo = ['', 'conversation', 'extendedtextmessage'];
            if (allowedTipo.indexOf(tipo) === -1) return false;
            const created = messageEl.getAttribute('data-message-created-at');
            if (!created) return false;
            const ts = new Date(created).getTime();
            if (Number.isNaN(ts)) return false;
            if (Date.now() - ts > 15 * 60 * 1000) return false;
            return true;
        }

        function readMessageEvolutionIdFromRow(row) {
            if (!row) return '';
            const v = row.messageEvolutionId;
            if (v == null) return '';
            return String(v).trim();
        }

        async function syncOutgoingMessageMetaFromSupabaseForEdit(messageIdStr) {
            const idNum = parseInt(messageIdStr, 10);
            const client = typeof window !== 'undefined' && window.supabase ? window.supabase : supabase;
            if (Number.isNaN(idNum) || !client) return { evolutionId: null, enviadaOk: false };
            const { data: row, error } = await client
                .from('SAAS_Mensagens')
                .select('messageEvolutionId, enviada')
                .eq('id', idNum)
                .maybeSingle();
            if (error || !row) return { evolutionId: null, enviadaOk: false };
            const evoRaw = readMessageEvolutionIdFromRow(row);
            const evo = evoRaw;
            const enviadaOk = row.enviada === true || row.enviada === 'true' || row.enviada === 1;
            const esc = String(messageIdStr).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
            document.querySelectorAll('[data-message-id="' + esc + '"]').forEach(function (blk) {
                if (evo) blk.setAttribute('data-message-evolution-id', evo);
                blk.setAttribute('data-message-enviada', enviadaOk ? '1' : '0');
            });
            return { evolutionId: evo || null, enviadaOk };
        }

        async function verifyMessageEditableInSupabase(messageIdNum) {
            const client = typeof window !== 'undefined' && window.supabase ? window.supabase : supabase;
            if (!client || Number.isNaN(messageIdNum)) return { ok: false, reason: 'Dados inválidos.' };
            const { data: row, error } = await client
                .from('SAAS_Mensagens')
                .select('fromMe, apagada, tipoMensagem, created_at, messageEvolutionId, enviada')
                .eq('id', messageIdNum)
                .maybeSingle();
            if (error || !row) return { ok: false, reason: 'Mensagem nao encontrada.' };
            if (!(row.fromMe === true || row.fromMe === 'true' || row.fromMe === 1)) {
                return { ok: false, reason: 'Só é possível editar mensagens enviadas por voce.' };
            }
            if (row.apagada === true || row.apagada === 'true' || row.apagada === 1) {
                return { ok: false, reason: 'Mensagem apagada nao pode ser editada.' };
            }
            const tipo = String(row.tipoMensagem ?? '').toLowerCase();
            const allowedTipo = ['', 'conversation', 'extendedtextmessage'];
            if (allowedTipo.indexOf(tipo) === -1) {
                return { ok: false, reason: 'Este tipo de mensagem nao pode ser editado.' };
            }
            const created = row.created_at != null ? row.created_at : row.createdAt;
            const ts = new Date(created).getTime();
            if (Number.isNaN(ts)) return { ok: false, reason: 'Data da mensagem inválida.' };
            if (Date.now() - ts > 15 * 60 * 1000) {
                return { ok: false, reason: 'Prazo de 15 minutos para edicao expirou.' };
            }
            return { ok: true, row };
        }

        function getEditableMessageTextFromDomByMessageId(messageId) {
            if (messageId == null || messageId === '') return '';
            const sel = '[data-message-id="' + String(messageId).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]';
            const blocks = document.querySelectorAll(sel);
            const parts = [];
            blocks.forEach(function (blk) {
                blk.querySelectorAll('.message-content-inner .message-text').forEach(function (span) {
                    const t = (span.textContent || '').trim();
                    if (t) parts.push(span.textContent || '');
                });
            });
            if (parts.length) return parts.join('\n');
            return '';
        }

        function setEditMessageModalSaving(saving) {
            const modal = document.getElementById('editMessageModal');
            const saveBtn = document.getElementById('editMessageSaveBtn');
            const cancelBtn = document.getElementById('editMessageCancelBtn');
            const input = document.getElementById('editMessageTextInput');
            const closeBtn = modal ? modal.querySelector('.modal-header .modal-close') : null;
            if (!modal || !saveBtn) return;
            modal.classList.toggle('edit-message-modal--saving', !!saving);
            saveBtn.disabled = !!saving;
            if (cancelBtn) cancelBtn.disabled = !!saving;
            if (closeBtn) closeBtn.disabled = !!saving;
            if (input) input.readOnly = !!saving;
            if (saving) {
                if (!saveBtn.dataset.editSaveHtml) saveBtn.dataset.editSaveHtml = saveBtn.innerHTML;
                saveBtn.classList.add('btn-delete-loading');
                saveBtn.innerHTML = '<span class="delete-btn-spinner" aria-hidden="true"></span><span>Salvando…</span>';
            } else {
                saveBtn.classList.remove('btn-delete-loading');
                const prev = saveBtn.dataset.editSaveHtml;
                if (prev) saveBtn.innerHTML = prev;
                else saveBtn.textContent = 'Salvar';
            }
        }

        async function openEditMessageModal(messageId) {
            const modal = document.getElementById('editMessageModal');
            const input = document.getElementById('editMessageTextInput');
            const hid = document.getElementById('editMessageHiddenId');
            const hidEvo = document.getElementById('editMessageEvolutionIdHidden');
            if (!modal || !input || !hid) return;
            setEditMessageModalSaving(false);
            hid.value = String(messageId);
            if (hidEvo) hidEvo.value = '';
            input.value = getEditableMessageTextFromDomByMessageId(messageId);
            modal.classList.add('active');
            document.querySelectorAll('.message-options-menu.show').forEach(function (m) { m.classList.remove('show'); });
            setTimeout(function () { input.focus(); input.select(); }, 50);

            const idNum = parseInt(String(messageId), 10);
            const client = typeof window !== 'undefined' && window.supabase ? window.supabase : supabase;
            if (Number.isNaN(idNum) || !client) return;
            try {
                const { data: row, error } = await client
                    .from('SAAS_Mensagens')
                    .select('mensagem, messageEvolutionId, enviada, tipoMensagem, created_at')
                    .eq('id', idNum)
                    .maybeSingle();
                if (error) {
                    console.warn('Carregar mensagem para edicao:', error);
                    return;
                }
                if (!row) return;
                if (row.mensagem != null && String(row.mensagem).trim() !== '') {
                    input.value = String(row.mensagem);
                }
                const evo = readMessageEvolutionIdFromRow(row);
                if (hidEvo) hidEvo.value = evo;
                await syncOutgoingMessageMetaFromSupabaseForEdit(String(messageId));
            } catch (e) {
                console.warn('openEditMessageModal:', e);
            }
        }

        /** @param {boolean} [force] true após salvar com sucesso */
        function closeEditMessageModal(force) {
            const modal = document.getElementById('editMessageModal');
            if (!modal) return;
            if (!force && modal.classList.contains('edit-message-modal--saving')) return;
            modal.classList.remove('active');
            setEditMessageModalSaving(false);
            const hidEvo = document.getElementById('editMessageEvolutionIdHidden');
            if (hidEvo) hidEvo.value = '';
        }

        async function submitEditMessageUpdate() {
            const hid = document.getElementById('editMessageHiddenId');
            const input = document.getElementById('editMessageTextInput');
            if (!hid || !input) return;
            const messageId = hid.value;
            const newText = input.value;
            if (!messageId || !currentConversationId) {
                if (typeof showToast === 'function') showToast('Nao foi possível editar a mensagem.', 'error');
                return;
            }
            const idNumPre = parseInt(messageId, 10);
            if (Number.isNaN(idNumPre) || String(messageId).indexOf('temp-') === 0) {
                if (typeof showToast === 'function') showToast('Nao foi possível editar a mensagem.', 'error');
                return;
            }
            const messageEl = document.querySelector('[data-message-id="' + String(messageId).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]');
            const domOk = messageEl && isMessageDomEligibleForEdit(messageEl);
            let dbVerifyRow = null;
            if (!domOk) {
                const v = await verifyMessageEditableInSupabase(idNumPre);
                if (!v.ok) {
                    if (typeof showToast === 'function') showToast(v.reason || 'Nao foi possível editar a mensagem.', 'error');
                    return;
                }
                dbVerifyRow = v.row || null;
            }
            /* Evolution updateMessage só precisa do messageEvolutionId. A coluna enviada no Supabase pode ficar false
             * (relógio na UI) mesmo depois do WhatsApp aceitar — nao bloquear edicao por isso. */
            const hidEvoEl = document.getElementById('editMessageEvolutionIdHidden');
            let messageEvolutionId = (hidEvoEl && hidEvoEl.value && String(hidEvoEl.value).trim())
                ? String(hidEvoEl.value).trim()
                : null;
            if (!messageEvolutionId) {
                messageEvolutionId = messageEl ? messageEl.getAttribute('data-message-evolution-id') : null;
            }
            if (dbVerifyRow) {
                const evoDb = readMessageEvolutionIdFromRow(dbVerifyRow);
                if (evoDb) messageEvolutionId = evoDb;
            }
            messageEvolutionId = (messageEvolutionId != null && String(messageEvolutionId).trim() !== '')
                ? String(messageEvolutionId).trim() : '';
            if (!messageEvolutionId) {
                const synced = await syncOutgoingMessageMetaFromSupabaseForEdit(messageId);
                messageEvolutionId = synced.evolutionId ? String(synced.evolutionId).trim() : '';
            }
            if (!messageEvolutionId) {
                if (typeof showToast === 'function') {
                    showToast('Ainda nao há ID da mensagem no WhatsApp para editar. Aguarde alguns segundos e tente de novo.', 'info');
                }
                return;
            }
            const client = typeof window !== 'undefined' && window.supabase ? window.supabase : supabase;
            if (!client) {
                if (typeof showToast === 'function') showToast('Cliente indisponível. Recarregue a pagina.', 'error');
                return;
            }
            setEditMessageModalSaving(true);
            try {
                const conversaIdNum = parseInt(currentConversationId, 10);
                if (Number.isNaN(conversaIdNum)) throw new Error('conversa');
                const { data: conversaData, error: conversaError } = await client
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone')
                    .eq('id', conversaIdNum)
                    .single();
                if (conversaError || !conversaData || !conversaData.idConexao) throw new Error('conversa');
                const { data: conexaoData, error: conexaoError } = await client
                    .from('SAAS_Conexões')
                    .select('instanceName, Apikey')
                    .eq('id', conversaData.idConexao)
                    .single();
                if (conexaoError || !conexaoData) throw new Error('conexao');
                const instanceName = conexaoData.instanceName || '';
                const apikey = conexaoData.Apikey || '';
                if (!instanceName || !apikey) throw new Error('credenciais');
                const telefoneRaw = conversaData.telefone || currentConversationPhone || '';
                const remoteJid = normalizeTelefoneToWhatsappJid(telefoneRaw);
                if (!remoteJid) throw new Error('telefone');
                const url = '__HUB_EVOLUTION_URL__/chat/updateMessage/' + encodeURIComponent(instanceName);
                const body = {
                    number: remoteJid,
                    key: {
                        remoteJid: remoteJid,
                        fromMe: true,
                        id: messageEvolutionId
                    },
                    text: newText
                };
                const res = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'apikey': apikey
                    },
                    body: JSON.stringify(body)
                });
                let evolutionJson = null;
                try {
                    evolutionJson = await res.json();
                } catch (e) { /* corpo vazio ou nao-JSON */ }
                const evErr = evolutionJson && (evolutionJson.success === false || evolutionJson.status === 'error' || (evolutionJson.error != null && evolutionJson.error !== ''));
                var evMsg = '';
                if (evolutionJson) {
                    var m0 = evolutionJson.message;
                    var m1 = evolutionJson.msg;
                    var m2 = evolutionJson.error;
                    evMsg = (typeof m0 === 'string' ? m0 : '') || (typeof m1 === 'string' ? m1 : '') || (typeof m2 === 'string' ? m2 : '');
                }
                if (!res.ok || evErr) {
                    const detail = evMsg || res.statusText || '';
                    console.warn('Evolution updateMessage:', res.status, detail, evolutionJson);
                    if (typeof showToast === 'function') {
                        showToast(detail ? ('Nao foi possível editar: ' + detail.slice(0, 120)) : 'Nao foi possível editar a mensagem.', 'error');
                    }
                    return;
                }
                const idNum = parseInt(messageId, 10);
                if (Number.isNaN(idNum)) throw new Error('id');
                const { error: upErr } = await client
                    .from('SAAS_Mensagens')
                    .update({ mensagem: newText })
                    .eq('id', idNum);
                if (upErr) {
                    console.error('Supabase update mensagem após Evolution:', upErr);
                    if (typeof showToast === 'function') showToast('Nao foi possível salvar a edicao no banco.', 'error');
                    return;
                }
                document.querySelectorAll('[data-message-id="' + String(messageId).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]').forEach(function (blk) {
                    blk.querySelectorAll('.message-content-inner .message-text').forEach(function (span) {
                        span.textContent = newText;
                    });
                });
                closeEditMessageModal(true);
            } catch (err) {
                console.error('editar mensagem:', err);
                if (typeof showToast === 'function') showToast('Nao foi possível editar a mensagem.', 'error');
            } finally {
                setEditMessageModalSaving(false);
            }
        }

        /**
         * Módulo inline executa antes do HTML que vem após o fim deste bloco script; o modal fica depois no ficheiro.
         * Delegação em document evita anexar listener a um botao que ainda nao existe no DOM.
         */
        function bindEditMessageModalControls() {
            if (typeof document === 'undefined' || !document.documentElement) return;
            if (document.documentElement.dataset.editMessageSaveDelegate === '1') return;
            document.documentElement.dataset.editMessageSaveDelegate = '1';
            document.addEventListener('click', function editMessageSaveDelegated(ev) {
                const t = ev.target;
                if (!t || typeof t.closest !== 'function') return;
                const btn = t.closest('#editMessageSaveBtn');
                if (!btn) return;
                if (btn.disabled) return;
                ev.preventDefault();
                ev.stopPropagation();
                void submitEditMessageUpdate();
            }, true);
        }

        window.closeEditMessageModal = closeEditMessageModal;
        window.openEditMessageModal = openEditMessageModal;
        window.submitEditMessageUpdate = submitEditMessageUpdate;

        const MESSAGE_APAGADA_TOMB_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>';

        /**
         * Troca o bloco da mensagem na UI para o estado “apagada”: mantém o conteudo visível (cinza) com ícone de lixo ao lado.
         */
        function applyDeletedAppearanceToMessageElement(blk) {
            if (!blk) return;
            blk.classList.add('message-apagada');
            blk.setAttribute('data-message-apagada', '1');
            blk.setAttribute('data-message-favorita', '0');
            const content = blk.querySelector('.message-content');
            if (!content) return;
            const inner = content.querySelector('.message-content-inner');
            if (!inner) return;
            const bodyBlk = inner.querySelector('.message-body-block');
            var preservedInner;
            if (bodyBlk) {
                preservedInner = bodyBlk.innerHTML.replace(/^\s+|\s+$/g, '');
            } else {
                const clone = inner.cloneNode(true);
                clone.querySelectorAll('.message-options-btn').forEach(function (el) { el.remove(); });
                clone.querySelectorAll('.message-time').forEach(function (el) { el.remove(); });
                clone.querySelectorAll('.message-status-icon').forEach(function (el) { el.remove(); });
                clone.querySelectorAll('.message-favorite-star').forEach(function (el) { el.remove(); });
                preservedInner = clone.innerHTML.replace(/^\s+|\s+$/g, '');
            }
            var preservedBlock;
            if (!preservedInner) {
                preservedBlock = '<span class="message-text message-apagada-text">Esta mensagem foi apagada</span>';
            } else {
                preservedBlock = '<span class="message-apagada-preserved">' + preservedInner + '</span>';
            }
            const tombRow = '<span class="message-apagada-row message-apagada-row--with-content"><span class="message-apagada-icon" title="Mensagem apagada">' + MESSAGE_APAGADA_TOMB_SVG + '</span>' + preservedBlock + '</span>';
            const timeEl = inner.querySelector('.message-time');
            const statusHtml = Array.from(inner.querySelectorAll('.message-status-icon')).map(function (s) { return s.outerHTML; }).join('');
            var timeHtml;
            if (timeEl) {
                timeHtml = timeEl.outerHTML;
            } else {
                var cisoDel = blk.getAttribute('data-message-created-at');
                var tlDel = cisoDel ? formatMessageTime(cisoDel) : '';
                timeHtml = '<span class="message-time">' + escapeHtml(tlDel) + '</span>';
            }
            const bodyBlock = '<span class="message-body-block">' + tombRow + '</span>';
            const metaHtml = '<span class="message-trailing-meta">' + timeHtml + statusHtml + '</span>';
            inner.innerHTML = bodyBlock + metaHtml;
        }

        /**
         * Excluir para todos: fromMe, enviada, nao apagada, com evolution id, ate 48 h.
         */
        function isMessageDomEligibleForDelete(messageEl) {
            if (!messageEl || !messageEl.classList.contains('sent')) return false;
            if (messageEl.getAttribute('data-message-apagada') === '1') return false;
            const mid = messageEl.getAttribute('data-message-id');
            if (!mid || String(mid).indexOf('temp-') === 0) return false;
            const evo = messageEl.getAttribute('data-message-evolution-id');
            if (!evo || !String(evo).trim()) return false;
            if (messageEl.getAttribute('data-message-enviada') !== '1') return false;
            const created = messageEl.getAttribute('data-message-created-at');
            if (!created) return false;
            const ts = new Date(created).getTime();
            if (Number.isNaN(ts)) return false;
            if (Date.now() - ts > 48 * 60 * 60 * 1000) return false;
            return true;
        }

        function resetDeleteMessageModalButtons() {
            const btn = document.getElementById('deleteMessageConfirmBtn');
            const cancelBtn = document.getElementById('deleteMessageCancelBtn');
            if (btn) {
                btn.disabled = false;
                btn.classList.remove('btn-delete-loading');
                btn.innerHTML = 'Excluir';
            }
            if (cancelBtn) cancelBtn.disabled = false;
        }

        function openDeleteMessageConfirm(messageId) {
            const modal = document.getElementById('deleteMessageModal');
            const hid = document.getElementById('deleteMessageHiddenId');
            if (!modal || !hid) return;
            resetDeleteMessageModalButtons();
            hid.value = String(messageId);
            modal.classList.add('active');
            document.querySelectorAll('.message-options-menu.show').forEach(function (m) { m.classList.remove('show'); });
        }

        function closeDeleteMessageConfirm() {
            const modal = document.getElementById('deleteMessageModal');
            if (modal) modal.classList.remove('active');
            resetDeleteMessageModalButtons();
        }

        async function submitDeleteMessageForEveryone() {
            const hid = document.getElementById('deleteMessageHiddenId');
            const btn = document.getElementById('deleteMessageConfirmBtn');
            const cancelBtn = document.getElementById('deleteMessageCancelBtn');
            if (!hid) return;
            const messageId = hid.value;
            if (!messageId || !currentConversationId) {
                if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                return;
            }
            const messageEl = document.querySelector('[data-message-id="' + String(messageId).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]');
            if (!messageEl || !isMessageDomEligibleForDelete(messageEl)) {
                if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                closeDeleteMessageConfirm();
                return;
            }
            const messageEvolutionId = messageEl.getAttribute('data-message-evolution-id');
            if (!messageEvolutionId) {
                if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                return;
            }
            if (btn) {
                btn.disabled = true;
                btn.classList.add('btn-delete-loading');
                btn.innerHTML = '<span class="delete-btn-spinner" aria-hidden="true"></span><span>Excluindo…</span>';
            }
            if (cancelBtn) cancelBtn.disabled = true;
            try {
                const conversaIdNum = parseInt(currentConversationId, 10);
                if (Number.isNaN(conversaIdNum)) throw new Error('conversa');
                const { data: conversaData, error: conversaError } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone')
                    .eq('id', conversaIdNum)
                    .single();
                if (conversaError || !conversaData || !conversaData.idConexao) throw new Error('conversa');
                const { data: conexaoData, error: conexaoError } = await supabase
                    .from('SAAS_Conexões')
                    .select('instanceName, Apikey, "provedorApi", "urlApi"')
                    .eq('id', conversaData.idConexao)
                    .single();
                if (conexaoError || !conexaoData) throw new Error('conexao');
                const hubApi = window.HubLabelApi;
                const isUaz = !!(hubApi && typeof hubApi.isUazapi === 'function' && hubApi.isUazapi(conexaoData));
                const instanceName = conexaoData.instanceName || '';
                const apikey = conexaoData.Apikey || '';
                if (!apikey || (!isUaz && !instanceName)) throw new Error('credenciais');
                let res;
                if (isUaz) {
                    // UazAPI: POST {urlApi}/message/delete — body { id }, autenticação pelo header "token".
                    const cx = await hubApi.ensureUrlApi(conexaoData);
                    const base = hubApi.baseUrl(cx);
                    if (!base) throw new Error('urlApi');
                    res = await fetch(base + '/message/delete', {
                        method: 'POST',
                        headers: hubApi.authHeaders(cx),
                        body: JSON.stringify({ id: messageEvolutionId })
                    });
                } else {
                    const telefoneRaw = conversaData.telefone || currentConversationPhone || '';
                    const remoteJid = normalizeTelefoneToWhatsappJid(telefoneRaw);
                    if (!remoteJid) throw new Error('telefone');
                    const url = '__HUB_EVOLUTION_URL__/chat/deleteMessageForEveryone/' + encodeURIComponent(instanceName);
                    const body = {
                        id: messageEvolutionId,
                        remoteJid: remoteJid,
                        fromMe: true,
                        paticipant: 'paticipant'
                    };
                    res = await fetch(url, {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                            'apikey': apikey
                        },
                        body: JSON.stringify(body)
                    });
                }
                if (!res.ok) {
                    console.warn(isUaz ? 'UazAPI message/delete:' : 'Evolution deleteMessageForEveryone:', res.status);
                    if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                    resetDeleteMessageModalButtons();
                    return;
                }
                const idNum = parseInt(messageId, 10);
                if (Number.isNaN(idNum)) throw new Error('id');
                const { error: upErr } = await supabase
                    .from('SAAS_Mensagens')
                    .update({ apagada: true })
                    .eq('id', idNum);
                if (upErr) {
                    console.error('Supabase apagada após excluir no WhatsApp:', upErr);
                    if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                    resetDeleteMessageModalButtons();
                    return;
                }
                document.querySelectorAll('[data-message-id="' + String(messageId).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]').forEach(function (blk) {
                    applyDeletedAppearanceToMessageElement(blk);
                });
                closeDeleteMessageConfirm();
            } catch (err) {
                console.error('excluir mensagem:', err);
                if (typeof showToast === 'function') showToast('Nao foi possível excluir essa mensagem.', 'error');
                resetDeleteMessageModalButtons();
            }
        }

        window.closeDeleteMessageConfirm = closeDeleteMessageConfirm;
        window.submitDeleteMessageForEveryone = submitDeleteMessageForEveryone;

        const MESSAGE_FAVORITE_STAR_HTML = '<span class="message-favorite-star" title="Favorita" aria-label="Favorita"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></span>';

        function isMessageFavoriteTruthy(val) {
            return val === true || val === 'true' || val === 1 || val === '1';
        }

        function isMessageDomEligibleForFavorite(messageEl) {
            if (!messageEl) return false;
            if (messageEl.getAttribute('data-message-apagada') === '1') return false;
            const mid = messageEl.getAttribute('data-message-id');
            if (!mid || String(mid).indexOf('temp-') === 0) return false;
            if (Number.isNaN(parseInt(mid, 10))) return false;
            return true;
        }

        function escapeMessageIdCssSelector(messageIdStr) {
            return String(messageIdStr).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
        }

        function setMessageFavoriteDom(messageIdStr, favoritaBool) {
            const esc = escapeMessageIdCssSelector(messageIdStr);
            document.querySelectorAll('[data-message-id="' + esc + '"]').forEach(function (blk) {
                blk.setAttribute('data-message-favorita', favoritaBool ? '1' : '0');
                blk.querySelectorAll('.message-content-inner').forEach(function (inner) {
                    inner.querySelectorAll('.message-favorite-star').forEach(function (s) { s.remove(); });
                    if (favoritaBool) {
                        const timeEl = inner.querySelector('.message-time');
                        if (timeEl) {
                            const wrap = document.createElement('div');
                            wrap.innerHTML = MESSAGE_FAVORITE_STAR_HTML;
                            const star = wrap.firstElementChild;
                            if (star) {
                                const timeParent = timeEl.parentNode;
                                if (timeParent) timeParent.insertBefore(star, timeEl);
                                else inner.appendChild(star);
                            }
                        }
                    }
                });
            });
        }

        async function toggleMessageFavoriteInSupabase(messageIdStr, nextFavorite) {
            if (!supabase) return;
            const idNum = parseInt(messageIdStr, 10);
            if (Number.isNaN(idNum)) {
                if (typeof showToast === 'function') showToast('ID da mensagem inválido.', 'error');
                return;
            }
            try {
                const { error } = await supabase
                    .from('SAAS_Mensagens')
                    .update({ favorita: !!nextFavorite })
                    .eq('id', idNum);
                if (error) {
                    console.error('Supabase favorita:', error);
                    if (typeof showToast === 'function') showToast('Nao foi possível atualizar o favorito.', 'error');
                    return;
                }
                setMessageFavoriteDom(String(idNum), !!nextFavorite);
                void refreshContactDetailsFavoritesList();
            } catch (err) {
                console.error('favorita:', err);
                if (typeof showToast === 'function') showToast('Nao foi possível atualizar o favorito.', 'error');
            }
        }

        async function refreshContactDetailsFavoritesList() {
            const mount = document.getElementById('contactDetailsFavoritesMount');
            if (!mount) return;
            const convId = currentConversationId;
            if (!convId) {
                mount.innerHTML = '<p class="contact-details-muted">Abra uma conversa para ver favoritas.</p>';
                return;
            }
            const conversaIdNum = parseInt(convId, 10);
            if (Number.isNaN(conversaIdNum)) {
                mount.innerHTML = '<p class="contact-details-muted">Conversa inválida.</p>';
                return;
            }
            mount.innerHTML = '<p class="contact-details-muted">Carregando…</p>';
            try {
                if (!supabase) throw new Error('Cliente Supabase indisponível');
                const selCols = 'id, mensagem, created_at, fromMe, tipoMensagem, apagada, favorita';
                let data;
                const q1 = await supabase
                    .from('SAAS_Mensagens')
                    .select(selCols)
                    .eq('conversaId', conversaIdNum)
                    .eq('favorita', true)
                    .order('created_at', { ascending: false })
                    .limit(100);
                if (q1.error) {
                    console.warn('Mensagens favoritas (filtro favorita no servidor):', q1.error.message || q1.error);
                    const q2 = await supabase
                        .from('SAAS_Mensagens')
                        .select(selCols)
                        .eq('conversaId', conversaIdNum)
                        .order('created_at', { ascending: false })
                        .limit(400);
                    if (q2.error) throw q2.error;
                    data = (q2.data || []).filter(function (r) { return isMessageFavoriteTruthy(r.favorita); }).slice(0, 100);
                } else {
                    data = q1.data;
                }
                const rows = (data || []).filter(function (r) {
                    const ap = r.apagada === true || r.apagada === 'true' || r.apagada === 1;
                    return !ap;
                });
                if (rows.length === 0) {
                    mount.innerHTML = '<p class="contact-details-muted">Nenhuma mensagem favorita nesta conversa.</p>';
                    return;
                }
                const typeLabels = { texto: 'Texto', imagemessage: 'Imagem', videomessage: 'Vídeo', audiomessage: 'Áudio', documentmessage: 'Documento', stickermessage: 'Sticker' };
                const starInline = '<span class="contact-details-favorite-star" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg></span>';
                mount.innerHTML = '<div class="contact-details-favorites-list">' + rows.map(function (r) {
                    const id = r.id;
                    const raw = (r.mensagem || '').replace(/\s+/g, ' ').trim();
                    const prev = raw.length > 120 ? raw.slice(0, 117) + '…' : raw;
                    const tipo = String(r.tipoMensagem || r.tipo_mensagem || '').toLowerCase();
                    const tipoDisp = typeLabels[tipo] || (tipo ? tipo.replace(/message$/i, '') : 'Mensagem');
                    const prevEsc = escapeHtml(prev || ('(' + tipoDisp + ')'));
                    return '<button type="button" class="contact-details-favorite-row" data-fav-scroll-id="' + String(id) + '">' +
                        '<span class="contact-details-favorite-row-inner">' + starInline +
                        '<span class="contact-details-favorite-row-preview">' + prevEsc + '</span></span></button>';
                }).join('') + '</div>';
                mount.querySelectorAll('.contact-details-favorite-row[data-fav-scroll-id]').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        const mid = btn.getAttribute('data-fav-scroll-id');
                        if (mid) scrollToFavoriteMessageInChat(mid);
                    });
                });
            } catch (e) {
                console.warn('Mensagens favoritas:', e && (e.message || e));
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar favoritas.</p>';
            }
        }

        async function scrollToFavoriteMessageInChat(messageIdStr) {
            closeContactDetailsPanel();
            const esc = escapeMessageIdCssSelector(String(messageIdStr));
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;
            const selector = '[data-message-id="' + esc + '"]';
            let el = messagesEl.querySelector(selector);
            if (!el) {
                const targetConversationId = currentConversationId;
                let attempts = 0;
                const maxAttempts = 200;
                const loadingId = 'chatFavoriteHistoryLoading';
                const chatAreaEl = document.getElementById('chatArea');
                let loadingEl = chatAreaEl ? chatAreaEl.querySelector('#' + loadingId) : null;
                if (!loadingEl) {
                    loadingEl = document.createElement('div');
                    loadingEl.id = loadingId;
                    loadingEl.className = 'chat-favorite-loading-overlay';
                    loadingEl.innerHTML = '<div class="loading-spinner"></div><span>Carregando mensagens antigas...</span>';
                    if (chatAreaEl) chatAreaEl.appendChild(loadingEl);
                }
                try {
                    while (!el && messagesPaginationState.hasMoreMessages && attempts < maxAttempts) {
                        if (!targetConversationId || currentConversationId !== targetConversationId) return;
                        await loadMoreMessages();
                        attempts += 1;
                        el = messagesEl.querySelector(selector);
                    }
                    if (!el) {
                        if (typeof showToast === 'function') showToast('Nao foi possível localizar esta mensagem favorita no historico carregável.', 'info');
                        return;
                    }
                } finally {
                    const loadingNow = chatAreaEl ? chatAreaEl.querySelector('#' + loadingId) : null;
                    if (loadingNow) loadingNow.remove();
                }
            }
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.remove('message-scroll-highlight');
            void el.offsetWidth;
            el.classList.add('message-scroll-highlight');
            setTimeout(function () { el.classList.remove('message-scroll-highlight'); }, 1800);
        }

        window.scrollToFavoriteMessageInChat = scrollToFavoriteMessageInChat;

        /**
         * Mostra o menu de opcoes de uma mensagem
         * @param {Event} event - Evento do clique
         * @param {string|number} messageId - ID da mensagem
         * @param {string} messageText - Texto da mensagem
         */
        function showMessageOptions(event, messageId, messageText) {
            event.stopPropagation();
            event.preventDefault();
            
            console.log('🔘 showMessageOptions chamado:', { messageId, messageText: messageText?.substring(0, 30) });
            
            // Fechar outros menus abertos
            document.querySelectorAll('.message-options-menu.show').forEach(menu => {
                menu.classList.remove('show');
            });
            
            const menuId = `messageOptions-${messageId}`;
            console.log('🔍 Procurando menu com ID:', menuId);
            
            let menu = document.getElementById(menuId);
            
            // Se nao encontrar, tentar encontrar pelo elemento pai da mensagem
            if (!menu) {
                const button = event.target.closest('.message-options-btn');
                if (button) {
                    const message = button.closest('.message');
                    if (message) {
                        menu = message.querySelector('.message-options-menu');
                        console.log('🔍 Menu encontrado pelo elemento pai:', menu);
                    }
                }
            }
            
            if (!menu) {
                console.error('❌ Menu de opcoes nao encontrado:', menuId);
                console.log('📋 Todos os menus disponíveis:', Array.from(document.querySelectorAll('.message-options-menu')).map(m => m.id));
                return;
            }
            
            console.log('✅ Menu encontrado:', menu);
            
            // Usar data-* + listener para "Responder" (evita quebra do onclick com aspas/barra no texto)
            const safeId = String(messageId ?? '');
            const safeText = String(messageText ?? '');
            
            const messageRoot = (event.target && event.target.closest) ? event.target.closest('.message') : null;
            const showEdit = messageRoot && isMessageDomEligibleForEdit(messageRoot);
            const showDelete = messageRoot && isMessageDomEligibleForDelete(messageRoot);
            const showFavorite = messageRoot && isMessageDomEligibleForFavorite(messageRoot);
            const isAlreadyFavorite = messageRoot && messageRoot.getAttribute('data-message-favorita') === '1';
            const tipoDom = messageRoot ? (messageRoot.getAttribute('data-message-tipo') || '') : '';
            const showForward = !(messageRoot && (
                messageRoot.classList.contains('message-apagada')
                || messageRoot.getAttribute('data-message-apagada') === '1'
                || isTemplateApiOficialTipo(tipoDom)
            ));

            menu.innerHTML = `
                <div class="message-options-item" data-reply-id="${escapeHtml(safeId)}" data-reply-text="${escapeHtml(safeText)}" data-action="reply">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 10 4 15 9 20"></polyline>
                        <path d="M20 4v7a4 4 0 0 1-4 4H4"></path>
                    </svg>
                    <span>Responder</span>
                </div>
                ${showForward ? `
                <div class="message-options-item" data-action="forward" data-forward-message-id="${escapeHtml(safeId)}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 14 20 9 15 4"></polyline>
                        <path d="M4 20v-7a4 4 0 0 1 4-4h12"></path>
                    </svg>
                    <span>Encaminhar</span>
                </div>` : ''}
                ${showFavorite ? `
                <div class="message-options-item" data-action="favorite" data-favorite-message-id="${escapeHtml(safeId)}" data-favorite-next="${isAlreadyFavorite ? '0' : '1'}">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <span>${isAlreadyFavorite ? 'Remover dos favoritos' : 'Favoritar'}</span>
                </div>` : ''}
                ${showEdit ? `
                <div class="message-options-item" data-action="edit" data-edit-message-id="${escapeHtml(safeId)}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                    <span>Editar</span>
                </div>` : ''}
                ${showDelete ? `
                <div class="message-options-item message-options-item--delete" data-action="delete" data-delete-message-id="${escapeHtml(safeId)}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        <line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
                    </svg>
                    <span>Excluir</span>
                </div>` : ''}
            `;
            
            menu.querySelector('[data-action="reply"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.currentTarget.getAttribute('data-reply-id') || null;
                const text = e.currentTarget.getAttribute('data-reply-text') || '';
                replyToMessage(id, text);
            });
            menu.querySelector('[data-action="forward"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.currentTarget.getAttribute('data-forward-message-id');
                menu.classList.remove('show');
                if (id) enterForwardSelectMode(id);
            });
            menu.querySelector('[data-action="edit"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.currentTarget.getAttribute('data-edit-message-id');
                if (id) void openEditMessageModal(id);
                menu.classList.remove('show');
            });
            menu.querySelector('[data-action="delete"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.currentTarget.getAttribute('data-delete-message-id');
                if (id) openDeleteMessageConfirm(id);
                menu.classList.remove('show');
            });
            menu.querySelector('[data-action="favorite"]')?.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = e.currentTarget.getAttribute('data-favorite-message-id');
                const next = e.currentTarget.getAttribute('data-favorite-next') === '1';
                menu.classList.remove('show');
                if (id) void toggleMessageFavoriteInSupabase(id, next);
            });
            
            // Posicionar o menu próximo ao botao
            const button = event.target.closest('.message-options-btn');
            if (button) {
                const message = button.closest('.message');
                const isReceived = message && message.classList.contains('received');
                
                const messagesContainer = message.closest('#chatMessages');
                const allMessages = messagesContainer ? Array.from(messagesContainer.querySelectorAll('.message')) : [];
                const messageIndex = allMessages.indexOf(message);
                const isFirstTwo = messageIndex >= 0 && messageIndex <= 1;
                const isLastTwo = messageIndex >= allMessages.length - 2;
                
                const messageRect = message.getBoundingClientRect();
                const buttonRect = button.getBoundingClientRect();
                
                const relativeLeft = buttonRect.left - messageRect.left;
                const relativeRight = messageRect.right - buttonRect.right;
                
                // Primeira/segunda mensagem: abre para baixo; últimas duas (com 3+ msgs): para cima
                const openUpward = !isFirstTwo && isLastTwo;
                if (openUpward) {
                    const relativeBottom = messageRect.bottom - buttonRect.top;
                    menu.style.bottom = `${relativeBottom + 5}px`;
                    menu.style.top = 'auto';
                } else {
                    const relativeTop = buttonRect.bottom - messageRect.top + 5;
                    menu.style.top = `${relativeTop}px`;
                    menu.style.bottom = 'auto';
                }
                
                // Mensagem recebida: menu à direita do botao; enviada (fromMe): menu à esquerda do botao
                if (isReceived) {
                    menu.style.right = `${relativeRight}px`;
                    menu.style.left = 'auto';
                } else {
                    // fromMe: abrir menu à esquerda (right = distância da borda direita da mensagem ate a esquerda do botao)
                    const buttonWidth = buttonRect.width || 24;
                    menu.style.right = `${relativeRight + buttonWidth}px`;
                    menu.style.left = 'auto';
                }
                
                console.log('📍 Menu posicionado:', { top: menu.style.top, bottom: menu.style.bottom, left: menu.style.left, right: menu.style.right, isReceived, isFirstTwo, isLastTwo, messageIndex, totalMessages: allMessages.length });
            }
            
            // Mostrar menu
            menu.classList.add('show');
            console.log('✅ Menu mostrado, classes:', menu.className);
            
            // Fechar ao clicar fora
            setTimeout(() => {
                const closeMenu = (e) => {
                    const btnRef = button || event.target.closest('.message-options-btn');
                    if (!menu.contains(e.target) && (!btnRef || !btnRef.contains(e.target))) {
                        menu.classList.remove('show');
                        document.removeEventListener('click', closeMenu);
                    }
                };
                document.addEventListener('click', closeMenu);
            }, 10);
        }

        let forwardMessageState = {
            messageId: null,
            rows: [],
            contacts: [],
            contactById: {},
            selectedIds: new Set(),
            sending: false
        };
        let forwardSearchTimer = null;
        let forwardContactsRequestId = 0;
        let forwardSelectMode = {
            active: false,
            selectedIds: new Set()
        };

        function mapTipoMensagemToWebhookType(tipo) {
            const t = String(tipo || '').toLowerCase().replace(/[^a-z]/g, '');
            if (t === 'imagemessage' || t === 'image') return 'imageMessage';
            if (t === 'videomessage' || t === 'video') return 'videoMessage';
            if (t === 'audiomessage' || t === 'audio' || t === 'pttaudio' || t === 'ptt') return 'audioMessage';
            if (t === 'documentmessage' || t === 'document' || t === 'documentwithcaptionmessage') return 'documentMessage';
            if (t === 'stickermessage' || t === 'sticker') return 'stickerMessage';
            return null;
        }

        function inferWebhookTypeFromRow(row) {
            let t = mapTipoMensagemToWebhookType(row && row.tipoMensagem);
            if (t) return t;
            const url = row && row.arquivoUrl != null ? String(row.arquivoUrl).trim() : '';
            if (!url) return null;
            const path = url.split('?')[0].toLowerCase();
            if (/\.(jpe?g|png|gif|webp|bmp)$/.test(path)) return 'imageMessage';
            if (/\.(mp4|webm|mov|mkv|3gp)$/.test(path)) return 'videoMessage';
            if (/\.(mp3|ogg|opus|wav|m4a|aac)$/.test(path)) return 'audioMessage';
            if (/\.(webp)$/.test(path) && /sticker/i.test(String(row.tipoMensagem || ''))) return 'stickerMessage';
            return 'documentMessage';
        }

        function isTemplateApiOficialTipo(tipo) {
            const t = String(tipo || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            return t === 'template' || t === 'templatemessage' || t === 'hsm' || t === 'hsmmessage';
        }

        function isForwardableMessageRow(row) {
            if (!row) return false;
            if (row.apagada === true || row.apagada === 'true' || row.apagada === 1) return false;
            if (isTemplateApiOficialTipo(row.tipoMensagem)) return false;
            return true;
        }

        function isMessageDomForwardable(messageEl) {
            if (!messageEl) return false;
            if (messageEl.classList.contains('message-apagada') || messageEl.getAttribute('data-message-apagada') === '1') return false;
            if (isTemplateApiOficialTipo(messageEl.getAttribute('data-message-tipo') || '')) return false;
            const id = messageEl.getAttribute('data-message-id');
            return !!(id && String(id).trim());
        }

        function updateForwardSelectBar() {
            const bar = document.getElementById('forwardSelectBar');
            const label = document.getElementById('forwardSelectCountLabel');
            const actionBtn = document.getElementById('forwardSelectActionBtn');
            const n = forwardSelectMode.selectedIds.size;
            if (label) {
                label.textContent = n === 0
                    ? 'Nenhuma selecionada'
                    : (n === 1 ? '1 selecionada' : n + ' selecionadas');
            }
            if (actionBtn) actionBtn.disabled = n === 0;
            if (bar) bar.classList.toggle('open', !!forwardSelectMode.active);
            const messagesEl = document.getElementById('chatMessages');
            if (messagesEl) messagesEl.classList.toggle('forward-select-mode', !!forwardSelectMode.active);
        }

        function applyForwardSelectedClass(messageId, selected) {
            const id = String(messageId || '');
            if (!id) return;
            document.querySelectorAll('.message[data-message-id="' + CSS.escape(id) + '"]').forEach(function (el) {
                el.classList.toggle('forward-selected', !!selected);
            });
        }

        function clearForwardSelectedClasses() {
            document.querySelectorAll('.message.forward-selected').forEach(function (el) {
                el.classList.remove('forward-selected');
            });
        }

        function toggleForwardMessageSelection(messageId) {
            if (!forwardSelectMode.active || !messageId) return;
            const id = String(messageId);
            if (forwardSelectMode.selectedIds.has(id)) {
                forwardSelectMode.selectedIds.delete(id);
                applyForwardSelectedClass(id, false);
            } else {
                forwardSelectMode.selectedIds.add(id);
                applyForwardSelectedClass(id, true);
            }
            updateForwardSelectBar();
            if (forwardSelectMode.selectedIds.size === 0) exitForwardSelectMode();
        }

        function enterForwardSelectMode(messageId) {
            const id = String(messageId || '').trim();
            if (!id) {
                showToast('Mensagem inválida.', 'error');
                return;
            }
            const el = document.querySelector('.message[data-message-id="' + CSS.escape(id) + '"]');
            if (el && !isMessageDomForwardable(el)) {
                showToast('Templates da API Oficial nao podem ser encaminhados.', 'info');
                return;
            }
            if (!forwardSelectMode.active) {
                forwardSelectMode = { active: true, selectedIds: new Set() };
                clearForwardSelectedClasses();
                ensureForwardSelectDelegation();
            }
            if (!forwardSelectMode.selectedIds.has(id)) {
                forwardSelectMode.selectedIds.add(id);
                applyForwardSelectedClass(id, true);
            }
            updateForwardSelectBar();
        }
        window.enterForwardSelectMode = enterForwardSelectMode;

        function exitForwardSelectMode() {
            forwardSelectMode = { active: false, selectedIds: new Set() };
            clearForwardSelectedClasses();
            updateForwardSelectBar();
        }
        window.exitForwardSelectMode = exitForwardSelectMode;

        function ensureForwardSelectDelegation() {
            const area = document.getElementById('chatArea');
            if (!area || area.dataset.forwardSelectBound === '1') return;
            area.dataset.forwardSelectBound = '1';
            area.addEventListener('click', function (ev) {
                if (!forwardSelectMode.active) return;
                const msg = ev.target && ev.target.closest ? ev.target.closest('.message') : null;
                if (!msg || !area.contains(msg)) return;
                if (ev.target.closest('#forwardSelectBar, #forwardMessageModal, .message-options-menu')) return;
                ev.preventDefault();
                ev.stopPropagation();
                const id = msg.getAttribute('data-message-id');
                if (!id) return;
                if (!isMessageDomForwardable(msg)) {
                    if (isTemplateApiOficialTipo(msg.getAttribute('data-message-tipo') || '')) {
                        showToast('Templates da API Oficial nao podem ser encaminhados.', 'info');
                    }
                    return;
                }
                toggleForwardMessageSelection(id);
            }, true);
        }

        function getForwardContactDisplayName(contato) {
            const nome = contato && contato.nome != null ? String(contato.nome).trim() : '';
            if (nome) return nome;
            const tel = getForwardContactPhone(contato);
            if (tel) return typeof cleanPhoneNumber === 'function' ? cleanPhoneNumber(tel) : tel;
            return 'Contato #' + (contato && contato.id != null ? contato.id : '');
        }

        function getForwardContactPhone(contato) {
            const telRaw = contato && contato.telefone != null ? String(contato.telefone) : '';
            return telRaw.replace(/@s\.whatsapp\.net/gi, '').trim();
        }

        function getForwardContactFoto(contato) {
            return contato && contato.fotoPerfil != null ? String(contato.fotoPerfil).trim() : '';
        }

        function toggleForwardContactSelection(contatoId) {
            if (forwardMessageState.sending || !contatoId) return;
            const id = String(contatoId);
            if (forwardMessageState.selectedIds.has(id)) {
                forwardMessageState.selectedIds.delete(id);
            } else {
                forwardMessageState.selectedIds.add(id);
                const cached = forwardMessageState.contactById[id]
                    || (forwardMessageState.contacts || []).find(c => String(c.id) === id);
                if (cached) forwardMessageState.contactById[id] = cached;
            }
            const item = document.querySelector('.forward-message-item[data-forward-contato-id="' + CSS.escape(id) + '"]');
            if (item) {
                const checked = forwardMessageState.selectedIds.has(id);
                item.classList.toggle('selected', checked);
                item.setAttribute('aria-selected', checked ? 'true' : 'false');
                const cb = item.querySelector('input[type="checkbox"]');
                if (cb) cb.checked = checked;
            }
            updateForwardConfirmButtonState();
        }

        function closeForwardMessageModal(force) {
            const modal = document.getElementById('forwardMessageModal');
            if (!modal) return;
            if (!force && forwardMessageState.sending) return;
            modal.classList.remove('active');
            forwardMessageState = {
                messageId: null,
                rows: [],
                contacts: [],
                contactById: {},
                selectedIds: new Set(),
                sending: false
            };
            setForwardMessageModalSending(false);
        }
        window.closeForwardMessageModal = closeForwardMessageModal;

        function setForwardMessageModalSending(sending) {
            forwardMessageState.sending = !!sending;
            const btn = document.getElementById('forwardMessageConfirmBtn');
            const cancelBtn = document.getElementById('forwardMessageCancelBtn');
            const search = document.getElementById('forwardMessageSearch');
            const modal = document.getElementById('forwardMessageModal');
            if (btn) {
                btn.disabled = !!sending || forwardMessageState.selectedIds.size === 0;
                if (sending) {
                    if (!btn.dataset.forwardSaveHtml) btn.dataset.forwardSaveHtml = btn.innerHTML;
                    btn.innerHTML = '<span class="delete-btn-spinner" aria-hidden="true"></span><span>Encaminhando…</span>';
                } else {
                    const prev = btn.dataset.forwardSaveHtml;
                    btn.innerHTML = prev || 'Encaminhar';
                }
            }
            if (cancelBtn) cancelBtn.disabled = !!sending;
            if (search) search.disabled = !!sending;
            if (modal) {
                const closeBtn = modal.querySelector('.modal-header .modal-close');
                if (closeBtn) closeBtn.disabled = !!sending;
            }
        }

        function updateForwardConfirmButtonState() {
            const btn = document.getElementById('forwardMessageConfirmBtn');
            const hint = document.getElementById('forwardMessageHint');
            const n = forwardMessageState.selectedIds.size;
            if (btn && !forwardMessageState.sending) btn.disabled = n === 0;
            if (hint) hint.textContent = n === 0
                ? 'Selecione um ou mais contatos.'
                : (n === 1 ? '1 contato selecionado.' : n + ' contatos selecionados.');
        }

        function renderForwardContactsList() {
            const listEl = document.getElementById('forwardMessageList');
            if (!listEl) return;
            const rows = forwardMessageState.contacts || [];
            if (!rows.length) {
                listEl.innerHTML = '<div class="forward-message-empty">Nenhum contato encontrado.</div>';
                return;
            }
            const checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            listEl.innerHTML = rows.map(contato => {
                const id = String(contato.id);
                const checked = forwardMessageState.selectedIds.has(id);
                const nomeRaw = getForwardContactDisplayName(contato);
                const nome = escapeHtml(nomeRaw);
                const telRaw = getForwardContactPhone(contato);
                const tel = escapeHtml(telRaw || '—');
                const foto = getForwardContactFoto(contato);
                const initials = escapeHtml(typeof getInitials === 'function' ? getInitials(nomeRaw) : '?');
                const avatarInner = foto
                    ? initials + '<img src="' + escapeHtml(foto) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">'
                    : initials;
                return '<div class="forward-message-item' + (checked ? ' selected' : '') + '" role="option" tabindex="0" aria-selected="' + (checked ? 'true' : 'false') + '" data-forward-contato-id="' + escapeHtml(id) + '">' +
                    '<input type="checkbox" tabindex="-1" ' + (checked ? 'checked' : '') + (forwardMessageState.sending ? ' disabled' : '') + ' aria-hidden="true">' +
                    '<div class="forward-message-avatar" aria-hidden="true">' + avatarInner + '</div>' +
                    '<span class="forward-message-item-info">' +
                        '<span class="forward-message-item-name">' + nome + '</span>' +
                        '<span class="forward-message-item-phone">' + tel + '</span>' +
                    '</span>' +
                    '<span class="forward-message-check" aria-hidden="true">' + checkSvg + '</span>' +
                    '</div>';
            }).join('');
            listEl.querySelectorAll('.forward-message-item').forEach(item => {
                item.addEventListener('click', function () {
                    if (forwardMessageState.sending) return;
                    toggleForwardContactSelection(item.getAttribute('data-forward-contato-id'));
                });
                item.addEventListener('keydown', function (ev) {
                    if (forwardMessageState.sending) return;
                    if (ev.key === 'Enter' || ev.key === ' ') {
                        ev.preventDefault();
                        toggleForwardContactSelection(item.getAttribute('data-forward-contato-id'));
                    }
                });
            });
        }

        async function loadForwardContactsList(filterText) {
            const listEl = document.getElementById('forwardMessageList');
            const termo = String(filterText || '').trim();
            if (listEl) {
                listEl.innerHTML = '<div class="forward-message-empty">' +
                    (termo ? 'Buscando contatos…' : 'Carregando contatos…') +
                    '</div>';
            }
            let contaId = currentUserId;
            if (!contaId) {
                try { contaId = await getUserIdFromAuth(); if (contaId) currentUserId = contaId; } catch (_) {}
            }
            if (!contaId) {
                if (listEl) listEl.innerHTML = '<div class="forward-message-empty">Sessão indisponível.</div>';
                return;
            }
            const requestId = ++forwardContactsRequestId;
            try {
                let qry = supabase
                    .from('SAAS_Contatos')
                    .select('id, nome, telefone, fotoPerfil, validado')
                    .eq('contaId', contaId)
                    .eq('tipo', 'contato')
                    .not('telefone', 'is', null)
                    .neq('telefone', '');

                if (termo) {
                    const term = termo.toLowerCase();
                    const termDigits = termo.replace(/\D/g, '');
                    const orParts = [];
                    const seen = new Set();
                    const add = (p) => {
                        if (!seen.has(p)) {
                            seen.add(p);
                            orParts.push(p);
                        }
                    };
                    if (term.length > 0) {
                        const e = escapeForPostgrestIlike(term);
                        add('nome.ilike.%' + e + '%');
                        add('telefone.ilike.%' + e + '%');
                    }
                    if (termDigits.length > 0) {
                        const ed = escapeForPostgrestIlike(termDigits);
                        add('telefone.ilike.%' + ed + '%');
                    }
                    if (orParts.length > 0) qry = qry.or(orParts.join(','));
                }

                const { data, error } = await qry
                    .order('nome', { ascending: true, nullsFirst: false })
                    .limit(250);
                if (requestId !== forwardContactsRequestId) return;
                if (error) throw error;
                const rows = Array.isArray(data) ? data : [];
                forwardMessageState.contacts = rows;
                rows.forEach(function (c) {
                    if (c && c.id != null) forwardMessageState.contactById[String(c.id)] = c;
                });
                renderForwardContactsList();
            } catch (e) {
                if (requestId !== forwardContactsRequestId) return;
                console.warn('loadForwardContactsList:', e);
                if (listEl) listEl.innerHTML = '<div class="forward-message-empty">Erro ao carregar contatos.</div>';
            }
        }

        async function openForwardMessageModalFromSelection() {
            const modal = document.getElementById('forwardMessageModal');
            const search = document.getElementById('forwardMessageSearch');
            if (!modal) return;
            const ids = [...forwardSelectMode.selectedIds]
                .map(function (v) { return parseInt(String(v), 10); })
                .filter(function (n) { return !Number.isNaN(n); });
            if (!ids.length) {
                showToast('Selecione ao menos uma mensagem.', 'info');
                return;
            }
            document.querySelectorAll('.message-options-menu.show').forEach(function (m) { m.classList.remove('show'); });
            forwardMessageState = {
                messageId: ids.length === 1 ? String(ids[0]) : null,
                rows: [],
                contacts: [],
                contactById: {},
                selectedIds: new Set(),
                sending: false
            };
            if (search) search.value = '';
            setForwardMessageModalSending(false);
            updateForwardConfirmButtonState();
            modal.classList.add('active');

            try {
                const { data: rows, error } = await supabase
                    .from('SAAS_Mensagens')
                    .select('id, mensagem, tipoMensagem, arquivoUrl, apagada, contaId, conexaoId, conversaId, created_at')
                    .in('id', ids);
                if (error) throw error;
                const list = (Array.isArray(rows) ? rows : [])
                    .filter(isForwardableMessageRow)
                    .sort(function (a, b) {
                        const ta = Date.parse(a.created_at || '') || 0;
                        const tb = Date.parse(b.created_at || '') || 0;
                        if (ta !== tb) return ta - tb;
                        return Number(a.id) - Number(b.id);
                    });
                if (!list.length) {
                    closeForwardMessageModal(true);
                    showToast('Nenhuma das mensagens selecionadas pode ser encaminhada.', 'info');
                    return;
                }
                forwardMessageState.rows = list;
                const titleEl = modal.querySelector('.modal-title');
                if (titleEl) {
                    titleEl.textContent = list.length === 1 ? 'Encaminhar mensagem' : 'Encaminhar ' + list.length + ' mensagens';
                }
            } catch (e) {
                console.warn('openForwardMessageModalFromSelection:', e);
                closeForwardMessageModal(true);
                showToast('Erro ao carregar mensagens.', 'error');
                return;
            }

            await loadForwardContactsList('');
            if (search) setTimeout(function () { search.focus(); }, 40);
        }
        window.openForwardMessageModalFromSelection = openForwardMessageModalFromSelection;
        window.openForwardMessageModal = openForwardMessageModalFromSelection;

        async function fetchBlobFromArquivoUrl(arquivoUrl, preferredName) {
            const url = String(arquivoUrl || '').trim();
            if (!url) throw new Error('URL da mídia ausente');
            const res = await fetch(url);
            if (!res.ok) throw new Error('Falha ao baixar mídia (' + res.status + ')');
            const blob = await res.blob();
            const fromHeader = fileNameFromContentDisposition(res.headers.get('Content-Disposition'));
            const fromUrl = fileNameFromUrlPath(url);
            const ext = extensionFromFileName(fromUrl) || extensionFromMime(blob.type) || 'bin';
            const name = pickBestMediaFileName({
                preferredName: preferredName,
                fromHeader: fromHeader,
                fromUrl: fromUrl,
                fallbackBase: 'documento',
                ext: ext
            });
            const type = blob.type || 'application/octet-stream';
            return new File([blob], name, { type: type });
        }

        function fileNameFromUrlPath(url) {
            try {
                const pathPart = String(url || '').split('?')[0];
                const seg = pathPart.split('/').filter(Boolean);
                if (!seg.length) return '';
                return decodeURIComponent(seg[seg.length - 1]) || '';
            } catch (_) {
                return '';
            }
        }

        function fileNameFromContentDisposition(header) {
            const h = String(header || '');
            if (!h) return '';
            const star = /filename\*\s*=\s*(?:UTF-8''|utf-8'')([^;]+)/i.exec(h);
            if (star && star[1]) {
                try { return decodeURIComponent(star[1].trim().replace(/^"+|"+$/g, '')); } catch (_) {}
            }
            const plain = /filename\s*=\s*("?)([^";]+)\1/i.exec(h);
            return plain && plain[2] ? plain[2].trim() : '';
        }

        function extensionFromFileName(name) {
            const m = /\.([a-z0-9]{1,8})$/i.exec(String(name || '').trim());
            return m ? m[1].toLowerCase() : '';
        }

        function extensionFromMime(mime) {
            const m = String(mime || '').toLowerCase();
            if (m === 'application/pdf') return 'pdf';
            if (m.includes('wordprocessingml') || m === 'application/msword') return 'docx';
            if (m.includes('spreadsheetml') || m.includes('excel')) return 'xlsx';
            if (m.includes('presentationml') || m.includes('powerpoint')) return 'pptx';
            if (m.startsWith('image/')) return (m.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
            if (m.startsWith('video/')) return m.split('/')[1] || 'mp4';
            if (m.startsWith('audio/')) return m.split('/')[1] || 'ogg';
            return '';
        }

        function stripUuidPrefixFromFileName(name) {
            let n = String(name || '').trim();
            if (!n) return '';
            // uuid-Nome.ext | uuid_Nome.ext | uuidNome.ext
            n = n.replace(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:[_-]+)?/i, '');
            // uuid hex 32 chars sem hífens
            n = n.replace(/^[0-9a-f]{32}(?:[_-]+)?/i, '');
            return n.trim();
        }

        function looksLikeUuidFileName(name) {
            const base = String(name || '').trim().split('/').pop() || '';
            const noExt = base.replace(/\.[^.]+$/, '');
            if (!noExt) return true;
            if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(noExt)) return true;
            if (/^[0-9a-f]{32}$/i.test(noExt)) return true;
            return false;
        }

        function sanitizeForwardFileName(name, extFallback) {
            let n = stripUuidPrefixFromFileName(String(name || '').trim());
            n = n.replace(/[\\/\x00-\x1f<>:"|?*]+/g, '_');
            if (!n || looksLikeUuidFileName(n)) n = 'documento';
            if (extFallback && !/\.[a-z0-9]{1,8}$/i.test(n)) n += '.' + extFallback;
            return n.slice(0, 180);
        }

        function pickBestMediaFileName({ preferredName, fromHeader, fromUrl, fallbackBase, ext }) {
            const candidates = [preferredName, fromHeader, fromUrl].map(function (v) {
                return stripUuidPrefixFromFileName(String(v || '').trim());
            }).filter(Boolean);
            for (let i = 0; i < candidates.length; i++) {
                if (!looksLikeUuidFileName(candidates[i])) {
                    return sanitizeForwardFileName(candidates[i], ext);
                }
            }
            return sanitizeForwardFileName((fallbackBase || 'documento') + (ext ? '.' + ext : ''), ext);
        }

        function getForwardSourceDocumentFileName(sourceRow) {
            const id = sourceRow && sourceRow.id != null ? String(sourceRow.id) : '';
            if (id) {
                const el = document.querySelector('.message[data-message-id="' + CSS.escape(id) + '"] .document-name');
                if (el) {
                    const fromDom = stripUuidPrefixFromFileName(String(el.getAttribute('title') || el.textContent || '').trim());
                    if (fromDom && !looksLikeUuidFileName(fromDom)) return fromDom;
                }
            }
            const texto = sourceRow && sourceRow.mensagem != null ? String(sourceRow.mensagem).trim() : '';
            if (texto && texto.length <= 180 && /\.[a-z0-9]{1,8}$/i.test(texto) && texto.indexOf('\n') < 0) {
                const cleaned = stripUuidPrefixFromFileName(texto);
                if (cleaned && !looksLikeUuidFileName(cleaned)) return cleaned;
            }
            const fromUrl = stripUuidPrefixFromFileName(fileNameFromUrlPath(sourceRow && sourceRow.arquivoUrl));
            if (fromUrl && !looksLikeUuidFileName(fromUrl)) return fromUrl;
            return fromUrl || '';
        }

        async function forwardMessageToConversation(conv, sourceRow) {
            const idConexao = conv.idConexao;
            const telefone = conv.telefone || '';
            const conversaIdNum = parseInt(String(conv.id), 10);
            if (!idConexao || Number.isNaN(conversaIdNum)) throw new Error('Conversa destino inválida');
            const contaId = currentUserId || sourceRow.contaId;
            if (!contaId) throw new Error('Conta nao identificada');

            const texto = sourceRow.mensagem != null ? String(sourceRow.mensagem) : '';
            const arquivoUrl = sourceRow.arquivoUrl != null ? String(sourceRow.arquivoUrl).trim() : '';
            const webhookType = inferWebhookTypeFromRow(sourceRow);
            const now = new Date().toISOString();
            const tipoDb = String(sourceRow.tipoMensagem || 'conversation');
            const sendAsMedia = !!(webhookType && arquivoUrl);

            if (!sendAsMedia) {
                const mensagemTexto = texto.trim() || arquivoUrl;
                if (!mensagemTexto) throw new Error('Mensagem sem conteúdo');
                const { data: newMsg, error: insErr } = await supabase
                    .from('SAAS_Mensagens')
                    .insert({
                        contaId: contaId,
                        conexaoId: idConexao,
                        conversaId: conversaIdNum,
                        mensagem: mensagemTexto,
                        fromMe: true,
                        enviada: false,
                        tipoMensagem: 'conversation',
                        arquivoUrl: null,
                        apagada: false,
                        messageEvolutionId: null,
                        mensagemRespondida: null,
                        created_at: now
                    })
                    .select('id')
                    .single();
                if (insErr || !newMsg) throw insErr || new Error('Falha ao criar mensagem de texto');
                const resp = await postAgenteWhatsappTexto({
                    idConexao: idConexao,
                    idMensagem: newMsg.id,
                    telefone: telefone,
                    mensagem: mensagemTexto
                });
                if (!resp.ok) throw new Error('Webhook texto HTTP ' + resp.status);
            } else {
                const preferredName = (webhookType === 'documentMessage')
                    ? getForwardSourceDocumentFileName(sourceRow)
                    : (fileNameFromUrlPath(arquivoUrl) || '');
                const file = await fetchBlobFromArquivoUrl(arquivoUrl, preferredName);
                const uploadFileName = (webhookType === 'documentMessage')
                    ? (file.name || preferredName || 'documento')
                    : file.name;
                const caption = texto.trim();

                if (webhookType === 'audioMessage' && caption) {
                    const { data: textMsg, error: textErr } = await supabase
                        .from('SAAS_Mensagens')
                        .insert({
                            contaId: contaId,
                            conexaoId: idConexao,
                            conversaId: conversaIdNum,
                            mensagem: caption,
                            fromMe: true,
                            enviada: false,
                            tipoMensagem: 'conversation',
                            arquivoUrl: null,
                            apagada: false,
                            messageEvolutionId: null,
                            mensagemRespondida: null,
                            created_at: now
                        })
                        .select('id')
                        .single();
                    if (textErr || !textMsg) throw textErr || new Error('Falha ao criar caption do áudio');

                    const { data: audioMsg, error: audioErr } = await supabase
                        .from('SAAS_Mensagens')
                        .insert({
                            contaId: contaId,
                            conexaoId: idConexao,
                            conversaId: conversaIdNum,
                            mensagem: '',
                            fromMe: true,
                            enviada: false,
                            tipoMensagem: 'audiomessage',
                            arquivoUrl: arquivoUrl,
                            apagada: false,
                            messageEvolutionId: null,
                            mensagemRespondida: null,
                            created_at: now
                        })
                        .select('id')
                        .single();
                    if (audioErr || !audioMsg) throw audioErr || new Error('Falha ao criar áudio');

                    const form = buildAgenteWhatsappMidiaForm({
                        idConexao: idConexao,
                        idMensagem: audioMsg.id,
                        idMensagem2: textMsg.id,
                        telefone: telefone,
                        type: 'audioMessage',
                        file: file,
                        fileName: uploadFileName,
                        caption: caption
                    });
                    const resp = await postAgenteWhatsappMidia(form);
                    if (!resp.ok) throw new Error('Webhook mídia HTTP ' + resp.status);
                } else {
                    const { data: newMsg, error: insErr } = await supabase
                        .from('SAAS_Mensagens')
                        .insert({
                            contaId: contaId,
                            conexaoId: idConexao,
                            conversaId: conversaIdNum,
                            mensagem: caption,
                            fromMe: true,
                            enviada: false,
                            tipoMensagem: tipoDb,
                            arquivoUrl: arquivoUrl,
                            apagada: false,
                            messageEvolutionId: null,
                            mensagemRespondida: null,
                            created_at: now
                        })
                        .select('id')
                        .single();
                    if (insErr || !newMsg) throw insErr || new Error('Falha ao criar mensagem de mídia');

                    const form = buildAgenteWhatsappMidiaForm({
                        idConexao: idConexao,
                        idMensagem: newMsg.id,
                        telefone: telefone,
                        type: webhookType,
                        file: file,
                        fileName: uploadFileName,
                        caption: (webhookType === 'audioMessage' || webhookType === 'stickerMessage') ? '' : caption
                    });
                    const resp = await postAgenteWhatsappMidia(form);
                    if (!resp.ok) throw new Error('Webhook mídia HTTP ' + resp.status);
                }
            }

            await supabase
                .from('SAAS_Conversas_Agentes')
                .update({ ultimaMensagem: now })
                .eq('id', conversaIdNum);
        }

        async function resolveForwardDestinationConversation(contato, idConexao, contaId) {
            const contatoId = contato && contato.id != null ? Number(contato.id) : NaN;
            if (!contatoId || Number.isNaN(contatoId)) throw new Error('Contato inválido');
            const telefoneJid = typeof normalizeTelefoneToWhatsappJid === 'function'
                ? normalizeTelefoneToWhatsappJid(contato.telefone)
                : '';
            if (!telefoneJid) throw new Error('Telefone do contato inválido');
            const connId = Number(idConexao);
            if (!connId || Number.isNaN(connId)) throw new Error('Conexão de origem inválida');

            let conversaId = await findExistingConversaId(contaId, connId, telefoneJid, contatoId);
            if (conversaId) {
                return { id: conversaId, telefone: telefoneJid, idConexao: connId };
            }

            const insertPayload = {
                telefone: telefoneJid,
                idConexao: connId,
                contaId: contaId,
                contatoId: contatoId,
                statusAtendimento: 'aberto',
                pausado: true,
                lida: true
            };
            const { data: ins, error: insErr } = await supabase
                .from('SAAS_Conversas_Agentes')
                .insert(insertPayload)
                .select('id')
                .single();

            if (insErr) {
                if (insErr.code === '23505') {
                    const dupId = await findExistingConversaId(contaId, connId, telefoneJid, contatoId);
                    if (dupId) return { id: dupId, telefone: telefoneJid, idConexao: connId };
                    throw new Error(typeof MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO === 'string'
                        ? MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO
                        : 'Já existe conversa atribuída a outro membro.');
                }
                throw insErr;
            }
            if (!ins || !ins.id) throw new Error('Falha ao criar conversa');
            return { id: ins.id, telefone: telefoneJid, idConexao: connId };
        }

        async function executeForwardMessage() {
            if (forwardMessageState.sending) return;
            const sourceRows = Array.isArray(forwardMessageState.rows) ? forwardMessageState.rows : [];
            const validRows = sourceRows.filter(isForwardableMessageRow);
            if (!validRows.length) {
                showToast('Nenhuma mensagem valida para encaminhar.', 'info');
                return;
            }
            const selected = [...forwardMessageState.selectedIds];
            if (!selected.length) {
                showToast('Selecione ao menos um contato.', 'info');
                return;
            }
            const destinations = selected
                .map(id => forwardMessageState.contactById[String(id)])
                .filter(Boolean);
            if (!destinations.length) {
                showToast('Contatos selecionados nao encontrados.', 'error');
                return;
            }

            const firstRow = validRows[0];
            const idConexao = firstRow.conexaoId != null
                ? Number(firstRow.conexaoId)
                : (currentConversationConexaoId != null ? Number(currentConversationConexaoId) : NaN);
            if (!idConexao || Number.isNaN(idConexao)) {
                showToast('Conexão da conversa de origem nao identificada.', 'error');
                return;
            }

            const contaId = currentUserId || firstRow.contaId;
            if (!contaId) {
                showToast('Conta nao identificada.', 'error');
                return;
            }

            setForwardMessageModalSending(true);
            let ok = 0;
            let fail = 0;
            for (const contato of destinations) {
                try {
                    const conv = await resolveForwardDestinationConversation(contato, idConexao, contaId);
                    for (const sourceRow of validRows) {
                        await forwardMessageToConversation(conv, sourceRow);
                    }
                    ok += 1;
                } catch (e) {
                    fail += 1;
                    console.warn('Encaminhar para contato ' + contato.id + ':', e);
                }
            }
            setForwardMessageModalSending(false);
            closeForwardMessageModal(true);
            exitForwardSelectMode();

            if (ok > 0 && fail === 0) {
                showToast(ok === 1 ? 'Mensagem encaminhada.' : ok + ' encaminhamentos feitos.', 'success');
            } else if (ok > 0 && fail > 0) {
                showToast(ok + ' ok, ' + fail + ' falharam.', 'info');
            } else {
                showToast('Falha ao encaminhar a mensagem.', 'error');
            }

            try { void loadConversations(currentConversationsStatusFilter, false); } catch (_) {}
        }
        window.executeForwardMessage = executeForwardMessage;

        function bindForwardMessageModalControls() {
            const search = document.getElementById('forwardMessageSearch');
            if (search && !search.dataset.forwardBound) {
                search.dataset.forwardBound = '1';
                search.addEventListener('input', function () {
                    clearTimeout(forwardSearchTimer);
                    forwardSearchTimer = setTimeout(function () {
                        void loadForwardContactsList(search.value);
                    }, 180);
                });
            }
            const confirmBtn = document.getElementById('forwardMessageConfirmBtn');
            if (confirmBtn && !confirmBtn.dataset.forwardBound) {
                confirmBtn.dataset.forwardBound = '1';
                confirmBtn.addEventListener('click', function () {
                    void executeForwardMessage();
                });
            }
        }

        /**
         * Busca uma mensagem pelo messageEvolutionId
         * @param {string} messageEvolutionId - messageEvolutionId da mensagem
         * @returns {Promise<Object|null>} Dados da mensagem ou null se nao encontrada
         */
        async function getMessageByEvolutionId(messageEvolutionId) {
            if (!messageEvolutionId) return null;
            
            try {
                const { data, error } = await supabase
                    .from('SAAS_Mensagens')
                    .select('id, mensagem, fromMe, tipoMensagem, arquivoUrl')
                    .eq('messageEvolutionId', messageEvolutionId)
                    .single();
                
                if (error || !data) {
                    console.warn('⚠️ Mensagem respondida nao encontrada:', messageEvolutionId);
                    return null;
                }
                
                return data;
            } catch (error) {
                console.error('❌ Erro ao buscar mensagem respondida:', error);
                return null;
            }
        }

        // AudioContext para notificação (precisa ser "desbloqueado" com um clique do usuário)
        let notificationAudioContext = null;

        /**
         * Desbloqueia o áudio para notificações (obrigatório: navegadores só permitem som após um gesto do usuário).
         * Chamado no primeiro clique/toque na pagina.
         */
        function unlockNotificationAudio() {
            if (notificationAudioContext) return;
            try {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (!Ctx) return;
                notificationAudioContext = new Ctx();
                if (notificationAudioContext.state === 'suspended') {
                    notificationAudioContext.resume();
                }
                console.log('🔔 Áudio de notificação liberado (clique na pagina)');
            } catch (e) {
                console.warn('⚠️ Nao foi possível liberar áudio:', e);
            }
        }

        /**
         * Toca um som de notificação de nova mensagem (Web Audio API).
         * Só funciona após o usuário ter clicado em qualquer lugar da pagina pelo menos uma vez.
         */
        let lastNotificationSoundAt = 0;
        function playNotificationSound() {
            try {
                if (window._chatNotificationsMuted === true) {
                    return;
                }
                // Uma mesma mensagem chega por mais de um canal do Realtime (broadcast e
                // postgres_changes): sons em menos de 1,5 s viram um só.
                const agoraSom = performance.now();
                if (lastNotificationSoundAt && agoraSom - lastNotificationSoundAt < 1500) return;
                lastNotificationSoundAt = agoraSom;
                const ctx = notificationAudioContext;
                if (!ctx) {
                    console.warn('🔇 Som de notificação: clique em qualquer lugar da pagina do chat para liberar o áudio.');
                    return;
                }
                if (ctx.state === 'suspended') {
                    ctx.resume();
                }
                const oscillator = ctx.createOscillator();
                const gainNode = ctx.createGain();
                oscillator.connect(gainNode);
                gainNode.connect(ctx.destination);
                oscillator.frequency.setValueAtTime(880, ctx.currentTime);
                oscillator.frequency.setValueAtTime(1100, ctx.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                oscillator.start(ctx.currentTime);
                oscillator.stop(ctx.currentTime + 0.3);
            } catch (e) {
                console.warn('⚠️ Nao foi possível tocar som de notificação:', e);
            }
        }

        const NOTIFICATION_SOUND_STORAGE_KEY = 'chat_notification_sound_muted';

        function applyNotificationSoundButtonState() {
            const btn = document.getElementById('conversationsSoundToggleBtn');
            if (!btn) return;
            const muted = window._chatNotificationsMuted === true;
            btn.classList.toggle('muted', muted);
            btn.setAttribute('aria-pressed', muted ? 'false' : 'true');
            btn.title = muted ? 'Som de notificação desativado (clique para ativar)' : 'Som de notificação ativado (clique para desativar)';
        }

        function initNotificationSoundToggle() {
            let muted = false;
            try {
                const cookieVal = (typeof getCookie === 'function') ? getCookie(NOTIFICATION_SOUND_STORAGE_KEY) : null;
                if (cookieVal === '1' || cookieVal === '0') {
                    muted = cookieVal === '1';
                } else {
                    const stored = localStorage.getItem(NOTIFICATION_SOUND_STORAGE_KEY);
                    muted = stored === '1';
                    if (stored === '1' || stored === '0') {
                        try { if (typeof setCookie === 'function') setCookie(NOTIFICATION_SOUND_STORAGE_KEY, stored, 365); } catch (e2) { /* ignore */ }
                    }
                }
            } catch (e) {
                muted = false;
            }
            window._chatNotificationsMuted = muted;
            applyNotificationSoundButtonState();
        }

        function toggleNotificationSound() {
            window._chatNotificationsMuted = !(window._chatNotificationsMuted === true);
            const value = window._chatNotificationsMuted ? '1' : '0';
            try { localStorage.setItem(NOTIFICATION_SOUND_STORAGE_KEY, value); } catch (e) { /* ignore */ }
            try { if (typeof setCookie === 'function') setCookie(NOTIFICATION_SOUND_STORAGE_KEY, value, 365); } catch (e) { /* ignore */ }
            applyNotificationSoundButtonState();
        }

        window.toggleNotificationSound = toggleNotificationSound;

        /**
         * Abre imagem em tela cheia (overlay).
         * @param {HTMLElement} btn - Botao que disparou (dentro de .message-media-image ou de .message-media-wrapper)
         */
        function openImageFullscreen(btn) {
            if (!btn || !btn.closest) return;
            const container = btn.closest('.message-media-image') || btn.closest('.message-media-wrapper');
            if (!container) return;
            const img = container.querySelector('.message-media-image img') || container.querySelector('img');
            if (!img || !img.src) return;
            let overlay = document.getElementById('mediaFullscreenOverlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'mediaFullscreenOverlay';
                overlay.className = 'media-fullscreen-overlay';
                overlay.style.display = 'none';
                overlay.innerHTML = '<img alt="Imagem em tela cheia"><button type="button" class="media-fullscreen-close" aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>';
                overlay.querySelector('.media-fullscreen-close').addEventListener('click', function() {
                    overlay.style.display = 'none';
                });
                overlay.addEventListener('click', function(e) {
                    if (e.target === overlay) overlay.style.display = 'none';
                });
                document.body.appendChild(overlay);
            }
            overlay.querySelector('img').src = img.src;
            overlay.style.display = 'flex';
        }

        /**
         * Abre vídeo em tela cheia (Fullscreen API; Safari usa webkitEnterFullscreen no video).
         * @param {HTMLElement} btn - Botao que disparou (dentro de .video-player-widget ou de .message-media-wrapper)
         */
        function openVideoFullscreen(btn) {
            if (!btn || !btn.closest) return;
            const widget = btn.closest('.message-media-video') || btn.closest('.video-player-widget') || btn.closest('.message-media-wrapper');
            if (!widget) return;
            const video = widget.querySelector('video');
            // Safari/iOS: fullscreen no elemento <video>
            if (video && typeof video.webkitEnterFullscreen === 'function') {
                video.webkitEnterFullscreen();
                return;
            }
            if (video && typeof video.requestFullscreen === 'function') {
                video.requestFullscreen();
                return;
            }
            // Fallback: fullscreen no container
            const fn = widget.requestFullscreen || widget.webkitRequestFullscreen || widget.mozRequestFullScreen || widget.msRequestFullscreen;
            if (fn) fn.call(widget);
        }

        // Expor no window para onclick no HTML (script é type="module")
        window.openImageFullscreen = openImageFullscreen;
        window.openVideoFullscreen = openVideoFullscreen;

        /** Formata segundos no estilo m:ss para o player de áudio */
        function formatAudioTime(seconds) {
            if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
            const m = Math.floor(seconds / 60);
            const s = Math.floor(seconds % 60);
            return m + ':' + (s < 10 ? '0' : '') + s;
        }

        /** Duração real do <audio> ou fallback gravado (WebM do MediaRecorder costuma vir sem metadata). */
        function getAudioWidgetDuration(audio) {
            if (audio && Number.isFinite(audio.duration) && audio.duration > 0) return audio.duration;
            const known = audio && parseFloat(audio.dataset.knownDuration);
            return (Number.isFinite(known) && known > 0) ? known : NaN;
        }

        /**
         * Inicializa a exibição da duração do áudio (0:00 / X:XX) assim que o metadata carregar, antes de clicar em play.
         * @param {Element} [container] - Container onde buscar os widgets (ex.: messagesEl). Se omitido, usa document.
         */
        function initAudioWidgetDurations(container) {
            const root = container || document;
            root.querySelectorAll('.audio-player-widget audio').forEach(function(audio) {
                if (audio.dataset.durationInit) return;
                audio.dataset.durationInit = '1';
                function updateDurationDisplay() {
                    const w = audio.closest('.audio-player-widget');
                    const te = w && w.querySelector('.audio-player-time');
                    const d = getAudioWidgetDuration(audio);
                    if (te && Number.isFinite(d)) te.textContent = '0:00 / ' + formatAudioTime(d);
                }
                function probeMissingDuration() {
                    updateDurationDisplay();
                    if (Number.isFinite(audio.duration) && audio.duration > 0) return;
                    if (audio.dataset.durationProbed) return;
                    const widget = audio.closest('.audio-player-widget');
                    if (widget && widget.classList.contains('is-playing')) return;
                    audio.dataset.durationProbed = '1';
                    const onProbed = function() {
                        if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
                        audio.removeEventListener('timeupdate', onProbed);
                        audio.removeEventListener('durationchange', onProbed);
                        const playing = widget && widget.classList.contains('is-playing');
                        if (!playing) {
                            try { audio.currentTime = 0; } catch (e) {}
                        }
                        updateDurationDisplay();
                    };
                    audio.addEventListener('timeupdate', onProbed);
                    audio.addEventListener('durationchange', onProbed);
                    try { audio.currentTime = 1e101; } catch (e) {}
                }
                audio.addEventListener('loadedmetadata', probeMissingDuration);
                audio.addEventListener('loadeddata', probeMissingDuration);
                if (audio.readyState >= 1) {
                    probeMissingDuration();
                } else if (audio.src) {
                    updateDurationDisplay();
                    audio.load();
                } else {
                    updateDurationDisplay();
                }
            });
        }

        /**
         * Configura event delegation para os players de áudio customizados (play/pause, progresso, tempo).
         */
        function setupAudioPlayers() {
            document.addEventListener('click', function(e) {
                const btn = e.target.closest('.audio-player-btn');
                if (!btn) return;
                const widget = btn.closest('.audio-player-widget');
                if (!widget) return;
                const audio = widget.querySelector('audio');
                if (!audio) return;
                e.preventDefault();
                e.stopPropagation();
                if (audio.paused) {
                    document.querySelectorAll('.audio-player-widget').forEach(function(w) {
                        if (w !== widget) {
                            const a = w.querySelector('audio');
                            if (a) { a.pause(); a.currentTime = 0; }
                            w.classList.remove('is-playing');
                        }
                    });
                    audio.play();
                    widget.classList.add('is-playing');
                    if (!widget._audioUiBound) {
                        widget._audioUiBound = true;
                        var updateUi = function() {
                            const fill = widget.querySelector('.audio-player-progress-fill');
                            const range = widget.querySelector('.audio-player-progress');
                            const timeEl = widget.querySelector('.audio-player-time');
                            const d = getAudioWidgetDuration(audio);
                            const t = audio.currentTime;
                            const pct = (d > 0 && Number.isFinite(d)) ? (t / d) * 100 : 0;
                            if (fill) fill.style.width = pct + '%';
                            if (range) range.value = pct;
                            if (timeEl) timeEl.textContent = formatAudioTime(t) + ' / ' + (Number.isFinite(d) ? formatAudioTime(d) : '0:00');
                        };
                        audio.addEventListener('timeupdate', updateUi);
                        audio.addEventListener('loadedmetadata', updateUi);
                        audio.addEventListener('ended', function() {
                            widget.classList.remove('is-playing');
                            var f = widget.querySelector('.audio-player-progress-fill');
                            var r = widget.querySelector('.audio-player-progress');
                            var te = widget.querySelector('.audio-player-time');
                            if (f) f.style.width = '0%';
                            if (r) r.value = 0;
                            var endedDur = getAudioWidgetDuration(audio);
                            if (te) te.textContent = '0:00 / ' + (Number.isFinite(endedDur) ? formatAudioTime(endedDur) : '0:00');
                        });
                    }
                } else {
                    audio.pause();
                    widget.classList.remove('is-playing');
                }
            });
            document.addEventListener('input', function(e) {
                const range = e.target.closest('.audio-player-progress');
                if (!range) return;
                const widget = range.closest('.audio-player-widget');
                if (!widget) return;
                const audio = widget.querySelector('audio');
                const audioDur = getAudioWidgetDuration(audio);
                if (!audio || !Number.isFinite(audioDur)) return;
                const pct = parseFloat(range.value) || 0;
                audio.currentTime = (pct / 100) * audioDur;
                const fill = widget.querySelector('.audio-player-progress-fill');
                if (fill) fill.style.width = pct + '%';
            });
        }

        /**
         * Configura event delegation para os players de vídeo customizados (play/pause, progresso).
         */
        function setupVideoPlayers() {
            document.addEventListener('click', function(e) {
                if (e.target.closest('.video-player-progress')) return;
                const widget = e.target.closest('.video-player-widget');
                if (!widget) return;
                const video = widget.querySelector('video');
                if (!video) return;
                e.preventDefault();
                e.stopPropagation();
                if (video.paused) {
                    document.querySelectorAll('.video-player-widget').forEach(function(w) {
                        if (w !== widget) {
                            const v = w.querySelector('video');
                            if (v) v.pause();
                            w.classList.remove('is-playing');
                        }
                    });
                    video.play();
                    widget.classList.add('is-playing');
                    if (!widget._videoUiBound) {
                        widget._videoUiBound = true;
                        var updateUi = function() {
                            const fill = widget.querySelector('.video-player-progress-fill');
                            const range = widget.querySelector('.video-player-progress');
                            const d = video.duration;
                            const t = video.currentTime;
                            const pct = (d > 0 && Number.isFinite(d)) ? (t / d) * 100 : 0;
                            if (fill) fill.style.width = pct + '%';
                            if (range) range.value = pct;
                        };
                        video.addEventListener('timeupdate', updateUi);
                        video.addEventListener('loadedmetadata', updateUi);
                        video.addEventListener('ended', function() {
                            widget.classList.remove('is-playing');
                            var f = widget.querySelector('.video-player-progress-fill');
                            var r = widget.querySelector('.video-player-progress');
                            if (f) f.style.width = '0%';
                            if (r) r.value = 0;
                        });
                    }
                } else {
                    video.pause();
                    widget.classList.remove('is-playing');
                }
            });
            document.addEventListener('input', function(e) {
                const range = e.target.closest('.video-player-progress');
                if (!range) return;
                const widget = range.closest('.video-player-widget');
                if (!widget) return;
                const video = widget.querySelector('video');
                if (!video || !Number.isFinite(video.duration)) return;
                const pct = parseFloat(range.value) || 0;
                video.currentTime = (pct / 100) * video.duration;
                const fill = widget.querySelector('.video-player-progress-fill');
                if (fill) fill.style.width = pct + '%';
            });
        }

        /**
         * Gera o HTML do preview da mensagem respondida
         * @param {Object} repliedMessage - Dados da mensagem respondida
         * @returns {string} HTML do preview
         */
        function generateReplyPreview(repliedMessage) {
            if (!repliedMessage) return '';
            
            // Se for mensagem enviada por mim, mostrar "Voce", senao mostrar nome ou telefone do contato
            let authorName = 'Voce';
            if (!repliedMessage.fromMe) {
                // Tentar obter do header do chat ou usar variável global
                const chatHeaderName = document.querySelector('.chat-header-name');
                if (chatHeaderName) {
                    authorName = chatHeaderName.textContent.trim();
                } else if (currentContactName) {
                    authorName = currentContactName;
                } else {
                    authorName = 'Contato';
                }
            }
            
            const messageText = repliedMessage.mensagem || '';
            const tipoMensagem = (repliedMessage.tipoMensagem || '').toLowerCase();
            
            // Mapa do tipo da mensagem para o texto do preview (audiomessage → Áudio, etc.)
            const tipoMap = {
                'audiomessage': '🎵 Áudio',
                'imagemessage': '📷 Imagem',
                'videomessage': '🎥 Vídeo',
                'documentmessage': messageText.trim() || '📄 Documento',
                'stickermessage': '🎭 Sticker',
                'image': '📷 Imagem',
                'video': '🎥 Vídeo',
                'audio': '🎵 Áudio',
                'document': '📄 Documento',
                'sticker': '🎭 Sticker'
            };
            
            let displayText = messageText;
            // Se for mídia, mostrar tipo (Áudio, Imagem, etc.); documento usa nome se tiver
            if (tipoMensagem && tipoMensagem !== 'conversation') {
                const label = tipoMap[tipoMensagem];
                if (label !== undefined) {
                    displayText = typeof label === 'string' ? label : (messageText.trim() || '📄 Documento');
                }
            }
            if (!displayText) displayText = 'Mensagem';
            
            // Limitar tamanho do texto
            const previewText = displayText.length > 50 ? displayText.substring(0, 50) + '...' : displayText;
            
            // data-reply-to-message-id permite ao clicar rolar ate a mensagem e dar glow
            const targetId = (repliedMessage.id != null && repliedMessage.id !== '') ? String(repliedMessage.id) : '';
                    return `
                <div class="message-reply-preview" ${targetId ? `data-reply-to-message-id="${escapeHtml(targetId)}"` : ''} role="button" tabindex="0" title="Ir para a mensagem">
                    <div class="message-reply-preview-author">${escapeHtml(authorName)}</div>
                    <div class="message-reply-preview-text">${escapeHtml(previewText)}</div>
                        </div>
                    `;
        }

        /**
         * Gera o HTML do conteudo da mensagem (texto ou mídia conforme tipoMensagem e arquivoUrl)
         * @param {Object} msg - Dados da mensagem (mensagem, tipoMensagem, arquivoUrl)
         * @param {Object} [opts] - Opcoes: { messageId, isSent } para incluir botões dentro da mídia (imagem/vídeo)
         * @returns {string|{html: string, hasMediaActions: boolean}} HTML do conteudo ou objeto com html e hasMediaActions
         */
        /** Tipos com conteúdo estruturado: rótulo quando a linha não tem texto (mensagens antigas). */
        const TIPOS_ESTRUTURADOS_ROTULO = {
            'contactmessage': '👤 Card de contato',
            'contactsarraymessage': '👤 Cards de contato',
            'locationmessage': '📍 Localização',
            'livelocationmessage': '📍 Localização em tempo real',
            'buttonsmessage': '🔘 Mensagem com botões',
            'buttonsresponsemessage': '🔘 Resposta de botão',
            'listmessage': '📋 Lista de opções',
            'listresponsemessage': '📋 Resposta de lista',
            'templatemessage': '📋 Mensagem de template',
            'templatebuttonreplymessage': '🔘 Resposta de botão',
            'interactivemessage': '🔘 Mensagem interativa',
            'interactiveresponsemessage': '🔘 Resposta interativa',
            'productmessage': '🛍️ Produto',
            'albummessage': '🖼️ Álbum',
            'pollcreationmessage': '📊 Enquete',
            'pollcreationmessagev3': '📊 Enquete',
            'eventmessage': '📅 Evento',
            'ordermessage': '🧾 Pedido'
        };

        function generateMessageContent(msg, opts) {
            const messageText = msg.mensagem || '';
            const tipoMensagem = (msg.tipoMensagem || '').toLowerCase();
            const arquivoUrl = (msg.arquivoUrl || '').trim();
            const messageId = opts && (opts.messageId !== undefined && opts.messageId !== null) ? opts.messageId : null;
            const isSent = opts && opts.isSent === true;
            const optsText = (messageText || '').substring(0, 50);

            const mediaTypes = ['audiomessage', 'imagemessage', 'videomessage', 'documentmessage', 'stickermessage'];
            const hasMedia = arquivoUrl && mediaTypes.includes(tipoMensagem);

            if (hasMedia) {
                let mediaHtml = '';
                const safeUrl = escapeHtml(arquivoUrl);
                const optionsBtnHtml = (messageId !== null) ? `<button class="message-options-btn" onclick="showMessageOptions(event, ${typeof messageId === 'string' ? "'" + escapeForInlineJsSingleQuoted(messageId) + "'" : messageId}, '${escapeForInlineJsSingleQuoted(optsText)}')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>` : '';
                const fullscreenImgBtn = '<button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); openImageFullscreen(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>';
                const fullscreenVideoBtn = '<button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); openVideoFullscreen(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>';
                switch (tipoMensagem) {
                    case 'imagemessage': {
                        const innerMedia = `<div class="message-media message-media-image"><img src="${safeUrl}" alt="Imagem" loading="lazy" onerror="this.style.display='none'"></div>`;
                        if (messageId !== null) {
                            mediaHtml = `<div class="message-media-wrapper">${innerMedia}<div class="message-media-actions">${optionsBtnHtml}${fullscreenImgBtn}</div></div>`;
                            return { html: mediaHtml, hasMediaActions: true, caption: messageText || undefined };
                        }
                        mediaHtml = `<div class="message-media message-media-image"><img src="${safeUrl}" alt="Imagem" loading="lazy" onerror="this.style.display='none'">${fullscreenImgBtn}</div>`;
                        break;
                    }
                    case 'stickermessage':
                        mediaHtml = `<div class="message-media message-media-sticker"><img src="${safeUrl}" alt="Sticker" loading="lazy" onerror="this.style.display='none'"></div>`;
                        break;
                    case 'videomessage': {
                        const videoInner = `
<div class="message-media message-media-video video-player-widget">
  <video preload="metadata" src="${safeUrl}"></video>
  <div class="video-player-overlay">
    <button type="button" class="video-player-btn" aria-label="Reproduzir">
      <span class="icon-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="icon-pause"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
    </button>
  </div>
  <div class="video-player-progress-wrap">
    <div class="video-player-progress-fill"></div>
    <input type="range" class="video-player-progress" min="0" max="100" value="0" aria-label="Posição do vídeo"/>
  </div>
</div>`;
                        if (messageId !== null) {
                            mediaHtml = `<div class="message-media-wrapper">${videoInner}<div class="message-media-actions">${optionsBtnHtml}${fullscreenVideoBtn}</div></div>`;
                            return { html: mediaHtml, hasMediaActions: true, caption: messageText || undefined };
                        }
                        mediaHtml = `
<div class="message-media message-media-video video-player-widget">
  <video preload="metadata" src="${safeUrl}"></video>
  <div class="video-player-overlay">
    <button type="button" class="video-player-btn" aria-label="Reproduzir">
      <span class="icon-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="icon-pause"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
    </button>
  </div>
  <div class="video-player-progress-wrap">
    <div class="video-player-progress-fill"></div>
    <input type="range" class="video-player-progress" min="0" max="100" value="0" aria-label="Posição do vídeo"/>
  </div>
  ${fullscreenVideoBtn}
</div>`;
                        break;
                    }
                    case 'audiomessage': {
                        const audioId = 'audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
                        mediaHtml = `
<div class="message-media message-media-audio audio-player-widget" data-audio-id="${audioId}">
  <audio preload="metadata" src="${safeUrl}"></audio>
  <button type="button" class="audio-player-btn" aria-label="Reproduzir">
    <span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
  </button>
  <div class="audio-player-waveform">
    <span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>
  </div>
  <div class="audio-player-main">
    <div class="audio-player-progress-wrap">
      <div class="audio-player-progress-fill"></div>
      <input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/>
    </div>
    <span class="audio-player-time">0:00 / 0:00</span>
  </div>
</div>`;
                        break;
                    }
                    case 'documentmessage': {
                        // Nome do documento: evita exibir UUID do storage; mensagem = legenda
                        const rawFromUrl = arquivoUrl ? fileNameFromUrlPath(arquivoUrl) : '';
                        const extFromUrl = extensionFromFileName(rawFromUrl) || ((arquivoUrl.split('?')[0].split('.').pop() || '').toLowerCase());
                        const docName = pickBestMediaFileName({
                            preferredName: '',
                            fromHeader: '',
                            fromUrl: rawFromUrl,
                            fallbackBase: 'Documento',
                            ext: extFromUrl && extFromUrl.length <= 8 ? extFromUrl : 'pdf'
                        });
                        const caption = docName || 'Documento';
                        const ext = extensionFromFileName(caption) || extFromUrl || '';
                        const typeMap = {
                            pdf: { label: 'PDF', iconClass: 'pdf' },
                            doc: { label: 'Word', iconClass: 'word' },
                            docx: { label: 'Word', iconClass: 'word' },
                            xls: { label: 'Excel', iconClass: 'excel' },
                            xlsx: { label: 'Excel', iconClass: 'excel' },
                            ppt: { label: 'PowerPoint', iconClass: 'ppt' },
                            pptx: { label: 'PowerPoint', iconClass: 'ppt' },
                            jpg: { label: 'Imagem', iconClass: 'image' },
                            jpeg: { label: 'Imagem', iconClass: 'image' },
                            png: { label: 'Imagem', iconClass: 'image' },
                            gif: { label: 'Imagem', iconClass: 'image' },
                            txt: { label: 'Texto', iconClass: 'generic' }
                        };
                        const docType = typeMap[ext] || { label: ext ? ext.toUpperCase() : 'Arquivo', iconClass: 'generic' };
                        const nameSafe = escapeHtml(caption.length > 35 ? caption.substring(0, 35) + '…' : caption);
                        mediaHtml = `
<div class="message-media message-media-document">
  <div class="document-icon-wrap ${docType.iconClass}" title="${escapeHtml(docType.label)}">${docType.iconClass === 'pdf' ? 'PDF' : docType.iconClass === 'word' ? 'W' : docType.iconClass === 'excel' ? 'X' : docType.iconClass === 'ppt' ? 'P' : docType.iconClass === 'image' ? '🖼' : '📄'}</div>
  <div class="document-info">
    <div class="document-type">${escapeHtml(docType.label)}</div>
    <div class="document-name" title="${escapeHtml(caption)}">${nameSafe}</div>
  </div>
  <a href="${safeUrl}" download="${escapeHtml(caption)}" class="document-download" aria-label="Baixar" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></a>
</div>`;
                        break;
                    }
                    default:
                        mediaHtml = '';
                }
                // Imagem/vídeo/documento + texto: legenda vai em bloco separado (retornamos caption para renderMessageHtml criar dois blocos)
                if (messageText && ['imagemessage', 'videomessage', 'documentmessage'].includes(tipoMensagem)) {
                    return { html: mediaHtml, hasMediaActions: false, caption: messageText };
                }
                if (messageText) {
                    mediaHtml += `<span class="message-text">${formatMessageTextHtml(messageText)}</span>`;
                }
                return mediaHtml;
            }
            if (tipoMensagem === 'contactmessage' || tipoMensagem === 'contactsarraymessage') {
                const cardHtml = formatContactCardHtml(messageText);
                if (cardHtml) return cardHtml;
            }
            if (
                tipoMensagem === 'buttonsmessage' ||
                tipoMensagem === 'buttons' ||
                tipoMensagem === 'interactivemessage' ||
                tipoMensagem === 'listmessage' ||
                tipoMensagem === 'templatemessage' ||
                tipoMensagem === 'pollcreationmessage' ||
                tipoMensagem === 'pollcreationmessagev3'
            ) {
                return formatButtonsMessageHtml(messageText);
            }
            // Fallback: preview com linhas • (mensagens antigas / tipo ausente)
            if (messageText && /^\s*[•\-\*]\s+/m.test(messageText) && /\n\s*[•\-\*]\s+/.test(messageText)) {
                const parsedButtons = parseButtonsPreviewFromText(messageText);
                if (parsedButtons.buttons.length) return formatButtonsMessageHtml(messageText);
            }
            if (!messageText && TIPOS_ESTRUTURADOS_ROTULO[tipoMensagem]) {
                // Recebida antes da leitura desses tipos: o conteúdo não foi gravado.
                return `<span class="message-text message-text-sem-conteudo"><em>${escapeHtml(TIPOS_ESTRUTURADOS_ROTULO[tipoMensagem])} (conteúdo não disponível)</em></span>`;
            }
            return messageText ? `<span class="message-text">${formatMessageTextHtml(messageText)}</span>` : '';
        }

        /**
         * Responde a uma mensagem
         * @param {string|number} messageId - ID da mensagem sendo respondida
         * @param {string} messageText - Texto da mensagem sendo respondida
         */
        function replyToMessage(messageId, messageText) {
            // Buscar o messageEvolutionId do elemento da mensagem
            let messageEvolutionId = null;
            let displayText = (messageText || '').trim();
            if (messageId) {
                const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
                if (messageElement) {
                    messageEvolutionId = messageElement.getAttribute('data-message-evolution-id');
                    // Se for mídia e nao tiver texto, mostrar tipo no "Respondendo"
                    if (!displayText) {
                        if (messageElement.querySelector('.message-media-image')) {
                            displayText = '📷 Imagem';
                        } else if (messageElement.querySelector('.message-media-video')) {
                            displayText = '🎥 Vídeo';
                        } else if (messageElement.querySelector('.message-media-document')) {
                            const docNameEl = messageElement.querySelector('.document-name');
                            displayText = docNameEl ? docNameEl.textContent.trim() : '📄 Documento';
                        } else if (messageElement.querySelector('.message-media-audio')) {
                            displayText = '🎵 Áudio';
                        } else if (messageElement.querySelector('.message-media-sticker')) {
                            displayText = '🎭 Sticker';
                        }
                    }
                }
            }
            if (!displayText) displayText = 'Mensagem';
            // Autor do preview: "Voce" se a mensagem respondida é enviada por mim, senao nome do contato
            let authorName = 'Contato';
            const messageElement = messageId ? document.querySelector(`[data-message-id="${messageId}"]`) : null;
            if (messageElement) {
                if (messageElement.classList.contains('sent')) {
                    authorName = 'Voce';
                } else {
                    const chatHeaderName = document.querySelector('.chat-header-name');
                    if (chatHeaderName) authorName = chatHeaderName.textContent.trim();
                    else if (currentContactName) authorName = currentContactName;
                }
            }
            const previewText = displayText.length > 50 ? displayText.substring(0, 50) + '...' : displayText;
            // Armazenar para mostrar na mensagem otimista ao enviar
            replyingToMessageId = messageEvolutionId;
            replyingToPreviewAuthor = authorName;
            replyingToPreviewText = previewText;
            
            // Mostrar preview de resposta
            const replyPreview = document.getElementById('replyPreview');
            const replyPreviewText = document.getElementById('replyPreviewText');
            
            if (replyPreview && replyPreviewText) {
                replyPreviewText.textContent = previewText;
                replyPreview.classList.add('show');
            }
            
            // Focar no input
            const input = document.getElementById('messageInput');
            if (input) {
                input.focus();
            }
            
            // Fechar menu
            document.querySelectorAll('.message-options-menu.show').forEach(menu => {
                menu.classList.remove('show');
            });
        }

        /**
         * Cancela a resposta a uma mensagem
         */
        function cancelReply() {
            replyingToMessageId = null;
            replyingToPreviewAuthor = null;
            replyingToPreviewText = null;
            
            // Ocultar preview de resposta
            const replyPreview = document.getElementById('replyPreview');
            if (replyPreview) {
                replyPreview.classList.remove('show');
            }
        }

        /** Retorna o nome do usuário logado (SAAS_Usuarios.nome ou fallback para user_metadata/email) */
        async function getCurrentUserName() {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user) return 'Usuário';
                const nomeSaas = await getUsuarioLogadoCampo('nome');
                const n = (nomeSaas || user.user_metadata?.full_name || user.user_metadata?.name || user.email || 'Usuário').trim();
                return n || 'Usuário';
            } catch (e) {
                return 'Usuário';
            }
        }

        /** Alterna a assinatura (incluir nome nas mensagens de texto) e salva no cookie */
        function toggleSignature() {
            signatureActive = !signatureActive;
            const btn = document.getElementById('signatureButton');
            if (btn) btn.classList.toggle('active', signatureActive);
            if (typeof setCookie === 'function') setCookie('chat_signature_active', signatureActive ? '1' : '0', 365);
            syncMediaSignatureOptionLabel();
        }

        /** Inicializa o botao de assinatura: restaura estado do cookie e anexa o listener */
        function setupSignatureButton() {
            const saved = typeof getCookie === 'function' ? getCookie('chat_signature_active') : null;
            signatureActive = saved === '1';
            const btn = document.getElementById('signatureButton');
            if (!btn) return;
            btn.classList.toggle('active', signatureActive);
            btn.onclick = toggleSignature;
        }

        /**
         * API Oficial Meta — janela de 24h para mensagens livres
         */
        const API_OFICIAL_WINDOW_MS = 24 * 60 * 60 * 1000;

        function guardApiOficialWindowBlocked() {
            if (apiOficialWindowBlocked) {
                showToast('Contato fora da janela de 24h. Envie um template aprovado para iniciar a conversa.', 'info');
                return true;
            }
            return false;
        }

        function isOutsideApiOficialWindow(lastInboundAt) {
            if (!lastInboundAt) return true;
            const ts = lastInboundAt instanceof Date ? lastInboundAt.getTime() : new Date(lastInboundAt).getTime();
            if (Number.isNaN(ts)) return true;
            return (Date.now() - ts) > API_OFICIAL_WINDOW_MS;
        }

        async function getLastInboundMessageTime(conversaIdNum) {
            const { data, error } = await supabase
                .from('SAAS_Mensagens')
                .select('created_at')
                .eq('conversaId', conversaIdNum)
                .eq('fromMe', false)
                .eq('apagada', false)
                .order('created_at', { ascending: false })
                .limit(1)
                .maybeSingle();
            if (error) {
                console.warn('Erro ao buscar última mensagem recebida:', error);
                return null;
            }
            if (!data || !data.created_at) return null;
            return new Date(data.created_at);
        }

        function applyApiOficialInputBlocked(blocked) {
            apiOficialWindowBlocked = !!blocked;
            const banner = document.getElementById('apiOficialWindowBanner');
            const templateBar = document.getElementById('apiOficialTemplateInputBar');
            const inputWrap = document.getElementById('chatInputWrap');
            const inputArea = document.getElementById('chatInputArea');
            if (banner) banner.hidden = !blocked;
            if (templateBar) templateBar.hidden = !blocked;
            if (inputWrap) inputWrap.hidden = !!blocked;
            if (!inputArea) return;

            inputArea.classList.toggle('api-oficial-blocked', blocked);

            const ids = ['messageInput', 'sendButton', 'micButton', 'quickRepliesButton', 'emojiPickerButton', 'signatureButton'];
            ids.forEach(function (id) {
                const el = document.getElementById(id);
                if (!el) return;
                el.disabled = blocked;
                if (id === 'messageInput') {
                    el.readOnly = blocked;
                    if (blocked) el.placeholder = 'Janela de 24h encerrada — envie um template';
                    else el.placeholder = 'Digite uma mensagem… / para atalhos';
                }
            });

            const mediaMenu = document.getElementById('mediaOptionsMenu');
            if (mediaMenu) mediaMenu.classList.remove('show');
        }

        async function updateApiOficialWindowState() {
            if (!currentConversationApiOficial || !currentConversationId) {
                applyApiOficialInputBlocked(false);
                return;
            }
            const conversaIdNum = parseInt(currentConversationId, 10);
            if (isNaN(conversaIdNum)) {
                applyApiOficialInputBlocked(false);
                return;
            }
            try {
                const lastInbound = await getLastInboundMessageTime(conversaIdNum);
                const blocked = isOutsideApiOficialWindow(lastInbound);
                applyApiOficialInputBlocked(blocked);
                refreshEmptyConversationPlaceholder(blocked);
            } catch (err) {
                console.warn('updateApiOficialWindowState:', err);
            }
        }

        function refreshEmptyConversationPlaceholder(forceBlocked) {
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;
            const placeholder = messagesEl.querySelector('[data-empty-conversation-placeholder]');
            if (!placeholder) return;
            const blocked = forceBlocked === true || apiOficialWindowBlocked;
            if (blocked && currentConversationApiOficial) {
                placeholder.textContent = 'Nenhuma mensagem nesta conversa. Para iniciar, envie um template de mensagem aprovado.';
            } else {
                placeholder.textContent = 'Nenhuma mensagem ainda. Comece a conversar!';
            }
        }

        function parseJsonFieldTemplateDeep(raw, fallback) {
            if (raw == null || raw === '') return fallback;
            if (typeof raw === 'object') return raw;
            if (typeof raw === 'string') {
                try {
                    return JSON.parse(raw);
                } catch (e) {
                    return fallback;
                }
            }
            return fallback;
        }

        function isVariaveisCamposVazio(map) {
            if (!map || typeof map !== 'object' || Array.isArray(map)) return true;
            const body = map.body;
            const header = map.header;
            const hasBody = body && typeof body === 'object' && !Array.isArray(body) && Object.keys(body).length > 0;
            const hasHeader = header && typeof header === 'object' && !Array.isArray(header) && Object.keys(header).length > 0;
            const hasButtons = Array.isArray(map.buttons) && map.buttons.length > 0;
            const hasMidia = map.headerMidia && typeof map.headerMidia === 'object' && Object.keys(map.headerMidia).length > 0;
            return !(hasBody || hasHeader || hasButtons || hasMidia);
        }

        function extractComponentsListFromParsed(parsed) {
            if (!parsed) return [];
            if (Array.isArray(parsed)) return parsed;
            if (Array.isArray(parsed.componentes)) return parsed.componentes;
            if (Array.isArray(parsed.components)) return parsed.components;
            return [];
        }

        function extractVariaveisCamposFromParsed(parsed) {
            if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
            const vc = parsed.variaveisCampos;
            if (vc && typeof vc === 'object' && !Array.isArray(vc)) return vc;
            if (typeof vc === 'string') return parseTemplateVariaveisCampos(vc);
            return {};
        }

        function unwrapTemplateBlob(raw) {
            let parsed = parseJsonFieldTemplateDeep(raw, null);
            let guard = 0;
            while (parsed && typeof parsed === 'object' && guard < 8) {
                const list = extractComponentsListFromParsed(parsed);
                if (list.length) {
                    return {
                        componentsList: list,
                        variaveisCampos: extractVariaveisCamposFromParsed(parsed)
                    };
                }
                if (typeof parsed.componentes === 'string') {
                    parsed = parseJsonFieldTemplateDeep(parsed.componentes, null);
                    guard++;
                    continue;
                }
                if (typeof parsed.components === 'string') {
                    parsed = parseJsonFieldTemplateDeep(parsed.components, null);
                    guard++;
                    continue;
                }
                break;
            }
            return { componentsList: [], variaveisCampos: {} };
        }

        /** componentes: array OU blob { componentes: [...], variaveisCampos: {...} } */
        function normalizeTemplateRecord(templateData) {
            if (!templateData) {
                return { componentsList: [], variaveisCampos: {} };
            }
            const unwrapped = unwrapTemplateBlob(templateData.componentes);
            let variaveisCampos = unwrapped.variaveisCampos;
            const parsedVcColuna = parseTemplateVariaveisCampos(templateData.variaveisCampos);
            if (!isVariaveisCamposVazio(parsedVcColuna)) {
                variaveisCampos = parsedVcColuna;
            } else if (isVariaveisCamposVazio(variaveisCampos)) {
                variaveisCampos = parsedVcColuna;
            }
            return {
                componentsList: unwrapped.componentsList,
                variaveisCampos: variaveisCampos
            };
        }

        function hydrateTemplateRecord(row) {
            if (!row) return null;
            const norm = normalizeTemplateRecord(row);
            return Object.assign({}, row, {
                _componentsList: norm.componentsList,
                _variaveisCamposMerged: norm.variaveisCampos
            });
        }

        function parseTemplateComponentes(raw) {
            if (raw && typeof raw === 'object' && Array.isArray(raw._componentsList)) {
                return raw._componentsList;
            }
            return normalizeTemplateRecord({ componentes: raw }).componentsList;
        }

        function getTemplateVariaveisCamposMerged(templateData) {
            if (!templateData) return {};
            if (templateData._variaveisCamposMerged && !isVariaveisCamposVazio(templateData._variaveisCamposMerged)) {
                return templateData._variaveisCamposMerged;
            }
            return normalizeTemplateRecord(templateData).variaveisCampos;
        }

        function getTemplateComponentByType(componentsList, type) {
            const t = String(type || '').toUpperCase();
            return (componentsList || []).find(function (c) { return String(c.type || '').toUpperCase() === t; }) || null;
        }

        function parseTemplateVariaveisCampos(raw) {
            if (!raw) return {};
            if (typeof raw === 'string') {
                try {
                    const parsed = JSON.parse(raw);
                    return parsed && typeof parsed === 'object' ? parsed : {};
                } catch (e) {
                    return {};
                }
            }
            return typeof raw === 'object' ? raw : {};
        }

        function aplicarVariaveisNoTextoTemplate(texto, valoresPorIndice) {
            if (!texto) return '';
            return String(texto).replace(/\{\{(\d+)\}\}/g, function (_, num) {
                if (valoresPorIndice && Object.prototype.hasOwnProperty.call(valoresPorIndice, num)) {
                    const val = valoresPorIndice[num];
                    return val != null ? String(val) : '';
                }
                return '{{' + num + '}}';
            });
        }

        async function fetchTemplateVariaveisValoresPorPrefixo(variaveisCampos, prefix, contatoId, contaId) {
            const map = variaveisCampos && variaveisCampos[prefix];
            const result = {};
            if (!map || typeof map !== 'object' || Array.isArray(map) || !contatoId) return result;

            const indices = Object.keys(map).sort(function (a, b) { return Number(a) - Number(b); });
            for (let i = 0; i < indices.length; i++) {
                const idx = indices[i];
                const campoRef = map[idx];
                if (campoRef == null || campoRef === '') continue;

                if (campoRef === 'nome' || campoRef === 'email') {
                    let q = supabase
                        .from('SAAS_Contatos')
                        .select('nome, email')
                        .eq('id', contatoId);
                    if (contaId) q = q.eq('contaId', contaId);
                    const { data: contato, error: contatoError } = await q.maybeSingle();
                    if (contatoError) {
                        console.warn('fetchTemplateVariaveisValoresPorPrefixo contato:', prefix, idx, contatoError);
                    }
                    result[idx] = contato && contato[campoRef] != null ? String(contato[campoRef]) : '';
                    continue;
                }

                const campoId = parseInt(campoRef, 10);
                if (Number.isNaN(campoId)) continue;

                let qValor = supabase
                    .from('SAAS_Valores_Campos_Personalizados')
                    .select('valor')
                    .eq('idContato', contatoId)
                    .eq('idCampo', campoId);
                if (contaId) qValor = qValor.eq('contaId', contaId);
                const { data, error } = await qValor.maybeSingle();
                if (error) {
                    console.warn('fetchTemplateVariaveisValoresPorPrefixo valor:', prefix, idx, campoId, error);
                }
                result[idx] = data && data.valor != null ? String(data.valor) : '';
            }
            return result;
        }

        async function buildTemplateRenderedMessageText(template, contatoId, contaId) {
            if (!template) return 'Template';
            const list = parseTemplateComponentes(template);
            const variaveisCampos = getTemplateVariaveisCamposMerged(template);
            const bodyComp = getTemplateComponentByType(list, 'BODY');
            const headerComp = getTemplateComponentByType(list, 'HEADER');
            const footerComp = getTemplateComponentByType(list, 'FOOTER');

            let bodyValores = {};
            let headerValores = {};

            if (contatoId) {
                if (variaveisCampos.body && typeof variaveisCampos.body === 'object' && !Array.isArray(variaveisCampos.body)) {
                    bodyValores = await fetchTemplateVariaveisValoresPorPrefixo(variaveisCampos, 'body', contatoId, contaId);
                }
                if (variaveisCampos.header && typeof variaveisCampos.header === 'object' && !Array.isArray(variaveisCampos.header) && Object.keys(variaveisCampos.header).length > 0) {
                    headerValores = await fetchTemplateVariaveisValoresPorPrefixo(variaveisCampos, 'header', contatoId, contaId);
                }
            }

            const parts = [];
            if (headerComp) {
                const fmt = String(headerComp.format || 'TEXT').toUpperCase();
                if (fmt === 'TEXT' && headerComp.text) {
                    parts.push(aplicarVariaveisNoTextoTemplate(headerComp.text, headerValores));
                }
            }
            if (bodyComp && bodyComp.text) {
                parts.push(aplicarVariaveisNoTextoTemplate(bodyComp.text, bodyValores));
            }
            if (footerComp && footerComp.text) {
                parts.push(String(footerComp.text).trim());
            }

            const rendered = parts.filter(function (p) { return p && String(p).trim(); }).join('\n\n');
            return rendered || template.nome || 'Template';
        }

        function getTemplateBodyPreviewText(template) {
            if (!template) return 'Template';
            const list = parseTemplateComponentes(template);
            const body = list.find(function (c) { return String(c.type || '').toUpperCase() === 'BODY'; });
            if (body && body.text) return String(body.text);
            return template.nome || 'Template';
        }

        function renderChatTemplatesList() {
            const listEl = document.getElementById('chatTemplateList');
            const emptyEl = document.getElementById('chatTemplateEmpty');
            const loadingEl = document.getElementById('chatTemplateLoading');
            if (!listEl) return;

            if (loadingEl) loadingEl.style.display = 'none';

            if (!chatTemplatesCache.length) {
                listEl.innerHTML = '';
                if (emptyEl) emptyEl.style.display = 'block';
                return;
            }
            if (emptyEl) emptyEl.style.display = 'none';

            listEl.innerHTML = chatTemplatesCache.map(function (t) {
                const selected = chatTemplateSelectedId === t.id ? ' selected' : '';
                const cat = String(t.categoria || '').toUpperCase() === 'UTILITY' ? 'Utilidade' : (t.categoria || 'Marketing');
                return '<div class="chat-template-item' + selected + '" data-template-id="' + t.id + '" onclick="selectChatTemplate(' + t.id + ')">' +
                    '<div class="chat-template-item-name">' + escapeHtml(t.nome || ('Template #' + t.id)) + '</div>' +
                    '<div class="chat-template-item-meta">' + escapeHtml(cat) + ' · ' + escapeHtml(t.idioma || 'pt_BR') + '</div>' +
                    '</div>';
            }).join('');
        }

        async function loadChatTemplatesForCurrentConexao() {
            const loadingEl = document.getElementById('chatTemplateLoading');
            const emptyEl = document.getElementById('chatTemplateEmpty');
            const listEl = document.getElementById('chatTemplateList');
            chatTemplatesCache = [];
            chatTemplateSelectedId = null;

            if (!currentConversationConexaoId) {
                if (listEl) listEl.innerHTML = '';
                if (loadingEl) loadingEl.style.display = 'none';
                if (emptyEl) emptyEl.style.display = 'block';
                return;
            }

            if (loadingEl) loadingEl.style.display = 'block';
            if (emptyEl) emptyEl.style.display = 'none';
            if (listEl) listEl.innerHTML = '';

            try {
                const { data, error } = await supabase
                    .from('SAAS_Templates_Meta')
                    .select('id, nome, idioma, categoria, status, componentes, variaveisCampos, conexaoId')
                    .eq('conexaoId', currentConversationConexaoId)
                    .eq('status', 'APPROVED')
                    .order('nome', { ascending: true });
                if (error) throw error;
                chatTemplatesCache = (data || []).map(hydrateTemplateRecord).filter(Boolean);
            } catch (err) {
                console.error('Erro ao carregar templates:', err);
                chatTemplatesCache = [];
                showToast('Erro ao carregar templates aprovados.', 'error');
            } finally {
                if (loadingEl) loadingEl.style.display = 'none';
                renderChatTemplatesList();
            }
        }

        function selectChatTemplate(templateId) {
            chatTemplateSelectedId = Number(templateId);
            renderChatTemplatesList();
            const btn = document.getElementById('chatTemplateSendBtn');
            if (btn) btn.disabled = !chatTemplateSelectedId;
        }

        function openChatTemplateModal() {
            const modal = document.getElementById('chatTemplateModal');
            if (!modal) return;
            chatTemplateSelectedId = null;
            const btn = document.getElementById('chatTemplateSendBtn');
            if (btn) btn.disabled = true;
            modal.classList.add('active');
            void loadChatTemplatesForCurrentConexao();
        }

        function closeChatTemplateModal() {
            const modal = document.getElementById('chatTemplateModal');
            if (modal) modal.classList.remove('active');
            chatTemplateSelectedId = null;
        }

        const CHAT_BUTTONS_MAX = 3;

        function conversationSupportsChatButtons() {
            return !!(currentConversationIsUazapi || currentConversationApiOficial);
        }

        function chatButtonsOnlyResposta() {
            return !!currentConversationApiOficial;
        }

        function syncChatButtonsModalForProvider() {
            const hint = document.querySelector('#chatButtonsModal .chat-buttons-hint');
            const imageGroup = document.getElementById('chatButtonsImage')?.closest('.form-group');
            const onlyResposta = chatButtonsOnlyResposta();
            if (hint) {
                hint.textContent = onlyResposta
                    ? 'API Oficial: até 3 botões de resposta (só o texto). Link e ligação não são suportados neste envio.'
                    : 'Até 3 botões. Escolha o tipo: resposta (só o texto), link ou ligação.';
            }
            if (imageGroup) imageGroup.style.display = onlyResposta ? 'none' : '';
            document.querySelectorAll('#chatButtonsRows .chat-btn-tipo').forEach(function (sel) {
                [...sel.options].forEach(function (opt) {
                    if (opt.value === 'link' || opt.value === 'ligacao') {
                        opt.disabled = onlyResposta;
                        opt.hidden = onlyResposta;
                    }
                });
                if (onlyResposta && sel.value !== 'resposta') {
                    sel.value = 'resposta';
                    onChatBotaoTipoChange(sel);
                }
            });
        }

        function inferChatBotaoTipo(valor, tipo) {
            const t = String(tipo || '').trim().toLowerCase();
            if (t === 'resposta' || t === 'reply' || t === 'quick_reply') return 'resposta';
            if (t === 'link' || t === 'url') return 'link';
            if (t === 'ligacao' || t === 'call' || t === 'ligar') return 'ligacao';
            const v = String(valor || '').trim();
            if (/^call:/i.test(v) || /^\+?\d[\d\s()-]{8,}$/.test(v)) return 'ligacao';
            if (/^url:/i.test(v) || /^https?:\/\//i.test(v)) return 'link';
            return 'resposta';
        }

        function limparValorChatBotao(tipo, valor) {
            let v = String(valor || '').trim();
            if (tipo === 'ligacao') v = v.replace(/^call:/i, '').trim();
            if (tipo === 'link') v = v.replace(/^url:/i, '').trim();
            return v;
        }

        function formatChatBotaoChoiceValue(tipo, titulo, valorRaw) {
            if (tipo === 'resposta') return String(titulo || '').trim();
            let valor = limparValorChatBotao(tipo, valorRaw);
            if (tipo === 'ligacao') {
                const digits = valor.replace(/[^\d+]/g, '');
                valor = 'call:' + (digits.charAt(0) === '+' ? digits : digits);
            } else if (tipo === 'link') {
                if (!/^https?:\/\//i.test(valor) && !/^url:/i.test(valor)) {
                    valor = /^www\./i.test(valor) ? ('https://' + valor) : valor;
                }
            }
            return valor;
        }

        /** choice "Título|valor" é reply (não link/call) — formato aceito pela Meta interactive button. */
        function isReplyOnlyChatButtonChoice(choice) {
            const parts = String(choice || '').split('|');
            const valor = (parts.slice(1).join('|') || '').trim();
            if (!valor) return false;
            if (/^https?:\/\//i.test(valor) || /^url:/i.test(valor) || /^call:/i.test(valor)) return false;
            return true;
        }

        function filterReplyOnlyChatButtonChoices(choices) {
            return (Array.isArray(choices) ? choices : []).filter(isReplyOnlyChatButtonChoice).slice(0, CHAT_BUTTONS_MAX);
        }

        function choicesToMetaInteractiveReplyButtons(choices) {
            return filterReplyOnlyChatButtonChoices(choices).map(function (c, i) {
                const parts = String(c).split('|');
                const title = String(parts[0] || '').trim().slice(0, 20);
                let id = String(parts.slice(1).join('|') || title || ('btn_' + (i + 1))).trim();
                if (!id) id = 'btn_' + (i + 1);
                return {
                    type: 'reply',
                    reply: {
                        id: id.slice(0, 256),
                        title: title || id.slice(0, 20)
                    }
                };
            });
        }

        /**
         * Envia interactive reply buttons via Graph API (API Oficial).
         * Só resposta — sem link/ligação/imageButton.
         */
        async function sendMetaInteractiveReplyButtons({ conexao, telefone, text, choices, footerText }) {
            const phoneNumberId = String(
                (conexao && (conexao.phone_number_id || conexao.phoneNumberId)) || ''
            ).trim();
            const accessToken = String(
                (conexao && (conexao.access_token || conexao.accessToken || conexao.Apikey || conexao.apikey)) || ''
            ).trim();
            if (!phoneNumberId) throw new Error('Conexão sem phone_number_id.');
            if (!accessToken) throw new Error('Conexão sem access_token.');

            const to = String(telefone || '').replace(/\D/g, '');
            if (!to) throw new Error('Telefone do destinatário inválido.');

            const buttons = choicesToMetaInteractiveReplyButtons(choices);
            if (!buttons.length) throw new Error('Na API Oficial use apenas botões de resposta.');
            if (buttons.length > 3) throw new Error('Máximo de 3 botões.');

            const interactive = {
                type: 'button',
                body: { text: String(text || '').trim() },
                action: { buttons: buttons }
            };
            const footer = String(footerText || '').trim();
            if (footer) interactive.footer = { text: footer.slice(0, 60) };

            const body = {
                messaging_product: 'whatsapp',
                recipient_type: 'individual',
                to: to,
                type: 'interactive',
                interactive: interactive
            };

            const url = 'https://graph.facebook.com/v21.0/' + encodeURIComponent(phoneNumberId) + '/messages';
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    Authorization: 'Bearer ' + accessToken,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });
            const data = await res.json().catch(function () { return {}; });
            if (!res.ok) {
                const errMsg = (data.error && (data.error.message || data.error.error_user_msg))
                    || data.message
                    || ('HTTP ' + res.status);
                throw new Error(errMsg);
            }
            return data;
        }

        function syncChatButtonsAddBtn() {
            const wrap = document.getElementById('chatButtonsRows');
            const addBtn = document.getElementById('chatButtonsAddBtn');
            const countLabel = document.getElementById('chatButtonsCountLabel');
            if (!wrap) return;
            const rows = wrap.querySelectorAll('.chat-buttons-row');
            const count = rows.length;
            if (addBtn) {
                if (count >= CHAT_BUTTONS_MAX) addBtn.setAttribute('hidden', '');
                else addBtn.removeAttribute('hidden');
            }
            if (countLabel) countLabel.textContent = count + ' / ' + CHAT_BUTTONS_MAX;
        }

        function onChatBotaoTipoChange(sel) {
            const row = sel && sel.closest ? sel.closest('.chat-buttons-row') : null;
            if (!row) return;
            const input = row.querySelector('.chat-btn-value');
            const label = row.querySelector('.chat-btn-valor-label');
            const valorWrap = row.querySelector('.chat-btn-valor-wrap');
            const tipo = sel.value;
            if (!input || !label) return;
            if (tipo === 'link') {
                if (valorWrap) valorWrap.style.display = '';
                label.textContent = 'Link';
                input.placeholder = 'https://exemplo.com';
                input.type = 'url';
                row.classList.remove('chat-buttons-row--resposta');
            } else if (tipo === 'ligacao') {
                if (valorWrap) valorWrap.style.display = '';
                label.textContent = 'Telefone';
                input.placeholder = '+5511999999999';
                input.type = 'tel';
                row.classList.remove('chat-buttons-row--resposta');
            } else {
                if (valorWrap) valorWrap.style.display = 'none';
                input.value = '';
                input.type = 'text';
                row.classList.add('chat-buttons-row--resposta');
            }
        }
        window.onChatBotaoTipoChange = onChatBotaoTipoChange;

        function addChatButtonRow(titulo, valor, tipo) {
            const wrap = document.getElementById('chatButtonsRows');
            if (!wrap) return;
            if (wrap.querySelectorAll('.chat-buttons-row').length >= CHAT_BUTTONS_MAX) {
                showToast('Máximo de 3 botões.', 'info');
                return;
            }
            tipo = inferChatBotaoTipo(valor, tipo);
            if (chatButtonsOnlyResposta()) tipo = 'resposta';
            valor = limparValorChatBotao(tipo, valor);
            const onlyResposta = chatButtonsOnlyResposta();
            const row = document.createElement('div');
            row.className = 'chat-buttons-row' + (tipo === 'resposta' ? ' chat-buttons-row--resposta' : '');
            row.innerHTML =
                '<button type="button" class="chat-buttons-row-remove" title="Remover botão" aria-label="Remover botão" onclick="this.closest(\'.chat-buttons-row\').remove(); syncChatButtonsAddBtn();">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
                '</button>' +
                '<div class="chat-buttons-row-fields">' +
                '<div class="form-group"><label class="form-label">Tipo</label>' +
                '<select class="form-input chat-btn-tipo" onchange="onChatBotaoTipoChange(this)">' +
                '<option value="resposta">Resposta</option>' +
                '<option value="link"' + (onlyResposta ? ' disabled hidden' : '') + '>Link</option>' +
                '<option value="ligacao"' + (onlyResposta ? ' disabled hidden' : '') + '>Ligação</option>' +
                '</select></div>' +
                '<div class="form-group"><label class="form-label">Texto do botão</label>' +
                '<input type="text" class="form-input chat-btn-title" maxlength="20" placeholder="Ex: Suporte" value="' + escapeHtml(titulo || '') + '"></div>' +
                '<div class="form-group chat-btn-valor-wrap"><label class="form-label chat-btn-valor-label">Link</label>' +
                '<input type="text" class="form-input chat-btn-value" maxlength="256" placeholder="https://exemplo.com" value="' + escapeHtml(valor || '') + '"></div>' +
                '</div>';
            wrap.appendChild(row);
            const sel = row.querySelector('.chat-btn-tipo');
            if (sel) sel.value = tipo;
            onChatBotaoTipoChange(sel);
            syncChatButtonsAddBtn();
        }
        window.addChatButtonRow = addChatButtonRow;
        window.syncChatButtonsAddBtn = syncChatButtonsAddBtn;

        function resetChatButtonsModalFields() {
            const textEl = document.getElementById('chatButtonsText');
            const footerEl = document.getElementById('chatButtonsFooter');
            const imageEl = document.getElementById('chatButtonsImage');
            const wrap = document.getElementById('chatButtonsRows');
            if (textEl) textEl.value = '';
            if (footerEl) footerEl.value = '';
            if (imageEl) imageEl.value = '';
            if (wrap) wrap.innerHTML = '';
            addChatButtonRow('', '', 'resposta');
            addChatButtonRow('', '', 'resposta');
            syncChatButtonsAddBtn();
            syncChatButtonsModalForProvider();
        }

        function openChatButtonsModal() {
            if (guardApiOficialWindowBlocked()) return;
            if (!conversationSupportsChatButtons()) {
                showToast('Botões disponíveis em conexões UazAPI e API Oficial.', 'info');
                return;
            }
            const modal = document.getElementById('chatButtonsModal');
            if (!modal) return;
            resetChatButtonsModalFields();
            modal.classList.add('active');
        }

        function closeChatButtonsModal() {
            const modal = document.getElementById('chatButtonsModal');
            if (modal) modal.classList.remove('active');
        }
        window.openChatButtonsModal = openChatButtonsModal;
        window.closeChatButtonsModal = closeChatButtonsModal;

        function collectChatButtonsChoices() {
            const wrap = document.getElementById('chatButtonsRows');
            if (!wrap) return [];
            const choices = [];
            wrap.querySelectorAll('.chat-buttons-row').forEach(function (row) {
                const title = (row.querySelector('.chat-btn-title')?.value || '').trim();
                const tipoSel = row.querySelector('.chat-btn-tipo')?.value;
                const valorRaw = tipoSel === 'resposta' ? title : (row.querySelector('.chat-btn-value')?.value || '').trim();
                const tipo = inferChatBotaoTipo(valorRaw, tipoSel);
                if (chatButtonsOnlyResposta() && tipo !== 'resposta') {
                    throw new Error('Na API Oficial use apenas botões de resposta.');
                }
                if (!title && !valorRaw) return;
                if (!title) throw new Error('Cada botão precisa de texto.');
                const value = formatChatBotaoChoiceValue(tipo, title, valorRaw);
                if (!value) {
                    throw new Error(tipo === 'link' ? 'Informe o link do botão.' : (tipo === 'ligacao' ? 'Informe o telefone do botão.' : 'Informe o texto do botão.'));
                }
                if (tipo === 'link' && !/^https?:\/\//i.test(value) && !/^url:/i.test(value)) {
                    throw new Error('O link deve começar com http:// ou https://');
                }
                if (tipo === 'ligacao' && !/\d{8,}/.test(String(value).replace(/\D/g, ''))) {
                    throw new Error('Informe um telefone válido para ligação.');
                }
                choices.push(title + '|' + value);
            });
            return choices;
        }

        function buildButtonsPreviewText(text, choices, footerText) {
            let preview = String(text || '').trim();
            if (choices && choices.length) {
                preview += '\n\n' + choices.map(function (c) {
                    const parts = String(c).split('|');
                    return '• ' + (parts[0] || c);
                }).join('\n');
            }
            if (footerText) preview += '\n\n_' + footerText + '_';
            return preview;
        }

        /** Extrai corpo, labels dos botões (linhas •) e rodapé (_texto_) do preview salvo. */
        /**
         * Card de contato (vCard). O backend grava em `mensagem` um bloco por contato:
         * "👤 <nome>", linhas "📞 <telefone>" (com "(wa <número>)" quando o número do WhatsApp
         * difere do exibido), "✉️ <e-mail>" e uma linha opcional de descrição.
         */
        function parseContactCardsFromText(text) {
            const cards = [];
            let atual = null;
            String(text || '').split(/\r?\n/).forEach(function (linhaBruta) {
                const linha = linhaBruta.trim();
                if (!linha) return;
                if (linha.indexOf('👤') === 0) {
                    atual = { nome: linha.replace(/^👤\s*/, ''), telefones: [], emails: [], extra: [] };
                    cards.push(atual);
                    return;
                }
                if (!atual) return;
                if (linha.indexOf('📞') === 0) {
                    const corpo = linha.replace(/^📞\s*/, '');
                    const wa = corpo.match(/\(wa\s+(\d+)\)\s*$/);
                    const exibicao = corpo.replace(/\s*\(wa\s+\d+\)\s*$/, '');
                    atual.telefones.push({ exibicao: exibicao, numero: wa ? wa[1] : exibicao.replace(/\D/g, '') });
                } else if (linha.indexOf('✉️') === 0) {
                    atual.emails.push(linha.replace(/^✉️\s*/, ''));
                } else {
                    atual.extra.push(linha);
                }
            });
            return cards;
        }

        function formatContactCardHtml(text) {
            const cards = parseContactCardsFromText(text);
            if (!cards.length) return '';
            return cards.map(function (c) {
                const inicial = escapeHtml((c.nome || '?').trim().charAt(0).toUpperCase() || '?');
                const telefonesHtml = c.telefones.map(function (t) {
                    return `<div class="message-contact-card-phone">${escapeHtml(t.exibicao)}</div>`;
                }).join('');
                const emailsHtml = c.emails.map(function (e) {
                    return `<div class="message-contact-card-extra">${escapeHtml(e)}</div>`;
                }).join('');
                const extraHtml = c.extra.length ? `<div class="message-contact-card-extra">${escapeHtml(c.extra.join(' '))}</div>` : '';
                const principal = c.telefones.find(function (t) { return t.numero && t.numero.length >= 10; });
                const acaoHtml = principal
                    ? `<button type="button" class="message-contact-card-action" data-nome="${escapeDataAttr(c.nome)}" data-telefone="${escapeDataAttr(principal.numero)}" onclick="event.stopPropagation(); window.abrirConversaDoCardContato(this)">Abrir conversa</button>`
                    : '';
                return `<div class="message-contact-card">
  <div class="message-contact-card-head">
    <div class="message-contact-card-avatar" aria-hidden="true">${inicial}</div>
    <div class="message-contact-card-info">
      <div class="message-contact-card-name">${escapeHtml(c.nome || 'Contato')}</div>
      ${telefonesHtml}${emailsHtml}${extraHtml}
    </div>
  </div>
  ${acaoHtml}
</div>`;
            }).join('');
        }

        function parseButtonsPreviewFromText(text) {
            const lines = String(text || '').split(/\r?\n/);
            const bodyLines = [];
            const buttons = [];
            let footer = '';
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                const bullet = line.match(/^\s*[•\-\*]\s+(.+)$/);
                if (bullet) {
                    buttons.push(bullet[1].trim());
                    continue;
                }
                const foot = line.match(/^\s*_(.+)_\s*$/);
                if (foot && buttons.length) {
                    footer = foot[1].trim();
                    continue;
                }
                bodyLines.push(line);
            }
            return {
                body: bodyLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
                buttons: buttons,
                footer: footer
            };
        }

        /** HTML visual de botões (não clicáveis) para buttonsMessage. */
        function formatButtonsMessageHtml(text) {
            const parsed = parseButtonsPreviewFromText(text);
            if (!parsed.buttons.length) {
                return parsed.body
                    ? `<span class="message-text">${formatMessageTextHtml(parsed.body)}</span>`
                    : '';
            }
            let html = '';
            if (parsed.body) {
                html += `<span class="message-text">${formatMessageTextHtml(parsed.body)}</span>`;
            }
            html += '<div class="message-buttons" aria-hidden="true">';
            parsed.buttons.forEach(function (label) {
                html += `<span class="message-button-chip">${escapeHtml(label)}</span>`;
            });
            html += '</div>';
            if (parsed.footer) {
                html += `<span class="message-buttons-footer">${escapeHtml(parsed.footer)}</span>`;
            }
            return html;
        }

        function extractUazMessageId(data) {
            if (!data || typeof data !== 'object') return null;
            const candidates = [
                data.messageid,
                data.messageId,
                data.id,
                data.key && data.key.id,
                data.message && (data.message.id || data.message.messageid),
                data.data && (data.data.messageid || data.data.messageId || data.data.id)
            ];
            for (let i = 0; i < candidates.length; i++) {
                if (candidates[i] != null && String(candidates[i]).trim() !== '') {
                    return String(candidates[i]).trim();
                }
            }
            return null;
        }

        async function enviarMensagemBotoesUazapi({ text, choices, footerText, imageButton, closeModal }) {
            if (guardApiOficialWindowBlocked()) return false;
            if (!currentConversationId) {
                showToast('Nenhuma conversa selecionada.', 'info');
                return false;
            }
            text = String(text || '').trim();
            footerText = String(footerText || '').trim();
            imageButton = String(imageButton || '').trim();
            choices = Array.isArray(choices) ? choices.filter(Boolean) : [];
            if (!text) {
                showToast('Informe o texto da mensagem.', 'info');
                return false;
            }
            if (!choices.length) {
                showToast('Adicione ao menos um botão.', 'info');
                return false;
            }
            if (choices.length > CHAT_BUTTONS_MAX) {
                showToast('Máximo de 3 botões.', 'info');
                return false;
            }

            try {
                let userIdFromTable = currentUserId;
                if (!userIdFromTable) {
                    userIdFromTable = await getUserIdFromAuth();
                    if (!userIdFromTable) {
                        showToast('Erro: usuário nao identificado.', 'error');
                        return;
                    }
                    currentUserId = userIdFromTable;
                }

                const conversaIdNum = parseInt(currentConversationId, 10);
                if (isNaN(conversaIdNum)) {
                    showToast('ID de conversa inválido.', 'error');
                    return;
                }

                const { data: { session } } = await supabase.auth.getSession();
                if (!session?.access_token) {
                    showToast('Sessão expirada. Faça login novamente.', 'error');
                    return;
                }

                const { data: conversaData, error: conversaError } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone, contatoId')
                    .eq('id', conversaIdNum)
                    .single();
                if (conversaError || !conversaData?.idConexao) {
                    showToast('Erro ao buscar dados da conversa.', 'error');
                    return;
                }

                let telefone = conversaData.telefone;
                const hasMsgs = await conversationHasMessages(conversaIdNum);
                if (!hasMsgs && !currentConversationValidado) {
                    const contatoIdVal = conversaData.contatoId != null ? conversaData.contatoId : currentConversationContatoId;
                    const preCheck = await ensureContactPhoneValidatedChat(userIdFromTable, {
                        contatoId: contatoIdVal,
                        telefone: telefone,
                        conversaId: conversaIdNum
                    });
                    if (!preCheck.ok) {
                        showToast(preCheck.message, preCheck.toastType || 'error');
                        return;
                    }
                    telefone = preCheck.telefoneJid || telefone;
                    if (preCheck.contatoId) currentConversationContatoId = preCheck.contatoId;
                    if (!preCheck.skipped) currentConversationValidado = true;
                    syncConversationPhoneDisplayInChat(preCheck.telefoneJid || telefone);
                }

                const conexaoId = conversaData.idConexao;
                const { data: conexaoData, error: conexaoError } = await supabase
                    .from('SAAS_Conexões')
                    .select('instanceName, Apikey, apiOficial, "provedorApi", "urlApi", access_token, "phone_number_id"')
                    .eq('id', conexaoId)
                    .single();
                if (conexaoError || !conexaoData) {
                    showToast('Erro ao obter dados da conexão.', 'error');
                    return;
                }

                const isUaz = window.HubLabelApi && typeof window.HubLabelApi.isUazapi === 'function'
                    ? window.HubLabelApi.isUazapi(conexaoData)
                    : false;
                const isOficial = isApiOficialTruthy(conexaoData.apiOficial);
                if (!isUaz && !isOficial) {
                    showToast('Botões disponíveis apenas em conexões UazAPI e API Oficial.', 'info');
                    return;
                }

                let choicesToSend = choices.slice();
                if (isOficial) {
                    choicesToSend = filterReplyOnlyChatButtonChoices(choicesToSend);
                    if (!choicesToSend.length) {
                        showToast('Na API Oficial use apenas botões de resposta (sem link/ligação).', 'info');
                        return;
                    }
                }

                const previewText = buildButtonsPreviewText(text, choicesToSend, footerText);
                const now = new Date().toISOString();

                const { data: newMessage, error: insertError } = await supabase
                    .from('SAAS_Mensagens')
                    .insert({
                        contaId: userIdFromTable,
                        conexaoId: conexaoId,
                        conversaId: conversaIdNum,
                        mensagem: previewText,
                        tipoMensagem: 'buttonsMessage',
                        fromMe: true,
                        enviada: false,
                        apagada: false,
                        messageEvolutionId: null,
                        mensagemRespondida: null,
                        arquivoUrl: null,
                        created_at: now
                    })
                    .select()
                    .single();

                if (insertError || !newMessage) {
                    console.error('Erro ao criar mensagem de botões:', insertError);
                    showToast('Erro ao registrar mensagem. Tente novamente.', 'error');
                    return;
                }

                if (isUaz) {
                    if (!window.HubLabelApi || typeof window.HubLabelApi.sendMenu !== 'function') {
                        showToast('API de envio indisponível.', 'error');
                        return false;
                    }
                    const menuPayload = {
                        number: telefone,
                        type: 'button',
                        text: text,
                        choices: choicesToSend
                    };
                    if (footerText) menuPayload.footerText = footerText;
                    if (imageButton) menuPayload.imageButton = imageButton;

                    const apiRes = await window.HubLabelApi.sendMenu(conexaoData, menuPayload);
                    const evoId = extractUazMessageId(apiRes);

                    await supabase
                        .from('SAAS_Mensagens')
                        .update({
                            enviada: true,
                            messageEvolutionId: evoId
                        })
                        .eq('id', newMessage.id);
                } else {
                    // API Oficial Meta: Graph interactive reply buttons (só resposta)
                    const metaRes = await sendMetaInteractiveReplyButtons({
                        conexao: conexaoData,
                        telefone: telefone,
                        text: text,
                        choices: choicesToSend,
                        footerText: footerText
                    });
                    const wamid = metaRes && metaRes.messages && metaRes.messages[0] && metaRes.messages[0].id
                        ? String(metaRes.messages[0].id)
                        : null;
                    await supabase
                        .from('SAAS_Mensagens')
                        .update({
                            enviada: true,
                            messageEvolutionId: wamid
                        })
                        .eq('id', newMessage.id);
                }

                await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update({ ultimaMensagem: now })
                    .eq('id', conversaIdNum);

                if (closeModal) closeChatButtonsModal();
                showToast('Mensagem com botões enviada.', 'success');
                void loadMessages(conversaIdNum);
                return true;
            } catch (err) {
                if (err && err.message === 'STATUS_BLOQUEADO') return false;
                console.error('enviarMensagemBotoesUazapi:', err);
                showToast(err?.message || 'Erro ao enviar botões.', 'error');
                return false;
            }
        }

        async function sendChatButtonsMessage() {
            const text = (document.getElementById('chatButtonsText')?.value || '').trim();
            const footerText = (document.getElementById('chatButtonsFooter')?.value || '').trim();
            const imageButton = (document.getElementById('chatButtonsImage')?.value || '').trim();
            let choices;
            try {
                choices = collectChatButtonsChoices();
            } catch (e) {
                showToast(e.message || 'Botões inválidos.', 'info');
                return;
            }
            const btn = document.getElementById('chatButtonsSendBtn');
            if (btn) {
                btn.disabled = true;
                btn.textContent = 'Enviando...';
            }
            try {
                await enviarMensagemBotoesUazapi({
                    text: text,
                    choices: choices,
                    footerText: footerText,
                    imageButton: imageButton,
                    closeModal: true
                });
            } finally {
                if (btn) {
                    btn.disabled = false;
                    btn.textContent = 'Enviar';
                }
            }
        }
        window.sendChatButtonsMessage = sendChatButtonsMessage;

        /** Obtém ou cria contato vinculado à conversa (necessário para enviar template API Oficial). */
        async function resolveContatoIdForConversa(conversaIdNum, conversaRow) {
            if (!conversaRow) return null;

            let contatoId = conversaRow.contatoId != null ? conversaRow.contatoId : null;
            if (contatoId) return contatoId;

            const telefone = conversaRow.telefone;
            const contaId = conversaRow.contaId;
            if (!telefone || !contaId) return null;

            const { data: existing, error: findErr } = await supabase
                .from('SAAS_Contatos')
                .select('id')
                .eq('contaId', contaId)
                .eq('telefone', telefone)
                .maybeSingle();

            if (findErr) {
                console.warn('resolveContatoIdForConversa find:', findErr);
            }

            if (existing?.id) {
                contatoId = existing.id;
            } else {
                const nomeFallback = (currentContactName && String(currentContactName).trim())
                    ? String(currentContactName).trim()
                    : cleanPhoneNumber(telefone);

                const { data: inserted, error: insErr } = await supabase
                    .from('SAAS_Contatos')
                    .insert({
                        nome: nomeFallback,
                        telefone: telefone,
                        tipo: 'contato',
                        contaId: contaId,
                        variaveis: {}
                    })
                    .select('id')
                    .single();

                if (insErr) {
                    if (insErr.code === '23505') {
                        const { data: dup } = await supabase
                            .from('SAAS_Contatos')
                            .select('id')
                            .eq('contaId', contaId)
                            .eq('telefone', telefone)
                            .maybeSingle();
                        contatoId = dup?.id || null;
                    } else {
                        console.error('resolveContatoIdForConversa insert:', insErr);
                        return null;
                    }
                } else {
                    contatoId = inserted?.id || null;
                }
            }

            if (!contatoId) return null;

            const { error: linkErr } = await supabase
                .from('SAAS_Conversas_Agentes')
                .update({ contatoId: contatoId })
                .eq('id', conversaIdNum);

            if (linkErr) {
                console.warn('resolveContatoIdForConversa link:', linkErr);
            } else {
                currentConversationContatoId = contatoId;
            }

            return contatoId;
        }

        /** Variáveis {{n}} sem campo do contato (coluna variaveisCampos ou blob em componentes). */
        function listarVariaveisSemVinculoTemplateChat(templateData) {
            const componentsList = parseTemplateComponentes(templateData);
            const fontes = [
                parseTemplateVariaveisCampos(templateData && templateData.variaveisCampos),
                unwrapTemplateBlob(templateData && templateData.componentes).variaveisCampos || {}
            ];
            const vinculado = function (secao, idx) {
                return fontes.some(function (vc) {
                    const ref = vc && vc[secao] && typeof vc[secao] === 'object' ? vc[secao][idx] : null;
                    return ref != null && String(ref).trim() !== '';
                });
            };
            const indices = function (texto) {
                return Array.from(String(texto || '').matchAll(/\{\{(\d+)\}\}/g)).map(function (m) { return m[1]; });
            };
            const faltando = [];
            const body = getTemplateComponentByType(componentsList, 'BODY');
            indices(body && body.text).forEach(function (i) { if (!vinculado('body', i)) faltando.push('{{' + i + '}}'); });
            const header = getTemplateComponentByType(componentsList, 'HEADER');
            if (header && String(header.format || 'TEXT').toUpperCase() === 'TEXT') {
                indices(header.text).forEach(function (i) { if (!vinculado('header', i)) faltando.push('cabeçalho {{' + i + '}}'); });
            }
            const botoes = (getTemplateComponentByType(componentsList, 'BUTTONS') || {}).buttons || [];
            botoes.forEach(function (b, idx) {
                if (String(b && b.type || '').toUpperCase() !== 'URL' || !/\{\{\d+\}\}/.test(b.url || '')) return;
                const temCampo = fontes.some(function (vc) {
                    return (Array.isArray(vc && vc.buttons) ? vc.buttons : []).some(function (x) {
                        const ref = x && (x.campoPadrao != null ? x.campoPadrao : (x.fieldId != null ? x.fieldId : (x.idCampo != null ? x.idCampo : x.campoId)));
                        return Number(x && (x.index != null ? x.index : x.idx)) === idx && ref != null && String(ref).trim() !== '';
                    });
                });
                if (!temCampo) faltando.push('botão "' + (b.text || idx + 1) + '"');
            });
            return faltando;
        }

        async function sendChatTemplate() {
            if (!chatTemplateSelectedId) {
                showToast('Selecione um template.', 'info');
                return;
            }
            if (!currentConversationId) {
                showToast('Nenhuma conversa selecionada.', 'info');
                return;
            }

            const template = chatTemplatesCache.find(function (t) { return Number(t.id) === Number(chatTemplateSelectedId); });
            if (!template) {
                showToast('Template nao encontrado.', 'error');
                return;
            }

            const btn = document.getElementById('chatTemplateSendBtn');
            if (btn) {
                btn.disabled = true;
                btn.textContent = 'Enviando...';
            }

            try {
                let userIdFromTable = currentUserId;
                if (!userIdFromTable) {
                    userIdFromTable = await getUserIdFromAuth();
                    if (!userIdFromTable) {
                        showToast('Erro: usuário nao identificado.', 'error');
                        return;
                    }
                    currentUserId = userIdFromTable;
                }

                const conversaIdNum = parseInt(currentConversationId, 10);
                if (isNaN(conversaIdNum)) {
                    showToast('ID de conversa inválido.', 'error');
                    return;
                }

                const { data: { session } } = await supabase.auth.getSession();
                if (!session?.access_token) {
                    showToast('Sessão expirada. Faça login novamente.', 'error');
                    return;
                }

                const { data: conversaData, error: conversaError } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone, contatoId, contaId')
                    .eq('id', conversaIdNum)
                    .single();
                if (conversaError || !conversaData?.idConexao) {
                    showToast('Erro ao buscar dados da conversa.', 'error');
                    return;
                }

                const hasMsgs = await conversationHasMessages(conversaIdNum);
                if (!hasMsgs && !currentConversationValidado) {
                    const contatoIdVal = conversaData.contatoId != null ? conversaData.contatoId : currentConversationContatoId;
                    const preCheck = await ensureContactPhoneValidatedChat(userIdFromTable, {
                        contatoId: contatoIdVal,
                        telefone: conversaData.telefone,
                        conversaId: conversaIdNum
                    });
                    if (!preCheck.ok) {
                        showToast(preCheck.message, preCheck.toastType || 'error');
                        return;
                    }
                    if (preCheck.contatoId) conversaData.contatoId = preCheck.contatoId;
                    if (preCheck.telefoneJid) conversaData.telefone = preCheck.telefoneJid;
                    if (!preCheck.skipped) currentConversationValidado = true;
                    syncConversationPhoneDisplayInChat(preCheck.telefoneJid || conversaData.telefone);
                }

                const conexaoId = conversaData.idConexao;
                const contatoId = await resolveContatoIdForConversa(conversaIdNum, conversaData);

                if (!contatoId) {
                    showToast('Nao foi possível identificar o contato desta conversa.', 'error');
                    return;
                }

                let templateForRender = template;
                try {
                    const { data: freshTpl } = await supabase
                        .from('SAAS_Templates_Meta')
                        .select('id, nome, idioma, categoria, status, componentes, variaveisCampos, conexaoId')
                        .eq('id', template.id)
                        .maybeSingle();
                    if (freshTpl) templateForRender = hydrateTemplateRecord(freshTpl) || template;
                } catch (tplErr) {
                    console.warn('reload template:', tplErr);
                }

                const semVinculo = listarVariaveisSemVinculoTemplateChat(templateForRender);
                if (semVinculo.length) {
                    showToast('O template "' + (template.nome || '') + '" tem variável sem campo vinculado (' + semVinculo.join(', ') +
                        '). Vincule em Configurações > Templates API Oficial.', 'error');
                    return;
                }

                const contaIdForTemplate = conversaData.contaId || userIdFromTable;
                const previewText = await buildTemplateRenderedMessageText(templateForRender, contatoId, contaIdForTemplate);
                const now = new Date().toISOString();

                const { data: newMessage, error: insertError } = await supabase
                    .from('SAAS_Mensagens')
                    .insert({
                        contaId: userIdFromTable,
                        conexaoId: conexaoId,
                        conversaId: conversaIdNum,
                        mensagem: previewText,
                        tipoMensagem: 'template',
                        fromMe: true,
                        enviada: false,
                        apagada: false,
                        messageEvolutionId: null,
                        mensagemRespondida: null,
                        arquivoUrl: null,
                        created_at: now
                    })
                    .select()
                    .single();

                if (insertError || !newMessage) {
                    console.error('Erro ao criar mensagem de template:', insertError);
                    showToast('Erro ao registrar template. Tente novamente.', 'error');
                    return;
                }

                const webhookBody = {
                    idConexao: conexaoId,
                    idMensagem: newMessage.id,
                    idContato: contatoId,
                    templateId: template.id
                };

                // Falha (ex.: erro da Meta) marca a bolha com "Falha no envio" e mostra o motivo.
                const webhookRes = await acompanharEnvioChat([newMessage.id], () => fetch('__HUB_BACK_URL__/enviar-template', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(webhookBody)
                }));
                if (!webhookRes.ok) {
                    console.warn('Webhook enviar-template:', webhookRes.status);
                    closeChatTemplateModal();
                    void loadMessages(conversaIdNum);
                    return;
                }

                await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update({ ultimaMensagem: now })
                    .eq('id', conversaIdNum);

                closeChatTemplateModal();
                showToast('Template enviado.', 'success');
                void loadMessages(conversaIdNum);
            } catch (err) {
                if (err && err.message === 'STATUS_BLOQUEADO') return;
                console.error('sendChatTemplate:', err);
                showToast('Erro ao enviar template.', 'error');
            } finally {
                if (btn) {
                    btn.disabled = !chatTemplateSelectedId;
                    btn.textContent = 'Enviar template';
                }
            }
        }

        /**
         * Webhook unificado: texto (JSON) e mídia (multipart) via agente-no-whatsapp.
         * idMensagem já precisa existir em SAAS_Mensagens. A conexao decide Meta vs Evolution.
         */
        const AGENTE_WHATSAPP_WEBHOOK_URL = '__HUB_BACK_URL__/agente-no-whatsapp';

        function postAgenteWhatsappTexto({ idConexao, idMensagem, telefone, mensagem, mensagemRespondida }) {
            const body = {
                acao: 'enviarMensagem',
                idConexao: idConexao,
                idMensagem: idMensagem,
                telefone: telefone || '',
                mensagem: mensagem || ''
            };
            if (mensagemRespondida) body.mensagemRespondida = mensagemRespondida;
            return acompanharEnvioChat([idMensagem], () => fetch(AGENTE_WHATSAPP_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            }));
        }

        function buildAgenteWhatsappMidiaForm({ idConexao, idMensagem, telefone, type, file, fileName, caption, idMensagem2 }) {
            const form = new FormData();
            form.append('acao', 'enviarMidia');
            form.append('idConexao', String(idConexao));
            form.append('idMensagem', String(idMensagem));
            form.append('telefone', String(telefone || ''));
            form.append('type', String(type || 'documentMessage'));
            form.append('arquivo', file, fileName || (file && file.name) || 'arquivo');
            if (caption) form.append('caption', String(caption));
            if (idMensagem2 != null && idMensagem2 !== '') form.append('idMensagem2', String(idMensagem2));
            return form;
        }

        function postAgenteWhatsappMidia(form) {
            const ids = [form.get('idMensagem'), form.get('idMensagem2')];
            return acompanharEnvioChat(ids, () => fetch(AGENTE_WHATSAPP_WEBHOOK_URL, { method: 'POST', body: form }));
        }

        /*
         * Falha de envio visível para o atendente. O servidor já repete quedas transitórias da
         * Evolution/UazAPI; se mesmo assim falhar (ou a mensagem ficar pendente por mais de
         * ENVIO_PENDENTE_FALHA_MS), a bolha ganha borda vermelha e o botão "Reenviar".
         */
        const ENVIO_PENDENTE_FALHA_MS = 2 * 60 * 1000;
        const ENVIO_FALHOU_SVG = '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm-.75 3.75v5.5h1.5v-5.5h-1.5zM8 10.75a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';
        /** idMensagem -> função que repete o request original (só nesta sessão da tela). */
        const envioChatFalhou = new Map();

        async function acompanharEnvioChat(ids, enviar) {
            const idsValidos = ids.map((id) => (id == null ? '' : String(id))).filter((id) => /^\d+$/.test(id));
            try {
                const resp = await enviar();
                if (resp.ok || resp.status === 409) {
                    idsValidos.forEach(limparFalhaEnvioChat);
                } else {
                    let motivo = '';
                    try { motivo = (await resp.clone().json()).error || ''; } catch (_) { /* corpo não-JSON */ }
                    registrarFalhaEnvioChat(idsValidos, enviar, motivo || ('HTTP ' + resp.status));
                }
                return resp;
            } catch (err) {
                registrarFalhaEnvioChat(idsValidos, enviar, err && err.message);
                throw err;
            }
        }

        function registrarFalhaEnvioChat(ids, enviar, motivo) {
            if (!ids.length) return;
            ids.forEach((id) => envioChatFalhou.set(id, enviar));
            aplicarFalhasEnvioChat();
            showToast('Mensagem NÃO entregue ao WhatsApp' + (motivo ? ' (' + motivo + ')' : '') + '. Use "Reenviar" na mensagem.', 'error');
        }

        function limparFalhaEnvioChat(id) {
            envioChatFalhou.delete(String(id));
            document.querySelectorAll(`[data-message-id="${id}"], [data-real-message-id="${id}"]`).forEach((blk) => {
                blk.classList.remove('envio-falhou');
                blk.querySelectorAll('.message-envio-falhou, .message-status-icon.falhou').forEach((el) => el.remove());
            });
        }

        function idMensagemDoBloco(blk) {
            const id = blk.getAttribute('data-real-message-id') || blk.getAttribute('data-message-id') || '';
            return /^\d+$/.test(id) ? id : null;
        }

        /** Converte o relógio das mensagens que falharam (ou pendentes há muito tempo) no aviso de falha. */
        function aplicarFalhasEnvioChat() {
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;
            const agora = Date.now();
            messagesEl.querySelectorAll('.message.sent .message-status-icon.clock').forEach((icon) => {
                const blk = icon.closest('.message.sent');
                const id = blk && idMensagemDoBloco(blk);
                if (!id || blk.getAttribute('data-message-apagada') === '1') return;
                const criadoEm = Date.parse(blk.getAttribute('data-message-created-at') || '');
                const falhou = envioChatFalhou.has(id) ||
                    blk.getAttribute('data-message-meta-status') === 'failed' ||
                    (Number.isFinite(criadoEm) && agora - criadoEm > ENVIO_PENDENTE_FALHA_MS);
                if (!falhou) return;

                const erroMeta = blk.getAttribute('data-message-meta-erro') || '';
                icon.className = 'message-status-icon falhou';
                icon.innerHTML = ENVIO_FALHOU_SVG;
                icon.title = erroMeta ? 'Mensagem não enviada: ' + erroMeta : 'Mensagem não enviada';
                blk.classList.add('envio-falhou');
                const content = blk.querySelector('.message-content');
                if (content && !content.querySelector('.message-envio-falhou')) {
                    const aviso = document.createElement('div');
                    aviso.className = 'message-envio-falhou';
                    aviso.innerHTML = '<span>Falha no envio</span><button type="button">Reenviar</button>';
                    if (erroMeta) aviso.querySelector('span').title = erroMeta;
                    aviso.querySelector('button').addEventListener('click', (ev) => {
                        ev.stopPropagation();
                        void reenviarMensagemFalhou(id, ev.currentTarget);
                    });
                    content.appendChild(aviso);
                }
            });
        }

        async function reenviarMensagemFalhou(id, btn) {
            const botoes = Array.from(document.querySelectorAll(`[data-message-id="${id}"] .message-envio-falhou button, [data-real-message-id="${id}"] .message-envio-falhou button`));
            if (btn && !botoes.includes(btn)) botoes.push(btn);
            botoes.forEach((b) => { b.disabled = true; b.textContent = 'Reenviando...'; });
            const restaurar = () => botoes.forEach((b) => { b.disabled = false; b.textContent = 'Reenviar'; });

            try {
                let enviar = envioChatFalhou.get(id);
                if (!enviar) {
                    // Depois de recarregar a tela: o servidor reenvia a partir do que está salvo no banco.
                    const { data: row, error } = await supabase
                        .from('SAAS_Mensagens')
                        .select('conexaoId')
                        .eq('id', Number(id))
                        .maybeSingle();
                    if (error || !row || !row.conexaoId) throw new Error('Mensagem não encontrada.');
                    enviar = () => fetch(AGENTE_WHATSAPP_WEBHOOK_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ acao: 'reenviarMensagem', idConexao: row.conexaoId, idMensagem: Number(id) })
                    });
                }
                envioChatFalhou.delete(id);
                const resp = await acompanharEnvioChat([id], enviar);
                if (resp.ok) showToast('Mensagem reenviada.', 'success');
                else if (resp.status === 409) showToast('Essa mensagem já tinha sido enviada.', 'info');
                else restaurar();
            } catch (err) {
                restaurar();
                if (!envioChatFalhou.has(id)) showToast('Não foi possível reenviar: ' + (err && err.message ? err.message : 'erro desconhecido'), 'error');
            }
        }

        (function iniciarMonitorFalhasEnvioChat() {
            let agendado = false;
            const agendar = () => {
                if (agendado) return;
                agendado = true;
                requestAnimationFrame(() => { agendado = false; aplicarFalhasEnvioChat(); });
            };
            const iniciar = () => {
                const messagesEl = document.getElementById('chatMessages');
                if (messagesEl) new MutationObserver(agendar).observe(messagesEl, { childList: true, subtree: true });
                setInterval(agendar, 30000);
                agendar();
            };
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
            else iniciar();
        })();

        /**
         * Envia uma mensagem na conversa atual
         * Integração com Supabase - Tabela SAAS_Mensagens
         */
        async function sendMessage() {
            if (guardApiOficialWindowBlocked()) return;
            const input = document.getElementById('messageInput');
            let messageText = input?.value.trim();

            if (!messageText) {
                console.warn('⚠️ Mensagem vazia');
                return;
            }

            if (!currentConversationId) {
                console.warn('⚠️ Nenhuma conversa selecionada');
                return;
            }

            // Assinatura: incluir nome do usuário no formato *Nome* + enter + mensagem
            if (signatureActive) {
                const userName = await getCurrentUserName();
                messageText = `*${userName}*\n\n${messageText}`;
            }

            // Obter contaId da tabela SAAS_Usuarios (nao o auth_user_id)
            let userIdFromTable;
            try {
                userIdFromTable = await getUserIdFromAuth();
            } catch (error) {
                if (error.message === 'STATUS_BLOQUEADO') {
                    return; // Ja foi redirecionado
                }
                throw error;
            }
            if (!userIdFromTable) {
                console.warn('⚠️ UserId nao encontrado na tabela SAAS_Usuarios');
                showToast('Erro: usuário nao identificado. Faça login novamente.', 'error');
                return;
            }
            
            currentUserId = userIdFromTable;

            console.log(`📤 Enviando mensagem: "${messageText}" para conversa ${currentConversationId}`);

            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) {
                console.error('❌ Elemento chatMessages nao encontrado');
                return;
            }

            // Buscar informacoes da conversa para obter conexaoId
            try {
                const conversaIdNum = parseInt(currentConversationId);
                if (isNaN(conversaIdNum)) {
                    console.error('❌ ID de conversa inválido:', currentConversationId);
                    showToast('Erro: ID de conversa inválido.', 'error');
                    return;
                }

                // Guard: Verificar sessão antes de SELECT
                const { data: { session } } = await supabase.auth.getSession();
                if (!session || !session.access_token) {
                    console.error('❌ Sem sessão/JWT - faça login novamente');
                    showToast('Sem sessão/JWT - faça login novamente', 'error');
                    return;
                }
                
                // RLS deve filtrar automaticamente por auth.uid()
                const { data: conversaData, error: conversaError } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone, contatoId')
                    .eq('id', conversaIdNum)
                    .single();

                if (conversaError || !conversaData) {
                    console.error('❌ Erro ao buscar conversa:', conversaError);
                    showToast('Erro ao enviar mensagem. Conversa nao encontrada.', 'error');
                    return;
                }

                const conexaoId = conversaData.idConexao;
                let telefone = conversaData.telefone;
                if (!conexaoId) {
                    console.error('❌ Conexao nao encontrada na conversa');
                    showToast('Erro: conversa sem conexao associada.', 'error');
                    return;
                }

                const hasMsgs = await conversationHasMessages(conversaIdNum);
                if (!hasMsgs && !currentConversationValidado) {
                    const contatoIdVal = conversaData.contatoId != null ? conversaData.contatoId : currentConversationContatoId;
                    const preCheck = await ensureContactPhoneValidatedChat(userIdFromTable, {
                        contatoId: contatoIdVal,
                        telefone: telefone,
                        conversaId: conversaIdNum
                    });
                    if (!preCheck.ok) {
                        showToast(preCheck.message, preCheck.toastType || 'error');
                        return;
                    }
                    telefone = preCheck.telefoneJid || telefone;
                    if (preCheck.contatoId) currentConversationContatoId = preCheck.contatoId;
                    if (!preCheck.skipped) currentConversationValidado = true;
                    syncConversationPhoneDisplayInChat(preCheck.telefoneJid || telefone);
                }

                // Buscar dados da conexao (instanceName e Apikey)
                const { data: conexaoData, error: conexaoDataError } = await supabase
                    .from('SAAS_Conexões')
                    .select('instanceName, Apikey')
                    .eq('id', conexaoId)
                    .single();

                if (conexaoDataError || !conexaoData) {
                    console.error('❌ Erro ao buscar dados da conexao:', conexaoDataError);
                    showToast('Erro: nao foi possível obter dados da conexao.', 'error');
                    return;
                }

                const instanceName = conexaoData.instanceName;
                const apikey = conexaoData.Apikey;

                // Adicionar mensagem à UI imediatamente (otimista)
                // Usaremos um ID temporário que será substituído pelo ID real do banco
                const now = new Date().toISOString();
                const tempMessageId = `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message sent';
                messageDiv.setAttribute('data-message-id', tempMessageId);  // ID temporário
                messageDiv.style.position = 'relative';
                messageDiv.setAttribute('data-message-created-at', now);
                messageDiv.setAttribute('data-message-tipo', 'conversation');
                messageDiv.setAttribute('data-message-enviada', '0');
                messageDiv.setAttribute('data-message-apagada', '0');
                // Ícone de relógio (enviada: false inicialmente) – estrutura igual à das mensagens carregadas
                const clockIcon = '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>';
                const optimisticReplyPreview = (replyingToMessageId && replyingToPreviewAuthor != null && replyingToPreviewText != null)
                    ? `<div class="message-reply-preview" data-reply-to-evolution-id="${escapeHtml(String(replyingToMessageId))}" role="button" tabindex="0" title="Ir para a mensagem"><div class="message-reply-preview-author">${escapeHtml(replyingToPreviewAuthor)}</div><div class="message-reply-preview-text">${escapeHtml(replyingToPreviewText)}</div></div>`
                    : '';
            messageDiv.innerHTML = `
                <div class="message-avatar">${getSentMessageAvatarHtml({})}</div>
                <div class="message-content">
                        ${optimisticReplyPreview}
                        <div class="message-content-inner">
                            <span class="message-leading-options">
                            <button class="message-options-btn" onclick="showMessageOptions(event, '${tempMessageId}', '${escapeForInlineJsSingleQuoted(messageText.substring(0, 50))}')" title="Opcoes">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path>
                                </svg>
                            </button>
                            </span>
                            <span class="message-body-block"><span class="message-text">${formatMessageTextHtml(messageText)}</span></span>
                            <span class="message-trailing-meta">
                            <span class="message-time">${formatMessageTime(now)}</span>
                            <span class="message-status-icon clock">${clockIcon}</span>
                            </span>
                </div>
                    </div>
                    <div class="message-options-menu" id="messageOptions-${tempMessageId}"></div>
            `;
            appendDateDividerIfNeeded(messagesEl, now);
            messagesEl.appendChild(messageDiv);
            scheduleChatFloatingDateChipUpdate();

            // Limpar input
            if (input) {
                input.value = '';
            }

                messagesEl.scrollTop = messagesEl.scrollHeight;

                // Guard: Verificar sessão antes de INSERT
                // Reutilizar a sessão ja verificada anteriormente (linha 1797)
                if (!session || !session.access_token) {
                    console.error('❌ Sem sessão/JWT - faça login novamente');
                    messageDiv.remove();
                    showToast('Sem sessão/JWT - faça login novamente', 'error');
                    return;
                }
                
                // 1. Primeiro: Criar mensagem na tabela SAAS_Mensagens
                const { data: newMessage, error: insertError } = await supabase
                    .from('SAAS_Mensagens')
                    .insert({
                        contaId: currentUserId,
                        conexaoId: conexaoId,
                        conversaId: conversaIdNum,
                        mensagem: messageText,
                        tipoMensagem: 'conversation',  // 'conversation' para texto
                        fromMe: true,
                        enviada: false,  // false conforme solicitado
                        apagada: false,
                        messageEvolutionId: null,  // null conforme solicitado
                        mensagemRespondida: replyingToMessageId || null,  // null normalmente, ou id da mensagem se estiver respondendo
                        arquivoUrl: null,  // null para mensagens de texto
                        created_at: now
                    })
                    .select()
                    .single();

                if (insertError) {
                    console.error('❌ Erro ao criar mensagem no banco:', insertError);
                    // Remover mensagem otimista da UI
                    messageDiv.remove();
                    showToast('Erro ao criar mensagem. Tente novamente.', 'error');
                    return;
                }

                console.log('✅ Mensagem criada no banco:', newMessage.id);

                // Atualizar a mensagem otimista com o ID real do banco
                // Isso evita que o Realtime adicione a mensagem novamente
                if (messageDiv) {
                    const realMessageId = newMessage.id.toString();
                    messageDiv.setAttribute('data-message-id', realMessageId);
                    const crAt = getMensagemCreatedAt(newMessage) || now;
                    messageDiv.setAttribute('data-message-created-at', crAt);
                    messageDiv.setAttribute('data-message-tipo', 'conversation');
                    const envReal = newMessage.enviada === true || newMessage.enviada === 'true' || newMessage.enviada === 1;
                    messageDiv.setAttribute('data-message-enviada', envReal ? '1' : '0');
                    if (newMessage.messageEvolutionId) {
                        messageDiv.setAttribute('data-message-evolution-id', String(newMessage.messageEvolutionId));
                    }
                    messageDiv.setAttribute('data-message-apagada', '0');
                    // Atualizar o ID do menu de opcoes também
                    const oldMenuId = messageDiv.querySelector('.message-options-menu');
                    if (oldMenuId) {
                        oldMenuId.id = `messageOptions-${realMessageId}`;
                    }
                    // Atualizar o onclick do botao de opcoes
                    const optionsBtn = messageDiv.querySelector('.message-options-btn');
                    if (optionsBtn) {
                        optionsBtn.setAttribute('onclick', `showMessageOptions(event, ${realMessageId}, '${escapeForInlineJsSingleQuoted(messageText.substring(0, 50))}')`);
                    }
                    console.log('✅ Mensagem otimista atualizada com ID real:', newMessage.id);
                }

                // 2. Depois: Fazer requisição POST para o webhook (sem aguardar resposta)
                // Salvar mensagemRespondida antes de limpar
                const mensagemRespondidaValue = replyingToMessageId;
                
                // Limpar resposta imediatamente após criar a mensagem no banco
                if (replyingToMessageId) {
                    replyingToMessageId = null;
                    replyingToPreviewAuthor = null;
                    replyingToPreviewText = null;
                    // Remover indicador visual de resposta na UI
                    const replyPreview = document.getElementById('replyPreview');
                    if (replyPreview) {
                        replyPreview.classList.remove('show');
                    }
                    console.log('✅ Preview de resposta removido imediatamente após envio');
                }
                
                const webhookBody = {
                    idConexao: conexaoId,
                    idMensagem: newMessage.id,
                    telefone: telefone,
                    mensagem: messageText
                };
                
                // Adicionar mensagemRespondida se estava respondendo uma mensagem
                if (mensagemRespondidaValue) {
                    webhookBody.mensagemRespondida = mensagemRespondidaValue;
                }
                
                // Enviar webhook de forma assíncrona (nao aguardar resposta)
                postAgenteWhatsappTexto(webhookBody).then(response => {
                    if (!response.ok) {
                        console.warn('⚠️ Webhook retornou erro:', response.status);
                    } else {
                        console.log('✅ Mensagem enviada via webhook (resposta recebida)');
                    }
                }).catch(webhookError => {
                    console.error('❌ Erro na requisição do webhook:', webhookError);
                    console.warn('⚠️ Mensagem criada no banco mas erro ao chamar webhook');
                });

                // Atualizar última mensagem e pausado/status conforme agente (pausarAtendimento)
                const updateConv = { ultimaMensagem: now };
                const { data: agenteData } = await supabase
                    .from('SAAS_AgentesIA')
                    .select('id, pausarAtendimento')
                    .eq('conexaoId', conexaoId)
                    .limit(1)
                    .maybeSingle();

                if (!agenteData) {
                    // Agente nulo: pausado = true, status = Aberto
                    updateConv.pausado = true;
                    updateConv.statusAtendimento = 'Aberto';
                } else if (agenteData.pausarAtendimento === true) {
                    // Agente existe e pausarAtendimento true: pausado = true, status = Aberto
                    updateConv.pausado = true;
                    updateConv.statusAtendimento = 'Aberto';
                } else {
                    // Agente existe e pausarAtendimento nao é true: só pausado = false (mantém statusAtendimento)
                    updateConv.pausado = false;
                }

                if (!session || !session.access_token) {
                    console.error('❌ Sem sessão/JWT - faça login novamente');
                    showToast('Sem sessão/JWT - faça login novamente', 'error');
                    return;
                }

                await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update(updateConv)
                    .eq('id', conversaIdNum);

                // Atualizar preview na lista de conversas
            const convItem = document.querySelector(`[data-conversation-id="${currentConversationId}"]`);
            if (convItem) {
                const time = convItem.querySelector('.conversation-time');
                updateConversationListPreview(convItem, { texto: messageText, tipoMensagem: 'conversation', fromMe: true });
                if (time) time.textContent = 'Agora';
            }

                console.log('✅ Mensagem enviada com sucesso!');

            } catch (error) {
                console.error('❌ Erro ao enviar mensagem:', error);
                showToast('Erro ao enviar mensagem. Tente novamente.', 'error');
            }
        }

        /**
         * Manipula a tecla Enter para enviar mensagem
         * Shift+Enter permite quebrar linha
         * @param {KeyboardEvent} event - Evento do teclado
         */
        function handleKeyPress(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
            }
        }

        function autoResizeMessageInput() {
            const input = document.getElementById('messageInput');
            if (!input) return;
            const styles = window.getComputedStyle(input);
            const lineHeight = parseFloat(styles.lineHeight) || 20;
            const paddingTop = parseFloat(styles.paddingTop) || 0;
            const paddingBottom = parseFloat(styles.paddingBottom) || 0;
            const maxHeight = (lineHeight * 4) + paddingTop + paddingBottom;
            input.style.height = 'auto';
            const desired = input.scrollHeight;
            if (desired > maxHeight) {
                input.style.height = maxHeight + 'px';
                input.style.overflowY = 'auto';
            } else {
                input.style.height = desired + 'px';
                input.style.overflowY = 'hidden';
            }
        }
        window.autoResizeMessageInput = autoResizeMessageInput;

        /**
         * Insere texto na posição do cursor do textarea (emojis, atalhos, etc.).
         */
        function insertTextAtCursor(textarea, text) {
            if (!textarea || text == null || text === '') return;
            const start = textarea.selectionStart ?? textarea.value.length;
            const end = textarea.selectionEnd ?? textarea.value.length;
            const before = textarea.value.substring(0, start);
            const after = textarea.value.substring(end);
            textarea.value = before + text + after;
            const pos = start + text.length;
            textarea.selectionStart = textarea.selectionEnd = pos;
            textarea.focus();
            if (typeof autoResizeMessageInput === 'function') autoResizeMessageInput();
        }

        function closeEmojiPickerPanel() {
            const panel = document.getElementById('emojiPickerPanel');
            const btn = document.getElementById('emojiPickerButton');
            if (panel) panel.classList.remove('show');
            if (btn) {
                btn.classList.remove('active');
                btn.setAttribute('aria-expanded', 'false');
            }
        }

        function openEmojiPickerPanel() {
            const panel = document.getElementById('emojiPickerPanel');
            const btn = document.getElementById('emojiPickerButton');
            if (!panel) return;
            panel.classList.add('show');
            if (btn) {
                btn.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        }

        function syncMediaSignatureOptionLabel() {
            const opt = document.getElementById('mediaOptionSignature');
            if (!opt) return;
            const span = opt.querySelector('span');
            if (span) span.textContent = signatureActive ? 'Assinatura (ligada)' : 'Assinatura';
        }

        /**
         * Anexa listeners aos botões do gravador de áudio (chamado após selectConversation)
         */
        function setupAudioRecorderListeners() {
            const micBtn = document.getElementById('micButton');
            const pauseBtn = document.getElementById('audioRecorderPause');
            const cancelBtn = document.getElementById('audioRecorderCancel');
            const sendBtn = document.getElementById('audioRecorderSend');
            if (micBtn) micBtn.addEventListener('click', startAudioRecording);
            if (pauseBtn) pauseBtn.addEventListener('click', toggleAudioRecorderPause);
            if (cancelBtn) cancelBtn.addEventListener('click', cancelAudioRecording);
            if (sendBtn) sendBtn.addEventListener('click', sendAudioRecording);
        }

        /**
         * Anexa listeners ao botao de adicionar mídia e opcoes
         */
        function setupMediaMenuListeners() {
            const addMediaBtn = document.getElementById('addMediaButton');
            const mediaMenu = document.getElementById('mediaOptionsMenu');
            const mediaOptions = document.querySelectorAll('.media-option-item');
            const fileInput = document.getElementById('mediaFileInput');

            if (!addMediaBtn || !mediaMenu || !fileInput) return;

            // Toggle menu ao clicar no botao +
            addMediaBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeEmojiPickerPanel();
                const quickRepliesMenu = document.getElementById('quickRepliesMenu');
                if (quickRepliesMenu) quickRepliesMenu.classList.remove('show');
                if (apiOficialWindowBlocked) {
                    openChatTemplateModal();
                    return;
                }
                syncMediaSignatureOptionLabel();
                mediaMenu.classList.toggle('show');
            });

            // Fechar menu ao clicar fora
            document.addEventListener('click', (e) => {
                if (!mediaMenu.contains(e.target) && !addMediaBtn.contains(e.target)) {
                    mediaMenu.classList.remove('show');
                }
            });

            // Ao clicar em uma opcao de mídia
            mediaOptions.forEach(option => {
                option.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const mediaType = option.getAttribute('data-media-type');
                    if (mediaType === 'template') {
                        mediaMenu.classList.remove('show');
                        openChatTemplateModal();
                        return;
                    }
                    if (mediaType === 'buttons') {
                        mediaMenu.classList.remove('show');
                        openChatButtonsModal();
                        return;
                    }
                    if (mediaType === 'quick-reply') {
                        mediaMenu.classList.remove('show');
                        openQuickRepliesMenu('', false);
                        return;
                    }
                    if (mediaType === 'emoji') {
                        mediaMenu.classList.remove('show');
                        openEmojiPickerPanel();
                        return;
                    }
                    if (mediaType === 'signature') {
                        mediaMenu.classList.remove('show');
                        toggleSignature();
                        syncMediaSignatureOptionLabel();
                        return;
                    }
                    if (guardApiOficialWindowBlocked()) {
                        mediaMenu.classList.remove('show');
                        return;
                    }
                    fileInput.setAttribute('data-media-type', mediaType);
                    fileInput.multiple = mediaType === 'audio' ? false : true;
                    
                    // Definir accept baseado no tipo
                    if (mediaType === 'image') {
                        fileInput.accept = 'image/*';
                    } else if (mediaType === 'video') {
                        fileInput.accept = 'video/*';
                    } else if (mediaType === 'document') {
                        fileInput.accept = '*/*';
                    } else if (mediaType === 'audio') {
                        fileInput.accept = 'audio/*';
                    }
                    
                    fileInput.click();
                    mediaMenu.classList.remove('show');
                });
            });

            // Ao selecionar arquivo (se for áudio, usar preview de áudio mesmo que tenha escolhido documento)
            fileInput.addEventListener('change', async (e) => {
                const selectedFiles = Array.from(e.target.files || []);
                if (!selectedFiles.length) return;

                let mediaType = fileInput.getAttribute('data-media-type');
                if (selectedFiles[0].type && selectedFiles[0].type.startsWith('audio/')) mediaType = 'audio';

                // Para imagem/vídeo/documento: permite envio em lote (ate 5), 1 requisição por arquivo.
                if (mediaType !== 'audio' && selectedFiles.length > 1) {
                    const limited = selectedFiles.slice(0, 5);
                    if (selectedFiles.length > 5) {
                        if (typeof showToast === 'function') showToast('Limite de 5 mídias por envio. Enviando as 5 primeiras.', 'info');
                        else showToast('Limite de 5 mídias por envio. Enviando as 5 primeiras.', 'info');
                    }
                    await sendMultipleMediaFiles(limited, mediaType);
                } else {
                    const file = selectedFiles[0];
                    showMediaPreview(file, mediaType);
                }
                
                // Limpar input
                fileInput.value = '';
            });

            setupPasteImageListeners();
        }

        /**
         * Ctrl+V de imagem no campo de mensagem abre o preview de envio (igual ao WhatsApp).
         * O texto que já estava digitado vira a legenda; Enter na legenda envia, Shift+Enter quebra linha.
         */
        function setupPasteImageListeners() {
            const messageInput = document.getElementById('messageInput');
            const captionEl = document.getElementById('mediaPreviewCaption');

            if (messageInput && !messageInput.dataset.pasteImageBound) {
                messageInput.dataset.pasteImageBound = '1';
                messageInput.addEventListener('paste', async (e) => {
                    const items = Array.from((e.clipboardData && e.clipboardData.items) || []);
                    const images = items
                        .filter((item) => item.kind === 'file' && (item.type || '').startsWith('image/'))
                        .map((item) => item.getAsFile())
                        .filter(Boolean);
                    if (!images.length) return; // texto comum: deixa colar normalmente

                    e.preventDefault();
                    if (apiOficialWindowBlocked) {
                        guardApiOficialWindowBlocked();
                        return;
                    }

                    const ext = (t) => ((t || '').split('/')[1] || 'png').replace('jpeg', 'jpg');
                    const files = images.map((f, i) => new File(
                        [f],
                        `imagem-colada-${Date.now()}${images.length > 1 ? '-' + (i + 1) : ''}.${ext(f.type)}`,
                        { type: f.type || 'image/png' }
                    ));

                    if (files.length > 1) {
                        await sendMultipleMediaFiles(files.slice(0, 5), 'image');
                        return;
                    }

                    const textoDigitado = messageInput.value || '';
                    showMediaPreview(files[0], 'image');
                    if (captionEl) {
                        captionEl.value = textoDigitado;
                        setTimeout(() => {
                            captionEl.focus();
                            captionEl.setSelectionRange(captionEl.value.length, captionEl.value.length);
                        }, 30);
                    }
                });
            }

            if (captionEl && !captionEl.dataset.enterSendBound) {
                captionEl.dataset.enterSendBound = '1';
                captionEl.addEventListener('keydown', (e) => {
                    if (e.isComposing) return;
                    if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        confirmSendMedia();
                    } else if (e.key === 'Escape') {
                        e.preventDefault();
                        closeMediaPreview();
                        if (messageInput) messageInput.focus();
                    }
                });
            }
        }

        /** Cache das respostas rápidas (carregado só ao abrir o menu) */
        let respostasRapidasCache = null;

        /**
         * Carrega respostas rápidas do Supabase (SAAS_Resposta_Rapidas) para o usuário atual.
         * Só consulta quando chamado (ao abrir menu por botao / ou ao digitar /).
         */
        async function loadRespostasRapidasFromSupabase() {
            const contaId = await getUserIdFromAuth();
            if (!contaId) return [];
            const { data, error } = await supabase
                .from('SAAS_Resposta_Rapidas')
                .select('id, nome, atalho, texto, arquivo, tipoMedia, rodape, botoes, "imagemBotao"')
                .eq('contaId', contaId);
            if (error) {
                const fallback = await supabase
                    .from('SAAS_Resposta_Rapidas')
                    .select('id, nome, atalho, texto, arquivo, tipoMedia')
                    .eq('contaId', contaId);
                if (fallback.error) {
                    console.warn('Erro ao carregar respostas rápidas:', error);
                    return [];
                }
                return fallback.data || [];
            }
            return data || [];
        }

        /**
         * Abre o menu de respostas rápidas, carregando do Supabase na primeira vez.
         * @param {string} filter - Texto para filtrar (atalho/nome); vazio = mostrar todas.
         * @param {boolean} fromInput - Se abriu digitando "/" no input (para ao selecionar substituir "/" + filter).
         */
        async function openQuickRepliesMenu(filter, fromInput) {
            const menu = document.getElementById('quickRepliesMenu');
            const listEl = document.getElementById('quickRepliesList');
            const mediaMenu = document.getElementById('mediaOptionsMenu');
            if (!menu || !listEl) return;
            if (mediaMenu) mediaMenu.classList.remove('show');

            if (respostasRapidasCache === null) {
                respostasRapidasCache = await loadRespostasRapidasFromSupabase();
            }

            const f = (typeof filter === 'string' ? filter : '').trim().toLowerCase();
            const filtered = f
                ? respostasRapidasCache.filter(r => {
                    const at = (r.atalho || '').toLowerCase();
                    const no = (r.nome || '').toLowerCase();
                    return at.includes(f) || no.includes(f);
                })
                : respostasRapidasCache;

            listEl.innerHTML = '';
            if (filtered.length === 0) {
                listEl.innerHTML = '<div class="quick-replies-empty">Nenhuma resposta rápida encontrada.</div>';
            } else {
                filtered.forEach(r => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'quick-reply-item';
                    btn.textContent = (r.atalho || '') + ' - ' + (r.nome || 'Sem nome');
                    btn.dataset.texto = r.texto || '';
                    btn.dataset.fromInput = fromInput ? '1' : '0';
                    btn.dataset.arquivo = r.arquivo || '';
                    btn.dataset.tipoMedia = r.tipoMedia || '';
                    btn.dataset.rodape = r.rodape || '';
                    btn.dataset.imagemBotao = r.imagemBotao || '';
                    btn.dataset.botoes = typeof r.botoes === 'string' ? r.botoes : JSON.stringify(r.botoes || []);
                    if (r.botoes && (Array.isArray(r.botoes) ? r.botoes.length : String(r.botoes).length > 2)) {
                        btn.textContent += ' • botões';
                    }
                    listEl.appendChild(btn);
                });
            }
            menu.classList.add('show');
        }

        function normalizeQuickReplyVarKey(name) {
            return String(name || '').trim().toLowerCase().replace(/\s+/g, '_');
        }

        function formatQuickReplyCampoValor(tipo, valor) {
            if (valor == null || String(valor).trim() === '') return '';
            const formatted = formatChatCustomFieldValorExibicao(tipo, valor);
            return formatted === '—' ? '' : formatted;
        }

        /**
         * Troca [nome], [telefone] e [campo_personalizado] pelos valores do contato atual.
         */
        async function resolverVariaveisRespostaRapida(texto) {
            const raw = texto != null ? String(texto) : '';
            if (!/\[[^\]]+\]/.test(raw)) return raw;

            const valores = Object.create(null);
            valores.nome = (currentConversationSavedContactName || currentContactName || '').trim();
            valores.telefone = String(currentConversationPhone || '').replace(/@s\.whatsapp\.net/gi, '').trim();

            const contatoId = currentConversationContatoId;
            let contaId = currentUserId;
            if (!contaId) {
                try { contaId = await getUserIdFromAuth(); } catch (_) { contaId = null; }
            }

            if (contatoId && contaId && typeof supabase !== 'undefined' && supabase) {
                try {
                    const [{ data: campos, error: e1 }, { data: vals, error: e2 }] = await Promise.all([
                        supabase.from('SAAS_Campos_Personalizados').select('id, nome, tipo').eq('contaId', contaId),
                        supabase.from('SAAS_Valores_Campos_Personalizados').select('idCampo, valor').eq('idContato', contatoId).eq('contaId', contaId)
                    ]);
                    if (e1) throw e1;
                    if (e2) throw e2;
                    const valByCampo = Object.create(null);
                    (vals || []).forEach((v) => { valByCampo[Number(v.idCampo)] = v.valor; });
                    (campos || []).forEach((cp) => {
                        const key = normalizeQuickReplyVarKey(cp.nome);
                        if (!key || key === 'nome' || key === 'telefone') return;
                        valores[key] = formatQuickReplyCampoValor(cp.tipo, valByCampo[Number(cp.id)]);
                    });
                } catch (e) {
                    console.warn('Variáveis da resposta rápida:', e);
                }
            }

            return raw.replace(/\[([^\]]+)\]/g, (match, token) => {
                const key = normalizeQuickReplyVarKey(token);
                if (Object.prototype.hasOwnProperty.call(valores, key)) {
                    return valores[key] != null ? String(valores[key]) : '';
                }
                return match;
            });
        }

        /**
         * Coloca só o texto no input (usado quando nao tem mídia ou quando o carregamento da mídia falha).
         */
        function setQuickReplyTextInInput(texto, fromInput) {
            const messageInput = document.getElementById('messageInput');
            if (!messageInput) return;
            const isFromInput = fromInput === true || fromInput === '1';
            if (isFromInput) {
                const val = messageInput.value;
                const slashIdx = val.indexOf('/');
                if (slashIdx !== -1) {
                    let endIdx = slashIdx + 1;
                    while (endIdx < val.length && val[endIdx] !== ' ') endIdx++;
                    messageInput.value = val.substring(0, slashIdx) + texto + val.substring(endIdx);
                } else {
                    messageInput.value = texto;
                }
            } else {
                messageInput.value = texto;
            }
            autoResizeMessageInput();
            messageInput.focus();
        }

        /**
         * Aplica a selecao de uma resposta rápida: se tiver mídia, abre o preview com legenda;
         * senao coloca só o texto no input.
         */
        function parseQuickReplyBotoesChoices(raw) {
            if (!raw) return [];
            let arr = raw;
            if (typeof raw === 'string') {
                try { arr = JSON.parse(raw); } catch (_) { return []; }
            }
            if (!Array.isArray(arr)) return [];
            return arr.map(function (b) {
                if (!b) return '';
                if (typeof b === 'string') return b.trim();
                const titulo = String(b.titulo || b.title || '').trim();
                let valor = String(b.valor || b.value || b.id || '').trim();
                const tipo = String(b.tipo || b.type || '').trim().toLowerCase();
                if (!titulo || !valor) return '';
                if ((tipo === 'ligacao' || tipo === 'call' || tipo === 'ligar') && !/^call:/i.test(valor)) {
                    const digits = valor.replace(/[^\d+]/g, '');
                    valor = 'call:' + (digits.charAt(0) === '+' ? digits : digits);
                }
                if ((tipo === 'link' || tipo === 'url') && !/^https?:\/\//i.test(valor) && !/^url:/i.test(valor)) {
                    valor = 'url:' + valor;
                }
                return titulo + '|' + valor;
            }).filter(Boolean);
        }

        async function applyQuickReplySelection(texto, fromInput, arquivo, tipoMedia, botoesRaw, rodape, imagemBotao) {
            closeQuickRepliesMenu();
            texto = await resolverVariaveisRespostaRapida(texto);
            rodape = rodape ? await resolverVariaveisRespostaRapida(String(rodape)) : '';
            const choices = parseQuickReplyBotoesChoices(botoesRaw);
            if (choices.length) {
                if (!texto) {
                    showToast('Esta resposta rápida precisa de texto para enviar os botões.', 'info');
                    return;
                }
                let choicesToSend = choices;
                if (currentConversationApiOficial) {
                    choicesToSend = filterReplyOnlyChatButtonChoices(choices);
                    if (!choicesToSend.length) {
                        showToast('Esta resposta rápida só tem botões de link/ligação. Na API Oficial use botões de resposta.', 'info');
                        return;
                    }
                    if (choicesToSend.length < choices.length) {
                        showToast('Na API Oficial só botões de resposta são enviados (link/ligação ignorados).', 'info');
                    }
                }
                await enviarMensagemBotoesUazapi({
                    text: texto,
                    choices: choicesToSend,
                    footerText: rodape,
                    imageButton: currentConversationApiOficial ? '' : (imagemBotao || ''),
                    closeModal: false
                });
                return;
            }
            arquivo = (arquivo != null) ? String(arquivo).trim() : '';
            tipoMedia = (tipoMedia != null) ? String(tipoMedia).trim().toLowerCase() : '';
            if (tipoMedia === 'imagem') tipoMedia = 'image';
            if (tipoMedia === 'documento') tipoMedia = 'document';
            if (!arquivo || !tipoMedia) {
                setQuickReplyTextInInput(texto, fromInput);
                return;
            }
            try {
                let file;
                if (arquivo.startsWith('data:')) {
                    const res = await fetch(arquivo);
                    const blob = await res.blob();
                    const ext = tipoMedia === 'image' ? 'jpg' : tipoMedia === 'video' ? 'mp4' : 'pdf';
                    file = new File([blob], 'resposta-rapida.' + ext, { type: blob.type || 'application/octet-stream' });
                } else {
                    const res = await fetch(arquivo);
                    if (!res.ok) throw new Error('Falha ao carregar mídia');
                    const blob = await res.blob();
                    const name = (arquivo.split('/').pop() || 'arquivo').split('?')[0] || 'resposta-rapida';
                    file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
                }
                const overlay = document.getElementById('mediaPreviewOverlay');
                const captionEl = document.getElementById('mediaPreviewCaption');
                if (!overlay) {
                    setQuickReplyTextInInput(texto, fromInput);
                    return;
                }
                showMediaPreview(file, tipoMedia);
                if (captionEl) captionEl.value = texto;
            } catch (err) {
                console.warn('Erro ao carregar mídia da resposta rápida:', err);
                setQuickReplyTextInInput(texto, fromInput);
            }
        }

        /**
         * Fecha o menu de respostas rápidas.
         */
        function closeQuickRepliesMenu() {
            const menu = document.getElementById('quickRepliesMenu');
            if (menu) menu.classList.remove('show');
        }

        /**
         * Anexa listeners ao botao / e ao input para respostas rápidas.
         */
        function setupQuickRepliesListeners() {
            const quickRepliesBtn = document.getElementById('quickRepliesButton');
            const quickRepliesMenu = document.getElementById('quickRepliesMenu');
            const quickRepliesList = document.getElementById('quickRepliesList');
            const messageInput = document.getElementById('messageInput');

            if (!quickRepliesBtn || !quickRepliesMenu || !quickRepliesList) return;

            // Abrir ao clicar no botao /
            quickRepliesBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeEmojiPickerPanel();
                const mediaMenu = document.getElementById('mediaOptionsMenu');
                if (mediaMenu) mediaMenu.classList.remove('show');
                openQuickRepliesMenu('', false);
            });

            // Fechar ao clicar fora
            document.addEventListener('click', (e) => {
                if (!quickRepliesMenu.contains(e.target) && !quickRepliesBtn.contains(e.target)) {
                    closeQuickRepliesMenu();
                }
            });

            // Fechar com Escape; Tab coloca o texto do primeiro item no input (como se tivesse clicado)
            document.addEventListener('keydown', (e) => {
                if (!quickRepliesMenu.classList.contains('show')) return;
                if (e.key === 'Escape') {
                    closeQuickRepliesMenu();
                    return;
                }
                if (e.key === 'Tab') {
                    const first = quickRepliesList.querySelector('.quick-reply-item');
                    if (first) {
                        e.preventDefault();
                        applyQuickReplySelection(
                            first.dataset.texto || '',
                            first.dataset.fromInput === '1',
                            first.dataset.arquivo || '',
                            first.dataset.tipoMedia || '',
                            first.dataset.botoes || '',
                            first.dataset.rodape || '',
                            first.dataset.imagemBotao || ''
                        ).catch(function (err) { console.warn('Resposta rápida (Tab):', err); });
                    }
                }
            });

            // Input: ao digitar, se começar com / abrir e filtrar
            if (messageInput) {
                messageInput.addEventListener('input', () => {
                    const val = messageInput.value;
                    const slashIdx = val.indexOf('/');
                    if (slashIdx === -1) {
                        closeQuickRepliesMenu();
                        return;
                    }
                    const afterSlash = val.substring(slashIdx + 1);
                    const filter = afterSlash.includes(' ') ? afterSlash.substring(0, afterSlash.indexOf(' ')) : afterSlash;
                    openQuickRepliesMenu(filter, true);
                });
            }

            // Clique em um item: aplicar texto e, se tiver mídia, abrir preview com legenda
            quickRepliesList.addEventListener('click', (e) => {
                const btn = e.target.closest('.quick-reply-item');
                if (!btn) return;
                applyQuickReplySelection(
                    btn.dataset.texto || '',
                    btn.dataset.fromInput === '1',
                    btn.dataset.arquivo || '',
                    btn.dataset.tipoMedia || '',
                    btn.dataset.botoes || '',
                    btn.dataset.rodape || '',
                    btn.dataset.imagemBotao || ''
                ).catch(function (err) { console.warn('Resposta rápida (clique):', err); });
            });
        }

        /** Categorias do seletor de emojis (rótulo = ícone da aba). */
        const CHAT_EMOJI_CATEGORIES = [
            {
                label: '😀',
                title: 'Rostos',
                emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '☺️', '😚', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐', '😕', '☹️', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬']
            },
            {
                label: '❤️',
                title: 'Corações',
                emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '♥️', '💋', '💌', '👄', '🫶', '💑', '💏']
            },
            {
                label: '👍',
                title: 'Gestos',
                emojis: ['👍', '👎', '👌', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '✋', '🤚', '🖐️', '🖖', '👋', '🤝', '🙏', '✍️', '💅', '👏', '🙌', '👐', '🤲', '💪', '🫰', '🤌', '🤏', '🫳', '🫴', '👂', '🦻', '👃', '👀', '👁️', '👅', '🦷', '🧠']
            },
            {
                label: '🐶',
                title: 'Animais e natureza',
                emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦟', '🕷️', '🦂', '🐢', '🐍', '🦎', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈', '🌲', '🌳', '🌴', '🌵', '🌷', '🌺', '🌸', '🌼', '🌻', '🌞', '🌝', '🌙', '⭐', '🌟', '✨', '💫', '☄️', '🌈', '☀️', '🌤️', '⛅', '🌧️', '⛈️', '🌩️', '❄️', '☃️', '⛄', '💧', '🔥']
            },
            {
                label: '🍕',
                title: 'Comida',
                emojis: ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🫑', '🌽', '🥕', '🫒', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🦴', '🌭', '🍔', '🍟', '🍕', '🫓', '🥪', '🥙', '🧆', '🌮', '🌯', '🫔', '🥗', '🥘', '🫕', '🥫', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🦪', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🫘', '🍯', '☕', '🫖', '🍵', '🧃', '🥤', '🧋', '🍶', '🍺', '🍻', '🥂', '🍷', '🥃', '🍸', '🍹', '🧉', '🍾']
            },
            {
                label: '⚽',
                title: 'Atividades e objetos',
                emojis: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🪀', '🏓', '🏸', '🏒', '🏑', '🥍', '🏏', '🪃', '🥅', '⛳', '🪁', '🏹', '🎣', '🤿', '🥊', '🥋', '🎽', '🛹', '🛼', '🛷', '⛸️', '🥌', '🎿', '⛷️', '🏂', '🪂', '🏋️', '🤸', '⛹️', '🤺', '🤾', '🏌️', '🏇', '🧘', '🏄', '🏊', '🤽', '🚴', '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🏵️', '🎗️', '🎫', '🎟️', '🎪', '🤹', '🎭', '🩰', '🎨', '🎬', '🎤', '🎧', '🎼', '🎹', '🥁', '🪘', '🎷', '🎺', '🎸', '🪕', '🎻', '🎲', '♟️', '🎯', '🎳', '🎮', '🎰', '🧩', '📱', '📲', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '💾', '💿', '📀', '📷', '📹', '🎥', '📞', '☎️', '📟', '📠', '📺', '📻', '🎙️', '⏰', '⌚', '🔋', '🔌', '💡', '🔦', '🕯️', '🧯', '🛢️', '💸', '💵', '💴', '💶', '💷', '💰', '💳', '🧾', '✉️', '📧', '📨', '📩', '📤', '📥', '📦', '📫', '📪', '📬', '📭', '📮', '📝', '📁', '📂', '🗂️', '📅', '📆', '🗓️', '📇', '📈', '📉', '📊']
            },
            {
                label: '✅',
                title: 'Símbolos',
                emojis: ['✅', '☑️', '✔️', '❌', '❎', '⭕', '✖️', '➕', '➖', '➗', '♾️', '‼️', '⁉️', '❓', '❔', '❕', '❗', '〰️', '💯', '🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '⚫', '⚪', '🟤', '🔶', '🔷', '🔸', '🔹', '🔺', '🔻', '💠', '🔘', '🔳', '🔲', '▪️', '▫️', '◾', '◽', '◼️', '◻️', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬛', '⬜', '🟫', '🔈', '🔇', '🔉', '🔊', '🔔', '🔕', '📣', '📢', '💬', '💭', '🗯️', '♻️', '✳️', '❇️', '🔱', '📛', '🔰', '⛔', '🚫', '🚷', '🚯', '🚳', '🚱', '📵', '🔞', '☢️', '☣️', '⚠️', '🚸', '⬆️', '⬇️', '➡️', '⬅️', '↗️', '↘️', '↙️', '↖️', '↕️', '↔️', '↩️', '↪️', '⤴️', '⤵️', '🔃', '🔄', '🔙', '🔚', '🔛', '🔜', '🔝', '🛐', '⚛️', '🕉️', '✡️', '☸️', '☯️', '✝️', '☦️', '☪️', '☮️', '🕎', '🔯', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '🆔', '⚡', '〽️', '✴️', '©️', '®️', '™️']
            }
        ];

        /**
         * Painel de emojis no input do chat (abas + grade).
         */
        function setupEmojiPickerListeners() {
            const btn = document.getElementById('emojiPickerButton');
            const panel = document.getElementById('emojiPickerPanel');
            const tabsEl = document.getElementById('emojiPickerTabs');
            const gridEl = document.getElementById('emojiPickerGrid');
            const messageInput = document.getElementById('messageInput');
            if (!btn || !panel || !tabsEl || !gridEl) return;

            function renderEmojiCategory(index) {
                const cat = CHAT_EMOJI_CATEGORIES[index];
                if (!cat) return;
                gridEl.innerHTML = '';
                const frag = document.createDocumentFragment();
                cat.emojis.forEach(function (emo) {
                    const cell = document.createElement('button');
                    cell.type = 'button';
                    cell.className = 'emoji-picker-cell';
                    cell.setAttribute('aria-label', 'Inserir emoji');
                    cell.textContent = emo;
                    frag.appendChild(cell);
                });
                gridEl.appendChild(frag);
            }

            tabsEl.innerHTML = '';
            CHAT_EMOJI_CATEGORIES.forEach(function (cat, idx) {
                const tab = document.createElement('button');
                tab.type = 'button';
                tab.className = 'emoji-picker-tab' + (idx === 0 ? ' active' : '');
                tab.textContent = cat.label;
                tab.title = cat.title;
                tab.setAttribute('role', 'tab');
                tab.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
                tab.dataset.categoryIndex = String(idx);
                tabsEl.appendChild(tab);
            });
            renderEmojiCategory(0);

            tabsEl.addEventListener('click', function (e) {
                const t = e.target.closest('.emoji-picker-tab');
                if (!t || !tabsEl.contains(t)) return;
                const i = parseInt(t.dataset.categoryIndex, 10);
                if (Number.isNaN(i)) return;
                tabsEl.querySelectorAll('.emoji-picker-tab').forEach(function (x) {
                    x.classList.remove('active');
                    x.setAttribute('aria-selected', 'false');
                });
                t.classList.add('active');
                t.setAttribute('aria-selected', 'true');
                renderEmojiCategory(i);
            });

            gridEl.addEventListener('click', function (e) {
                const cell = e.target.closest('.emoji-picker-cell');
                if (!cell || !gridEl.contains(cell)) return;
                e.stopPropagation();
                const emo = cell.textContent;
                if (messageInput) insertTextAtCursor(messageInput, emo);
            });

            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const quickRepliesMenu = document.getElementById('quickRepliesMenu');
                if (quickRepliesMenu) quickRepliesMenu.classList.remove('show');
                const mediaMenu = document.getElementById('mediaOptionsMenu');
                if (mediaMenu) mediaMenu.classList.remove('show');
                const open = !panel.classList.contains('show');
                if (open) openEmojiPickerPanel();
                else closeEmojiPickerPanel();
            });

            if (!chatEmojiPickerGlobalListenersBound) {
                chatEmojiPickerGlobalListenersBound = true;
                document.addEventListener('click', function (e) {
                    const p = document.getElementById('emojiPickerPanel');
                    const wrap = document.querySelector('.chat-emoji-picker-wrap');
                    const b = document.getElementById('emojiPickerButton');
                    if (!p || !p.classList.contains('show')) return;
                    if (wrap && wrap.contains(e.target)) return;
                    p.classList.remove('show');
                    if (b) {
                        b.classList.remove('active');
                        b.setAttribute('aria-expanded', 'false');
                    }
                });
                document.addEventListener('keydown', function (e) {
                    if (e.key !== 'Escape') return;
                    const p = document.getElementById('emojiPickerPanel');
                    if (p && p.classList.contains('show')) closeEmojiPickerPanel();
                });
            }
        }

        /**
         * Mostra preview do arquivo antes de enviar
         */
        function showMediaPreview(file, mediaType) {
            mediaPreviewState.file = file;
            mediaPreviewState.mediaType = mediaType;

            const overlay = document.getElementById('mediaPreviewOverlay');
            const title = document.getElementById('mediaPreviewTitle');
            const content = document.getElementById('mediaPreviewContent');

            // Definir título
            const titles = {
                'image': 'Enviar Imagem',
                'video': 'Enviar Vídeo',
                'document': 'Enviar Documento',
                'audio': 'Enviar Áudio'
            };
            title.textContent = titles[mediaType] || 'Enviar Arquivo';

            // Criar preview baseado no tipo
            if (mediaType === 'image') {
                const url = URL.createObjectURL(file);
                content.innerHTML = `<img src="${url}" alt="Preview">`;
            } else if (mediaType === 'video') {
                const url = URL.createObjectURL(file);
                content.innerHTML = `<video src="${url}" controls></video>`;
            } else if (mediaType === 'audio') {
                const url = URL.createObjectURL(file);
                const audioId = 'preview-audio-' + Date.now();
                content.innerHTML = `
<div class="message-media message-media-audio audio-player-widget" data-audio-id="${audioId}">
  <audio preload="metadata" src="${url}"></audio>
  <button type="button" class="audio-player-btn" aria-label="Reproduzir">
    <span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
  </button>
  <div class="audio-player-waveform">
    <span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>
  </div>
  <div class="audio-player-main">
    <div class="audio-player-progress-wrap">
      <div class="audio-player-progress-fill"></div>
      <input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/>
    </div>
    <span class="audio-player-time">0:00 / 0:00</span>
  </div>
</div>`;
                initAudioWidgetDurations(content);
            } else if (mediaType === 'document') {
                const sizeKB = (file.size / 1024).toFixed(2);
                const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
                const sizeText = file.size > 1024 * 1024 ? `${sizeMB} MB` : `${sizeKB} KB`;
                content.innerHTML = `
                    <div class="media-preview-document">
                        <div class="media-preview-document-icon">📄</div>
                        <div class="media-preview-document-name">${file.name}</div>
                        <div class="media-preview-document-size">${sizeText}</div>
                    </div>
                `;
            }

            overlay.classList.add('show');
            
            // Limpar e focar legenda
            const captionEl = document.getElementById('mediaPreviewCaption');
            if (captionEl) {
                captionEl.value = '';
                captionEl.placeholder = 'Digite uma legenda para a mensagem...';
            }
        }

        /**
         * Fecha o preview de mídia
         */
        function closeMediaPreview() {
            const overlay = document.getElementById('mediaPreviewOverlay');
            const content = document.getElementById('mediaPreviewContent');
            const captionEl = document.getElementById('mediaPreviewCaption');
            
            // Revogar URLs de blob para liberar memória
            const img = content.querySelector('img');
            const video = content.querySelector('video');
            const audio = content.querySelector('audio');
            if (img && img.src.startsWith('blob:')) URL.revokeObjectURL(img.src);
            if (video && video.src.startsWith('blob:')) URL.revokeObjectURL(video.src);
            if (audio && audio.src.startsWith('blob:')) URL.revokeObjectURL(audio.src);
            
            overlay.classList.remove('show');
            content.innerHTML = '';
            if (captionEl) captionEl.value = '';
            mediaPreviewState.file = null;
            mediaPreviewState.mediaType = null;
        }

        /**
         * Confirma e envia o arquivo de mídia
         */
        async function confirmSendMedia() {
            if (!mediaPreviewState.file || !mediaPreviewState.mediaType) return;
            
            const file = mediaPreviewState.file;
            const mediaType = mediaPreviewState.mediaType;
            const captionEl = document.getElementById('mediaPreviewCaption');
            const caption = captionEl ? (captionEl.value || '').trim() : '';
            
            closeMediaPreview();
            await sendMediaFile(file, mediaType, caption);
            const messageInput = document.getElementById('messageInput');
            if (messageInput) {
                messageInput.value = '';
                autoResizeMessageInput();
            }
        }

        // Tornar funções globais para onclick
        window.closeMediaPreview = closeMediaPreview;
        window.confirmSendMedia = confirmSendMedia;

        async function sendMultipleMediaFiles(files, mediaType) {
            if (!Array.isArray(files) || files.length === 0) return;
            for (const file of files) {
                await sendMediaFile(file, mediaType, '');
            }
        }

        /**
         * Envia arquivo de mídia (imagem, vídeo, documento)
         * @param {File} file - Arquivo selecionado
         * @param {string} mediaType - 'image' | 'video' | 'document' | 'audio'
         * @param {string} caption - Legenda opcional (salva na coluna mensagem e enviada como caption)
         */
        async function sendMediaFile(file, mediaType, caption) {
            if (guardApiOficialWindowBlocked()) return;
            caption = (caption || '').trim();
            if (!currentConversationId) {
                showToast('Nenhuma conversa selecionada.', 'info');
                return;
            }

            if (!currentUserId) {
                try {
                    const userIdFromTable = await getUserIdFromAuth();
                    if (!userIdFromTable) {
                        showToast('Erro: usuário nao identificado.', 'error');
                        return;
                    }
                    currentUserId = userIdFromTable;
                } catch (e) {
                    if (e.message === 'STATUS_BLOQUEADO') return;
                    showToast('Erro ao identificar usuário.', 'error');
                    return;
                }
            }

            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) {
                showToast('ID de conversa inválido.', 'error');
                return;
            }

            try {
                // Verificar sessão antes de tudo
                const { data: { session } } = await supabase.auth.getSession();
                if (!session || !session.access_token) {
                    showToast('Sessão expirada. Faça login novamente.', 'error');
                    return;
                }

                // Buscar dados da conversa
                const { data: conversaData, error: conversaError } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('idConexao, telefone')
                    .eq('id', conversaIdNum)
                    .single();

                if (conversaError || !conversaData) {
                    console.error('Erro ao buscar conversa:', conversaError);
                    showToast('Erro ao buscar dados da conversa.', 'error');
                    return;
                }

                const idConexao = conversaData.idConexao;
                const telefone = conversaData.telefone || '';

                // Buscar instanceName e Apikey
                const { data: conexaoData, error: conexaoError } = await supabase
                    .from('SAAS_Conexões')
                    .select('instanceName, Apikey')
                    .eq('id', idConexao)
                    .single();

                if (conexaoError || !conexaoData) {
                    console.error('Erro ao buscar conexao:', conexaoError);
                    showToast('Erro ao buscar dados da conexao.', 'error');
                    return;
                }

                const instanceName = conexaoData.instanceName || '';
                const apikey = conexaoData.Apikey || '';

                // Áudio com texto: criar duas mensagens (primeiro texto, depois áudio)
                if (mediaType === 'audio' && caption) {
                    const now = new Date().toISOString();
                    const messagesEl = document.getElementById('chatMessages');
                    const clockIcon = '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>';

                    // 1) Mensagem de texto
                    const { data: newTextMessage, error: insertTextError } = await supabase
                        .from('SAAS_Mensagens')
                        .insert({
                            contaId: currentUserId,
                            conexaoId: idConexao,
                            conversaId: conversaIdNum,
                            mensagem: caption,
                            fromMe: true,
                            enviada: false,
                            tipoMensagem: 'conversation',
                            arquivoUrl: null,
                            apagada: false,
                            messageEvolutionId: null,
                            mensagemRespondida: null,
                            created_at: now
                        })
                        .select()
                        .single();
                    if (insertTextError || !newTextMessage) {
                        console.error('Erro ao criar mensagem de texto:', insertTextError);
                        showToast('Erro ao criar mensagem de texto.', 'error');
                        return;
                    }
                    const idMensagemTexto = newTextMessage.id;
                    const tempTextId = 'temp-' + idMensagemTexto;
                    if (messagesEl) {
                        const textDiv = document.createElement('div');
                        textDiv.className = 'message sent';
                        textDiv.setAttribute('data-message-id', tempTextId);
                        textDiv.setAttribute('data-real-message-id', idMensagemTexto);
                        textDiv.style.position = 'relative';
                        textDiv.innerHTML = `
                        <div class="message-avatar">${getSentMessageAvatarHtml({})}</div>
                        <div class="message-content">
                            <div class="message-content-inner">
                                <span class="message-leading-options">
                                <button class="message-options-btn" onclick="showMessageOptions(event, '${tempTextId}', '${escapeForInlineJsSingleQuoted(caption.substring(0, 50))}')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>
                                </span>
                                <span class="message-body-block"><span class="message-text">${formatMessageTextHtml(caption)}</span></span>
                                <span class="message-trailing-meta">
                                <span class="message-time">${formatMessageTime(now)}</span>
                                <span class="message-status-icon clock">${clockIcon}</span>
                                </span>
                            </div>
                        </div>
                        <div class="message-options-menu" id="messageOptions-${tempTextId}"></div>`;
                        messagesEl.appendChild(textDiv);
                    }

                    // 2) Mensagem de áudio (sem caption no banco; caption vai no webhook com idMensagem2)
                    const { data: newAudioMessage, error: insertAudioError } = await supabase
                        .from('SAAS_Mensagens')
                        .insert({
                            contaId: currentUserId,
                            conexaoId: idConexao,
                            conversaId: conversaIdNum,
                            mensagem: '',
                            fromMe: true,
                            enviada: false,
                            tipoMensagem: 'audiomessage',
                            arquivoUrl: null,
                            apagada: false,
                            messageEvolutionId: null,
                            mensagemRespondida: null,
                            created_at: now
                        })
                        .select()
                        .single();
                    if (insertAudioError || !newAudioMessage) {
                        console.error('Erro ao criar mensagem de áudio:', insertAudioError);
                        showToast('Erro ao criar mensagem de áudio.', 'error');
                        return;
                    }
                    const idMensagemAudio = newAudioMessage.id;
                    const blobUrl = URL.createObjectURL(file);
                    const tempAudioId = 'temp-' + idMensagemAudio;
                    const audioId = 'audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
                    const audioHtml = `
<div class="message-media message-media-audio audio-player-widget" data-audio-id="${audioId}">
  <audio preload="metadata" src="${blobUrl}"></audio>
  <button type="button" class="audio-player-btn" aria-label="Reproduzir">
    <span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
  </button>
  <div class="audio-player-waveform">
    <span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>
  </div>
  <div class="audio-player-main">
    <div class="audio-player-progress-wrap">
      <div class="audio-player-progress-fill"></div>
      <input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/>
    </div>
    <span class="audio-player-time">0:00 / 0:00</span>
  </div>
</div>`;
                    if (messagesEl) {
                        const oneBlockHtml = (inner, optsBtn, menuSuffix) => `
                        <div class="message-avatar">${getSentMessageAvatarHtml({})}</div>
                        <div class="message-content">
                            <div class="message-content-inner">
                                ${optsBtn ? `<span class="message-leading-options">${optsBtn}</span>` : ''}
                                <span class="message-body-block">${inner}</span>
                                <span class="message-trailing-meta">
                                <span class="message-time">${formatMessageTime(now)}</span>
                                <span class="message-status-icon clock">${clockIcon}</span>
                                </span>
                            </div>
                        </div>
                        <div class="message-options-menu" id="messageOptions-${tempAudioId}${menuSuffix || ''}"></div>`;
                        const audioDiv = document.createElement('div');
                        audioDiv.className = 'message sent';
                        audioDiv.setAttribute('data-message-id', tempAudioId);
                        audioDiv.setAttribute('data-real-message-id', idMensagemAudio);
                        audioDiv.style.position = 'relative';
                        audioDiv.innerHTML = oneBlockHtml(audioHtml, `<button class="message-options-btn" onclick="showMessageOptions(event, '${tempAudioId}', '')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>`, '');
                        messagesEl.appendChild(audioDiv);
                        initAudioWidgetDurations(audioDiv);
                        messagesEl.scrollTop = messagesEl.scrollHeight;
                    }
                    const sendDate = new Date();
                    const ext = file.name.split('.').pop();
                    const fileName = `audio-${sendDate.getFullYear()}-${String(sendDate.getMonth()+1).padStart(2,'0')}-${String(sendDate.getDate()).padStart(2,'0')}-${String(sendDate.getHours()).padStart(2,'0')}-${String(sendDate.getMinutes()).padStart(2,'0')}-${String(sendDate.getSeconds()).padStart(2,'0')}.${ext}`;
                    // idMensagem = áudio · idMensagem2 = texto/caption (uma única chamada multipart)
                    const form = buildAgenteWhatsappMidiaForm({
                        idConexao: idConexao,
                        idMensagem: idMensagemAudio,
                        idMensagem2: idMensagemTexto,
                        telefone: telefone,
                        type: 'audioMessage',
                        file: file,
                        fileName: fileName,
                        caption: caption
                    });
                    const response = await postAgenteWhatsappMidia(form);
                    if (!response.ok) {
                        // O aviso (toast + "Reenviar" na bolha) vem de acompanharEnvioChat.
                        console.error('Erro ao enviar áudio:', response.statusText);
                    } else {
                        console.log('✅ Texto e áudio enviados com sucesso');
                    }
                    return;
                }

                // Mapear tipo de mídia para tipo de mensagem
                const typeMap = {
                    'image': 'imageMessage',
                    'video': 'videoMessage',
                    'document': 'documentMessage',
                    'audio': 'audioMessage'
                };
                const messageType = typeMap[mediaType] || 'documentMessage';

                // Inserir mensagem no banco para obter ID
                const tipoMsg = mediaType === 'image' ? 'imagemessage' : mediaType === 'video' ? 'videomessage' : mediaType === 'audio' ? 'audiomessage' : 'documentmessage';
                const now = new Date().toISOString();
                // Salvar legenda na coluna mensagem quando preenchida
                const mensagemTexto = caption;
                console.log('📝 Inserindo mensagem:', { contaId: currentUserId, conexaoId: idConexao, conversaId: conversaIdNum, tipoMensagem: tipoMsg, mensagem: mensagemTexto || '(vazio)' });
                
                const { data: newMessage, error: insertError } = await supabase
                    .from('SAAS_Mensagens')
                    .insert({
                        contaId: currentUserId,
                        conexaoId: idConexao,
                        conversaId: conversaIdNum,
                        mensagem: mensagemTexto,
                        fromMe: true,
                        enviada: false,
                        tipoMensagem: tipoMsg,
                        arquivoUrl: null,
                        apagada: false,
                        messageEvolutionId: null,
                        mensagemRespondida: null,
                        created_at: now
                    })
                    .select()
                    .single();

                if (insertError) {
                    console.error('❌ Erro ao inserir mensagem:', insertError);
                    console.error('Detalhes:', JSON.stringify(insertError, null, 2));
                    showToast('Erro ao criar mensagem: ' + (insertError.message || insertError.code || 'Erro desconhecido'), 'error');
                    return;
                }
                
                if (!newMessage) {
                    console.error('❌ Mensagem nao foi criada (retorno vazio)');
                    showToast('Erro ao criar mensagem: retorno vazio do banco.', 'error');
                    return;
                }

                const idMensagem = newMessage.id;

                // Criar preview otimista da mensagem com blob local
                const messagesEl = document.getElementById('chatMessages');
                if (messagesEl) {
                    const blobUrl = URL.createObjectURL(file);
                    const tempMessageId = 'temp-' + idMensagem;
                    const clockIcon = '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>';
                    const contentResult = (mediaType === 'image' || mediaType === 'video')
                        ? generateMessageContent({ mensagem: caption || '', tipoMensagem: tipoMsg, arquivoUrl: blobUrl }, { messageId: tempMessageId, isSent: true })
                        : mediaType === 'document'
                            ? generateMessageContent({ mensagem: caption || '', tipoMensagem: 'documentmessage', arquivoUrl: blobUrl }, { messageId: tempMessageId, isSent: true })
                            : mediaType === 'audio'
                                ? generateMessageContent({ mensagem: caption || '', tipoMensagem: 'audiomessage', arquivoUrl: blobUrl }, { messageId: tempMessageId, isSent: true })
                                : null;
                    let mediaHtml = '';
                    let hasMediaActions = false;
                    const hasCaptionOptimistic = contentResult && typeof contentResult === 'object' && contentResult.caption;
                    if (contentResult && typeof contentResult === 'object' && contentResult.html !== undefined) {
                        mediaHtml = contentResult.html;
                        hasMediaActions = contentResult.hasMediaActions === true;
                    } else {
                        if (mediaType === 'image') {
                            mediaHtml = `<div class="message-media message-media-image"><img src="${blobUrl}" alt="Imagem" loading="lazy" data-blob-url="${blobUrl}"><button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); openImageFullscreen(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button></div>`;
                        } else if (mediaType === 'video') {
                            mediaHtml = `
<div class="message-media message-media-video video-player-widget">
  <video preload="metadata" src="${blobUrl}" data-blob-url="${blobUrl}"></video>
  <div class="video-player-overlay">
    <button type="button" class="video-player-btn" aria-label="Reproduzir">
      <span class="icon-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="icon-pause"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
    </button>
  </div>
  <div class="video-player-progress-wrap">
    <div class="video-player-progress-fill"></div>
    <input type="range" class="video-player-progress" min="0" max="100" value="0" aria-label="Posição do vídeo"/>
  </div>
  <button type="button" class="media-fullscreen-btn" aria-label="Abrir em tela cheia" onclick="event.stopPropagation(); openVideoFullscreen(this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button>
</div>`;
                        } else if (mediaType === 'document') {
                            const ext = file.name.split('.').pop().toLowerCase();
                            const typeMap = {
                                pdf: { label: 'PDF', iconClass: 'pdf' },
                                doc: { label: 'Word', iconClass: 'word' },
                                docx: { label: 'Word', iconClass: 'word' },
                                xls: { label: 'Excel', iconClass: 'excel' },
                                xlsx: { label: 'Excel', iconClass: 'excel' }
                            };
                            const docType = typeMap[ext] || { label: ext ? ext.toUpperCase() : 'Arquivo', iconClass: 'generic' };
                            const nameSafe = escapeHtml(file.name.length > 35 ? file.name.substring(0, 35) + '…' : file.name);
                            mediaHtml = `<div class="message-media message-media-document"><div class="document-icon-wrap ${docType.iconClass}" title="${escapeHtml(docType.label)}">${docType.iconClass === 'pdf' ? 'PDF' : docType.iconClass === 'word' ? 'W' : docType.iconClass === 'excel' ? 'X' : '📄'}</div><div class="document-info"><div class="document-type">${escapeHtml(docType.label)}</div><div class="document-name" title="${escapeHtml(file.name)}">${nameSafe}</div></div><a href="${blobUrl}" download="${file.name}" class="document-download" aria-label="Baixar" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></a></div>`;
                        } else if (mediaType === 'audio') {
                            const audioId = 'audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
                            mediaHtml = `
<div class="message-media message-media-audio audio-player-widget" data-audio-id="${audioId}">
  <audio preload="metadata" src="${blobUrl}"></audio>
  <button type="button" class="audio-player-btn" aria-label="Reproduzir">
    <span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
  </button>
  <div class="audio-player-waveform">
    <span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>
  </div>
  <div class="audio-player-main">
    <div class="audio-player-progress-wrap">
      <div class="audio-player-progress-fill"></div>
      <input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/>
    </div>
    <span class="audio-player-time">0:00 / 0:00</span>
  </div>
</div>`;
                        }
                        if (caption && !hasCaptionOptimistic) mediaHtml += `<span class="message-text">${formatMessageTextHtml(caption)}</span>`;
                    }

                    const optsBtnMedia = hasMediaActions ? '' : `<button class="message-options-btn" onclick="showMessageOptions(event, '${tempMessageId}', '')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>`;
                    const optsBtnText = caption ? `<button class="message-options-btn" onclick="showMessageOptions(event, '${tempMessageId}', '${escapeForInlineJsSingleQuoted((caption || '').substring(0, 50))}')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>` : '';
                    const oneBlockHtml = (inner, optsBtn, menuSuffix) => `
                        <div class="message-avatar">${getSentMessageAvatarHtml({})}</div>
                        <div class="message-content">
                            <div class="message-content-inner">
                                ${optsBtn ? `<span class="message-leading-options">${optsBtn}</span>` : ''}
                                <span class="message-body-block">${inner}</span>
                                <span class="message-trailing-meta">
                                <span class="message-time">${formatMessageTime(now)}</span>
                                <span class="message-status-icon clock">${clockIcon}</span>
                                </span>
                            </div>
                        </div>
                        <div class="message-options-menu" id="messageOptions-${tempMessageId}${menuSuffix || ''}"></div>`;
                    const messageDiv = document.createElement('div');
                    messageDiv.className = 'message sent';
                    messageDiv.setAttribute('data-message-id', tempMessageId);
                    messageDiv.setAttribute('data-real-message-id', idMensagem);
                    messageDiv.style.position = 'relative';
                    messageDiv.setAttribute('data-message-created-at', now);
                    messageDiv.innerHTML = oneBlockHtml(mediaHtml, optsBtnMedia, '');
                    appendDateDividerIfNeeded(messagesEl, now);
                    messagesEl.appendChild(messageDiv);
                    if (mediaType === 'audio') initAudioWidgetDurations(messageDiv);
                    scheduleChatFloatingDateChipUpdate();
                    if (hasCaptionOptimistic && caption) {
                        const textDiv = document.createElement('div');
                        textDiv.className = 'message sent';
                        textDiv.setAttribute('data-message-id', tempMessageId);
                        textDiv.setAttribute('data-real-message-id', idMensagem);
                        textDiv.style.position = 'relative';
                        textDiv.setAttribute('data-message-created-at', now);
                        textDiv.innerHTML = oneBlockHtml(`<span class="message-text">${formatMessageTextHtml(caption)}</span>`, optsBtnText, '-caption');
                        messagesEl.appendChild(textDiv);
                    }
                    messagesEl.scrollTop = messagesEl.scrollHeight;
                }

                // Preparar FormData (acao enviarMidia)
                const sendDate = new Date();
                const ext = file.name.split('.').pop();
                const fileName = `${mediaType}-${sendDate.getFullYear()}-${String(sendDate.getMonth()+1).padStart(2,'0')}-${String(sendDate.getDate()).padStart(2,'0')}-${String(sendDate.getHours()).padStart(2,'0')}-${String(sendDate.getMinutes()).padStart(2,'0')}-${String(sendDate.getSeconds()).padStart(2,'0')}.${ext}`;
                const uploadFileName = (mediaType === 'document' && file && file.name)
                    ? file.name
                    : fileName;

                const form = buildAgenteWhatsappMidiaForm({
                    idConexao: idConexao,
                    idMensagem: idMensagem,
                    telefone: telefone,
                    type: messageType,
                    file: file,
                    fileName: uploadFileName,
                    caption: caption || ''
                });

                const response = await postAgenteWhatsappMidia(form);

                if (!response.ok) {
                    // O aviso (toast + "Reenviar" na bolha) vem de acompanharEnvioChat.
                    console.error('Erro ao enviar mídia:', response.statusText);
                    return;
                }

                console.log('✅ Mídia enviada com sucesso:', uploadFileName);

            } catch (error) {
                console.error('Erro ao enviar mídia:', error);
                showToast('Erro ao enviar arquivo: ' + error.message, 'error');
            }
        }

        /**
         * Atualiza as barras de onda com o nível do microfone (AnalyserNode)
         */
        function updateAudioRecorderWaves() {
            const bars = document.querySelectorAll('#audioRecorderWaves .wave-bar');
            if (!bars.length || !audioRecorderState.analyser) return;
            const data = new Uint8Array(audioRecorderState.analyser.frequencyBinCount);
            audioRecorderState.analyser.getByteFrequencyData(data);
            const step = Math.floor(data.length / bars.length);
            bars.forEach((bar, i) => {
                const v = data[i * step] || 0;
                const h = 8 + (v / 255) * 16;
                bar.style.height = h + 'px';
                bar.style.animation = 'none';
            });
            audioRecorderState.animationFrameId = requestAnimationFrame(updateAudioRecorderWaves);
        }

        /**
         * Inicia a gravação de áudio e exibe o gravador no lugar do input
         */
        async function startAudioRecording() {
            if (!currentConversationId) {
                showToast('Selecione uma conversa primeiro.', 'info');
                return;
            }
            const wrap = document.getElementById('chatInputWrap');
            const recorderEl = document.getElementById('chatAudioRecorder');
            const timerEl = document.getElementById('audioRecorderTimer');
            const pauseBtn = document.getElementById('audioRecorderPause');
            if (!wrap || !recorderEl || !timerEl) return;

            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                audioRecorderState.stream = stream;
                audioRecorderState.chunks = [];
                audioRecorderState.pausedDuration = 0;
                audioRecorderState.pausedAt = null;
                audioRecorderState.startTime = Date.now();

                const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
                const mediaRecorder = new MediaRecorder(stream, { mimeType });
                audioRecorderState.mediaRecorder = mediaRecorder;
                mediaRecorder.ondataavailable = (e) => {
                    if (e.data.size > 0) audioRecorderState.chunks.push(e.data);
                };

                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const source = audioContext.createMediaStreamSource(stream);
                const analyser = audioContext.createAnalyser();
                analyser.fftSize = 256;
                source.connect(analyser);
                audioRecorderState.analyser = analyser;
                updateAudioRecorderWaves();

                mediaRecorder.start(100);

                wrap.style.display = 'none';
                recorderEl.style.display = 'flex';
                timerEl.textContent = '0:00';
                if (pauseBtn) {
                    const iconPause = pauseBtn.querySelector('.icon-pause');
                    const iconPlay = pauseBtn.querySelector('.icon-play');
                    if (iconPause) iconPause.style.display = '';
                    if (iconPlay) iconPlay.style.display = 'none';
                }

                const tick = () => {
                    if (!audioRecorderState.pausedAt) {
                        const elapsed = (Date.now() - audioRecorderState.startTime - audioRecorderState.pausedDuration) / 1000;
                        const m = Math.floor(elapsed / 60);
                        const s = Math.floor(elapsed % 60);
                        timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
                    }
                };
                tick();
                audioRecorderState.timerInterval = setInterval(tick, 200);
            } catch (err) {
                console.error('Erro ao acessar microfone:', err);
                showToast('Nao foi possível acessar o microfone. Verifique as permissões.', 'error');
            }
        }

        /**
         * Pausa ou retoma a gravação de áudio
         */
        function toggleAudioRecorderPause() {
            const mr = audioRecorderState.mediaRecorder;
            const pauseBtn = document.getElementById('audioRecorderPause');
            if (!mr || mr.state === 'inactive') return;
            if (mr.state === 'recording') {
                mr.pause();
                audioRecorderState.pausedAt = Date.now();
                if (pauseBtn) {
                    const iconPause = pauseBtn.querySelector('.icon-pause');
                    const iconPlay = pauseBtn.querySelector('.icon-play');
                    if (iconPause) iconPause.style.display = 'none';
                    if (iconPlay) iconPlay.style.display = '';
                }
                if (audioRecorderState.timerInterval) {
                    clearInterval(audioRecorderState.timerInterval);
                    audioRecorderState.timerInterval = null;
                }
                if (audioRecorderState.animationFrameId) {
                    cancelAnimationFrame(audioRecorderState.animationFrameId);
                    audioRecorderState.animationFrameId = null;
                }
                document.querySelectorAll('#audioRecorderWaves .wave-bar').forEach(bar => {
                    bar.style.height = '8px';
                    bar.style.animation = '';
                });
            } else {
                mr.resume();
                audioRecorderState.pausedDuration += (Date.now() - audioRecorderState.pausedAt);
                audioRecorderState.pausedAt = null;
                if (pauseBtn) {
                    const iconPause = pauseBtn.querySelector('.icon-pause');
                    const iconPlay = pauseBtn.querySelector('.icon-play');
                    if (iconPause) iconPause.style.display = '';
                    if (iconPlay) iconPlay.style.display = 'none';
                }
                const timerEl = document.getElementById('audioRecorderTimer');
                const tick = () => {
                    const elapsed = (Date.now() - audioRecorderState.startTime - audioRecorderState.pausedDuration) / 1000;
                    const m = Math.floor(elapsed / 60);
                    const s = Math.floor(elapsed % 60);
                    if (timerEl) timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
                };
                tick();
                audioRecorderState.timerInterval = setInterval(tick, 200);
                updateAudioRecorderWaves();
            }
        }

        /**
         * Cancela a gravação e volta ao input de texto
         */
        function cancelAudioRecording() {
            const mr = audioRecorderState.mediaRecorder;
            const stream = audioRecorderState.stream;
            if (mr && mr.state !== 'inactive') mr.stop();
            if (stream) stream.getTracks().forEach(t => t.stop());
            if (audioRecorderState.timerInterval) clearInterval(audioRecorderState.timerInterval);
            if (audioRecorderState.animationFrameId) cancelAnimationFrame(audioRecorderState.animationFrameId);
            audioRecorderState.mediaRecorder = null;
            audioRecorderState.stream = null;
            audioRecorderState.chunks = [];
            audioRecorderState.analyser = null;

            const wrap = document.getElementById('chatInputWrap');
            const recorderEl = document.getElementById('chatAudioRecorder');
            if (wrap) wrap.style.display = 'flex';
            if (recorderEl) recorderEl.style.display = 'none';
        }

        /**
         * Envia o áudio gravado: cria mensagem no banco, POST para webhook agente-no-whatsapp, adiciona à UI
         */
        async function sendAudioRecording() {
            const mr = audioRecorderState.mediaRecorder;
            const stream = audioRecorderState.stream;
            if (!mr || !stream) {
                cancelAudioRecording();
                return;
            }
            const wrap = document.getElementById('chatInputWrap');
            const recorderEl = document.getElementById('chatAudioRecorder');
            if (wrap) wrap.style.display = 'flex';
            if (recorderEl) recorderEl.style.display = 'none';
            stream.getTracks().forEach(t => t.stop());
            if (audioRecorderState.timerInterval) clearInterval(audioRecorderState.timerInterval);
            if (audioRecorderState.animationFrameId) cancelAnimationFrame(audioRecorderState.animationFrameId);
            let pausedExtra = audioRecorderState.pausedDuration || 0;
            if (audioRecorderState.pausedAt) pausedExtra += Date.now() - audioRecorderState.pausedAt;
            const durationSeconds = Math.max(0, (Date.now() - (audioRecorderState.startTime || Date.now()) - pausedExtra) / 1000);
            audioRecorderState.stream = null;
            audioRecorderState.analyser = null;

            mr.onstop = () => {
                const chunks = audioRecorderState.chunks;
                audioRecorderState.mediaRecorder = null;
                audioRecorderState.chunks = [];
                if (!chunks.length) {
                    console.warn('Nenhum dado de áudio gravado.');
                    return;
                }
                const blob = new Blob(chunks, { type: 'audio/webm' });
                doSendAudioToServer(blob, durationSeconds);
            };
            if (mr.state === 'recording' || mr.state === 'paused') mr.stop();
        }

        /**
         * Cria mensagem de áudio no banco, POST para webhook agente-no-whatsapp e atualiza a UI
         */
        async function doSendAudioToServer(blob, durationSeconds) {
            if (guardApiOficialWindowBlocked()) return;
            if (!currentConversationId) {
                console.warn('Nenhuma conversa selecionada');
                return;
            }

            let userIdFromTable = currentUserId;
            if (!userIdFromTable) {
                try {
                    userIdFromTable = await getUserIdFromAuth();
                } catch (e) {
                    if (e.message === 'STATUS_BLOQUEADO') return;
                    throw e;
                }
                if (!userIdFromTable) {
                    showToast('Erro: usuário nao identificado.', 'error');
                    return;
                }
                currentUserId = userIdFromTable;
            }

            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) {
                showToast('ID de conversa inválido.', 'error');
                return;
            }

            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;

            const now = new Date().toISOString();
            const tempMessageId = 'temp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9);
            const clockIcon = '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>';
            const audioId = 'audio-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
            const blobUrl = URL.createObjectURL(blob);
            const optimisticReplyPreview = (replyingToMessageId && replyingToPreviewAuthor != null && replyingToPreviewText != null)
                ? `<div class="message-reply-preview" data-reply-to-evolution-id="${escapeHtml(String(replyingToMessageId))}" role="button" tabindex="0" title="Ir para a mensagem"><div class="message-reply-preview-author">${escapeHtml(replyingToPreviewAuthor)}</div><div class="message-reply-preview-text">${escapeHtml(replyingToPreviewText)}</div></div>`
                : '';
            const knownDur = (Number.isFinite(durationSeconds) && durationSeconds > 0) ? durationSeconds : 0;
            const knownDurAttr = knownDur > 0 ? ` data-known-duration="${knownDur}"` : '';
            const timeLabel = knownDur > 0 ? ('0:00 / ' + formatAudioTime(knownDur)) : '0:00 / 0:00';
            const audioWidgetHtml = `
<div class="message-media message-media-audio audio-player-widget" data-audio-id="${audioId}">
  <audio preload="metadata" src="${blobUrl}" data-blob-url="${blobUrl}"${knownDurAttr}></audio>
  <button type="button" class="audio-player-btn" aria-label="Reproduzir">
    <span class="icon-play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
    <span class="icon-pause"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></span>
  </button>
  <div class="audio-player-waveform">
    <span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span><span class="bar" style="height:8px"></span><span class="bar" style="height:20px"></span><span class="bar" style="height:12px"></span><span class="bar" style="height:18px"></span><span class="bar" style="height:6px"></span><span class="bar" style="height:14px"></span><span class="bar" style="height:10px"></span><span class="bar" style="height:16px"></span>
  </div>
  <div class="audio-player-main">
    <div class="audio-player-progress-wrap">
      <div class="audio-player-progress-fill"></div>
      <input type="range" class="audio-player-progress" min="0" max="100" value="0" aria-label="Posição do áudio"/>
    </div>
    <span class="audio-player-time">${timeLabel}</span>
  </div>
</div>`;
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message sent';
            messageDiv.setAttribute('data-message-id', tempMessageId);
            messageDiv.style.position = 'relative';
            messageDiv.innerHTML = `
                <div class="message-avatar">${getSentMessageAvatarHtml({})}</div>
                <div class="message-content">
                    ${optimisticReplyPreview}
                    <div class="message-content-inner">
                        <span class="message-leading-options">
                        <button class="message-options-btn" onclick="showMessageOptions(event, '${tempMessageId}', '')" title="Opcoes">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg>
                        </button>
                        </span>
                        <span class="message-body-block">${audioWidgetHtml}</span>
                        <span class="message-trailing-meta">
                        <span class="message-time">${formatMessageTime(now)}</span>
                        <span class="message-status-icon clock">${clockIcon}</span>
                        </span>
                    </div>
                </div>
                <div class="message-options-menu" id="messageOptions-${tempMessageId}"></div>
            `;
            appendDateDividerIfNeeded(messagesEl, now);
            messageDiv.setAttribute('data-message-created-at', now);
            messagesEl.appendChild(messageDiv);
            initAudioWidgetDurations(messageDiv);
            scheduleChatFloatingDateChipUpdate();
            messagesEl.scrollTop = messagesEl.scrollHeight;

            const { data: { session } } = await supabase.auth.getSession();
            if (!session?.access_token) {
                messageDiv.remove();
                showToast('Sessão expirada. Faça login novamente.', 'error');
                return;
            }

            const { data: conversaData, error: conversaError } = await supabase
                .from('SAAS_Conversas_Agentes')
                .select('idConexao, telefone')
                .eq('id', conversaIdNum)
                .single();
            if (conversaError || !conversaData?.idConexao) {
                messageDiv.remove();
                showToast('Conversa nao encontrada.', 'error');
                return;
            }
            const telefone = conversaData.telefone || '';

            const { data: conexaoData, error: conexaoDataError } = await supabase
                .from('SAAS_Conexões')
                .select('instanceName, Apikey')
                .eq('id', conversaData.idConexao)
                .single();
            if (conexaoDataError || !conexaoData) {
                messageDiv.remove();
                showToast('Erro ao obter dados da conexao.', 'error');
                return;
            }
            const instanceName = conexaoData.instanceName || '';
            const apikey = conexaoData.Apikey || '';

            const { data: newMessage, error: insertError } = await supabase
                .from('SAAS_Mensagens')
                .insert({
                    contaId: currentUserId,
                    conexaoId: conversaData.idConexao,
                    conversaId: conversaIdNum,
                    mensagem: '',
                    tipoMensagem: 'audiomessage',
                    fromMe: true,
                    enviada: false,
                    apagada: false,
                    messageEvolutionId: null,
                    mensagemRespondida: replyingToMessageId || null,
                    arquivoUrl: null,
                    created_at: now
                })
                .select()
                .single();

            if (insertError) {
                messageDiv.remove();
                showToast('Erro ao criar mensagem. Tente novamente.', 'error');
                return;
            }

            const idMensagem = newMessage.id;
            messageDiv.setAttribute('data-message-id', String(idMensagem));
            const menuEl = messageDiv.querySelector('.message-options-menu');
            if (menuEl) menuEl.id = 'messageOptions-' + idMensagem;
            const optBtn = messageDiv.querySelector('.message-options-btn');
            if (optBtn) optBtn.setAttribute('onclick', `showMessageOptions(event, ${idMensagem}, '')`);

            const dateObj = new Date(now);
            const dataEnvio = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
            const horaEnvio = `${String(dateObj.getHours()).padStart(2, '0')}:${String(dateObj.getMinutes()).padStart(2, '0')}:${String(dateObj.getSeconds()).padStart(2, '0')}`;

            const audioFileName = `audio-${dataEnvio}-${horaEnvio.replace(/:/g, '-')}.webm`;
            const form = buildAgenteWhatsappMidiaForm({
                idConexao: conversaData.idConexao,
                idMensagem: idMensagem,
                telefone: telefone,
                type: 'audioMessage',
                file: blob,
                fileName: audioFileName
            });

            postAgenteWhatsappMidia(form).then(res => {
                if (!res.ok) console.warn('Webhook agente-no-whatsapp (áudio) retornou:', res.status);
                else console.log('Áudio enviado via webhook.');
            }).catch(err => console.error('Erro webhook agente-no-whatsapp (áudio):', err));

            await supabase
                .from('SAAS_Conversas_Agentes')
                .update({ ultimaMensagem: now })
                .eq('id', conversaIdNum);

            const convItem = document.querySelector(`[data-conversation-id="${currentConversationId}"]`);
            if (convItem) {
                const time = convItem.querySelector('.conversation-time');
                updateConversationListPreview(convItem, { texto: '', tipoMensagem: 'audiomessage', fromMe: true });
                if (time) time.textContent = 'Agora';
            }

            if (replyingToMessageId) {
                replyingToMessageId = null;
                replyingToPreviewAuthor = null;
                replyingToPreviewText = null;
                const replyPreview = document.getElementById('replyPreview');
                if (replyPreview) replyPreview.classList.remove('show');
            }

            const messageInput = document.getElementById('messageInput');
            if (messageInput) {
                messageInput.value = '';
                autoResizeMessageInput();
            }
        }

        // ============================================
        // FUNÇÕES AUXILIARES
        // ============================================

        /**
         * Obtém as iniciais de um nome para exibir no avatar
         * @param {string} name - Nome completo
         * @returns {string} Iniciais (ex: "João Silva" -> "JS")
         */
        // Limpar telefone removendo @s.whatsapp.net
        function cleanPhoneNumber(phone) {
            if (!phone) return '';
            return phone.replace('@s.whatsapp.net', '').trim();
        }

        function getInitials(name) {
            if (!name) return '?';
            const parts = name.trim().split(' ');
            if (parts.length >= 2) {
                return (parts[0][0] + parts[1][0]).toUpperCase();
            }
            return name[0].toUpperCase();
        }

        /** Ícone de robô para mensagens enviadas pela IA (coluna IA = true) */
        const MESSAGE_AVATAR_ROBOT_ICON = '<span class="message-avatar-robot" title="IA"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="8.5" cy="15.5" r="1.5"/><circle cx="15.5" cy="15.5" r="1.5"/><path d="M8 11V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3"/><path d="M12 6V4"/><path d="M9 4h6"/></svg></span>';

        /**
         * Retorna HTML do avatar para mensagem enviada: robô se IA, senao iniciais "Voce"
         * @param {Object} msg - Dados da mensagem (pode ter IA ou ia)
         */
        function getSentMessageAvatarHtml(msg) {
            const isIA = msg && (msg.IA === true || msg.IA === 'true' || msg.IA === 1 || msg.ia === true || msg.ia === 1);
            if (isIA) return MESSAGE_AVATAR_ROBOT_ICON;
            const name = (currentSignedUserName || '').trim();
            if (name && name.toLowerCase() !== 'usuário') return getInitials(name);
            const email = (currentSignedUserEmail || '').trim();
            if (email) return email.charAt(0).toUpperCase();
            return 'V';
        }

        /**
         * Retorna true se a mensagem foi enviada pela IA (coluna IA = true, só em fromMe true)
         */
        function isMessageFromIA(msg) {
            return msg && (msg.IA === true || msg.IA === 'true' || msg.IA === 1 || msg.ia === true || msg.ia === 1);
        }

        /**
         * Retorna o HTML do avatar para mensagens recebidas (foto da conversa ou iniciais).
         */
        function getReceivedMessageAvatarHtml() {
            const savedName = (currentConversationSavedContactName || '').trim();
            const fallbackInitials = savedName ? getInitials(savedName) : 'C';
            if (currentConversationFotoPerfil) {
                const safeUrl = escapeHtml(currentConversationFotoPerfil);
                return `<div class="message-avatar">${fallbackInitials}<img class="message-avatar-img" src="${safeUrl}" alt="" onerror="this.remove()"></div>`;
            }
            return `<div class="message-avatar">${fallbackInitials}</div>`;
        }

        /**
         * Escapa HTML para prevenir XSS
         * @param {string} text - Texto a ser escapado
         * @returns {string} Texto escapado
         */
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        /**
         * Escapa o texto da mensagem e transforma URLs em links clicáveis (nova aba).
         */
        function formatMessageTextHtml(text) {
            if (text == null || text === '') return '';
            const str = String(text);

            function formatPlainSegment(segment) {
                if (!segment) return '';
                // WhatsApp-like: *texto* → negrito (asteriscos ocultos)
                const boldRegex = /\*((?!\s)[^*\n]+?(?<!\s))\*/g;
                let out = '';
                let last = 0;
                let m;
                while ((m = boldRegex.exec(segment)) !== null) {
                    out += escapeHtml(segment.slice(last, m.index));
                    out += `<strong class="message-bold">${escapeHtml(m[1])}</strong>`;
                    last = m.index + m[0].length;
                }
                out += escapeHtml(segment.slice(last));
                return out;
            }

            const urlRegex = /((?:https?:\/\/|www\.)[^\s<]+)/gi;
            let result = '';
            let lastIndex = 0;
            let match;
            while ((match = urlRegex.exec(str)) !== null) {
                result += formatPlainSegment(str.slice(lastIndex, match.index));
                let rawUrl = match[1];
                let trailing = '';
                while (/[.,;:!?)\]]$/.test(rawUrl)) {
                    trailing = rawUrl.slice(-1) + trailing;
                    rawUrl = rawUrl.slice(0, -1);
                }
                if (!rawUrl) {
                    result += formatPlainSegment(match[1]);
                } else {
                    const href = /^www\./i.test(rawUrl) ? ('https://' + rawUrl) : rawUrl;
                    if (!/^https?:\/\//i.test(href)) {
                        result += formatPlainSegment(match[1]);
                    } else {
                        result += `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="message-link">${escapeHtml(rawUrl)}</a>${formatPlainSegment(trailing)}`;
                    }
                }
                lastIndex = match.index + match[1].length;
            }
            result += formatPlainSegment(str.slice(lastIndex));
            return result;
        }

        /**
         * Escapa string para uso seguro em onclick inline com aspas simples.
         * Evita quebrar o JS quando a mensagem possui Enter/quebras de linha.
         */
        function escapeForInlineJsSingleQuoted(text) {
            return String(text ?? '')
                .replace(/\\/g, '\\\\')
                .replace(/'/g, "\\'")
                .replace(/\r/g, '\\r')
                .replace(/\n/g, '\\n');
        }

        /** Normaliza valor da coluna statusAtendimento (aberto, aguardando, fechado) ou filtro de aba agente-ia */
        function normalizeStatusAtendimento(s) {
            if (!s || typeof s !== 'string') return 'aberto';
            const v = s.trim().toLowerCase();
            if (v === 'aguardando' || v === 'fechado') return v;
            if (v === 'agente-ia' || v === 'agente ia' || v === 'agenteia') return 'agente-ia';
            return 'aberto';
        }

        /** Label do status para exibição */
        function getStatusAtendimentoLabel(s) {
            const v = normalizeStatusAtendimento(s);
            if (v === 'agente-ia') return 'IA';
            return v === 'aberto' ? 'Aberto' : v === 'aguardando' ? 'Aguardando' : 'Fechado';
        }

        /** Valor a persistir no Supabase (Aberto, Fechado, Aguardando) */
        function getStatusAtendimentoValueForDb(normalizedStatus) {
            if (normalizedStatus === 'aberto') return 'Aberto';
            if (normalizedStatus === 'aguardando') return 'Aguardando';
            return 'Fechado';
        }

        /** Retorna HTML dos botões de status no header (só mostra opcoes diferentes do status atual) */
        function getHeaderStatusButtonsHtml() {
            const s = currentConversationStatus;
            let html = '';
            if (s !== 'aberto') {
                html += `<button type="button" class="chat-header-status-btn" onclick="event.stopPropagation(); window.updateConversationStatusFromHeader('aberto')">Abrir</button>`;
            }
            if (s !== 'fechado') {
                if (html) html += '<span class="chat-header-status-sep">·</span>';
                html += `<button type="button" class="chat-header-status-btn" onclick="event.stopPropagation(); window.updateConversationStatusFromHeader('fechado')">Fechar</button>`;
            }
            if (s !== 'aguardando') {
                if (html) html += '<span class="chat-header-status-sep">·</span>';
                html += `<button type="button" class="chat-header-status-btn" onclick="event.stopPropagation(); window.updateConversationStatusFromHeader('aguardando')">Colocar em espera</button>`;
            }
            return html || '<span class="chat-header-status-current">' + getStatusAtendimentoLabel(s) + '</span>';
        }

        /** Atualiza status da conversa a partir do header e atualiza os botões */
        async function updateConversationStatusFromHeader(status) {
            if (!currentConversationId) return;
            const v = normalizeStatusAtendimento(status);
            await updateConversationStatus(currentConversationId, v);
            if (v === 'aberto') {
                await vincularAtendenteConversa(currentConversationId);
            }
            currentConversationStatus = v;
            const container = document.querySelector('.chat-header-status-actions');
            if (container) container.innerHTML = getHeaderStatusButtonsHtml();
            fetchConversationCountsByStatus(); // atualiza contagem nos filtros (Aberto, Aguardando, Fechado)
        }

        /**
         * Normaliza nota vinda do banco: vazio, só espaços, "null", "{}" etc. → sem conteudo visível.
         */
        function normalizeConversationNotaFromApi(raw) {
            if (raw == null) return '';
            if (typeof raw === 'object') {
                if (Array.isArray(raw)) return raw.length === 0 ? '' : JSON.stringify(raw);
                try {
                    const keys = Object.keys(raw);
                    return keys.length === 0 ? '' : JSON.stringify(raw);
                } catch {
                    return '';
                }
            }
            const s = String(raw);
            const t = s.trim();
            if (!t) return '';
            const tl = t.toLowerCase();
            if (tl === 'null' || tl === 'undefined') return '';
            if (t === '{}' || t === '[]') return '';
            return s;
        }

        function conversationNotaTemConteudoVisivel(val) {
            return normalizeConversationNotaFromApi(val).length > 0;
        }

        /** Mostra ou esconde o ícone de observações no cabeçalho conforme `currentConversationNota`. */
        function updateChatHeaderNotaIndicator() {
            const btn = document.getElementById('chatHeaderNotaBtn');
            if (!btn) return;
            const has = conversationNotaTemConteudoVisivel(currentConversationNota);
            btn.hidden = !has;
            if (has) {
                const t = normalizeConversationNotaFromApi(currentConversationNota).trim();
                const prev = t.length > 100 ? t.slice(0, 100) + '…' : t;
                btn.title = 'Observações: ' + prev;
            } else {
                btn.removeAttribute('title');
            }
        }

        function formatChatCustomFieldValorExibicao(tipo, valor) {
            if (valor == null || String(valor).trim() === '') return '—';
            const t = String(tipo || 'texto');
            if (t === 'boolean') {
                const s = String(valor).toLowerCase();
                if (s === 'true' || s === '1' || s === 'sim') return 'Sim';
                if (s === 'false' || s === '0' || s === 'nao' || s === 'nao') return 'Nao';
                return String(valor);
            }
            if (t === 'data') {
                const d = String(valor).slice(0, 10);
                if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
                    const [y, mo, da] = d.split('-');
                    return da + '/' + mo + '/' + y;
                }
                return String(valor);
            }
            return String(valor);
        }

        async function fetchChatContactCustomFieldsHtml(contatoId, contaId) {
            if (!contatoId || !contaId) return '<p class="contact-details-muted">Salve o contato ou grupo na agenda para ver campos personalizados.</p>';
            try {
                const { data: vals, error: e1 } = await supabase
                    .from('SAAS_Valores_Campos_Personalizados')
                    .select('id, idCampo, valor')
                    .eq('idContato', contatoId)
                    .eq('contaId', contaId);
                if (e1) throw e1;
                const rows = vals || [];
                if (rows.length === 0) {
                    return '<p class="contact-details-muted">Nenhum campo com valor. Use + para adicionar.</p>';
                }
                const ids = [...new Set(rows.map(r => r.idCampo).filter(Boolean))];
                const { data: campos, error: e2 } = await supabase
                    .from('SAAS_Campos_Personalizados')
                    .select('id, nome, tipo')
                    .eq('contaId', contaId)
                    .in('id', ids);
                if (e2) throw e2;
                const cmap = {};
                (campos || []).forEach(cp => { cmap[cp.id] = cp; });
                const sorted = rows.slice().sort((a, b) => {
                    const na = (cmap[a.idCampo]?.nome || '').localeCompare(cmap[b.idCampo]?.nome || '', 'pt-BR');
                    return na;
                });
                return '<div class="contact-details-cf-list">' + sorted.map(r => {
                    const cp = cmap[r.idCampo];
                    const nome = cp ? cp.nome : ('Campo #' + r.idCampo);
                    const tipo = cp ? cp.tipo : 'texto';
                    const disp = formatChatCustomFieldValorExibicao(tipo, r.valor);
                    const vid = Number(r.id);
                    const idCampoNum = Number(r.idCampo);
                    const rawVal = r.valor == null ? '' : String(r.valor);
                    const encRaw = encodeURIComponent(rawVal);
                    const encTipo = encodeURIComponent(String(tipo || 'texto'));
                    return '<div class="contact-details-cf-row">' +
                        '<div class="contact-details-cf-row-main">' +
                        '<span class="contact-details-cf-name">' + escapeHtml(nome) + '</span>' +
                        '<span class="contact-details-cf-val">' + escapeHtml(disp) + '</span></div>' +
                        '<div class="contact-details-cf-row-actions">' +
                        '<button type="button" class="contact-details-cf-row-btn" title="Editar" aria-label="Editar valor" ' +
                        'data-cf-vid="' + vid + '" data-cf-campo="' + idCampoNum + '" data-cf-tipo="' + escapeHtml(encTipo) + '" data-cf-raw="' + escapeHtml(encRaw) + '" ' +
                        'onclick="window.chatCfEditValorFromBtn(this)"><span aria-hidden="true">\u270E</span></button>' +
                        '<button type="button" class="contact-details-cf-row-btn danger" title="Remover" aria-label="Remover valor" ' +
                        'onclick="window.removerChatCampoPersonalizadoValor(' + vid + ')">&times;</button>' +
                        '</div></div>';
                }).join('') + '</div>';
            } catch (e) {
                console.warn('Campos personalizados (chat):', e);
                return '<p class="contact-details-muted">Nao foi possível carregar os campos.</p>';
            }
        }

        function mountChatCampoValorInputByTipo(tipo) {
            const wrap = document.getElementById('chatCampoValorDynamicMount');
            if (!wrap) return;
            const t = String(tipo || 'texto');
            if (t === 'boolean') {
                wrap.innerHTML = '<select id="chatCampoValorBoolean" class="chat-cf-select" style="margin-bottom:0"><option value="true">Sim</option><option value="false">Nao</option></select>';
                return;
            }
            if (t === 'numero') {
                wrap.innerHTML = '<input type="number" id="chatCampoValorInputNum" class="chat-cf-input" step="any" placeholder="0" style="margin-bottom:0">';
                return;
            }
            if (t === 'data') {
                wrap.innerHTML = '<input type="date" id="chatCampoValorInputDate" class="chat-cf-input" style="margin-bottom:0">';
                return;
            }
            wrap.innerHTML = '<input type="text" id="chatCampoValorInputText" class="chat-cf-input" placeholder="Digite o valor" style="margin-bottom:0">';
        }

        window.onChatCampoValorSelectChange = function onChatCampoValorSelectChange() {
            const sel = document.getElementById('chatCampoValorSelect');
            if (!sel || sel.disabled) return;
            if (!sel.value || sel.value === '') {
                const wrap = document.getElementById('chatCampoValorDynamicMount');
                if (wrap) {
                    wrap.innerHTML = '<input type="text" id="chatCampoValorInputText" class="chat-cf-input" placeholder="Selecione um campo acima" style="margin-bottom:0" disabled>';
                }
                return;
            }
            const opt = sel.options[sel.selectedIndex];
            const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
            mountChatCampoValorInputByTipo(tipo);
        };

        window.closeChatCampoValorModal = function closeChatCampoValorModal() {
            chatCampoValorModalRowId = null;
            const sel = document.getElementById('chatCampoValorSelect');
            if (sel) sel.disabled = false;
            document.getElementById('chatCampoValorModalOverlay')?.classList.remove('show');
        };

        window.openChatCampoValorModal = async function openChatCampoValorModal() {
            chatCampoValorModalRowId = null;
            const modal = document.getElementById('chatCampoValorModalOverlay');
            const sel = document.getElementById('chatCampoValorSelect');
            const titleEl = document.getElementById('chatCampoValorModalTitle');
            if (!modal || !sel || !currentConversationContatoId || !currentUserId) {
                showToast('Salve o contato ou grupo na agenda antes de atribuir campos.', 'info');
                return;
            }
            sel.disabled = false;
            if (titleEl) titleEl.textContent = 'Adicionar valor';
            try {
                const { data: campos, error } = await supabase
                    .from('SAAS_Campos_Personalizados')
                    .select('id, nome, tipo')
                    .eq('contaId', currentUserId)
                    .order('nome', { ascending: true });
                if (error) throw error;
                const list = campos || [];
                if (list.length === 0) {
                    showToast('Cadastre campos em Configuracoes primeiro.', 'info');
                    return;
                }
                sel.innerHTML = '<option value="" selected>Selecione um campo</option>' + list.map(c =>
                    '<option value="' + escapeHtml(String(c.id)) + '" data-tipo="' + escapeHtml(String(c.tipo || 'texto')) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>'
                ).join('');
                onChatCampoValorSelectChange();
                modal.classList.add('show');
            } catch (e) {
                console.warn(e);
                showToast('Nao foi possível carregar os campos.', 'error');
            }
        };

        window.chatCfEditValorFromBtn = function chatCfEditValorFromBtn(btn) {
            if (!btn || !currentConversationContatoId || !currentUserId) return;
            chatCampoValorModalRowId = Number(btn.getAttribute('data-cf-vid'));
            const idCampo = Number(btn.getAttribute('data-cf-campo'));
            let tipo = 'texto';
            let rawVal = '';
            try {
                tipo = decodeURIComponent(btn.getAttribute('data-cf-tipo') || 'texto');
            } catch (e) { tipo = 'texto'; }
            try {
                rawVal = decodeURIComponent(btn.getAttribute('data-cf-raw') || '');
            } catch (e) { rawVal = ''; }
            const modal = document.getElementById('chatCampoValorModalOverlay');
            const sel = document.getElementById('chatCampoValorSelect');
            const titleEl = document.getElementById('chatCampoValorModalTitle');
            if (!modal || !sel || !Number.isFinite(chatCampoValorModalRowId) || !Number.isFinite(idCampo)) return;
            sel.disabled = true;
            if (titleEl) titleEl.textContent = 'Editar valor';
            void (async () => {
                try {
                    const { data: campos, error } = await supabase
                        .from('SAAS_Campos_Personalizados')
                        .select('id, nome, tipo')
                        .eq('contaId', currentUserId)
                        .order('nome', { ascending: true });
                    if (error) throw error;
                    const list = campos || [];
                    sel.innerHTML = list.map(c =>
                        '<option value="' + escapeHtml(String(c.id)) + '" data-tipo="' + escapeHtml(String(c.tipo || 'texto')) + '">' + escapeHtml(c.nome || ('Campo ' + c.id)) + '</option>'
                    ).join('');
                    sel.value = String(idCampo);
                    mountChatCampoValorInputByTipo(tipo);
                    const t = String(tipo || 'texto');
                    const v = rawVal == null ? '' : String(rawVal);
                    if (t === 'boolean') {
                        const b = document.getElementById('chatCampoValorBoolean');
                        if (b) b.value = (v === 'true' || v === '1' || v.toLowerCase() === 'sim') ? 'true' : 'false';
                    } else if (t === 'numero') {
                        const n = document.getElementById('chatCampoValorInputNum');
                        if (n) n.value = v;
                    } else if (t === 'data') {
                        const d = document.getElementById('chatCampoValorInputDate');
                        if (d) d.value = v.length >= 10 ? v.slice(0, 10) : v;
                    } else {
                        const tx = document.getElementById('chatCampoValorInputText');
                        if (tx) tx.value = v;
                    }
                    modal.classList.add('show');
                } catch (e) {
                    console.warn(e);
                    showToast('Nao foi possível abrir a edicao.', 'error');
                    sel.disabled = false;
                    chatCampoValorModalRowId = null;
                }
            })();
        };

        window.saveChatCampoValorModal = async function saveChatCampoValorModal() {
            const sel = document.getElementById('chatCampoValorSelect');
            if (!sel || !currentConversationContatoId || !currentUserId) return;
            const idCampo = parseInt(sel.value, 10);
            if (!Number.isFinite(idCampo)) { showToast('Selecione um campo.', 'error'); return; }
            const isEdit = chatCampoValorModalRowId != null;
            const opt = sel.options[sel.selectedIndex];
            const tipo = opt ? (opt.getAttribute('data-tipo') || 'texto') : 'texto';
            let valorStr = '';
            if (tipo === 'boolean') {
                const b = document.getElementById('chatCampoValorBoolean');
                valorStr = b ? String(b.value) : 'false';
            } else if (tipo === 'numero') {
                const n = document.getElementById('chatCampoValorInputNum');
                if (!n || n.value === '' || n.value == null) { showToast('Informe um numero.', 'error'); return; }
                valorStr = String(n.value);
            } else if (tipo === 'data') {
                const d = document.getElementById('chatCampoValorInputDate');
                if (!d || !d.value) { showToast('Informe a data.', 'error'); return; }
                valorStr = d.value;
            } else {
                const t = document.getElementById('chatCampoValorInputText');
                valorStr = (t && t.value != null) ? String(t.value).trim() : '';
                if (valorStr === '') { showToast('Informe o valor.', 'error'); return; }
            }
            const btn = document.getElementById('chatCampoValorSaveBtn');
            if (btn) btn.disabled = true;
            try {
                if (isEdit) {
                    const { error } = await supabase
                        .from('SAAS_Valores_Campos_Personalizados')
                        .update({ valor: valorStr })
                        .eq('id', chatCampoValorModalRowId)
                        .eq('contaId', currentUserId);
                    if (error) throw error;
                } else {
                    const { error } = await supabase.from('SAAS_Valores_Campos_Personalizados').upsert(
                        { idCampo, idContato: currentConversationContatoId, contaId: currentUserId, valor: valorStr },
                        { onConflict: 'idCampo,idContato' }
                    );
                    if (error) throw error;
                }
                showToast('Valor salvo.', 'success');
                window.closeChatCampoValorModal();
                await populateContactDetailsSidePanelExtras();
            } catch (e) {
                console.warn(e);
                showToast('Nao foi possível salvar.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        };

        window.removerChatCampoPersonalizadoValor = async function removerChatCampoPersonalizadoValor(valorId) {
            if (!valorId || !currentUserId) return;
            if (!confirm('Remover este valor do campo?')) return;
            try {
                const { error } = await supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', valorId).eq('contaId', currentUserId);
                if (error) throw error;
                showToast('Valor removido.', 'success');
                await populateContactDetailsSidePanelExtras();
            } catch (e) {
                console.warn(e);
                showToast('Nao foi possível remover.', 'error');
            }
        };

        async function fetchCrmCardsForChatContactDetails(contatoId, telefoneOpt) {
            const chave = 'crm|' + contatoId + '|' + (telefoneOpt || currentConversationPhone || '');
            const cards = await juntarConsulta(chave, () => fetchCrmCardsForChatContactDetailsAgora(contatoId, telefoneOpt));
            return Array.isArray(cards) ? cards.slice() : cards;
        }

        async function fetchCrmCardsForChatContactDetailsAgora(contatoId, telefoneOpt) {
            const cidNum = Number(contatoId);
            const hasCid = Number.isFinite(cidNum) && cidNum > 0;
            let cards = [];
            if (hasCid) {
                const { data, error } = await supabase
                    .from('SAAS_Cards_Quadros')
                    .select('id, nome, valor, observacoes, quadroId, etapaQuadroId, contatoId, contato')
                    .eq('contatoId', cidNum);
                if (error) {
                    console.warn('CRM cards (detalhes do contato):', error);
                } else {
                    cards = data || [];
                }
            }
            // Fallback: cards vinculados pelo telefone (coluna contato) quando contatoId ainda nao bate.
            const phoneLookups = (typeof getTelefoneDbLookupValues === 'function')
                ? getTelefoneDbLookupValues(telefoneOpt || currentConversationPhone || '')
                : [];
            if ((!cards || !cards.length) && phoneLookups.length) {
                const { data: byPhone, error: phoneErr } = await supabase
                    .from('SAAS_Cards_Quadros')
                    .select('id, nome, valor, observacoes, quadroId, etapaQuadroId, contatoId, contato')
                    .in('contato', phoneLookups);
                if (phoneErr) {
                    console.warn('CRM cards por telefone (detalhes):', phoneErr);
                } else if (byPhone && byPhone.length) {
                    cards = byPhone;
                    // Repara vinculo contatoId nos cards quando conversa ja tem contato.
                    if (hasCid) {
                        const idsToFix = byPhone
                            .filter(c => c.id != null && Number(c.contatoId) !== cidNum)
                            .map(c => c.id);
                        if (idsToFix.length) {
                            void supabase
                                .from('SAAS_Cards_Quadros')
                                .update({ contatoId: cidNum })
                                .in('id', idsToFix)
                                .then(({ error: fixErr }) => {
                                    if (fixErr) console.warn('CRM reparar contatoId nos cards:', fixErr);
                                });
                        }
                    }
                }
            }
            if (!cards || cards.length === 0) return [];
            const qIds = [...new Set(cards.map(c => Number(c.quadroId)).filter(n => Number.isFinite(n) && n > 0))];
            const eIds = [...new Set(cards.map(c => Number(c.etapaQuadroId)).filter(n => Number.isFinite(n) && n > 0))];
            const qMap = new Map();
            const eMap = new Map();
            const eTipoMap = new Map();
            if (qIds.length) {
                const { data: qs, error: qErr } = await supabase.from('SAAS_Quadros').select('id, nome').in('id', qIds);
                if (qErr) console.warn('CRM quadros (detalhes):', qErr);
                (qs || []).forEach(q => qMap.set(String(q.id), String(q.nome || ('Quadro ' + q.id))));
            }
            if (eIds.length) {
                const { data: es, error: eErr } = await supabase.from('SAAS_Etapas_Quadros').select('id, nome, tipoEtapa').in('id', eIds);
                if (eErr) console.warn('CRM etapas (detalhes):', eErr);
                (es || []).forEach(e => {
                    eMap.set(String(e.id), String(e.nome || ('Etapa ' + e.id)));
                    const tipoRaw = e.tipoEtapa != null ? String(e.tipoEtapa).trim() : '';
                    eTipoMap.set(String(e.id), (tipoRaw === 'venda' || tipoRaw === 'agendamento' || tipoRaw === 'perda') ? tipoRaw : null);
                });
            }
            return cards.map(c => ({
                ...c,
                quadroNome: c.quadroId != null ? (qMap.get(String(c.quadroId)) || 'Quadro') : 'Quadro',
                etapaNome: c.etapaQuadroId != null ? (eMap.get(String(c.etapaQuadroId)) || 'Etapa') : 'Etapa',
                etapaTipo: c.etapaQuadroId != null ? (eTipoMap.get(String(c.etapaQuadroId)) || null) : null
            }));
        }

        function chatContactDetailCrmTipoIconHtml(tipo) {
            const t = String(tipo || '').trim();
            if (t === 'venda') {
                return '<span class="contact-details-crm-tipo-icon venda" title="Etapa de venda"><span class="material-symbols-rounded" aria-hidden="true">payments</span></span>';
            }
            if (t === 'perda') {
                return '<span class="contact-details-crm-tipo-icon perda" title="Etapa de perda"><span class="material-symbols-rounded" aria-hidden="true">close</span></span>';
            }
            if (t === 'agendamento') {
                return '<span class="contact-details-crm-tipo-icon agendamento" title="Etapa de agendamento"><span class="material-symbols-rounded" aria-hidden="true">event</span></span>';
            }
            return '';
        }

        function getCrmTiposFromPreviewList(previewList) {
            const tipos = new Set();
            (previewList || []).forEach(item => {
                const t = item && item.etapaTipo != null ? String(item.etapaTipo).trim() : '';
                if (t === 'venda' || t === 'agendamento' || t === 'perda') tipos.add(t);
            });
            return tipos;
        }

        function conversationListCrmTipoIconsHtml(previewList, crmPreviewEnc) {
            const tipos = getCrmTiposFromPreviewList(previewList);
            if (!tipos.size) return '';
            const order = ['venda', 'agendamento', 'perda'];
            const titles = { venda: 'Etapa de venda', agendamento: 'Etapa de agendamento', perda: 'Etapa de perda' };
            const icons = { venda: 'payments', agendamento: 'event', perda: 'close' };
            const attrs = crmPreviewEnc
                ? ' data-crm-preview="' + crmPreviewEnc + '" onmouseenter="window.showConversationCrmPreview(event)" onmousemove="window.moveConversationCrmPreview(event)" onmouseleave="window.hideConversationCrmPreview()" onclick="window.openConversationContactDetailsFromList(event)"'
                : '';
            const parts = order.filter(t => tipos.has(t)).map(t =>
                '<button type="button" class="conversation-crm-tipo-icon ' + t + '" title="' + titles[t] + '" aria-label="' + titles[t] + '"' + attrs + '><span class="material-symbols-rounded" aria-hidden="true">' + icons[t] + '</span></button>'
            );
            return '<span class="conversation-crm-tipo-icons">' + parts.join('') + '</span>';
        }

        async function fetchChatContactEtiquetasBundle(contatoId, contaId) {
            const b = await juntarConsulta('etiquetas|' + contatoId + '|' + contaId, () => fetchChatContactEtiquetasBundleAgora(contatoId, contaId));
            return { all: b.all.slice(), linkedIds: new Set(b.linkedIds) };
        }

        async function fetchChatContactEtiquetasBundleAgora(contatoId, contaId) {
            try {
                // Etiquetas da conta (o chat não cria etiquetas) e vínculos do contato (sempre atualizados), juntos.
                const [{ data: allE, error: e1 }, { data: links, error: e2 }] = await Promise.all([
                    listaDaConta('etiquetas|' + contaId, () => supabase
                        .from('SAAS_Etiquetas')
                        .select('id, nome, cor')
                        .eq('contaId', contaId)
                        .order('nome')),
                    supabase
                        .from('SAAS_Contatos_Etiquetas')
                        .select('etiquetaId')
                        .eq('contatoId', contatoId)
                        .eq('contaId', contaId)
                ]);
                if (e1) throw e1;
                if (e2) throw e2;
                const linkedIds = new Set((links || []).map(r => String(r.etiquetaId)));
                return { all: allE || [], linkedIds };
            } catch (err) {
                console.warn('Etiquetas (detalhes do contato):', err);
                return { all: [], linkedIds: new Set() };
            }
        }

        function buildChatContactDetailsEtiquetasChipsHtml(allEtiquetas, linkedIds) {
            const linked = (allEtiquetas || []).filter(e => linkedIds.has(String(e.id)));
            if (!linked.length) {
                return '<span class="contact-detail-etiquetas-empty-hint">Nenhuma etiqueta vinculada.</span>';
            }
            return linked.map(e => {
                const eidNum = Number(e.id);
                if (!Number.isFinite(eidNum)) return '';
                const corRaw = (e.cor && String(e.cor).trim()) || '#6b7280';
                const safeCor = /^#[0-9a-fA-F]{6}$/i.test(corRaw) ? corRaw : '#6b7280';
                const bg = safeCor + '28';
                return '<span class="contact-detail-etiqueta-chip etiqueta-tag" style="background:' + bg + ';color:' + escapeHtml(safeCor) + ';border-color:' + escapeHtml(safeCor) + '33">' +
                    '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px">' + escapeHtml(e.nome || 'Sem nome') + '</span>' +
                    '<button type="button" class="contact-detail-etiqueta-chip-remove" aria-label="Remover etiqueta" onclick="event.stopPropagation();window.chatContactDetailEtiquetaRemove(' + eidNum + ')">\u00d7</button>' +
                    '</span>';
            }).filter(Boolean).join('');
        }

        function etiquetaNomeNormalizadoParaBusca(str) {
            return (str || '')
                .normalize('NFD')
                .replace(/\p{M}/gu, '')
                .toLowerCase();
        }

        function buildChatContactDetailsEtiquetasPickerListHtml(allEtiquetas, linkedIds) {
            if (!allEtiquetas.length) {
                return '<div class="contact-detail-etiqueta-empty">Nenhuma etiqueta na conta. Crie na pagina de contatos.</div>';
            }
            const rows = allEtiquetas.map(e => {
                const eidNum = Number(e.id);
                if (!Number.isFinite(eidNum)) return '';
                const id = String(e.id);
                const on = linkedIds.has(id);
                const corRaw = (e.cor && String(e.cor).trim()) || '#6b7280';
                const safeCor = /^#[0-9a-fA-F]{6}$/i.test(corRaw) ? corRaw : '#6b7280';
                const searchKey = etiquetaNomeNormalizadoParaBusca(e.nome || '');
                return '<button type="button" class="contact-detail-etiqueta-pick-row' + (on ? ' is-on' : '') + '" data-eid="' + eidNum + '" data-search="' + escapeHtml(searchKey) + '" data-on="' + (on ? '1' : '0') + '" onclick="window.chatContactDetailEtiquetaToggle(' + eidNum + ')">' +
                    '<span class="contact-detail-etiqueta-pick-dot" style="background:' + escapeHtml(safeCor) + '"></span>' +
                    '<span class="contact-detail-etiqueta-pick-label">' + escapeHtml(e.nome || 'Sem nome') + '</span>' +
                    '<span class="contact-detail-etiqueta-pick-check">' + (on ? '&#10003;' : '') + '</span>' +
                    '</button>';
            }).filter(Boolean).join('');
            return rows || '<div class="contact-detail-etiqueta-empty">Nenhuma etiqueta listável.</div>';
        }

        function applyContactDetailsEtiquetasSearchFilter() {
            const input = document.getElementById('contactDetailsEtiquetasSearch');
            const list = document.getElementById('contactDetailsEtiquetasMount');
            if (!input || !list) return;
            const term = etiquetaNomeNormalizadoParaBusca((input.value || '').trim());
            list.querySelectorAll('.contact-detail-etiqueta-pick-row').forEach(row => {
                const name = row.getAttribute('data-search') || '';
                row.style.display = !term || name.includes(term) ? '' : 'none';
            });
        }

        async function refreshContactDetailsEtiquetasOnly() {
            const chipsEl = document.getElementById('contactDetailsEtiquetasChipsMount');
            const listEl = document.getElementById('contactDetailsEtiquetasMount');
            const cid = currentConversationContatoId;
            const contaId = currentUserId;
            if (!chipsEl || !listEl || !cid || !contaId) return;
            try {
                const bundle = await fetchChatContactEtiquetasBundle(cid, contaId);
                chipsEl.innerHTML = buildChatContactDetailsEtiquetasChipsHtml(bundle.all, bundle.linkedIds);
                listEl.innerHTML = buildChatContactDetailsEtiquetasPickerListHtml(bundle.all, bundle.linkedIds);
                const s = document.getElementById('contactDetailsEtiquetasSearch');
                if (s) s.oninput = applyContactDetailsEtiquetasSearchFilter;
                applyContactDetailsEtiquetasSearchFilter();
            } catch (e) {
                console.warn('Atualizar etiquetas no painel:', e);
            }
            void refreshChatHeaderMetaIfPresent();
        }

        let contactDetailsRealtimeSyncSeq = 0;
        let contactDetailsRealtimeSyncTimer = null;
        let pendingDetailsRealtimeNew = null;
        let pendingDetailsRealtimeOld = null;
        let etiquetasRealtimeRefreshTimer = null;

        function sameNullableId(a, b) {
            const sa = a == null || a === '' ? '' : String(a);
            const sb = b == null || b === '' ? '' : String(b);
            return sa === sb;
        }

        function conversationDetailsFieldsChanged(oldRow, newRow) {
            if (!newRow) return false;
            if (!oldRow) {
                // Sem old (replica identity): compara com o estado ja carregado da conversa aberta
                return !sameNullableId(currentConversationAtendenteId, newRow.atendente)
                    || !sameNullableId(currentConversationSetorId, newRow.setorId)
                    || !sameNullableId(currentConversationIdAgente, newRow.idAgente)
                    || !sameNullableId(currentConversationConexaoId, newRow.idConexao)
                    || !sameNullableId(currentConversationContatoId, newRow.contatoId)
                    || String(currentConversationNota || '') !== String(normalizeConversationNotaFromApi(newRow.nota) || '')
                    || (newRow.statusAtendimento && normalizeStatusAtendimento(newRow.statusAtendimento) !== currentConversationStatus);
            }
            return !sameNullableId(oldRow.atendente, newRow.atendente)
                || !sameNullableId(oldRow.setorId, newRow.setorId)
                || !sameNullableId(oldRow.idAgente, newRow.idAgente)
                || !sameNullableId(oldRow.idConexao, newRow.idConexao)
                || !sameNullableId(oldRow.contatoId, newRow.contatoId)
                || String(oldRow.nota ?? '') !== String(newRow.nota ?? '')
                || String(oldRow.statusAtendimento ?? '') !== String(newRow.statusAtendimento ?? '');
        }

        function updateContactDetailsConexaoDisplay() {
            const nameEl = document.getElementById('contactDetailsConexaoNomeDisplay');
            const phoneEl = document.getElementById('contactDetailsConexaoPhoneDisplay');
            if (nameEl) nameEl.textContent = currentConversationConexaoName || '—';
            if (phoneEl) {
                phoneEl.innerHTML = '<span>Telefone</span> ' + escapeHtml(currentConversationConexaoPhone || '—');
            }
            const wrap = document.querySelector('#chatArea .chat-header-name-wrap');
            let tag = document.getElementById('chatHeaderConexaoTag');
            if (currentConversationConexaoName) {
                if (tag) {
                    tag.textContent = currentConversationConexaoName;
                } else if (wrap) {
                    tag = document.createElement('span');
                    tag.id = 'chatHeaderConexaoTag';
                    tag.className = 'chat-header-conexao-tag';
                    tag.textContent = currentConversationConexaoName;
                    wrap.appendChild(tag);
                }
            } else if (tag) {
                tag.remove();
            }
        }

        async function resolveSetorNomeById(setorId, contaId) {
            if (setorId == null || setorId === '') return null;
            try {
                let q = supabase.from('SAAS_Setores').select('nome').eq('id', setorId);
                const cid = contaId || currentUserId;
                if (cid) q = q.eq('contaId', cid);
                const { data } = await q.maybeSingle();
                return data && data.nome != null ? String(data.nome).trim() || null : null;
            } catch (_) {
                return null;
            }
        }

        async function resolveAgenteNomeByIdForDetails(agenteId, contaId) {
            if (agenteId == null || agenteId === '') return null;
            try {
                let q = supabase.from('SAAS_AgentesIA').select('nome').eq('id', agenteId);
                const cid = contaId || currentUserId;
                if (cid) q = q.eq('contaId', cid);
                const { data } = await q.maybeSingle();
                return data && data.nome != null ? String(data.nome).trim() || null : null;
            } catch (_) {
                return null;
            }
        }

        function scheduleRefreshContactDetailsEtiquetasRealtime() {
            clearTimeout(etiquetasRealtimeRefreshTimer);
            etiquetasRealtimeRefreshTimer = setTimeout(() => {
                void refreshContactDetailsEtiquetasOnly();
            }, 120);
        }

        function scheduleSyncOpenConversationDetailsFromRealtime(newRow, oldRow) {
            if (!newRow || !currentConversationId) return;
            if (String(newRow.id) !== String(currentConversationId)) return;
            if (!conversationDetailsFieldsChanged(oldRow, newRow)) return;
            pendingDetailsRealtimeNew = newRow;
            pendingDetailsRealtimeOld = oldRow || null;
            clearTimeout(contactDetailsRealtimeSyncTimer);
            contactDetailsRealtimeSyncTimer = setTimeout(() => {
                const n = pendingDetailsRealtimeNew;
                const o = pendingDetailsRealtimeOld;
                pendingDetailsRealtimeNew = null;
                pendingDetailsRealtimeOld = null;
                void syncOpenConversationDetailsFromRealtime(n, o);
            }, 80);
        }

        /** Atualiza painel de detalhes (e header) quando a conversa aberta muda via Realtime. */
        async function syncOpenConversationDetailsFromRealtime(newRow, oldRow) {
            if (!newRow || !currentConversationId) return;
            if (String(newRow.id) !== String(currentConversationId)) return;
            const seq = ++contactDetailsRealtimeSyncSeq;
            const old = oldRow || {};

            const atendenteMudou = !sameNullableId(old.atendente, newRow.atendente);
            const setorMudou = !sameNullableId(old.setorId, newRow.setorId);
            const agenteMudou = !sameNullableId(old.idAgente, newRow.idAgente);
            const conexaoMudou = !sameNullableId(old.idConexao, newRow.idConexao);
            const contatoMudou = !sameNullableId(old.contatoId, newRow.contatoId);
            const notaMudou = String(old.nota ?? '') !== String(newRow.nota ?? '');
            const statusMudou = String(old.statusAtendimento ?? '') !== String(newRow.statusAtendimento ?? '');

            if (statusMudou && newRow.statusAtendimento) {
                currentConversationStatus = normalizeStatusAtendimento(newRow.statusAtendimento);
                const statusActions = document.querySelector('#chatArea .chat-header-status-actions');
                if (statusActions) statusActions.innerHTML = getHeaderStatusButtonsHtml();
            }

            if (notaMudou) {
                currentConversationNota = normalizeConversationNotaFromApi(newRow.nota);
                const notaInput = document.getElementById('contactDetailsNotaInput');
                if (notaInput && document.activeElement !== notaInput) {
                    notaInput.value = currentConversationNota || '';
                    updateContactDetailsNotaSaveButtonVisibility();
                }
                updateChatHeaderNotaIndicator();
            }

            if (contatoMudou) {
                const cidNum = newRow.contatoId != null ? Number(newRow.contatoId) : NaN;
                currentConversationContatoId = Number.isFinite(cidNum) && cidNum > 0 ? cidNum : null;
            }

            if (atendenteMudou) {
                if (newRow.atendente == null || newRow.atendente === '') {
                    currentConversationAtendenteId = null;
                    currentConversationAtendenteNome = null;
                } else {
                    currentConversationAtendenteId = String(newRow.atendente);
                    const resolved = await resolveAtendenteNomeById(newRow.atendente, currentUserId || newRow.contaId);
                    if (seq !== contactDetailsRealtimeSyncSeq) return;
                    currentConversationAtendenteNome = resolved || null;
                }
                const atendEl = document.getElementById('contactDetailsAtendenteNomeDisplay');
                if (atendEl) {
                    atendEl.textContent = currentConversationAtendenteNome || '—';
                    atendEl.style.display = '';
                }
                const transferPanel = document.getElementById('contactDetailsTransferPanel');
                const transferBtn = document.getElementById('contactDetailsTransferToggleBtn');
                if (transferPanel) transferPanel.setAttribute('hidden', '');
                if (transferBtn) transferBtn.setAttribute('aria-expanded', 'false');
                const listItemRt = document.querySelector('.conversation-item[data-conversation-id="' + String(newRow.id) + '"]');
                if (listItemRt) {
                    if (!currentConversationAtendenteId) {
                        listItemRt.setAttribute('data-atendente-id', '');
                        const iconRt = listItemRt.querySelector('.conversation-atendente-icon');
                        if (iconRt) iconRt.remove();
                    } else {
                        listItemRt.setAttribute('data-atendente-id', escapeDataAttr(currentConversationAtendenteId));
                        const tipRt = currentConversationAtendenteNome || 'Atendente atribuído';
                        const nameBlockRt = listItemRt.querySelector('.conversation-name-block');
                        let iconRt = listItemRt.querySelector('.conversation-atendente-icon');
                        if (iconRt) {
                            iconRt.setAttribute('data-atendente-nome', escapeDataAttr(tipRt));
                        } else if (nameBlockRt) {
                            nameBlockRt.insertAdjacentHTML('beforeend',
                                '<span class="conversation-atendente-icon" data-atendente-nome="' + escapeDataAttr(tipRt) + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>');
                        }
                    }
                }
                await updateChatHeaderAtendentePill();
                if (seq !== contactDetailsRealtimeSyncSeq) return;
                void populateContactDetailsAtendimentoTransfer();
            }

            if (setorMudou) {
                if (newRow.setorId == null || newRow.setorId === '') {
                    currentConversationSetorId = null;
                    currentConversationSetorNome = null;
                } else {
                    currentConversationSetorId = String(newRow.setorId);
                    currentConversationSetorNome = await resolveSetorNomeById(newRow.setorId, currentUserId || newRow.contaId);
                    if (seq !== contactDetailsRealtimeSyncSeq) return;
                }
                const setorEl = document.getElementById('contactDetailsSetorNomeDisplay');
                if (setorEl) {
                    setorEl.textContent = currentConversationSetorNome || '—';
                    setorEl.style.display = '';
                }
                const setorPanel = document.getElementById('contactDetailsSetorPanel');
                const setorBtn = document.getElementById('contactDetailsSetorToggleBtn');
                if (setorPanel) setorPanel.setAttribute('hidden', '');
                if (setorBtn) setorBtn.setAttribute('aria-expanded', 'false');
                const listItemSetorRt = document.querySelector('.conversation-item[data-conversation-id="' + String(newRow.id) + '"]');
                if (listItemSetorRt) {
                    listItemSetorRt.setAttribute(
                        'data-setor-id',
                        currentConversationSetorId ? escapeDataAttr(currentConversationSetorId) : ''
                    );
                }
                void populateContactDetailsSetorTransfer();
            }

            if (agenteMudou) {
                if (newRow.idAgente == null || newRow.idAgente === '') {
                    currentConversationIdAgente = null;
                    currentConversationAgenteNome = null;
                } else {
                    currentConversationIdAgente = String(newRow.idAgente);
                    currentConversationAgenteNome = await resolveAgenteNomeByIdForDetails(newRow.idAgente, currentUserId || newRow.contaId);
                    if (seq !== contactDetailsRealtimeSyncSeq) return;
                }
                const agenteEl = document.getElementById('contactDetailsAgenteNomeDisplay');
                if (agenteEl) {
                    agenteEl.textContent = currentConversationAgenteNome || '—';
                    agenteEl.style.display = '';
                }
                const agentePanel = document.getElementById('contactDetailsAgentePanel');
                const agenteBtn = document.getElementById('contactDetailsAgenteToggleBtn');
                if (agentePanel) agentePanel.setAttribute('hidden', '');
                if (agenteBtn) agenteBtn.setAttribute('aria-expanded', 'false');
                const listItemAgRt = document.querySelector('.conversation-item[data-conversation-id="' + String(newRow.id) + '"]');
                if (listItemAgRt) {
                    listItemAgRt.setAttribute(
                        'data-agente-id',
                        currentConversationIdAgente ? escapeDataAttr(currentConversationIdAgente) : ''
                    );
                }
                void populateContactDetailsAgenteTransfer();
            }

            if (conexaoMudou) {
                currentConversationConexaoName = null;
                currentConversationConexaoPhone = null;
                currentConversationConexaoId = null;
                currentConversationApiOficial = false;
                await resolveConversationApiOficialFromRow({
                    idConexao: newRow.idConexao,
                    SAAS_Conexões: null
                });
                if (seq !== contactDetailsRealtimeSyncSeq) return;
                updateContactDetailsConexaoDisplay();
            }

            if (contatoMudou) {
                await populateContactDetailsSidePanelExtras();
            } else if (atendenteMudou || setorMudou) {
                // Permissões de editar setor/agente dependem do atendente atual
                void populateContactDetailsSetorTransfer();
                void populateContactDetailsAgenteTransfer();
            }
        }

        function resetContactDetailsEtiquetasPicker() {
            const panel = document.getElementById('contactDetailsEtiquetasPickerPanel');
            const btn = document.getElementById('contactDetailsEtiquetasPickerToggle');
            const s = document.getElementById('contactDetailsEtiquetasSearch');
            if (panel) panel.setAttribute('hidden', '');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
            }
            if (s) s.value = '';
        }

        function toggleContactDetailsEtiquetasPicker(ev) {
            if (ev) ev.stopPropagation();
            const panel = document.getElementById('contactDetailsEtiquetasPickerPanel');
            const btn = document.getElementById('contactDetailsEtiquetasPickerToggle');
            if (!panel || !btn || btn.hidden) return;
            const opening = panel.hasAttribute('hidden');
            if (opening) {
                const listEl = document.getElementById('contactDetailsEtiquetasMount');
                if (listEl && !listEl.querySelector('.contact-detail-etiqueta-pick-row')) {
                    showToast('Nao tem etiquetas criadas.', 'info');
                    return;
                }
                panel.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
                const s = document.getElementById('contactDetailsEtiquetasSearch');
                if (s) {
                    s.value = '';
                    applyContactDetailsEtiquetasSearchFilter();
                    s.focus();
                }
            } else {
                panel.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
            }
        }

        function buildChatContactDetailsCrmHtml(cards) {
            if (!cards || !cards.length) {
                return '<p class="contact-details-muted contact-details-crm-empty">Nenhum card vinculado.</p>';
            }
            const rows = cards.map(card => {
                const qid = Number(card.quadroId);
                const cid = Number(card.id);
                if (!Number.isFinite(qid) || !Number.isFinite(cid) || qid <= 0 || cid <= 0) return '';
                const rawNome = card.nome != null ? String(card.nome).trim() : '';
                const digNome = rawNome.replace(/\D/g, '');
                const nomePareceTel = digNome.length >= 10 && digNome.length <= 15
                    && (digNome.length / Math.max(1, rawNome.replace(/[\s().\-+/]/g, '').length)) >= 0.7;
                const nomeContatoConversa = (currentConversationSavedContactName || currentContactName || '').trim();
                const titleText = (!nomePareceTel && rawNome)
                    ? rawNome
                    : (nomeContatoConversa || rawNome || ('Card #' + cid));
                const title = escapeHtml(titleText);
                const quadroLabel = card.quadroNome != null && String(card.quadroNome).trim() ? String(card.quadroNome) : 'Quadro';
                const etapaLabel = card.etapaNome != null && String(card.etapaNome).trim() ? String(card.etapaNome) : 'Etapa';
                const meta = escapeHtml(quadroLabel) + ' · ' + escapeHtml(etapaLabel) + chatContactDetailCrmTipoIconHtml(card.etapaTipo);
                return '<button type="button" class="contact-details-crm-row" onclick="window.openCrmCardFromContactDetails(' + qid + ',' + cid + ')">' +
                    '<span class="contact-details-crm-row-wrap">' +
                    '<span class="contact-details-crm-row-main">' +
                    '<span class="contact-details-crm-row-title">' + title + '</span>' +
                    '<span class="contact-details-crm-row-meta">' + meta + '</span></span>' +
                    '<span class="contact-details-crm-row-edit-btn" role="button" tabindex="0" title="Editar CRM/etapa" aria-label="Editar CRM ou etapa" onclick="event.stopPropagation();window.openContactDetailsCrmEditModal(' + cid + ')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();event.stopPropagation();window.openContactDetailsCrmEditModal(' + cid + ')}">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>' +
                    '</span></span></button>';
            }).filter(Boolean);
            if (!rows.length) {
                return '<p class="contact-details-muted contact-details-crm-empty">Nenhum card vinculado.</p>';
            }
            return '<div class="contact-details-crm-list">' + rows.join('') + '</div>';
        }

        async function populateContactDetailsSidePanelExtras() {
            const loadSeq = ++contactDetailsExtrasLoadSeq;
            const expectedConversationId = currentConversationId;
            const chipsEl = document.getElementById('contactDetailsEtiquetasChipsMount');
            const listEl = document.getElementById('contactDetailsEtiquetasMount');
            const crmEl = document.getElementById('contactDetailsCrmMount');
            const crmAddBtn = document.getElementById('contactDetailsCrmAddBtn');
            const cfEl = document.getElementById('contactDetailsCustomFieldsMount');
            const cfAddBtn = document.getElementById('contactDetailsCustomFieldsAddBtn');
            const etiquetasToggle = document.getElementById('contactDetailsEtiquetasPickerToggle');
            const etiquetasPanel = document.getElementById('contactDetailsEtiquetasPickerPanel');
            const etiquetasSearch = document.getElementById('contactDetailsEtiquetasSearch');
            try {
                if (!chipsEl || !listEl || !crmEl) return;
                const cidRaw = currentConversationContatoId;
                const cidNum = Number(cidRaw);
                const cid = Number.isFinite(cidNum) && cidNum > 0 ? cidNum : null;
                const contaId = currentUserId;
                const phoneForCrm = String(currentConversationPhone || '').replace(/\\'/g, "'");

                function stillCurrent() {
                    return loadSeq === contactDetailsExtrasLoadSeq
                        && String(currentConversationId || '') === String(expectedConversationId || '');
                }

                function hideCrmAddBtn() {
                    if (crmAddBtn) crmAddBtn.hidden = true;
                }

                function hideEtiquetasPickerChrome() {
                    if (etiquetasToggle) {
                        etiquetasToggle.hidden = true;
                        etiquetasToggle.setAttribute('aria-expanded', 'false');
                    }
                    if (etiquetasPanel) etiquetasPanel.setAttribute('hidden', '');
                    if (etiquetasSearch) etiquetasSearch.value = '';
                }

                if (!contaId) {
                    chipsEl.innerHTML = '<p class="contact-details-muted">Sessão indisponível.</p>';
                    listEl.innerHTML = '';
                    crmEl.innerHTML = '<p class="contact-details-muted">Sessão indisponível.</p>';
                    if (cfEl) cfEl.innerHTML = '<p class="contact-details-muted">Sessão indisponível.</p>';
                    if (cfAddBtn) cfAddBtn.hidden = true;
                    currentContactDetailsCrmCards = [];
                    hideEtiquetasPickerChrome();
                    hideCrmAddBtn();
                    return;
                }
                if (!cid) {
                    chipsEl.innerHTML = '<p class="contact-details-muted">Contato da conversa indisponível.</p>';
                    listEl.innerHTML = '';
                    crmEl.textContent = 'Carregando…';
                    hideEtiquetasPickerChrome();
                    hideCrmAddBtn();
                    if (cfEl) cfEl.innerHTML = '<p class="contact-details-muted">Contato da conversa indisponível.</p>';
                    if (cfAddBtn) cfAddBtn.hidden = true;
                    try {
                        const crmCardsOnly = await fetchCrmCardsForChatContactDetails(null, phoneForCrm);
                        if (!stillCurrent()) return;
                        crmEl.innerHTML = buildChatContactDetailsCrmHtml(crmCardsOnly);
                        currentContactDetailsCrmCards = Array.isArray(crmCardsOnly) ? crmCardsOnly.slice() : [];
                    } catch (crmOnlyErr) {
                        if (!stillCurrent()) return;
                        console.warn('CRM (sem contatoId):', crmOnlyErr);
                        crmEl.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar o CRM.</p>';
                        currentContactDetailsCrmCards = [];
                    }
                    return;
                }
                chipsEl.textContent = 'Carregando…';
                listEl.innerHTML = '';
                crmEl.textContent = 'Carregando…';
                if (cfEl) cfEl.textContent = 'Carregando…';
                if (etiquetasToggle) etiquetasToggle.hidden = true;
                if (crmAddBtn) crmAddBtn.hidden = true;

                // CRM isolado: falha em etiquetas/campos nao pode apagar os cards.
                let crmCards = [];
                try {
                    crmCards = await fetchCrmCardsForChatContactDetails(cid, phoneForCrm);
                } catch (crmErr) {
                    console.warn('CRM (detalhes do contato):', crmErr);
                    crmCards = [];
                }
                if (!stillCurrent()) return;
                crmEl.innerHTML = buildChatContactDetailsCrmHtml(crmCards);
                currentContactDetailsCrmCards = Array.isArray(crmCards) ? crmCards.slice() : [];

                try {
                    const [bundle, cfHtml, quadrosConta] = await Promise.all([
                        fetchChatContactEtiquetasBundle(cid, contaId),
                        fetchChatContactCustomFieldsHtml(cid, contaId),
                        listaDaConta('temQuadro|' + contaId, () => supabase.from('SAAS_Quadros').select('id').eq('contaId', contaId).limit(1))
                    ]);
                    if (!stillCurrent()) return;
                    chipsEl.innerHTML = buildChatContactDetailsEtiquetasChipsHtml(bundle.all, bundle.linkedIds);
                    listEl.innerHTML = buildChatContactDetailsEtiquetasPickerListHtml(bundle.all, bundle.linkedIds);
                    if (cfEl) cfEl.innerHTML = cfHtml;
                    if (cfAddBtn) cfAddBtn.hidden = false;
                    const temQuadrosCrm = !!(quadrosConta && !quadrosConta.error && quadrosConta.data && quadrosConta.data.length > 0);
                    if (crmAddBtn) crmAddBtn.hidden = !temQuadrosCrm;
                    resetContactDetailsEtiquetasPicker();
                    if (etiquetasToggle) {
                        etiquetasToggle.hidden = bundle.all.length === 0;
                    }
                    if (etiquetasSearch) {
                        etiquetasSearch.oninput = applyContactDetailsEtiquetasSearchFilter;
                    }
                    applyContactDetailsEtiquetasSearchFilter();
                } catch (err) {
                    if (!stillCurrent()) return;
                    console.warn('Detalhes do contato (etiquetas/campos):', err);
                    chipsEl.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar etiquetas.</p>';
                    listEl.innerHTML = '';
                    if (cfEl) cfEl.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar campos personalizados.</p>';
                    if (cfAddBtn) cfAddBtn.hidden = true;
                    hideEtiquetasPickerChrome();
                    hideCrmAddBtn();
                }
            } finally {
                if (loadSeq === contactDetailsExtrasLoadSeq) {
                    await refreshContactDetailsFavoritesList();
                    void populateContactDetailsAtendimentoTransfer();
                    void populateContactDetailsSetorTransfer();
                    void populateContactDetailsAgenteTransfer();
                }
            }
        }

        /**
         * Painel lateral: transferir/atribuir atendimento (admin ou próprio atendente atual).
         */
        async function populateContactDetailsAtendimentoTransfer() {
            const mount = document.getElementById('contactDetailsTransferMount');
            const toggleBtn = document.getElementById('contactDetailsTransferToggleBtn');
            if (!mount) return;
            mount.innerHTML = '';
            if (toggleBtn) {
                toggleBtn.hidden = true;
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
            if (!currentConversationId || !currentUserId) return;
            let funcao;
            let mySaasId;
            try {
                [funcao, mySaasId] = await Promise.all([
                    getCurrentUserFuncao(),
                    getUsuarioIdFromAuth()
                ]);
            } catch (e) {
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível verificar permissões.</p>';
                return;
            }
            const isAdmin = funcao === 'admin';
            const atendId = currentConversationAtendenteId ? String(currentConversationAtendenteId) : '';
            const myIdStr = mySaasId ? String(mySaasId) : '';
            const imAttendant = !!(atendId && myIdStr && atendId === myIdStr);
            if (!isAdmin && !imAttendant) return;

            let members;
            try {
                const { data, error } = await listaDaConta('usuarios|' + currentUserId, () => supabase
                    .from('SAAS_Usuarios')
                    .select('id, nome, Email')
                    .eq('contaId', currentUserId)
                    .order('nome', { ascending: true }));
                if (error) throw error;
                members = data || [];
            } catch (e) {
                console.warn('Membros da conta (transferência):', e);
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar membros da conta.</p>';
                return;
            }
            if (!members.length) {
                mount.innerHTML = '';
                return;
            }
            const memberOpts = members.map(m => {
                const id = String(m.id);
                const label = String((m.nome && m.nome.trim()) || (m.Email && m.Email.trim()) || 'Membro').trim();
                return '<option value="' + escapeHtml(id) + '">' + escapeHtml(label) + '</option>';
            }).join('');
            const optAdminClear = isAdmin
                ? '<option value="">— Remover atribuição —</option>'
                : '';
            const options = memberOpts + optAdminClear;
            if (toggleBtn) toggleBtn.hidden = false;
            mount.innerHTML =
                '<div class="contact-details-transfer-wrap inline" id="contactDetailsTransferPanel" hidden>' +
                '<div class="contact-details-transfer-row">' +
                '<select id="contactDetailsTransferSelect" class="contact-details-transfer-select">' + options + '</select>' +
                '<button type="button" class="contact-details-nota-save contact-details-transfer-apply" onclick="window.executeTransferAtendimento()">Transferir</button>' +
                '</div></div>';
            const sel = document.getElementById('contactDetailsTransferSelect');
            if (sel && atendId) {
                const hasOpt = [...sel.options].some(o => o.value === atendId);
                if (hasOpt) sel.value = atendId;
            }
        }

        function toggleContactDetailsTransferEditor(ev) {
            if (ev) ev.stopPropagation();
            const panel = document.getElementById('contactDetailsTransferPanel');
            const btn = document.getElementById('contactDetailsTransferToggleBtn');
            const tag = document.getElementById('contactDetailsAtendenteNomeDisplay');
            if (!panel || !btn) return;
            const opening = panel.hasAttribute('hidden');
            if (opening) {
                panel.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
                if (tag) tag.style.display = 'none';
                const sel = document.getElementById('contactDetailsTransferSelect');
                if (sel) sel.focus();
            } else {
                panel.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                if (tag) tag.style.display = '';
            }
        }
        window.toggleContactDetailsTransferEditor = toggleContactDetailsTransferEditor;

        async function updateChatHeaderAtendentePill() {
            const span = document.getElementById('chatHeaderAtendentePillText');
            if (!span) return;
            if (currentConversationAtendenteId && !currentConversationAtendenteNome) {
                const resolved = await resolveAtendenteNomeById(currentConversationAtendenteId);
                if (resolved) currentConversationAtendenteNome = resolved;
            }
            let mySaasId;
            try {
                mySaasId = await getUsuarioIdFromAuth();
            } catch (e) {
                return;
            }
            const currentUserName = await getCurrentUserName();
            const atendIdStr = currentConversationAtendenteId ? String(currentConversationAtendenteId) : '';
            const myIdStr = mySaasId ? String(mySaasId) : '';
            const pillIsMe = !!(atendIdStr && myIdStr && atendIdStr === myIdStr);
            if (pillIsMe) {
                const nm = (currentConversationAtendenteNome || currentUserName || 'Voce').trim();
                span.textContent = 'Voce (' + nm + ')';
            } else if (currentConversationAtendenteId) {
                span.textContent = (currentConversationAtendenteNome || 'Atendente atribuído').trim();
            } else {
                span.textContent = 'Sem atendente atribuído';
            }
        }

        async function executeTransferAtendimento() {
            const sel = document.getElementById('contactDetailsTransferSelect');
            if (!sel || !currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId, 10);
            if (isNaN(conversaIdNum)) return;
            const rawVal = sel.value;
            const newId = rawVal === '' ? null : rawVal;
            if (newId !== null && String(newId) === String(currentConversationAtendenteId || '')) {
                const panel = document.getElementById('contactDetailsTransferPanel');
                const btn = document.getElementById('contactDetailsTransferToggleBtn');
                const nameEl = document.getElementById('contactDetailsAtendenteNomeDisplay');
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (nameEl) nameEl.style.display = '';
                if (typeof showToast === 'function') showToast('Esse atendente ja está atribuído.', 'info');
                else showToast('Esse atendente ja está atribuído.', 'info');
                return;
            }
            try {
                // UPDATE direto falha no RLS (WITH CHECK exige can_see_conversa já com o novo atendente).
                // Usar SECURITY DEFINER f_transferir_atendimento_conversa.
                const { data: rpcRes, error: rpcErr } = await supabase.rpc('f_transferir_atendimento_conversa', {
                    p_conversa_id: conversaIdNum,
                    p_novo_atendente: newId
                });
                if (rpcErr) throw rpcErr;
                if (rpcRes && rpcRes.ok === false) throw new Error(rpcRes.erro || 'Erro ao transferir atendimento');

                if (newId == null) {
                    currentConversationAtendenteId = null;
                    currentConversationAtendenteNome = null;
                } else {
                    currentConversationAtendenteId = String(newId);
                    const opt = sel.options[sel.selectedIndex];
                    currentConversationAtendenteNome = opt ? String(opt.textContent || '').trim() : null;
                }
                const nameEl = document.getElementById('contactDetailsAtendenteNomeDisplay');
                if (nameEl) nameEl.textContent = currentConversationAtendenteNome || '—';
                const panel = document.getElementById('contactDetailsTransferPanel');
                const btn = document.getElementById('contactDetailsTransferToggleBtn');
                if (nameEl) nameEl.style.display = '';
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                const listItem = document.querySelector('.conversation-item[data-conversation-id="' + conversaIdNum + '"]');
                if (listItem) {
                    if (newId == null) {
                        listItem.setAttribute('data-atendente-id', '');
                        const icon = listItem.querySelector('.conversation-atendente-icon');
                        if (icon) icon.remove();
                    } else {
                        listItem.setAttribute('data-atendente-id', escapeDataAttr(String(newId)));
                        const tip = currentConversationAtendenteNome || 'Atendente atribuído';
                        const nameBlock = listItem.querySelector('.conversation-name-block');
                        let icon = listItem.querySelector('.conversation-atendente-icon');
                        if (icon) {
                            icon.setAttribute('data-atendente-nome', escapeDataAttr(tip));
                        } else if (nameBlock) {
                            nameBlock.insertAdjacentHTML('beforeend',
                                '<span class="conversation-atendente-icon" data-atendente-nome="' + escapeDataAttr(tip) + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>');
                        }
                    }
                }
                await updateChatHeaderAtendentePill();
                if (typeof showToast === 'function') showToast(newId == null ? 'Atribuição removida.' : 'Atendente transferido com sucesso.', 'success');
                void loadConversations(currentConversationsStatusFilter, false);
            } catch (e) {
                console.warn('Transferir atendimento:', e);
                const fallback = (e && e.message) || 'Erro ao transferir. Se persistir, aplique a função f_transferir_atendimento_conversa no banco (script unificado).';
                if (typeof showToast === 'function') showToast(fallback, 'error');
                else showToast(fallback, 'error');
            }
        }
        window.executeTransferAtendimento = executeTransferAtendimento;

        /**
         * Painel lateral: transferir setor (admin, atendente atual ou membro do setor).
         * Ao transferir setor, o atendente vinculado é removido.
         */
        async function populateContactDetailsSetorTransfer() {
            const mount = document.getElementById('contactDetailsSetorMount');
            const toggleBtn = document.getElementById('contactDetailsSetorToggleBtn');
            if (!mount) return;
            mount.innerHTML = '';
            if (toggleBtn) {
                toggleBtn.hidden = true;
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
            if (!currentConversationId || !currentUserId) return;
            let funcao;
            let mySaasId;
            try {
                [funcao, mySaasId] = await Promise.all([
                    getCurrentUserFuncao(),
                    getUsuarioIdFromAuth()
                ]);
            } catch (e) {
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível verificar permissões.</p>';
                return;
            }
            const isAdmin = funcao === 'admin';
            const atendId = currentConversationAtendenteId ? String(currentConversationAtendenteId) : '';
            const myIdStr = mySaasId ? String(mySaasId) : '';
            const imAttendant = !!(atendId && myIdStr && atendId === myIdStr);
            let canTransfer = isAdmin || imAttendant;
            if (!canTransfer && currentConversationSetorId) {
                try {
                    const setorNum = parseInt(String(currentConversationSetorId), 10);
                    if (!Number.isNaN(setorNum)) {
                        const { data: pertence } = await supabase.rpc('usuario_pertence_setor', { p_setor_id: setorNum });
                        canTransfer = pertence === true;
                    }
                } catch (_) {}
            }
            if (!canTransfer) return;

            let setores;
            try {
                const { data, error } = await listaDaConta('setores|' + currentUserId, () => supabase
                    .from('SAAS_Setores')
                    .select('id, nome, cor')
                    .eq('contaId', currentUserId)
                    .order('nome', { ascending: true }));
                if (error) throw error;
                setores = data || [];
            } catch (e) {
                console.warn('Setores (transferência):', e);
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar setores.</p>';
                return;
            }
            if (!setores.length && !isAdmin) {
                mount.innerHTML = '';
                return;
            }
            const setorOpts = setores.map(s => {
                const id = String(s.id);
                const label = String((s.nome && s.nome.trim()) || 'Setor').trim();
                return '<option value="' + escapeHtml(id) + '">' + escapeHtml(label) + '</option>';
            }).join('');
            const optAdminClear = isAdmin ? '<option value="">— Remover setor —</option>' : '';
            const options = setorOpts + optAdminClear;
            if (toggleBtn) toggleBtn.hidden = false;
            mount.innerHTML =
                '<div class="contact-details-transfer-wrap inline" id="contactDetailsSetorPanel" hidden>' +
                '<div class="contact-details-transfer-row">' +
                '<select id="contactDetailsSetorSelect" class="contact-details-transfer-select">' + options + '</select>' +
                '<button type="button" class="contact-details-nota-save contact-details-transfer-apply" onclick="window.executeTransferSetor()">Transferir</button>' +
                '</div></div>';
            const sel = document.getElementById('contactDetailsSetorSelect');
            const curSetor = currentConversationSetorId ? String(currentConversationSetorId) : '';
            if (sel && curSetor) {
                const hasOpt = [...sel.options].some(o => o.value === curSetor);
                if (hasOpt) sel.value = curSetor;
            }
        }

        function toggleContactDetailsSetorEditor(ev) {
            if (ev) ev.stopPropagation();
            const panel = document.getElementById('contactDetailsSetorPanel');
            const btn = document.getElementById('contactDetailsSetorToggleBtn');
            const tag = document.getElementById('contactDetailsSetorNomeDisplay');
            if (!panel || !btn) return;
            const opening = panel.hasAttribute('hidden');
            if (opening) {
                panel.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
                if (tag) tag.style.display = 'none';
                const sel = document.getElementById('contactDetailsSetorSelect');
                if (sel) sel.focus();
            } else {
                panel.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                if (tag) tag.style.display = '';
            }
        }
        window.toggleContactDetailsSetorEditor = toggleContactDetailsSetorEditor;

        async function executeTransferSetor() {
            const sel = document.getElementById('contactDetailsSetorSelect');
            if (!sel || !currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId, 10);
            if (isNaN(conversaIdNum)) return;
            const rawVal = sel.value;
            const newSetorRaw = rawVal === '' ? null : rawVal;
            if (newSetorRaw !== null && String(newSetorRaw) === String(currentConversationSetorId || '')) {
                const panel = document.getElementById('contactDetailsSetorPanel');
                const btn = document.getElementById('contactDetailsSetorToggleBtn');
                const nameEl = document.getElementById('contactDetailsSetorNomeDisplay');
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (nameEl) nameEl.style.display = '';
                if (typeof showToast === 'function') showToast('Esse setor ja está atribuído.', 'info');
                return;
            }
            const newSetorNum = newSetorRaw == null ? null : parseInt(String(newSetorRaw), 10);
            if (newSetorRaw != null && Number.isNaN(newSetorNum)) return;
            try {
                const { data: rpcRes, error: rpcErr } = await supabase.rpc('f_transferir_setor_conversa', {
                    p_conversa_id: conversaIdNum,
                    p_novo_setor_id: newSetorNum
                });
                if (rpcErr) throw rpcErr;
                if (rpcRes && rpcRes.ok === false) throw new Error(rpcRes.erro || 'Erro ao transferir setor');

                if (newSetorRaw == null) {
                    currentConversationSetorId = null;
                    currentConversationSetorNome = null;
                } else {
                    currentConversationSetorId = String(newSetorRaw);
                    const opt = sel.options[sel.selectedIndex];
                    currentConversationSetorNome = opt ? String(opt.textContent || '').trim() : null;
                }
                currentConversationAtendenteId = null;
                currentConversationAtendenteNome = null;

                const setorEl = document.getElementById('contactDetailsSetorNomeDisplay');
                if (setorEl) setorEl.textContent = currentConversationSetorNome || '—';
                const atendEl = document.getElementById('contactDetailsAtendenteNomeDisplay');
                if (atendEl) atendEl.textContent = '—';
                const panel = document.getElementById('contactDetailsSetorPanel');
                const btn = document.getElementById('contactDetailsSetorToggleBtn');
                if (setorEl) setorEl.style.display = '';
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                const listItemSetor = document.querySelector('.conversation-item[data-conversation-id="' + conversaIdNum + '"]');
                if (listItemSetor) {
                    listItemSetor.setAttribute('data-setor-id', newSetorRaw == null ? '' : escapeDataAttr(String(newSetorRaw)));
                    listItemSetor.setAttribute('data-atendente-id', '');
                    const iconAt = listItemSetor.querySelector('.conversation-atendente-icon');
                    if (iconAt) iconAt.remove();
                }
                await updateChatHeaderAtendentePill();
                void populateContactDetailsAtendimentoTransfer();
                if (typeof showToast === 'function') showToast(newSetorRaw == null ? 'Setor removido.' : 'Setor transferido. Atendente desvinculado.', 'success');
                void loadConversations(currentConversationsStatusFilter, false);
            } catch (e) {
                console.warn('Transferir setor:', e);
                const fallback = (e && e.message) || 'Erro ao transferir setor. Aplique f_transferir_setor_conversa no banco (script unificado).';
                if (typeof showToast === 'function') showToast(fallback, 'error');
            }
        }
        window.executeTransferSetor = executeTransferSetor;

        /**
         * Painel lateral: transferir/atribuir agente IA (admin, atendente atual ou membro do setor).
         * Permite também deixar a conversa sem agente.
         */
        async function populateContactDetailsAgenteTransfer() {
            const mount = document.getElementById('contactDetailsAgenteMount');
            const toggleBtn = document.getElementById('contactDetailsAgenteToggleBtn');
            if (!mount) return;
            mount.innerHTML = '';
            if (toggleBtn) {
                toggleBtn.hidden = true;
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
            if (!currentConversationId || !currentUserId) return;
            let funcao;
            let mySaasId;
            try {
                [funcao, mySaasId] = await Promise.all([
                    getCurrentUserFuncao(),
                    getUsuarioIdFromAuth()
                ]);
            } catch (e) {
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível verificar permissões.</p>';
                return;
            }
            const isAdmin = funcao === 'admin';
            const atendId = currentConversationAtendenteId ? String(currentConversationAtendenteId) : '';
            const myIdStr = mySaasId ? String(mySaasId) : '';
            const imAttendant = !!(atendId && myIdStr && atendId === myIdStr);
            let canTransfer = isAdmin || imAttendant;
            if (!canTransfer && currentConversationSetorId) {
                try {
                    const setorNum = parseInt(String(currentConversationSetorId), 10);
                    if (!Number.isNaN(setorNum)) {
                        const { data: pertence } = await supabase.rpc('usuario_pertence_setor', { p_setor_id: setorNum });
                        canTransfer = pertence === true;
                    }
                } catch (_) {}
            }
            if (!canTransfer) return;

            let agentes;
            try {
                const { data, error } = await listaDaConta('agentes|' + currentUserId, () => supabase
                    .from('SAAS_AgentesIA')
                    .select('id, nome, ativo')
                    .eq('contaId', currentUserId)
                    .order('nome', { ascending: true }));
                if (error) throw error;
                agentes = (data || []).filter(a => {
                    if (!a) return false;
                    if (a.ativo !== false) return true;
                    return currentConversationIdAgente && String(a.id) === String(currentConversationIdAgente);
                });
            } catch (e) {
                console.warn('Agentes IA (transferência):', e);
                mount.innerHTML = '<p class="contact-details-muted">Nao foi possível carregar agentes.</p>';
                return;
            }
            const agenteOpts = agentes.map(a => {
                const id = String(a.id);
                const label = String((a.nome && a.nome.trim()) || 'Agente').trim();
                return '<option value="' + escapeHtml(id) + '">' + escapeHtml(label) + '</option>';
            }).join('');
            const optClear = '<option value="">— Sem agente —</option>';
            const options = agenteOpts + optClear;
            if (toggleBtn) toggleBtn.hidden = false;
            mount.innerHTML =
                '<div class="contact-details-transfer-wrap inline" id="contactDetailsAgentePanel" hidden>' +
                '<div class="contact-details-transfer-row">' +
                '<select id="contactDetailsAgenteSelect" class="contact-details-transfer-select">' + options + '</select>' +
                '<button type="button" class="contact-details-nota-save contact-details-transfer-apply" onclick="window.executeTransferAgente()">Transferir</button>' +
                '</div></div>';
            const sel = document.getElementById('contactDetailsAgenteSelect');
            const curAgente = currentConversationIdAgente ? String(currentConversationIdAgente) : '';
            if (sel) {
                if (curAgente) {
                    const hasOpt = [...sel.options].some(o => o.value === curAgente);
                    if (hasOpt) sel.value = curAgente;
                    else sel.value = '';
                } else {
                    sel.value = '';
                }
            }
        }

        function toggleContactDetailsAgenteEditor(ev) {
            if (ev) ev.stopPropagation();
            const panel = document.getElementById('contactDetailsAgentePanel');
            const btn = document.getElementById('contactDetailsAgenteToggleBtn');
            const tag = document.getElementById('contactDetailsAgenteNomeDisplay');
            if (!panel || !btn) return;
            const opening = panel.hasAttribute('hidden');
            if (opening) {
                panel.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
                if (tag) tag.style.display = 'none';
                const sel = document.getElementById('contactDetailsAgenteSelect');
                if (sel) sel.focus();
            } else {
                panel.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
                if (tag) tag.style.display = '';
            }
        }
        window.toggleContactDetailsAgenteEditor = toggleContactDetailsAgenteEditor;

        async function executeTransferAgente() {
            const sel = document.getElementById('contactDetailsAgenteSelect');
            if (!sel || !currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId, 10);
            if (isNaN(conversaIdNum)) return;
            const rawVal = sel.value;
            const newIdRaw = rawVal === '' ? null : rawVal;
            if (newIdRaw !== null && String(newIdRaw) === String(currentConversationIdAgente || '')) {
                const panel = document.getElementById('contactDetailsAgentePanel');
                const btn = document.getElementById('contactDetailsAgenteToggleBtn');
                const nameEl = document.getElementById('contactDetailsAgenteNomeDisplay');
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (nameEl) nameEl.style.display = '';
                if (typeof showToast === 'function') showToast('Esse agente ja está atribuído.', 'info');
                return;
            }
            if (newIdRaw === null && !currentConversationIdAgente) {
                const panel = document.getElementById('contactDetailsAgentePanel');
                const btn = document.getElementById('contactDetailsAgenteToggleBtn');
                const nameEl = document.getElementById('contactDetailsAgenteNomeDisplay');
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                if (nameEl) nameEl.style.display = '';
                if (typeof showToast === 'function') showToast('A conversa ja está sem agente.', 'info');
                return;
            }
            const newIdNum = newIdRaw == null ? null : parseInt(String(newIdRaw), 10);
            if (newIdRaw != null && Number.isNaN(newIdNum)) return;
            try {
                const updatePayload = { idAgente: newIdNum };
                if (newIdNum == null) {
                    updatePayload.pausado = true;
                } else {
                    const { data: agenteData } = await supabase
                        .from('SAAS_AgentesIA')
                        .select('id, pausarAtendimento, nome')
                        .eq('id', newIdNum)
                        .eq('contaId', currentUserId)
                        .maybeSingle();
                    if (!agenteData) throw new Error('Agente não encontrado nesta conta');
                    updatePayload.pausado = agenteData.pausarAtendimento === true;
                }

                const { error: updErr } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update(updatePayload)
                    .eq('id', conversaIdNum)
                    .eq('contaId', currentUserId);
                if (updErr) throw updErr;

                if (newIdNum == null) {
                    currentConversationIdAgente = null;
                    currentConversationAgenteNome = null;
                } else {
                    currentConversationIdAgente = String(newIdNum);
                    const opt = sel.options[sel.selectedIndex];
                    currentConversationAgenteNome = opt ? String(opt.textContent || '').trim() : null;
                }

                const nameEl = document.getElementById('contactDetailsAgenteNomeDisplay');
                if (nameEl) nameEl.textContent = currentConversationAgenteNome || '—';
                const panel = document.getElementById('contactDetailsAgentePanel');
                const btn = document.getElementById('contactDetailsAgenteToggleBtn');
                if (nameEl) nameEl.style.display = '';
                if (panel) panel.setAttribute('hidden', '');
                if (btn) btn.setAttribute('aria-expanded', 'false');
                const listItemAg = document.querySelector('.conversation-item[data-conversation-id="' + conversaIdNum + '"]');
                if (listItemAg) {
                    listItemAg.setAttribute(
                        'data-agente-id',
                        newIdNum == null ? '' : escapeDataAttr(String(newIdNum))
                    );
                }
                if (typeof showToast === 'function') {
                    showToast(newIdNum == null ? 'Agente removido.' : 'Agente transferido com sucesso.', 'success');
                }
                void loadConversations(currentConversationsStatusFilter, false);
            } catch (e) {
                console.warn('Transferir agente:', e);
                const fallback = (e && e.message) || 'Erro ao transferir agente.';
                if (typeof showToast === 'function') showToast(fallback, 'error');
            }
        }
        window.executeTransferAgente = executeTransferAgente;
        window.populateContactDetailsAgenteTransfer = populateContactDetailsAgenteTransfer;

        async function chatContactDetailEtiquetaToggle(etiquetaIdVal) {
            const cid = currentConversationContatoId;
            const contaId = currentUserId;
            if (!cid || !contaId) return;
            const eid = parseInt(String(etiquetaIdVal), 10);
            if (Number.isNaN(eid)) return;
            let shouldAdd = true;
            try {
                const row = document.querySelector('#contactDetailsEtiquetasMount .contact-detail-etiqueta-pick-row[data-eid="' + eid + '"]');
                if (row) shouldAdd = row.getAttribute('data-on') !== '1';
            } catch (_) {}
            try {
                if (shouldAdd) {
                    const { error } = await supabase.from('SAAS_Contatos_Etiquetas').insert({
                        contatoId: cid,
                        etiquetaId: eid,
                        contaId
                    });
                    if (error) throw error;
                    showToast('Etiqueta adicionada.', 'success');
                } else {
                    const { error } = await supabase.from('SAAS_Contatos_Etiquetas').delete()
                        .eq('contatoId', cid).eq('etiquetaId', eid).eq('contaId', contaId);
                    if (error) throw error;
                    showToast('Etiqueta removida.', 'success');
                }
                await refreshContactDetailsEtiquetasOnly();
                if (typeof loadChatFilterEtiquetasUi === 'function') void loadChatFilterEtiquetasUi();
            } catch (err) {
                console.warn('Etiqueta (toggle):', err);
                showToast('Erro ao atualizar etiquetas.', 'error');
            }
        }
        window.chatContactDetailEtiquetaToggle = chatContactDetailEtiquetaToggle;

        async function chatContactDetailEtiquetaChange(ev, etiquetaIdVal) {
            const cid = currentConversationContatoId;
            const contaId = currentUserId;
            if (!cid || !contaId) return;
            const eid = parseInt(String(etiquetaIdVal), 10);
            if (Number.isNaN(eid)) return;
            const cb = ev.target;
            if (!cb || cb.type !== 'checkbox') return;
            const wantAdd = cb.checked;
            cb.disabled = true;
            try {
                if (wantAdd) {
                    const { error } = await supabase.from('SAAS_Contatos_Etiquetas').insert({
                        contatoId: cid,
                        etiquetaId: eid,
                        contaId
                    });
                    if (error) throw error;
                    showToast('Etiqueta adicionada.', 'success');
                } else {
                    const { error } = await supabase.from('SAAS_Contatos_Etiquetas').delete()
                        .eq('contatoId', cid).eq('etiquetaId', eid).eq('contaId', contaId);
                    if (error) throw error;
                    showToast('Etiqueta removida.', 'success');
                }
                await refreshContactDetailsEtiquetasOnly();
                if (typeof loadChatFilterEtiquetasUi === 'function') {
                    void loadChatFilterEtiquetasUi();
                }
            } catch (err) {
                cb.checked = !wantAdd;
                console.warn('Etiqueta (change):', err);
                showToast('Erro ao atualizar etiquetas.', 'error');
            } finally {
                if (cb.isConnected) cb.disabled = false;
            }
        }

        async function chatContactDetailEtiquetaRemove(eid) {
            const cid = currentConversationContatoId;
            const contaId = currentUserId;
            if (!cid || !contaId) return;
            const eidNum = parseInt(String(eid), 10);
            if (Number.isNaN(eidNum)) return;
            try {
                const { error } = await supabase.from('SAAS_Contatos_Etiquetas').delete()
                    .eq('contatoId', cid).eq('etiquetaId', eidNum).eq('contaId', contaId);
                if (error) throw error;
                showToast('Etiqueta removida.', 'success');
                await refreshContactDetailsEtiquetasOnly();
                if (typeof loadChatFilterEtiquetasUi === 'function') void loadChatFilterEtiquetasUi();
            } catch (err) {
                console.warn('Etiqueta (remove):', err);
                showToast('Erro ao remover etiqueta.', 'error');
            }
        }

        function openCrmCardFromContactDetails(quadroId, cardId) {
            if (quadroId == null || cardId == null) return;
            const q = Number(quadroId);
            const c = Number(cardId);
            if (!Number.isFinite(q) || !Number.isFinite(c)) return;
            const url = '__HUB_BACK_URL__/crm-etapas?quadroId=' + encodeURIComponent(String(q)) + '&cardId=' + encodeURIComponent(String(c));
            navigateToPage(url);
        }

        async function loadContactDetailsCrmEditEtapas(quadroId, selectedEtapaId) {
            const etapaSelect = document.getElementById('contactDetailsCrmEditEtapaSelect');
            await loadChatCrmEtapasIntoSelect(etapaSelect, quadroId, selectedEtapaId);
        }

        async function loadChatCrmEtapasIntoSelect(etapaSelect, quadroId, selectedEtapaId) {
            if (!etapaSelect) return;
            const qid = Number(quadroId);
            if (!Number.isFinite(qid)) {
                etapaSelect.innerHTML = '<option value="">Selecione um quadro</option>';
                return;
            }
            etapaSelect.innerHTML = '<option value="">Carregando etapas…</option>';
            const { data, error } = await supabase
                .from('SAAS_Etapas_Quadros')
                .select('id, nome, ordem')
                .eq('quadroId', qid)
                .order('ordem');
            if (error || !data || data.length === 0) {
                etapaSelect.innerHTML = '<option value="">Nenhuma etapa</option>';
                return;
            }
            const selected = selectedEtapaId == null ? '' : String(selectedEtapaId);
            etapaSelect.innerHTML = data.map(etapa => {
                const idStr = String(etapa.id);
                const isSelected = idStr === selected ? ' selected' : '';
                return '<option value="' + escapeHtml(idStr) + '"' + isSelected + '>' + escapeHtml(etapa.nome || ('Etapa ' + idStr)) + '</option>';
            }).join('');
            if (!etapaSelect.value) etapaSelect.value = String(data[0].id);
        }

        function parseChatCrmValorInput(valorFormatado) {
            const raw = String(valorFormatado || '').trim();
            if (!raw) return null;
            const valor = raw.replace(/R\$/gi, '').replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
            const num = parseFloat(valor);
            return Number.isFinite(num) ? num : null;
        }

        function resetContactDetailsCrmAddTarefas() {
            const list = document.getElementById('contactDetailsCrmAddTarefasList');
            if (list) list.innerHTML = '';
        }

        function chatCrmAddTarefaRow(descricao, data) {
            const list = document.getElementById('contactDetailsCrmAddTarefasList');
            if (!list) return;
            const row = document.createElement('div');
            row.className = 'chat-crm-tarefa-row';
            row.innerHTML =
                '<input type="text" class="chat-cf-input chat-crm-tarefa-desc" placeholder="Descrição da tarefa" value="' + escapeHtml(descricao || '') + '">' +
                '<input type="date" class="chat-cf-input chat-crm-tarefa-data" value="' + escapeHtml(data || '') + '">' +
                '<button type="button" class="chat-crm-tarefa-remove" title="Remover tarefa" aria-label="Remover tarefa" onclick="this.closest(\'.chat-crm-tarefa-row\').remove()">&times;</button>';
            list.appendChild(row);
        }

        function collectContactDetailsCrmAddTarefas() {
            const list = document.getElementById('contactDetailsCrmAddTarefasList');
            const tarefas = [];
            if (!list) return tarefas;
            list.querySelectorAll('.chat-crm-tarefa-row').forEach(row => {
                const descricao = (row.querySelector('.chat-crm-tarefa-desc')?.value || '').trim();
                const data = row.querySelector('.chat-crm-tarefa-data')?.value || '';
                if (descricao) tarefas.push({ descricao, data, concluida: false });
            });
            return tarefas;
        }

        async function calcularProximaOrdemCardCrm(etapaId) {
            const eid = Number(etapaId);
            if (!Number.isFinite(eid)) return 1;
            const { data } = await supabase
                .from('SAAS_Cards_Quadros')
                .select('ordem')
                .eq('etapaQuadroId', eid)
                .order('ordem', { ascending: false })
                .limit(1);
            const maxOrdem = data && data[0] && data[0].ordem != null ? Number(data[0].ordem) : 0;
            return (Number.isFinite(maxOrdem) ? maxOrdem : 0) + 1;
        }

        async function openContactDetailsCrmAddModal() {
            const overlay = document.getElementById('contactDetailsCrmAddModalOverlay');
            const quadroSelect = document.getElementById('contactDetailsCrmAddQuadroSelect');
            const etapaSelect = document.getElementById('contactDetailsCrmAddEtapaSelect');
            const nomeInput = document.getElementById('contactDetailsCrmAddNomeInput');
            const valorInput = document.getElementById('contactDetailsCrmAddValorInput');
            const obsInput = document.getElementById('contactDetailsCrmAddObsInput');
            const hintEl = document.getElementById('contactDetailsCrmAddContactHint');
            const saveBtn = document.getElementById('contactDetailsCrmAddSaveBtn');
            if (!overlay || !quadroSelect || !etapaSelect || !saveBtn) return;
            if (!currentConversationContatoId) {
                showToast('Salve o contato na agenda antes de adicionar ao CRM.', 'error');
                return;
            }
            if (!currentUserId) {
                showToast('Sessão indisponível.', 'error');
                return;
            }
            const telefoneDigits = String(currentConversationPhone || '').replace(/\D/g, '');
            const nomeContato = (currentConversationSavedContactName || currentContactName || telefoneDigits || 'Contato').trim();
            if (hintEl) {
                hintEl.textContent = nomeContato + (telefoneDigits ? ' · ' + telefoneDigits : '');
            }
            if (nomeInput) nomeInput.value = nomeContato;
            if (valorInput) valorInput.value = '';
            if (obsInput) obsInput.value = '';
            resetContactDetailsCrmAddTarefas();
            saveBtn.disabled = false;
            quadroSelect.innerHTML = '<option value="">Carregando quadros…</option>';
            etapaSelect.innerHTML = '<option value="">Carregando etapas…</option>';
            const { data: quadros, error } = await supabase
                .from('SAAS_Quadros')
                .select('id, nome')
                .eq('contaId', currentUserId)
                .order('nome');
            if (error || !quadros || quadros.length === 0) {
                quadroSelect.innerHTML = '<option value="">Nenhum quadro</option>';
                etapaSelect.innerHTML = '<option value="">Nenhuma etapa</option>';
                showToast('Nao tem quadros de CRM criados.', 'info');
                return;
            }
            overlay.classList.add('show');
            quadroSelect.innerHTML = quadros.map(q => {
                const idStr = String(q.id);
                return '<option value="' + escapeHtml(idStr) + '">' + escapeHtml(q.nome || ('Quadro ' + idStr)) + '</option>';
            }).join('');
            quadroSelect.value = String(quadros[0].id);
            await loadChatCrmEtapasIntoSelect(etapaSelect, quadroSelect.value, null);
        }

        function closeContactDetailsCrmAddModal() {
            const overlay = document.getElementById('contactDetailsCrmAddModalOverlay');
            const saveBtn = document.getElementById('contactDetailsCrmAddSaveBtn');
            if (overlay) overlay.classList.remove('show');
            if (saveBtn) saveBtn.disabled = false;
            resetContactDetailsCrmAddTarefas();
        }

        async function onContactDetailsCrmAddQuadroChange() {
            const quadroSelect = document.getElementById('contactDetailsCrmAddQuadroSelect');
            const etapaSelect = document.getElementById('contactDetailsCrmAddEtapaSelect');
            if (!quadroSelect || !etapaSelect) return;
            await loadChatCrmEtapasIntoSelect(etapaSelect, quadroSelect.value, null);
        }

        async function saveContactDetailsCrmAddModal() {
            const quadroSelect = document.getElementById('contactDetailsCrmAddQuadroSelect');
            const etapaSelect = document.getElementById('contactDetailsCrmAddEtapaSelect');
            const nomeInput = document.getElementById('contactDetailsCrmAddNomeInput');
            const valorInput = document.getElementById('contactDetailsCrmAddValorInput');
            const obsInput = document.getElementById('contactDetailsCrmAddObsInput');
            const saveBtn = document.getElementById('contactDetailsCrmAddSaveBtn');
            if (!quadroSelect || !etapaSelect || !saveBtn) return;
            const contatoId = currentConversationContatoId;
            if (!contatoId || !currentUserId) {
                showToast('Contato ou sessão indisponível.', 'error');
                return;
            }
            const quadroId = Number(quadroSelect.value);
            const etapaId = Number(etapaSelect.value);
            if (!Number.isFinite(quadroId) || !Number.isFinite(etapaId)) {
                showToast('Selecione quadro e etapa.', 'error');
                return;
            }
            const telefoneDigits = String(currentConversationPhone || '').replace(/\D/g, '');
            if (!telefoneDigits) {
                showToast('Telefone do contato indisponível.', 'error');
                return;
            }
            const nomeCard = (nomeInput?.value || '').trim() || (currentConversationSavedContactName || currentContactName || telefoneDigits).trim();
            const valor = parseChatCrmValorInput(valorInput?.value || '');
            const observacoes = (obsInput?.value || '').trim();
            const tarefas = collectContactDetailsCrmAddTarefas();
            saveBtn.disabled = true;
            try {
                const ordem = await calcularProximaOrdemCardCrm(etapaId);
                const { error } = await supabase
                    .from('SAAS_Cards_Quadros')
                    .insert({
                        quadroId,
                        etapaQuadroId: etapaId,
                        nome: nomeCard || null,
                        contato: telefoneDigits,
                        contatoId: contatoId,
                        valor,
                        observacoes: observacoes || null,
                        tarefas: tarefas.length ? tarefas : [],
                        ordem
                    });
                if (error) throw error;
                showToast('Card criado no CRM com sucesso.', 'success');
                closeContactDetailsCrmAddModal();
                await populateContactDetailsSidePanelExtras();
                void refreshChatHeaderMetaIfPresent();
                if (typeof loadConversations === 'function') {
                    void loadConversations(currentConversationsStatusFilter, false);
                }
            } catch (err) {
                console.warn('Criar card CRM no chat:', err);
                showToast(err?.message || 'Nao foi possível criar o card.', 'error');
                saveBtn.disabled = false;
            }
        }

        async function openContactDetailsCrmEditModal(cardId) {
            const overlay = document.getElementById('contactDetailsCrmEditModalOverlay');
            const quadroSelect = document.getElementById('contactDetailsCrmEditQuadroSelect');
            const etapaSelect = document.getElementById('contactDetailsCrmEditEtapaSelect');
            const saveBtn = document.getElementById('contactDetailsCrmEditSaveBtn');
            if (!overlay || !quadroSelect || !etapaSelect || !saveBtn) return;
            const cidNum = Number(cardId);
            if (!Number.isFinite(cidNum)) return;
            const card = (currentContactDetailsCrmCards || []).find(c => Number(c.id) === cidNum);
            if (!card) {
                showToast('Card de CRM nao encontrado.', 'error');
                return;
            }
            if (!currentUserId) {
                showToast('Sessão indisponível.', 'error');
                return;
            }
            currentContactDetailsCrmEditCardId = cidNum;
            saveBtn.disabled = false;
            overlay.classList.add('show');
            quadroSelect.innerHTML = '<option value="">Carregando CRM…</option>';
            etapaSelect.innerHTML = '<option value="">Carregando etapas…</option>';
            const { data: quadros, error } = await supabase
                .from('SAAS_Quadros')
                .select('id, nome')
                .eq('contaId', currentUserId)
                .order('nome');
            if (error || !quadros || quadros.length === 0) {
                quadroSelect.innerHTML = '<option value="">Nenhum CRM</option>';
                etapaSelect.innerHTML = '<option value="">Nenhuma etapa</option>';
                showToast('Nao foi possível carregar CRM.', 'error');
                return;
            }
            const selectedQuadro = card.quadroId == null ? '' : String(card.quadroId);
            quadroSelect.innerHTML = quadros.map(q => {
                const idStr = String(q.id);
                const isSelected = idStr === selectedQuadro ? ' selected' : '';
                return '<option value="' + escapeHtml(idStr) + '"' + isSelected + '>' + escapeHtml(q.nome || ('CRM ' + idStr)) + '</option>';
            }).join('');
            if (!quadroSelect.value) quadroSelect.value = String(quadros[0].id);
            await loadContactDetailsCrmEditEtapas(quadroSelect.value, card.etapaQuadroId);
        }

        function closeContactDetailsCrmEditModal() {
            const overlay = document.getElementById('contactDetailsCrmEditModalOverlay');
            const saveBtn = document.getElementById('contactDetailsCrmEditSaveBtn');
            if (overlay) overlay.classList.remove('show');
            if (saveBtn) saveBtn.disabled = false;
            currentContactDetailsCrmEditCardId = null;
        }

        async function onContactDetailsCrmEditQuadroChange() {
            const quadroSelect = document.getElementById('contactDetailsCrmEditQuadroSelect');
            if (!quadroSelect) return;
            await loadContactDetailsCrmEditEtapas(quadroSelect.value, null);
        }

        async function saveContactDetailsCrmEditModal() {
            const cardId = Number(currentContactDetailsCrmEditCardId);
            const quadroSelect = document.getElementById('contactDetailsCrmEditQuadroSelect');
            const etapaSelect = document.getElementById('contactDetailsCrmEditEtapaSelect');
            const saveBtn = document.getElementById('contactDetailsCrmEditSaveBtn');
            if (!Number.isFinite(cardId) || !quadroSelect || !etapaSelect || !saveBtn) return;
            const quadroId = Number(quadroSelect.value);
            const etapaId = Number(etapaSelect.value);
            if (!Number.isFinite(quadroId) || !Number.isFinite(etapaId)) {
                showToast('Selecione CRM e etapa.', 'error');
                return;
            }
            saveBtn.disabled = true;
            try {
                const { error } = await supabase
                    .from('SAAS_Cards_Quadros')
                    .update({ quadroId, etapaQuadroId: etapaId })
                    .eq('id', cardId);
                if (error) throw error;
                showToast('CRM atualizado com sucesso.', 'success');
                closeContactDetailsCrmEditModal();
                await populateContactDetailsSidePanelExtras();
                void refreshChatHeaderMetaIfPresent();
                if (typeof loadConversations === 'function') {
                    void loadConversations(currentConversationsStatusFilter, false);
                }
            } catch (err) {
                console.warn('Salvar CRM no painel de detalhes:', err);
                showToast('Nao foi possível atualizar CRM/etapa.', 'error');
                saveBtn.disabled = false;
            }
        }

        /** Abre o painel lateral de dados do contato (3 pontos). focusSection: 'etiquetas' rola ate a secção de etiquetas. */
        async function toggleContactDetailsDropdown(event, focusSection) {
            if (event) event.stopPropagation();
            const overlay = document.getElementById('contactDetailsOverlay');
            if (!overlay) return;
            overlay.classList.add('open');
            await populateContactDetailsSidePanelExtras();
            if (focusSection === 'etiquetas' || focusSection === 'crm') {
                const sectionId = focusSection === 'crm' ? 'contactDetailsCrmSection' : 'contactDetailsEtiquetasSection';
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        const section = document.getElementById(sectionId);
                        const scrollEl = document.querySelector('.contact-details-panel-body');
                        if (section && scrollEl) {
                            const top = section.offsetTop - scrollEl.offsetTop;
                            scrollEl.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' });
                        } else if (section) {
                            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    });
                });
            }
        }

        function conversationNotaDraftMatchesSaved(draftVal, savedVal) {
            return String(draftVal || '').trim() === String(savedVal || '').trim();
        }

        function updateContactDetailsNotaSaveButtonVisibility() {
            const input = document.getElementById('contactDetailsNotaInput');
            const btn = document.getElementById('contactDetailsNotaSaveBtn');
            if (!input || !btn) return;
            btn.hidden = conversationNotaDraftMatchesSaved(input.value, currentConversationNota);
        }

        function setupContactDetailsNotaSaveVisibility() {
            const input = document.getElementById('contactDetailsNotaInput');
            if (!input) return;
            updateContactDetailsNotaSaveButtonVisibility();
            input.removeEventListener('input', updateContactDetailsNotaSaveButtonVisibility);
            input.addEventListener('input', updateContactDetailsNotaSaveButtonVisibility);
            input.removeEventListener('blur', updateContactDetailsNotaSaveButtonVisibility);
            input.addEventListener('blur', updateContactDetailsNotaSaveButtonVisibility);
        }
        /** Salva a nota/observações da conversa no Supabase */
        async function saveContactNota() {
            const input = document.getElementById('contactDetailsNotaInput');
            if (!input || !currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) return;
            const nota = (input.value || '').trim();
            try {
                const { error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .update({ nota: nota || null })
                    .eq('id', conversaIdNum);
                if (error) {
                    console.error('❌ Erro ao salvar nota:', error);
                    showToast('Erro ao salvar nota. Tente novamente.', 'error');
                    return;
                }
                currentConversationNota = nota;
                updateChatHeaderNotaIndicator();
                const btn = document.getElementById('contactDetailsNotaSaveBtn');
                if (btn) {
                    const orig = btn.textContent;
                    btn.hidden = false;
                    btn.textContent = 'Salvo!';
                    btn.disabled = true;
                    setTimeout(() => {
                        btn.textContent = orig;
                        btn.disabled = false;
                        updateContactDetailsNotaSaveButtonVisibility();
                    }, 1500);
                }
            } catch (e) {
                console.error('❌ Erro ao salvar nota:', e);
                showToast('Erro ao salvar nota. Tente novamente.', 'error');
            }
        }
        window.saveContactNota = saveContactNota;

        /** Abre o popup vermelho de confirmação de exclusão */
        function deleteConversation() {
            if (!currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) return;
            const overlay = document.getElementById('deleteConfirmOverlay');
            if (overlay) overlay.classList.add('show');
        }
        window.deleteConversation = deleteConversation;

        /** Fecha o popup de confirmação de exclusão */
        function closeDeleteConfirmPopup() {
            const overlay = document.getElementById('deleteConfirmOverlay');
            if (overlay) overlay.classList.remove('show');
        }
        window.closeDeleteConfirmPopup = closeDeleteConfirmPopup;

        /** Executa a exclusão após confirmação no popup */
        async function confirmDeleteConversation() {
            if (!currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) return;
            closeDeleteConfirmPopup();
            try {
                // Buscar dados necessários para limpar historico do agente IA por session_id (telefone-idAgente)
                let sessionIdToDelete = null;
                try {
                    const { data: convForSession, error: convForSessionErr } = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .select('telefone, idAgente')
                        .eq('id', conversaIdNum)
                        .single();
                    if (!convForSessionErr && convForSession) {
                        const telefoneSession = String(convForSession.telefone || '').trim();
                        const idAgenteSession = convForSession.idAgente != null ? String(convForSession.idAgente).trim() : '';
                        if (telefoneSession && idAgenteSession) {
                            sessionIdToDelete = `${telefoneSession}-${idAgenteSession}`;
                        }
                    }
                } catch (_) {}

                if (sessionIdToDelete) {
                    const { error: historicoDeleteError } = await supabase
                        .from('saas_historico_agenteia')
                        .delete()
                        .eq('session_id', sessionIdToDelete);
                    if (historicoDeleteError) {
                        console.error('❌ Erro ao excluir historico do agente IA:', historicoDeleteError);
                    }
                }

                const { error } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .delete()
                    .eq('id', conversaIdNum);
                if (error) {
                    console.error('❌ Erro ao excluir conversa:', error);
                    showToast(error.message || 'Erro ao excluir conversa. Verifique se voce tem permissão (apenas administradores podem excluir).', 'error');
                    return;
                }
                closeContactDetailsPanel();
                currentConversationId = null;
                currentContactName = null;
                currentConversationContatoId = null;
                currentConversationAtendenteId = null;
                currentConversationAtendenteNome = null;
                currentConversationSetorId = null;
                currentConversationSetorNome = null;
                const chatArea = document.getElementById('chatArea');
                if (chatArea) {
                    chatArea.innerHTML = '<div class="chat-empty" id="chatEmpty"><img src="__HUB_LOGO_URL__" alt="__HUB_NOME__" class="chat-empty-logo"></div>';
                }
                if (window.innerWidth <= 768) showConversationsListOnMobile();
                loadConversations(currentConversationsStatusFilter, false);
            } catch (e) {
                console.error('❌ Erro ao excluir conversa:', e);
                showToast('Erro ao excluir conversa. Tente novamente.', 'error');
            }
        }
        window.confirmDeleteConversation = confirmDeleteConversation;

        /** Fecha o painel lateral de dados do contato (X ou clique no overlay/backdrop) */
        function closeContactDetailsPanel(event) {
            const overlay = document.getElementById('contactDetailsOverlay');
            if (!overlay) return;
            if (event && event.target !== overlay) return; // só fecha se clicou no overlay (backdrop) ou se chamado sem event (botao X)
            overlay.classList.remove('open');
            resetContactDetailsEtiquetasPicker();
        }

        /** Abre a barra de pesquisa na conversa atual (fecha o painel de detalhes e foca o input) */
        function openConversationSearch() {
            const overlay = document.getElementById('contactDetailsOverlay');
            if (overlay) overlay.classList.remove('open');
            const bar = document.getElementById('chatSearchBar');
            const input = document.getElementById('chatSearchInput');
            if (bar) bar.classList.add('open');
            if (input) {
                input.value = '';
                input.focus();
                runConversationSearch();
            }
        }

        /** Fecha a barra de pesquisa e mostra todas as mensagens */
        function closeConversationSearch() {
            const bar = document.getElementById('chatSearchBar');
            const input = document.getElementById('chatSearchInput');
            if (bar) bar.classList.remove('open');
            if (input) input.value = '';
            const messagesEl = document.getElementById('chatMessages');
            if (messagesEl) {
                messagesEl.querySelectorAll('.message.search-hidden, .message.search-highlight').forEach(el => {
                    el.classList.remove('search-hidden', 'search-highlight');
                });
            }
        }

        /** Remove acentos para comparação (café -> cafe, ação -> acao) */
        function normalizeForSearch(str) {
            return (str || '')
                .normalize('NFD')
                .replace(/\p{M}/gu, '')
                .toLowerCase();
        }

        /** Filtra mensagens da conversa pelo texto digitado na pesquisa (ignora acentos) */
        function runConversationSearch() {
            const input = document.getElementById('chatSearchInput');
            const messagesEl = document.getElementById('chatMessages');
            if (!input || !messagesEl) return;
            const termRaw = (input.value || '').trim();
            const term = normalizeForSearch(termRaw);
            const messages = messagesEl.querySelectorAll('.message');
            let firstMatch = null;
            messages.forEach(msg => {
                const contentEl = msg.querySelector('.message-content-inner');
                const text = contentEl ? contentEl.textContent || '' : '';
                const textNorm = normalizeForSearch(text);
                const matches = term === '' || textNorm.includes(term);
                msg.classList.toggle('search-hidden', !matches);
                msg.classList.toggle('search-highlight', term !== '' && matches);
                if (matches && !firstMatch) firstMatch = msg;
            });
            if (firstMatch) firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Expor no window para onclick no header (Abrir, Fechar, Colocar em espera e menu 3 pontos)
        window.updateConversationStatusFromHeader = updateConversationStatusFromHeader;
        window.updateChatHeaderNotaIndicator = updateChatHeaderNotaIndicator;
        window.toggleContactDetailsDropdown = toggleContactDetailsDropdown;
        window.closeContactDetailsPanel = closeContactDetailsPanel;
        window.chatContactDetailEtiquetaChange = chatContactDetailEtiquetaChange;
        window.chatContactDetailEtiquetaRemove = chatContactDetailEtiquetaRemove;
        window.toggleContactDetailsEtiquetasPicker = toggleContactDetailsEtiquetasPicker;
        window.openCrmCardFromContactDetails = openCrmCardFromContactDetails;
        window.openContactDetailsCrmEditModal = openContactDetailsCrmEditModal;
        window.closeContactDetailsCrmEditModal = closeContactDetailsCrmEditModal;
        window.onContactDetailsCrmEditQuadroChange = onContactDetailsCrmEditQuadroChange;
        window.saveContactDetailsCrmEditModal = saveContactDetailsCrmEditModal;
        window.openContactDetailsCrmAddModal = openContactDetailsCrmAddModal;
        window.closeContactDetailsCrmAddModal = closeContactDetailsCrmAddModal;
        window.onContactDetailsCrmAddQuadroChange = onContactDetailsCrmAddQuadroChange;
        window.saveContactDetailsCrmAddModal = saveContactDetailsCrmAddModal;

        // Pixel da Meta: o botão só aparece quando a conta tem pixel ativo (Configurações > Pixel).
        const PIXEL_EVENTO_NOMES = {
            Purchase: 'Compra (Purchase)', Lead: 'Lead', CompleteRegistration: 'Cadastro concluído',
            Contact: 'Contato', Schedule: 'Agendamento', SubmitApplication: 'Envio de formulário',
            InitiateCheckout: 'Início de checkout', AddPaymentInfo: 'Dados de pagamento', AddToCart: 'Adicionar ao carrinho',
            AddToWishlist: 'Lista de desejos', ViewContent: 'Visualização de conteúdo', Subscribe: 'Assinatura',
            StartTrial: 'Início de teste', Search: 'Pesquisa', CustomizeProduct: 'Personalizar produto',
            Donate: 'Doação', FindLocation: 'Encontrar localização'
        };
        let pixelChatStatusPromise = null;

        function obterStatusPixelChat() {
            if (!pixelChatStatusPromise) {
                pixelChatStatusPromise = fetch('__HUB_BACK_URL__/pixel-meta/status', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: '{}'
                })
                    .then(r => r.ok ? r.json() : null)
                    .catch(() => null)
                    .then(info => {
                        // Falhou: tenta de novo na próxima abertura de conversa.
                        if (!info) pixelChatStatusPromise = null;
                        return info;
                    });
            }
            return pixelChatStatusPromise;
        }

        async function atualizarBotaoPixelChat() {
            const info = await obterStatusPixelChat();
            const btn = document.getElementById('contactDetailsPixelBtn');
            if (btn) btn.hidden = !(info && info.configurado);
        }

        async function openPixelEventoModal() {
            const overlay = document.getElementById('pixelEventoModalOverlay');
            const select = document.getElementById('pixelEventoSelect');
            const valorInput = document.getElementById('pixelEventoValorInput');
            const hint = document.getElementById('pixelEventoContatoHint');
            if (!overlay || !select || !currentConversationId) return;
            const info = await obterStatusPixelChat();
            if (!info || !info.configurado) {
                showToast('Pixel da Meta não configurado. Cadastre em Configurações > Pixel.', 'error');
                return;
            }
            const eventos = Array.isArray(info.eventos) && info.eventos.length ? info.eventos : ['Purchase', 'Lead'];
            select.innerHTML = eventos.map(ev => '<option value="' + escapeHtml(ev) + '">' + escapeHtml(PIXEL_EVENTO_NOMES[ev] || ev) + '</option>').join('');
            if (valorInput) valorInput.value = '';
            if (hint) {
                const header = document.querySelector('.chat-header-name, .chat-contact-name');
                hint.textContent = (header && header.textContent.trim()) || currentConversationPhone || 'Contato';
            }
            overlay.classList.add('show');
        }

        function closePixelEventoModal() {
            const overlay = document.getElementById('pixelEventoModalOverlay');
            if (overlay) overlay.classList.remove('show');
        }

        async function enviarPixelEventoModal() {
            const select = document.getElementById('pixelEventoSelect');
            const valorInput = document.getElementById('pixelEventoValorInput');
            const btn = document.getElementById('pixelEventoEnviarBtn');
            if (!select || !currentConversationId) return;
            const evento = select.value;
            const valor = (valorInput && valorInput.value || '').trim();
            const textoOriginal = btn ? btn.textContent : '';
            try {
                if (btn) { btn.disabled = true; btn.textContent = 'Enviando...'; }
                const res = await fetch('__HUB_BACK_URL__/pixel-meta/enviar-evento', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ conversaId: currentConversationId, evento, valor: valor || null })
                });
                let json = null;
                try { json = await res.json(); } catch (_) { json = null; }
                if (!res.ok || !json || json.ok === false) throw new Error((json && json.error) || 'Não foi possível enviar o evento.');
                closePixelEventoModal();
                showToast('Evento ' + (PIXEL_EVENTO_NOMES[evento] || evento) + ' enviado para o pixel.', 'success');
            } catch (e) {
                showToast(e.message || 'Não foi possível enviar o evento.', 'error');
            } finally {
                if (btn) { btn.disabled = false; btn.textContent = textoOriginal; }
            }
        }

        window.openPixelEventoModal = openPixelEventoModal;
        window.closePixelEventoModal = closePixelEventoModal;
        window.enviarPixelEventoModal = enviarPixelEventoModal;
        window.chatCrmAddTarefaRow = chatCrmAddTarefaRow;
        window.openConversationSearch = openConversationSearch;
        window.closeConversationSearch = closeConversationSearch;

        /** No mobile: volta para a lista de conversas (esconde área do chat) */
        function showConversationsListOnMobile() {
            const list = document.getElementById('conversationsList');
            if (list && window.innerWidth <= 768) list.classList.add('show');
        }
        window.showConversationsListOnMobile = showConversationsListOnMobile;

        /**
         * Atualiza o status de atendimento da conversa (SAAS_Conversas_Agentes).
         * Ao mudar para Aberto: statusAtendimento = Aberto e pausado = true.
         * Ao mudar para Fechado ou Aguardando: statusAtendimento e pausado = false.
         * @param {string|number} conversationId - ID da conversa
         * @param {string} status - 'aberto' | 'aguardando' | 'fechado'
         */
        async function updateConversationStatus(conversationId, status) {
            const id = parseInt(conversationId);
            if (isNaN(id)) return;
            const v = normalizeStatusAtendimento(status);
            const valueForDb = getStatusAtendimentoValueForDb(v); // Aberto | Fechado | Aguardando
            const pausadoValue = v === 'aberto'; // true quando Aberto, false caso contrário
            const updatePayload = {
                statusAtendimento: valueForDb,
                pausado: !!pausadoValue
            };
            if (v === 'fechado') {
                updatePayload.idAgente = null;
            }
            const { data, error } = await supabase
                .from('SAAS_Conversas_Agentes')
                .update(updatePayload)
                .eq('id', id)
                .select('id, statusAtendimento, pausado')
                .maybeSingle();
            if (error) {
                console.error('Erro ao atualizar status:', error);
            } else if (data) {
                console.log('Status atualizado:', data);
            }
        }


        /**
         * Formata a data/hora para exibição na lista de conversas
         * @param {string} dateString - Data em formato ISO
         * @returns {string} Data formatada (ex: "Agora", "5m", "2h", "Ontem")
         */
        function formatTime(dateString) {
            if (!dateString) return '';
            const date = new Date(dateString);
            const now = new Date();
            const diff = now - date;
            const minutes = Math.floor(diff / 60000);
            const hours = Math.floor(diff / 3600000);
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));

            if (minutes < 1) {
                return 'Agora';
            } else if (minutes < 60) {
                return `${minutes}m`;
            } else if (hours < 24) {
                return `${hours}h`;
            } else if (days === 1) {
                return 'Ontem';
            } else if (days < 7) {
                return date.toLocaleDateString('pt-BR', { weekday: 'short' });
            } else {
                return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
            }
        }

        const CONVERSATION_TIME_REFRESH_MS = 30000;
        let conversationTimeRefreshInterval = null;

        function refreshConversationTimeBadges() {
            document.querySelectorAll('#conversationsScroll .conversation-time[data-time-source]').forEach(el => {
                const source = el.getAttribute('data-time-source');
                if (!source) return;
                el.textContent = formatTime(source);
            });
        }

        function ensureConversationTimeAutoRefresh() {
            if (conversationTimeRefreshInterval) return;
            conversationTimeRefreshInterval = setInterval(refreshConversationTimeBadges, CONVERSATION_TIME_REFRESH_MS);
        }

        /**
         * Retorna o texto do preview da conversa: texto da mensagem ou label para mídia (Áudio, Imagem, etc.)
         * @param {string} texto - Texto da última mensagem
         * @param {string} tipoMensagem - Tipo (audiomessage, imagemessage, documentmessage, etc.)
         * @returns {string} Texto para exibir no preview (máx. 50 caracteres para texto)
         */
        function getConversationPreviewText(texto, tipoMensagem) {
            const t = (texto || '').trim();
            if (t) return t.length > 50 ? t.substring(0, 50) + '...' : t;
            const tipo = (tipoMensagem || '').toLowerCase();
            const labels = {
                'audiomessage': '🎵 Áudio',
                'imagemessage': '📷 Imagem',
                'videomessage': '🎥 Vídeo',
                'documentmessage': '📄 Documento',
                'stickermessage': '🎭 Sticker',
                'image': '📷 Imagem',
                'video': '🎥 Vídeo',
                'audio': '🎵 Áudio',
                'document': '📄 Documento',
                'sticker': '🎭 Sticker'
            };
            return labels[tipo] || TIPOS_ESTRUTURADOS_ROTULO[tipo] || 'Nova conversa';
        }

        function isTruthyFromMe(fromMe) {
            return fromMe === true || fromMe === 'true' || fromMe === 1;
        }

        async function fetchLatestConversationMessages(conversaIds) {
            if (!conversaIds.length) return [];
            if (!chatLatestMessagesRpcAusente) {
                const { data, error } = await supabase.rpc('get_chat_latest_messages', { p_conversa_ids: conversaIds });
                if (!error) return data || [];
                // Compatibilidade durante a atualização de instalações que ainda não têm a função.
                if (!isRpcAusenteError(error)) throw error;
                chatLatestMessagesRpcAusente = true;
            }
            // Sem a RPC: antes vinham TODAS as mensagens das conversas da página numa consulta só
            // (enorme, e cortada em 1000 linhas pelo Supabase, deixando conversas sem prévia).
            // Agora: as 200 mais recentes numa consulta; quem ficou sem mensagem ali (conversa
            // abafada por outra muito movimentada) busca a sua com limit 1.
            const SELECT_ULTIMA = 'conversaId, mensagem, tipoMensagem, created_at, fromMe';
            const recentes = await supabase
                .from('SAAS_Mensagens')
                .select(SELECT_ULTIMA)
                .in('conversaId', conversaIds)
                .eq('apagada', false)
                .order('created_at', { ascending: false })
                .limit(200);
            if (recentes.error) throw recentes.error;
            const latest = new Map();
            (recentes.data || []).forEach(msg => {
                if (!latest.has(String(msg.conversaId))) latest.set(String(msg.conversaId), msg);
            });
            const faltando = (recentes.data || []).length < 200
                ? []
                : conversaIds.filter(id => !latest.has(String(id)));
            const individuais = await Promise.all(faltando.map(id => supabase
                .from('SAAS_Mensagens')
                .select(SELECT_ULTIMA)
                .eq('conversaId', id)
                .eq('apagada', false)
                .order('created_at', { ascending: false })
                .limit(1)));
            for (const r of individuais) {
                if (r.error) throw r.error;
                if (r.data && r.data[0]) latest.set(String(r.data[0].conversaId), r.data[0]);
            }
            return [...latest.values()];
        }

        async function resolveConversaIdsUltimaMensagemDoCliente(conversaIds) {
            const ids = [...new Set((conversaIds || []).map(id => parseInt(id, 10)).filter(id => !Number.isNaN(id)))];
            if (!ids.length || !currentUserId) return new Set();
            let msgs;
            try {
                msgs = await fetchLatestConversationMessages(ids);
            } catch (error) {
                console.warn('Erro ao buscar última mensagem para filtro:', error);
                return new Set();
            }
            const out = new Set();
            msgs.forEach(msg => {
                const cid = parseInt(msg.conversaId, 10);
                if (!Number.isNaN(cid) && !isTruthyFromMe(msg.fromMe)) out.add(cid);
            });
            return out;
        }

        async function pushRowsWithUltimaMensagemClienteFilter(collected, rows, pageSize) {
            const list = Array.isArray(rows) ? rows : [];
            if (!chatFilterUltimaMensagemCliente) {
                for (const row of list) {
                    collected.push(row);
                    if (collected.length >= pageSize) break;
                }
                return;
            }
            const allowed = await resolveConversaIdsUltimaMensagemDoCliente(list.map(r => r.id));
            for (const row of list) {
                const cid = parseInt(row.id, 10);
                if (Number.isNaN(cid) || !allowed.has(cid)) continue;
                collected.push(row);
                if (collected.length >= pageSize) break;
            }
        }

        const CONVERSATION_PREVIEW_FROMME_CHECK_SVG = '<svg viewBox="0 0 16 15" aria-hidden="true"><path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.175a.366.366 0 0 0-.063-.51zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.175a.365.365 0 0 0-.063-.51z" fill="currentColor"/></svg>';

        function getConversationPreviewFromMeCheckHtml(fromMe) {
            const hiddenClass = isTruthyFromMe(fromMe) ? '' : ' conversation-preview-fromme-check--hidden';
            return `<span class="conversation-preview-fromme-check${hiddenClass}" aria-hidden="true">${CONVERSATION_PREVIEW_FROMME_CHECK_SVG}</span>`;
        }

        function updateConversationListPreview(convItem, options) {
            if (!convItem) return;
            const preview = convItem.querySelector('.conversation-preview');
            const check = convItem.querySelector('.conversation-preview-fromme-check');
            const opts = options || {};
            if (preview) preview.textContent = getConversationPreviewText(opts.texto || '', opts.tipoMensagem);
            if (check && Object.prototype.hasOwnProperty.call(opts, 'fromMe')) {
                check.classList.toggle('conversation-preview-fromme-check--hidden', !isTruthyFromMe(opts.fromMe));
            }
        }

        /**
         * Coluna de data em SAAS_Mensagens: created_at (PostgREST; eventual serialização camelCase).
         */
        function getMensagemCreatedAt(obj) {
            if (!obj || typeof obj !== 'object') return null;
            const a = obj.created_at;
            if (a != null && String(a).trim() !== '') return a;
            const c = obj.createdAt;
            if (c != null && String(c).trim() !== '') return c;
            return null;
        }

        /**
         * Formata a hora para exibição nas mensagens
         * @param {string} dateString - Data em formato ISO
         * @returns {string} Hora formatada (ex: "14:30")
         */
        function formatMessageTime(dateString) {
            if (!dateString) return '';
            const date = new Date(dateString);
            return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        }

        /** Chave YYYY-MM-DD no fuso local para agrupar mensagens por dia */
        function getMessageLocalDateKey(iso) {
            if (!iso) return '';
            const d = new Date(iso);
            if (isNaN(d.getTime())) return '';
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        }

        /** Rótulo do chip de data (Hoje / Ontem / dia da semana ou DD/MM/AAAA) */
        function formatChatDateDividerLabel(iso) {
            if (!iso) return '';
            const msgDate = new Date(iso);
            if (isNaN(msgDate.getTime())) return '';
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            const d0 = new Date(msgDate);
            d0.setHours(0, 0, 0, 0);
            if (d0.getTime() === today.getTime()) return 'Hoje';
            if (d0.getTime() === yesterday.getTime()) return 'Ontem';
            const diffDays = Math.floor((today.getTime() - d0.getTime()) / 86400000);
            if (diffDays >= 1 && diffDays <= 6) {
                const wd = msgDate.toLocaleDateString('pt-BR', { weekday: 'long' });
                const rest = msgDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
                return `${wd}, ${rest}`;
            }
            return msgDate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        }

        function renderChatDateDividerHtml(dateIso) {
            const label = formatChatDateDividerLabel(dateIso);
            if (!label) return '';
            return `<div class="chat-date-divider" role="presentation"><span class="chat-date-divider-pill">${escapeHtml(label)}</span></div>`;
        }

        /** Mensagens em ordem cronológica (mais antiga primeiro): HTML com chips de data entre dias */
        function buildMessagesHtmlWithDateDividers(messagesOrderedOldestFirst, repliedMessagesMap) {
            if (!messagesOrderedOldestFirst || !messagesOrderedOldestFirst.length) return '';
            let prevKey = '';
            const parts = [];
            for (let i = 0; i < messagesOrderedOldestFirst.length; i++) {
                const msg = messagesOrderedOldestFirst[i];
                const iso = getMensagemCreatedAt(msg);
                const key = getMessageLocalDateKey(iso);
                if (key && key !== prevKey) {
                    parts.push(renderChatDateDividerHtml(iso));
                    prevKey = key;
                }
                parts.push(renderMessageHtml(msg, repliedMessagesMap));
            }
            return parts.join('');
        }

        /** Antes de acrescentar uma nova bolha no fim da lista */
        function appendDateDividerIfNeeded(messagesEl, newMessageIso) {
            if (!messagesEl || !newMessageIso) return;
            const newKey = getMessageLocalDateKey(newMessageIso);
            if (!newKey) return;
            const msgs = messagesEl.querySelectorAll('.message');
            const last = msgs.length ? msgs[msgs.length - 1] : null;
            const prevIso = last ? (last.getAttribute('data-message-created-at') || '') : '';
            const prevKey = getMessageLocalDateKey(prevIso);
            if (prevKey === newKey) return;
            messagesEl.insertAdjacentHTML('beforeend', renderChatDateDividerHtml(newMessageIso));
        }

        /** Remove chips de data duplicados consecutivos (ex.: ao puxar mensagens antigas do mesmo dia) */
        function dedupeAdjacentChatDateDividers(container) {
            if (!container) return;
            let el = container.firstElementChild;
            while (el) {
                const next = el.nextElementSibling;
                if (el.classList.contains('chat-date-divider') && next && next.classList.contains('chat-date-divider')) {
                    const a = el.querySelector('.chat-date-divider-pill')?.textContent || '';
                    const b = next.querySelector('.chat-date-divider-pill')?.textContent || '';
                    if (a && a === b) {
                        next.remove();
                        continue;
                    }
                }
                el = next;
            }
        }

        /** Garante que o chip flutuante de data exista como primeiro filho do container de mensagens */
        function ensureChatFloatingDateChip() {
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return null;
            let chip = messagesEl.querySelector(':scope > #chatFloatingDateChip');
            if (!chip) {
                chip = document.createElement('div');
                chip.id = 'chatFloatingDateChip';
                chip.className = 'chat-floating-date-chip';
                chip.setAttribute('aria-hidden', 'true');
                chip.innerHTML = '<span class="chat-floating-date-chip-pill"></span>';
                messagesEl.insertBefore(chip, messagesEl.firstChild);
            } else if (messagesEl.firstChild !== chip) {
                messagesEl.insertBefore(chip, messagesEl.firstChild);
            }
            return chip;
        }

        let _chatFloatingDateChipScrollAttached = false;

        /** Atualiza o chip flutuante com a data da mensagem visível no topo do container */
        function updateChatFloatingDateChip() {
            const messagesEl = document.getElementById('chatMessages');
            const chip = ensureChatFloatingDateChip();
            if (!messagesEl || !chip) return;
            const pill = chip.querySelector('.chat-floating-date-chip-pill');
            if (!pill) return;
            const messages = messagesEl.querySelectorAll('.message');
            if (!messages.length) {
                chip.classList.remove('visible');
                pill.textContent = '';
                return;
            }

            let iso = '';
            const fitsWithoutScroll = messagesEl.scrollHeight <= messagesEl.clientHeight + 1;
            if (fitsWithoutScroll) {
                iso = messages[0].getAttribute('data-message-created-at') || '';
            } else {
                const containerRect = messagesEl.getBoundingClientRect();
                const threshold = containerRect.top + 12;
                let topVisible = null;
                for (let i = 0; i < messages.length; i++) {
                    const rect = messages[i].getBoundingClientRect();
                    if (rect.bottom > threshold) {
                        topVisible = messages[i];
                        break;
                    }
                }
                if (!topVisible) topVisible = messages[messages.length - 1];
                iso = topVisible.getAttribute('data-message-created-at') || '';
            }

            if (!iso) return;
            const label = formatChatDateDividerLabel(iso);
            if (!label) return;
            if (pill.textContent !== label) pill.textContent = label;
            chip.classList.add('visible');
        }

        function scheduleChatFloatingDateChipUpdate() {
            requestAnimationFrame(() => updateChatFloatingDateChip());
        }

        /** Anexa o listener de scroll que atualiza o chip flutuante de data */
        function attachChatFloatingDateChipScrollListener() {
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;
            ensureChatFloatingDateChip();
            if (messagesEl._floatingChipAttached) return;
            messagesEl._floatingChipAttached = true;
            let pending = false;
            messagesEl.addEventListener('scroll', function () {
                if (pending) return;
                pending = true;
                requestAnimationFrame(function () {
                    pending = false;
                    updateChatFloatingDateChip();
                });
            }, { passive: true });
        }

        // Navegação
        // navigateToPage: web/nucleo/menu.js

        // Logout e redirecionar para pagina de acesso bloqueado (quando status do usuário é false)
        function logoutAndRedirectAcessoBloqueado() {
            // Marcar flag imediatamente para evitar toasts
            statusBloqueado = true;
            
            // Limpar dados imediatamente
            document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            document.cookie = 'idLista=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            document.cookie = 'idConexao=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            document.cookie = 'idDisparo=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            if (typeof clearMenuOcultarCache === 'function') clearMenuOcultarCache();
            sessionStorage.clear();
            localStorage.clear();
            
            // Redirecionar imediatamente (nao aguardar signOut)
            window.location.replace('__HUB_BACK_URL__/acesso-bloqueado');
            
            // Fazer signOut em background (nao bloqueia o redirecionamento)
            if (window.supabase) {
                window.supabase.auth.signOut().catch(() => {
                    // Ignorar erros no signOut
                });
            }
        }

        // Logout
        async function logout() {
            console.log('🚪 Iniciando logout...');
            
            try {
                // Fazer logout do Supabase Auth
                if (window.supabase) {
                    const { error } = await window.supabase.auth.signOut();
                    if (error) {
                        console.error('Erro ao fazer logout do Supabase:', error);
                    } else {
                        console.log('✅ Logout do Supabase realizado com sucesso');
                    }
                }
            } catch (error) {
                console.error('Erro ao fazer logout:', error);
            }
            
            // Limpar cookies
            document.cookie = 'userId=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
            
            // Limpar sessionStorage e localStorage
            sessionStorage.clear();
            localStorage.clear();
            
            // Redirecionar para pagina de login
            window.location.href = '__HUB_BACK_URL__/login';
        }

        document.getElementById('chatFilterCrmChangeQuadroBtn')?.addEventListener('click', function() {
            chatFilterEtapaIds = [];
            chatFilterCrmEtapasPickerExpanded = true;
            document.querySelectorAll('input[name="chatFilterQuadroRadio"]').forEach(r => { r.checked = false; });
            const etapasWrap = document.getElementById('chatFilterEtapasList');
            if (etapasWrap) etapasWrap.innerHTML = '<span class="chat-filter-hint">Selecione um quadro</span>';
            syncChatFilterCrmUi();
            refreshChatFilterSectionSummaries();
            applyChatConversationFilters();
        });

        document.getElementById('chatFilterCrmChangeEtapasBtn')?.addEventListener('click', function() {
            chatFilterCrmEtapasPickerExpanded = true;
            syncChatFilterCrmUi();
            refreshChatFilterSectionSummaries();
        });

        document.getElementById('conversationsFiltersPanel')?.addEventListener('change', function(ev) {
            const t = ev.target;
            if (t && t.name === 'chatFilterQuadroRadio') {
                chatFilterEtapaIds = [];
                chatFilterCrmEtapasPickerExpanded = true;
                syncChatFilterCrmUi();
                void (async () => {
                    await loadChatFilterEtapasUiForSelectedQuadro();
                    refreshChatFilterSectionSummaries();
                    applyChatConversationFilters();
                })();
                return;
            }
            if (t && t.classList.contains('chat-filter-etapa-cb')) {
                const n = document.querySelectorAll('.chat-filter-etapa-cb:checked').length;
                chatFilterCrmEtapasPickerExpanded = n === 0;
                syncChatFilterCrmUi();
                refreshChatFilterSectionSummaries();
                applyChatConversationFilters();
                return;
            }
            if (t && (t.classList.contains('chat-filter-etiqueta-cb') || t.classList.contains('chat-filter-conexao-cb') || t.classList.contains('chat-filter-setor-cb') || t.classList.contains('chat-filter-nao-lidas-cb') || t.classList.contains('chat-filter-ultima-mensagem-cliente-cb'))) {
                refreshChatFilterSectionSummaries();
                applyChatConversationFilters();
                return;
            }
            if (t && t.name === 'chatEtiquetaMode') {
                refreshChatFilterSectionSummaries();
                applyChatConversationFilters();
            }
        });

        document.getElementById('conversationsFiltersPanel')?.addEventListener('input', function(ev) {
            if (ev.target && ev.target.id === 'chatFilterEtiquetasSearch') {
                applyChatFilterEtiquetasSearchFilter();
            }
            if (ev.target && ev.target.id === 'chatFilterConexoesSearch') {
                applyChatFilterConexoesSearchFilter();
            }
            if (ev.target && ev.target.id === 'chatFilterSetoresSearch') {
                applyChatFilterSetoresSearchFilter();
            }
        });

        // Buscar conversas: filtro imediato na lista visível + recarrega do servidor (contagens nas abas e pagina alinhadas à busca)
        document.getElementById('searchInput')?.addEventListener('input', function() {
            applyConversationsSearchFilter();
            updateConversationsFilterToggleActive();
            if (conversationsSearchReloadTimer) clearTimeout(conversationsSearchReloadTimer);
            conversationsSearchReloadTimer = setTimeout(function() {
                conversationsSearchReloadTimer = null;
                if (!currentUserId) return;
                conversationsPaginationState.offset = 0;
                conversationsPaginationState.hasMore = true;
                loadConversations(currentConversationsStatusFilter, false);
            }, 350);
        });

        document.getElementById('newConvContactSearch')?.addEventListener('input', function() {
            const value = this.value;
            const wrap = document.getElementById('newConvContactsList');
            if (wrap) {
                wrap.innerHTML = '<div class="new-conv-contacts-empty new-conv-contacts-loading">' +
                    '<span class="new-conv-inline-spinner" aria-hidden="true"></span>' +
                    '<span>Buscando contatos...</span></div>';
            }
            if (newConvSearchTimer) clearTimeout(newConvSearchTimer);
            newConvSearchTimer = setTimeout(function() {
                newConvSearchTimer = null;
                loadNewConvContactsList(value);
            }, 300);
        });

        // Sidebar: expandir só quando o mouse está na faixa de 70px (evita abrir "perto" do menu)
        (function() {
            var sidebarCollapseTimer = null;
            var SIDEBAR_EDGE = 70;
            var SIDEBAR_EXPANDED_WIDTH = 250;
            var COLLAPSE_DELAY_MS = 120;
            document.addEventListener('mousemove', function(e) {
                if (window.matchMedia('(max-width: 768px)').matches) return;
                var sidebar = document.querySelector('.sidebar');
                if (!sidebar || sidebar.classList.contains('mobile-open')) return;
                var x = e.clientX;
                if (x < SIDEBAR_EDGE) {
                    if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
                    sidebar.classList.add('sidebar-expanded');
                } else if (x > SIDEBAR_EXPANDED_WIDTH) {
                    if (sidebarCollapseTimer) return;
                    sidebarCollapseTimer = setTimeout(function() {
                        sidebar.classList.remove('sidebar-expanded');
                        sidebarCollapseTimer = null;
                    }, COLLAPSE_DELAY_MS);
                } else {
                    if (sidebarCollapseTimer) { clearTimeout(sidebarCollapseTimer); sidebarCollapseTimer = null; }
                }
            });
        })();

        // Mobile Menu Functions
        function toggleMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            
            if (sidebar.classList.contains('mobile-open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        }

        function openMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            
            sidebar.classList.add('mobile-open');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Expor funções no escopo global para onclick do menu (o mais cedo possível)
        window.navigateToPage = navigateToPage;
        window.logout = logout;
        window.toggleMobileMenu = toggleMobileMenu;
        window.closeMobileMenu = closeMobileMenu;
        window.openMobileMenu = openMobileMenu;

        // normalizeMenuOcultarId: web/nucleo/menu.js

        // applyMenuOcultarClasses: web/nucleo/menu.js

        // initMenuOcultar: web/nucleo/menu.js
        // clearMenuOcultarCache: web/nucleo/menu.js

        // Dark Mode
        function initDarkMode() {
            const darkMode = getCookie('darkMode');
            const isDarkMode = darkMode === 'true';
            applyTheme(isDarkMode);
            const toggle = document.getElementById('darkModeToggle');
            if (toggle) {
                toggle.checked = isDarkMode;
                toggle.addEventListener('change', function() {
                    const newMode = this.checked;
                    applyTheme(newMode);
                    setCookie('darkMode', newMode ? 'true' : 'false', 365);
                });
            }
        }

        function applyTheme(isDarkMode) {
            const themeText = document.getElementById('themeToggleText');
            if (isDarkMode) {
                document.body.classList.remove('light-mode');
                document.body.classList.add('dark-mode');
                if (themeText) themeText.textContent = 'Modo Escuro';
            } else {
                document.body.classList.remove('dark-mode');
                document.body.classList.add('light-mode');
                if (themeText) themeText.textContent = 'Modo Claro';
            }
        }

        // getCookie: web/nucleo/cookies.js

        // setCookie: web/nucleo/cookies.js

        // ============================================
        // FUNÇÕES PARA USAR COM SUPABASE REAL
        // ============================================
        // ============================================
        // FUNÇÕES PARA INTEGRAÇÃO COM SUPABASE REAL
        // ============================================

        function getConexaoDisplayName(conv) {
            let cx = conv && conv.SAAS_Conexões;
            if (Array.isArray(cx)) cx = cx[0] || null;
            if (cx && (cx.NomeConexao || cx.instanceName || cx.Telefone)) {
                return (cx.NomeConexao || cx.instanceName || cx.Telefone || '').trim() || '—';
            }
            const idNum = conv && conv.idConexao != null ? Number(conv.idConexao) : NaN;
            if (Number.isFinite(idNum) && userConnectionsCache && userConnectionsCache.length) {
                const c = userConnectionsCache.find(x => Number(x.id) === idNum);
                if (c) return (c.NomeConexao || c.instanceName || c.Telefone || '').trim() || '—';
            }
            return '—';
        }

        /** Nome do agente IA vinculado à conversa (idAgente) ou, em fallback, à conexao. */
        function getAgenteIaNomeFromConv(conv) {
            const agDirect = conv.SAAS_AgentesIA || conv.agenteIa || conv.agente;
            const rowDirect = Array.isArray(agDirect) ? agDirect[0] : agDirect;
            if (rowDirect && rowDirect.nome != null) {
                const n = String(rowDirect.nome).trim();
                if (n) return n;
            }
            const cx = conv.SAAS_Conexões;
            if (!cx) return '';
            const ag = cx.SAAS_AgentesIA;
            const row = Array.isArray(ag) ? ag[0] : ag;
            if (!row || row.nome == null) return '';
            const n = String(row.nome).trim();
            return n || '';
        }

        /**
         * Aba IA: conversas com idAgente vinculado, exceto status Aberto
         * (em Aberto o agente fica pausado — prioridade da aba Aberto).
         * Demais "aguardando" sem idAgente ficam na aba Aguardando.
         */
        function isConversaIaTabLista(conv) {
            const idAg = conv && conv.idAgente != null && conv.idAgente !== '' ? conv.idAgente : null;
            if (idAg == null) return false;
            return normalizeStatusAtendimento(conv && conv.statusAtendimento) !== 'aberto';
        }

        /**
         * Ordena conversas pela data real da última mensagem (mais recente primeiro).
         * Usa ultimaMensagemMap quando existir, senao conv.ultimaMensagem ou conv.created_at.
         */
        function sortConversationsByLastMessage(data, ultimaMensagemMap) {
            if (!data || data.length === 0) return data;
            const map = ultimaMensagemMap || {};
            return data.slice().sort((a, b) => {
                const idA = parseInt(a.id);
                const idB = parseInt(b.id);
                const timeA = new Date(map[idA]?.data || a.ultimaMensagem || a.created_at || 0).getTime();
                const timeB = new Date(map[idB]?.data || b.ultimaMensagem || b.created_at || 0).getTime();
                return timeB - timeA;
            });
        }

        /** Nome na lista: SAAS_Contatos.nome; se vazio, telefone formatado. */
        function getConversationDisplayName(conv) {
            const raw = conv.contato && conv.contato.nome != null ? String(conv.contato.nome).trim() : '';
            if (raw) return raw;
            if (conv.telefone) {
                const t = cleanPhoneNumber(conv.telefone);
                if (t && String(t).trim()) return t;
            }
            return 'Sem nome';
        }

        function escapeDataAttr(s) {
            return String(s ?? '')
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/</g, '&lt;');
        }

        function truncateConversationTagLabel(text, maxLen = 10) {
            const s = String(text ?? '').trim();
            if (s.length <= maxLen) return s;
            return s.substring(0, maxLen - 1) + '…';
        }

        const CHAT_HEADER_META_EXPANDED_LS = 'saas_chat_header_meta_expanded';

        function isChatHeaderMetaExpandedPreferred() {
            const v = localStorage.getItem(CHAT_HEADER_META_EXPANDED_LS);
            if (v === null) return false;
            return v === '1';
        }

        async function fetchContatoIdsWithEtiquetasForList(contaId, conversations) {
            if (!contaId || !conversations || !conversations.length) return new Set();
            const ids = [...new Set(conversations.map(c => c.contatoId).filter(id => id != null).map(Number).filter(n => !Number.isNaN(n)))];
            if (!ids.length) return new Set();
            const { data, error } = await supabase
                .from('SAAS_Contatos_Etiquetas')
                .select('contatoId')
                .eq('contaId', contaId)
                .in('contatoId', ids);
            if (error || !data) return new Set();
            return new Set(data.map(r => String(r.contatoId)));
        }

        async function fetchContatoEtiquetasPreviewMapForList(contaId, conversations) {
            const res = { idsSet: new Set(), byContatoId: new Map() };
            if (!contaId || !conversations || !conversations.length) return res;
            const contatoIds = [...new Set(conversations.map(c => c.contatoId).filter(id => id != null).map(Number).filter(n => !Number.isNaN(n)))];
            if (!contatoIds.length) return res;
            const { data: links, error: linksErr } = await supabase
                .from('SAAS_Contatos_Etiquetas')
                .select('contatoId, etiquetaId')
                .eq('contaId', contaId)
                .in('contatoId', contatoIds);
            if (linksErr || !links || !links.length) return res;
            const etiquetaIds = [...new Set(links.map(r => Number(r.etiquetaId)).filter(n => !Number.isNaN(n)))];
            const etiquetaById = new Map();
            if (etiquetaIds.length) {
                const { data: etqs } = await supabase
                    .from('SAAS_Etiquetas')
                    .select('id, nome, cor')
                    .eq('contaId', contaId)
                    .in('id', etiquetaIds);
                (etqs || []).forEach(e => {
                    etiquetaById.set(String(e.id), {
                        nome: String(e.nome || 'Sem nome'),
                        cor: /^#[0-9a-fA-F]{6}$/i.test(String(e.cor || '').trim()) ? String(e.cor).trim() : '#6b7280'
                    });
                });
            }
            links.forEach(link => {
                const cid = String(link.contatoId);
                const etq = etiquetaById.get(String(link.etiquetaId));
                if (!etq) return;
                res.idsSet.add(cid);
                if (!res.byContatoId.has(cid)) res.byContatoId.set(cid, []);
                res.byContatoId.get(cid).push(etq);
            });
            return res;
        }

        async function fetchContatoFotoPerfilMapForList(contaId, conversations) {
            const byContatoId = new Map();
            if (!contaId || !conversations || !conversations.length) return byContatoId;
            const contatoIds = [...new Set(conversations.map(c => c.contatoId).filter(id => id != null).map(Number).filter(n => !Number.isNaN(n)))];
            if (!contatoIds.length) return byContatoId;
            const { data, error } = await supabase
                .from('SAAS_Contatos')
                .select('id, fotoPerfil')
                .eq('contaId', contaId)
                .in('id', contatoIds);
            if (error || !data) return byContatoId;
            data.forEach(contato => {
                const fotoPerfil = String(contato.fotoPerfil || '').trim();
                if (fotoPerfil) byContatoId.set(String(contato.id), fotoPerfil);
            });
            return byContatoId;
        }

        async function fetchContatoCrmPreviewMapForList(contaId, conversations) {
            const res = { idsSet: new Set(), byContatoId: new Map() };
            if (!contaId || !conversations || !conversations.length) return res;
            const contatoIds = [...new Set(conversations.map(c => c.contatoId).filter(id => id != null).map(Number).filter(n => !Number.isNaN(n)))];
            if (!contatoIds.length) return res;
            const { data: cards, error } = await supabase
                .from('SAAS_Cards_Quadros')
                .select('id, contatoId, quadroId, etapaQuadroId')
                .in('contatoId', contatoIds);
            if (error || !cards || !cards.length) return res;
            const qIds = [...new Set(cards.map(c => Number(c.quadroId)).filter(n => !Number.isNaN(n)))];
            const eIds = [...new Set(cards.map(c => Number(c.etapaQuadroId)).filter(n => !Number.isNaN(n)))];
            const qMap = new Map();
            const eMap = new Map();
            if (qIds.length) {
                const { data: qs } = await supabase.from('SAAS_Quadros').select('id, nome').in('id', qIds);
                (qs || []).forEach(q => qMap.set(String(q.id), String(q.nome || ('Quadro ' + q.id))));
            }
            const eTipoMap = new Map();
            if (eIds.length) {
                const { data: es } = await supabase.from('SAAS_Etapas_Quadros').select('id, nome, tipoEtapa').in('id', eIds);
                (es || []).forEach(e => {
                    eMap.set(String(e.id), String(e.nome || ('Etapa ' + e.id)));
                    const tipoRaw = e.tipoEtapa != null ? String(e.tipoEtapa).trim() : '';
                    if (tipoRaw === 'venda' || tipoRaw === 'agendamento' || tipoRaw === 'perda') {
                        eTipoMap.set(String(e.id), tipoRaw);
                    }
                });
            }
            cards.forEach(card => {
                const cid = String(card.contatoId);
                const qn = qMap.get(String(card.quadroId)) || 'Quadro';
                const en = eMap.get(String(card.etapaQuadroId)) || 'Etapa';
                const etapaTipo = card.etapaQuadroId != null ? (eTipoMap.get(String(card.etapaQuadroId)) || null) : null;
                res.idsSet.add(cid);
                if (!res.byContatoId.has(cid)) res.byContatoId.set(cid, []);
                res.byContatoId.get(cid).push({ quadroNome: qn, etapaNome: en, etapaTipo: etapaTipo });
            });
            return res;
        }

        function buildChatHeaderMetaOuterHtml(bundle, crmCards) {
            const linkedIds = bundle.linkedIds;
            const linked = (bundle.all || []).filter(e => linkedIds.has(String(e.id)));
            const crm = crmCards || [];
            if (!linked.length && !crm.length) return '';
            const expanded = isChatHeaderMetaExpandedPreferred();
            const maxTagsCollapsed = 5;
            const maxCrmCollapsed = 2;
            const hasTagsOverflow = linked.length > maxTagsCollapsed;
            const hasCrmOverflow = crm.length > maxCrmCollapsed;
            const hasOverflow = hasTagsOverflow || hasCrmOverflow;
            const visibleTags = expanded ? linked : linked.slice(0, maxTagsCollapsed);
            const visibleCrm = expanded ? crm : crm.slice(0, maxCrmCollapsed);

            const chips = visibleTags.map(e => {
                const eidNum = Number(e.id);
                if (!Number.isFinite(eidNum)) return '';
                const corRaw = (e.cor && String(e.cor).trim()) || '#6b7280';
                const safeCor = /^#[0-9a-fA-F]{6}$/i.test(corRaw) ? corRaw : '#6b7280';
                return '<span class="chat-header-mini-chip" style="--tag-color:' + escapeHtml(safeCor) + ';"><span class="chat-header-mini-chip-dot"></span>' + escapeHtml(e.nome || 'Sem nome') + '</span>';
            }).filter(Boolean).join('');
            const crmBtns = visibleCrm.map(card => {
                const qid = Number(card.quadroId);
                const cid = Number(card.id);
                if (!Number.isFinite(qid) || !Number.isFinite(cid)) return '';
                const label = escapeHtml(card.quadroNome || 'Quadro') + ' - ' + escapeHtml(card.etapaNome || 'Etapa');
                return '<button type="button" class="chat-header-crm-pill" onclick="event.stopPropagation();window.openCrmCardFromContactDetails(' + qid + ',' + cid + ')">' + label + '</button>';
            }).filter(Boolean).join('');
            const tagsMoreCount = Math.max(0, linked.length - visibleTags.length);
            const crmMoreCount = Math.max(0, crm.length - visibleCrm.length);
            const tagsMoreHtml = tagsMoreCount > 0 ? '<span class="chat-header-meta-more-pill">+' + tagsMoreCount + '</span>' : '';
            const crmMoreHtml = crmMoreCount > 0 ? '<span class="chat-header-meta-more-pill">+' + crmMoreCount + '</span>' : '';
            const toggleBtnHtml = hasOverflow
                ? '<button type="button" class="chat-header-meta-toggle-btn' + (expanded ? ' is-open' : '') + '" id="chatHeaderMetaToggleBtn" onclick="event.stopPropagation();window.toggleChatHeaderMetaExpanded(event)" aria-expanded="' + (expanded ? 'true' : 'false') + '" aria-label="' + (expanded ? 'Recolher etiquetas e CRM' : 'Expandir etiquetas e CRM') + '" title="' + (expanded ? 'Recolher' : 'Expandir') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>'
                : '';
            return '<div class="chat-header-meta-outer" id="chatHeaderMetaOuter" onclick="window.openChatHeaderContactDetails(event)">' +
                '<div class="chat-header-meta-toolbar">' +
                toggleBtnHtml +
                '</div>' +
                '<div class="chat-header-meta-body" id="chatHeaderMetaBody">' +
                (linked.length ? '<div class="chat-header-meta-section"><span class="chat-header-meta-section-label">Etiquetas:</span><div class="chat-header-meta-section-content chat-header-meta-chips">' + chips + tagsMoreHtml + '</div></div>' : '') +
                (crm.length ? '<div class="chat-header-meta-section"><span class="chat-header-meta-section-label">CRM:</span><div class="chat-header-meta-section-content chat-header-meta-crm">' + crmBtns + crmMoreHtml + '</div></div>' : '') +
                '</div></div>';
        }

        async function refreshChatHeaderMetaIfPresent() {
            const stack = document.querySelector('#chatArea .chat-header-stack');
            const outer = document.getElementById('chatHeaderMetaOuter');
            if (!stack) return;
            const cid = currentConversationContatoId;
            const contaId = currentUserId;
            if (!cid || !contaId) {
                if (outer) outer.remove();
                return;
            }
            try {
                const [bundle, crmCards] = await Promise.all([
                    fetchChatContactEtiquetasBundle(cid, contaId),
                    fetchCrmCardsForChatContactDetails(cid, currentConversationPhone)
                ]);
                const html = buildChatHeaderMetaOuterHtml(bundle, crmCards);
                if (html) {
                    if (outer) {
                        outer.outerHTML = html;
                    } else {
                        stack.insertAdjacentHTML('beforeend', html);
                    }
                } else if (outer) {
                    outer.remove();
                }
            } catch (e) {
                console.warn('Atualizar meta do cabeçalho:', e);
            }
        }

        function toggleChatHeaderMetaExpanded(ev) {
            if (ev) ev.stopPropagation();
            const body = document.getElementById('chatHeaderMetaBody');
            const btn = document.getElementById('chatHeaderMetaToggleBtn');
            if (!body || !btn) return;
            const opening = btn.getAttribute('aria-expanded') !== 'true';
            if (opening) {
                btn.classList.add('is-open');
                btn.setAttribute('aria-expanded', 'true');
                btn.setAttribute('aria-label', 'Recolher etiquetas e CRM');
                btn.setAttribute('title', 'Recolher');
                localStorage.setItem(CHAT_HEADER_META_EXPANDED_LS, '1');
            } else {
                btn.classList.remove('is-open');
                btn.setAttribute('aria-expanded', 'false');
                btn.setAttribute('aria-label', 'Expandir etiquetas e CRM');
                btn.setAttribute('title', 'Expandir');
                localStorage.setItem(CHAT_HEADER_META_EXPANDED_LS, '0');
            }
            void refreshChatHeaderMetaIfPresent();
        }

        async function openChatHeaderContactDetails(ev) {
            if (ev) {
                const t = ev.target;
                if (t.closest && t.closest('.chat-header-avatar-add-btn')) return;
                if (t.closest && t.closest('button')) return;
            }
            await toggleContactDetailsDropdown(ev || null, null);
        }

        async function openConversationContactDetailsFromList(ev) {
            if (!ev) return;
            ev.stopPropagation();
            ev.preventDefault();
            const icon = ev.currentTarget;
            const item = icon && icon.closest ? icon.closest('.conversation-item') : null;
            if (!item) return;
            const convId = item.getAttribute('data-conversation-id');
            if (!convId) return;
            let displayName = 'Sem nome';
            const enc = item.getAttribute('data-conv-display');
            if (enc) {
                try {
                    displayName = decodeURIComponent(enc);
                } catch (e) {
                    displayName = enc;
                }
            }
            const contatoFromItem = item.getAttribute('data-contato-id');
            if (contatoFromItem) {
                const cidNum = Number(contatoFromItem);
                if (Number.isFinite(cidNum)) currentConversationContatoId = cidNum;
            }
            if (String(convId) !== String(currentConversationId || '')) {
                await selectConversation(String(convId), displayName);
            }
            const fromCrm = !!(icon && (
                icon.classList.contains('conversation-crm-icon') ||
                icon.classList.contains('conversation-crm-tipo-icon') ||
                (icon.closest && icon.closest('.conversation-crm-tipo-icons'))
            ));
            await toggleContactDetailsDropdown(null, fromCrm ? 'crm' : 'etiquetas');
        }

        function getConversationTagsTooltipEl() {
            let el = document.getElementById('conversationTagsHoverTooltip');
            if (el) return el;
            el = document.createElement('div');
            el.id = 'conversationTagsHoverTooltip';
            el.className = 'conversation-tags-hover-tooltip';
            document.body.appendChild(el);
            return el;
        }

        function moveConversationTagsPreview(ev) {
            const el = document.getElementById('conversationTagsHoverTooltip');
            if (!el || !ev) return;
            const x = Math.min(window.innerWidth - el.offsetWidth - 10, ev.clientX + 12);
            const y = Math.min(window.innerHeight - el.offsetHeight - 10, ev.clientY + 12);
            el.style.left = Math.max(10, x) + 'px';
            el.style.top = Math.max(10, y) + 'px';
        }

        function showConversationTagsPreview(ev) {
            const btn = ev && ev.currentTarget;
            if (!btn) return;
            const raw = btn.getAttribute('data-tags-preview') || '';
            if (!raw) return;
            let arr = [];
            try {
                arr = JSON.parse(decodeURIComponent(raw));
            } catch (_) {
                arr = [];
            }
            if (!Array.isArray(arr) || !arr.length) return;
            const html = arr.slice(0, 8).map(t => {
                const nome = escapeHtml(String((t && t.nome) || 'Etiqueta'));
                const cor = /^#[0-9a-fA-F]{6}$/i.test(String((t && t.cor) || '').trim()) ? String(t.cor).trim() : '#6b7280';
                return '<span class="conversation-tags-hover-chip"><span class="conversation-tags-hover-chip-dot" style="background:' + escapeHtml(cor) + '"></span>' + nome + '</span>';
            }).join('');
            const tooltip = getConversationTagsTooltipEl();
            tooltip.innerHTML = html;
            tooltip.classList.add('show');
            moveConversationTagsPreview(ev);
        }

        function hideConversationTagsPreview() {
            const el = document.getElementById('conversationTagsHoverTooltip');
            if (!el) return;
            el.classList.remove('show');
            el.innerHTML = '';
        }

        function getConversationCrmTooltipEl() {
            let el = document.getElementById('conversationCrmHoverTooltip');
            if (el) return el;
            el = document.createElement('div');
            el.id = 'conversationCrmHoverTooltip';
            el.className = 'conversation-crm-hover-tooltip';
            document.body.appendChild(el);
            return el;
        }

        function moveConversationCrmPreview(ev) {
            const el = document.getElementById('conversationCrmHoverTooltip');
            if (!el || !ev) return;
            const x = Math.min(window.innerWidth - el.offsetWidth - 10, ev.clientX + 12);
            const y = Math.min(window.innerHeight - el.offsetHeight - 10, ev.clientY + 12);
            el.style.left = Math.max(10, x) + 'px';
            el.style.top = Math.max(10, y) + 'px';
        }

        function showConversationCrmPreview(ev) {
            const btn = ev && ev.currentTarget;
            if (!btn) return;
            const raw = btn.getAttribute('data-crm-preview') || '';
            if (!raw) return;
            let arr = [];
            try {
                arr = JSON.parse(decodeURIComponent(raw));
            } catch (_) {
                arr = [];
            }
            if (!Array.isArray(arr) || !arr.length) return;
            const html = arr.slice(0, 8).map(c => {
                const q = escapeHtml(String((c && c.quadroNome) || 'CRM'));
                const e = escapeHtml(String((c && c.etapaNome) || 'Etapa'));
                return '<span class="conversation-crm-hover-item">' + q + ' - ' + e + '</span>';
            }).join('');
            const tooltip = getConversationCrmTooltipEl();
            tooltip.innerHTML = html;
            tooltip.classList.add('show');
            moveConversationCrmPreview(ev);
        }

        function hideConversationCrmPreview() {
            const el = document.getElementById('conversationCrmHoverTooltip');
            if (!el) return;
            el.classList.remove('show');
            el.innerHTML = '';
        }

        /** Texto em minúsculas para busca por nome (nome exibido, nome no contato, telefone bruto/formatado). */
        function getConversationSearchNamesLower(conv, displayName) {
            const parts = new Set();
            if (displayName && String(displayName).trim()) parts.add(String(displayName).trim().toLowerCase());
            const cn = conv.contato && conv.contato.nome != null ? String(conv.contato.nome).trim() : '';
            if (cn) parts.add(cn.toLowerCase());
            if (conv.telefone) {
                parts.add(String(conv.telefone).toLowerCase());
                const cleaned = cleanPhoneNumber(conv.telefone);
                if (cleaned && String(cleaned).trim()) parts.add(String(cleaned).trim().toLowerCase());
            }
            return Array.from(parts).filter(Boolean).join(' ');
        }

        function getConversationTelefoneDigits(conv) {
            return (conv.telefone || '').replace(/\D/g, '');
        }

        /**
         * Aplica o texto do campo "Buscar conversas" à lista atual (nome ou telefone).
         * Deve ser chamada após trocar aba (status) ou re-renderizar a lista.
         */
        function applyConversationsSearchFilter() {
            const input = document.getElementById('searchInput');
            const raw = (input && input.value) ? input.value.trim() : '';
            const term = raw.toLowerCase();
            const termDigits = raw.replace(/\D/g, '');
            const items = document.querySelectorAll('#conversationsScroll .conversation-item');
            if (!items.length) return;
            items.forEach(item => {
                if (!term && !termDigits) {
                    item.style.removeProperty('display');
                    return;
                }
                const namesHaystack = (item.getAttribute('data-search-names') || '').toLowerCase();
                const phoneDigits = item.getAttribute('data-search-digits') || '';
                const nameHit = term.length > 0 && namesHaystack.includes(term);
                const phoneHit = termDigits.length > 0 && phoneDigits.includes(termDigits);
                item.style.display = nameHit || phoneHit ? 'flex' : 'none';
            });
        }
        window.applyConversationsSearchFilter = applyConversationsSearchFilter;

        /** Renderiza HTML de um item de conversa (design gemini) */
        function renderConversationItemHtml(conv, ultimaMensagemMap, contatoIdsWithEtiquetas, etiquetasPreviewMap, contatoIdsWithCrm, crmPreviewMap, options) {
            const showAgenteIaTag = options && options.showAgenteIaTag === true;
            const fotoPerfilMap = options && options.fotoPerfilMap instanceof Map ? options.fotoPerfilMap : null;
            const tagSet = contatoIdsWithEtiquetas instanceof Set ? contatoIdsWithEtiquetas : null;
            const previewMap = etiquetasPreviewMap instanceof Map ? etiquetasPreviewMap : null;
            const crmSet = contatoIdsWithCrm instanceof Set ? contatoIdsWithCrm : null;
            const crmMap = crmPreviewMap instanceof Map ? crmPreviewMap : null;
            const convId = parseInt(conv.id);
            const displayName = getConversationDisplayName(conv);
            const conexaoLabel = getConexaoDisplayName(conv);
            const ultimaMsg = ultimaMensagemMap[convId];
            const lastMessageTime = ultimaMsg?.data || conv.ultimaMensagem || conv.created_at;
            const previewText = getConversationPreviewText(ultimaMsg?.texto || '', ultimaMsg?.tipoMensagem);
            const unreadCount = conv.lida === false ? 1 : 0;
            const contatoIdStr = conv.contatoId != null ? String(conv.contatoId) : '';
            const fotoPerfil = String((fotoPerfilMap && contatoIdStr ? fotoPerfilMap.get(contatoIdStr) : '') || (conv.contato && conv.contato.fotoPerfil) || conv.fotoPerfil || '').trim();
            const avatarFallback = getInitials(displayName);
            const avatarContent = fotoPerfil
                ? `${avatarFallback}<img class="conversation-avatar-img" src="${escapeHtml(fotoPerfil)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`
                : avatarFallback;
            const avatarHtml = `<div class="conversation-avatar-wrap"><div class="conversation-avatar">${avatarContent}</div></div>`;
            const timeStr = formatTime(lastMessageTime);
            const unreadHtml = unreadCount > 0 ? `<span class="conversation-unread">${unreadCount}</span>` : '';
            const atendNomeRaw = getAtendenteNomeFromRow(conv);
            const atendTooltipNome = atendNomeRaw || 'Atendente atribuído';
            const atendenteIdAttr = conv.atendente != null && conv.atendente !== '' ? String(conv.atendente) : '';
            const setorIdAttr = conv.setorId != null && conv.setorId !== '' ? String(conv.setorId) : '';
            const agenteIdAttr = conv.idAgente != null && conv.idAgente !== '' ? String(conv.idAgente) : '';
            const atendenteIconHtml = atendenteIdAttr
                ? `<span class="conversation-atendente-icon" data-atendente-nome="${escapeDataAttr(atendTooltipNome)}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>`
                : '';
            const showTagIcon = !!(tagSet && contatoIdStr && tagSet.has(contatoIdStr));
            const previewTags = (previewMap && contatoIdStr && previewMap.get(contatoIdStr)) || [];
            const previewEnc = previewTags.length ? escapeDataAttr(encodeURIComponent(JSON.stringify(previewTags))) : '';
            const showCrmIcon = !!(crmSet && contatoIdStr && crmSet.has(contatoIdStr));
            const previewCrm = (crmMap && contatoIdStr && crmMap.get(contatoIdStr)) || [];
            const crmPreviewEnc = previewCrm.length ? escapeDataAttr(encodeURIComponent(JSON.stringify(previewCrm))) : '';
            const crmTipos = getCrmTiposFromPreviewList(previewCrm);
            const tagsIconHtml = showTagIcon
                ? `<button type="button" class="conversation-tags-icon" data-tags-preview="${previewEnc}" title="Etiquetas" aria-label="Ver etiquetas do contato" onmouseenter="window.showConversationTagsPreview(event)" onmousemove="window.moveConversationTagsPreview(event)" onmouseleave="window.hideConversationTagsPreview()" onclick="window.openConversationContactDetailsFromList(event)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg></button>`
                : '';
            let crmIconHtml = '';
            if (showCrmIcon) {
                if (crmTipos.size) {
                    crmIconHtml = conversationListCrmTipoIconsHtml(previewCrm, crmPreviewEnc);
                } else {
                    crmIconHtml = `<button type="button" class="conversation-crm-icon" data-crm-preview="${crmPreviewEnc}" title="CRM vinculado" aria-label="Ver CRM do contato" onmouseenter="window.showConversationCrmPreview(event)" onmousemove="window.moveConversationCrmPreview(event)" onmouseleave="window.hideConversationCrmPreview()" onclick="window.openConversationContactDetailsFromList(event)"><span class="material-symbols-rounded" aria-hidden="true">view_kanban</span></button>`;
                }
            }
            const timeSrc = escapeDataAttr(lastMessageTime || '');
            const agenteIaNome = showAgenteIaTag ? getAgenteIaNomeFromConv(conv) : '';
            const agenteIaTagHtml = agenteIaNome
                ? `<span class="conversation-agente-ia-tag" title="${escapeDataAttr(agenteIaNome)}">${escapeHtml(truncateConversationTagLabel(agenteIaNome))}</span>`
                : (showAgenteIaTag ? `<span class="conversation-agente-ia-tag" title="Agente IA">IA</span>` : '');
            const conexaoTagTitle = conexaoLabel && conexaoLabel !== '—' ? conexaoLabel : '';
            const nameRow = `<div class="conversation-name-row"><span class="conversation-name-block"><span class="conversation-name">${escapeHtml(displayName)}</span>${atendenteIconHtml}${tagsIconHtml}${crmIconHtml}</span>${agenteIaTagHtml}<span class="conversation-conexao-tag"${conexaoTagTitle ? ` title="${escapeDataAttr(conexaoTagTitle)}"` : ''}>${escapeHtml(truncateConversationTagLabel(conexaoLabel))}</span><span class="conversation-time" data-time-source="${timeSrc}">${timeStr}</span></div>`;
            const previewRow = `<div class="conversation-preview-row"><span class="conversation-preview-main">${getConversationPreviewFromMeCheckHtml(ultimaMsg && ultimaMsg.fromMe)}<span class="conversation-preview">${escapeHtml(previewText)}</span></span>${unreadHtml}</div>`;
            const infoHtml = `<div class="conversation-info">${nameRow}${previewRow}</div>`;
            const innerHtml = `${avatarHtml}${infoHtml}`;
            const searchNames = escapeDataAttr(getConversationSearchNamesLower(conv, displayName));
            const searchDigits = escapeDataAttr(getConversationTelefoneDigits(conv));
            const convDisplayEnc = encodeURIComponent(displayName);
            return `<div class="conversation-item" data-conversation-id="${conv.id}" data-contato-id="${escapeDataAttr(contatoIdStr)}" data-atendente-id="${escapeDataAttr(atendenteIdAttr)}" data-setor-id="${escapeDataAttr(setorIdAttr)}" data-agente-id="${escapeDataAttr(agenteIdAttr)}" data-conv-display="${escapeDataAttr(convDisplayEnc)}" data-search-names="${searchNames}" data-search-digits="${searchDigits}" onclick="selectConversation('${conv.id}', '${displayName.replace(/'/g, "\\'")}')"><div class="conversation-item-inner">${innerHtml}</div></div>`;
        }

        /** Carrega mais 20 conversas ao rolar para o final da lista */
        function loadMoreConversations() {
            loadConversations(currentConversationsStatusFilter, true);
        }

        /** Anexa listener de scroll para carregar mais conversas ao rolar para o final */
        function attachConversationsScrollListener() {
            const scrollEl = document.getElementById('conversationsScroll');
            if (!scrollEl || conversationsPaginationState.scrollListenerAttached) return;
            conversationsPaginationState.scrollListenerAttached = true;
            let throttle = null;
            scrollEl.addEventListener('scroll', function() {
                if (throttle) return;
                throttle = setTimeout(() => { throttle = null; }, 150);
                if (scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight < 80) loadMoreConversations();
            });
        }

        /** Carrega conexoes do usuário e preenche o multiselect de filtro (checkboxes). */
        async function loadUserConnections() {
            if (!currentUserId) return;
            try {
                const { data, error } = await supabase
                    .from('SAAS_Conexões')
                    .select('id, NomeConexao, Telefone')
                    .eq('contaId', currentUserId)
                    .order('NomeConexao', { ascending: true });
                if (error) {
                    console.warn('Erro ao carregar conexoes:', error);
                    return;
                }
                userConnectionsCache = data || [];
                const wrap = document.getElementById('conexaoFilterList');
                if (!wrap) return;
                const selectedSet = new Set((currentConversationsConexaoIds || []).map(Number));
                if (!userConnectionsCache.length) {
                    wrap.innerHTML = '<span class="chat-filter-hint">Nenhuma conexao</span>';
                    setChatFilterConexoesSearchUiVisible(false);
                    refreshChatFilterSectionSummaries();
                    return;
                }
                wrap.innerHTML = userConnectionsCache.map(c => {
                    const name = (c.NomeConexao || c.instanceName || 'Conexao ' + c.id) || ('Conexao ' + c.id);
                    const checked = selectedSet.has(Number(c.id)) ? ' checked' : '';
                    return `<label class="chat-filter-conexao-label"><input type="checkbox" class="chat-filter-conexao-cb" value="${c.id}"${checked}>${escapeHtml(name)}</label>`;
                }).join('');
                setChatFilterConexoesSearchUiVisible(userConnectionsCache.length > 8);
                applyChatFilterConexoesSearchFilter();
                refreshChatFilterSectionSummaries();
            } catch (e) {
                console.warn('Erro ao carregar conexoes:', e);
            }
        }

        /** Carrega setores da conta e preenche o filtro (checkboxes). */
        async function loadChatFilterSetoresUi() {
            if (!currentUserId) return;
            try {
                const { data, error } = await listaDaConta('setores|' + currentUserId, () => supabase
                    .from('SAAS_Setores')
                    .select('id, nome, cor')
                    .eq('contaId', currentUserId)
                    .order('nome', { ascending: true }));
                if (error) {
                    console.warn('Erro ao carregar setores (filtro):', error);
                    const wrapErr = document.getElementById('setorFilterList');
                    if (wrapErr) wrapErr.innerHTML = '<span class="chat-filter-hint">Erro ao carregar setores</span>';
                    return;
                }
                const setores = data || [];
                const wrap = document.getElementById('setorFilterList');
                if (!wrap) return;
                const selectedSet = new Set((currentConversationsSetorIds || []).map(Number));
                if (!setores.length) {
                    wrap.innerHTML = '<span class="chat-filter-hint">Nenhum setor</span>';
                    setChatFilterSetoresSearchUiVisible(false);
                    refreshChatFilterSectionSummaries();
                    return;
                }
                wrap.innerHTML = setores.map(s => {
                    const name = (s.nome && String(s.nome).trim()) || ('Setor ' + s.id);
                    const checked = selectedSet.has(Number(s.id)) ? ' checked' : '';
                    const cor = (s.cor && String(s.cor).trim()) || '#__HUB_COR__';
                    return `<label class="chat-filter-setor-label"><input type="checkbox" class="chat-filter-setor-cb" value="${s.id}"${checked}><span class="chat-filter-setor-swatch" style="background:${escapeHtml(cor)}"></span>${escapeHtml(name)}</label>`;
                }).join('');
                setChatFilterSetoresSearchUiVisible(setores.length > 8);
                applyChatFilterSetoresSearchFilter();
                refreshChatFilterSectionSummaries();
            } catch (e) {
                console.warn('Erro ao carregar setores (filtro):', e);
            }
        }

        /**
         * Renderiza a lista de conversas a partir do cache do status (troca instantânea ao clicar na aba).
         * Só usa cache quando nao há filtro de conexao nem filtros avançados (etiquetas/CRM).
         * @param {string} filter - 'aberto' | 'aguardando' | 'fechado'
         * @returns {boolean} true se exibiu do cache; false se nao havia cache ou filtros ativos invalidam o cache
         */
        async function renderConversationsFromCache(filter) {
            if (shouldSkipConversationCache()) return false;
            const cache = conversationsCacheByStatus[filter];
            if (cache == null) return false;
            const scrollEl = document.getElementById('conversationsScroll');
            const loadingEl = document.getElementById('conversationsLoading');
            if (!scrollEl) return false;
            if (loadingEl) loadingEl.style.display = 'none';
            conversationsPaginationState.offset = cache.offset;
            conversationsPaginationState.hasMore = cache.hasMore;
            if (cache.data.length === 0) {
                const msg = filter === 'aberto' ? 'Nenhuma conversa aberta' : filter === 'aguardando' ? 'Nenhuma conversa aguardando' : filter === 'agente-ia' ? 'Nenhuma conversa nesta fila de IA' : 'Nenhuma conversa fechada';
                scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #888;">' + msg + '</div>';
            } else {
                const sorted = sortConversationsByLastMessage(cache.data, cache.ultimaMensagemMap || {});
                if (currentUserId) {
                    await ensureContaUsuariosNomeCache(currentUserId);
                    enrichConversationsAtendenteNomes(sorted);
                }
                const buscarPrevias = () => currentUserId
                    ? Promise.all([
                        fetchContatoEtiquetasPreviewMapForList(currentUserId, sorted),
                        fetchContatoCrmPreviewMapForList(currentUserId, sorted),
                        fetchContatoFotoPerfilMapForList(currentUserId, sorted)
                    ])
                    : Promise.resolve([{ idsSet: new Set(), byContatoId: new Map() }, { idsSet: new Set(), byContatoId: new Map() }, new Map()]);
                // Prévias guardadas com o cache (mesma carga da lista); sem elas, busca como antes.
                const [tagPreview, crmPreview, fotoPerfilMap] = cache.previews
                    ? await cache.previews.catch(buscarPrevias)
                    : await buscarPrevias();
                if (filter !== currentConversationsStatusFilter) return true;
                const listOpts = { showAgenteIaTag: filter === 'agente-ia', fotoPerfilMap };
                const html = sorted.map(conv => renderConversationItemHtml(conv, cache.ultimaMensagemMap || {}, tagPreview.idsSet, tagPreview.byContatoId, crmPreview.idsSet, crmPreview.byContatoId, listOpts)).join('');
                scrollEl.innerHTML = html;
                refreshConversationTimeBadges();
                ensureConversationTimeAutoRefresh();
            }
            applyConversationsSearchFilter();
            return true;
        }

        /** Troca o filtro de status e recarrega a lista (chamado pelos 3 botões). Mostra cache na hora e busca em background para atualizar. */
        function setConversationsStatusFilter(status) {
            const s = normalizeStatusAtendimento(status);
            currentConversationsStatusFilter = s;
            document.querySelectorAll('.conversations-status-filters .status-filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-status') === s);
            });
            const scrollEl = document.getElementById('conversationsScroll');
            const loadingEl = document.getElementById('conversationsLoading');
            void (async () => {
                const hadCache = await renderConversationsFromCache(s);
                if (!hadCache && scrollEl && loadingEl) {
                    loadingEl.style.display = 'flex';
                }
                loadConversations(s, false);
            })();
        }

        /** Chave sessionStorage: abrir conversa após carregar o chat (mesmo fluxo que clicar na lista). */
        const CHAT_PENDING_SELECT_CONVERSA_KEY = 'saas_chat_pending_select_conversa_id';

        /**
         * Mesmo fluxo de quando o usuário clica em um item da lista: filtro de status, loadConversations, selectConversation.
         * @param {number} conversaIdNum
         * @param {string} [displayName] - Nome exibido ao abrir a conversa
         */
        async function openConversaSameAsListSelection(conversaIdNum, displayName) {
            if (!currentUserId || conversaIdNum == null || isNaN(conversaIdNum)) return;
            const { data: conv, error } = await supabase
                .from('SAAS_Conversas_Agentes')
                .select('id, statusAtendimento, contaId, pausado, idAgente, SAAS_AgentesIA!idAgente(id, nome, ativo), SAAS_Conexões!idConexao(idAgente, SAAS_AgentesIA!idAgente(pausarAtendimento, ativo))')
                .eq('id', conversaIdNum)
                .maybeSingle();
            if (error || !conv) {
                console.warn('openConversaSameAsListSelection: conversa nao encontrada', error);
                return;
            }
            if (String(conv.contaId) !== String(currentUserId)) {
                console.warn('openConversaSameAsListSelection: conversa nao pertence a esta conta');
                return;
            }
            const stNorm = normalizeStatusAtendimento(conv.statusAtendimento);
            const s = isConversaIaTabLista(conv) ? 'agente-ia' : stNorm;
            currentConversationsStatusFilter = s;
            document.querySelectorAll('.conversations-status-filters .status-filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-status') === s);
            });
            await loadConversations(s, false);
            await selectConversation(String(conversaIdNum), displayName || 'Contato');
        }

        /**
         * CRM / outras paginas: define sessionStorage e abre o chat sem query string; aqui aplica a selecao como na lista.
         */
        async function applyPendingConversaFromSessionStorage() {
            const raw = sessionStorage.getItem(CHAT_PENDING_SELECT_CONVERSA_KEY);
            if (raw == null || raw === '') return;
            const conversaIdNum = parseInt(raw, 10);
            try {
                if (!isNaN(conversaIdNum) && currentUserId) {
                    await openConversaSameAsListSelection(conversaIdNum);
                }
            } catch (e) {
                console.warn('Pending conversa (sessionStorage):', e);
            } finally {
                sessionStorage.removeItem(CHAT_PENDING_SELECT_CONVERSA_KEY);
            }
        }

        /**
         * Abre conversa a partir da URL (?conversa= ou ?conversaId=), ex.: vindo da pagina de contatos.
         */
        async function applyDeepLinkedConversation() {
            const params = new URLSearchParams(window.location.search || '');
            const raw = params.get('conversa') || params.get('conversaId');
            if (!raw) return;
            const conversaIdNum = parseInt(raw, 10);
            if (isNaN(conversaIdNum)) return;
            if (!currentUserId) return;

            try {
                await openConversaSameAsListSelection(conversaIdNum);
                const url = new URL(window.location.href);
                url.searchParams.delete('conversa');
                url.searchParams.delete('conversaId');
                const clean = url.pathname + (url.search || '') + (url.hash || '');
                window.history.replaceState({}, '', clean);
            } catch (e) {
                console.warn('Deep link conversa:', e);
            }
        }

        function getConversationSearchRawTerm() {
            const input = document.getElementById('searchInput');
            const raw = (input && input.value) ? String(input.value).trim() : '';
            return raw || null;
        }

        function setConversationStatusCounts(counts) {
            const safe = counts || {};
            const setCount = (status, n) => {
                const el = document.querySelector(`.status-count[data-status="${status}"]`);
                if (el) el.textContent = typeof n === 'number' ? String(n) : '—';
            };
            setCount('aberto', Number(safe.aberto || 0));
            setCount('aguardando', Number(safe.aguardando || 0));
            setCount('fechado', Number(safe.fechado || 0));
            setCount('agente-ia', Number(safe.agente_ia || safe.agenteIa || 0));
        }

        /** Erro do PostgREST/Postgres para "função não existe" (instalação sem a RPC). */
        function isRpcAusenteError(error) {
            return !!error && (error.code === 'PGRST202' || error.code === '42883');
        }
        let chatOverviewRpcAusente = false;
        let chatLatestMessagesRpcAusente = false;

        let chatListaRpcAusente = false;

        /** get_chat_lista (setup-hublabel/sql): null se a função não existir ou falhar (a tela usa o caminho antigo). */
        async function fetchChatListaRpc(params) {
            if (chatListaRpcAusente) return null;
            try {
                const { data, error } = await supabase.rpc('get_chat_lista', params);
                if (isRpcAusenteError(error)) {
                    chatListaRpcAusente = true;
                    return null;
                }
                if (error) throw error;
                if (!data || !Array.isArray(data.conversations)) return null;
                return data;
            } catch (e) {
                console.warn('get_chat_lista indisponível, usando consultas separadas:', e);
                return null;
            }
        }

        /** Mesmo formato de fetchContatoEtiquetasPreviewMapForList / CrmPreview / FotoPerfil, a partir das linhas da get_chat_lista. */
        function previewsFromChatListaRows(rows) {
            const tags = { idsSet: new Set(), byContatoId: new Map() };
            const crm = { idsSet: new Set(), byContatoId: new Map() };
            const fotos = new Map();
            (rows || []).forEach(row => {
                if (!row || row.contatoId == null) return;
                const cid = String(row.contatoId);
                const etiquetas = Array.isArray(row.etiquetasPreview) ? row.etiquetasPreview : [];
                if (etiquetas.length && !tags.byContatoId.has(cid)) {
                    tags.idsSet.add(cid);
                    tags.byContatoId.set(cid, etiquetas.map(e => ({ nome: String(e.nome || 'Sem nome'), cor: e.cor })));
                }
                const cards = Array.isArray(row.crmPreview) ? row.crmPreview : [];
                if (cards.length && !crm.byContatoId.has(cid)) {
                    crm.idsSet.add(cid);
                    crm.byContatoId.set(cid, cards.map(c => ({ quadroNome: c.quadroNome, etapaNome: c.etapaNome, etapaTipo: c.etapaTipo ?? null })));
                }
                const foto = String((row.contato && row.contato.fotoPerfil) || '').trim();
                if (foto) fotos.set(cid, foto);
            });
            return [tags, crm, fotos];
        }

        async function fetchChatOverviewRpc(params) {
            // Sem a função no banco não adianta perguntar de novo a cada carga (era 1 ida e volta perdida).
            if (chatOverviewRpcAusente) return null;
            const { data, error } = await supabase.rpc('get_chat_overview', params);
            if (isRpcAusenteError(error)) {
                chatOverviewRpcAusente = true;
                return null;
            }
            if (error) throw error;
            if (!data || typeof data !== 'object') return null;
            return data;
        }

        /**
         * Busca contagem por aba (Aberto, Aguardando, Fechado, IA).
         * Aberto inclui conversas com idAgente (agente pausado). IA = idAgente vinculado e status diferente de Aberto.
         * Aguardando exclui as com idAgente (ficam só na aba IA).
         */
        async function fetchConversationCountsByStatus() {
            if (!currentUserId) return;
            const contaId = currentUserId;
            let contatoIds = null;
            let searchOr = null;
            try {
                const f = await resolveConversationListFilters();
                if (f.contatoIds !== null && f.contatoIds.length === 0) {
                    document.querySelectorAll('.status-count[data-status]').forEach(el => { el.textContent = '0'; });
                    return;
                }
                contatoIds = f.contatoIds;
                searchOr = f.searchOr;
            } catch (e) {
                console.warn('Erro ao resolver contatos para contagem:', e);
                return;
            }
            const base = () => {
                let q = supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('*', { count: 'exact', head: true })
                    .eq('contaId', contaId);
                q = applyConexaoIdsToConversationQuery(q);
                q = applySetorIdsToConversationQuery(q);
                if (chatFilterSomenteNaoLidas) {
                    q = q.eq('lida', false);
                }
                if (contatoIds && contatoIds.length > 0) {
                    q = q.in('contatoId', contatoIds);
                }
                if (searchOr) {
                    q = q.or(searchOr);
                }
                return q;
            };
            const iaCountComIdAgente = () => {
                let q = supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('id', { count: 'exact', head: true })
                    .eq('contaId', contaId)
                    .not('idAgente', 'is', null)
                    .not('statusAtendimento', 'ilike', 'aberto');
                q = applyConexaoIdsToConversationQuery(q);
                q = applySetorIdsToConversationQuery(q);
                if (chatFilterSomenteNaoLidas) {
                    q = q.eq('lida', false);
                }
                if (contatoIds && contatoIds.length > 0) {
                    q = q.in('contatoId', contatoIds);
                }
                if (searchOr) {
                    q = q.or(searchOr);
                }
                return q;
            };
            try {
                const [
                    abertoRes,
                    aguardandoRes,
                    fechadoRes,
                    iaRes
                ] = await Promise.all([
                    base().ilike('statusAtendimento', 'aberto'),
                    base().ilike('statusAtendimento', 'aguardando').is('idAgente', null),
                    base().ilike('statusAtendimento', 'fechado'),
                    iaCountComIdAgente()
                ]);
                const setCount = (status, n) => {
                    const el = document.querySelector(`.status-count[data-status="${status}"]`);
                    if (el) el.textContent = typeof n === 'number' ? n : '—';
                };
                setCount('aberto', abertoRes.count ?? 0);
                setCount('aguardando', aguardandoRes.count ?? 0);
                setCount('fechado', fechadoRes.count ?? 0);
                setCount('agente-ia', iaRes.count ?? 0);
            } catch (e) {
                console.warn('Erro ao buscar contagem por status:', e);
            }
        }

        function scheduleFetchConversationCountsByStatus(delayMs) {
            if (conversationCountsTimer) clearTimeout(conversationCountsTimer);
            conversationCountsTimer = setTimeout(async () => {
                if (conversationCountsRequestInFlight) {
                    conversationCountsPending = true;
                    return;
                }
                const countKey = JSON.stringify({
                    user: currentUserId || null,
                    // Sem a aba selecionada: as contagens das 4 abas não dependem dela
                    // (trocar de aba recontava tudo à toa).
                    conexoes: Array.isArray(currentConversationsConexaoIds) ? currentConversationsConexaoIds.slice().sort((a, b) => a - b) : [],
                    setores: Array.isArray(currentConversationsSetorIds) ? currentConversationsSetorIds.slice().sort((a, b) => a - b) : [],
                    etiquetas: Array.isArray(chatFilterEtiquetaIds) ? chatFilterEtiquetaIds.slice().sort((a, b) => a - b) : [],
                    etiquetaMode: chatFilterEtiquetaMode || 'or',
                    quadro: chatFilterQuadroId ?? null,
                    etapas: Array.isArray(chatFilterEtapaIds) ? chatFilterEtapaIds.slice().sort((a, b) => a - b) : [],
                    naoLidas: chatFilterSomenteNaoLidas === true,
                    search: hasConversationsSearchFilter() ? ((document.getElementById('searchInput')?.value || '').trim().toLowerCase()) : ''
                });
                if (countKey === lastConversationCountsKey) return;
                conversationCountsRequestInFlight = true;
                try {
                    await fetchConversationCountsByStatus();
                    lastConversationCountsKey = countKey;
                } finally {
                    conversationCountsRequestInFlight = false;
                    if (conversationCountsPending) {
                        conversationCountsPending = false;
                        scheduleFetchConversationCountsByStatus(0);
                    }
                }
            }, Math.max(0, Number(delayMs) || 0));
        }

        /**
         * Carrega conversas do Supabase (filtro por status + paginação 20 por vez).
         * Atualiza o cache por status para troca instantânea entre abas. Com onlyCache só preenche cache, sem alterar a UI.
         * @param {string} [statusFilter] - 'aberto' | 'aguardando' | 'fechado' | 'agente-ia' (default: currentConversationsStatusFilter)
         * @param {boolean} [append] - true = carregar mais e anexar; false = substituir (default)
         * @param {Object} [options] - onlyCache: true = só buscar e guardar no cache (nao atualiza lista na tela)
         */
        async function loadConversations(statusFilter, append, options) {
            readChatFiltersFromDom();
            const filter = statusFilter != null ? normalizeStatusAtendimento(statusFilter) : currentConversationsStatusFilter;
            const doAppend = append === true;
            const onlyCache = options && options.onlyCache === true;
            // Recarga pelo Realtime pede a quantidade que já estava na tela (ver runConversationsReload).
            const pageSize = (options && Number(options.limite) > 0) ? Number(options.limite) : CONVERSATIONS_PAGE_SIZE;
            // Carga nova invalida as anteriores; "carregar mais" pertence à carga que estava na tela.
            const generation = (doAppend || onlyCache) ? conversationsLoadGeneration : ++conversationsLoadGeneration;
            const superseded = () => !onlyCache && generation !== conversationsLoadGeneration;

            // Obter contaId da tabela SAAS_Usuarios (nao o auth_user_id)
            let userIdFromTable;
            try {
                userIdFromTable = await getUserIdFromAuth();
            } catch (error) {
                if (error.message === 'STATUS_BLOQUEADO') {
                    return; // Ja foi redirecionado
                }
                throw error;
            }
            if (!userIdFromTable) {
                console.error('❌ UserId nao encontrado na tabela SAAS_Usuarios');
                redirectToLogin();
                return;
            }
            
            currentUserId = userIdFromTable;
            void ensureContaUsuariosNomeCache(userIdFromTable);

            let shouldRefreshCountsFallback = !doAppend && !onlyCache;

            const loadingEl = document.getElementById('conversationsLoading');
            const scrollEl = document.getElementById('conversationsScroll');

            if (!scrollEl && !onlyCache) {
                console.error('❌ Elemento conversationsScroll nao encontrado');
                return;
            }

            if (onlyCache && shouldSkipConversationCache()) {
                return;
            }

            if (onlyCache) {
                // Prefetch: só preencher cache, offset 0
            } else if (doAppend) {
                if (conversationsPaginationState.isLoadingMore || !conversationsPaginationState.hasMore) return;
                conversationsPaginationState.isLoadingMore = true;
            } else {
                if (loadingEl) loadingEl.style.display = 'flex';
                conversationsPaginationState.offset = 0;
                conversationsPaginationState.hasMore = true;
            }

            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session || !session.access_token) {
                    redirectToLogin();
                    return;
                }

                let filteredContatoIds = null;
                let searchOr = null;
                // Com a get_chat_lista a busca vai para o banco junto com a lista.
                const listaPrevista = !chatListaRpcAusente && !chatFilterUltimaMensagemCliente;
                try {
                    const listFilters = await resolveConversationListFilters({ semBusca: listaPrevista });
                    filteredContatoIds = listFilters.contatoIds;
                    searchOr = listFilters.searchOr;
                } catch (filtErr) {
                    console.error('❌ Erro ao aplicar filtros (etiquetas/CRM/busca):', filtErr);
                    if (!onlyCache && filter === currentConversationsStatusFilter) {
                        if (loadingEl) loadingEl.style.display = 'none';
                        if (scrollEl) scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro ao aplicar filtros. Tente novamente.</div>';
                    }
                    if (!onlyCache) conversationsPaginationState.isLoadingMore = false;
                    return;
                }
                if (filteredContatoIds !== null && filteredContatoIds.length === 0) {
                    if (!onlyCache) {
                        if (loadingEl) loadingEl.style.display = 'none';
                        conversationsPaginationState.isLoadingMore = false;
                        conversationsPaginationState.hasMore = false;
                        conversationsPaginationState.offset = 0;
                        if (filter === currentConversationsStatusFilter && scrollEl) {
                            const adv = hasConversationAdvancedFilters();
                            const srch = hasConversationsSearchFilter();
                            let emptyMsg = 'Nenhuma conversa com os filtros selecionados';
                            if (!adv && srch) emptyMsg = 'Nenhuma conversa encontrada na busca';
                            else if (adv && srch) emptyMsg = 'Nenhuma conversa com os filtros e a busca atuais';
                            scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #888;">' + emptyMsg + '</div>';
                        }
                        applyConversationsSearchFilter();
                    }
                    return;
                }

                // Só carregar conexoes quando o cache está vazio (ex.: primeira carga). Nao em onlyCache.
                // Roda junto com a consulta das conversas; é aguardado antes de montar a lista.
                const connectionsPromise = (!doAppend && !onlyCache && userConnectionsCache.length === 0)
                    ? loadUserConnections()
                    : null;

                let rawData;
                let usedOverviewRpc = false;
                // Prévias (etiquetas/CRM/foto) que já vieram junto com a lista (get_chat_lista).
                let previewsDaLista = null;
                let error = null;
                let paginationOffsetAfterLoad;
                let paginationHasMoreAfterLoad;
                const searchRaw = getConversationSearchRawTerm();
                // Lista completa numa chamada (página + contagens + última mensagem + prévias).
                // Sem a função no banco (ou com o filtro "última mensagem do cliente"), segue o caminho antigo.
                if (!chatFilterUltimaMensagemCliente) {
                    const listaData = await fetchChatListaRpc({
                        p_conta_id: currentUserId,
                        p_status: filter,
                        p_limit: pageSize,
                        p_offset: onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0),
                        p_conexao_ids: (currentConversationsConexaoIds && currentConversationsConexaoIds.length > 0) ? currentConversationsConexaoIds : null,
                        p_setor_ids: (currentConversationsSetorIds && currentConversationsSetorIds.length > 0) ? currentConversationsSetorIds : null,
                        p_contato_ids: (filteredContatoIds && filteredContatoIds.length > 0) ? filteredContatoIds : null,
                        p_search: searchRaw,
                        p_somente_nao_lidas: chatFilterSomenteNaoLidas === true
                    });
                    if (!listaData && listaPrevista && hasConversationsSearchFilter()) {
                        // A função não respondeu: monta a busca para o caminho antigo.
                        try {
                            searchOr = await buildConversationsSearchOrFilter(currentUserId);
                        } catch (e) {
                            console.warn('buildConversationsSearchOrFilter:', e);
                        }
                    }
                    if (listaData) {
                        rawData = listaData.conversations;
                        usedOverviewRpc = true;
                        previewsDaLista = previewsFromChatListaRows(rawData);
                        paginationOffsetAfterLoad = Number(listaData.next_offset || 0);
                        paginationHasMoreAfterLoad = listaData.has_more === true;
                        if (!doAppend && !onlyCache && listaData.counts) {
                            setConversationStatusCounts(listaData.counts);
                            shouldRefreshCountsFallback = false;
                        }
                    }
                }
                try {
                    const hasSetorFilter = currentConversationsSetorIds && currentConversationsSetorIds.length > 0;
                    if (rawData == null && !hasConversationQuickFilters() && !hasSetorFilter && filter !== 'aberto' && filter !== 'agente-ia') {
                        const rpcData = await fetchChatOverviewRpc({
                            p_conta_id: currentUserId,
                            p_status: filter,
                            p_limit: pageSize,
                            p_offset: onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0),
                            p_conexao_ids: (currentConversationsConexaoIds && currentConversationsConexaoIds.length > 0) ? currentConversationsConexaoIds : null,
                            p_contato_ids: (filteredContatoIds && filteredContatoIds.length > 0) ? filteredContatoIds : null,
                            p_search: searchRaw
                        });
                        if (rpcData && Array.isArray(rpcData.conversations)) {
                            rawData = rpcData.conversations;
                            usedOverviewRpc = true;
                            error = null;
                            paginationOffsetAfterLoad = Number(rpcData.next_offset || 0);
                            paginationHasMoreAfterLoad = rpcData.has_more === true;
                            if (!doAppend && !onlyCache && rpcData.counts) {
                                setConversationStatusCounts(rpcData.counts);
                                shouldRefreshCountsFallback = false;
                            }
                        }
                    }
                } catch (rpcErr) {
                    console.warn('RPC get_chat_overview (lista) indisponível, usando fallback:', rpcErr);
                }

                // Fallback: se a RPC nao trouxe contagens, atualiza em paralelo sem bloquear lista.
                if (shouldRefreshCountsFallback) {
                    scheduleFetchConversationCountsByStatus(0);
                }

                const CONV_LIST_SELECT = '*, atendente_usuario:SAAS_Usuarios!atendente(nome), setor:SAAS_Setores!setorId(nome, cor), contato:SAAS_Contatos!contatoId(nome, fotoPerfil), SAAS_AgentesIA!idAgente(id, nome, pausarAtendimento, ativo), SAAS_Conexões!idConexao(idAgente, NomeConexao, Telefone, apiOficial, SAAS_AgentesIA!idAgente(nome, pausarAtendimento, ativo))';

                function applyConversationListQueryFilters(q) {
                    q = applyConexaoIdsToConversationQuery(q);
                    q = applySetorIdsToConversationQuery(q);
                    q = q.eq('contaId', currentUserId);
                    if (chatFilterSomenteNaoLidas) {
                        q = q.eq('lida', false);
                    }
                    if (filteredContatoIds && filteredContatoIds.length > 0) {
                        q = q.in('contatoId', filteredContatoIds);
                    }
                    if (searchOr) {
                        q = q.or(searchOr);
                    }
                    return q;
                }

                const RAW_CHUNK = 50;

                // O filtro "última mensagem do cliente" tem caminho próprio (abaixo), que já trata todas as abas.
                if (rawData == null && filter === 'aguardando' && !chatFilterUltimaMensagemCliente) {
                    let queryAg = supabase.from('SAAS_Conversas_Agentes').select(CONV_LIST_SELECT);
                    queryAg = queryAg.ilike('statusAtendimento', 'aguardando').is('idAgente', null);
                    queryAg = applyConversationListQueryFilters(queryAg);
                    queryAg = queryAg
                        .order('ultimaMensagem', { ascending: false, nullsFirst: false })
                        .order('id', { ascending: false });
                    const fromAg = onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0);
                    const toAg = fromAg + pageSize - 1;
                    const resAg = await queryAg.range(fromAg, toAg);
                    error = resAg.error;
                    rawData = resAg.data || [];
                    paginationOffsetAfterLoad = fromAg + rawData.length;
                    paginationHasMoreAfterLoad = (resAg.data || []).length === pageSize;
                } else if (rawData == null && filter === 'agente-ia' && !chatFilterUltimaMensagemCliente) {
                    let queryIa = supabase.from('SAAS_Conversas_Agentes').select(CONV_LIST_SELECT);
                    queryIa = queryIa.not('idAgente', 'is', null).not('statusAtendimento', 'ilike', 'aberto');
                    queryIa = applyConversationListQueryFilters(queryIa);
                    queryIa = queryIa
                        .order('ultimaMensagem', { ascending: false, nullsFirst: false })
                        .order('id', { ascending: false });
                    const fromIa = onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0);
                    const toIa = fromIa + pageSize - 1;
                    const resIa = await queryIa.range(fromIa, toIa);
                    error = resIa.error;
                    rawData = resIa.data || [];
                    paginationOffsetAfterLoad = fromIa + rawData.length;
                    paginationHasMoreAfterLoad = (resIa.data || []).length === pageSize;
                } else if (rawData == null && chatFilterUltimaMensagemCliente) {
                    let rawCursorGen = onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0);
                    const collectedGen = [];
                    let lastChunkLenGen = 0;
                    while (collectedGen.length < pageSize) {
                        let queryGen = supabase.from('SAAS_Conversas_Agentes').select(CONV_LIST_SELECT);
                        if (filter === 'aberto') {
                            queryGen = queryGen.ilike('statusAtendimento', 'aberto');
                        } else if (filter === 'aguardando') {
                            queryGen = queryGen.ilike('statusAtendimento', 'aguardando').is('idAgente', null);
                        } else if (filter === 'agente-ia') {
                            queryGen = queryGen.not('idAgente', 'is', null).not('statusAtendimento', 'ilike', 'aberto');
                        } else {
                            queryGen = queryGen.ilike('statusAtendimento', filter);
                        }
                        queryGen = applyConversationListQueryFilters(queryGen);
                        queryGen = queryGen
                            .order('ultimaMensagem', { ascending: false, nullsFirst: false })
                            .order('id', { ascending: false })
                            .range(rawCursorGen, rawCursorGen + RAW_CHUNK - 1);
                        const resGen = await queryGen;
                        error = resGen.error;
                        if (error) break;
                        const chunkGen = resGen.data || [];
                        lastChunkLenGen = chunkGen.length;
                        if (chunkGen.length === 0) break;
                        await pushRowsWithUltimaMensagemClienteFilter(collectedGen, chunkGen, pageSize);
                        rawCursorGen += chunkGen.length;
                        if (chunkGen.length < RAW_CHUNK) break;
                    }
                    rawData = collectedGen;
                    paginationOffsetAfterLoad = rawCursorGen;
                    paginationHasMoreAfterLoad = lastChunkLenGen === RAW_CHUNK;
                } else if (rawData == null) {
                    let query = supabase.from('SAAS_Conversas_Agentes').select(CONV_LIST_SELECT);
                    if (filter === 'aberto') {
                        query = query.ilike('statusAtendimento', 'aberto');
                    } else if (filter === 'aguardando') {
                        query = query.ilike('statusAtendimento', 'aguardando').is('idAgente', null);
                    } else if (filter === 'agente-ia') {
                        query = query.not('idAgente', 'is', null).not('statusAtendimento', 'ilike', 'aberto');
                    } else {
                        query = query.ilike('statusAtendimento', filter);
                    }
                    query = applyConversationListQueryFilters(query);
                    query = query
                        .order('ultimaMensagem', { ascending: false, nullsFirst: false })
                        .order('id', { ascending: false });
                    const from = onlyCache ? 0 : (doAppend ? conversationsPaginationState.offset : 0);
                    const to = from + pageSize - 1;
                    const res = await query.range(from, to);
                    error = res.error;
                    rawData = res.data || [];
                    paginationOffsetAfterLoad = (onlyCache ? 0 : conversationsPaginationState.offset) + rawData.length;
                    paginationHasMoreAfterLoad = rawData.length === pageSize;
                }

                if (connectionsPromise) await connectionsPromise;

                if (superseded()) {
                    if (doAppend) conversationsPaginationState.isLoadingMore = false;
                    return;
                }

                if (error) {
                    console.error('❌ Erro ao carregar conversas:', error);
                    if (!onlyCache) {
                        conversationsPaginationState.isLoadingMore = false;
                        if (loadingEl) loadingEl.style.display = 'none';
                        if (scrollEl && !doAppend && filter === currentConversationsStatusFilter) {
                            scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro ao carregar conversas</div>';
                        }
                    }
                    return;
                }
                if (!onlyCache) conversationsPaginationState.isLoadingMore = false;

                const data = rawData || [];
                cacheConversationListDetails(data);
                if (!onlyCache) {
                    conversationsPaginationState.hasMore = paginationHasMoreAfterLoad;
                    conversationsPaginationState.offset = paginationOffsetAfterLoad;
                }

                if (data.length === 0 && !doAppend) {
                    if (!shouldSkipConversationCache()) {
                        conversationsCacheByStatus[filter] = { data: [], ultimaMensagemMap: {}, offset: 0, hasMore: false };
                    }
                    if (onlyCache) return;
                    // Só atualizar a lista se ainda estamos nesse status (evita busca antiga sobrescrever após troca de aba)
                    if (filter !== currentConversationsStatusFilter) return;
                    if (loadingEl) loadingEl.style.display = 'none';
                    let msg = filter === 'aberto' ? 'Nenhuma conversa aberta' : filter === 'aguardando' ? 'Nenhuma conversa aguardando' : filter === 'agente-ia' ? 'Nenhuma conversa nesta fila de IA' : 'Nenhuma conversa fechada';
                    if (chatFilterSomenteNaoLidas) msg = 'Nenhuma conversa não lida';
                    else if (chatFilterUltimaMensagemCliente) msg = 'Nenhuma conversa com última mensagem do cliente';
                    const adv = hasConversationAdvancedFilters();
                    const srch = hasConversationsSearchFilter();
                    if (adv && srch) msg = 'Nenhuma conversa com os filtros e a busca atuais';
                    else if (adv) msg = 'Nenhuma conversa com os filtros selecionados';
                    else if (srch) msg = 'Nenhuma conversa encontrada na busca';
                    scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #888;">' + msg + '</div>';
                    applyConversationsSearchFilter();
                    return;
                }

                // Prévias (etiquetas/CRM/foto) só dependem dos contatos: começam junto com a última mensagem.
                const previewsPromise = previewsDaLista
                    ? Promise.resolve(previewsDaLista)
                    : (!onlyCache && currentUserId)
                    ? Promise.all([
                        fetchContatoEtiquetasPreviewMapForList(currentUserId, data),
                        fetchContatoCrmPreviewMapForList(currentUserId, data),
                        fetchContatoFotoPerfilMapForList(currentUserId, data)
                    ])
                    : null;
                // Evita "unhandled rejection" se a carga sair antes de usar as prévias.
                if (previewsPromise) previewsPromise.catch(() => {});

                const conversaIds = data.map(c => parseInt(c.id)).filter(id => !isNaN(id));
                let ultimaMensagemMap = {};
                if (conversaIds.length > 0) {
                    if (usedOverviewRpc && data.every(conv => Object.prototype.hasOwnProperty.call(conv, 'ultimaMensagemFromMe'))) {
                        data.forEach(conv => {
                            if (!conv.ultimaMensagemData) return;
                            ultimaMensagemMap[conv.id] = {
                                texto: conv.ultimaMensagemTexto || '',
                                tipoMensagem: conv.ultimaMensagemTipo || null,
                                data: conv.ultimaMensagemData,
                                fromMe: conv.ultimaMensagemFromMe
                            };
                        });
                    } else {
                        try {
                            const msgs = await fetchLatestConversationMessages(conversaIds);
                            msgs.forEach(msg => {
                                const cid = parseInt(msg.conversaId);
                                if (!ultimaMensagemMap[cid]) {
                                    ultimaMensagemMap[cid] = {
                                        texto: msg.mensagem || '',
                                        tipoMensagem: msg.tipoMensagem ?? msg.tipo_mensagem ?? null,
                                        data: getMensagemCreatedAt(msg),
                                        fromMe: msg.fromMe
                                    };
                                }
                            });
                        } catch (latestError) {
                            console.warn('Erro ao buscar prévia das conversas:', latestError);
                        }
                    }
                }

                // Ordenar pela data real da última mensagem (evita ordem bagunçada quando ultimaMensagem da conversa está desatualizada)
                const sortedData = sortConversationsByLastMessage(data, ultimaMensagemMap);
                if (currentUserId) {
                    await ensureContaUsuariosNomeCache(currentUserId);
                    enrichConversationsAtendenteNomes(sortedData);
                }

                if (superseded()) {
                    if (doAppend) conversationsPaginationState.isLoadingMore = false;
                    return;
                }

                // Atualizar cache por status (só sem filtros que invalidam o cache compartilhado)
                if (!shouldSkipConversationCache()) {
                    const cacheHasMore = paginationHasMoreAfterLoad;
                    const cacheOffset = paginationOffsetAfterLoad;
                    if (doAppend && conversationsCacheByStatus[filter]) {
                        const prev = conversationsCacheByStatus[filter];
                        const mergedData = (prev.data || []).concat(data);
                        const mergedMap = Object.assign({}, prev.ultimaMensagemMap || {}, ultimaMensagemMap);
                        const sortedMerged = sortConversationsByLastMessage(mergedData, mergedMap);
                        conversationsCacheByStatus[filter] = { data: sortedMerged, ultimaMensagemMap: mergedMap, offset: cacheOffset, hasMore: cacheHasMore, previews: null };
                    } else {
                        // Guarda as prévias junto: mostrar a aba pelo cache não precisa buscá-las de novo.
                        conversationsCacheByStatus[filter] = { data: sortedData.slice(), ultimaMensagemMap: Object.assign({}, ultimaMensagemMap), offset: cacheOffset, hasMore: cacheHasMore, previews: previewsPromise };
                    }
                }

                if (onlyCache) {
                    return;
                }

                // Só atualizar a lista se ainda estamos nesse status (evita busca antiga sobrescrever após troca de aba)
                if (filter !== currentConversationsStatusFilter) {
                    if (loadingEl) loadingEl.style.display = 'none';
                    return;
                }

                const [tagPreview, crmPreview, fotoPerfilMap] = previewsPromise
                    ? await previewsPromise
                    : [{ idsSet: new Set(), byContatoId: new Map() }, { idsSet: new Set(), byContatoId: new Map() }, new Map()];
                if (superseded() || filter !== currentConversationsStatusFilter) {
                    if (doAppend) conversationsPaginationState.isLoadingMore = false;
                    return;
                }
                if (loadingEl) loadingEl.style.display = 'none';
                const listRenderOpts = { showAgenteIaTag: filter === 'agente-ia', fotoPerfilMap };
                const html = sortedData.map(conv => renderConversationItemHtml(conv, ultimaMensagemMap, tagPreview.idsSet, tagPreview.byContatoId, crmPreview.idsSet, crmPreview.byContatoId, listRenderOpts)).join('');
                if (doAppend) {
                    scrollEl.insertAdjacentHTML('beforeend', html);
                    console.log('✅ Mais ' + data.length + ' conversas (status: ' + filter + ')');
                } else {
                    scrollEl.innerHTML = html;
                    console.log('✅ ' + data.length + ' conversas (status: ' + filter + ')');
                }
                refreshConversationTimeBadges();
                ensureConversationTimeAutoRefresh();
                applyConversationsSearchFilter();

                // Restaurar destaque da conversa atualmente aberta após rebuild da lista
                if (!doAppend && currentConversationId) {
                    var activeItem = scrollEl.querySelector('[data-conversation-id="' + currentConversationId + '"]');
                    if (activeItem) activeItem.classList.add('active');
                }

                // Realtime da sidebar (reinscreve se contaId mudou)
                if (!doAppend) ensureConversationsRealtimeSubscription(false);
                attachConversationsScrollListener();
            } catch (error) {
                console.error('❌ Erro ao carregar conversas:', error);
                if (!onlyCache) {
                    conversationsPaginationState.isLoadingMore = false;
                    if (loadingEl) loadingEl.style.display = 'none';
                    if (scrollEl && !doAppend && filter === currentConversationsStatusFilter) {
                        scrollEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro: ' + error.message + '</div>';
                    }
                }
            }
        }

        // setupAuthListeners ja foi definido e chamado acima (após initSupabase)

        /**
         * Recarrega a lista lateral de conversas (Realtime).
         * - junta eventos próximos (200 ms), mas nunca espera mais de 1 s com eventos chegando sem parar;
         * - uma recarga por vez: evento que chega durante uma recarga agenda mais uma ao terminar;
         * - mantém a quantidade de conversas já carregadas (a lista não "volta" para as 20 primeiras);
         * - atualiza os contadores das abas (no máximo a cada 3 s).
         */
        const CONVERSATIONS_RELOAD_DEBOUNCE_MS = 200;
        const CONVERSATIONS_RELOAD_MAX_WAIT_MS = 1000;
        const CONVERSATIONS_RELOAD_MAX_ITEMS = 200;
        const CONVERSATIONS_COUNTS_REALTIME_MIN_MS = 3000;

        function scheduleConversationsReload() {
            const agora = performance.now();
            if (!conversationsReloadFirstAt) conversationsReloadFirstAt = agora;
            const esperou = agora - conversationsReloadFirstAt;
            const atraso = Math.max(0, Math.min(CONVERSATIONS_RELOAD_DEBOUNCE_MS, CONVERSATIONS_RELOAD_MAX_WAIT_MS - esperou));
            if (conversationsReloadTimer) clearTimeout(conversationsReloadTimer);
            conversationsReloadTimer = setTimeout(runConversationsReload, atraso);
        }

        async function runConversationsReload() {
            conversationsReloadTimer = null;
            if (conversationsReloadInFlight) {
                conversationsReloadPending = true;
                return;
            }
            conversationsReloadFirstAt = 0;
            conversationsReloadInFlight = true;
            try {
                if (!conversationsCountsForcedAt || performance.now() - conversationsCountsForcedAt >= CONVERSATIONS_COUNTS_REALTIME_MIN_MS) {
                    conversationsCountsForcedAt = performance.now();
                    lastConversationCountsKey = null;
                }
                const scrollEl = document.getElementById('conversationsScroll');
                const carregadas = scrollEl ? scrollEl.querySelectorAll('.conversation-item').length : 0;
                const limite = Math.min(CONVERSATIONS_RELOAD_MAX_ITEMS, Math.max(CONVERSATIONS_PAGE_SIZE, carregadas));
                await loadConversations(currentConversationsStatusFilter, false, { limite });
            } catch (e) {
                console.warn('Recarga da lista de conversas:', e);
            } finally {
                conversationsReloadInFlight = false;
                if (conversationsReloadPending) {
                    conversationsReloadPending = false;
                    scheduleConversationsReload();
                }
            }
        }

        /** Mensagem pertence à conta logada (sidebar). */
        function messagePayloadMatchesCurrentConta(row) {
            if (!row) return false;
            const contaId = String(row.contaId ?? row.contaid ?? '');
            if (!contaId || !currentUserId) return true;
            return contaId === String(currentUserId);
        }

        /**
         * Etiqueta adicionada/removida num contato: atualiza o painel da conversa aberta e o
         * ícone de etiquetas da lista lateral. No DELETE só vem a chave (contatoId, etiquetaId).
         */
        function handleContatoEtiquetaRealtime(row) {
            const contatoId = row.contatoId ?? row.contatoid ?? null;
            if (!contatoId) return;
            const contaIdRow = row.contaId ?? row.contaid ?? null;
            if (contaIdRow && currentUserId && String(contaIdRow) !== String(currentUserId)) return;
            if (currentConversationContatoId && String(contatoId) === String(currentConversationContatoId)) {
                scheduleRefreshContactDetailsEtiquetasRealtime();
            }
            const naLista = document.querySelector('.conversation-item[data-contato-id="' + CSS.escape(String(contatoId)) + '"]');
            if (naLista) scheduleConversationsReload();
        }

        // Aba volta a ficar visível depois de um tempo escondida: o navegador pode ter
        // derrubado o socket e eventos se perderam no caminho.
        let conversationsHiddenAt = 0;
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                conversationsHiddenAt = Date.now();
                return;
            }
            if (conversationsHiddenAt && Date.now() - conversationsHiddenAt > 60000 && conversationsSubscription) {
                scheduleConversationsReload();
                if (currentConversationId) fetchNewMessagesForCurrentConversation();
            }
            conversationsHiddenAt = 0;
        });

        /** Garante canal Realtime da sidebar; reinscreve se contaId mudou. */
        function ensureConversationsRealtimeSubscription(forceResubscribe) {
            if (!currentUserId) return;
            const contaKey = String(currentUserId);
            const need = forceResubscribe === true
                || !conversationsSubscription
                || conversationsRealtimeContaId !== contaKey;
            if (!need) return;
            subscribeToConversations();
            conversationsRealtimeContaId = contaKey;
        }

        // Inscrever em atualizações de conversas (Realtime)
        function subscribeToConversations() {
            // Desinscrever subscription anterior se existir
            if (conversationsSubscription) {
                console.log('🔄 Desinscrevendo de conversas anteriores...');
                conversationsSubscription.unsubscribe();
                conversationsSubscription = null;
            }

            console.log('🔔 Ativando Realtime para conversas (RLS filtra automaticamente por auth.uid())');

            // postgres_changes só entrega o UPDATE a quem ainda vê a conversa depois dele: quem
            // perde a conversa (transferida para outro atendente/setor) não recebe nada. O trigger
            // trg_realtime_conversa_alterada avisa a conta inteira neste tópico privado.
            // O tópico é fixo (é o que o trigger usa): só recria quando a conta muda.
            const topicoConta = currentUserId ? 'chat-conta:' + String(currentUserId) : null;
            if (conversationsContaBroadcastSubscription && conversationsContaBroadcastTopico !== topicoConta) {
                conversationsContaBroadcastSubscription.unsubscribe();
                conversationsContaBroadcastSubscription = null;
                conversationsContaBroadcastTopico = null;
            }
            if (topicoConta && !conversationsContaBroadcastSubscription) {
                conversationsContaBroadcastTopico = topicoConta;
                conversationsContaBroadcastSubscription = supabase
                    .channel(topicoConta, { config: { private: true } })
                    .on('broadcast', { event: 'conversa_alterada' }, () => {
                        scheduleConversationsReload();
                    })
                    .subscribe((status) => {
                        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
                            console.warn('Realtime (aviso de conversa da conta):', status);
                        }
                    });
            }
            let conversationsChannelJaInscrito = false;

            // RLS filtra automaticamente no Realtime
            conversationsSubscription = supabase
                .channel(topicoRealtimeUnico('conversations-changes'))
                // Caminho preferido (Supabase): Broadcast com payload controlado por trigger no banco.
                // Mantemos postgres_changes abaixo como fallback/retrocompatibilidade.
                .on('broadcast', { event: '*' }, (broadcastEvent) => {
                    const payload = broadcastEvent?.payload || {};
                    const table = payload.table || payload.source_table || payload.entity || null;
                    const eventType = String(payload.eventType || payload.type || broadcastEvent?.event || '').toUpperCase();
                    const newRow = payload.new || payload.record || payload.new_record || null;
                    const oldRow = payload.old || payload.old_record || null;

                    // Broadcast da tabela de conversas
                    if (table === 'SAAS_Conversas_Agentes') {
                        const contaIdPayload = String(newRow?.contaId ?? oldRow?.contaId ?? '');
                        if (contaIdPayload && String(currentUserId) && contaIdPayload !== String(currentUserId)) return;

                        if (eventType === 'INSERT' && newRow) {
                            const newConvId = String(newRow.id ?? '');
                            if (newConvId && newConvId !== String(currentConversationId)) {
                                playNotificationSound();
                            }
                            scheduleConversationsReload();
                            return;
                        }

                        if (newRow && eventType === 'UPDATE') {
                            const updatedConvId = String(newRow.id);
                            if (updatedConvId !== String(currentConversationId)) {
                                const ultimaMensagemMudou = oldRow && (oldRow.ultimaMensagem !== newRow.ultimaMensagem);
                                const ficouNaoLida = newRow.lida === false;
                                if (ultimaMensagemMudou || ficouNaoLida) {
                                    playNotificationSound();
                                }
                            }
                        }

                        if (eventType === 'UPDATE' && newRow && oldRow && String(newRow.id) === String(currentConversationId)) {
                            const lidaMudou = oldRow.lida !== newRow.lida;
                            const ultimaMensagemMudou = oldRow.ultimaMensagem !== newRow.ultimaMensagem;
                            const detailsMudou = conversationDetailsFieldsChanged(oldRow, newRow);
                            if (detailsMudou) scheduleSyncOpenConversationDetailsFromRealtime(newRow, oldRow);
                            if (ultimaMensagemMudou) fetchNewMessagesForCurrentConversation();
                            if (lidaMudou) {
                                const item = document.querySelector(`[data-conversation-id="${newRow.id}"]`);
                                if (item) {
                                    const unreadBadge = item.querySelector('.conversation-unread');
                                    if (unreadBadge) unreadBadge.remove();
                                }
                            }
                            if (!ultimaMensagemMudou && !detailsMudou) return;
                        }

                        scheduleConversationsReload();
                        return;
                    }

                    // Broadcast da tabela de mensagens (fallback para manter sidebar atualizada)
                    if (table === 'SAAS_Mensagens' && eventType === 'INSERT') {
                        const contaIdPayload = String(newRow?.contaId ?? '');
                        if (contaIdPayload && String(currentUserId) && contaIdPayload !== String(currentUserId)) return;
                        const convId = String(newRow?.conversaId ?? newRow?.conversaid ?? '');
                        if (convId && convId !== String(currentConversationId)) {
                            scheduleConversationsReload();
                        }
                        return;
                    }

                    // Broadcast de etiquetas do contato da conversa aberta
                    if (table === 'SAAS_Contatos_Etiquetas') {
                        handleContatoEtiquetaRealtime(newRow || oldRow || {});
                    }
                })
                .on('postgres_changes', {
                    event: '*',  // INSERT, UPDATE, DELETE
                    schema: 'public',
                    table: 'SAAS_Conversas_Agentes'
                }, (payload) => {
                    const newRow = payload.new;
                    const oldRow = payload.old;

                    if (payload.eventType === 'INSERT' && newRow) {
                        const contaIdRow = String(newRow.contaId ?? newRow.contaid ?? '');
                        if (contaIdRow && currentUserId && contaIdRow !== String(currentUserId)) return;
                        const newConvId = String(newRow.id ?? '');
                        if (newConvId && newConvId !== String(currentConversationId)) {
                            playNotificationSound();
                        }
                        scheduleConversationsReload();
                        return;
                    }
                    
                    // Tocar som pelo Realtime da lista (sempre ativo): quando o preview da última mensagem
                    // for atualizado em outra conversa (nao a aberta) = nova mensagem chegou
                    if (newRow && payload.eventType === 'UPDATE') {
                        const updatedConvId = String(newRow.id);
                        if (updatedConvId !== currentConversationId) {
                            const ultimaMensagemMudou = oldRow && (oldRow.ultimaMensagem !== newRow.ultimaMensagem);
                            const ficouNaoLida = newRow.lida === false;
                            if (ultimaMensagemMudou || ficouNaoLida) {
                                playNotificationSound();
                            }
                        }
                    }
                    
                    // UPDATE na conversa atualmente aberta
                    if (payload.eventType === 'UPDATE' && newRow && oldRow && String(newRow.id) === String(currentConversationId)) {
                        const lidaMudou = oldRow.lida !== newRow.lida;
                        const ultimaMensagemMudou = oldRow.ultimaMensagem !== newRow.ultimaMensagem;
                        const detailsMudou = conversationDetailsFieldsChanged(oldRow, newRow);

                        if (detailsMudou) {
                            scheduleSyncOpenConversationDetailsFromRealtime(newRow, oldRow);
                        }

                        // Se ultimaMensagem mudou, uma nova mensagem chegou — buscar e exibir
                        // (fallback: o Realtime de mensagens pode nao entregar INSERTs quando
                        //  a RLS usa subqueries complexas com SECURITY DEFINER)
                        if (ultimaMensagemMudou) {
                            fetchNewMessagesForCurrentConversation();
                        }

                        // Atualizar badge de nao lida se necessário
                        if (lidaMudou) {
                            const item = document.querySelector(`[data-conversation-id="${newRow.id}"]`);
                            if (item) {
                                const unreadBadge = item.querySelector('.conversation-unread');
                                if (unreadBadge) unreadBadge.remove();
                            }
                        }

                        // Só lida (ou campos irrelevantes): nao recarregar a lista
                        if (!ultimaMensagemMudou && !detailsMudou) {
                            return;
                        }
                    }

                    // Recarregar lista de conversas (INSERT, DELETE ou UPDATE em outra conversa/campo)
                    scheduleConversationsReload();
                })
                // Etiquetas do contato da conversa aberta → atualiza chips/painel sem reload
                .on('postgres_changes', {
                    event: '*',
                    schema: 'public',
                    table: 'SAAS_Contatos_Etiquetas'
                }, (payload) => {
                    handleContatoEtiquetaRealtime(payload.new || payload.old || {});
                })
                // Fallback robusto: se nova mensagem chegar e a tabela de conversa nao disparar
                // Realtime para este cliente, ainda assim atualiza a sidebar de conversas.
                .on('postgres_changes', {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'SAAS_Mensagens'
                }, (payload) => {
                    const msg = payload.new || {};
                    if (!messagePayloadMatchesCurrentConta(msg)) return;
                    const convId = String(msg.conversaId ?? msg.conversaid ?? '');
                    const inList = convId && document.querySelector('[data-conversation-id="' + convId + '"]');
                    // Nova conversa ainda não está na lista, ou mensagem em outra conversa: atualiza sidebar.
                    if (!inList || convId !== String(currentConversationId)) {
                        scheduleConversationsReload();
                    }
                })
                .subscribe((status) => {
                    if (status === 'SUBSCRIBED') {
                        console.log('✅ Realtime de conversas ATIVADO com sucesso!');
                        // Reconectou (rede caiu, aba dormiu): o que mudou no intervalo não é reenviado.
                        if (conversationsChannelJaInscrito) scheduleConversationsReload();
                        conversationsChannelJaInscrito = true;
                    } else if (status === 'CHANNEL_ERROR') {
                        console.error('❌ Erro ao ativar Realtime de conversas');
                    } else if (status === 'TIMED_OUT') {
                        console.warn('⚠️ Timeout ao ativar Realtime de conversas');
                    } else {
                        console.log('📡 Status do Realtime de conversas:', status);
                    }
                });
        }

        /**
         * Renderiza uma mensagem em HTML (usado em loadMessages e loadMoreMessages)
         * @param {Object} msg - Dados da mensagem
         * @param {Object} repliedMessagesMap - Mapa de mensagens respondidas (messageEvolutionId -> msg)
         * @returns {string} HTML da mensagem
         */
        function renderMessageHtml(msg, repliedMessagesMap) {
            const isSent = msg.fromMe === true || msg.fromMe === 'true' || msg.fromMe === 1;
            const isIA = isSent && isMessageFromIA(msg);
            const messageText = msg.mensagem || '';
            const messageTime = getMensagemCreatedAt(msg);
            const messageId = msg.id?.toString() || '';
            const messageEvolutionId = msg.messageEvolutionId || null;
            const enviada = msg.enviada === true || msg.enviada === 'true' || msg.enviada === 1;
            const apagada = msg.apagada === true || msg.apagada === 'true' || msg.apagada === 1;
            const favoritaRaw = isMessageFavoriteTruthy(msg.favorita);
            const favoritaShow = favoritaRaw && !apagada;
            const favoriteStarHtml = favoritaShow ? MESSAGE_FAVORITE_STAR_HTML : '';
            const repliedMessage = msg.mensagemRespondida ? (repliedMessagesMap || {})[msg.mensagemRespondida] : null;
            const replyPreview = repliedMessage ? generateReplyPreview(repliedMessage) : '';
            const createdIso = getMensagemCreatedAt(msg) || '';
            const tipoRaw = String(msg.tipoMensagem ?? msg.tipo_mensagem ?? '');
            const documentClass = tipoRaw.toLowerCase() === 'documentmessage' ? ' message-document-clean' : '';
            const msgMetaPartsEarly = [];
            if (messageId) msgMetaPartsEarly.push(`data-message-id="${messageId}"`);
            if (messageEvolutionId) msgMetaPartsEarly.push(`data-message-evolution-id="${escapeDataAttr(String(messageEvolutionId))}"`);
            msgMetaPartsEarly.push(`data-message-created-at="${escapeDataAttr(createdIso)}"`);
            msgMetaPartsEarly.push(`data-message-tipo="${escapeDataAttr(tipoRaw)}"`);
            msgMetaPartsEarly.push(`data-message-enviada="${enviada ? '1' : '0'}"`);
            if (msg.metaStatus === 'failed' && !enviada) {
                msgMetaPartsEarly.push('data-message-meta-status="failed"');
                if (msg.metaErro) msgMetaPartsEarly.push(`data-message-meta-erro="${escapeDataAttr(String(msg.metaErro))}"`);
            }
            msgMetaPartsEarly.push(`data-message-apagada="${apagada ? '1' : '0'}"`);
            msgMetaPartsEarly.push(`data-message-favorita="${favoritaRaw ? '1' : '0'}"`);
            const msgMetaAttrsEarly = msgMetaPartsEarly.join(' ');

            if (apagada) {
                let preservedInner;
                const txt = (messageText || '').trim();
                if (txt) {
                    preservedInner = '<span class="message-apagada-preserved"><span class="message-text">' + formatMessageTextHtml(txt) + '</span></span>';
                } else {
                    const crDead = generateMessageContent(msg, { messageId, isSent });
                    const innerPart = typeof crDead === 'object' && crDead.html !== undefined ? crDead.html : (typeof crDead === 'string' ? crDead : '');
                    if (innerPart && String(innerPart).trim()) {
                        preservedInner = '<span class="message-apagada-preserved">' + innerPart + '</span>';
                    } else {
                        preservedInner = '<span class="message-text message-apagada-text">Esta mensagem foi apagada</span>';
                    }
                }
                const tombRow = '<span class="message-apagada-row message-apagada-row--with-content"><span class="message-apagada-icon" title="Mensagem apagada">' + MESSAGE_APAGADA_TOMB_SVG + '</span>' + preservedInner + '</span>';
                const statusIconDead = (isSent && !enviada) ? '<span class="message-status-icon clock"><svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg></span>' : '';
                const menuIdT = messageId ? 'messageOptions-' + messageId : '';
                const bodyDead = '<span class="message-body-block">' + tombRow + '</span>';
                const sentMetaDead = `<span class="message-trailing-meta"><span class="message-time">${formatMessageTime(messageTime)}</span>${statusIconDead}</span>`;
                const recvMetaDead = `<span class="message-trailing-meta"><span class="message-time">${formatMessageTime(messageTime)}</span></span>`;
                const innerDead = bodyDead + (isSent ? sentMetaDead : recvMetaDead);
                const sentClassDead = isSent ? ('message sent message-apagada' + documentClass + (isIA ? ' ia' : '')) : ('message received message-apagada' + documentClass);
                if (isSent) {
                    return '<div class="' + sentClassDead + '" ' + msgMetaAttrsEarly + ' style="position: relative;"><div class="message-avatar">' + getSentMessageAvatarHtml(msg) + '</div><div class="message-content">' + replyPreview + '<div class="message-content-inner">' + innerDead + '</div></div><div class="message-options-menu" id="' + menuIdT + '"></div></div>';
                }
                return '<div class="' + sentClassDead + '" ' + msgMetaAttrsEarly + ' style="position: relative;">' + getReceivedMessageAvatarHtml() + '<div class="message-content">' + replyPreview + '<div class="message-content-inner">' + innerDead + '</div></div><div class="message-options-menu" id="' + menuIdT + '"></div></div>';
            }

            const contentResult = generateMessageContent(msg, { messageId, isSent });
            const hasCaption = typeof contentResult === 'object' && contentResult.caption;
            const messageContentHtml = typeof contentResult === 'object' && contentResult.html !== undefined ? contentResult.html : (typeof contentResult === 'object' ? '' : contentResult);
            const hasMediaActions = typeof contentResult === 'object' && contentResult.hasMediaActions === true;
            // Só relógio quando enviada false; quando enviada true nao mostra ícone
            const statusIcon = (isSent && !enviada) ? '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>' : '';
            const optsBtnMedia = hasMediaActions ? '' : `<button class="message-options-btn" onclick="showMessageOptions(event, ${messageId || 'null'}, '${escapeForInlineJsSingleQuoted(messageText.substring(0, 50))}')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>`;
            const caption = hasCaption ? contentResult.caption : '';
            const optsBtnText = `<button class="message-options-btn" onclick="showMessageOptions(event, ${messageId || 'null'}, '${escapeForInlineJsSingleQuoted((caption || '').substring(0, 50))}')" title="Opcoes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path></svg></button>`;
            const textBlockHtml = caption ? `<span class="message-text">${formatMessageTextHtml(caption)}</span>` : '';
            const sentClass = isSent ? ('message sent' + documentClass + (isIA ? ' ia' : '')) : '';
            const msgMetaAttrs = msgMetaAttrsEarly;

            function buildOneMessage(contentInner, replyPrev, optsBtn, optionsMenuSuffix) {
                const menuId = messageId ? `messageOptions-${messageId}${optionsMenuSuffix || ''}` : '';
                const sentLeading = optsBtn ? `<span class="message-leading-options">${optsBtn}</span>` : '';
                const sentMeta = `<span class="message-trailing-meta">${favoriteStarHtml}<span class="message-time">${formatMessageTime(messageTime)}</span>${statusIcon ? `<span class="message-status-icon clock">${statusIcon}</span>` : ''}</span>`;
                const recvMeta = `<span class="message-trailing-meta">${favoriteStarHtml}<span class="message-time">${formatMessageTime(messageTime)}</span>${optsBtn}</span>`;
                if (isSent) {
                    return `<div class="${sentClass}" ${msgMetaAttrs} style="position: relative;"><div class="message-avatar">${getSentMessageAvatarHtml(msg)}</div><div class="message-content">${replyPrev}<div class="message-content-inner">${sentLeading}<span class="message-body-block">${contentInner}</span>${sentMeta}</div></div><div class="message-options-menu" id="${menuId}"></div></div>`;
                }
                return `<div class="message received${documentClass}" ${msgMetaAttrs} style="position: relative;">${getReceivedMessageAvatarHtml()}<div class="message-content">${replyPrev}<div class="message-content-inner"><span class="message-body-block">${contentInner}</span>${recvMeta}</div></div><div class="message-options-menu" id="${menuId}"></div></div>`;
            }

            if (hasCaption) {
                const blockMedia = buildOneMessage(messageContentHtml, replyPreview, optsBtnMedia, '');
                const blockText = buildOneMessage(textBlockHtml, '', optsBtnText, '-caption');
                return blockMedia + blockText;
            }

            const optsBtn = optsBtnMedia;
            const sentLeadingSingle = optsBtn ? `<span class="message-leading-options">${optsBtn}</span>` : '';
            const sentMetaSingle = `<span class="message-trailing-meta">${favoriteStarHtml}<span class="message-time">${formatMessageTime(messageTime)}</span>${statusIcon ? `<span class="message-status-icon clock">${statusIcon}</span>` : ''}</span>`;
            const recvMetaSingle = `<span class="message-trailing-meta">${favoriteStarHtml}<span class="message-time">${formatMessageTime(messageTime)}</span>${optsBtn}</span>`;
            if (isSent) {
                return `<div class="${sentClass}" ${msgMetaAttrs} style="position: relative;"><div class="message-avatar">${getSentMessageAvatarHtml(msg)}</div><div class="message-content">${replyPreview}<div class="message-content-inner">${sentLeadingSingle}<span class="message-body-block">${messageContentHtml}</span>${sentMetaSingle}</div></div><div class="message-options-menu" id="messageOptions-${messageId}"></div></div>`;
            }
            return `<div class="message received${documentClass}" ${msgMetaAttrs} style="position: relative;">${getReceivedMessageAvatarHtml()}<div class="message-content">${replyPreview}<div class="message-content-inner"><span class="message-body-block">${messageContentHtml}</span>${recvMetaSingle}</div></div><div class="message-options-menu" id="messageOptions-${messageId}"></div></div>`;
        }

        /**
         * Carrega mais 20 mensagens antigas ao rolar para cima (estilo WhatsApp)
         */
        async function loadMoreMessages() {
            const conversationId = currentConversationId;
            const messagesEl = document.getElementById('chatMessages');
            if (!conversationId || !messagesEl || messagesPaginationState.isLoadingMore || !messagesPaginationState.hasMoreMessages) return;
            const oldestAt = messagesPaginationState.oldestLoadedCreatedAt;
            if (!oldestAt) return;

            messagesPaginationState.isLoadingMore = true;
            const conversaIdNum = parseInt(conversationId);
            const firstMsg = messagesEl.querySelector('.message');

            try {
                const { data: rawData, error } = await supabase
                    .from('SAAS_Mensagens')
                    .select('*')
                    .eq('conversaId', conversaIdNum)
                    .lt('created_at', oldestAt)
                    .order('created_at', { ascending: false })
                    .limit(MESSAGES_PAGE_SIZE);

                if (error) throw error;
                if (!rawData || rawData.length === 0) {
                    messagesPaginationState.hasMoreMessages = false;
                    return;
                }

                const data = [...rawData].reverse();
                messagesPaginationState.hasMoreMessages = rawData.length >= MESSAGES_PAGE_SIZE;
                messagesPaginationState.oldestLoadedCreatedAt = getMensagemCreatedAt(data[0]);

                const repliedMessageIds = [...new Set(data.filter(m => m.mensagemRespondida).map(m => m.mensagemRespondida))];
                let repliedMessagesMap = {};
                if (repliedMessageIds.length > 0) {
                    const { data: repliedMessages } = await supabase
                        .from('SAAS_Mensagens')
                        .select('id, mensagem, fromMe, tipoMensagem, arquivoUrl, messageEvolutionId')
                        .in('messageEvolutionId', repliedMessageIds);
                    if (repliedMessages) repliedMessages.forEach(m => { repliedMessagesMap[m.messageEvolutionId] = m; });
                }

                const oldScrollHeight = messagesEl.scrollHeight;
                const oldScrollTop = messagesEl.scrollTop;
                const html = buildMessagesHtmlWithDateDividers(data, repliedMessagesMap);
                let prependHtml = html;
                if (firstMsg) {
                    const belowIso = firstMsg.getAttribute('data-message-created-at') || '';
                    const lastInChunkIso = getMensagemCreatedAt(data[data.length - 1]);
                    if (getMessageLocalDateKey(lastInChunkIso) !== getMessageLocalDateKey(belowIso) && belowIso) {
                        const prevEl = firstMsg.previousElementSibling;
                        if (!(prevEl && prevEl.classList.contains('chat-date-divider'))) {
                            prependHtml += renderChatDateDividerHtml(belowIso);
                        }
                    }
                }
                if (firstMsg) firstMsg.insertAdjacentHTML('beforebegin', prependHtml);
                dedupeAdjacentChatDateDividers(messagesEl);
                ensureChatFloatingDateChip();
                const newScrollHeight = messagesEl.scrollHeight;
                messagesEl.scrollTop = oldScrollTop + (newScrollHeight - oldScrollHeight);
                initAudioWidgetDurations(messagesEl);
                updateChatFloatingDateChip();
                console.log(`✅ Mais ${data.length} mensagens antigas carregadas`);
            } catch (err) {
                console.error('❌ Erro ao carregar mais mensagens:', err);
                messagesPaginationState.hasMoreMessages = false;
            } finally {
                messagesPaginationState.isLoadingMore = false;
            }
        }

        /**
         * Anexa o listener de scroll para carregar mais mensagens ao rolar para cima
         */
        function attachMessagesScrollListener() {
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl || messagesPaginationState.scrollListenerAttached) return;
            messagesPaginationState.scrollListenerAttached = true;
            let scrollThrottle = null;
            messagesEl.addEventListener('scroll', function() {
                if (scrollThrottle) return;
                scrollThrottle = setTimeout(() => { scrollThrottle = null; }, 150);
                if (messagesEl.scrollTop < 80) loadMoreMessages();
            });
        }

        // Carregar mensagens do Supabase
        async function loadMessages(conversationId) {
            try {
            const messagesEl = document.getElementById('chatMessages');
            const loadingEl = document.getElementById('messagesLoading');

            if (!messagesEl) {
                console.error('❌ Elemento chatMessages nao encontrado');
                return;
            }

            // Mostrar loading
            if (loadingEl) {
                loadingEl.style.display = 'flex';
            }

            // Obter contaId da tabela SAAS_Usuarios (requerido para INSERT em SAAS_Mensagens - RLS is_owner)
            let userIdFromAuth = currentUserId;
            if (!userIdFromAuth) {
                try {
                    userIdFromAuth = await getUserIdFromAuth();
                    if (userIdFromAuth) currentUserId = userIdFromAuth;
                } catch (e) {
                    if (e.message === 'STATUS_BLOQUEADO') return;
                }
            }
            if (!userIdFromAuth) {
                console.error('❌ UserId nao encontrado na tabela SAAS_Usuarios');
                if (loadingEl) loadingEl.style.display = 'none';
                messagesEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #888;">Erro: usuário nao identificado</div>';
                return;
            }

            try {
                console.log(`💬 Carregando mensagens da conversa: ${conversationId}`);

                // Tabela: SAAS_Mensagens
                // Filtrar por conversaId e contaId
                // conversaId é bigint, então converter para numero
                const conversaIdNum = parseInt(conversationId);
                if (isNaN(conversaIdNum)) {
                    console.error('❌ ID de conversa inválido:', conversationId);
                    if (loadingEl) loadingEl.style.display = 'none';
                    messagesEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro: ID de conversa inválido</div>';
                    return;
                }

                // Guard: Verificar sessão antes de SELECT
                const { data: { session } } = await supabase.auth.getSession();
                if (!session || !session.access_token) {
                    console.error('❌ Sem sessão/JWT - faça login novamente');
                    if (loadingEl) loadingEl.style.display = 'none';
                    if (messagesEl) {
                        messagesEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">❌ Sem sessão/JWT - faça login novamente</div>';
                    }
                    return;
                }
                
                // Reset estado de paginação ao trocar de conversa
                messagesPaginationState.oldestLoadedCreatedAt = null;
                messagesPaginationState.hasMoreMessages = true;
                messagesPaginationState.isLoadingMore = false;
                messagesPaginationState.scrollListenerAttached = false;

                // RLS filtra automaticamente por auth.uid()
                // Carregar apenas as 20 mais recentes (estilo WhatsApp)
                const { data: rawData, error } = await supabase
                    .from('SAAS_Mensagens')
                    .select('*')
                    .eq('conversaId', conversaIdNum)
                    .order('created_at', { ascending: false })
                    .limit(MESSAGES_PAGE_SIZE);

                if (error) {
                    console.error('❌ Erro ao carregar mensagens:', error);
                    if (loadingEl) loadingEl.style.display = 'none';
                    messagesEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro ao carregar mensagens</div>';
                    void updateApiOficialWindowState();
                    return;
                }

                if (loadingEl) loadingEl.style.display = 'none';

                if (!rawData || rawData.length === 0) {
                    const emptyText = currentConversationApiOficial
                        ? 'Nenhuma mensagem nesta conversa. Para iniciar, envie um template de mensagem aprovado.'
                        : 'Nenhuma mensagem ainda. Comece a conversar!';
                    messagesEl.innerHTML = '<div data-empty-conversation-placeholder style="padding: 20px; text-align: center; color: #888;">' + escapeHtml(emptyText) + '</div>';
                    subscribeToMessages(conversationId);
                    void updateApiOficialWindowState();
                    return;
                }

                // Inverter para exibir: mais antigas em cima, mais recentes embaixo (estilo WhatsApp)
                const data = [...rawData].reverse();

                // Atualizar estado de paginação
                const oldestMsg = data[0];
                messagesPaginationState.oldestLoadedCreatedAt = getMensagemCreatedAt(oldestMsg);
                messagesPaginationState.hasMoreMessages = rawData.length >= MESSAGES_PAGE_SIZE;

                console.log(`✅ ${data.length} mensagens carregadas (mais recentes)`);

                // Buscar mensagens respondidas necessárias
                const repliedMessageIds = [...new Set(data.filter(msg => msg.mensagemRespondida).map(msg => msg.mensagemRespondida))];
                const repliedMessagesMap = {};
                
                // Buscar todas as mensagens respondidas de uma vez
                if (repliedMessageIds.length > 0) {
                    const { data: repliedMessages } = await supabase
                        .from('SAAS_Mensagens')
                        .select('id, mensagem, fromMe, tipoMensagem, arquivoUrl, messageEvolutionId')
                        .in('messageEvolutionId', repliedMessageIds);
                    
                    if (repliedMessages) {
                        repliedMessages.forEach(repliedMsg => {
                            repliedMessagesMap[repliedMsg.messageEvolutionId] = repliedMsg;
                        });
                    }
                }

                // Renderizar mensagens (estilo WhatsApp: antigas em cima, recentes embaixo) + chips de data
                messagesEl.innerHTML = buildMessagesHtmlWithDateDividers(data, repliedMessagesMap);
                ensureChatFloatingDateChip();
                attachChatFloatingDateChipScrollListener();

                initAudioWidgetDurations(messagesEl);

                // Scroll para o final (mais recente): imediato + após layout + após mídia carregar (evita abrir no meio)
                function scrollToBottom() {
                    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
                }
                scrollToBottom();
                requestAnimationFrame(() => {
                    scrollToBottom();
                    requestAnimationFrame(scrollToBottom);
                });
                requestAnimationFrame(() => {
                    scrollToBottom();
                    updateChatFloatingDateChip();
                });
                setTimeout(scrollToBottom, 150);
                setTimeout(() => {
                    scrollToBottom();
                    updateChatFloatingDateChip();
                }, 400);
                const messageInput = document.getElementById('messageInput');
                if (messageInput) messageInput.focus();

                // Listener para carregar mais mensagens ao rolar para cima
                attachMessagesScrollListener();

                // Inscrever em novas mensagens (Realtime)
                subscribeToMessages(conversationId);
                void updateApiOficialWindowState();

            } catch (error) {
                console.error('❌ Erro ao carregar mensagens:', error);
                if (loadingEl) loadingEl.style.display = 'none';
                if (messagesEl) {
                    messagesEl.innerHTML = '<div style="padding: 20px; text-align: center; color: #ff6b6b;">Erro ao carregar mensagens: ' + error.message + '</div>';
                }
            }
            } finally {
                if (String(currentConversationId) === String(conversationId)) {
                    setChatSwitchLoading(false);
                }
            }
        }

        // Inscrever em novas mensagens (Realtime)
        function subscribeToMessages(conversationId) {
            if (!conversationId) {
                console.warn('⚠️ Nao é possível inscrever em mensagens: conversationId nao encontrado');
                return;
            }
            
            // Desinscrever subscription anterior se existir
            if (messagesSubscription) {
                console.log('🔄 Desinscrevendo de mensagens anteriores...');
                messagesSubscription.unsubscribe();
                messagesSubscription = null;
            }

            const conversaIdNum = parseInt(conversationId);
            if (isNaN(conversaIdNum)) {
                console.error('❌ ID de conversa inválido para Realtime:', conversationId);
                return;
            }

            console.log('🔔 Ativando Realtime para mensagens (conversaId:', conversaIdNum, ')');
            let messagesChannelJaInscrito = false;

            // RLS filtra automaticamente por auth.uid().
            // Mantemos a filtragem principal por conversaId no callback para evitar
            // perdas de evento quando há variação de nome/tipo da coluna no payload.
            messagesSubscription = supabase
                .channel(topicoRealtimeUnico(`messages-${conversationId}`))
                // Caminho preferido (Supabase): Broadcast.
                // Aqui usamos Broadcast para disparar sincronização da conversa aberta.
                .on('broadcast', { event: '*' }, (broadcastEvent) => {
                    const payload = broadcastEvent?.payload || {};
                    const table = payload.table || payload.source_table || payload.entity || null;
                    if (table !== 'SAAS_Mensagens') return;

                    const eventType = String(payload.eventType || payload.type || broadcastEvent?.event || '').toUpperCase();
                    if (eventType !== 'INSERT' && eventType !== 'UPDATE') return;

                    const row = payload.new || payload.record || payload.new_record || null;
                    const payloadConversaIdRaw = row?.conversaId ?? row?.conversaid ?? null;
                    const payloadConversaId = parseInt(payloadConversaIdRaw);
                    if (isNaN(payloadConversaId) || payloadConversaId !== conversaIdNum) return;

                    // Broadcast aciona sincronização; postgres_changes mantém atualização fina da UI.
                    fetchNewMessagesForCurrentConversation();
                })
                .on('postgres_changes', {
                    event: 'INSERT',  // Novas mensagens
                    schema: 'public',
                    table: 'SAAS_Mensagens'
                }, (payload) => {
                    console.log('REALTIME INSERT MENSAGEM', payload);
                    console.log('📨 Nova mensagem recebida via Realtime:', payload);
                    const newMessage = payload.new;
                    
                    // RLS ja garante que apenas mensagens do usuário autenticado são recebidas
                    
                    // Verificar se nao está apagada
                    if (newMessage.apagada === true) {
                        console.log('⚠️ Mensagem ignorada - está apagada');
                        return;
                    }
                    
                    // Verificar se a mensagem é da conversa atual
                    const payloadConversaIdRaw = newMessage.conversaId ?? newMessage.conversaid ?? null;
                    const payloadConversaId = parseInt(payloadConversaIdRaw);
                    if (isNaN(payloadConversaId) || payloadConversaId !== conversaIdNum) {
                        console.log('⚠️ Mensagem ignorada - nao é da conversa atual');
                        return;
                    }
                    
                    // RLS ja garantiu que a mensagem pertence ao usuário autenticado
                    
                    // Verificar fromMe: true = enviada por mim (direita), false = recebida (esquerda)
                    const isSent = newMessage.fromMe === true || newMessage.fromMe === 'true' || newMessage.fromMe === 1;
                    const messageText = newMessage.mensagem || '';
                    const messageTime = getMensagemCreatedAt(newMessage);
                    const messageId = newMessage.id?.toString();
                    const messageEvolutionId = newMessage.messageEvolutionId || null;
                    const enviada = newMessage.enviada === true || newMessage.enviada === 'true' || newMessage.enviada === 1;
                    const favoritaNew = isMessageFavoriteTruthy(newMessage.favorita);
                    
                    console.log('📨 Nova mensagem Realtime:', { id: messageId, fromMe: newMessage.fromMe, isSent, enviada, mensagem: messageText.substring(0, 30) });
                    
                    // Verificar se a mensagem ja existe na UI (evita duplicação)
                    const messagesEl = document.getElementById('chatMessages');
                    if (!messagesEl) {
                        console.warn('⚠️ Elemento chatMessages nao encontrado para adicionar mensagem');
                        return;
                    }
                    
                    // Verificar se ja existe uma mensagem com este ID (ou ID temporário correspondente)
                    if (messageId) {
                        const existingByRealId = messagesEl.querySelectorAll(`[data-real-message-id="${messageId}"]`);
                        const existingByMsgId = messagesEl.querySelector(`[data-message-id="${messageId}"]`);
                        const existingMessage = existingByMsgId || (existingByRealId.length ? existingByRealId[0] : null);
                        if (existingMessage) {
                            console.log('⚠️ Mensagem ja existe na UI (otimista ou real), atualizando se necessário:', messageId);
                            // Atualizar todos os blocos otimistas (ex.: mídia + legenda = 2 divs)
                            existingByRealId.forEach(function (el) {
                                el.setAttribute('data-message-id', messageId);
                                el.removeAttribute('data-real-message-id');
                            });
                            if (existingByRealId.length) console.log('✅ Mensagem otimista atualizada com ID real:', messageId);
                            // Atualizar status da mensagem existente se enviada mudou (em todos os blocos)
                            if (isSent && enviada) {
                                const toUpdate = existingByMsgId ? [existingByMsgId] : Array.from(existingByRealId);
                                toUpdate.forEach(function (msgEl) {
                                    const statusIcon = msgEl.querySelector('.message-status-icon');
                                    if (statusIcon) statusIcon.remove();
                                });
                            }
                            messagesEl.querySelectorAll(`[data-message-id="${messageId}"]`).forEach(function (msgEl) {
                                if (messageEvolutionId) msgEl.setAttribute('data-message-evolution-id', String(messageEvolutionId));
                                msgEl.setAttribute('data-message-enviada', enviada ? '1' : '0');
                                const tiso = getMensagemCreatedAt(newMessage) || '';
                                if (tiso) msgEl.setAttribute('data-message-created-at', tiso);
                                msgEl.setAttribute('data-message-tipo', String(newMessage.tipoMensagem ?? newMessage.tipo_mensagem ?? ''));
                                const apIns = newMessage.apagada === true || newMessage.apagada === 'true' || newMessage.apagada === 1;
                                msgEl.setAttribute('data-message-apagada', apIns ? '1' : '0');
                                msgEl.setAttribute('data-message-favorita', favoritaNew ? '1' : '0');
                            });
                            setMessageFavoriteDom(messageId, favoritaNew && !(newMessage.apagada === true || newMessage.apagada === 'true' || newMessage.apagada === 1));
                            void refreshContactDetailsFavoritesList();
                            return;  // Mensagem ja existe, nao adicionar novamente
                        }
                    }
                    
                    // Buscar mensagem respondida se houver
                    (async () => {
                        // Mensagem minha que chegou antes da resposta do insert: espera a otimista ganhar o ID real.
                        if (isSent && messageId && await esperarMensagemOtimista(messagesEl, messageId)) return;
                        let repliedMessage = null;
                        if (newMessage.mensagemRespondida) {
                            repliedMessage = await getMessageByEvolutionId(newMessage.mensagemRespondida);
                        }
                        // Durante os awaits a busca de fallback pode ter desenhado a mesma mensagem.
                        if (messageId && mensagemJaNaTela(messagesEl, messageId)) return;
                        if (String(currentConversationId) !== String(conversaIdNum)) return;
                        
                        const replyPreview = repliedMessage ? generateReplyPreview(repliedMessage) : '';
                        
                        const isIA = isSent && isMessageFromIA(newMessage);
                    const messageDiv = document.createElement('div');
                        messageDiv.className = `message ${isSent ? 'sent' : 'received'}${isIA ? ' ia' : ''}`;
                        messageDiv.style.position = 'relative';
                        if (messageId) {
                            messageDiv.setAttribute('data-message-id', messageId);  // Marcar com ID real
                        }
                        if (messageEvolutionId) {
                            messageDiv.setAttribute('data-message-evolution-id', messageEvolutionId);  // Marcar com messageEvolutionId
                        }
                        const createdIsoIns = getMensagemCreatedAt(newMessage) || '';
                        if (createdIsoIns) messageDiv.setAttribute('data-message-created-at', createdIsoIns);
                        messageDiv.setAttribute('data-message-tipo', String(newMessage.tipoMensagem ?? newMessage.tipo_mensagem ?? ''));
                        messageDiv.setAttribute('data-message-enviada', enviada ? '1' : '0');
                        const apNew = newMessage.apagada === true || newMessage.apagada === 'true' || newMessage.apagada === 1;
                        messageDiv.setAttribute('data-message-apagada', apNew ? '1' : '0');
                        messageDiv.setAttribute('data-message-favorita', favoritaNew ? '1' : '0');
                        const favStarIns = (!apNew && favoritaNew) ? MESSAGE_FAVORITE_STAR_HTML : '';
                        
                        // Ícone de status: só relógio quando enviada false; quando enviada true nao mostra ícone
                        const statusIcon = (isSent && !enviada) ? '<svg viewBox="0 0 16 16" fill="currentColor" style="width: 16px; height: 16px;"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm.5 4.5a.5.5 0 0 0-1 0v3.5a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1H8.5V4.5z"/></svg>' : '';
                        
                        // Conteudo da mensagem (texto ou mídia conforme tipoMensagem e arquivoUrl)
                        const contentResult = generateMessageContent({
                            mensagem: messageText,
                            tipoMensagem: newMessage.tipoMensagem,
                            arquivoUrl: newMessage.arquivoUrl
                        }, { messageId, isSent });
                        const messageContentHtml = typeof contentResult === 'object' && contentResult.hasMediaActions ? contentResult.html : (typeof contentResult === 'object' ? contentResult.html : contentResult);
                        const hasMediaActions = typeof contentResult === 'object' && contentResult.hasMediaActions === true;

                        if (isSent) {
                            // Mensagem enviada (fromMe: true) - à direita; avatar = robô se IA, senao "Voce"
                    messageDiv.innerHTML = `
                                <div class="message-avatar">${getSentMessageAvatarHtml(newMessage)}</div>
                        <div class="message-content">
                                    ${replyPreview}
                                    <div class="message-content-inner">
                                        ${hasMediaActions ? '' : `<span class="message-leading-options"><button class="message-options-btn" onclick="showMessageOptions(event, ${messageId || 'null'}, '${escapeForInlineJsSingleQuoted(messageText.substring(0, 50))}')" title="Opcoes">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path>
                                            </svg>
                                        </button></span>`}
                                        <span class="message-body-block">${messageContentHtml}</span>
                                        <span class="message-trailing-meta">
                                        ${favStarIns}
                                        <span class="message-time">
                                            ${formatMessageTime(messageTime)}
                                        </span>
                                        ${statusIcon ? `<span class="message-status-icon clock">${statusIcon}</span>` : ''}
                                        </span>
                        </div>
                                </div>
                                <div class="message-options-menu" id="messageOptions-${messageId || ''}"></div>
                            `;
                        } else {
                            // Mensagem recebida (fromMe: false) - à esquerda (avatar = foto da conversa ou iniciais)
                            messageDiv.innerHTML = `
                                ${getReceivedMessageAvatarHtml()}
                                <div class="message-content">
                                    ${replyPreview}
                                    <div class="message-content-inner">
                                        <span class="message-body-block">${messageContentHtml}</span>
                                        <span class="message-trailing-meta">
                                        ${favStarIns}
                                        <span class="message-time">
                                            ${formatMessageTime(messageTime)}
                                        </span>
                                        ${hasMediaActions ? '' : `<button class="message-options-btn" onclick="showMessageOptions(event, ${messageId || 'null'}, '${escapeForInlineJsSingleQuoted(messageText.substring(0, 50))}')" title="Opcoes">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm0 7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"></path>
                                            </svg>
                                        </button>`}
                                        </span>
                                    </div>
                                </div>
                                <div class="message-options-menu" id="messageOptions-${messageId || ''}"></div>
                            `;
                        }
                        
                        const estavaNoFim = chatMensagensNoFim(messagesEl);
                        removerPlaceholderConversaVazia(messagesEl);
                        appendDateDividerIfNeeded(messagesEl, createdIsoIns);
                        messagesEl.appendChild(messageDiv);
                        initAudioWidgetDurations(messageDiv);
                        if (estavaNoFim || isSent) messagesEl.scrollTop = messagesEl.scrollHeight;
                        scheduleChatFloatingDateChipUpdate();

                        // Atualizar preview na lista de conversas (tipo pode vir como tipoMensagem ou tipo_mensagem do DB)
                        const convItem = document.querySelector(`[data-conversation-id="${conversationId}"]`);
                        if (convItem) {
                            const time = convItem.querySelector('.conversation-time');
                            const tipoMsg = newMessage.tipoMensagem ?? newMessage.tipo_mensagem;
                            updateConversationListPreview(convItem, { texto: messageText, tipoMensagem: tipoMsg, fromMe: newMessage.fromMe });
                            if (time) time.textContent = 'Agora';
                        }
                        
                        // Sidebar: nova conversa ou preview em outra aba — recarrega lista
                        if (messagePayloadMatchesCurrentConta(newMessage)) {
                            const convIdMsg = String(payloadConversaId);
                            const inSidebar = convIdMsg && document.querySelector('[data-conversation-id="' + convIdMsg + '"]');
                            if (!inSidebar || convIdMsg !== String(currentConversationId)) {
                                scheduleConversationsReload();
                            }
                        }

                        console.log('✅ Mensagem adicionada à UI via Realtime');
                        if (!isSent) void updateApiOficialWindowState();
                    })();
                })
                .on('postgres_changes', {
                    event: 'UPDATE',  // Atualizações de mensagens (ex: enviada mudou para true)
                    schema: 'public',
                    table: 'SAAS_Mensagens'
                }, (payload) => {
                    console.log('📝 Mensagem atualizada via Realtime:', payload);
                    const updatedMessage = payload.new;
                    const messageId = updatedMessage.id?.toString();
                    const payloadConversaIdRaw = updatedMessage.conversaId ?? updatedMessage.conversaid ?? null;
                    const payloadConversaId = parseInt(payloadConversaIdRaw);
                    if (isNaN(payloadConversaId) || payloadConversaId !== conversaIdNum) {
                        return;
                    }
                    
                    if (!messageId) return;
                    
                    // Atualizar status da mensagem na UI se enviada mudou para true
                    const messagesEl = document.getElementById('chatMessages');
                    if (messagesEl) {
                        const existingBlocks = messagesEl.querySelectorAll(`[data-message-id="${messageId}"]`);
                        const existingMessage = existingBlocks.length ? existingBlocks[0] : null;
                        if (existingMessage) {
                            const apagadaNow = updatedMessage.apagada === true || updatedMessage.apagada === 'true' || updatedMessage.apagada === 1;
                            if (apagadaNow) {
                                existingBlocks.forEach(function (blk) {
                                    applyDeletedAppearanceToMessageElement(blk);
                                });
                                void refreshContactDetailsFavoritesList();
                                return;
                            }
                            const enviada = updatedMessage.enviada === true || updatedMessage.enviada === 'true' || updatedMessage.enviada === 1;
                            if (enviada) {
                                existingBlocks.forEach(function (blk) {
                                    const icon = blk.querySelector('.message-status-icon');
                                    if (icon) icon.remove();
                                });
                                limparFalhaEnvioChat(messageId);
                                console.log('✅ Status da mensagem atualizado para enviada (ícone removido):', messageId);
                            }
                            
                            // Se arquivoUrl foi atualizado, trocar blob: para URL definitiva (áudio, imagem, vídeo)
                            const arquivoUrl = updatedMessage.arquivoUrl;
                            if (arquivoUrl) {
                                // Áudio
                                const audioEl = existingMessage.querySelector('audio[data-blob-url]');
                                if (audioEl) {
                                    const oldBlobUrl = audioEl.getAttribute('data-blob-url');
                                    if (oldBlobUrl && oldBlobUrl.startsWith('blob:')) {
                                        URL.revokeObjectURL(oldBlobUrl);
                                    }
                                    audioEl.src = arquivoUrl;
                                    audioEl.removeAttribute('data-blob-url');
                                    audioEl.load();
                                    console.log('✅ Audio src atualizado para URL definitiva:', messageId);
                                }
                                
                                // Imagem
                                const imgEl = existingMessage.querySelector('img[data-blob-url]');
                                if (imgEl) {
                                    const oldBlobUrl = imgEl.getAttribute('data-blob-url');
                                    if (oldBlobUrl && oldBlobUrl.startsWith('blob:')) {
                                        URL.revokeObjectURL(oldBlobUrl);
                                    }
                                    imgEl.src = arquivoUrl;
                                    imgEl.removeAttribute('data-blob-url');
                                    console.log('✅ Imagem src atualizada para URL definitiva:', messageId);
                                }
                                
                                // Vídeo
                                const videoEl = existingMessage.querySelector('video[data-blob-url]');
                                if (videoEl) {
                                    const oldBlobUrl = videoEl.getAttribute('data-blob-url');
                                    if (oldBlobUrl && oldBlobUrl.startsWith('blob:')) {
                                        URL.revokeObjectURL(oldBlobUrl);
                                    }
                                    videoEl.src = arquivoUrl;
                                    videoEl.removeAttribute('data-blob-url');
                                    videoEl.load();
                                    console.log('✅ Vídeo src atualizado para URL definitiva:', messageId);
                                }
                            }

                            const newMensagem = updatedMessage.mensagem;
                            if (newMensagem !== undefined && newMensagem !== null) {
                                existingBlocks.forEach(function (blk) {
                                    blk.querySelectorAll('.message-content-inner .message-text').forEach(function (span) {
                                        span.textContent = newMensagem;
                                    });
                                });
                            }
                            const evoUp = updatedMessage.messageEvolutionId || updatedMessage.messageevolutionid;
                            existingBlocks.forEach(function (blk) {
                                blk.setAttribute('data-message-enviada', enviada ? '1' : '0');
                                if (evoUp) blk.setAttribute('data-message-evolution-id', String(evoUp));
                                const ciso = getMensagemCreatedAt(updatedMessage);
                                if (ciso) blk.setAttribute('data-message-created-at', ciso);
                                const tipoUp = updatedMessage.tipoMensagem ?? updatedMessage.tipo_mensagem;
                                if (tipoUp !== undefined && tipoUp !== null) {
                                    blk.setAttribute('data-message-tipo', String(tipoUp));
                                }
                                const apUp = updatedMessage.apagada === true || updatedMessage.apagada === 'true' || updatedMessage.apagada === 1;
                                blk.setAttribute('data-message-apagada', apUp ? '1' : '0');
                            });
                            const favUp = isMessageFavoriteTruthy(updatedMessage.favorita);
                            const apUpBlock = updatedMessage.apagada === true || updatedMessage.apagada === 'true' || updatedMessage.apagada === 1;
                            setMessageFavoriteDom(messageId, favUp && !apUpBlock);
                        }
                    }
                    void refreshContactDetailsFavoritesList();
                })
                .subscribe((status) => {
                    if (status === 'SUBSCRIBED') {
                        console.log('✅ Realtime de mensagens ATIVADO com sucesso!');
                        // Reconectou: busca as mensagens que chegaram enquanto o socket estava fora.
                        if (messagesChannelJaInscrito && String(currentConversationId) === String(conversaIdNum)) {
                            fetchNewMessagesForCurrentConversation();
                        }
                        messagesChannelJaInscrito = true;
                    } else if (status === 'CHANNEL_ERROR') {
                        console.error('❌ Erro ao ativar Realtime de mensagens');
                    } else if (status === 'TIMED_OUT') {
                        console.warn('⚠️ Timeout ao ativar Realtime de mensagens');
                    } else {
                        console.log('📡 Status do Realtime de mensagens:', status);
                    }
                });
        }

        // ============================================
        // FALLBACK: buscar novas mensagens via SELECT quando o Realtime de conversas
        // indica que ultimaMensagem mudou (cobre casos em que o Realtime de mensagens
        // nao entrega o INSERT — ex.: RLS complexa com SECURITY DEFINER)
        // ============================================
        let _fetchNewMsgsTimer = null;
        let _fetchNewMsgsInFlight = false;
        let _fetchNewMsgsPending = false;
        function fetchNewMessagesForCurrentConversation() {
            if (_fetchNewMsgsTimer) clearTimeout(_fetchNewMsgsTimer);
            _fetchNewMsgsTimer = setTimeout(_runFetchNewMessages, 150);
        }

        /** Uma busca por vez; a pedida durante uma busca roda logo depois. */
        async function _runFetchNewMessages() {
            _fetchNewMsgsTimer = null;
            if (_fetchNewMsgsInFlight) {
                _fetchNewMsgsPending = true;
                return;
            }
            _fetchNewMsgsInFlight = true;
            try {
                await _doFetchNewMessages();
            } finally {
                _fetchNewMsgsInFlight = false;
                if (_fetchNewMsgsPending) {
                    _fetchNewMsgsPending = false;
                    fetchNewMessagesForCurrentConversation();
                }
            }
        }

        /** Mensagem (real ou otimista que já ganhou o ID real) já está desenhada. */
        function mensagemJaNaTela(messagesEl, messageId) {
            if (!messagesEl || !messageId) return false;
            const id = String(messageId);
            return !!(messagesEl.querySelector('[data-message-id="' + id + '"]')
                || messagesEl.querySelector('[data-real-message-id="' + id + '"]'));
        }

        /**
         * Envio otimista: a mensagem aparece com ID "temp-..." e só ganha o ID real quando o insert
         * responde. O Realtime pode chegar antes; espera até 2 s para não desenhar duas vezes.
         * Retorna true se a mensagem apareceu na tela nesse meio-tempo.
         */
        async function esperarMensagemOtimista(messagesEl, messageId) {
            for (let i = 0; i < 20; i++) {
                if (mensagemJaNaTela(messagesEl, messageId)) return true;
                if (!messagesEl.querySelector('[data-message-id^="temp-"]')) return false;
                await new Promise((r) => setTimeout(r, 100));
            }
            return mensagemJaNaTela(messagesEl, messageId);
        }

        /** Perto do fim da conversa: mensagem nova rola junto (lendo o histórico, não pula). */
        function chatMensagensNoFim(messagesEl) {
            if (!messagesEl) return true;
            return messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight < 160;
        }

        function removerPlaceholderConversaVazia(messagesEl) {
            const ph = messagesEl && messagesEl.querySelector('[data-empty-conversation-placeholder]');
            if (ph) ph.remove();
        }

        async function _doFetchNewMessages() {
            if (!currentConversationId) return;
            const conversaIdNum = parseInt(currentConversationId);
            if (isNaN(conversaIdNum)) return;
            const messagesEl = document.getElementById('chatMessages');
            if (!messagesEl) return;

            try {
                // Encontrar o maior ID real de mensagem exibida na UI
                let maxId = 0;
                messagesEl.querySelectorAll('[data-message-id]').forEach(function (el) {
                    const id = parseInt(el.getAttribute('data-message-id'));
                    if (!isNaN(id) && id > maxId) maxId = id;
                });

                // Sem mensagens na UI: só busca se a conversa está vazia de fato (placeholder);
                // senão o carregamento inicial ainda está em andamento.
                if (maxId === 0 && !messagesEl.querySelector('[data-empty-conversation-placeholder]')) return;

                // Buscar mensagens com ID > maxId
                const { data: newMessages, error } = await supabase
                    .from('SAAS_Mensagens')
                    .select('*')
                    .eq('conversaId', conversaIdNum)
                    .eq('apagada', false)
                    .gt('id', maxId)
                    .order('id', { ascending: true })
                    .limit(50);

                if (error || !newMessages || newMessages.length === 0) return;

                // Verificar se ainda estamos na mesma conversa
                if (String(currentConversationId) !== String(conversaIdNum)) return;

                // Buscar mensagens respondidas se necessário
                const repliedIds = [];
                newMessages.forEach(function (m) {
                    if (m.mensagemRespondida && repliedIds.indexOf(m.mensagemRespondida) === -1) {
                        repliedIds.push(m.mensagemRespondida);
                    }
                });
                var repliedMap = {};
                if (repliedIds.length > 0) {
                    var resp = await supabase
                        .from('SAAS_Mensagens')
                        .select('id, mensagem, fromMe, tipoMensagem, arquivoUrl, messageEvolutionId')
                        .in('messageEvolutionId', repliedIds);
                    if (resp.data) resp.data.forEach(function (r) { repliedMap[r.messageEvolutionId] = r; });
                }

                // Minha mensagem ainda sem ID real (insert não respondeu): espera para não duplicar.
                if (newMessages.some(function (m) { return m.fromMe === true && !mensagemJaNaTela(messagesEl, m.id); })) {
                    const ultimaMinha = newMessages.filter(function (m) { return m.fromMe === true; }).pop();
                    if (ultimaMinha) await esperarMensagemOtimista(messagesEl, ultimaMinha.id);
                }
                if (String(currentConversationId) !== String(conversaIdNum)) return;

                // Renderizar e adicionar novas mensagens
                var added = 0;
                var estavaNoFim = chatMensagensNoFim(messagesEl);
                var temMinha = false;
                newMessages.forEach(function (msg) {
                    var msgId = msg.id ? msg.id.toString() : null;
                    // Pular se ja existe na UI (evita duplicação com Realtime de mensagens)
                    if (msgId && mensagemJaNaTela(messagesEl, msgId)) return;

                    removerPlaceholderConversaVazia(messagesEl);
                    if (msg.fromMe === true) temMinha = true;
                    var html = renderMessageHtml(msg, repliedMap);
                    appendDateDividerIfNeeded(messagesEl, getMensagemCreatedAt(msg) || '');
                    messagesEl.insertAdjacentHTML('beforeend', html);
                    added++;
                });

                if (added > 0) {
                    initAudioWidgetDurations(messagesEl);
                    if (estavaNoFim || temMinha) messagesEl.scrollTop = messagesEl.scrollHeight;
                    scheduleChatFloatingDateChipUpdate();
                    console.log('✅ ' + added + ' nova(s) mensagem(ns) adicionada(s) via fallback Realtime');
                    scheduleConversationsReload();
                    void updateApiOficialWindowState();

                    // Atualizar preview na lista de conversas
                    var lastMsg = newMessages[newMessages.length - 1];
                    var convItem = document.querySelector('[data-conversation-id="' + currentConversationId + '"]');
                    if (convItem && lastMsg) {
                        var time = convItem.querySelector('.conversation-time');
                        var tipoMsg = lastMsg.tipoMensagem || lastMsg.tipo_mensagem;
                        updateConversationListPreview(convItem, { texto: lastMsg.mensagem || '', tipoMensagem: tipoMsg, fromMe: lastMsg.fromMe });
                        if (time) time.textContent = 'Agora';
                    }
                }
            } catch (err) {
                console.error('❌ Erro ao buscar novas mensagens (fallback):', err);
            }
        }

        // ============================================
        // INICIALIZAÇÃO
        // ============================================

        async function carregarVersao() {
            // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
        }

        /**
         * Inicializa a aplicação
         * Carrega conversas e configura o tema
         */
        async function init() {
            console.log('🚀 Inicializando chat...');
            console.log('📋 Estado do DOM:', document.readyState);

            // Inicializar Supabase primeiro
            initSupabase();
            carregarVersao();
            
            // setupAuthListeners ja foi chamado imediatamente após initSupabase()
            // Aguardar um pouco para garantir que INITIAL_SESSION seja processado
            await new Promise(resolve => setTimeout(resolve, 100));

            if (!(await ensureAuthenticated())) return;

            // Obter contaId do Supabase Auth (nao dos cookies)
            let userIdFromTable;
            try {
                userIdFromTable = await getUserIdFromAuth();
            } catch (error) {
                if (error.message === 'STATUS_BLOQUEADO') {
                    return; // Ja foi redirecionado
                }
                throw error;
            }
            if (userIdFromTable) {
                currentUserId = userIdFromTable;
            }
            
            // Inicializar dark mode primeiro
            initDarkMode();
            initMenuOcultar();
            initNotificationSoundToggle();
            
            // Liberar áudio de notificação no primeiro clique/toque (exigido pelo navegador)
            document.addEventListener('click', unlockNotificationAudio, { once: true });
            document.addEventListener('touchstart', unlockNotificationAudio, { once: true });
            
            // Players customizados (áudio e vídeo, estilo WhatsApp)
            setupAudioPlayers();
            setupVideoPlayers();
            
            // Corrigir cliques no mobile - usar touchend para garantir captura
            const menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach(item => {
                const originalOnclick = item.getAttribute('onclick');
                
                if (originalOnclick) {
                    // Adicionar listener para touchend (mobile) - mais confiável que click
                    item.addEventListener('touchend', function(e) {
                        if (window.innerWidth <= 768) {
                            e.preventDefault();
                            e.stopPropagation();
                            
                            // Fechar menu e overlay
                            const sidebar = document.querySelector('.sidebar');
                            const overlay = document.getElementById('sidebarOverlay');
                            if (sidebar) {
                                sidebar.classList.remove('mobile-open');
                                sidebar.style.pointerEvents = '';
                            }
                            if (overlay) {
                                overlay.classList.remove('active');
                                overlay.style.display = 'none';
                                overlay.style.pointerEvents = 'none';
                            }
                            document.body.style.overflow = '';
                            
                            // Navegar
                            if (originalOnclick.includes('navigateToPage')) {
                                const urlMatch = originalOnclick.match(/navigateToPage\('([^']+)'\)/);
                                if (urlMatch && urlMatch[1]) {
                                    window.location.href = urlMatch[1];
                                }
                            } else if (originalOnclick.includes('window.open')) {
                                const openMatch = originalOnclick.match(/window\.open\('([^']+)'/);
                                if (openMatch && openMatch[1]) {
                                    window.open(openMatch[1], '_blank');
                                }
                            } else if (originalOnclick.includes('logout')) {
                                if (typeof logout === 'function') {
                                    logout();
                                }
                            }
                        }
                    }, { passive: false });
                    
                    // Também adicionar listener para click como fallback
                    item.addEventListener('click', function(e) {
                        if (window.innerWidth <= 768) {
                            e.preventDefault();
                            e.stopPropagation();
                            
                            // Fechar menu e overlay
                            const sidebar = document.querySelector('.sidebar');
                            const overlay = document.getElementById('sidebarOverlay');
                            if (sidebar) {
                                sidebar.classList.remove('mobile-open');
                                sidebar.style.pointerEvents = '';
                            }
                            if (overlay) {
                                overlay.classList.remove('active');
                                overlay.style.display = 'none';
                                overlay.style.pointerEvents = 'none';
                            }
                            document.body.style.overflow = '';
                            
                            // Navegar
                            if (originalOnclick.includes('navigateToPage')) {
                                const urlMatch = originalOnclick.match(/navigateToPage\('([^']+)'\)/);
                                if (urlMatch && urlMatch[1]) {
                                    window.location.href = urlMatch[1];
                                }
                            } else if (originalOnclick.includes('window.open')) {
                                const openMatch = originalOnclick.match(/window\.open\('([^']+)'/);
                                if (openMatch && openMatch[1]) {
                                    window.open(openMatch[1], '_blank');
                                }
                            } else if (originalOnclick.includes('logout')) {
                                if (typeof logout === 'function') {
                                    logout();
                                }
                            }
                        }
                    }, { capture: true });
                }
            });
            
            // Carregar conversas do Supabase
            // Se currentUserId ja foi definido pelo INITIAL_SESSION, carregar conversas
            // Caso contrário, tentar obter da tabela SAAS_Usuarios novamente
            if (!currentUserId) {
                let userIdFromTable;
                try {
                    userIdFromTable = await getUserIdFromAuth();
                } catch (error) {
                    if (error.message === 'STATUS_BLOQUEADO') {
                        return; // Ja foi redirecionado
                    }
                    throw error;
                }
                if (userIdFromTable) {
                    currentUserId = userIdFromTable;
                }
            }
            
            if (currentUserId) {
                _initAlreadyLoadedConversations = true;
                // Se o SIGNED_IN já começou a carregar a lista, espera essa carga (antes carregava 2 vezes).
                if (_signedInConversationsLoad) await _signedInConversationsLoad;
                else await loadConversations(); // Carrega aberto, mostra na tela e preenche cache
                updateConversationsFilterToggleActive();
                // Prefetch das outras abas em background para troca instantânea ao clicar (só sem filtros que invalidam cache)
                if (!shouldSkipConversationCache()) {
                    loadConversations('aguardando', false, { onlyCache: true });
                    loadConversations('fechado', false, { onlyCache: true });
                    loadConversations('agente-ia', false, { onlyCache: true });
                }
                await applyPendingConversaFromSessionStorage();
                await applyDeepLinkedConversation();
            } else {
                console.warn('⚠️ UserId nao encontrado na tabela SAAS_Usuarios');
                redirectToLogin();
                return;
            }

            /* Mobile: mostrar lista de conversas ao carregar (viewport ≤768px) */
            const conversationsListEl = document.getElementById('conversationsList');
            if (conversationsListEl && window.innerWidth <= 768) {
                conversationsListEl.classList.add('show');
            }

            console.log('✅ Chat inicializado com sucesso!');
            console.log('📡 Realtime será ativado automaticamente ao carregar conversas');
        }

        /**
         * Abre o modal de salvar contato
         * @param {string} phone - Telefone do contato (ja preenchido)
         */
        async function openSaveContactModal(phone) {
            const modal = document.getElementById('saveContactModal');
            const phoneInput = document.getElementById('contactPhone');
            const nameInput = document.getElementById('contactName');
            const emailInput = document.getElementById('contactEmail');
            const titleEl = document.getElementById('saveContactModalTitle');
            
            if (!modal || !phoneInput || !nameInput) {
                console.error('❌ Elementos do modal nao encontrados');
                return;
            }
            
            let nomeAtual = '';
            let emailAtual = '';
            let telefoneAtual = phone ? cleanPhoneNumber(phone) : '';
            
            if (currentConversationId) {
                try {
                    const conversaIdNum = parseInt(currentConversationId);
                    if (!isNaN(conversaIdNum)) {
                        const { data: conversaData } = await supabase
                            .from('SAAS_Conversas_Agentes')
                            .select('contatoId, telefone, contato:SAAS_Contatos!contatoId(nome, telefone, email)')
                            .eq('id', conversaIdNum)
                            .single();
                        const n = conversaData?.contato?.nome != null ? String(conversaData.contato.nome).trim() : '';
                        if (n) nomeAtual = n;
                        if (conversaData?.contato?.email != null) emailAtual = String(conversaData.contato.email).trim();
                        else if (conversaData?.contatoId) {
                            const { data: ct } = await supabase
                                .from('SAAS_Contatos')
                                .select('nome, telefone, email')
                                .eq('id', conversaData.contatoId)
                                .maybeSingle();
                            if (ct?.nome != null) nomeAtual = String(ct.nome).trim();
                            if (ct?.telefone) telefoneAtual = cleanPhoneNumber(ct.telefone);
                            if (ct?.email != null) emailAtual = String(ct.email).trim();
                        }
                        if (!telefoneAtual && conversaData?.telefone) {
                            telefoneAtual = cleanPhoneNumber(conversaData.telefone);
                        }
                    }
                } catch (error) {
                    console.warn('⚠️ Erro ao buscar dados do contato:', error);
                }
            }
            
            phoneInput.value = telefoneAtual;
            phoneInput.readOnly = false;
            nameInput.value = nomeAtual;
            if (emailInput) emailInput.value = emailAtual;
            if (titleEl) titleEl.textContent = 'Editar contato';
            nameInput.focus();
            modal.classList.add('active');
        }

        /**
         * Fecha o modal de salvar contato
         */
        function closeSaveContactModal() {
            const modal = document.getElementById('saveContactModal');
            if (modal) {
                modal.classList.remove('active');
            }
        }

        /**
         * Salva nome e telefone em SAAS_Contatos (vincula contato à conversa se ainda nao houver contatoId).
         * @param {Event} event - Evento do formulário
         */
        async function saveContact(event) {
            event.preventDefault();
            
            const nameInput = document.getElementById('contactName');
            const phoneInput = document.getElementById('contactPhone');
            const emailInput = document.getElementById('contactEmail');
            
            if (!nameInput || !phoneInput) {
                console.error('❌ Campo do formulário nao encontrado');
                return;
            }
            
            const nome = nameInput.value.trim();
            const email = (emailInput && emailInput.value ? emailInput.value : '').trim();
            const phoneBuilt = normalizeContactPhoneFromFormInput(phoneInput.value);
            
            if (!nome) {
                showToast('Por favor, preencha o nome do contato.', 'error');
                return;
            }
            if (!phoneBuilt.ok) {
                showToast(phoneBuilt.message, 'error');
                return;
            }
            const telefoneJid = phoneBuilt.telefone;
            
            if (!currentConversationId) {
                showToast('Erro: nenhuma conversa selecionada.', 'error');
                return;
            }
            
            const { data: { session } } = await supabase.auth.getSession();
            if (!session || !session.access_token) {
                console.error('❌ Sem sessão/JWT - faça login novamente');
                showToast('Sem sessão/JWT - faça login novamente', 'error');
                return;
            }
            
            try {
                const conversaIdNum = parseInt(currentConversationId);
                if (isNaN(conversaIdNum)) {
                    showToast('Erro: ID da conversa inválido.', 'error');
                    return;
                }

                const { data: convRow, error: convErr } = await supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('contatoId, telefone, contaId')
                    .eq('id', conversaIdNum)
                    .single();

                if (convErr || !convRow) {
                    console.error('❌ Erro ao carregar conversa:', convErr);
                    showToast('Erro ao carregar conversa. Tente novamente.', 'error');
                    return;
                }

                let contatoId = convRow.contatoId;
                const telefoneAnterior = convRow.telefone || '';

                if (!contatoId && telefoneJid && convRow.contaId) {
                    const existing = await findExistingContactByPhoneForChat(convRow.contaId, telefoneJid, null);
                    if (existing?.id) {
                        contatoId = existing.id;
                        const { error: linkErr } = await supabase
                            .from('SAAS_Conversas_Agentes')
                            .update({ contatoId })
                            .eq('id', conversaIdNum);
                        if (linkErr) {
                            console.error('❌ Erro ao vincular contato:', linkErr);
                            showToast('Erro ao vincular contato à conversa.', 'error');
                            return;
                        }
                    }
                }

                if (!contatoId) {
                    if (!convRow.contaId) {
                        showToast('Conversa sem conta; nao é possível criar o contato.', 'error');
                        return;
                    }
                    const { data: inserted, error: insErr } = await supabase
                        .from('SAAS_Contatos')
                        .insert({
                            nome,
                            telefone: telefoneJid,
                            email: email || null,
                            tipo: 'contato',
                            contaId: convRow.contaId,
                            variaveis: {}
                        })
                        .select('id')
                        .single();
                    if (insErr) {
                        if (insErr.code === '23505') {
                            const { data: dup } = await supabase
                                .from('SAAS_Contatos')
                                .select('id')
                                .eq('contaId', convRow.contaId)
                                .eq('telefone', telefoneJid)
                                .maybeSingle();
                            if (!dup?.id) {
                                console.error('❌ Insert contato:', insErr);
                                showToast('Erro ao salvar contato. Tente novamente.', 'error');
                                return;
                            }
                            contatoId = dup.id;
                            const { error: linkDupErr } = await supabase
                                .from('SAAS_Conversas_Agentes')
                                .update({ contatoId })
                                .eq('id', conversaIdNum);
                            if (linkDupErr) {
                                console.error('❌ Erro ao vincular contato existente:', linkDupErr);
                                showToast('Erro ao vincular contato à conversa.', 'error');
                                return;
                            }
                        } else {
                            console.error('❌ Insert contato:', insErr);
                            showToast('Erro ao salvar contato. Tente novamente.', 'error');
                            return;
                        }
                    } else if (inserted?.id) {
                        contatoId = inserted.id;
                        const { error: linkErr } = await supabase
                            .from('SAAS_Conversas_Agentes')
                            .update({ contatoId })
                            .eq('id', conversaIdNum);
                        if (linkErr) {
                            console.error('❌ Erro ao vincular novo contato:', linkErr);
                            showToast('Contato criado, mas falhou ao vincular à conversa.', 'error');
                            return;
                        }
                    } else {
                        showToast('Erro ao criar contato.', 'error');
                        return;
                    }
                }

                if (!contatoId) {
                    showToast('Nao foi possível identificar o contato.', 'error');
                    return;
                }

                const duplicado = await findExistingContactByPhoneForChat(convRow.contaId, telefoneJid, contatoId);
                if (duplicado?.id) {
                    showToast('Já existe outro contato com este telefone.', 'error');
                    return;
                }

                const { error: upErr } = await supabase
                    .from('SAAS_Contatos')
                    .update({ nome, telefone: telefoneJid, email: email || null })
                    .eq('id', contatoId)
                    .eq('contaId', convRow.contaId);

                if (upErr) {
                    console.error('❌ Erro ao salvar contato:', upErr);
                    if (upErr.code === '23505') {
                        showToast('Já existe outro contato com este telefone.', 'error');
                    } else {
                        showToast('Erro ao salvar contato. Tente novamente.', 'error');
                    }
                    return;
                }

                if (phoneDigitsForCompare(telefoneJid) !== phoneDigitsForCompare(telefoneAnterior)) {
                    const { error: convPhoneErr } = await supabase
                        .from('SAAS_Conversas_Agentes')
                        .update({ telefone: telefoneJid })
                        .eq('id', conversaIdNum);
                    if (convPhoneErr) {
                        console.error('❌ Erro ao atualizar telefone da conversa:', convPhoneErr);
                        showToast('Contato salvo, mas falhou ao atualizar o telefone da conversa.', 'error');
                        return;
                    }
                }

                currentConversationContatoId = contatoId;
                currentConversationPhone = telefoneJid.replace(/'/g, "\\'");
                currentConversationSavedContactName = nome;
                void populateContactDetailsSidePanelExtras();

                const chatHeaderName = document.querySelector('.chat-header-name');
                if (chatHeaderName) chatHeaderName.textContent = nome;
                currentContactName = nome;

                const phoneDisplay = cleanPhoneNumber(telefoneJid);
                const contactDetailsPhone = document.querySelector('.contact-details-phone');
                const contactDetailsName = document.querySelector('.contact-details-name');
                const hasRealNameSaved = !!(nome && nome.trim());
                if (contactDetailsPhone && hasRealNameSaved) contactDetailsPhone.textContent = nome;
                if (contactDetailsPhone && !hasRealNameSaved) contactDetailsPhone.innerHTML = buildContactDetailsPhoneLineHtml(phoneDisplay, currentConversationValidado);
                if (contactDetailsName && hasRealNameSaved) contactDetailsName.innerHTML = buildContactDetailsPhoneLineHtml(phoneDisplay, currentConversationValidado);

                const detailsContactBtn = document.querySelector('.contact-details-action-btn[title="Editar contato"]');
                if (detailsContactBtn) {
                    detailsContactBtn.setAttribute('onclick', "window.closeContactDetailsPanel(); if(window.openSaveContactModal) window.openSaveContactModal('" + currentConversationPhone.replace(/'/g, "\\'") + "');");
                }

                const conversationItem = document.querySelector(`[data-conversation-id="${currentConversationId}"]`);
                if (conversationItem) {
                    const conversationName = conversationItem.querySelector('.conversation-name');
                    if (conversationName) conversationName.textContent = nome;
                }

                await loadConversations();

                closeSaveContactModal();
                showToast('Contato atualizado com sucesso!', 'success');
            } catch (error) {
                console.error('❌ Erro ao salvar contato:', error);
                showToast('Erro ao salvar contato. Tente novamente.', 'error');
            }
        }

        /** Cache de contatos para o modal "Nova conversa" */
        let newConvContactsCache = [];
        let newConvSelectedContact = null;
        let newConvMode = 'existing';
        let newConvSearchTimer = null;
        let newConvSearchRequestId = 0;

        function normalizeTelefoneToWhatsappJid(raw) {
            const t = String(raw || '').trim();
            if (!t) return '';
            if (t.toLowerCase().includes('@')) {
                return t.replace(/\s/g, '');
            }
            const digits = t.replace(/\D/g, '');
            if (!digits) return '';
            return digits + '@s.whatsapp.net';
        }

        function phoneDigitsForCompare(telefone) {
            return String(cleanPhoneNumber(telefone)).replace(/\D/g, '');
        }

        function normalizeContactPhoneFromFormInput(raw) {
            const jid = normalizeTelefoneToWhatsappJid(raw);
            if (!jid) return { ok: false, message: 'Informe o telefone.' };
            const digits = phoneDigitsForCompare(jid);
            if (digits.length < 8) return { ok: false, message: 'Telefone inválido.' };
            return { ok: true, telefone: jid };
        }

        function isBrTelefoneFixoDigits(digits) {
            const d = String(digits || '').replace(/\D/g, '');
            if (!d) return false;
            if (d.startsWith('55') && d.length === 12) {
                const localFirst = d.charAt(4);
                return localFirst >= '2' && localFirst <= '5';
            }
            if (d.length === 10) {
                const localFirst = d.charAt(2);
                return localFirst >= '2' && localFirst <= '5';
            }
            return false;
        }

        function buildTelefoneVariantes(telefone) {
            const base = (telefone || '').replace(/\D/g, '');
            if (!base) return [];
            const variantes = new Set([base]);
            if (base.startsWith('55')) {
                if (base.length === 12 && !isBrTelefoneFixoDigits(base)) {
                    variantes.add(base.slice(0, 4) + '9' + base.slice(4));
                } else if (base.length === 13 && base[4] === '9') {
                    const semNove = base.slice(0, 4) + base.slice(5);
                    if (!isBrTelefoneFixoDigits(semNove)) variantes.add(semNove);
                }
            }
            return Array.from(variantes);
        }

        function normalizeTelefoneForCompare(telefone) {
            const raw = String(telefone || '').replace(/@s\.whatsapp\.net$/i, '').trim();
            return raw.replace(/\D/g, '');
        }

        function getTelefoneDbLookupValues(telefone) {
            const digits = normalizeTelefoneForCompare(telefone);
            const keys = new Set();
            const raw = String(telefone || '').trim();
            if (raw) keys.add(raw);
            if (!digits) return Array.from(keys);
            buildTelefoneVariantes(digits).forEach(function (v) {
                keys.add(v);
                keys.add(v + '@s.whatsapp.net');
            });
            return Array.from(keys);
        }

        function phonesAreEquivalent(telefoneA, telefoneB) {
            const setA = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneA)));
            if (!setA.size) return false;
            return buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneB)).some(function (v) { return setA.has(v); });
        }

        async function getConnectedConexaoForVerifyChat() {
            let contaId = currentUserId;
            if (!contaId) {
                try { contaId = await getUserIdFromAuth(); } catch (e) { if (e.message === 'STATUS_BLOQUEADO') return { conn: null, reason: 'no_connection' }; throw e; }
            }
            if (!contaId) return { conn: null, reason: 'no_connection' };
            const { data, error } = await supabase
                .from('SAAS_Conexões')
                .select('id, instanceName, NomeConexao, Apikey, apiOficial, "provedorApi", "urlApi"')
                .eq('contaId', contaId);
            if (error || !data || !data.length) return { conn: null, reason: 'no_connection' };

            const qrConns = data.filter(function (cx) { return !isApiOficialTruthy(cx.apiOficial); });
            const apiOficialConns = data.filter(function (cx) { return isApiOficialTruthy(cx.apiOficial); });

            for (const cx of qrConns) {
                const instanceName = String(cx.instanceName || '').trim();
                const apikey = cx.Apikey || '';
                if (!instanceName || !apikey) continue;
                try {
                    const conexao = {
                        instanceName,
                        apikey,
                        Apikey: apikey,
                        provedorApi: cx.provedorApi || null,
                        urlApi: cx.urlApi || null
                    };
                    let statusData;
                    if (window.HubLabelApi) {
                        statusData = await window.HubLabelApi.connectionState(conexao, instanceName);
                    } else {
                        const resp = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(instanceName), {
                            method: 'GET',
                            headers: { apikey }
                        });
                        if (!resp.ok) continue;
                        statusData = await resp.json();
                    }
                    const open = window.HubLabelApi && typeof window.HubLabelApi.isOpenState === 'function'
                        ? window.HubLabelApi.isOpenState(statusData)
                        : !!(statusData && statusData.instance && statusData.instance.state === 'open');
                    if (open) {
                        return {
                            conn: {
                                instanceName,
                                apikey,
                                Apikey: apikey,
                                provedorApi: conexao.provedorApi,
                                urlApi: conexao.urlApi
                            },
                            reason: 'ok'
                        };
                    }
                } catch (e) {}
            }
            if (apiOficialConns.length && qrConns.length === 0) {
                return { conn: null, reason: 'api_oficial_only' };
            }
            return { conn: null, reason: 'no_connection' };
        }

        async function verifyWhatsappNumberForContatoChat(telefone, options) {
            const forCreate = !!(options && options.forCreate);
            const phoneForApi = normalizeTelefoneForCompare(telefone);
            if (!phoneForApi) return { ok: false, reason: 'invalid_phone', message: 'Telefone inválido para verificação.' };
            const inspect = await getConnectedConexaoForVerifyChat();
            const conn = inspect && inspect.conn;
            if (!conn) {
                const jid = phoneForApi.indexOf('@') !== -1 ? phoneForApi : (phoneForApi + '@s.whatsapp.net');
                const reason = (inspect && inspect.reason) || 'no_connection';
                return {
                    ok: true,
                    skipped: true,
                    reason: reason,
                    jid: jid,
                    phoneForApi: phoneForApi,
                    validado: false,
                    message: 'Sem WhatsApp de QR code conectado para validar o número. A conversa será iniciada mesmo assim.'
                };
            }
            try {
                let list = [];
                if (window.HubLabelApi && typeof window.HubLabelApi.checkWhatsAppNumbers === 'function') {
                    list = await window.HubLabelApi.checkWhatsAppNumbers(conn, [phoneForApi]);
                } else {
                    const response = await fetch('__HUB_EVOLUTION_URL__/chat/whatsappNumbers/' + encodeURIComponent(conn.instanceName), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', apikey: conn.apikey },
                        body: JSON.stringify({ numbers: [phoneForApi] })
                    });
                    if (!response.ok) {
                        const errText = await response.text();
                        throw new Error(errText || ('HTTP ' + response.status));
                    }
                    const responseData = await response.json();
                    list = Array.isArray(responseData) ? responseData : [];
                }
                const apiResult = list.find(function (item) {
                    return phonesAreEquivalent(phoneForApi, item.jid || item.number || '');
                }) || list[0];
                if (!apiResult || apiResult.exists !== true) {
                    return {
                        ok: false,
                        reason: 'not_whatsapp',
                        message: forCreate ? 'Número inexistente no WhatsApp.' : 'Número não validado no WhatsApp.'
                    };
                }
                const jid = String(apiResult.jid || '').trim();
                if (!jid) return { ok: false, reason: 'bad_response', message: 'Resposta inválida ao verificar o número.' };
                return { ok: true, jid, phoneForApi, validado: true };
            } catch (e) {
                return { ok: false, reason: 'error', message: 'Erro ao verificar número: ' + ((e && e.message) || 'erro') };
            }
        }

        async function resolveContatoMergePairChat(contaId, idA, idB) {
            const ids = [Number(idA), Number(idB)].filter(function (n) { return Number.isFinite(n) && n > 0; });
            if (ids.length < 2) return { keepId: idA, removeId: idB };
            const { data, error } = await supabase.from('SAAS_Contatos').select('id, created_at').eq('contaId', contaId).in('id', ids);
            if (error || !data || data.length < 2) return { keepId: idA, removeId: idB };
            const rows = data.slice().sort(function (a, b) {
                const ta = a.created_at ? new Date(a.created_at).getTime() : 0;
                const tb = b.created_at ? new Date(b.created_at).getTime() : 0;
                if (ta !== tb) return ta - tb;
                return Number(a.id) - Number(b.id);
            });
            return { keepId: rows[0].id, removeId: rows[rows.length - 1].id };
        }

        async function mergeContatosDuplicadosChat(contaId, keepId, removeId, patchKeep) {
            if (!contaId || !keepId || !removeId || Number(keepId) === Number(removeId)) return keepId;
            const { data: rows, error: loadErr } = await supabase
                .from('SAAS_Contatos')
                .select('id, nome, telefone, email, fotoPerfil, variaveis, validado, created_at')
                .eq('contaId', contaId)
                .in('id', [keepId, removeId]);
            if (loadErr) throw loadErr;
            const keepRow = (rows || []).find(function (r) { return Number(r.id) === Number(keepId); });
            const removeRow = (rows || []).find(function (r) { return Number(r.id) === Number(removeId); });
            if (!keepRow || !removeRow) throw new Error('Contatos para mesclar não encontrados.');
            const keepVars = (keepRow.variaveis && typeof keepRow.variaveis === 'object') ? keepRow.variaveis : {};
            const removeVars = (removeRow.variaveis && typeof removeRow.variaveis === 'object') ? removeRow.variaveis : {};
            const patch = patchKeep || {};
            const mergedTelefone = patch.telefone || keepRow.telefone || removeRow.telefone;
            await supabase.from('SAAS_Contatos').update({
                nome: (keepRow.nome || '').trim() || removeRow.nome || null,
                email: (keepRow.email || '').trim() || removeRow.email || null,
                fotoPerfil: (keepRow.fotoPerfil || '').trim() || removeRow.fotoPerfil || null,
                validado: patch.validado === true || keepRow.validado === true || removeRow.validado === true,
                variaveis: Object.assign({}, removeVars, keepVars)
            }).eq('id', keepId).eq('contaId', contaId);
            const [{ data: etKeep }, { data: etRemove }] = await Promise.all([
                supabase.from('SAAS_Contatos_Etiquetas').select('etiquetaId').eq('contatoId', keepId).eq('contaId', contaId),
                supabase.from('SAAS_Contatos_Etiquetas').select('etiquetaId').eq('contatoId', removeId).eq('contaId', contaId)
            ]);
            const keepEtSet = new Set((etKeep || []).map(function (r) { return Number(r.etiquetaId); }));
            const etInsert = (etRemove || []).map(function (r) { return Number(r.etiquetaId); }).filter(function (eid) {
                return Number.isFinite(eid) && !keepEtSet.has(eid);
            }).map(function (eid) { return { contatoId: keepId, etiquetaId: eid, contaId }; });
            if (etInsert.length) {
                const { error: etInsErr } = await supabase.from('SAAS_Contatos_Etiquetas').insert(etInsert);
                if (etInsErr && etInsErr.code !== '23505') throw etInsErr;
            }
            const [{ data: valsKeep }, { data: valsRemove }] = await Promise.all([
                supabase.from('SAAS_Valores_Campos_Personalizados').select('id, idCampo, valor').eq('idContato', keepId).eq('contaId', contaId),
                supabase.from('SAAS_Valores_Campos_Personalizados').select('id, idCampo, valor').eq('idContato', removeId).eq('contaId', contaId)
            ]);
            const keepCampoMap = new Map((valsKeep || []).map(function (v) { return [Number(v.idCampo), v]; }));
            for (const vr of (valsRemove || [])) {
                const campoId = Number(vr.idCampo);
                const vk = keepCampoMap.get(campoId);
                const vrVal = vr.valor == null ? '' : String(vr.valor).trim();
                const vkVal = vk && vk.valor != null ? String(vk.valor).trim() : '';
                if (!vk) {
                    await supabase.from('SAAS_Valores_Campos_Personalizados').update({ idContato: keepId }).eq('id', vr.id).eq('contaId', contaId);
                } else if (!vkVal && vrVal) {
                    await supabase.from('SAAS_Valores_Campos_Personalizados').update({ valor: vr.valor }).eq('id', vk.id).eq('contaId', contaId);
                    await supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', vr.id).eq('contaId', contaId);
                } else {
                    await supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('id', vr.id).eq('contaId', contaId);
                }
            }
            const [{ data: convKeep }, { data: convRemove }] = await Promise.all([
                supabase.from('SAAS_Conversas_Agentes').select('id, idConexao').eq('contatoId', keepId).eq('contaId', contaId),
                supabase.from('SAAS_Conversas_Agentes').select('id, idConexao').eq('contatoId', removeId).eq('contaId', contaId)
            ]);
            const keepConexoes = new Set((convKeep || []).map(function (c) { return Number(c.idConexao); }));
            for (const conv of (convRemove || [])) {
                const cx = Number(conv.idConexao);
                if (keepConexoes.has(cx)) await supabase.from('SAAS_Conversas_Agentes').delete().eq('id', conv.id);
                else {
                    await supabase.from('SAAS_Conversas_Agentes').update({ contatoId: keepId, telefone: mergedTelefone }).eq('id', conv.id);
                    keepConexoes.add(cx);
                }
            }
            const [{ data: cardsKeep }, { data: cardsRemove }] = await Promise.all([
                supabase.from('SAAS_Cards_Quadros').select('id, quadroId').eq('contatoId', keepId),
                supabase.from('SAAS_Cards_Quadros').select('id, quadroId').eq('contatoId', removeId)
            ]);
            const keepQuadros = new Set((cardsKeep || []).map(function (c) { return Number(c.quadroId); }));
            for (const card of (cardsRemove || [])) {
                const qid = Number(card.quadroId);
                if (keepQuadros.has(qid)) await supabase.from('SAAS_Cards_Quadros').delete().eq('id', card.id);
                else {
                    await supabase.from('SAAS_Cards_Quadros').update({ contatoId: keepId }).eq('id', card.id);
                    keepQuadros.add(qid);
                }
            }
            await supabase.from('SAAS_Contatos_Etiquetas').delete().eq('contatoId', removeId).eq('contaId', contaId);
            await supabase.from('SAAS_Valores_Campos_Personalizados').delete().eq('idContato', removeId).eq('contaId', contaId);
            await supabase.from('SAAS_Contatos').delete().eq('id', removeId).eq('contaId', contaId);
            if (mergedTelefone) {
                await supabase.from('SAAS_Contatos').update({ telefone: mergedTelefone }).eq('id', keepId).eq('contaId', contaId);
            }
            return keepId;
        }

        async function persistValidatedContactPhoneChat(contaId, contatoId, verifiedJid) {
            let finalId = Number(contatoId);
            const duplicado = await findExistingContactByPhoneForChat(contaId, verifiedJid, finalId);
            if (duplicado?.id && Number(duplicado.id) !== finalId) {
                const pair = await resolveContatoMergePairChat(contaId, duplicado.id, finalId);
                finalId = await mergeContatosDuplicadosChat(contaId, pair.keepId, pair.removeId, { telefone: verifiedJid, validado: true });
                return { keepId: finalId, merged: true, removeId: pair.removeId };
            }
            const { error } = await supabase.from('SAAS_Contatos').update({ telefone: verifiedJid, validado: true }).eq('id', finalId).eq('contaId', contaId);
            if (error) {
                const errMsg = String(error.message || '');
                if (error.code === '23505' || errMsg.includes('Contato duplicado')) {
                    const dup = await findExistingContactByPhoneForChat(contaId, verifiedJid, finalId);
                    if (dup?.id) {
                        const pair = await resolveContatoMergePairChat(contaId, dup.id, finalId);
                        finalId = await mergeContatosDuplicadosChat(contaId, pair.keepId, pair.removeId, { telefone: verifiedJid, validado: true });
                        return { keepId: finalId, merged: true, removeId: pair.removeId };
                    }
                }
                throw error;
            }
            return { keepId: finalId, merged: false };
        }

        async function conversationHasMessages(conversaIdNum) {
            const { count, error } = await supabase
                .from('SAAS_Mensagens')
                .select('id', { count: 'exact', head: true })
                .eq('conversaId', conversaIdNum);
            if (error) return false;
            return (count || 0) > 0;
        }

        function buildContactDetailsPhoneLineHtml(phoneText, validado) {
            const phone = escapeHtml(phoneText || '—');
            if (validado !== true) return phone;
            const checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            return '<span class="contact-details-phone-inline">' +
                '<span>' + phone + '</span>' +
                '<span class="contact-details-validated-badge" title="Número validado no WhatsApp">' + checkSvg + '</span>' +
                '</span>';
        }

        function syncConversationPhoneDisplayInChat(telefoneJid) {
            if (!telefoneJid) return;
            const telefoneStr = String(telefoneJid).trim();
            currentConversationPhone = telefoneStr.replace(/'/g, "\\'");
            const phoneDisplay = cleanPhoneNumber(telefoneStr) || telefoneStr.replace(/@s\.whatsapp\.net/gi, '').trim() || '—';
            const hasRealName = !!(currentConversationSavedContactName && currentConversationSavedContactName.trim());
            const validado = currentConversationValidado === true;
            const detailsPhoneEl = document.querySelector('.contact-details-phone');
            const detailsNameEl = document.querySelector('.contact-details-name');
            if (detailsPhoneEl && !hasRealName) detailsPhoneEl.innerHTML = buildContactDetailsPhoneLineHtml(phoneDisplay, validado);
            if (detailsNameEl && hasRealName) detailsNameEl.innerHTML = buildContactDetailsPhoneLineHtml(phoneDisplay, validado);
            const editBtn = document.querySelector('.contact-details-action-btn[title="Editar contato"]');
            if (editBtn) {
                editBtn.setAttribute('onclick', "window.closeContactDetailsPanel(); if(window.openSaveContactModal) window.openSaveContactModal('" + currentConversationPhone.replace(/'/g, "\\'") + "');");
            }
        }

        async function fetchFreshContatoTelefoneForChat(contaId, contatoId) {
            if (!contaId || contatoId == null) return null;
            const { data, error } = await supabase
                .from('SAAS_Contatos')
                .select('id, nome, telefone, validado, fotoPerfil')
                .eq('id', contatoId)
                .eq('contaId', contaId)
                .maybeSingle();
            if (error || !data) return null;
            return data;
        }

        async function ensureContactPhoneValidatedChat(contaId, opts) {
            const options = opts || {};
            const invalidMsg = options.invalidMessage || 'Não é possível iniciar a conversa pois o contato não é válido.';
            let contatoId = options.contatoId != null ? Number(options.contatoId) : null;
            let telefone = String(options.telefone || '').trim();
            if (contatoId) {
                const { data: ct } = await supabase.from('SAAS_Contatos').select('id, telefone, validado').eq('id', contatoId).eq('contaId', contaId).maybeSingle();
                if (ct) {
                    if (ct.validado === true) {
                        return { ok: true, contatoId: ct.id, telefoneJid: ct.telefone || telefone, merged: false };
                    }
                    if (ct.telefone) telefone = ct.telefone;
                }
            } else if (currentConversationValidado === true && telefone) {
                return { ok: true, contatoId: null, telefoneJid: telefone, merged: false };
            }
            if (!telefone) {
                return { ok: false, message: 'Contato sem telefone para validar.', toastType: 'error' };
            }
            showToast('Verificando número no WhatsApp...', 'info');
            const verification = await verifyWhatsappNumberForContatoChat(telefone);
            if (!verification.ok) {
                if (verification.reason === 'not_whatsapp' || verification.reason === 'invalid_phone' || verification.reason === 'bad_response') {
                    return { ok: false, message: invalidMsg, toastType: 'error' };
                }
                return {
                    ok: false,
                    message: verification.message,
                    toastType: (verification.reason === 'no_connection' || verification.reason === 'api_oficial_only') ? 'info' : 'error'
                };
            }
            if (verification.skipped) {
                showToast(verification.message || 'Número não validado. A conversa será iniciada mesmo assim.', 'info');
                const jidSkip = verification.jid || telefone;
                return {
                    ok: true,
                    contatoId: contatoId || null,
                    telefoneJid: jidSkip,
                    merged: false,
                    skipped: true,
                    validado: false
                };
            }
            const verifiedJid = verification.jid;
            let keepId = contatoId;
            let merged = false;
            if (keepId) {
                const result = await persistValidatedContactPhoneChat(contaId, keepId, verifiedJid);
                keepId = result.keepId;
                merged = result.merged === true;
            } else {
                const existing = await findExistingContactByPhoneForChat(contaId, verifiedJid, null);
                if (existing?.id) {
                    keepId = existing.id;
                    const result = await persistValidatedContactPhoneChat(contaId, keepId, verifiedJid);
                    keepId = result.keepId;
                    merged = result.merged === true;
                }
            }
            if (options.conversaId && keepId) {
                await supabase.from('SAAS_Conversas_Agentes').update({ contatoId: keepId, telefone: verifiedJid }).eq('id', options.conversaId).eq('contaId', contaId);
            } else if (options.conversaId) {
                await supabase.from('SAAS_Conversas_Agentes').update({ telefone: verifiedJid }).eq('id', options.conversaId).eq('contaId', contaId);
            }
            currentConversationContatoId = keepId || currentConversationContatoId;
            currentConversationValidado = true;
            return { ok: true, contatoId: keepId, telefoneJid: verifiedJid, merged: merged, skipped: false, validado: true };
        }

        async function findExistingContactByPhoneForChat(contaId, telefoneJid, ignoreContatoId) {
            const lookupValues = getTelefoneDbLookupValues(telefoneJid);
            if (!contaId || !lookupValues.length) return null;
            let directQuery = supabase
                .from('SAAS_Contatos')
                .select('id, telefone, created_at')
                .eq('contaId', contaId)
                .eq('tipo', 'contato')
                .in('telefone', lookupValues)
                .order('created_at', { ascending: true })
                .limit(20);
            if (ignoreContatoId != null) directQuery = directQuery.neq('id', ignoreContatoId);
            const { data: directRows, error: directErr } = await directQuery;
            if (!directErr && directRows && directRows.length) {
                const targetVariantes = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneJid)));
                for (const row of directRows) {
                    const existingVariantes = buildTelefoneVariantes(normalizeTelefoneForCompare(row.telefone));
                    if (existingVariantes.some(function (v) { return targetVariantes.has(v); })) return row;
                }
                return directRows[0];
            }
            let query = supabase.from('SAAS_Contatos').select('id, telefone, created_at').eq('contaId', contaId).eq('tipo', 'contato').limit(5000);
            if (ignoreContatoId != null) query = query.neq('id', ignoreContatoId);
            const { data, error } = await query;
            if (error) return null;
            const targetVariantes = new Set(buildTelefoneVariantes(normalizeTelefoneForCompare(telefoneJid)));
            for (const row of (data || [])) {
                const existingVariantes = buildTelefoneVariantes(normalizeTelefoneForCompare(row.telefone));
                if (existingVariantes.some(function (v) { return targetVariantes.has(v); })) return row;
            }
            return null;
        }

        function fillNewConvConexaoSelect() {
            const sel = document.getElementById('newConvConexaoSelect');
            if (!sel) return;
            const opts = (userConnectionsCache || []).map(c => {
                const name = (c.NomeConexao || c.instanceName || 'Conexao ' + c.id) || ('Conexao ' + c.id);
                return `<option value="${c.id}">${escapeHtml(name)}</option>`;
            }).join('');
            sel.innerHTML = '<option value="">Selecione a conexao</option>' + opts;
            let def = currentConversationsConexaoIds.length === 1 ? currentConversationsConexaoIds[0] : null;
            if (def != null && [...sel.options].some(o => o.value === String(def))) {
                sel.value = String(def);
            } else if (userConnectionsCache && userConnectionsCache.length === 1) {
                sel.value = String(userConnectionsCache[0].id);
            }
        }

        function setNewConversationMode(mode) {
            newConvMode = mode === 'new' ? 'new' : 'existing';
            document.querySelectorAll('.new-conv-tab').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-mode') === newConvMode);
            });
            const pEx = document.getElementById('newConvPanelExisting');
            const pNw = document.getElementById('newConvPanelNew');
            if (pEx) pEx.hidden = newConvMode !== 'existing';
            if (pNw) pNw.hidden = newConvMode !== 'new';
        }

        function normalizeBuscaTextoContato(s) {
            return String(s ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
        }

        function highlightTextoBuscaContato(texto, termo) {
            const t = String(texto ?? '');
            const q = String(termo ?? '').trim();
            if (!q) return escapeHtml(t);

            const qNorm = normalizeBuscaTextoContato(q);
            if (!qNorm) return escapeHtml(t);

            const tLower = t.toLowerCase();
            let textNorm = '';
            const origAt = [];
            for (let i = 0; i < t.length; i++) {
                const decomposed = tLower[i].normalize('NFD');
                for (let j = 0; j < decomposed.length; j++) {
                    const ch = decomposed[j];
                    if (/\p{M}/u.test(ch)) continue;
                    textNorm += ch;
                    origAt.push(i);
                }
            }

            if (!textNorm.includes(qNorm)) return escapeHtml(t);

            const highlight = new Array(t.length).fill(false);
            let pos = 0;
            while (pos <= textNorm.length - qNorm.length) {
                const idx = textNorm.indexOf(qNorm, pos);
                if (idx === -1) break;
                for (let k = idx; k < idx + qNorm.length; k++) {
                    highlight[origAt[k]] = true;
                }
                pos = idx + 1;
            }

            let result = '';
            let i = 0;
            while (i < t.length) {
                if (!highlight[i]) {
                    result += escapeHtml(t[i]);
                    i++;
                    continue;
                }
                let j = i;
                while (j < t.length && highlight[j]) j++;
                result += '<span class="contato-search-highlight">' + escapeHtml(t.slice(i, j)) + '</span>';
                i = j;
            }
            return result;
        }

        function highlightTelefoneBuscaContato(displayTel, termo) {
            const t = String(displayTel ?? '');
            const q = String(termo ?? '').trim();
            if (!q) return escapeHtml(t);

            const textHighlighted = highlightTextoBuscaContato(t, q);
            if (textHighlighted.includes('contato-search-highlight')) return textHighlighted;

            const qDig = q.replace(/\D/g, '');
            if (!qDig) return escapeHtml(t);

            const tDig = t.replace(/\D/g, '');
            const matchStart = tDig.indexOf(qDig);
            if (matchStart === -1) return escapeHtml(t);

            const matchEnd = matchStart + qDig.length;
            let digCount = 0;
            let result = '';
            let inMatch = false;

            for (let i = 0; i < t.length; i++) {
                const ch = t[i];
                if (/\d/.test(ch)) {
                    const isMatch = digCount >= matchStart && digCount < matchEnd;
                    if (isMatch && !inMatch) {
                        result += '<span class="contato-search-highlight">';
                        inMatch = true;
                    } else if (!isMatch && inMatch) {
                        result += '</span>';
                        inMatch = false;
                    }
                    result += escapeHtml(ch);
                    digCount++;
                } else {
                    result += escapeHtml(ch);
                }
            }
            if (inMatch) result += '</span>';
            return result;
        }

        function telefoneDigitosNovaConv(c) {
            return String(c.telefone || '').replace(/@s\.whatsapp\.net$/i, '').replace(/\D/g, '');
        }

        function contatoIniciaComBuscaNovaConv(c, termo, termoDig) {
            const q = normalizeBuscaTextoContato(termo);
            if (q) {
                const nomeNorm = normalizeBuscaTextoContato(c.nome);
                if (nomeNorm.startsWith(q)) return true;
                const telNorm = normalizeBuscaTextoContato(c.telefone);
                if (telNorm.startsWith(q)) return true;
            }
            if (termoDig) {
                const digitos = telefoneDigitosNovaConv(c);
                if (digitos.startsWith(termoDig)) return true;
            }
            return false;
        }

        function ordenarContatosBuscaNovaConv(rows, filterText) {
            const termo = (filterText || '').trim();
            const termoLower = termo.toLowerCase();
            const termoDig = termo.replace(/\D/g, '');
            const nomeOrdenacao = (c) => (c.nome && String(c.nome).trim()) || 'Sem nome';
            if (!termo && !termoDig) {
                return rows.slice().sort((a, b) =>
                    nomeOrdenacao(a).localeCompare(nomeOrdenacao(b), 'pt-BR', { sensitivity: 'base' })
                );
            }
            return rows.slice().sort((a, b) => {
                const aStarts = contatoIniciaComBuscaNovaConv(a, termoLower, termoDig) ? 0 : 1;
                const bStarts = contatoIniciaComBuscaNovaConv(b, termoLower, termoDig) ? 0 : 1;
                if (aStarts !== bStarts) return aStarts - bStarts;
                return nomeOrdenacao(a).localeCompare(nomeOrdenacao(b), 'pt-BR', { sensitivity: 'base' });
            });
        }

        async function fetchNewConvContacts(contaId, filterText) {
            let qry = supabase
                .from('SAAS_Contatos')
                .select('id, nome, telefone, validado')
                .eq('contaId', contaId)
                .eq('tipo', 'contato')
                .not('telefone', 'is', null)
                .neq('telefone', '');

            const raw = String(filterText || '').trim();
            if (raw) {
                const term = raw.toLowerCase();
                const termDigits = raw.replace(/\D/g, '');
                const orParts = [];
                const seen = new Set();
                const add = (p) => {
                    if (!seen.has(p)) {
                        seen.add(p);
                        orParts.push(p);
                    }
                };
                if (term.length > 0) {
                    const e = escapeForPostgrestIlike(term);
                    add(`nome.ilike.%${e}%`);
                    add(`telefone.ilike.%${e}%`);
                }
                if (termDigits.length > 0) {
                    const ed = escapeForPostgrestIlike(termDigits);
                    add(`telefone.ilike.%${ed}%`);
                }
                if (orParts.length > 0) {
                    qry = qry.or(orParts.join(','));
                }
            }

            return await qry
                .order('nome', { ascending: true, nullsFirst: false })
                .limit(250);
        }

        async function loadNewConvContactsList(filterText) {
            const wrap = document.getElementById('newConvContactsList');
            const termo = String(filterText || '').trim();
            if (wrap) {
                wrap.innerHTML = '<div class="new-conv-contacts-empty new-conv-contacts-loading">' +
                    '<span class="new-conv-inline-spinner" aria-hidden="true"></span>' +
                    '<span>' + (termo ? 'Buscando contatos...' : 'Carregando contatos...') + '</span>' +
                    '</div>';
            }

            const requestId = ++newConvSearchRequestId;
            try {
                const contaId = currentUserId || await getUserIdFromAuth();
                if (!contaId) {
                    newConvContactsCache = [];
                    renderNewConvContactsList(termo);
                    return;
                }
                const { data, error } = await fetchNewConvContacts(contaId, termo);
                if (requestId !== newConvSearchRequestId) return;
                if (error) {
                    console.warn('Contatos para nova conversa:', error);
                    newConvContactsCache = [];
                } else {
                    newConvContactsCache = data || [];
                }
                renderNewConvContactsList(termo);
            } catch (e) {
                if (requestId !== newConvSearchRequestId) return;
                if (e && e.message === 'STATUS_BLOQUEADO') return;
                console.error('loadNewConvContactsList:', e);
                newConvContactsCache = [];
                renderNewConvContactsList(termo);
            }
        }

        function renderNewConvContactsList(filterText) {
            const wrap = document.getElementById('newConvContactsList');
            if (!wrap) return;
            const filtrados = newConvContactsCache.filter(c => {
                const tel = c.telefone != null ? String(c.telefone).trim() : '';
                return !!tel;
            });
            const rows = ordenarContatosBuscaNovaConv(filtrados, filterText).slice(0, 250);
            if (!rows.length) {
                wrap.innerHTML = '<div class="new-conv-contacts-empty">Nenhum contato com telefone. Ajuste a busca ou use &quot;Novo numero&quot;.</div>';
                return;
            }
            const qRaw = (filterText || '').trim();
            wrap.innerHTML = rows.map(c => {
                const nomeRaw = (c.nome && String(c.nome).trim()) || 'Sem nome';
                const telRaw = cleanPhoneNumber(c.telefone);
                const nome = qRaw ? highlightTextoBuscaContato(nomeRaw, qRaw) : escapeHtml(nomeRaw);
                const telDisp = qRaw ? highlightTelefoneBuscaContato(telRaw, qRaw) : escapeHtml(telRaw);
                return `<button type="button" class="new-conv-contact-row" data-contact-id="${c.id}"><span class="new-conv-contact-name">${nome}</span><span class="new-conv-contact-phone">${telDisp}</span></button>`;
            }).join('');
            wrap.querySelectorAll('.new-conv-contact-row').forEach(btn => {
                btn.addEventListener('click', () => {
                    wrap.querySelectorAll('.new-conv-contact-row').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                    const id = parseInt(btn.getAttribute('data-contact-id'), 10);
                    const c = newConvContactsCache.find(x => Number(x.id) === id);
                    if (!c) return;
                    newConvSelectedContact = {
                        id: c.id,
                        telefone: c.telefone,
                        nome: (c.nome && String(c.nome).trim()) || cleanPhoneNumber(c.telefone) || 'Contato',
                        validado: c.validado === true
                    };
                    const hint = document.getElementById('newConvSelectedHint');
                    if (hint) hint.textContent = 'Selecionado: ' + newConvSelectedContact.nome;
                });
            });
        }

        function setNewChatBtnLoading(on) {
            const btn = document.getElementById('conversationsNewChatBtn');
            if (!btn) return;
            btn.classList.toggle('is-loading', !!on);
            btn.disabled = !!on;
            btn.setAttribute('aria-busy', on ? 'true' : 'false');
        }

        function setNewConvSubmitBusy(btn, busy, idleLabel) {
            if (!btn) return;
            btn.disabled = !!busy;
            btn.classList.toggle('btn-delete-loading', !!busy);
            btn.setAttribute('aria-busy', busy ? 'true' : 'false');
            if (busy) {
                if (!btn.dataset.idleHtml) btn.dataset.idleHtml = btn.innerHTML;
                btn.innerHTML = '<span class="delete-btn-spinner" aria-hidden="true"></span><span>Carregando…</span>';
            } else if (btn.dataset.idleHtml) {
                btn.innerHTML = btn.dataset.idleHtml;
                delete btn.dataset.idleHtml;
            } else if (idleLabel) {
                btn.textContent = idleLabel;
            }
        }

        function setNewConvLoading(on, message) {
            const overlay = document.getElementById('newConvLoadingOverlay');
            const textEl = document.getElementById('newConvLoadingText');
            const modal = document.getElementById('newConversationModal');
            if (textEl && message) textEl.textContent = message;
            if (overlay) {
                if (on) overlay.removeAttribute('hidden');
                else overlay.setAttribute('hidden', '');
            }
            if (modal) {
                modal.classList.toggle('new-conv-busy', !!on);
                if (!on) modal.classList.remove('new-conv-submitting');
            }
        }

        function clearNewConvLoadingUi() {
            setNewConvLoading(false);
            setNewChatBtnLoading(false);
            setNewConvSubmitBusy(document.getElementById('newConvSubmitExistingBtn'), false, 'Abrir conversa');
            setNewConvSubmitBusy(document.getElementById('newConvSubmitNewBtn'), false, 'Criar e abrir');
            const modal = document.getElementById('newConversationModal');
            if (modal) {
                delete modal.dataset.opening;
                delete modal.dataset.submitting;
                modal.classList.remove('new-conv-busy', 'new-conv-submitting');
            }
        }

        async function openNewConversationModal() {
            const modal = document.getElementById('newConversationModal');
            if (!modal) return;
            if (modal.dataset.opening === '1' || modal.dataset.submitting === '1') return;
            modal.dataset.opening = '1';
            setNewChatBtnLoading(true);
            newConvSelectedContact = null;
            const hint = document.getElementById('newConvSelectedHint');
            if (hint) hint.textContent = '';
            const search = document.getElementById('newConvContactSearch');
            if (search) search.value = '';
            const nn = document.getElementById('newConvNewNome');
            const nt = document.getElementById('newConvNewTelefone');
            if (nn) nn.value = '';
            if (nt) nt.value = '';
            setNewConversationMode('existing');
            modal.classList.add('active');
            setNewConvLoading(true, 'Carregando...');

            try {
                const contaId = await getUserIdFromAuth();
                if (!contaId) {
                    showToast('Faça login para iniciar uma conversa.', 'error');
                    closeNewConversationModal();
                    return;
                }
                currentUserId = contaId;
                if (!userConnectionsCache || userConnectionsCache.length === 0) {
                    await loadUserConnections();
                }
                if (!modal.classList.contains('active')) return;
                fillNewConvConexaoSelect();
                if (!userConnectionsCache || userConnectionsCache.length === 0) {
                    showToast('Cadastre uma conexao WhatsApp para iniciar conversas.', 'error');
                    closeNewConversationModal();
                    return;
                }

                await loadNewConvContactsList('');
                if (!modal.classList.contains('active')) return;
                setNewConvLoading(false);
            } catch (e) {
                if (e && e.message === 'STATUS_BLOQUEADO') {
                    closeNewConversationModal();
                    return;
                }
                console.error('openNewConversationModal:', e);
                showToast('Nao foi possível abrir o assistente.', 'error');
                closeNewConversationModal();
                return;
            } finally {
                delete modal.dataset.opening;
                setNewChatBtnLoading(false);
            }
        }

        function closeNewConversationModal() {
            const modal = document.getElementById('newConversationModal');
            if (modal) modal.classList.remove('active');
            clearNewConvLoadingUi();
        }

        const MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO = 'Não foi possivel iniciar uma conversa com essa contato pois já existe uma conversa atribuida a outro membro. Peça para o administrador da sua conta transferir o atendimento.';

        async function findExistingConversaId(contaId, idConexao, telefoneJid, contatoId) {
            const connId = Number(idConexao);
            if (!connId || Number.isNaN(connId)) return null;

            if (contatoId != null && !Number.isNaN(Number(contatoId))) {
                let qContato = supabase
                    .from('SAAS_Conversas_Agentes')
                    .select('id')
                    .eq('idConexao', connId)
                    .eq('contatoId', Number(contatoId));
                if (contaId) qContato = qContato.eq('contaId', contaId);
                const { data: byContato, error: errContato } = await qContato.maybeSingle();
                if (!errContato && byContato?.id) return byContato.id;
            }

            if (!telefoneJid) return null;

            let qTel = supabase
                .from('SAAS_Conversas_Agentes')
                .select('id')
                .eq('idConexao', connId)
                .eq('telefone', telefoneJid);
            if (contaId) qTel = qTel.eq('contaId', contaId);
            const { data: byTel, error: errTel } = await qTel.maybeSingle();
            if (!errTel && byTel?.id) return byTel.id;

            const targetDigits = phoneDigitsForCompare(telefoneJid);
            if (!targetDigits) return null;

            let qRows = supabase
                .from('SAAS_Conversas_Agentes')
                .select('id, telefone')
                .eq('idConexao', connId);
            if (contaId) qRows = qRows.eq('contaId', contaId);
            const { data: rows, error: errRows } = await qRows;
            if (errRows || !rows) return null;
            for (const row of rows) {
                if (phoneDigitsForCompare(row.telefone) === targetDigits) return row.id;
            }
            return null;
        }

        async function openOrCreateConversationAndSelect(contaId, idConexao, telefoneJid, contatoId, displayName) {
            const exId = await findExistingConversaId(contaId, idConexao, telefoneJid, contatoId);
            if (exId) {
                closeNewConversationModal();
                await openConversaSameAsListSelection(Number(exId), displayName);
                fetchConversationCountsByStatus();
                return;
            }

            const insertPayload = {
                telefone: telefoneJid,
                idConexao: Number(idConexao),
                contaId,
                contatoId: contatoId != null ? Number(contatoId) : null,
                statusAtendimento: 'aberto',
                pausado: true,
                lida: true
            };

            const usuarioId = await getUsuarioIdFromAuth();
            if (usuarioId) {
                insertPayload.atendente = usuarioId;
                try {
                    let qSetor = supabase
                        .from('SAAS_Setores_Usuarios')
                        .select('setorId')
                        .eq('usuarioId', usuarioId)
                        .limit(1);
                    if (contaId) qSetor = qSetor.eq('contaId', contaId);
                    const { data: setorRows } = await qSetor;
                    const setorId = setorRows && setorRows[0] && setorRows[0].setorId;
                    if (setorId != null && setorId !== '') {
                        insertPayload.setorId = Number(setorId);
                    }
                } catch (_) {}
            }

            const { data: ins, error: insErr } = await supabase
                .from('SAAS_Conversas_Agentes')
                .insert(insertPayload)
                .select('id')
                .single();

            if (insErr) {
                if (insErr.code === '23505') {
                    const dupId = await findExistingConversaId(contaId, idConexao, telefoneJid, contatoId);
                    if (dupId) {
                        closeNewConversationModal();
                        await openConversaSameAsListSelection(Number(dupId), displayName);
                        fetchConversationCountsByStatus();
                        return;
                    }
                    showToast(MSG_CONVERSA_ATRIBUIDA_OUTRO_MEMBRO, 'error');
                    return;
                }
                console.error('insert conversa:', insErr);
                showToast(insErr.message || 'Erro ao criar conversa.', 'error');
                return;
            }

            closeNewConversationModal();
            document.querySelectorAll('.conversations-status-filters .status-filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-status') === 'aberto');
            });
            currentConversationsStatusFilter = 'aberto';
            conversationsPaginationState.offset = 0;
            conversationsPaginationState.hasMore = true;
            await loadConversations('aberto', false);
            await selectConversation(String(ins.id), displayName);
            fetchConversationCountsByStatus();
            showToast('Nova conversa criada.', 'success');
        }

        async function submitNewConversationExisting() {
            const modal = document.getElementById('newConversationModal');
            if (modal && modal.dataset.submitting === '1') return;
            const sel = document.getElementById('newConvConexaoSelect');
            const idConexao = sel && sel.value ? parseInt(sel.value, 10) : NaN;
            if (!idConexao || Number.isNaN(idConexao)) {
                showToast('Selecione a conexao WhatsApp.', 'error');
                return;
            }
            if (!newConvSelectedContact || !newConvSelectedContact.telefone) {
                showToast('Escolha um contato na lista.', 'error');
                return;
            }
            const submitBtn = document.getElementById('newConvSubmitExistingBtn');
            if (modal) {
                modal.dataset.submitting = '1';
                modal.classList.add('new-conv-submitting');
            }
            setNewConvSubmitBusy(submitBtn, true);
            setNewConvLoading(true, 'Abrindo conversa...');
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session) {
                    showToast('Sessão expirada. Faça login novamente.', 'error');
                    return;
                }
                let contaId = currentUserId;
                if (!contaId) {
                    contaId = await getUserIdFromAuth();
                    if (!contaId) return;
                    currentUserId = contaId;
                }
                let jid = normalizeTelefoneToWhatsappJid(newConvSelectedContact.telefone);
                if (!jid) {
                    showToast('Telefone do contato inválido.', 'error');
                    return;
                }
                let contatoId = newConvSelectedContact.id;
                let displayName = newConvSelectedContact.nome;
                if (!newConvSelectedContact.validado) {
                    setNewConvLoading(true, 'Validando número...');
                    const validated = await ensureContactPhoneValidatedChat(contaId, {
                        contatoId: contatoId,
                        telefone: jid
                    });
                    if (!validated.ok) {
                        showToast(validated.message, validated.toastType || 'error');
                        return;
                    }
                    jid = validated.telefoneJid || jid;
                    if (validated.contatoId) contatoId = validated.contatoId;
                }
                setNewConvLoading(true, 'Abrindo conversa...');
                await openOrCreateConversationAndSelect(contaId, idConexao, jid, contatoId, displayName);
            } catch (e) {
                console.error('submitNewConversationExisting:', e);
                showToast('Não foi possível abrir a conversa.', 'error');
            } finally {
                if (modal) {
                    delete modal.dataset.submitting;
                    modal.classList.remove('new-conv-submitting');
                }
                if (modal && modal.classList.contains('active')) {
                    setNewConvSubmitBusy(submitBtn, false, 'Abrir conversa');
                    setNewConvLoading(false);
                } else {
                    clearNewConvLoadingUi();
                }
            }
        }

        async function submitNewConversationNew() {
            const modal = document.getElementById('newConversationModal');
            if (modal && modal.dataset.submitting === '1') return;
            const sel = document.getElementById('newConvConexaoSelect');
            const idConexao = sel && sel.value ? parseInt(sel.value, 10) : NaN;
            if (!idConexao || Number.isNaN(idConexao)) {
                showToast('Selecione a conexao WhatsApp.', 'error');
                return;
            }
            const nomeInput = document.getElementById('newConvNewNome');
            const ddiSel = document.getElementById('newConvNewDDI');
            const phoneInput = document.getElementById('newConvNewTelefone');
            const nome = (nomeInput && nomeInput.value) ? nomeInput.value.trim() : '';
            if (!nome) {
                showToast('Informe o nome do contato.', 'error');
                return;
            }
            const ddi = (ddiSel && ddiSel.value) ? String(ddiSel.value).replace(/\D/g, '') : '55';
            const phoneLocal = (phoneInput && phoneInput.value) ? phoneInput.value.replace(/\D/g, '') : '';
            if (!phoneLocal || phoneLocal.length < 8) {
                showToast('Informe o telefone com DDD (apenas numeros).', 'error');
                return;
            }
            const fullDigits = ddi + phoneLocal;
            const submitBtn = document.getElementById('newConvSubmitNewBtn');
            if (modal) {
                modal.dataset.submitting = '1';
                modal.classList.add('new-conv-submitting');
            }
            setNewConvSubmitBusy(submitBtn, true);
            setNewConvLoading(true, 'Verificando número...');

            try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                showToast('Sessão expirada. Faça login novamente.', 'error');
                return;
            }
            let contaId = currentUserId;
            if (!contaId) {
                contaId = await getUserIdFromAuth();
                if (!contaId) return;
                currentUserId = contaId;
            }

            showToast('Verificando número no WhatsApp...', 'info');
            const verification = await verifyWhatsappNumberForContatoChat(fullDigits, { forCreate: true });
            if (!verification.ok) {
                showToast(verification.message, (verification.reason === 'no_connection' || verification.reason === 'api_oficial_only') ? 'info' : 'error');
                return;
            }
            const jid = verification.jid;
            const contatoValidado = !verification.skipped;

            setNewConvLoading(true, 'Criando contato...');
            let contatoId = null;
            const existC = await findExistingContactByPhoneForChat(contaId, jid, null);
            if (existC && existC.id) {
                contatoId = existC.id;
                if (contatoValidado) {
                    const result = await persistValidatedContactPhoneChat(contaId, contatoId, jid);
                    contatoId = result.keepId;
                }
                if (nome) {
                    await supabase.from('SAAS_Contatos').update({ nome }).eq('id', contatoId).eq('contaId', contaId);
                }
            } else {
                const { data: insC, error: errC } = await supabase
                    .from('SAAS_Contatos')
                    .insert({
                        nome: nome || null,
                        telefone: jid,
                        tipo: 'contato',
                        contaId,
                        validado: contatoValidado,
                        variaveis: {}
                    })
                    .select('id')
                    .single();
                if (errC) {
                    if (errC.code === '23505') {
                        const dup = await findExistingContactByPhoneForChat(contaId, jid, null);
                        if (dup && dup.id) {
                            contatoId = dup.id;
                            if (contatoValidado) {
                                const result = await persistValidatedContactPhoneChat(contaId, contatoId, jid);
                                contatoId = result.keepId;
                            }
                        }
                    } else {
                        console.error('insert contato:', errC);
                        showToast(errC.message || 'Erro ao criar contato.', 'error');
                        return;
                    }
                } else if (insC && insC.id) {
                    contatoId = insC.id;
                }
            }

            if (!contatoId) {
                showToast('Não foi possível criar o contato.', 'error');
                return;
            }

            if (verification.skipped) {
                showToast(verification.message || 'Contato criado sem validação. A conversa será iniciada mesmo assim.', 'info');
            }

            const displayName = nome || cleanPhoneNumber(jid) || 'Novo contato';
            setNewConvLoading(true, 'Abrindo conversa...');
            await openOrCreateConversationAndSelect(contaId, idConexao, jid, contatoId, displayName);
            } catch (e) {
                console.error('submitNewConversationNew:', e);
                showToast('Não foi possível criar a conversa.', 'error');
            } finally {
                if (modal) {
                    delete modal.dataset.submitting;
                    modal.classList.remove('new-conv-submitting');
                }
                if (modal && modal.classList.contains('active')) {
                    setNewConvSubmitBusy(submitBtn, false, 'Criar e abrir');
                    setNewConvLoading(false);
                } else {
                    clearNewConvLoadingUi();
                }
            }
        }

        /** "Abrir conversa" do card de contato: abre a nova conversa já preenchida com nome e número. */
        async function abrirConversaDoCardContato(botao) {
            const nome = (botao && botao.getAttribute('data-nome')) || '';
            const telefone = String((botao && botao.getAttribute('data-telefone')) || '').replace(/\D/g, '');
            if (!telefone) return;
            await openNewConversationModal();
            const modal = document.getElementById('newConversationModal');
            if (!modal || !modal.classList.contains('active')) return;
            setNewConversationMode('new');
            const nn = document.getElementById('newConvNewNome');
            const nt = document.getElementById('newConvNewTelefone');
            const ddiSel = document.getElementById('newConvNewDDI');
            // O formulário pede DDI (select) e DDD + número separados: usa o DDI mais longo que casar.
            let local = telefone;
            if (ddiSel) {
                const ddis = Array.from(ddiSel.options)
                    .map(function (o) { return String(o.value || '').replace(/\D/g, ''); })
                    .filter(Boolean)
                    .sort(function (a, b) { return b.length - a.length; });
                const ddi = ddis.find(function (d) { return telefone.indexOf(d) === 0 && telefone.length - d.length >= 8; });
                if (ddi) {
                    ddiSel.value = Array.from(ddiSel.options).find(function (o) { return String(o.value || '').replace(/\D/g, '') === ddi; }).value;
                    local = telefone.slice(ddi.length);
                }
            }
            if (nn) nn.value = nome;
            if (nt) {
                nt.value = local;
                nt.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }

        window.abrirConversaDoCardContato = abrirConversaDoCardContato;
        window.openNewConversationModal = openNewConversationModal;
        window.closeNewConversationModal = closeNewConversationModal;
        window.setNewConversationMode = setNewConversationMode;
        window.submitNewConversationExisting = submitNewConversationExisting;
        window.submitNewConversationNew = submitNewConversationNew;

        window.selectConversation = selectConversation;
        window.toggleChatHeaderMetaExpanded = toggleChatHeaderMetaExpanded;
        window.openChatHeaderContactDetails = openChatHeaderContactDetails;
        window.openConversationContactDetailsFromList = openConversationContactDetailsFromList;
        window.showConversationTagsPreview = showConversationTagsPreview;
        window.moveConversationTagsPreview = moveConversationTagsPreview;
        window.hideConversationTagsPreview = hideConversationTagsPreview;
        window.showConversationCrmPreview = showConversationCrmPreview;
        window.moveConversationCrmPreview = moveConversationCrmPreview;
        window.hideConversationCrmPreview = hideConversationCrmPreview;
        window.setConversationsStatusFilter = setConversationsStatusFilter;
        window.sendMessage = sendMessage;
        window.openChatTemplateModal = openChatTemplateModal;
        window.closeChatTemplateModal = closeChatTemplateModal;
        window.selectChatTemplate = selectChatTemplate;
        window.sendChatTemplate = sendChatTemplate;
        window.handleKeyPress = handleKeyPress;
        window.showMessageOptions = showMessageOptions;
        window.replyToMessage = replyToMessage;
        window.cancelReply = cancelReply;

        // Clique no preview da mensagem respondida: rolar ate a mensagem e dar glow
        document.addEventListener('click', (e) => {
            const preview = e.target.closest('.message-reply-preview');
            if (!preview) return;
            const messageId = preview.getAttribute('data-reply-to-message-id');
            const evolutionId = preview.getAttribute('data-reply-to-evolution-id');
            let target = null;
            if (messageId) {
                try {
                    target = document.querySelector(`[data-message-id="${CSS.escape(messageId)}"]`);
                } catch (_) {
                    target = document.querySelector(`[data-message-id="${messageId}"]`);
                }
            }
            if (!target && evolutionId) {
                try {
                    target = document.querySelector(`[data-message-evolution-id="${CSS.escape(evolutionId)}"]`);
                } catch (_) {
                    target = document.querySelector(`[data-message-evolution-id="${evolutionId}"]`);
                }
            }
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            target.classList.remove('glow');
            target.offsetHeight;
            target.classList.add('glow');
            clearTimeout(target._glowTimeout);
            target._glowTimeout = setTimeout(() => target.classList.remove('glow'), 2000);
        });
        /**
         * Mostra uma notificação toast
         * @param {string} message - Mensagem a ser exibida
         * @param {string} type - Tipo da notificação ('success', 'error', 'info')
         */
        function showToast(message, type = 'info') {
            if (typeof statusBloqueado !== 'undefined' && statusBloqueado) {
                return;
            }
            const toastContainer = document.getElementById('toastContainer');
            if (!toastContainer) {
                console.warn('⚠️ Toast container nao encontrado');
                return;
            }
            
            const cleanMessage = String(message || '').replace(/^(\u2705|\u274C|\u2139\uFE0F?|\u26A0\uFE0F?)\s*/, '');
            const safeType = type === 'success' || type === 'error' ? type : 'info';

            const toast = document.createElement('div');
            toast.className = 'toast-notification ' + safeType;
            toast.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
            toast.setAttribute('aria-live', safeType === 'error' ? 'assertive' : 'polite');
            const messageSpan = document.createElement('span');
            messageSpan.className = 'toast-message';
            messageSpan.textContent = cleanMessage;
            toast.appendChild(messageSpan);

            
            toastContainer.appendChild(toast);
            
            // Trigger animation
            setTimeout(() => {
                toast.classList.add('show');
            }, 100);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 300);
            }, 5000);
        }

        window.openSaveContactModal = openSaveContactModal;
        window.closeSaveContactModal = closeSaveContactModal;
        window.saveContact = saveContact;
        window.showToast = showToast;

        bindEditMessageModalControls();
        bindForwardMessageModalControls();

        // Executar quando DOM estiver pronto
        // setupAuthListeners ja foi chamado acima (após initSupabase)
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
        } else {
            // DOM ja está pronto, executar imediatamente
            init();
        }
