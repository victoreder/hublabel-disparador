import { getCookie, setCookie } from '@/nucleo/cookies.js';
// Importar Supabase via CDN ESM
        import { createClient } from 'virtual:supabase-telas';
        
        // Configuração do Supabase
        const SUPABASE_URL = '__HUB_SUPABASE_URL__';
        const SUPABASE_ANON_KEY = '__HUB_SUPABASE_ANON_KEY__';
        
        // Criar cliente Supabase
        const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: false
            }
        });

        // Logout: encerra sessão Supabase e redireciona para login
        async function fazerLogoutAdmin() {
            try {
                await supabase.auth.signOut();
            } catch (e) {
                console.warn('Erro ao fazer logout:', e);
            }
            window.location.href = '__HUB_BACK_URL__/login';
        }

        async function carregarVersao() {
            // Versão da imagem instalada: o servidor já escreve no HTML (render.js).
        }

        // Pagina de Vendas: ID do workflow atual
        let pvWorkflowId = null;

        const PV_BTN_CRIAR_HTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i> Criar pagina de vendas';
        const PV_BTN_PERSONALIZAR_HTML = '<i class="fa-solid fa-pen-to-square" aria-hidden="true"></i> Personalizar';
        const PV_BTN_PUBLICAR_HTML = '<i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i> Publicar edições';

        // Pagina de Vendas: buscar pagina existente e atualizar preview
        async function carregarPaginaVendas() {
            const statusEl = document.getElementById('pv-status');
            const wrapperEl = document.getElementById('pv-preview-wrapper');
            const iframeEl = document.getElementById('pv-preview-iframe');
            const statusTextEl = document.getElementById('pv-status-text');
            const linkInlineEl = document.getElementById('pv-link-inline');
            const btn = document.getElementById('criar-pv-btn');
            if (!statusEl || !wrapperEl || !iframeEl) return;

            statusEl.className = 'pv-status pv-status-empty';
            if (statusTextEl) statusTextEl.textContent = 'Carregando pagina de vendas...';
            wrapperEl.style.display = 'none';
            iframeEl.srcdoc = '';
            if (linkInlineEl) linkInlineEl.style.display = 'none';

            try {
                const resp = await fetch('__HUB_BACK_URL__/buscar-pv', {
                    method: 'GET'
                });
                if (!resp.ok) {
                    throw new Error('Erro ao buscar pagina de vendas');
                }
                const data = await resp.json().catch(() => null);
                if (data && data.id && data.html) {
                    pvWorkflowId = data.id;
                    statusEl.className = 'pv-status pv-status-ok';
                    if (statusTextEl) statusTextEl.textContent = 'Pagina de vendas criada.';
                    iframeEl.srcdoc = data.html;
                    wrapperEl.style.display = 'block';
                    if (linkInlineEl) linkInlineEl.style.display = 'flex';
                    if (btn) {
                        btn.disabled = true;
                        btn.style.display = 'none';
                    }
                } else {
                    statusEl.className = 'pv-status pv-status-empty';
                    if (statusTextEl) statusTextEl.textContent = 'Pagina de vendas ainda nao criada.';
                    wrapperEl.style.display = 'none';
                    if (linkInlineEl) linkInlineEl.style.display = 'none';
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = PV_BTN_CRIAR_HTML;
                        btn.style.display = '';
                    }
                }
            } catch (e) {
                console.error(e);
                statusEl.className = 'pv-status pv-status-empty';
                if (statusTextEl) statusTextEl.textContent = 'Pagina de vendas ainda nao criada.';
                wrapperEl.style.display = 'none';
                if (linkInlineEl) linkInlineEl.style.display = 'none';
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = PV_BTN_CRIAR_HTML;
                    btn.style.display = '';
                }
            }
        }

        // Pagina de Vendas: criar nova pagina
        async function criarPaginaVendas() {
            const btn = document.getElementById('criar-pv-btn');
            if (!btn) return;
            if (btn.disabled) return;
            const originalHtml = btn.innerHTML;
            btn.disabled = true;
            btn.textContent = 'Criando...';
            try {
                const resp = await fetch('__HUB_BACK_URL__/criar-pv', {
                    method: 'POST'
                });
                if (!resp.ok) {
                    const txt = await resp.text().catch(() => '');
                    throw new Error(txt || 'Erro ao criar pagina de vendas');
                }
                showSuccess('Pagina de vendas criada com sucesso.');
                // Recarrega pagina e, consequentemente, atualiza pvWorkflowId pela resposta de buscar-pv
                await carregarPaginaVendas();
            } catch (e) {
                console.error(e);
                showError(e.message || 'Erro ao criar pagina de vendas.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        }

        // Pagina de Vendas: personalizar via IA
        async function personalizarPaginaVendas() {
            const btn = document.getElementById('pv-personalizar-btn');
            const instrucaoEl = document.getElementById('pv-edit-instrucoes');
            const iframeEl = document.getElementById('pv-preview-iframe');
            if (!btn || !instrucaoEl || !iframeEl) return;

            const instrucao = (instrucaoEl.value || '').trim();
            const novaIframe = document.getElementById('pv-nova-iframe');
            const htmlAtual = (novaIframe && (novaIframe.srcdoc || '').trim())
                ? novaIframe.srcdoc
                : (iframeEl.srcdoc || '');

            if (!instrucao) {
                showError('Descreva o que deseja personalizar na pagina de vendas.');
                instrucaoEl.focus();
                return;
            }
            if (!htmlAtual) {
                showError('Ainda nao há pagina de vendas carregada para personalizar.');
                return;
            }

            const originalHtml = btn.innerHTML;
            btn.disabled = true;
            btn.textContent = 'Personalizando...';
            const avisoEl = document.getElementById('pv-editando-aviso');
            if (avisoEl) avisoEl.classList.add('ativo');

            try {
                const resp = await fetch('__HUB_BACK_URL__/personalizar-pagina', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        instrucao,
                        html: htmlAtual
                    })
                });
                const data = await resp.json().catch(() => null);
                console.log('[personalizar-pagina] Resposta completa:', data);
                if (data && data.html) console.log('[personalizar-pagina] Campo .html (trecho):', typeof data.html === 'string' ? data.html.substring(0, 500) + '...' : data.html);
                if (!resp.ok) {
                    const msg = (data && (data.message || data.error)) || 'Erro ao personalizar pagina de vendas';
                    throw new Error(typeof msg === 'string' ? msg : 'Erro ao personalizar pagina de vendas');
                }
                const htmlEditado = (data && (data.resposta || data.html || data.html_editado || data.editedHtml || data.htmlEditado)) || '';
                if (htmlEditado && typeof htmlEditado === 'string') {
                    const novaWrapper = document.getElementById('pv-nova-wrapper');
                    const novaIframe = document.getElementById('pv-nova-iframe');
                    if (novaWrapper && novaIframe) {
                        novaIframe.srcdoc = htmlEditado;
                        novaWrapper.style.display = 'block';
                    }
                    showSuccess('Pagina de vendas personalizada com sucesso.');
                } else {
                    showError('A resposta nao trouxe o HTML editado. Tente novamente.');
                }
            } catch (e) {
                console.error(e);
                showError(e.message || 'Erro ao personalizar pagina de vendas.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
                const avisoEl = document.getElementById('pv-editando-aviso');
                if (avisoEl) avisoEl.classList.remove('ativo');
            }
        }

        // Pagina de Vendas: publicar versao editada
        async function publicarPaginaVendasEditada() {
            const btn = document.getElementById('pv-publicar-btn');
            const novaIframe = document.getElementById('pv-nova-iframe');
            if (!btn || !novaIframe) return;

            const html = (novaIframe.srcdoc || '').trim();
            if (!html) {
                showError('Nao há pagina editada para publicar.');
                return;
            }

            if (!pvWorkflowId) {
                showError('Nao foi possível identificar o workflow da pagina de vendas. Recarregue a pagina e tente novamente.');
                return;
            }

            const originalHtml = btn.innerHTML;
            btn.disabled = true;
            btn.textContent = 'Publicando...';

            try {
                const resp = await fetch('__HUB_BACK_URL__/personalizar-pv', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        html,
                        id: pvWorkflowId
                    })
                });

                const data = await resp.json().catch(() => null);
                if (!resp.ok) {
                    const msg = (data && (data.message || data.error)) || 'Erro ao publicar edições da pagina de vendas.';
                    throw new Error(typeof msg === 'string' ? msg : 'Erro ao publicar edições da pagina de vendas.');
                }

                showSuccess('Edições publicadas com sucesso.');
            } catch (e) {
                console.error(e);
                showError(e.message || 'Erro ao publicar edições da pagina de vendas.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        }

        // Extrai apenas a parte da data (YYYY-MM-DD) para evitar -1 dia por timezone
        function extrairDataLocal(val) {
            if (val == null || val === '') return null;
            const s = typeof val === 'string' ? val.trim() : String(val);
            const match = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
            if (match) return { yyyyMmDd: match[0], day: match[3], month: match[2], year: match[1], ptBr: match[3] + '/' + match[2] + '/' + match[1] };
            return null;
        }

        // Funções para gerenciar loading
        function showLoading(tableId, message) {
            const tbody = document.getElementById(tableId);
            tbody.innerHTML = `
                <tr>
                    <td colspan="100%" class="px-6 py-12">
                        <div class="loading-container">
                            <div class="loading-spinner"></div>
                            <div class="loading-text">${message}</div>
                        </div>
                    </td>
                </tr>
            `;
        }

        function hideLoading() {
            // Esta função será chamada quando os dados forem carregados
        }

        // Função para escapar caracteres especiais em strings
        function escapeHtml(text) {
            if (!text) return '';
            return text
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/\n/g, '\\n')
                .replace(/\r/g, '\\r');
        }

        // Função para alternar campos ilimitados (exposta ao window para handlers inline)
        function toggleUnlimited(inputId, isUnlimited) {
            const input = document.getElementById(inputId);
            if (!input) return;
            if (isUnlimited) {
                input.value = '9999999';
                input.disabled = true;
                if (inputId.includes('creditos')) {
                    const custoDivId = inputId.includes('criar') ? 'custo-creditos-criar' : 'custo-creditos-editar';
                    const custoDiv = document.getElementById(custoDivId);
                    if (custoDiv) custoDiv.textContent = 'Ilimitado';
                }
            } else {
                input.disabled = false;
                if (inputId.includes('conexoes')) input.value = '1';
                else if (inputId.includes('contatos')) input.value = '1000';
                else if (inputId.includes('disparos')) input.value = '5000';
                else if (inputId.includes('quadros-crm')) input.value = '1';
                else if (inputId.includes('agentes')) input.value = '1';
                else if (inputId.includes('creditos')) {
                    input.value = '1000';
                    calcularCustoCreditos(inputId);
                }
            }
        }

        // Plano com a chave de IA do cliente: sem limite de créditos (o campo fica travado).
        function aplicarChaveIaClientePlano(prefixo, ativo) {
            const input = document.getElementById(prefixo + '-plano-creditos');
            const ilimitado = document.getElementById(prefixo + '-plano-creditos-ilimitado');
            const aviso = document.getElementById(prefixo + '-plano-creditos-chave-cliente');
            const extra = document.getElementById(prefixo + '-plano-creditos-extra');
            if (aviso) aviso.hidden = !ativo;
            if (extra) extra.hidden = ativo;
            if (ilimitado) ilimitado.disabled = ativo;
            if (input) input.disabled = ativo || (ilimitado && ilimitado.checked);
        }
        window.aplicarChaveIaClientePlano = aplicarChaveIaClientePlano;

        // Limpar e fechar modal Criar Plano
        function limparEFecharCriarPlanoModal() {
            document.getElementById('criar-plano-modal').style.display = 'none';
            document.getElementById('criar-plano-nome').value = '';
            document.getElementById('criar-plano-preco').value = '';
            document.getElementById('criar-plano-dias-validade').value = '30';
            const apiNaoOficialCriar = document.getElementById('criar-plano-api-nao-oficial');
            if (apiNaoOficialCriar) apiNaoOficialCriar.value = 'evolution';
            const liberarApiCriar = document.getElementById('criar-plano-liberar-api-oficial');
            if (liberarApiCriar) liberarApiCriar.checked = false;
            const liberarEmailCriar = document.getElementById('criar-plano-liberar-email');
            if (liberarEmailCriar) liberarEmailCriar.checked = false;
            const iaChaveClienteCriar = document.getElementById('criar-plano-ia-chave-cliente');
            if (iaChaveClienteCriar) iaChaveClienteCriar.checked = false;
            aplicarChaveIaClientePlano('criar', false);
            const criarIds = ['criar-plano-conexoes', 'criar-plano-contatos', 'criar-plano-disparos', 'criar-plano-quadros-crm', 'criar-plano-agentes', 'criar-plano-creditos'];
            const criarDefaults = { 'criar-plano-conexoes': '1', 'criar-plano-contatos': '1000', 'criar-plano-disparos': '5000', 'criar-plano-quadros-crm': '1', 'criar-plano-agentes': '1', 'criar-plano-creditos': '1000' };
            criarIds.forEach(id => {
                const el = document.getElementById(id);
                if (el) { el.disabled = false; el.value = criarDefaults[id] || ''; }
            });
            ['criar-plano-conexoes-ilimitado', 'criar-plano-contatos-ilimitado', 'criar-plano-disparos-ilimitado', 'criar-plano-quadros-crm-ilimitado', 'criar-plano-agentes-ilimitado', 'criar-plano-creditos-ilimitado', 'criar-plano-oculta-conexoes', 'criar-plano-oculta-contatos', 'criar-plano-oculta-disparos', 'criar-plano-oculta-crm', 'criar-plano-oculta-agentes-ia', 'criar-plano-oculta-ajuda'].forEach(id => {
                const cb = document.getElementById(id);
                if (cb) cb.checked = false;
            });
            document.getElementById('custo-creditos-criar').textContent = '';
            const tglCalc = document.getElementById('toggle-calcular-mensagens-criar');
            const cntCalc = document.getElementById('calcular-mensagens-content-criar');
            if (tglCalc) tglCalc.setAttribute('aria-expanded', 'false');
            if (cntCalc) cntCalc.hidden = true;
        }

        // Limpar e fechar modal Editar Plano
        function limparEFecharEditarPlanoModal() {
            document.getElementById('editar-plano-modal').style.display = 'none';
            document.getElementById('editar-plano-id').value = '';
            const apiNaoOficialEdit = document.getElementById('editar-plano-api-nao-oficial');
            if (apiNaoOficialEdit) apiNaoOficialEdit.value = 'evolution';
            const liberarApiEdit = document.getElementById('editar-plano-liberar-api-oficial');
            if (liberarApiEdit) liberarApiEdit.checked = false;
            const liberarEmailEdit = document.getElementById('editar-plano-liberar-email');
            if (liberarEmailEdit) liberarEmailEdit.checked = false;
            const iaChaveClienteEditar = document.getElementById('editar-plano-ia-chave-cliente');
            if (iaChaveClienteEditar) iaChaveClienteEditar.checked = false;
            aplicarChaveIaClientePlano('editar', false);
            document.getElementById('editar-plano-nome').value = '';
            document.getElementById('editar-plano-preco').value = '';
            document.getElementById('editar-plano-dias-validade').value = '30';
            const editarIds = ['editar-plano-conexoes', 'editar-plano-contatos', 'editar-plano-disparos', 'editar-plano-quadros-crm', 'editar-plano-agentes', 'editar-plano-creditos'];
            editarIds.forEach(id => {
                const el = document.getElementById(id);
                if (el) { el.disabled = false; el.value = ''; }
            });
            ['editar-plano-conexoes-ilimitado', 'editar-plano-contatos-ilimitado', 'editar-plano-disparos-ilimitado', 'editar-plano-quadros-crm-ilimitado', 'editar-plano-agentes-ilimitado', 'editar-plano-creditos-ilimitado', 'editar-plano-oculta-conexoes', 'editar-plano-oculta-contatos', 'editar-plano-oculta-disparos', 'editar-plano-oculta-crm', 'editar-plano-oculta-agentes-ia', 'editar-plano-oculta-ajuda'].forEach(id => {
                const cb = document.getElementById(id);
                if (cb) cb.checked = false;
            });
            document.getElementById('custo-creditos-editar').textContent = '';
            const tglCalcEd = document.getElementById('toggle-calcular-mensagens-editar');
            const cntCalcEd = document.getElementById('calcular-mensagens-content-editar');
            if (tglCalcEd) tglCalcEd.setAttribute('aria-expanded', 'false');
            if (cntCalcEd) cntCalcEd.hidden = true;
            const resEd = document.getElementById('resultado-mensagens-editar');
            if (resEd) resEd.textContent = '';
        }

        // Função para calcular custo de créditos
        function calcularCustoCreditos(inputId) {
            const input = document.getElementById(inputId);
            const custoDivId = inputId.includes('criar') ? 'custo-creditos-criar' : 'custo-creditos-editar';
            const custoDiv = document.getElementById(custoDivId);
            
            if (!input || !custoDiv) return;
            
            if (input.disabled) {
                custoDiv.textContent = 'Ilimitado';
                return;
            }
            
            const creditos = parseFloat(input.value) || 0;
            
            if (creditos <= 0) {
                custoDiv.textContent = '';
                return;
            }
            
            const custoBrl = (creditos / 1000) * 2.5;
            const custoUsd = (creditos / 1000) * 0.43;
            custoDiv.textContent = `Custo prévio: R$ ${custoBrl.toFixed(2)} (US$ ${custoUsd.toFixed(2)})`;
        }

        // Calcular quantidade de mensagens: (créditos / multiplicador) / 2
        function atualizarResultadoMensagensCriar() {
            const creditosInput = document.getElementById('criar-plano-creditos');
            const modeloSelect = document.getElementById('modelo-ia-criar');
            const resultadoEl = document.getElementById('resultado-mensagens-criar');
            if (!creditosInput || !modeloSelect || !resultadoEl) return;
            if (creditosInput.disabled) {
                resultadoEl.textContent = 'Créditos ilimitados.';
                return;
            }
            const creditos = parseFloat(creditosInput.value) || 0;
            const mult = parseFloat(modeloSelect.value) || 1;
            if (creditos <= 0 || mult <= 0) {
                resultadoEl.textContent = 'Informe a quantidade de créditos.';
                return;
            }
            const mensagens = Math.floor((creditos / mult) / 2);
            resultadoEl.textContent = '≈ ' + mensagens.toLocaleString('pt-BR') + ' mensagens';
        }

        function atualizarResultadoMensagensEditar() {
            const creditosInput = document.getElementById('editar-plano-creditos');
            const modeloSelect = document.getElementById('modelo-ia-editar');
            const resultadoEl = document.getElementById('resultado-mensagens-editar');
            if (!creditosInput || !modeloSelect || !resultadoEl) return;
            if (creditosInput.disabled) {
                resultadoEl.textContent = 'Créditos ilimitados.';
                return;
            }
            const creditos = parseFloat(creditosInput.value) || 0;
            const mult = parseFloat(modeloSelect.value) || 1;
            if (creditos <= 0 || mult <= 0) {
                resultadoEl.textContent = 'Informe a quantidade de créditos.';
                return;
            }
            const mensagens = Math.floor((creditos / mult) / 2);
            resultadoEl.textContent = '≈ ' + mensagens.toLocaleString('pt-BR') + ' mensagens';
        }

        // Expor funções ao window para handlers inline (script é type="module")
        window.toggleUnlimited = toggleUnlimited;
        window.calcularCustoCreditos = calcularCustoCreditos;

        function clearClientesActionsDropdownLayout(dropdown) {
            if (!dropdown || !dropdown.closest('#clientes-content')) return;
            dropdown.classList.remove('clientes-dropdown-fixed');
            dropdown.style.position = '';
            dropdown.style.left = '';
            dropdown.style.top = '';
            dropdown.style.transform = '';
            dropdown.style.visibility = '';
            dropdown.style.zIndex = '';
            dropdown.style.margin = '';
        }

        function layoutClientesActionsDropdown(trigger, dropdown) {
            if (!dropdown.classList.contains('show')) return;
            const rect = trigger.getBoundingClientRect();
            dropdown.classList.add('clientes-dropdown-fixed');
            dropdown.style.position = 'fixed';
            dropdown.style.transform = 'none';
            dropdown.style.margin = '0';
            dropdown.style.visibility = 'hidden';
            dropdown.style.left = '-9999px';
            dropdown.style.top = '0';
            const dw = dropdown.offsetWidth || 208;
            const dh = dropdown.offsetHeight || 200;
            // Decide direction based on actual viewport space
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;
            const openUp = spaceBelow < dh + 16 && spaceAbove > spaceBelow;
            let left = rect.left + rect.width / 2 - dw / 2;
            left = Math.max(8, Math.min(left, window.innerWidth - dw - 8));
            let top = openUp ? rect.top - dh - 8 : rect.bottom + 8;
            top = Math.max(8, Math.min(top, window.innerHeight - dh - 8));
            dropdown.style.left = Math.round(left) + 'px';
            dropdown.style.top = Math.round(top) + 'px';
            dropdown.style.visibility = '';
            dropdown.style.zIndex = '10050';
        }

        function closeAllClientesActionDropdowns() {
            document.querySelectorAll('#clientes-content .actions-dropdown.show').forEach((d) => {
                d.classList.remove('show');
                clearClientesActionsDropdownLayout(d);
            });
            document.querySelectorAll('#clientes-table-body tr.clientes-row-actions-open').forEach((tr) => {
                tr.classList.remove('clientes-row-actions-open');
            });
        }

        // Funções para controlar menu de ações (baseado no historico-disparos.html)
        function toggleActionsMenu(trigger) {
            const dropdown = trigger.nextElementSibling;
            const closingThis = dropdown && dropdown.classList.contains('show');

            document.querySelectorAll('.actions-dropdown').forEach((d) => {
                if (d !== dropdown) {
                    d.classList.remove('show');
                    clearClientesActionsDropdownLayout(d);
                }
            });
            document.querySelectorAll('#clientes-table-body tr.clientes-row-actions-open').forEach((tr) => {
                tr.classList.remove('clientes-row-actions-open');
            });

            if (closingThis) {
                dropdown.classList.remove('show');
                clearClientesActionsDropdownLayout(dropdown);
            } else if (dropdown) {
                dropdown.classList.add('show');
                const tr = trigger.closest('#clientes-table-body tr');
                if (tr) tr.classList.add('clientes-row-actions-open');
                if (trigger.closest('#clientes-content .clientes-actions-menu')) {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => layoutClientesActionsDropdown(trigger, dropdown));
                    });
                }
            }
        }


        // Função para editar plano via Supabase
        async function editarPlanoAPI(dadosPlano) {
            try {
                const { error } = await supabase.from('SAAS_Planos').update({
                    nome: dadosPlano.nome,
                    preco: dadosPlano.preco,
                    diasValidade: dadosPlano.diasValidade,
                    qntConexoes: dadosPlano.qntConexoes != null ? Number(dadosPlano.qntConexoes) : null,
                    qntContatos: dadosPlano.qntContatos != null ? Number(dadosPlano.qntContatos) : null,
                    qntDisparos: dadosPlano.qntDisparos != null ? Number(dadosPlano.qntDisparos) : null,
                    qntUsuarios: dadosPlano.qntUsuarios != null ? Number(dadosPlano.qntUsuarios) : null,
                    qntQuadros: dadosPlano.qntQuadrosCrm != null ? Number(dadosPlano.qntQuadrosCrm) : null,
                    qntAgentesIa: dadosPlano.qntAgentes != null ? Number(dadosPlano.qntAgentes) : null,
                    qntCreditosIa: dadosPlano.qntCreditos != null ? Number(dadosPlano.qntCreditos) : null,
                    menu_ocultar: dadosPlano.menu_ocultar || [],
                    apiNaoOficial: dadosPlano.apiNaoOficial === 'uazapi' ? 'uazapi' : 'evolution',
                    liberarApiOficial: dadosPlano.liberarApiOficial === true,
                    liberarEmail: dadosPlano.liberarEmail === true,
                    iaChaveCliente: dadosPlano.iaChaveCliente === true
                }).eq('id', dadosPlano.id ?? dadosPlano.idPlano);
                if (error) throw error;
                await fetchPlanos();
                return true;
            } catch (error) {
                console.error('Erro ao editar plano:', error);
                return false;
            }
        }

        // Função para excluir plano via Supabase
        async function excluirPlanoAPI(idPlano) {
            try {
                const { data: contasComPlano } = await supabase.from('SAAS_Contas').select('id').eq('plano', idPlano).limit(1);
                if (contasComPlano && contasComPlano.length > 0) {
                    showError('Nao é possível excluir um plano que contenha clientes. Troque o plano dos clientes antes de excluir.');
                    return false;
                }
                const { error } = await supabase.from('SAAS_Planos').delete().eq('id', idPlano);
                if (error) throw error;
                await fetchPlanos();
                return true;
            } catch (error) {
                console.error('Erro ao excluir plano:', error);
                return false;
            }
        }

        async function contarUsuariosNoPlano(idPlano) {
            try {
                const { count, error } = await supabase
                    .from('SAAS_Contas')
                    .select('id', { count: 'exact', head: true })
                    .eq('plano', idPlano);
                if (error) throw error;
                return Number(count || 0);
            } catch (error) {
                console.error('Erro ao contar usuários do plano:', error);
                return 0;
            }
        }

        async function transferirUsuariosPlanoAPI(planoOrigemId, planoDestinoId) {
            try {
                const { error } = await supabase
                    .from('SAAS_Contas')
                    .update({ plano: Number(planoDestinoId) })
                    .eq('plano', Number(planoOrigemId));
                if (error) throw error;
                return true;
            } catch (error) {
                console.error('Erro ao transferir usuários entre planos:', error);
                return false;
            }
        }

        // ===== CONFIG IA (OpenAI) =====
        async function fetchConfigIAFromDb() {
            const { data, error } = await supabase.from('SAAS_Config_IA').select('*').eq('id', 1).single();
            if (error && error.code !== 'PGRST116') throw error;
            return data || null;
        }

        async function saveConfigIAToDb(payload) {
            const { id: _ignoreId, ...rest } = payload || {};
            const merged = { ...rest };
            Object.keys(merged).forEach((k) => {
                if (merged[k] === undefined) delete merged[k];
            });
            merged.updated_at = new Date().toISOString();
            const { error } = await supabase.from('SAAS_Config_IA').update(merged).eq('id', 1);
            if (error) throw error;
        }

        // Função para salvar chave OpenAI
        async function salvarOpenAI() {
            const apikeyInput = document.getElementById('openai-apikey-input');
            const apikey = apikeyInput.value.trim();
            
            if (!apikey) {
                showError('Por favor, insira a chave de API da OpenAI.');
                return;
            }

            const salvarBtn = document.getElementById('salvar-configurar-openai');
            const textoOriginal = salvarBtn.innerHTML;
            
            // Mostra animação de carregando
            salvarBtn.disabled = true;
            salvarBtn.innerHTML = `
                <div class="loading-spinner-small" style="display: inline-block; width: 16px; height: 16px; border: 2px solid rgba(255,255,255,0.3); border-top: 2px solid white; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                Salvando...
            `;

            try {
                await saveConfigIAToDb({
                    apikey,
                    tipoIA: 'openai'
                });

                document.getElementById('configurar-openai-modal').style.display = 'none';
                document.getElementById('aviso-openai-modal').style.display = 'none';
                apikeyInput.value = '';
                showSuccess('Chave de API configurada com sucesso!');
            } catch (error) {
                console.error('Erro ao salvar chave OpenAI:', error);
                showError('Erro ao salvar chave de API. Tente novamente.');
            } finally {
                // Restaura o botao
                salvarBtn.disabled = false;
                salvarBtn.innerHTML = textoOriginal;
            }
        }

        const OPENAI_CHAT_COMPLETIONS_URL = 'https://api.openai.com/v1/chat/completions';

        function mapearErroOpenAI(err, httpStatus) {
            const code = String(err?.code || err?.type || '').toLowerCase();
            const message = String(err?.message || '').toLowerCase();

            if (
                httpStatus === 401 ||
                code === 'invalid_api_key' ||
                message.includes('incorrect api key') ||
                message.includes('invalid api key') ||
                message.includes('api key not valid')
            ) {
                return {
                    ok: false,
                    tipo: 'api_invalida',
                    mensagem: 'Chave de API inválida. Verifique se copiou corretamente em platform.openai.com.'
                };
            }

            if (
                code === 'insufficient_quota' ||
                code === 'billing_hard_limit_reached' ||
                message.includes('insufficient_quota') ||
                message.includes('exceeded your current quota') ||
                message.includes('billing') ||
                message.includes('payment method')
            ) {
                return {
                    ok: false,
                    tipo: 'sem_saldo',
                    mensagem: 'Chave válida, mas sem saldo ou cobrança ativa. Adicione um método de pagamento em platform.openai.com.'
                };
            }

            if (
                httpStatus === 429 ||
                code === 'rate_limit_exceeded' ||
                message.includes('rate limit')
            ) {
                return {
                    ok: false,
                    tipo: 'limite',
                    mensagem: 'Limite de requisições atingido. Aguarde alguns segundos e tente novamente.'
                };
            }

            if (
                code === 'model_not_found' ||
                message.includes('does not exist') ||
                (message.includes('model') && message.includes('not found'))
            ) {
                return {
                    ok: false,
                    tipo: 'modelo',
                    mensagem: 'Modelo de teste indisponível na sua conta. A chave parece válida — verifique os modelos habilitados na OpenAI.'
                };
            }

            if (httpStatus === 403 || message.includes('access denied') || message.includes('permission')) {
                return {
                    ok: false,
                    tipo: 'acesso',
                    mensagem: 'Acesso negado. Verifique as permissões da chave de API na OpenAI.'
                };
            }

            if (err?.message) {
                return {
                    ok: false,
                    tipo: 'openai',
                    mensagem: String(err.message)
                };
            }

            if (httpStatus && httpStatus >= 500) {
                return {
                    ok: false,
                    tipo: 'servidor',
                    mensagem: 'A OpenAI está com instabilidade no momento. Tente novamente em alguns minutos.'
                };
            }

            return null;
        }

        function interpretarRespostaTestarOpenAI(responseText, httpStatus) {
            if (
                responseText.includes('resposta:sucesso') ||
                responseText.includes('"resposta":"sucesso"') ||
                responseText.includes('resposta":"sucesso')
            ) {
                return { ok: true };
            }

            let data;
            try {
                data = JSON.parse(responseText);
            } catch (e) {
                const erroHttp = mapearErroOpenAI(null, httpStatus);
                if (erroHttp) return erroHttp;
                if (responseText.trim()) {
                    return { ok: false, tipo: 'generico', mensagem: responseText.trim() };
                }
                return {
                    ok: false,
                    tipo: 'generico',
                    mensagem: 'Não foi possível validar a API. Verifique se a chave foi configurada corretamente.'
                };
            }

            const lista = Array.isArray(data) ? data : [data];

            if (lista.some((item) => item?.object === 'chat.completion' && Array.isArray(item?.choices) && item.choices.length > 0)) {
                return { ok: true };
            }

            for (const item of lista) {
                const erroMapeado = mapearErroOpenAI(item?.error, httpStatus);
                if (erroMapeado) return erroMapeado;
            }

            const root = Array.isArray(data) ? data[0] : data;
            const erroRaiz = mapearErroOpenAI(root?.error, httpStatus);
            if (erroRaiz) return erroRaiz;

            if (root?.mensagem) {
                return { ok: false, tipo: 'generico', mensagem: String(root.mensagem) };
            }
            if (root?.message && !root?.error) {
                return { ok: false, tipo: 'generico', mensagem: String(root.message) };
            }

            const erroHttp = mapearErroOpenAI(null, httpStatus);
            if (erroHttp) return erroHttp;

            return {
                ok: false,
                tipo: 'generico',
                mensagem: 'Não foi possível validar a API. Verifique se a chave foi configurada corretamente.'
            };
        }

        // Função para testar API OpenAI diretamente no front (chave em SAAS_Config_IA)
        async function testarOpenAI() {
            const testarBtn = document.getElementById('testar-openai-btn');
            const textoOriginal = testarBtn.innerHTML;
            
            testarBtn.disabled = true;
            testarBtn.innerHTML = `
                <div class="loading-spinner-small" style="display: inline-block; width: 16px; height: 16px; border: 2px solid rgba(16,163,127,0.3); border-top: 2px solid #10a37f; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                Testando...
            `;

            try {
                const row = await fetchConfigIAFromDb();
                const apikey = (row?.apikey || '').trim();

                if (!apikey) {
                    showError('Nenhuma chave de API configurada. Clique em "Configurar OpenAI" para adicionar.');
                    document.getElementById('aviso-openai-modal').style.display = 'flex';
                    return;
                }

                const response = await fetch(OPENAI_CHAT_COMPLETIONS_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apikey}`
                    },
                    body: JSON.stringify({
                        model: 'gpt-4o-mini',
                        messages: [{ role: 'user', content: 'ping' }],
                        max_tokens: 1
                    })
                });

                const responseText = await response.text();
                const resultado = interpretarRespostaTestarOpenAI(responseText, response.status);

                if (resultado.ok) {
                    document.getElementById('aviso-openai-modal').style.display = 'none';
                    showSuccess('API OpenAI configurada e funcionando corretamente!');
                    return;
                }

                const mensagem = resultado.mensagem || 'Não foi possível validar a API. Tente novamente.';
                showError(mensagem);

                if (resultado.tipo === 'api_invalida') {
                    document.getElementById('aviso-openai-modal').style.display = 'flex';
                }
            } catch (error) {
                console.error('Erro na requisição de testar OpenAI:', error);
                const msg = String(error?.message || '').toLowerCase();
                if (error?.name === 'TypeError' && (msg.includes('fetch') || msg.includes('network') || msg.includes('failed'))) {
                    showError('Não foi possível conectar à OpenAI. Verifique sua internet ou se o navegador está bloqueando a requisição.');
                } else {
                    showError('Erro inesperado ao testar a API. Tente novamente.');
                }
            } finally {
                testarBtn.disabled = false;
                testarBtn.innerHTML = textoOriginal;
            }
        }

        // Verifica na tabela SAAS_Config_IA se a API key já está configurada
        async function verificarConfigOpenAIAoCarregar() {
            try {
                const row = await fetchConfigIAFromDb();
                const apikey = (row?.apikey || '').trim();
                if (!apikey) {
                    document.getElementById('aviso-openai-modal').style.display = 'flex';
                }
            } catch (error) {
                console.error('Erro ao verificar config IA:', error);
                document.getElementById('aviso-openai-modal').style.display = 'flex';
            }
        }

        // Função para buscar planos do Supabase (view com total de contas por plano)
        async function fetchPlanos() {
            const tbody = document.getElementById('planos-table-body');
            if (tbody) tbody.innerHTML = '<tr><td colspan="100%" class="px-6 py-12"><div class="loading-container"><div class="loading-spinner"></div><div class="loading-text">Carregando planos...</div></div></td></tr>';
            try {
                const { data: planosData, error } = await supabase.from('vw_Planos_Usuarios_Count').select('*').order('id');
                if (error) throw error;
                planosOriginais = (planosData || []).map(plano => ({
                    ...plano,
                    qntAgentes: plano.qntAgentesIa ?? plano.qntAgentes ?? 0,
                    qntQuadrosCrm: plano.qntQuadros ?? plano.qntQuadrosCrm ?? 0,
                    qntCreditos: plano.qntCreditosIa ?? plano.qntCreditos ?? 0,
                    qntContatos: plano.qntContatos ?? 0,
                    qntDisparos: plano.qntDisparos ?? 0,
                    qntConexoes: plano.qntConexoes ?? 0,
                    qntUsuarios: plano.qntUsuarios ?? 0
                }));
                filtrarPlanos();
                loadPlanosSelect('criar-plano');
                loadPlanosSelect('novo-plano');
                loadPlanosFilter();
            } catch (error) {
                console.error('Erro ao carregar planos:', error);
                if (tbody) showLoading('planos-table-body', 'Erro ao carregar planos.');
            }
        }

        // Função para atualizar plano da conta via Supabase
        async function atualizarPlanoCliente(contaId, idPlano) {
            try {
                const { error } = await supabase.from('SAAS_Contas').update({ plano: Number(idPlano) }).eq('id', contaId);
                if (error) throw error;
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro ao atualizar plano da conta:', error);
                return false;
            }
        }

        // Função para bloquear conta via Supabase
        async function bloquearUsuarioAPI(contaId) {
            try {
                const { error } = await supabase.from('SAAS_Contas').update({ status: false }).eq('id', contaId);
                if (error) throw error;
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro ao bloquear conta:', error);
                return false;
            }
        }

        // Função para desbloquear conta via Supabase
        async function desbloquearUsuarioAPI(contaId) {
            try {
                const { error } = await supabase.from('SAAS_Contas').update({ status: true }).eq('id', contaId);
                if (error) throw error;
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro ao desbloquear conta:', error);
                return false;
            }
        }

        /** Escolhe o usuário de contato da conta: e-mail da conta > admin com nome > primeiro admin > qualquer com nome. */
        function escolherUsuarioContatoConta(usuarios, emailConta) {
            const list = Array.isArray(usuarios) ? usuarios.slice() : [];
            const email = String(emailConta || '').trim().toLowerCase();
            if (email) {
                const byEmail = list.find((u) => String(u.Email || u.email || '').trim().toLowerCase() === email);
                if (byEmail) return byEmail;
            }
            const admins = list
                .filter((u) => u.funcao === 'admin')
                .sort((a, b) => String(a.created_at || '').localeCompare(String(b.created_at || '')));
            const adminComNome = admins.find((u) => String(u.nome || '').trim());
            if (adminComNome) return adminComNome;
            if (admins[0]) return admins[0];
            const comNome = list.find((u) => String(u.nome || '').trim());
            return comNome || list[0] || null;
        }

        // Função para atualizar dados da conta (e usuário de contato: nome/telefone) via Supabase
        async function atualizarClienteAPI(contaId, dadosCliente) {
            try {
                // Preferir RPC (SECURITY DEFINER) — evita falha silenciosa de RLS ao atualizar SAAS_Usuarios
                const { data: rpcData, error: rpcErr } = await supabase.rpc('f_admin_atualizar_cliente_contato', {
                    p_conta_id: contaId,
                    p_nome: dadosCliente.nome ?? null,
                    p_telefone: dadosCliente.telefone ?? null,
                    p_status: dadosCliente.status,
                    p_data_validade: dadosCliente.dataVencimento || null
                });
                if (!rpcErr && rpcData && rpcData.ok === true) {
                    await fetchContas();
                    return true;
                }
                if (!rpcErr && rpcData && rpcData.ok === false) {
                    throw new Error(rpcData.erro || 'Falha ao atualizar cliente');
                }
                if (rpcErr && !/could not find|does not exist|404|PGRST202/i.test(String(rpcErr.message || rpcErr))) {
                    throw rpcErr;
                }

                const { error: errConta } = await supabase.from('SAAS_Contas').update({
                    status: dadosCliente.status,
                    dataValidade: dadosCliente.dataVencimento || null
                }).eq('id', contaId);
                if (errConta) throw errConta;

                if (dadosCliente.nome != null || dadosCliente.telefone != null) {
                    const { data: contaRow, error: errGetConta } = await supabase
                        .from('SAAS_Contas')
                        .select('email')
                        .eq('id', contaId)
                        .maybeSingle();
                    if (errGetConta) throw errGetConta;

                    const { data: usuarios, error: errUsers } = await supabase
                        .from('SAAS_Usuarios')
                        .select('id, Email, funcao, nome, telefone, created_at')
                        .eq('contaId', contaId);
                    if (errUsers) throw errUsers;

                    const alvo = escolherUsuarioContatoConta(usuarios || [], contaRow?.email);
                    if (!alvo?.id) {
                        throw new Error('Nenhum usuário da conta encontrado para salvar nome/telefone.');
                    }
                    const up = {};
                    if (dadosCliente.nome != null) up.nome = dadosCliente.nome;
                    if (dadosCliente.telefone != null) up.telefone = dadosCliente.telefone;
                    const { data: updatedRows, error: errUp } = await supabase
                        .from('SAAS_Usuarios')
                        .update(up)
                        .eq('id', alvo.id)
                        .select('id');
                    if (errUp) throw errUp;
                    if (!updatedRows || updatedRows.length === 0) {
                        throw new Error('Não foi possível salvar nome/telefone (sem permissão ou usuário inválido).');
                    }
                }
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro ao atualizar conta:', error);
                return false;
            }
        }

        // Função para contar conexoes ativas de um usuário
        async function contarConexoesAtivas(contaId) {
            try {
                const response = await fetch('__HUB_BACK_URL__/listarconexoes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ contaId: contaId })
                });

                if (!response.ok) {
                    return 0;
                }

                const responseData = await response.json();
                
                // Processar conexoes da resposta (mesmo padrao usado em outras paginas)
                let rawConnections = [];
                if (responseData && responseData.Conexoes && Array.isArray(responseData.Conexoes)) {
                    rawConnections = responseData.Conexoes;
                } else if (Array.isArray(responseData) && responseData.length > 0 && responseData[0].Conexoes && Array.isArray(responseData[0].Conexoes)) {
                    rawConnections = responseData[0].Conexoes;
                } else if (responseData && responseData.data && Array.isArray(responseData.data)) {
                    rawConnections = responseData.data;
                } else if (Array.isArray(responseData)) {
                    rawConnections = responseData;
                }

                // Filtrar e mapear conexoes válidas
                const allConnections = rawConnections
                    .filter(conn => (conn.instanceName || conn.instance_name) && (conn.NomeConexao || conn.nomeConexao || conn.name))
                    .map(conn => ({
                        ...conn,
                        apikey: conn.Apikey || conn.apikey
                    }));

                // Verificar status de cada conexao
                const statusPromises = allConnections.map(async (conn) => {
                    try {
                        const instanceName = conn.instanceName || conn.instance_name;
                        const apikey = conn.apikey;
                        
                        if (!instanceName || !apikey) return false;
                        
                        if (window.HubLabelApi) {
                            const statusData = await window.HubLabelApi.connectionState({
                                instanceName,
                                apikey,
                                Apikey: apikey,
                                provedorApi: conn.provedorApi || conn.ProvedorApi || null,
                                urlApi: conn.urlApi || conn.UrlApi || null
                            }, instanceName);
                            return window.HubLabelApi.isOpenState(statusData);
                        }
                        const statusResp = await fetch('__HUB_EVOLUTION_URL__/instance/connectionState/' + encodeURIComponent(instanceName), {
                            method: 'GET',
                            headers: { apikey: apikey }
                        });
                        if (!statusResp.ok) return false;
                        const statusData = await statusResp.json();
                        const state = (statusData && statusData.instance && statusData.instance.state) || statusData.state || statusData.status || statusData.connectionState;
                        return state === 'open';
                    } catch (error) {
                        return false;
                    }
                });

                const statusResults = await Promise.all(statusPromises);
                const conexoesAtivas = statusResults.filter(status => status === true).length;
                
                return conexoesAtivas;
            } catch (error) {
                return 0;
            }
        }

        async function excluirUsuarioAPI(contaId) {
            try {
                const cliente = clientes.find((c) => c.id === contaId) || {};
                const { data: usuarios, error: errUsers } = await supabase
                    .from('SAAS_Usuarios')
                    .select('id, auth_user_id, Email')
                    .eq('contaId', contaId);
                if (errUsers) throw errUsers;

                // Apaga na Evolution/UazAPI as instâncias das conexões antes de o banco perder os dados delas.
                try {
                    const respConexoes = await fetch(EXCLUIR_CONEXOES_CONTA_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contaId })
                    });
                    const resultadoConexoes = await respConexoes.json().catch(() => ({}));
                    if (!respConexoes.ok) {
                        console.warn('Instâncias das conexões não foram excluídas:', respConexoes.status, resultadoConexoes);
                        showWarning('Não foi possível excluir as instâncias das conexões no servidor do WhatsApp. Verifique-as manualmente.');
                    } else if (resultadoConexoes.falhas && resultadoConexoes.falhas.length) {
                        console.warn('Instâncias não excluídas:', resultadoConexoes.falhas);
                        const nomes = resultadoConexoes.falhas.map((f) => f.instanceName || f.id).join(', ');
                        showWarning('Não foi possível excluir no servidor do WhatsApp: ' + nomes + '. Verifique-as manualmente.');
                    }
                } catch (errConexoes) {
                    console.warn('Erro ao excluir instâncias das conexões, seguindo com o banco:', errConexoes);
                    showWarning('Não foi possível excluir as instâncias das conexões no servidor do WhatsApp. Verifique-as manualmente.');
                }

                const authIds = [...new Set((usuarios || []).map((u) => u.auth_user_id).filter(Boolean))];
                for (const uid of authIds) {
                    const usuario = (usuarios || []).find((u) => u.auth_user_id === uid) || {};
                    try {
                        const response = await fetch(EXCLUIR_AUTH_USER_URL, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                auth_user_id: uid,
                                contaId,
                                email: usuario.Email || cliente.Email || cliente.email || ''
                            })
                        });
                        if (!response.ok) {
                            console.warn('n8n não excluiu o Auth, seguindo com o banco:', response.status);
                        }
                    } catch (errN8n) {
                        console.warn('Erro na requisição do n8n, seguindo com o banco:', errN8n);
                    }
                }

                const { data, error } = await supabase.rpc('f_admin_excluir_conta_cascade', { p_conta_id: contaId });
                if (error) throw error;
                if (data && data.ok === false) {
                    throw new Error(data.erro || 'Erro ao excluir conta');
                }
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro ao excluir conta:', error);
                throw error;
            }
        }

        // Função para buscar contas (clientes) do Supabase
        async function fetchContas() {
            showLoading('clientes-table-body', 'Carregando contas...');
            try {
                const { data: contasData, error } = await supabase
                    .from('SAAS_Contas')
                    .select('*, SAAS_Planos(nome, preco)')
                    .order('created_at', { ascending: false });
                if (error) throw error;

                // Contato (nome/telefone): RPC super admin (bypassa RLS) → fallback SAAS_Usuarios
                let contatoPorConta = {};
                const { data: contatosRpc, error: rpcContatosErr } = await supabase.rpc('f_admin_contatos_clientes');
                if (!rpcContatosErr && Array.isArray(contatosRpc)) {
                    contatosRpc.forEach((row) => {
                        const key = String(row.conta_id || row.contaId || '');
                        if (key) contatoPorConta[key] = { nome: row.nome || '', telefone: row.telefone || '' };
                    });
                } else {
                    const { data: usuariosData, error: usuariosError } = await supabase
                        .from('SAAS_Usuarios')
                        .select('contaId, nome, telefone, Email, funcao, created_at');
                    if (usuariosError) throw usuariosError;
                    const porConta = {};
                    (usuariosData || []).forEach((u) => {
                        if (!u.contaId) return;
                        const key = String(u.contaId);
                        if (!porConta[key]) porConta[key] = [];
                        porConta[key].push(u);
                    });
                    Object.keys(porConta).forEach((key) => {
                        const conta = (contasData || []).find((c) => String(c.id) === key);
                        const escolhido = escolherUsuarioContatoConta(porConta[key], conta?.email);
                        contatoPorConta[key] = {
                            nome: escolhido?.nome || '',
                            telefone: escolhido?.telefone || ''
                        };
                    });
                }

                const raw = contasData || [];
                clientes = raw.map(c => {
                    const plano = c.SAAS_Planos || {};
                    const contato = contatoPorConta[String(c.id)] || {};
                    return {
                        id: c.id,
                        created_at: c.created_at,
                        status: c.status,
                        dataValidade: c.dataValidade,
                        plano: c.plano,
                        plano_id: c.plano,
                        plano_nome: plano.nome,
                        plano_preco: plano.preco,
                        email: c.email,
                        Email: c.email,
                        nome: contato.nome || '',
                        telefone: contato.telefone || '',
                        tokens: c.tokens
                    };
                });
                clientesOriginais = [...clientes];
                resetClientesPagination();
                renderClientesTable();
                loadClientesData();
                const dashboardTab = document.getElementById('dashboard-content');
                if (dashboardTab && dashboardTab.classList.contains('active')) loadDashboardData();
            } catch (error) {
                console.error('Erro ao carregar contas:', error);
                showLoading('clientes-table-body', 'Erro ao carregar contas.');
            }
        }

        // ===== SUPABASE MANAGEMENT API (E-mails e SMTP) =====
        const SUPABASE_MANAGEMENT_BASE = 'https://api.supabase.com/v1';
        const WEBHOOK_SYNC_SUPABASE_URL = '__HUB_BACK_URL__/sincronizar-supabase';
        const WEBHOOK_EMAIL_SUPABASE_URL = '__HUB_BACK_URL__/email-supabase';
        const WEBHOOK_ALTERAR_SMTP_URL = '__HUB_BACK_URL__/alterar-credencial-smtp';
        const WEBHOOK_PERSONALIZAR_SAAS_URL = '__HUB_BACK_URL__/personalizar-saas';
        const SUPABASE_AUTH_SITE_URL = '__HUB_BACK_URL__';
        /** Webhook n8n (ou backend) que envia e-mail com Nodemailer/SMTP usando o body JSON. */
        const ENVIAR_TESTE_EMAIL_URL = '__HUB_BACK_URL__/enviar-teste-email';

        function getSupabaseProjectRef() {
            const url = SUPABASE_URL;
            const m = url.match(/https?:\/\/([^.]+)\.supabase\.co/);
            return m ? m[1] : null;
        }

        function getSupabasePat() {
            const input = document.getElementById('supabase-pat');
            return (input && input.value.trim()) ? input.value.trim() : '';
        }

        async function fetchConfigEmailsFromDb() {
            const { data, error } = await supabase.from('SAAS_Config_Emails').select('*').eq('id', 1).single();
            if (error && error.code !== 'PGRST116') throw error;
            return data || null;
        }

        /** Resolve credenciais SMTP dos campos do modal + linha no banco (inputs têm prioridade). */
        async function getSmtpConfigParaEnvio() {
            const current = await fetchConfigEmailsFromDb().catch(() => null);
            const adminEmail = (document.getElementById('smtp-admin-email')?.value || '').trim();
            const senderName = (document.getElementById('smtp-sender-name')?.value || '').trim();
            const host = (document.getElementById('smtp-host')?.value || '').trim();
            const port = parseInt(document.getElementById('smtp-port')?.value, 10) || 587;
            const user = (document.getElementById('smtp-user')?.value || '').trim();
            const passRaw = document.getElementById('smtp-pass')?.value || '';
            const smtp_pass = passRaw.length > 0 ? passRaw : (current?.smtp_apikey || '');
            return {
                smtp_email: adminEmail || (current?.smtp_email || ''),
                smtp_name: (senderName || adminEmail) || (current?.smtp_name || ''),
                smtp_host: host || (current?.smtp_host || ''),
                smtp_port: port || (current?.smtp_port || 587),
                smtp_user: user || (current?.smtp_user || ''),
                smtp_apikey: smtp_pass
            };
        }

        async function enviarTesteEmailSmtp(para) {
            const cfg = await getSmtpConfigParaEnvio();
            if (!para || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(para)) {
                throw new Error('Indique um e-mail de destino válido.');
            }
            if (!cfg.smtp_host || !cfg.smtp_user || !cfg.smtp_email) {
                throw new Error('Configure host, usuário e e-mail remetente (SMTP) antes do teste.');
            }
            if (!cfg.smtp_apikey) {
                throw new Error('Informe a senha SMTP no modal ou guarde a configuração no banco primeiro.');
            }
            let assunto;
            let html;
            if (activeEmailTemplate === 'recovery') {
                assunto = (document.getElementById('email-recovery-subject')?.value || '').trim() || 'Redefina sua senha';
                html = (document.getElementById('email-recovery-content')?.value || '').trim();
            } else {
                assunto = (document.getElementById('email-confirmation-subject')?.value || '').trim() || 'Bem-vindo ao __HUB_NOME__';
                html = (document.getElementById('email-confirmation-content')?.value || '').trim();
            }
            if (!html) {
                throw new Error('Preencha o HTML do template selecionado (aba Código Fonte) antes de enviar o teste.');
            }
            const smtp_port = String(cfg.smtp_port || 587);
            /* Mesmo padrao de fetch que salvar SMTP (WEBHOOK_ALTERAR_SMTP_URL): POST + JSON + campos smtp idênticos */
            const res = await fetch(ENVIAR_TESTE_EMAIL_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    smtp_email: cfg.smtp_email,
                    smtp_name: cfg.smtp_name,
                    smtp_host: cfg.smtp_host,
                    smtp_port: smtp_port,
                    smtp_user: cfg.smtp_user,
                    smtp_apikey: cfg.smtp_apikey,
                    para,
                    assunto,
                    html
                })
            });
            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || 'Erro ao enviar e-mail de teste para o webhook.');
            }
            const text = await res.text();
            let json = null;
            try {
                json = text ? JSON.parse(text) : null;
            } catch (_) { /* resposta texto simples — ok se HTTP 200 */ }
            if (json && (json.erro === true || json.ok === false || json.success === false)) {
                throw new Error(json.mensagem || json.message || json.error || 'O servidor recusou o envio.');
            }
        }

        /** Grava apenas os campos presentes em `payload` na linha id=1 (PAT, SMTP, templates). */
        async function saveConfigEmailsToDb(payload) {
            const { id: _ignoreId, ...rest } = payload || {};
            const merged = { ...rest };
            Object.keys(merged).forEach((k) => {
                if (merged[k] === undefined) delete merged[k];
            });
            merged.updated_at = new Date().toISOString();
            const { data, error } = await supabase.from('SAAS_Config_Emails').update(merged).eq('id', 1).select('id');
            if (error) throw error;
            if (!data || data.length === 0) {
                const { error: insErr } = await supabase.from('SAAS_Config_Emails').upsert({ id: 1, ...merged }, { onConflict: 'id' });
                if (insErr) throw insErr;
            }
        }

        // ===== API OFICIAL (Meta / WhatsApp) =====
        let apiOficialSecretSalvo = false;

        async function fetchConfigApiOficialFromDb() {
            const { data, error } = await supabase.from('SAAS_Config_ApiOficial').select('*').eq('id', 1).single();
            if (error && error.code !== 'PGRST116') throw error;
            return data || null;
        }

        async function saveConfigApiOficialToDb(payload) {
            const { id: _ignoreId, ...rest } = payload || {};
            const merged = { ...rest };
            Object.keys(merged).forEach((k) => {
                if (merged[k] === undefined) delete merged[k];
            });
            merged.updated_at = new Date().toISOString();
            const { error } = await supabase.from('SAAS_Config_ApiOficial').update(merged).eq('id', 1);
            if (error) throw error;
        }

        const API_OFICIAL_WEBHOOK_BASE_DEFAULT = '__HUB_BACK_URL__';

        function getApiOficialWebhookBase() {
            const origin = window.location.origin;
            const path = window.location.pathname || '';
            if (path === '/webhook' || path.startsWith('/webhook/')) {
                return origin + '/webhook';
            }
            return API_OFICIAL_WEBHOOK_BASE_DEFAULT;
        }

        function atualizarUrlsMetaApiOficial() {
            const base = getApiOficialWebhookBase();
            let host = '__HUB_BACK_HOST__';
            let origin = '__HUB_BACK_ORIGIN__';
            try {
                const baseUrl = new URL(base);
                host = baseUrl.hostname;
                origin = baseUrl.origin;
            } catch (e) { /* mantém fallback */ }

            const urls = {
                redirect: base + '/conexoes',
                webhook: base + '/eventsmeta',
                domain: host,
                site: base,
                privacidade: base + '/politica-de-privacidade',
                termos: base + '/termos-de-uso'
            };

            const redirectEl = document.getElementById('api-oficial-url-redirect');
            const webhookEl = document.getElementById('api-oficial-url-webhook');
            const domainEl = document.getElementById('api-oficial-url-domain');
            const siteEl = document.getElementById('api-oficial-url-site');
            const privacidadeEl = document.getElementById('api-oficial-url-privacidade');
            const termosEl = document.getElementById('api-oficial-url-termos');

            if (redirectEl) {
                redirectEl.textContent = urls.redirect;
                redirectEl.title = urls.redirect;
            }
            if (webhookEl) {
                webhookEl.textContent = urls.webhook;
                webhookEl.title = urls.webhook;
            }
            if (domainEl) {
                domainEl.textContent = urls.domain;
                domainEl.title = urls.domain;
            }
            if (siteEl) {
                siteEl.textContent = urls.site;
                siteEl.title = urls.site;
            }
            if (privacidadeEl) {
                privacidadeEl.textContent = urls.privacidade;
                privacidadeEl.title = urls.privacidade;
            }
            if (termosEl) {
                termosEl.textContent = urls.termos;
                termosEl.title = urls.termos;
            }

            window.__apiOficialMetaUrls = urls;
        }

        function aplicarVerifyTokenMetaApiOficial(verifyToken) {
            const token = String(verifyToken || '').trim();
            if (!window.__apiOficialMetaUrls) window.__apiOficialMetaUrls = {};
            window.__apiOficialMetaUrls.verifyToken = token;
            const el = document.getElementById('api-oficial-url-verify-token');
            if (el) {
                el.textContent = token || '—';
                el.title = token || 'Token de verificação do webhook';
            }
        }

        function copiarUrlMetaApiOficial(tipo) {
            const urls = window.__apiOficialMetaUrls;
            if (!urls || !urls[tipo]) {
                atualizarUrlsMetaApiOficial();
            }
            const text = (window.__apiOficialMetaUrls || {})[tipo];
            if (!text) return;

            const labels = {
                redirect: 'URI de redirecionamento',
                webhook: 'URL de webhook',
                verifyToken: 'Token de verificação',
                domain: 'Domínio',
                site: 'URL do site',
                privacidade: 'Política de Privacidade',
                termos: 'Termos de Uso'
            };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text)
                    .then(() => showToast((labels[tipo] || 'URL') + ' copiada.', 'success'))
                    .catch(() => showToast('Não foi possível copiar. Copie manualmente.', 'error'));
            } else {
                showToast('Copie manualmente: ' + text, 'info');
            }
        }

        
        let uazapiTokenSalvo = false;

        async function fetchConfigUazapiFromDb() {
            const { data, error } = await supabase.from('SAAS_Config_Uazapi').select('*').eq('id', 1).maybeSingle();
            if (error) throw error;
            return data || null;
        }

        async function saveConfigUazapiToDb(payload) {
            const merged = { ...(payload || {}) };
            Object.keys(merged).forEach((k) => {
                if (merged[k] === undefined) delete merged[k];
            });
            merged.updated_at = new Date().toISOString();
            const { error } = await supabase.from('SAAS_Config_Uazapi').update(merged).eq('id', 1);
            if (error) throw error;
        }

        async function loadUazapiData() {
            try {
                const row = await fetchConfigUazapiFromDb();
                const urlInput = document.getElementById('uazapi-url');
                const tokenInput = document.getElementById('uazapi-token');
                const hint = document.getElementById('uazapi-token-hint');
                if (!urlInput || !tokenInput) return;
                urlInput.value = (row && row.url) ? row.url : '';
                tokenInput.value = '';
                uazapiTokenSalvo = !!(row && row.token && String(row.token).trim());
                if (hint) {
                    hint.textContent = uazapiTokenSalvo
                        ? 'Admin Token já configurado. Deixe em branco para manter o valor atual.'
                        : 'Token administrativo (header admintoken). Usado apenas no servidor ao criar instâncias.';
                }
                atualizarStatusUazapi(urlInput.value, uazapiTokenSalvo);
            } catch (err) {
                console.error('Erro ao carregar config UazAPI:', err);
                showToast('Não foi possível carregar a configuração da UazAPI.', 'error');
            }
        }

        function atualizarStatusUazapi(url, tokenOk) {
            const pill = document.getElementById('uazapi-status-pill');
            const text = document.getElementById('uazapi-status-text');
            const pronto = !!(url && String(url).trim()) && !!tokenOk;
            if (pill) {
                pill.textContent = pronto ? 'Configurado' : 'Pendente';
                pill.classList.toggle('is-configurado', pronto);
                pill.classList.toggle('is-pendente', !pronto);
                pill.style.background = '';
                pill.style.color = '';
            }
            if (text) {
                text.textContent = pronto
                    ? 'URL e token prontos. Defina UazAPI nos planos que devem usar esta API.'
                    : 'Preencha URL e token para ativar.';
            }
        }

        async function salvarConfigUazapi() {
            const url = (document.getElementById('uazapi-url')?.value || '').trim().replace(/\/+$/, '');
            const tokenRaw = (document.getElementById('uazapi-token')?.value || '').trim();
            const btn = document.getElementById('uazapi-save-btn');
            if (!url) {
                showToast('Informe a URL da UazAPI.', 'error');
                return;
            }
            if (!uazapiTokenSalvo && !tokenRaw) {
                showToast('Informe o Admin Token.', 'error');
                return;
            }
            const payload = { url };
            if (tokenRaw) payload.token = tokenRaw;
            try {
                if (btn) btn.disabled = true;
                await saveConfigUazapiToDb(payload);
                uazapiTokenSalvo = true;
                const tokenInput = document.getElementById('uazapi-token');
                const hint = document.getElementById('uazapi-token-hint');
                if (tokenInput) tokenInput.value = '';
                if (hint) hint.textContent = 'Admin Token já configurado. Deixe em branco para manter o valor atual.';
                atualizarStatusUazapi(url, true);
                showToast('Configuração da UazAPI salva com sucesso.', 'success');
            } catch (err) {
                console.error('Erro ao salvar config UazAPI:', err);
                showToast('Não foi possível salvar a configuração da UazAPI.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        }


        async function loadApiOficialData() {
            atualizarUrlsMetaApiOficial();
            try {
                const row = await fetchConfigApiOficialFromDb();
                const appIdInput = document.getElementById('api-oficial-app-id');
                const secretInput = document.getElementById('api-oficial-app-secret');
                const configIdInput = document.getElementById('api-oficial-config-id');
                const secretHint = document.getElementById('api-oficial-secret-hint');
                const visivelInput = document.getElementById('api-oficial-visivel');
                if (!appIdInput || !secretInput || !configIdInput) return;

                appIdInput.value = (row && row.app_id) ? row.app_id : '';
                configIdInput.value = (row && row.config_id) ? row.config_id : '';
                if (visivelInput) visivelInput.checked = !!(row && row.visivel === true);
                secretInput.value = '';
                apiOficialSecretSalvo = !!(row && row.app_secret && String(row.app_secret).trim());
                if (secretHint) {
                    secretHint.textContent = apiOficialSecretSalvo
                        ? 'App Secret já configurado. Deixe em branco para manter o valor atual.'
                        : 'Usado pelo n8n para trocar o code por token. Nunca é exibido no navegador dos clientes.';
                }
                aplicarVerifyTokenMetaApiOficial(row && row.verifyToken);
            } catch (err) {
                console.error('Erro ao carregar config API Oficial:', err);
                showToast('Não foi possível carregar a configuração da API Oficial.', 'error');
            }
        }

        async function salvarConfigApiOficial() {
            const appId = (document.getElementById('api-oficial-app-id')?.value || '').trim();
            const appSecretRaw = document.getElementById('api-oficial-app-secret')?.value || '';
            const appSecret = appSecretRaw.trim();
            const configId = (document.getElementById('api-oficial-config-id')?.value || '').trim();
            const visivel = document.getElementById('api-oficial-visivel')?.checked === true;
            const btn = document.getElementById('api-oficial-save-btn');

            if (!appId || !configId) {
                showToast('Preencha App ID e Config ID.', 'error');
                return;
            }
            if (!apiOficialSecretSalvo && !appSecret) {
                showToast('Informe o App Secret.', 'error');
                return;
            }

            const payload = { app_id: appId, config_id: configId, visivel };
            if (appSecret) payload.app_secret = appSecret;

            try {
                if (btn) btn.disabled = true;
                await saveConfigApiOficialToDb(payload);
                apiOficialSecretSalvo = true;
                const secretInput = document.getElementById('api-oficial-app-secret');
                const secretHint = document.getElementById('api-oficial-secret-hint');
                if (secretInput) secretInput.value = '';
                if (secretHint) {
                    secretHint.textContent = 'App Secret já configurado. Deixe em branco para manter o valor atual.';
                }
                showToast('Configuração da API Oficial salva com sucesso.', 'success');
            } catch (err) {
                console.error('Erro ao salvar config API Oficial:', err);
                showToast('Não foi possível salvar a configuração da API Oficial.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        async function fetchAuthConfig() {
            const pat = getSupabasePat();
            const ref = getSupabaseProjectRef();
            if (!pat || !ref) {
                throw new Error('Informe o Token de Acesso Supabase (PAT) na aba E-mails.');
            }
            const res = await fetch(`${SUPABASE_MANAGEMENT_BASE}/projects/${ref}/config/auth`, {
                headers: { 'Authorization': `Bearer ${pat}` }
            });
            if (!res.ok) {
                const err = await res.text();
                throw new Error(res.status === 401 ? 'Token inválido ou expirado.' : (err || `Erro ${res.status}`));
            }
            return res.json();
        }

        async function patchAuthConfig(payload, patOverride = '', webhookUrl = WEBHOOK_SYNC_SUPABASE_URL) {
            const pat = patOverride || getSupabasePat();
            const ref = getSupabaseProjectRef();
            if (!pat || !ref) {
                throw new Error('Informe o Token de Acesso Supabase (PAT) na aba E-mails.');
            }
            const current = await fetchConfigEmailsFromDb().catch(() => null);
            const smtp = await getSmtpConfigParaEnvio().catch(() => null);
            const res = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${pat}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    project_ref: ref,
                    supabase_pat: pat,
                    external_email_enabled: true,
                    payload,
                    smtp_email: smtp?.smtp_email || current?.smtp_email || null,
                    smtp_name: smtp?.smtp_name || current?.smtp_name || null,
                    smtp_host: smtp?.smtp_host || current?.smtp_host || null,
                    smtp_port: String(smtp?.smtp_port || current?.smtp_port || 587),
                    smtp_user: smtp?.smtp_user || current?.smtp_user || null,
                    smtp_apikey: smtp?.smtp_apikey || current?.smtp_apikey || null,
                    assunto_email_novousuario: current?.assunto_email_novousuario || null,
                    html_email_novousuario: current?.html_email_novousuario || null,
                    assunto_email_redefinirsenha: current?.assunto_email_redefinirsenha || null,
                    html_email_redefinirsenha: current?.html_email_redefinirsenha || null
                })
            });
            if (!res.ok) {
                const err = await res.text();
                throw new Error(res.status === 401 ? 'Token inválido ou expirado.' : (err || `Erro ${res.status}`));
            }
            return res.json();
        }

        /** Envia configuração SMTP para o Auth do Supabase quando PAT + SMTP estao completos. */
        async function syncSmtpConfigToSupabaseIfPossible(patOverride = '') {
            const pat = patOverride || getSupabasePat();
            if (!pat) return { sent: false, reason: 'missing_pat' };
            const smtp = await getSmtpConfigParaEnvio();
            if (!smtp.smtp_email || !smtp.smtp_host || !smtp.smtp_user || !smtp.smtp_apikey) {
                return { sent: false, reason: 'missing_smtp' };
            }
            try {
                const current = await fetchConfigEmailsFromDb().catch(() => null);
                const recoverySubjectInput = (document.getElementById('email-recovery-subject')?.value || '').trim();
                const recoveryHtmlInput = (document.getElementById('email-recovery-content')?.value || '').trim();
                const recoverySubject = recoverySubjectInput || (current?.assunto_email_redefinirsenha || 'Redefina sua senha');
                const recoveryHtml = recoveryHtmlInput || (current?.html_email_redefinirsenha || DEFAULT_EMAIL_RECOVERY);

                await patchAuthConfig({
                    external_email_enabled: true,
                    site_url: SUPABASE_AUTH_SITE_URL,
                    smtp_admin_email: smtp.smtp_email,
                    smtp_sender_name: smtp.smtp_name || smtp.smtp_email,
                    smtp_host: smtp.smtp_host,
                    smtp_port: String(smtp.smtp_port || 587),
                    smtp_user: smtp.smtp_user,
                    smtp_pass: smtp.smtp_apikey,
                    mailer_subjects_recovery: recoverySubject,
                    mailer_templates_recovery_content: recoveryHtml
                }, pat);
                return { sent: true };
            } catch (e) {
                const msg = String(e?.message || '');
                if (msg.includes('Failed to fetch') || msg.includes('CORS') || msg.includes('NetworkError')) {
                    return { sent: false, reason: 'cors_blocked' };
                }
                return { sent: false, reason: 'sync_failed', error: msg };
            }
        }

        const EMAIL_LOGO_URL = '__HUB_LOGO_URL__';
        // Sem logo cadastrada a URL é uma imagem gerada (data:), que e-mail não mostra: vai o nome em texto.
        const EMAIL_LOGO_HTML = /^https?:\/\//i.test(EMAIL_LOGO_URL)
            ? `<img src="${EMAIL_LOGO_URL}" alt="__HUB_NOME__">`
            : '<span style="font-size:26px;font-weight:800;color:#__HUB_COR__;">__HUB_NOME__</span>';
        const EMAIL_BOASVINDAS_LOGIN_URL = '__HUB_BACK_URL__/login';
        const EMAIL_PREVIEW_STYLES = '<meta charset="utf-8"><style>body{margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;background:#0f0f0f;color:#e5e5e5;line-height:1.6;} .email-wrap{max-width:520px;margin:0 auto;} .logo{text-align:center;margin-bottom:28px;} .logo img{max-height:52px;width:auto;display:block;margin:0 auto;} .logo span{font-size:1.5rem;font-weight:700;color:#__HUB_COR__;display:block;margin-top:8px;} .card{background:#1a1a1a;border-radius:12px;padding:28px;border:1px solid rgba(37,211,102,0.25);} h1{color:#__HUB_COR__;font-size:1.35rem;margin:0 0 16px 0;} p{margin:0 0 12px 0;color:#ccc;} a.btn{display:inline-block;background:#__HUB_COR__;color:#0f0f0f !important;text-decoration:none;padding:12px 24px;border-radius:8px;font-weight:600;margin-top:16px;} a.btn:hover{opacity:0.9;} .footer{text-align:center;margin-top:24px;font-size:0.8rem;color:#666;}</style>';

        const DEFAULT_EMAIL_CONFIRMATION = `<style>
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f8fafc;
            color: #334155;
        }
        .wrapper {
            width: 100%;
            background-color: #f8fafc;
            padding: 40px 20px;
        }
        .main-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }
        .header {
            text-align: center;
            padding: 40px 40px 20px 40px;
        }
        .logo-container {
            display: inline-block;
            margin-bottom: 20px;
        }
        .logo-container img {
            max-height: 56px;
            width: auto;
            display: block;
            margin: 0 auto;
        }
        .content {
            padding: 0 40px 40px 40px;
        }
        h1 {
            color: #0f172a;
            font-size: 24px;
            font-weight: 800;
            margin: 0 0 16px 0;
            text-align: center;
        }
        p {
            font-size: 16px;
            line-height: 24px;
            color: #475569;
            margin: 0 0 24px 0;
            text-align: center;
        }
        .credentials-box {
            background-color: #f1f5f9;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 32px;
        }
        .credentials-item {
            margin: 0 0 12px 0;
            font-size: 15px;
            color: #334155;
        }
        .credentials-item:last-child {
            margin: 0;
        }
        .credentials-label {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #64748b;
            font-weight: 700;
            display: block;
            margin-bottom: 4px;
        }
        .credentials-value {
            font-weight: 700;
            color: #0f172a;
            font-size: 16px;
        }
        .btn-container {
            text-align: center;
        }
        .btn {
            display: inline-block;
            background-color: #__HUB_COR__;
            color: #ffffff !important;
            font-size: 16px;
            font-weight: 700;
            text-decoration: none;
            padding: 16px 32px;
            border-radius: 10px;
        }
        .footer {
            text-align: center;
            padding: 30px 20px;
            font-size: 13px;
            color: #94a3b8;
        }
        </style>
<div class="wrapper">
        <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
                <td align="center">
                    <table class="main-container" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <td class="header">
                                <div class="logo-container">${EMAIL_LOGO_HTML}</div>
                            </td>
                        </tr>
                        <tr>
                            <td class="content">
                                <h1>Seja bem-vindo(a)! 🎉</h1>
                                <p>Sua conta foi criada com sucesso e a sua plataforma ja está pronta para ser utilizada.</p>
                                <table width="100%" border="0" cellpadding="0" cellspacing="0" class="credentials-box">
                                    <tr>
                                        <td>
                                            <p class="credentials-item" style="text-align: left;">
                                                <span class="credentials-label">E-mail de acesso</span>
                                                <span class="credentials-value">[Email]</span>
                                            </p>
                                            <p class="credentials-item" style="text-align: left;">
                                                <span class="credentials-label">Senha</span>
                                                <span class="credentials-value">Padrao123456</span>
                                            </p>
                                        </td>
                                    </tr>
                                </table>
                                <p style="font-size: 15px; color: #475569;">Clique no botao abaixo para acessar a pagina de login e fazer login.</p>
                                <div class="btn-container">
                                    <a href="${EMAIL_BOASVINDAS_LOGIN_URL}" class="btn">Acessar minha conta</a>
                                </div>
                                <p style="margin-top: 32px; font-size: 14px; color: #64748b;">
                                    Guarde estes dados com segurança. Se precisar de ajuda, entre em contato com o suporte.
                                </p>
                            </td>
                        </tr>
                    </table>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <td class="footer">
                                <p style="margin: 0 0 10px 0;">© 2026 __HUB_NOME__. Todos os direitos reservados.</p>
                                <p style="margin: 0; font-size: 12px;">Se voce nao se cadastrou em nossa plataforma, por favor, ignore este e-mail.</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
</div>`;

        const DEFAULT_EMAIL_RECOVERY = `<style>
        body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
        body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f8fafc;
            color: #334155;
        }
        .wrapper {
            width: 100%;
            background-color: #f8fafc;
            padding: 40px 20px;
        }
        .main-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
            border: 1px solid #e2e8f0;
        }
        .header {
            text-align: center;
            padding: 40px 40px 20px 40px;
        }
        .logo-container {
            display: inline-block;
            margin-bottom: 20px;
        }
        .logo-container img {
            max-width: 200px;
            width: 100%;
            max-height: 56px;
            height: auto;
            display: block;
            margin: 0 auto;
        }
        .content {
            padding: 0 40px 40px 40px;
        }
        h1 {
            color: #0f172a;
            font-size: 24px;
            font-weight: 800;
            margin: 0 0 16px 0;
            text-align: center;
        }
        p {
            font-size: 16px;
            line-height: 24px;
            color: #475569;
            margin: 0 0 24px 0;
            text-align: center;
        }
        .btn-container {
            text-align: center;
        }
        .btn {
            display: inline-block;
            background-color: #__HUB_COR__;
            color: #ffffff !important;
            font-size: 16px;
            font-weight: 700;
            text-decoration: none;
            padding: 16px 32px;
            border-radius: 10px;
        }
        .footer {
            text-align: center;
            padding: 30px 20px;
            font-size: 13px;
            color: #94a3b8;
        }
        </style>
<div class="wrapper">
        <table border="0" cellpadding="0" cellspacing="0" width="100%">
            <tr>
                <td align="center">
                    <table class="main-container" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <td class="header">
                                <div class="logo-container">${EMAIL_LOGO_HTML}</div>
                            </td>
                        </tr>
                        <tr>
                            <td class="content">
                                <h1>Redefinir senha</h1>
                                <p>Recebemos uma solicitação para redefinir a senha da sua conta.</p>
                                <p style="font-size: 15px; color: #475569;">Clique no botao abaixo para criar uma nova senha. Esse link pode expirar em pouco tempo.</p>
                                <div class="btn-container">
                                    <a href="[ .ConfirmationURL ]" class="btn">Redefinir senha</a>
                                </div>
                                <p style="margin-top: 12px; font-size: 12px; color: #94a3b8;">Token: [ .Token ] • Site: [ .SiteURL ] • E-mail: [ .Email ]</p>
                                <p style="margin-top: 24px; font-size: 14px; color: #64748b;">Se voce nao solicitou esta ação, ignore este e-mail. Sua senha atual permanecerá a mesma.</p>
                            </td>
                        </tr>
                    </table>
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px;">
                        <tr>
                            <td class="footer">
                                <p style="margin: 0 0 10px 0;">© 2026 __HUB_NOME__. Todos os direitos reservados.</p>
                                <p style="margin: 0; font-size: 12px;">Este é um e-mail automático de segurança da sua conta.</p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
</div>`;

        function wrapEmailForPreview(bodyHtml) {
            const raw = (bodyHtml || '').trim();
            if (/^<!DOCTYPE\s+html/i.test(raw) || /^<html[\s>]/i.test(raw)) {
                return raw;
            }
            if (/^<style[\s>]/i.test(raw)) {
                return '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;padding:16px;background:#0f172a;">' + raw + '</body></html>';
            }
            return '<!DOCTYPE html><html><head>' + EMAIL_PREVIEW_STYLES + '</head><body>' + raw + '</body></html>';
        }

        function setEmailPreview(iframeId, textareaId) {
            const iframe = document.getElementById(iframeId);
            const textarea = document.getElementById(textareaId);
            if (!iframe || !textarea) return;
            const html = (textarea.value || '').trim();
            if (!html) return;
            const doc = wrapEmailForPreview(html);
            iframe.srcdoc = doc;
            iframe.onload = function() {
                try {
                    const doc = iframe.contentDocument;
                    if (doc && doc.body) {
                        doc.body.contentEditable = 'true';
                        doc.body.spellcheck = false;
                        doc.designMode = 'on';
                        doc.body.addEventListener('blur', function syncBlur() {
                            const inner = doc.body.innerHTML;
                            textarea.value = inner;
                        });
                        doc.body.addEventListener('input', function() {
                            textarea.value = doc.body.innerHTML;
                        });
                    }
                } catch (e) { /* cross-origin or security */ }
            };
        }

        function syncPreviewFromTextarea(textareaId, iframeId) {
            const textarea = document.getElementById(textareaId);
            const iframe = document.getElementById(iframeId);
            if (!textarea || !iframe) return;
            const html = (textarea.value || '').trim();
            iframe.srcdoc = wrapEmailForPreview(html);
        }

        let activeEmailTemplate = 'confirmation';
        let activeEmailViewMode = 'preview';
        const emailTemplateNeedsSave = { confirmation: false, recovery: false };

        function renderEmailTemplateSaveWarnings() {
            const confBadge = document.getElementById('email-template-confirmation-unsaved');
            const recBadge = document.getElementById('email-template-recovery-unsaved');
            const confAlert = document.getElementById('email-confirmation-unsaved-alert');
            const recAlert = document.getElementById('email-recovery-unsaved-alert');
            const confSave = document.getElementById('salvar-confirmacao-email');
            const recSave = document.getElementById('salvar-recovery-email');

            if (confBadge) confBadge.classList.toggle('emails-hidden', !emailTemplateNeedsSave.confirmation);
            if (recBadge) recBadge.classList.toggle('emails-hidden', !emailTemplateNeedsSave.recovery);
            if (confAlert) confAlert.classList.toggle('emails-hidden', !emailTemplateNeedsSave.confirmation);
            if (recAlert) recAlert.classList.toggle('emails-hidden', !emailTemplateNeedsSave.recovery);
            if (confSave) confSave.classList.remove('emails-save-btn--attention');
            if (recSave) recSave.classList.remove('emails-save-btn--attention');
        }

        function updateEmailStatusCards() {
            const pat = getSupabasePat();
            const emailsTabWarningIcon = document.getElementById('emails-tab-warning-icon');
            const patPill = document.getElementById('emails-pat-status-pill');
            const hasPat = !!pat;
            if (patPill) {
                patPill.textContent = hasPat ? 'Configurado' : 'Pendente';
                patPill.classList.toggle('is-muted', !hasPat);
            }

            const smtpProviderLabel = document.getElementById('emails-smtp-provider-label');
            const smtpStatusPill = document.getElementById('emails-smtp-status-pill');
            const smtpHost = (document.getElementById('smtp-host')?.value || '').trim();
            const smtpUser = (document.getElementById('smtp-user')?.value || '').trim();
            const smtpAdmin = (document.getElementById('smtp-admin-email')?.value || '').trim();
            const isSmtpConfigured = !!(smtpHost && smtpUser && smtpAdmin);
            if (smtpProviderLabel) {
                smtpProviderLabel.textContent = isSmtpConfigured ? smtpHost : 'Nao configurado';
            }
            if (smtpStatusPill) {
                smtpStatusPill.textContent = isSmtpConfigured ? 'Ativo' : 'Pendente';
                smtpStatusPill.classList.toggle('is-muted', !isSmtpConfigured);
            }
            if (emailsTabWarningIcon) {
                const hasPending = !hasPat || !isSmtpConfigured;
                emailsTabWarningIcon.classList.toggle('emails-hidden', !hasPending);
            }
        }

        function setEmailViewMode(mode) {
            activeEmailViewMode = mode === 'html' ? 'html' : 'preview';
            const confPreview = document.getElementById('email-confirmation-preview-wrap');
            const recPreview = document.getElementById('email-recovery-preview-wrap');
            const confHtml = document.getElementById('html-wrap-confirmation');
            const recHtml = document.getElementById('html-wrap-recovery');
            const btnPreview = document.getElementById('emails-view-preview');
            const btnHtml = document.getElementById('emails-view-html');

            if (btnPreview) btnPreview.classList.toggle('active', activeEmailViewMode === 'preview');
            if (btnHtml) btnHtml.classList.toggle('active', activeEmailViewMode === 'html');

            const showPreview = activeEmailViewMode === 'preview';
            if (activeEmailTemplate === 'confirmation') {
                if (confPreview) confPreview.classList.toggle('emails-hidden', !showPreview);
                if (confHtml) confHtml.classList.toggle('visible', !showPreview);
            } else {
                if (recPreview) recPreview.classList.toggle('emails-hidden', !showPreview);
                if (recHtml) recHtml.classList.toggle('visible', !showPreview);
            }
        }

        function setActiveEmailTemplate(template) {
            activeEmailTemplate = template === 'recovery' ? 'recovery' : 'confirmation';
            const confPanel = document.getElementById('emails-panel-confirmation');
            const recPanel = document.getElementById('emails-panel-recovery');
            const confBtn = document.getElementById('email-template-confirmation');
            const recBtn = document.getElementById('email-template-recovery');
            const confSave = document.getElementById('salvar-confirmacao-email');
            const recSave = document.getElementById('salvar-recovery-email');
            const confToggle = document.getElementById('toggle-html-confirmation');
            const recToggle = document.getElementById('toggle-html-recovery');
            const editorTitle = document.getElementById('emails-editor-title');

            const isConf = activeEmailTemplate === 'confirmation';
            if (confPanel) confPanel.classList.toggle('emails-hidden', !isConf);
            if (recPanel) recPanel.classList.toggle('emails-hidden', isConf);
            if (confBtn) confBtn.classList.toggle('active', isConf);
            if (recBtn) recBtn.classList.toggle('active', !isConf);
            if (confSave) confSave.classList.toggle('emails-hidden', !isConf);
            if (recSave) recSave.classList.toggle('emails-hidden', isConf);
            if (confToggle) confToggle.classList.toggle('emails-hidden', !isConf);
            if (recToggle) recToggle.classList.toggle('emails-hidden', isConf);
            if (editorTitle) editorTitle.textContent = isConf ? 'E-mail de novo usuário' : 'E-mail de Reset de Senha';

            setEmailViewMode(activeEmailViewMode);
            renderEmailTemplateSaveWarnings();
        }

        function normalizeRecoveryTemplatePlaceholders(html) {
            const source = String(html || '');
            return source
                .replaceAll('[ConfirmationURL]', '[ .ConfirmationURL ]')
                .replaceAll('[Token]', '[ .Token ]')
                .replaceAll('[SiteURL]', '[ .SiteURL ]')
                .replaceAll('[Email]', '[ .Email ]');
        }

        async function loadEmailsData() {
            try {
                const row = await fetchConfigEmailsFromDb();
                const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v != null ? v : ''; };
                if (row) {
                    set('supabase-pat', row.supabase_pat);
                    set('email-confirmation-subject', row.assunto_email_novousuario);
                    set('email-confirmation-content', row.html_email_novousuario);
                    set('email-recovery-subject', row.assunto_email_redefinirsenha);
                    set('email-recovery-content', normalizeRecoveryTemplatePlaceholders(row.html_email_redefinirsenha));
                    set('smtp-admin-email', row.smtp_email);
                    set('smtp-sender-name', row.smtp_name);
                    set('smtp-host', row.smtp_host);
                    set('smtp-port', row.smtp_port != null ? row.smtp_port : 587);
                    set('smtp-user', row.smtp_user);
                    set('smtp-pass', row.smtp_apikey);
                } else {
                    set('email-confirmation-subject', 'Bem-vindo ao __HUB_NOME__');
                    set('email-recovery-subject', 'Redefina sua senha');
                }
                const confSubject = document.getElementById('email-confirmation-subject');
                if (confSubject && !confSubject.value.trim()) confSubject.value = 'Bem-vindo ao __HUB_NOME__';
                const recSubject = document.getElementById('email-recovery-subject');
                if (recSubject && !recSubject.value.trim()) recSubject.value = 'Redefina sua senha';
                emailTemplateNeedsSave.confirmation = !((row?.assunto_email_novousuario || '').trim() && (row?.html_email_novousuario || '').trim());
                emailTemplateNeedsSave.recovery = !((row?.assunto_email_redefinirsenha || '').trim() && (row?.html_email_redefinirsenha || '').trim());
                const confContent = document.getElementById('email-confirmation-content');
                const recContent = document.getElementById('email-recovery-content');
                if (confContent && (!confContent.value || !confContent.value.trim())) confContent.value = DEFAULT_EMAIL_CONFIRMATION;
                if (recContent && (!recContent.value || !recContent.value.trim())) recContent.value = DEFAULT_EMAIL_RECOVERY;
                setEmailPreview('email-confirmation-preview', 'email-confirmation-content');
                setEmailPreview('email-recovery-preview', 'email-recovery-content');
                updateEmailStatusCards();
                setActiveEmailTemplate(activeEmailTemplate);
                setEmailViewMode(activeEmailViewMode);
                requestAnimationFrame(function() {
                    requestAnimationFrame(function() {
                        refreshEmailPreviews();
                        renderEmailTemplateSaveWarnings();
                    });
                });
            } catch (e) {
                console.error('Erro ao carregar config e-mails do banco:', e);
            }
        }

        // Função para criar usuário via API (POST para webhook) – como antes
        const CRIAR_USUARIO_URL = '__HUB_BACK_URL__/criar-usuario';
        const EXCLUIR_AUTH_USER_URL = '__HUB_BACK_URL__/excluir-conta';
        const EXCLUIR_CONEXOES_CONTA_URL = '__HUB_BACK_URL__/excluir-conta-conexoes';

        function extrairMensagemErroCriarUsuario(result, status) {
            let raw = '';
            if (result.error && result.error.message) {
                raw = result.error.message;
                const jsonMatch = raw.match(/"msg"\s*:\s*"([^"]+)"/);
                if (jsonMatch) raw = jsonMatch[1].replace(/\\"/g, '"');
            }
            if (!raw) raw = result.message || result.msg || result.error || (typeof result.error === 'string' ? result.error : '');
            if (typeof raw !== 'string') raw = String(raw || '');
            const msg = raw.toLowerCase();
            if (msg.includes('invalid format') || msg.includes('validate email') || msg.includes('email inválido') || msg.includes('invalid email')) return 'E-mail inválido. Verifique o formato (ex: usuario@dominio.com), sem espaços.';
            if (msg.includes('already registered') || msg.includes('already been registered') || msg.includes('email_exists') || msg.includes('already exists') || msg.includes('ja cadastrado') || msg.includes('duplicate')) return 'Este e-mail ja está cadastrado.';
            if (msg.includes('password') || msg.includes('senha') || msg.includes('too short') || msg.includes('weak')) return 'A senha nao atende aos requisitos. Use no minimo 6 caracteres.';
            if (msg.includes('validation_failed') || msg.includes('validation failed')) return raw || 'Erro de validação. Verifique os dados enviados.';
            if (msg.includes('plan') || msg.includes('plano')) return 'Plano inválido ou nao encontrado.';
            return raw || `Erro ao criar usuário (${status || 'erro'}).`;
        }

        async function criarUsuarioAPI(dadosUsuario) {
            try {
                const emailLimpo = (dadosUsuario.email || '').trim();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
                    throw new Error('E-mail inválido. Verifique o formato (ex: usuario@dominio.com), sem espaços.');
                }
                let dataVencimento = dadosUsuario.dataVencimento;
                if (dataVencimento && !dataVencimento.match(/^\d{4}-\d{2}-\d{2}$/)) {
                    const data = new Date(dataVencimento);
                    dataVencimento = data.toISOString().split('T')[0];
                }
                const body = {
                    nome: dadosUsuario.nome || 'Cliente',
                    telefone: dadosUsuario.telefone || '',
                    email: emailLimpo,
                    senha: dadosUsuario.senha,
                    dataVencimento: dataVencimento,
                    status: dadosUsuario.status,
                    idPlano: dadosUsuario.idPlano
                };
                const response = await fetch(CRIAR_USUARIO_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body)
                });
                const result = await response.json().catch(() => ({}));
                if (!response.ok) {
                    throw new Error(extrairMensagemErroCriarUsuario(result, response.status));
                }
                if (result.error && result.error.message) {
                    throw new Error(extrairMensagemErroCriarUsuario(result, result.error.status || 400));
                }
                await fetchContas();
                return true;
            } catch (error) {
                console.error('Erro na criação de usuário:', error);
                throw error;
            }
        }

        // Função para criar plano via Supabase
        async function criarPlanoAPI(dadosPlano) {
            try {
                const payload = {
                    nome: dadosPlano.nome,
                    preco: Number(dadosPlano.preco),
                    diasValidade: dadosPlano.diasValidade,
                    qntConexoes: dadosPlano.qntConexoes != null ? Number(dadosPlano.qntConexoes) : null,
                    qntContatos: dadosPlano.qntContatos != null ? Number(dadosPlano.qntContatos) : null,
                    qntDisparos: dadosPlano.qntDisparos != null ? Number(dadosPlano.qntDisparos) : null,
                    qntUsuarios: dadosPlano.qntUsuarios != null ? Number(dadosPlano.qntUsuarios) : null,
                    qntQuadros: dadosPlano.qntQuadrosCrm != null ? Number(dadosPlano.qntQuadrosCrm) : null,
                    qntAgentesIa: dadosPlano.qntAgentes != null ? Number(dadosPlano.qntAgentes) : null,
                    qntCreditosIa: dadosPlano.qntCreditos != null ? Number(dadosPlano.qntCreditos) : null,
                    menu_ocultar: dadosPlano.menu_ocultar || [],
                    apiNaoOficial: dadosPlano.apiNaoOficial === 'uazapi' ? 'uazapi' : 'evolution',
                    liberarApiOficial: dadosPlano.liberarApiOficial === true,
                    liberarEmail: dadosPlano.liberarEmail === true,
                    iaChaveCliente: dadosPlano.iaChaveCliente === true
                };
                const { error } = await supabase.from('SAAS_Planos').insert(payload);
                if (error) throw error;
                await fetchPlanos();
                return true;
            } catch (error) {
                console.error('Erro ao criar plano:', error);
                return false;
            }
        }

        // Funções de Toast
        function showToast(message, type = 'info') {
            if (typeof statusBloqueado !== 'undefined' && statusBloqueado) return;
            const toastContainer = document.getElementById('toastContainer');
            if (!toastContainer) return;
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
            setTimeout(() => {
                toast.classList.add('show');
            }, 100);
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    if (toast.parentNode) toast.parentNode.removeChild(toast);
                }, 300);
            }, 5000);
        }

        function showSuccess(message) {
            showToast(message, 'success');
        }

        function showError(message) {
            showToast(message, 'error');
        }
        function showConfirmDialog(message) {
            return new Promise((resolve) => {
                const overlay = document.createElement('div');
                overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:100000;padding:16px;';
                const box = document.createElement('div');
                box.style.cssText = 'width:100%;max-width:460px;background:#fff;border-radius:16px;padding:20px;box-shadow:0 20px 45px rgba(2,6,23,.3);';
                box.innerHTML = `
                    <h3 style="margin:0 0 10px 0;font-size:18px;font-weight:700;color:#0f172a;">Confirmar ação</h3>
                    <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#334155;">${String(message || '').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>
                    <div style="display:flex;justify-content:flex-end;gap:10px;">
                        <button type="button" data-cancel style="border:1px solid #cbd5e1;background:#fff;color:#334155;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Cancelar</button>
                        <button type="button" data-confirm style="border:0;background:#dc2626;color:#fff;padding:10px 14px;border-radius:10px;font-weight:600;cursor:pointer;">Confirmar</button>
                    </div>
                `;
                overlay.appendChild(box);
                document.body.appendChild(overlay);
                const close = (value) => {
                    overlay.remove();
                    resolve(value);
                };
                overlay.addEventListener('click', (event) => {
                    if (event.target === overlay) close(false);
                });
                box.querySelector('[data-cancel]').addEventListener('click', () => close(false));
                box.querySelector('[data-confirm]').addEventListener('click', () => close(true));
            });
        }
        function showWarning(message) {
            showToast(message, 'info');
        }

        let personalizacaoBaseline = null;
        let personalizacaoPreviewOriginal = null;
        // Logo/favicon sempre sobem para o mesmo caminho (mesmo link): o envio marca a troca
        // para o salvar gravar mesmo assim e as telas pegarem a imagem nova.
        let personalizacaoMidiaAlterada = false;

        const PERSONALIZACAO_STORAGE_BUCKET = 'arquivos';
        const PERSONALIZACAO_STORAGE_PATHS = {
            logo: 'logo',
            favicon: 'favicon'
        };
        const PERSONALIZACAO_DISPLAY_PATHS = {
            logo: 'LOGO PRINCIPAL.png',
            favicon: 'FAVICON.png'
        };

        function personalizacaoUrlLimpa(url) {
            const value = (url || '').trim();
            if (!value) return '';
            return value.split('?')[0].split('#')[0];
        }

        function personalizacaoUrlComCache(url) {
            const limpa = personalizacaoUrlLimpa(url);
            if (!limpa) return '';
            return `${limpa}${limpa.includes('?') ? '&' : '?'}v=${Date.now()}`;
        }

        function normalizarCorHex(valor) {
            const raw = (valor || '').trim().toUpperCase();
            if (!raw) return '';
            const comHash = raw.startsWith('#') ? raw : `#${raw}`;
            if (/^#[0-9A-F]{6}$/.test(comHash)) return comHash;
            return '';
        }

        function hexParaRgb(hex) {
            const valid = normalizarCorHex(hex);
            if (!valid) return null;
            const h = valid.replace('#', '');
            return {
                r: parseInt(h.slice(0, 2), 16),
                g: parseInt(h.slice(2, 4), 16),
                b: parseInt(h.slice(4, 6), 16)
            };
        }

        function hexSemHash(hex) {
            const valid = normalizarCorHex(hex);
            return valid ? valid.replace('#', '') : '';
        }

        function rgbTexto(hex) {
            const rgb = hexParaRgb(hex);
            return rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : '';
        }

        function getSidebarLogoElement() {
            return document.querySelector('#sidebar .sidebar-logo-full');
        }

        function isValidPersonalizacaoMediaUrl(url) {
            const value = (url || '').trim();
            return /^https?:\/\//i.test(value);
        }

        function getPersonalizacaoLogoUrl() {
            const logoLink = document.getElementById('personalizacao-logo-link');
            const logoPreview = document.querySelector('#personalizacao-content .personalizacao-logo-preview');
            const fromLink = personalizacaoUrlLimpa(logoLink?.dataset?.originalUrl || logoLink?.getAttribute('href') || '');
            const fromPreview = personalizacaoUrlLimpa(logoPreview?.getAttribute('src') || '');
            const candidate = fromLink || fromPreview;
            return isValidPersonalizacaoMediaUrl(candidate) ? candidate : '';
        }

        function getPersonalizacaoFaviconUrl() {
            const faviconLink = document.getElementById('personalizacao-favicon-link');
            const faviconPreview = document.querySelector('#personalizacao-content .personalizacao-favicon-preview');
            const fromLink = personalizacaoUrlLimpa(faviconLink?.dataset?.originalUrl || faviconLink?.getAttribute('href') || '');
            const fromPreview = personalizacaoUrlLimpa(faviconPreview?.getAttribute('src') || '');
            const candidate = fromLink || fromPreview;
            return isValidPersonalizacaoMediaUrl(candidate) ? candidate : '';
        }

        function aplicarPreviewFaviconPagina(url) {
            const destino = personalizacaoUrlComCache(url);
            if (!isValidPersonalizacaoMediaUrl(destino)) return;
            document.querySelectorAll('.sidebar-logo-favicon').forEach((img) => {
                img.src = destino;
            });
            document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').forEach((link) => {
                link.href = destino;
            });
        }

        function aplicarPreviewLogoSidebar() {
            if (!personalizacaoPreviewOriginal) {
                const sidebarLogoInicial = getSidebarLogoElement();
                personalizacaoPreviewOriginal = {
                    logoSrc: sidebarLogoInicial?.getAttribute('src') || ''
                };
            }

            const logoNova = getPersonalizacaoLogoUrl();
            const sidebarLogo = getSidebarLogoElement();
            if (!sidebarLogo) return;

            const fallback = personalizacaoPreviewOriginal.logoSrc || sidebarLogo.getAttribute('src') || '';
            const destino = logoNova || fallback;
            if (!isValidPersonalizacaoMediaUrl(destino)) return;

            const atual = (sidebarLogo.getAttribute('src') || sidebarLogo.src || '').trim();
            if (atual === destino) return;
            sidebarLogo.src = destino;
        }

        function aplicarPreviewPersonalizacaoSidebar(options = {}) {
            const updateLogo = options.updateLogo === true;
            const sidebar = document.getElementById('sidebar');
            if (!sidebar) return;

            const corCampo = normalizarCorHex(document.getElementById('personalizacao-cor-principal')?.value || '');
            const corPicker = normalizarCorHex(document.getElementById('personalizacao-cor-principal-picker')?.value || '');
            const corPreview = corCampo || corPicker || '#__HUB_COR__';

            const styleId = 'personalizacao-sidebar-preview-style';
            let styleEl = document.getElementById(styleId);
            if (!styleEl) {
                styleEl = document.createElement('style');
                styleEl.id = styleId;
                document.head.appendChild(styleEl);
            }
            const rgb = hexParaRgb(corPreview) || { r: 37, g: 211, b: 102 };
            const corAlpha10 = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.10)`;
            const corAlpha15 = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.15)`;
            const corAlpha20 = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.20)`;
            const corAlpha25 = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25)`;
            const corAlpha30 = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.30)`;

            styleEl.textContent = `
                /* Preview global da cor principal (temporário) */
                .nav-tab.active { color: ${corPreview} !important; border-bottom-color: ${corPreview} !important; }
                .stat-kpi-amount--brand { color: ${corPreview} !important; }
                .emails-template-item.active .emails-template-item-ico { color: ${corPreview} !important; }
                .emails-coming-soon-icon,
                .emails-tab-warning-icon { color: ${corPreview} !important; }
                .planos-btn-create,
                .personalizacao-save-btn,
                .btn-openai,
                .emails-save-btn {
                    background: ${corPreview} !important;
                    border-color: ${corPreview} !important;
                }
                .planos-btn-create:hover,
                .personalizacao-save-btn:hover,
                .btn-openai:hover,
                .emails-save-btn:hover {
                    box-shadow: 0 8px 25px ${corAlpha30} !important;
                }
                .form-input:focus,
                .form-select:focus,
                .emails-editor-content:focus,
                .emails-subject-input:focus {
                    border-color: ${corPreview} !important;
                    box-shadow: 0 0 0 3px ${corAlpha20} !important;
                }
                body.light-mode .menu-item:hover {
            background: var(--brand-sidebar-hover);
            color: #fff;
        } !important; color: ${corPreview} !important; }
                body.light-mode .menu-item.active {
            background: var(--brand-sidebar-active);
            color: #fff;
        } !important; color: ${corPreview} !important; }
                .menu-item:hover .menu-icon svg,
                .menu-item.active .menu-icon svg { color: ${corPreview} !important; }
                .sidebar-nav-divider { border-color: ${corAlpha25} !important; }
                body.light-mode #sidebar .menu-item:hover { background: ${corPreview}1A !important; color: ${corPreview} !important; }
                body.light-mode #sidebar .menu-item.active { background: ${corPreview}26 !important; color: ${corPreview} !important; }
                #sidebar .menu-badge-admin, #sidebar .menu-badge-novidade { background: ${corPreview} !important; }
                .menu-badge-admin, .menu-badge-novidade { background: ${corPreview} !important; }
                .toast-notification.success { border-color: ${corAlpha25} !important; }
            `;

            if (updateLogo) {
                aplicarPreviewLogoSidebar();
            }
        }

        function extrairYoutubeVideoId(url) {
            const raw = (url || '').trim();
            if (!raw) return '';
            if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;

            let parsed = null;
            try {
                parsed = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
            } catch (e) {
                parsed = null;
            }

            if (parsed) {
                const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();
                if (host === 'youtu.be') {
                    const id = parsed.pathname.replace(/^\//, '').split(/[/?#]/)[0];
                    if (id) return id;
                }
                if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
                    const v = parsed.searchParams.get('v');
                    if (v) return v.split('&')[0];
                    const seg = parsed.pathname.split('/').filter(Boolean);
                    if (['embed', 'shorts', 'live', 'v'].includes(seg[0]) && seg[1]) {
                        return seg[1].split('?')[0];
                    }
                }
            }

            const match = raw.match(/(?:youtube\.com\/(?:embed\/|watch\?(?:.*&)?v=|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
            return match ? match[1] : '';
        }

        function formatarUrlYoutubeEmbed(url) {
            const id = extrairYoutubeVideoId(url);
            if (!id) return (url || '').trim();
            return `https://www.youtube.com/embed/${id}`;
        }

        function formatarPersonalizacaoVideoInput(input) {
            if (!input) return;
            const atual = (input.value || '').trim();
            if (!atual) return;
            const formatado = formatarUrlYoutubeEmbed(atual);
            if (formatado && formatado !== atual) {
                input.value = formatado;
            }
        }

        function escapeHtmlPersonalizacao(str) {
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function renderPersonalizacaoVideosList(videos) {
            const list = document.getElementById('personalizacao-videos-list');
            if (!list) return;

            if (!videos || videos.length === 0) {
                list.innerHTML = '<p class="personalizacao-help">Nenhum vídeo cadastrado em SAAS_VideosAjuda.</p>';
                return;
            }

            list.innerHTML = videos.map((video) => {
                const id = escapeHtmlPersonalizacao(video.id);
                const titulo = escapeHtmlPersonalizacao(video.titulo);
                const categoria = escapeHtmlPersonalizacao(video.categoria || '');
                const url = escapeHtmlPersonalizacao(video.urlVideo || '');
                const urlPadrao = escapeHtmlPersonalizacao(video.urlPadrao || video.urlVideo || '');
                const icone = escapeHtmlPersonalizacao(video.icone || 'fa-solid fa-play');
                const corIcone = escapeHtmlPersonalizacao(video.corIcone || 'is-slate');
                return `
                                <article class="personalizacao-video-item" data-video-id="${id}">
                                    <div class="personalizacao-video-meta">
                                        <span class="personalizacao-video-icon ${corIcone}"><i class="${icone}" aria-hidden="true"></i></span>
                                        <div class="personalizacao-video-text">
                                            <span class="personalizacao-video-category">${categoria}</span>
                                            <h4 class="personalizacao-video-title">${titulo}</h4>
                                        </div>
                                    </div>
                                    <div class="personalizacao-video-input-wrap">
                                        <input type="url" class="form-input" value="${url}" data-video-id="${id}" data-default-url="${urlPadrao}">
                                        <button type="button" class="personalizacao-video-reset" title="Restaurar vídeo padrão"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i></button>
                                    </div>
                                </article>`;
            }).join('');

            initPersonalizacaoVideosUrls();
        }

        async function carregarVideosPersonalizacao() {
            const list = document.getElementById('personalizacao-videos-list');
            if (!list) return;
            const client = window.supabase || (typeof supabase !== 'undefined' ? supabase : null);
            if (!client) {
                list.innerHTML = '<p class="personalizacao-help">Supabase não inicializado.</p>';
                return;
            }

            try {
                const { data, error } = await client
                    .from('SAAS_VideosAjuda')
                    .select('id, chave, titulo, categoria, urlVideo, urlPadrao, icone, corIcone, ordem, ativo')
                    .order('ordem', { ascending: true });
                if (error) throw error;
                renderPersonalizacaoVideosList(data || []);
            } catch (e) {
                console.error('Erro ao carregar vídeos da personalização:', e);
                list.innerHTML = `<p class="personalizacao-help">Erro ao carregar vídeos: ${escapeHtmlPersonalizacao(e.message || e)}</p>`;
            }
        }

        async function salvarVideosAjudaNoSupabase(videos, videosAnteriores = []) {
            const client = window.supabase || (typeof supabase !== 'undefined' ? supabase : null);
            if (!client) throw new Error('Supabase não inicializado.');

            const anterioresPorId = new Map(
                (videosAnteriores || []).filter((v) => v.id != null).map((v) => [v.id, (v.url || '').trim()])
            );

            const updates = (videos || []).filter((v) => {
                if (v.id == null) return false;
                const anterior = anterioresPorId.has(v.id) ? anterioresPorId.get(v.id) : null;
                return anterior === null || anterior !== v.url;
            });

            for (const video of updates) {
                if (!/^https:\/\//i.test(video.url)) {
                    throw new Error(`Informe um link HTTPS válido para "${video.titulo}".`);
                }
                const { data, error } = await client
                    .from('SAAS_VideosAjuda')
                    .update({
                        urlVideo: video.url,
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', video.id)
                    .select('id');
                if (error) throw error;
                if (!data || data.length !== 1) throw new Error(`Não foi possível atualizar o vídeo "${video.titulo}".`);
            }
        }

        function initPersonalizacaoVideosUrls() {
            const inputs = document.querySelectorAll('#personalizacao-content .personalizacao-video-item input[type="url"]');
            inputs.forEach((input) => {
                if (!input.dataset.defaultUrl) {
                    input.dataset.defaultUrl = input.getAttribute('data-default-url') || input.defaultValue || input.value || '';
                }
                if (input.dataset.boundPersonalizacao === '1') return;
                input.dataset.boundPersonalizacao = '1';
                formatarPersonalizacaoVideoInput(input);
                input.addEventListener('paste', () => {
                    setTimeout(() => formatarPersonalizacaoVideoInput(input), 0);
                });
                input.addEventListener('blur', () => formatarPersonalizacaoVideoInput(input));
                input.addEventListener('change', () => formatarPersonalizacaoVideoInput(input));
            });

            document.querySelectorAll('#personalizacao-content .personalizacao-video-reset').forEach((btn) => {
                if (btn.dataset.boundPersonalizacao === '1') return;
                btn.dataset.boundPersonalizacao = '1';
                btn.addEventListener('click', () => {
                    const input = btn.closest('.personalizacao-video-input-wrap')?.querySelector('input[type="url"]');
                    if (!input) return;
                    input.value = input.dataset.defaultUrl || input.getAttribute('data-default-url') || input.defaultValue || '';
                    formatarPersonalizacaoVideoInput(input);
                });
            });
        }

        function getPersonalizacaoState() {
            const root = document.getElementById('personalizacao-content');
            const nome = (document.getElementById('personalizacao-nome-sistema')?.value || '').trim();
            const cor = (document.getElementById('personalizacao-cor-principal')?.value || '').trim().toUpperCase();
            const telefoneSuporte = (document.getElementById('personalizacao-whatsapp')?.value || '').replace(/\D/g, '').trim();
            const logo = getPersonalizacaoLogoUrl();
            const favicone = getPersonalizacaoFaviconUrl();
            const textoLogin = (id) => (document.getElementById(id)?.value || '').replace(/\s+/g, ' ').trim();
            const loginTitulo = textoLogin('personalizacao-login-titulo');
            const loginSubtitulo = textoLogin('personalizacao-login-subtitulo');
            const loginPainelTitulo = textoLogin('personalizacao-login-painel-titulo');
            const loginPainelDestaque = textoLogin('personalizacao-login-painel-destaque');
            const loginPainelTexto = textoLogin('personalizacao-login-painel-texto');

            const videos = root ? Array.from(root.querySelectorAll('.personalizacao-video-item')).map((item) => {
                const input = item.querySelector('input[type="url"]');
                formatarPersonalizacaoVideoInput(input);
                const idRaw = item.dataset.videoId || input?.dataset.videoId || '';
                const id = idRaw ? Number(idRaw) : null;
                return {
                    id: Number.isFinite(id) ? id : null,
                    titulo: (item.querySelector('.personalizacao-video-title')?.textContent || '').trim(),
                    url: formatarUrlYoutubeEmbed(input?.value || '')
                };
            }) : [];

            return {
                cor, logo, favicone, nome, telefoneSuporte,
                loginTitulo, loginSubtitulo, loginPainelTitulo, loginPainelDestaque, loginPainelTexto,
                videos
            };
        }

        function setPersonalizacaoMediaUrl(tipo, url) {
            const urlLimpa = personalizacaoUrlLimpa(url);
            if (!urlLimpa) return;
            const cacheBuster = personalizacaoUrlComCache(urlLimpa);
            const isLogo = tipo === 'logo';
            const root = document.getElementById('personalizacao-content');
            const link = document.getElementById(isLogo ? 'personalizacao-logo-link' : 'personalizacao-favicon-link');
            const preview = root?.querySelector(isLogo ? '.personalizacao-logo-preview' : '.personalizacao-favicon-preview');
            if (link) {
                link.dataset.originalUrl = urlLimpa;
                link.href = cacheBuster;
                link.style.display = '';
            }
            personalizacaoMidiaAlterada = true;
            if (preview) preview.src = cacheBuster;
            if (isLogo) {
                aplicarPreviewPersonalizacaoSidebar({ updateLogo: true });
            } else {
                aplicarPreviewFaviconPagina(urlLimpa);
            }
        }

        async function uploadPersonalizacaoImagem(file, tipo) {
            if (!file) return;
            if (!window.supabase && !supabase) {
                showError('Supabase nao inicializado.');
                return;
            }

            const limiteBytes = 5 * 1024 * 1024;
            if (!file.type.startsWith('image/')) {
                showError('Selecione um arquivo de imagem válido.');
                return;
            }
            if (file.size > limiteBytes) {
                showError('A imagem deve ter no maximo 5MB.');
                return;
            }

            const client = window.supabase || supabase;
            const isFavicon = tipo === 'favicon';
            const primaryPath = isFavicon
                ? PERSONALIZACAO_STORAGE_PATHS.favicon
                : PERSONALIZACAO_STORAGE_PATHS.logo;
            const displayPath = isFavicon
                ? PERSONALIZACAO_DISPLAY_PATHS.favicon
                : PERSONALIZACAO_DISPLAY_PATHS.logo;
            const contentType = file.type && file.type.startsWith('image/')
                ? file.type
                : 'image/png';
            const uploadOpts = { upsert: true, contentType, cacheControl: '0' };

            const { error: uploadError } = await client
                .storage
                .from(PERSONALIZACAO_STORAGE_BUCKET)
                .upload(primaryPath, file, uploadOpts);

            if (uploadError) {
                const msg = uploadError.message || '';
                if (/row-level security|violates row-level security/i.test(msg)) {
                    throw new Error('Sem permissão no Storage (RLS). Ajuste a policy do bucket "arquivos" para permitir update/upload.');
                }
                throw new Error(msg || 'Falha ao enviar imagem.');
            }

            const { error: mirrorError } = await client
                .storage
                .from(PERSONALIZACAO_STORAGE_BUCKET)
                .upload(displayPath, file, uploadOpts);
            if (mirrorError) {
                console.warn('Espelho de personalização (' + displayPath + '):', mirrorError);
            }

            const { data: publicData } = client.storage.from(PERSONALIZACAO_STORAGE_BUCKET).getPublicUrl(displayPath);
            const url = publicData?.publicUrl;
            if (!url) throw new Error('Nao foi possível obter o link publico da imagem.');
            setPersonalizacaoMediaUrl(tipo, url);
        }

        async function salvarPersonalizacaoWebhook(btnEl) {
            const btn = btnEl || document.querySelector('.personalizacao-save-btn');
            if (!btn) return;

            const originalHtml = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Salvando...';
            try {
                const atual = personalizacaoBaseline || getPersonalizacaoState();
                const nova = getPersonalizacaoState();
                const totalVideos = Math.max(atual.videos.length, nova.videos.length);
                const videos = Array.from({ length: totalVideos }).map((_, idx) => ({
                    nome: (nova.videos[idx]?.titulo || atual.videos[idx]?.titulo || '').trim(),
                    urlAtual: (atual.videos[idx]?.url || '').trim(),
                    urlNova: (nova.videos[idx]?.url || '').trim()
                }));
                const body = {
                    corAtual: hexSemHash(atual.cor),
                    corNova: hexSemHash(nova.cor),
                    rgbAtual: rgbTexto(atual.cor),
                    rgbNovo: rgbTexto(nova.cor),
                    logoAtual: atual.logo,
                    logoNova: nova.logo,
                    faviconeAtual: atual.favicone,
                    faviconeNova: nova.favicone,
                    nomeAtual: atual.nome,
                    nomeNova: nova.nome,
                    telefoneSuporteAtual: atual.telefoneSuporte,
                    telefoneSuporteNova: nova.telefoneSuporte,
                    loginTituloNova: nova.loginTitulo,
                    loginSubtituloNova: nova.loginSubtitulo,
                    loginPainelTituloNova: nova.loginPainelTitulo,
                    loginPainelDestaqueNova: nova.loginPainelDestaque,
                    loginPainelTextoNova: nova.loginPainelTexto,
                    videos
                };

                const outrosCamposAlterados = personalizacaoMidiaAlterada || [
                    'cor', 'logo', 'favicone', 'nome', 'telefoneSuporte',
                    'loginTitulo', 'loginSubtitulo', 'loginPainelTitulo', 'loginPainelDestaque', 'loginPainelTexto'
                ]
                    .some((campo) => (atual[campo] || '') !== (nova[campo] || ''));
                if (outrosCamposAlterados) {
                    const res = await fetch(WEBHOOK_PERSONALIZAR_SAAS_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(body)
                    });
                    if (!res.ok) {
                        const err = await res.text();
                        throw new Error(err || `Erro ${res.status}`);
                    }
                    // Campo de texto do login apagado volta ao padrão: mostra o texto que ficou valendo.
                    const salvo = await res.json().catch(() => null);
                    const login = salvo?.personalizacao?.login;
                    if (login) {
                        const campos = {
                            'personalizacao-login-titulo': ['titulo', 'loginTitulo'],
                            'personalizacao-login-subtitulo': ['subtitulo', 'loginSubtitulo'],
                            'personalizacao-login-painel-titulo': ['painelTitulo', 'loginPainelTitulo'],
                            'personalizacao-login-painel-destaque': ['painelDestaque', 'loginPainelDestaque'],
                            'personalizacao-login-painel-texto': ['painelTexto', 'loginPainelTexto']
                        };
                        Object.entries(campos).forEach(([id, [campo, chave]]) => {
                            const input = document.getElementById(id);
                            if (input && typeof login[campo] === 'string') {
                                input.value = login[campo];
                                nova[chave] = login[campo];
                            }
                        });
                    }
                }

                await salvarVideosAjudaNoSupabase(nova.videos, atual.videos);

                personalizacaoBaseline = { ...nova, videos: [...nova.videos] };
                personalizacaoMidiaAlterada = false;
                showSuccess('Personalização salva com sucesso.');
            } catch (e) {
                showError(e.message || 'Erro ao salvar personalização.');
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHtml;
            }
        }

        // Dados de exemplo (serao substituídos por requisições reais)
        let clientes = [];
        let planos = [];
        let planosOriginais = [];
        let clientesOriginais = []; // Para filtros
        
        // Variáveis de paginação (padrao lista-contatos.html)
        let currentClientesPage = 1;
        let currentPlanosPage = 1;
        const clientesPerPage = 10;
        const planosPerPage = 10;
        const EMAILS_TAB_BLOCKED = false;

        // Função para alternar entre abas
        // ---------- Aba Atualizações ----------
        // GET /sistema/versao consulta o servidor de licenças na hora (no máximo 1x por minuto).
        let atualizacoesCarregando = false;
        async function carregarAtualizacoes() {
            if (atualizacoesCarregando) return;
            atualizacoesCarregando = true;
            const btn = document.getElementById('atz-verificar-btn');
            const status = (msg, classe) => {
                const el = document.getElementById('atz-status');
                if (!el) return;
                el.textContent = msg;
                el.className = 'atz-status' + (classe ? ' ' + classe : '');
            };
            const texto = (id, valor) => { const el = document.getElementById(id); if (el) el.textContent = valor; };
            if (btn) btn.disabled = true;
            status('Verificando...');
            try {
                const r = await fetch('__HUB_BACK_URL__/sistema/versao');
                const v = r.ok ? await r.json() : null;
                if (!v) { status('Não foi possível verificar a versão agora.'); return; }
                texto('atz-atual', v.atual || '—');
                texto('atz-ultima', v.ultima || '—');
                const dot = document.getElementById('atualizacoes-tab-dot');
                if (dot) dot.hidden = !v.disponivel;
                const caixa = document.getElementById('atz-caixa-ultima');
                if (caixa) caixa.classList.toggle('is-nova', !!v.disponivel);

                const verificado = document.getElementById('atz-verificado');
                if (verificado && v.verificadoEm) {
                    const quando = new Date(v.verificadoEm);
                    verificado.textContent = 'Última verificação: ' + quando.toLocaleDateString('pt-BR') + ' às ' +
                        quando.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
                    verificado.hidden = false;
                }

                const lista = document.getElementById('atz-novidades');
                const cardNovidades = document.getElementById('atz-card-novidades');
                if (lista) lista.innerHTML = '';
                (v.disponivel ? v.novidades || [] : []).forEach((n) => {
                    const li = document.createElement('li');
                    const b = document.createElement('b');
                    b.textContent = n.versao;
                    li.appendChild(b);
                    li.appendChild(document.createTextNode(n.notas || 'Melhorias e correções.'));
                    if (n.publicadaEm) {
                        const small = document.createElement('small');
                        small.textContent = new Date(n.publicadaEm).toLocaleDateString('pt-BR');
                        li.appendChild(small);
                    }
                    lista?.appendChild(li);
                });
                if (cardNovidades) cardNovidades.hidden = !(lista && lista.children.length);

                if (!v.ultima) {
                    status('Não foi possível consultar a versão mais recente agora' + (v.erro ? ' (' + v.erro + ').' : '.'));
                } else if (v.disponivel) {
                    status('Há uma versão nova para instalar. Siga os passos abaixo.', 'is-nova');
                } else {
                    status('Você já está na versão mais recente.', 'is-ok');
                }
            } catch (e) {
                status('Não foi possível verificar a versão agora.');
            } finally {
                atualizacoesCarregando = false;
                if (btn) btn.disabled = false;
            }
        }

        function copiarComandoAtualizacao() {
            const botao = document.getElementById('atz-copiar');
            const comando = document.getElementById('atz-comando-setup')?.textContent || '';
            const feito = () => { botao.textContent = 'Copiado!'; setTimeout(() => { botao.textContent = 'Copiar'; }, 1800); };
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(comando).then(feito).catch(() => {});
                return;
            }
            const area = document.createElement('textarea');
            area.value = comando;
            document.body.appendChild(area);
            area.select();
            try { document.execCommand('copy'); feito(); } catch (e) {}
            area.remove();
        }

        function switchTab(tabName) {
            // Remove active de todas as abas
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Esconde todo conteudo
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Destruir gráficos quando sair da aba dashboard
            if (tabName !== 'dashboard') {
                destroyAllCharts();
            }
            
            // Ativa a aba selecionada
            document.getElementById(tabName + '-tab').classList.add('active');
            document.getElementById(tabName + '-content').classList.add('active');
            
            // Carrega dados específicos da aba
            if (tabName === 'dashboard') {
                loadDashboardData();
            } else if (tabName === 'clientes') {
                // Se nao há dados de clientes carregados, mostrar loading
                if (clientes.length === 0) {
                    showLoading('clientes-table-body', 'Carregando usuários...');
                } else {
                    loadClientesData();
                }
            } else if (tabName === 'planos') {
                // Se nao há dados de planos carregados, mostrar loading
                if (planosOriginais.length === 0) {
                    showLoading('planos-table-body', 'Carregando planos...');
                } else {
                    loadPlanosData();
                }
            } else if (tabName === 'pv') {
                carregarPaginaVendas();
            } else if (tabName === 'atualizacoes') {
                carregarAtualizacoes();
            } else if (tabName === 'emails') {
                const comingSoon = document.getElementById('emails-coming-soon');
                const tabContent = document.getElementById('emails-tab-content');
                if (EMAILS_TAB_BLOCKED) {
                    if (comingSoon) comingSoon.style.display = 'flex';
                    if (tabContent) tabContent.style.display = 'none';
                } else {
                    if (comingSoon) comingSoon.style.display = 'none';
                    if (tabContent) tabContent.style.display = 'block';
                    loadEmailsData();
                }
            } else if (tabName === 'integracao-pagamento') {
                if (!planosOriginais.length) {
                    fetchPlanos().then(() => { loadPlanosSelect('modalIntegPagPlano'); });
                }
                carregarListaIntegracaoPagamento();
            } else if (tabName === 'modelos') {
                carregarModelos();
            } else if (tabName === 'api-oficial') {
                loadApiOficialData();
            } else if (tabName === 'uazapi') {
                loadUazapiData();
            }
        }

        const INTEG_PAG_WEBHOOK_BASE = '__HUB_BACK_URL__/integracao';
        let integPagEditandoId = null;

        // ===== Modelos (CRM + Agente IA) =====
        let modelosLista = [];
        let modelosEtapasCache = {};
        let modelosAgenteCache = {};
        let modeloEditandoId = null;
        let modeloEtapasDraft = [];

        function parseModeloJsonField(val) {
            if (val == null) return null;
            if (typeof val === 'object') return val;
            try { return JSON.parse(val); } catch (e) { return null; }
        }

        function modeloParseLinhasExemplos(raw) {
            const txt = (raw || '').trim();
            return txt ? txt.split(/\r?\n/).map(s => s.trim()).filter(Boolean) : [];
        }

        function modeloFormatVariaveisTabela(itens) {
            if (!itens || !itens.length) return '| Variável | Origem | Normalização obrigatória |\n|----------|--------|--------------------------|';
            const esc = s => String(s || '').replace(/\|/g, '\\|');
            const linhas = ['| Variável | Origem | Normalização obrigatória |', '|----------|--------|--------------------------|'];
            itens.forEach(v => {
                linhas.push('| ' + esc('[' + v.nome + ']') + ' | Usuário | ' + esc(v.descricao) + ' |');
            });
            return linhas.join('\n');
        }

        function mdlToggleNotifyWhatsapp() {
            const chk = document.getElementById('mdlNotifyWhatsapp');
            const input = document.getElementById('mdlNotifyWhatsappNum');
            if (input) input.disabled = !(chk && chk.checked);
        }

        function mdlParseNotifyVariables() {
            const ta = document.getElementById('mdlNotifyMensagem');
            const area = document.getElementById('mdlNotifyVariablesArea');
            const list = document.getElementById('mdlNotifyVariablesList');
            if (!ta || !area || !list) return;
            const vars = (ta.value || '').match(/\[([^\]]+)\]/g);
            const unicas = vars ? [...new Set(vars.map(v => v.replace(/^\[|\]$/g, '')))].filter(Boolean) : [];
            const prev = {};
            list.querySelectorAll('.mdl-ft-var-row').forEach(row => {
                const tag = row.querySelector('.mdl-ft-var-tag');
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (tag && inp) prev[(tag.textContent || '').replace(/^\[|\]$/g, '')] = inp.value;
            });
            list.innerHTML = '';
            if (!unicas.length) {
                area.hidden = true;
                return;
            }
            area.hidden = false;
            unicas.forEach(nome => {
                const row = document.createElement('div');
                row.className = 'mdl-ft-var-row';
                row.innerHTML = '<span class="mdl-ft-var-tag">[' + escapeHtmlModelo(nome) + ']</span>' +
                    '<input type="text" class="mdl-ft-var-desc" placeholder="Descrição para o agente coletar esta informação">';
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (inp && prev[nome] != null) inp.value = prev[nome];
                list.appendChild(row);
            });
        }

        function mdlColetarNotifyVariaveis() {
            const list = document.getElementById('mdlNotifyVariablesList');
            const variaveis = [];
            if (!list) return variaveis;
            list.querySelectorAll('.mdl-ft-var-row').forEach(row => {
                const tag = row.querySelector('.mdl-ft-var-tag');
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (!tag || !inp) return;
                const nome = (tag.textContent || '').replace(/^\[|\]$/g, '').trim();
                if (nome) variaveis.push({ nome, descricao: (inp.value || '').trim() || '-' });
            });
            return variaveis;
        }

        function mdlPreencherNotifyVariaveis(variaveis) {
            const list = document.getElementById('mdlNotifyVariablesList');
            const area = document.getElementById('mdlNotifyVariablesArea');
            if (!list || !area) return;
            list.innerHTML = '';
            const arr = Array.isArray(variaveis) ? variaveis : [];
            if (!arr.length) {
                area.hidden = true;
                mdlParseNotifyVariables();
                return;
            }
            area.hidden = false;
            arr.forEach(v => {
                const nome = v && v.nome ? String(v.nome) : '';
                if (!nome) return;
                const row = document.createElement('div');
                row.className = 'mdl-ft-var-row';
                row.innerHTML = '<span class="mdl-ft-var-tag">[' + escapeHtmlModelo(nome) + ']</span>' +
                    '<input type="text" class="mdl-ft-var-desc" placeholder="Descrição para o agente coletar esta informação">';
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (inp) inp.value = v.descricao || '';
                list.appendChild(row);
            });
        }

        function mdlToggleHttpSection(section) {
            const map = {
                query: ['mdlHttpQueryToggle', 'mdlHttpQueryBox', 'mdlHttpQueryList'],
                headers: ['mdlHttpHeadersToggle', 'mdlHttpHeadersBox', 'mdlHttpHeadersList'],
                body: ['mdlHttpBodyToggle', 'mdlHttpBodyBox', null]
            };
            const [chkId, boxId, listId] = map[section] || [];
            const chk = document.getElementById(chkId);
            const box = document.getElementById(boxId);
            if (chk && box) {
                box.hidden = !chk.checked;
                if (chk.checked && listId) {
                    const list = document.getElementById(listId);
                    if (list && !list.querySelector('.mdl-ft-param-row')) mdlAddHttpParamRow(section);
                }
            }
            mdlParseVariablesHttp();
        }

        function mdlAddHttpParamRow(section) {
            const listId = section === 'query' ? 'mdlHttpQueryList' : 'mdlHttpHeadersList';
            const list = document.getElementById(listId);
            if (!list) return;
            const row = document.createElement('div');
            row.className = 'mdl-ft-param-row';
            row.innerHTML =
                '<div class="mdl-ft-param-cell"><label>Chave</label><input type="text" class="mdl-ft-param-input" data-param="name" placeholder="Ex.: apikey" autocomplete="off"></div>' +
                '<div class="mdl-ft-param-cell"><label>Valor</label><input type="text" class="mdl-ft-param-input" data-param="value" placeholder="Ex.: valor ou [variavel]" autocomplete="off"></div>' +
                '<button type="button" class="mdl-ft-param-delete" title="Remover" aria-label="Remover"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>';
            row.querySelector('.mdl-ft-param-delete')?.addEventListener('click', () => {
                row.remove();
                mdlParseVariablesHttp();
            });
            row.querySelectorAll('input').forEach(inp => inp.addEventListener('input', mdlParseVariablesHttp));
            list.appendChild(row);
        }

        function mdlColetarHttpParams(listId) {
            const list = document.getElementById(listId);
            const params = [];
            if (!list) return params;
            list.querySelectorAll('.mdl-ft-param-row').forEach(row => {
                const n = row.querySelector('input[data-param="name"]');
                const v = row.querySelector('input[data-param="value"]');
                if (n && n.value.trim()) params.push({ name: n.value.trim(), value: (v && v.value) || '' });
            });
            return params;
        }

        function mdlPreencherHttpParams(listId, params, toggleId, section) {
            const list = document.getElementById(listId);
            const chk = document.getElementById(toggleId);
            if (!list) return;
            list.innerHTML = '';
            const arr = Array.isArray(params) ? params : [];
            if (chk) chk.checked = arr.length > 0;
            mdlToggleHttpSection(section);
            arr.forEach(() => mdlAddHttpParamRow(section));
            list.querySelectorAll('.mdl-ft-param-row').forEach((row, i) => {
                const n = row.querySelector('input[data-param="name"]');
                const v = row.querySelector('input[data-param="value"]');
                if (n && arr[i]) n.value = arr[i].name || '';
                if (v && arr[i]) v.value = arr[i].value || '';
            });
        }

        function mdlExtrairVariaveisTexto(...textos) {
            const set = new Set();
            textos.forEach(t => {
                const m = (t || '').match(/\[([^\]]+)\]/g);
                if (m) m.forEach(v => set.add(v.replace(/^\[|\]$/g, '')));
            });
            return [...set].filter(Boolean);
        }

        function mdlParseVariablesHttp() {
            const url = document.getElementById('mdlHttpUrl')?.value || '';
            const body = document.getElementById('mdlHttpBody')?.value || '';
            const area = document.getElementById('mdlHttpVariablesArea');
            const list = document.getElementById('mdlHttpVariablesList');
            if (!area || !list) return;
            const prev = {};
            list.querySelectorAll('.mdl-ft-var-row').forEach(row => {
                const tag = row.querySelector('.mdl-ft-var-tag');
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (tag && inp) prev[(tag.textContent || '').replace(/^\[|\]$/g, '')] = inp.value;
            });
            const nomes = mdlExtrairVariaveisTexto(url, body);
            list.innerHTML = '';
            if (!nomes.length) {
                area.hidden = true;
                return;
            }
            area.hidden = false;
            nomes.forEach(nome => {
                const row = document.createElement('div');
                row.className = 'mdl-ft-var-row';
                row.innerHTML = '<span class="mdl-ft-var-tag">[' + escapeHtmlModelo(nome) + ']</span>' +
                    '<input type="text" class="mdl-ft-var-desc" placeholder="Descrição para o agente coletar esta informação">';
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (inp && prev[nome] != null) inp.value = prev[nome];
                list.appendChild(row);
            });
        }

        function mdlColetarHttpVariaveis() {
            const list = document.getElementById('mdlHttpVariablesList');
            const variaveis = [];
            if (!list) return variaveis;
            list.querySelectorAll('.mdl-ft-var-row').forEach(row => {
                const tag = row.querySelector('.mdl-ft-var-tag');
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (!tag || !inp) return;
                const nome = (tag.textContent || '').replace(/^\[|\]$/g, '').trim();
                if (nome) variaveis.push({ nome, descricao: (inp.value || '').trim() || '-' });
            });
            return variaveis;
        }

        function mdlPreencherHttpVariaveis(variaveis) {
            const list = document.getElementById('mdlHttpVariablesList');
            const area = document.getElementById('mdlHttpVariablesArea');
            if (!list || !area) return;
            list.innerHTML = '';
            const arr = Array.isArray(variaveis) ? variaveis : [];
            if (!arr.length) {
                area.hidden = true;
                mdlParseVariablesHttp();
                return;
            }
            area.hidden = false;
            arr.forEach(v => {
                const nome = v && v.nome ? String(v.nome) : '';
                if (!nome) return;
                const row = document.createElement('div');
                row.className = 'mdl-ft-var-row';
                row.innerHTML = '<span class="mdl-ft-var-tag">[' + escapeHtmlModelo(nome) + ']</span>' +
                    '<input type="text" class="mdl-ft-var-desc" placeholder="Descrição para o agente coletar esta informação">';
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (inp) inp.value = v.descricao || '';
                list.appendChild(row);
            });
        }

        function modeloBuildCurlHttpMdl() {
            const method = document.getElementById('mdlHttpMethod')?.value || 'GET';
            let url = (document.getElementById('mdlHttpUrl')?.value || '').trim();
            const headers = document.getElementById('mdlHttpHeadersToggle')?.checked
                ? mdlColetarHttpParams('mdlHttpHeadersList') : [];
            const queryParams = document.getElementById('mdlHttpQueryToggle')?.checked
                ? mdlColetarHttpParams('mdlHttpQueryList') : [];
            if (queryParams.length) {
                url += (url.indexOf('?') !== -1 ? '&' : '?') +
                    queryParams.map(p => encodeURIComponent(p.name) + '=' + encodeURIComponent(p.value || '')).join('&');
            }
            let body = null;
            if (document.getElementById('mdlHttpBodyToggle')?.checked) {
                const ta = document.getElementById('mdlHttpBody');
                if (ta && ta.value.trim()) body = ta.value.trim();
            }
            let curl = 'curl -X ' + method + ' "' + url.replace(/"/g, '\\"') + '"';
            headers.forEach(h => { curl += ' -H "' + h.name + ': ' + (h.value || '').replace(/"/g, '\\"') + '"'; });
            if (body && !['GET', 'HEAD'].includes(method)) curl += " -d '" + body.replace(/'/g, "'\\''") + "'";
            return {
                curl,
                method,
                url: (document.getElementById('mdlHttpUrl')?.value || '').trim(),
                body,
                queryParams,
                headers
            };
        }

        function modeloResetHttpParamLists() {
            ['mdlHttpQueryList', 'mdlHttpHeadersList'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.innerHTML = '';
            });
            ['mdlHttpQueryToggle', 'mdlHttpHeadersToggle', 'mdlHttpBodyToggle'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.checked = false;
            });
            ['mdlHttpQueryBox', 'mdlHttpHeadersBox', 'mdlHttpBodyBox'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.hidden = true;
            });
            const httpVarArea = document.getElementById('mdlHttpVariablesArea');
            const httpVarList = document.getElementById('mdlHttpVariablesList');
            if (httpVarList) httpVarList.innerHTML = '';
            if (httpVarArea) httpVarArea.hidden = true;
            const notifyVarArea = document.getElementById('mdlNotifyVariablesArea');
            const notifyVarList = document.getElementById('mdlNotifyVariablesList');
            if (notifyVarList) notifyVarList.innerHTML = '';
            if (notifyVarArea) notifyVarArea.hidden = true;
        }

        let modeloAtivacaoRegras = [];
        let modeloAtivacaoEditIndex = null;
        const MDL_ATIVACAO_LABELS = { palavra_chave: 'Palavra-chave', etiqueta: 'Etiqueta', crm: 'CRM', setor: 'Setor', horario: 'Horário' };
        const MDL_ATIVACAO_ICONS = { palavra_chave: 'fa-key', etiqueta: 'fa-tag', crm: 'fa-columns', setor: 'fa-sitemap', horario: 'fa-clock' };
        const MDL_ATIVACAO_HINTS = {
            palavra_chave: 'Ativa quando a mensagem contiver os termos definidos.',
            etiqueta: 'Cliente vincula pelo nome da etiqueta na conta dele.',
            crm: 'Cliente vincula quadro e etapa na conta dele.',
            setor: 'Cliente vincula pelo nome do setor na conta dele.',
            horario: 'Ativa nos dias e horários configurados.'
        };
        const MDL_DIAS_SEMANA = [
            { v: 1, l: 'Seg' }, { v: 2, l: 'Ter' }, { v: 3, l: 'Qua' }, { v: 4, l: 'Qui' },
            { v: 5, l: 'Sex' }, { v: 6, l: 'Sáb' }, { v: 7, l: 'Dom' }
        ];
        function mdlNormalizarTipoAtivacao(tipo) {
            if (tipo === 'horario_comercial' || tipo === 'horario_intervalo') return 'horario';
            return tipo;
        }
        function resetModeloAtivacaoRegras() {
            modeloAtivacaoRegras = [];
            modeloAtivacaoEditIndex = null;
            renderModeloAtivacaoRegrasList();
        }
        function resumoModeloRegraAtivacao(regra) {
            const c = regra.condicao || {};
            if (regra.tipo === 'palavra_chave') return (c.palavras || []).join(', ') || '—';
            if (regra.tipo === 'etiqueta') return c.etiquetaNome || '—';
            if (regra.tipo === 'setor') return c.setorNome || '—';
            if (regra.tipo === 'crm') {
                const modos = { na_etapa: 'Na etapa', tem_card: 'Com card', sem_card: 'Sem card' };
                return (modos[c.modo] || c.modo || 'CRM') + (c.quadroNome ? ' · ' + c.quadroNome : '') + (c.etapaNome ? ' · ' + c.etapaNome : '');
            }
            if (regra.tipo === 'horario') {
                let det = (c.horaInicio || '?') + ' – ' + (c.horaFim || '?');
                if (c.diasSemana && c.diasSemana.length) det += ' · dias ' + c.diasSemana.join(',');
                return det;
            }
            return '—';
        }
        function renderModeloAtivacaoRegrasList() {
            const list = document.getElementById('mdlAtivacaoRegrasList');
            const badge = document.getElementById('mdlAtivacaoRegrasCountBadge');
            if (badge) badge.textContent = String(modeloAtivacaoRegras.length);
            if (!list) return;
            if (!modeloAtivacaoRegras.length) {
                list.innerHTML = '<div class="mdl-ativacao-empty"><i class="fa-solid fa-bolt"></i><p>Nenhuma regra configurada</p><small>O cliente pode adicionar mais regras ao criar o agente.</small></div>';
                return;
            }
            list.innerHTML = modeloAtivacaoRegras.map(function (regra, idx) {
                const icon = MDL_ATIVACAO_ICONS[regra.tipo] || 'fa-bolt';
                const titulo = MDL_ATIVACAO_LABELS[regra.tipo] || regra.tipo;
                return '<div class="mdl-ativacao-card"><div class="mdl-ativacao-card-icon"><i class="fa-solid ' + icon + '"></i></div><div class="mdl-ativacao-card-body"><div class="mdl-ativacao-card-title">' + escapeHtmlModelo(titulo) + (regra.ativo === false ? ' <span style="opacity:.5">(inativa)</span>' : '') + '</div><div class="mdl-ativacao-card-meta">' + escapeHtmlModelo(resumoModeloRegraAtivacao(regra)) + '</div></div><div class="mdl-ativacao-card-actions"><button type="button" class="mdl-ativacao-card-btn" data-mdl-ativacao-edit="' + idx + '"><i class="fa-solid fa-pen"></i></button><button type="button" class="mdl-ativacao-card-btn mdl-ativacao-card-btn--danger" data-mdl-ativacao-remove="' + idx + '"><i class="fa-solid fa-trash"></i></button></div></div>';
            }).join('');
        }
        function mdlHtmlDiasSemana(checked) {
            const sel = checked || [1, 2, 3, 4, 5];
            return '<div class="mdl-ativacao-dias-row">' + MDL_DIAS_SEMANA.map(function (d) {
                return '<label class="mdl-ativacao-dia-pill"><input type="checkbox" class="mdl-ativacao-dia-cb" value="' + d.v + '"' + (sel.indexOf(d.v) >= 0 ? ' checked' : '') + '><span>' + d.l + '</span></label>';
            }).join('') + '</div>';
        }
        function abrirMdlModalRegraAtivacao(tipoPreset, editIndex) {
            modeloAtivacaoEditIndex = editIndex != null ? editIndex : null;
            const regra = modeloAtivacaoEditIndex != null ? modeloAtivacaoRegras[modeloAtivacaoEditIndex] : null;
            const tipo = mdlNormalizarTipoAtivacao(tipoPreset || (regra && regra.tipo) || 'palavra_chave');
            const tituloEl = document.getElementById('mdlModalRegraAtivacaoTitulo');
            const subEl = document.getElementById('mdlModalRegraAtivacaoSub');
            const body = document.getElementById('mdlModalRegraAtivacaoBody');
            if (tituloEl) tituloEl.textContent = (modeloAtivacaoEditIndex != null ? 'Editar' : 'Nova') + ' regra · ' + (MDL_ATIVACAO_LABELS[tipo] || tipo);
            if (subEl) subEl.textContent = MDL_ATIVACAO_HINTS[tipo] || '';
            if (!body) return;
            body.dataset.mdlAtivacaoTipo = tipo;
            const c = (regra && regra.condicao) || {};
            const pri = regra ? (regra.prioridade || 0) : 0;
            let condHtml = '';
            if (tipo === 'palavra_chave') {
                condHtml = '<div class="mdl-ft-field"><label class="mdl-ft-label">Palavras-chave</label><textarea id="mdlAtivacaoPalavras" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="4">' + escapeHtmlModelo((c.palavras || []).join('\n')) + '</textarea></div><div class="mdl-ft-field"><label class="mdl-ft-label">Correspondência</label><select id="mdlAtivacaoPalavraModo" class="modal-nc-select"><option value="qualquer"' + ((c.modo || 'qualquer') === 'qualquer' ? ' selected' : '') + '>Qualquer palavra</option><option value="todas"' + (c.modo === 'todas' ? ' selected' : '') + '>Todas as palavras</option></select></div>';
            } else if (tipo === 'etiqueta') {
                condHtml = '<div class="mdl-ft-field"><label class="mdl-ft-label">Nome da etiqueta</label><input type="text" id="mdlAtivacaoEtiquetaNome" class="modal-nc-input" value="' + escapeHtmlModelo(c.etiquetaNome || '') + '"><p class="mdl-ft-hint">Cliente mapeia pelo nome na conta dele.</p></div>';
            } else if (tipo === 'setor') {
                condHtml = '<div class="mdl-ft-field"><label class="mdl-ft-label">Nome do setor</label><input type="text" id="mdlAtivacaoSetorNome" class="modal-nc-input" value="' + escapeHtmlModelo(c.setorNome || '') + '"><p class="mdl-ft-hint">Cliente mapeia pelo nome na conta dele.</p></div>';
            } else if (tipo === 'crm') {
                condHtml = '<div class="mdl-ft-field"><label class="mdl-ft-label">Modo</label><select id="mdlAtivacaoCrmModo" class="modal-nc-select"><option value="na_etapa"' + ((c.modo || 'na_etapa') === 'na_etapa' ? ' selected' : '') + '>Na etapa</option><option value="tem_card"' + (c.modo === 'tem_card' ? ' selected' : '') + '>Com card</option><option value="sem_card"' + (c.modo === 'sem_card' ? ' selected' : '') + '>Sem card</option></select></div><div class="mdl-ft-field"><label class="mdl-ft-label">Nome do quadro</label><input type="text" id="mdlAtivacaoCrmQuadro" class="modal-nc-input" value="' + escapeHtmlModelo(c.quadroNome || '') + '"></div><div class="mdl-ft-field"><label class="mdl-ft-label">Nome da etapa</label><input type="text" id="mdlAtivacaoCrmEtapa" class="modal-nc-input" value="' + escapeHtmlModelo(c.etapaNome || '') + '"></div>';
            } else if (tipo === 'horario') {
                condHtml = '<div class="modelo-agente-config-grid"><div class="mdl-ft-field"><label class="mdl-ft-label">Início</label><input type="time" id="mdlAtivacaoHoraInicio" class="modal-nc-input" value="' + escapeHtmlModelo(c.horaInicio || '08:00') + '"></div><div class="mdl-ft-field"><label class="mdl-ft-label">Fim</label><input type="time" id="mdlAtivacaoHoraFim" class="modal-nc-input" value="' + escapeHtmlModelo(c.horaFim || '18:00') + '"></div></div><div class="mdl-ft-field"><label class="mdl-ft-label">Fuso</label><input type="text" id="mdlAtivacaoFuso" class="modal-nc-input" value="' + escapeHtmlModelo(c.fuso || 'America/Sao_Paulo') + '"></div><div class="mdl-ft-field"><label class="mdl-ft-label">Dias</label>' + mdlHtmlDiasSemana(c.diasSemana) + '</div>';
            }
            body.innerHTML = condHtml + '<div class="mdl-ft-field" style="margin-top:12px"><label class="mdl-ft-label">Prioridade</label><input type="number" id="mdlAtivacaoPrioridade" class="modal-nc-input" value="' + pri + '" min="0"></div><label style="display:flex;align-items:center;gap:8px;margin-top:10px"><input type="checkbox" id="mdlAtivacaoAtivo"' + ((!regra || regra.ativo !== false) ? ' checked' : '') + '> Regra ativa</label>';
            const modal = document.getElementById('mdlModalRegraAtivacao');
            if (modal) modal.style.display = 'flex';
        }
        function fecharMdlModalRegraAtivacao() {
            const modal = document.getElementById('mdlModalRegraAtivacao');
            if (modal) modal.style.display = 'none';
            modeloAtivacaoEditIndex = null;
        }
        function mdlColetarDiasSemana() {
            return Array.from(document.querySelectorAll('.mdl-ativacao-dia-cb:checked')).map(function (el) { return parseInt(el.value, 10); }).filter(function (n) { return !isNaN(n); });
        }
        function salvarMdlModalRegraAtivacao() {
            const body = document.getElementById('mdlModalRegraAtivacaoBody');
            const tipo = body?.dataset.mdlAtivacaoTipo;
            if (!tipo) return;
            const condicao = {};
            if (tipo === 'palavra_chave') {
                const raw = document.getElementById('mdlAtivacaoPalavras')?.value || '';
                condicao.palavras = raw.split(/[\n,]+/).map(function (s) { return s.trim(); }).filter(Boolean);
                if (!condicao.palavras.length) { showError('Informe ao menos uma palavra-chave.'); return; }
                condicao.modo = document.getElementById('mdlAtivacaoPalavraModo')?.value || 'qualquer';
            } else if (tipo === 'etiqueta') {
                condicao.etiquetaNome = (document.getElementById('mdlAtivacaoEtiquetaNome')?.value || '').trim();
                if (!condicao.etiquetaNome) { showError('Informe o nome da etiqueta.'); return; }
            } else if (tipo === 'setor') {
                condicao.setorNome = (document.getElementById('mdlAtivacaoSetorNome')?.value || '').trim();
                if (!condicao.setorNome) { showError('Informe o nome do setor.'); return; }
            } else if (tipo === 'crm') {
                condicao.modo = document.getElementById('mdlAtivacaoCrmModo')?.value || 'na_etapa';
                condicao.quadroNome = (document.getElementById('mdlAtivacaoCrmQuadro')?.value || '').trim();
                condicao.etapaNome = (document.getElementById('mdlAtivacaoCrmEtapa')?.value || '').trim();
                if (!condicao.quadroNome && condicao.modo !== 'sem_card') { showError('Informe o nome do quadro CRM.'); return; }
                if (condicao.modo === 'na_etapa' && !condicao.etapaNome) condicao.modo = 'tem_card';
            } else if (tipo === 'horario') {
                condicao.horaInicio = document.getElementById('mdlAtivacaoHoraInicio')?.value || '08:00';
                condicao.horaFim = document.getElementById('mdlAtivacaoHoraFim')?.value || '18:00';
                condicao.fuso = (document.getElementById('mdlAtivacaoFuso')?.value || '').trim() || 'America/Sao_Paulo';
                condicao.diasSemana = mdlColetarDiasSemana();
                if (!condicao.diasSemana.length) { showError('Selecione ao menos um dia.'); return; }
            }
            const nova = { tipo: tipo, prioridade: parseInt(document.getElementById('mdlAtivacaoPrioridade')?.value, 10) || 0, conexoesModo: 'todas', conexoesIds: [], condicao: condicao, apenasPrimeiraMensagem: false, exclusivo: false, ativo: document.getElementById('mdlAtivacaoAtivo')?.checked !== false };
            if (modeloAtivacaoEditIndex != null) modeloAtivacaoRegras[modeloAtivacaoEditIndex] = nova;
            else modeloAtivacaoRegras.push(nova);
            fecharMdlModalRegraAtivacao();
            renderModeloAtivacaoRegrasList();
        }

        function modeloBuildInstrucaoAbrirAtendimento(quando, exemplosAtivar, exemplosNaoAtivar) {
            const exemplosAtivarTexto = exemplosAtivar.length ? exemplosAtivar.map(ex => '- ' + ex).join('\n') : '- (sem exemplos)';
            const exemplosNaoAtivarTexto = exemplosNaoAtivar.length ? exemplosNaoAtivar.map(ex => '- ' + ex).join('\n') : '- (sem exemplos)';
            return 'FERRAMENTA: ABRIR_ATENDIMENTO\nGATILHO:\n' + quando + '\nEXEMPLOS QUE DEVEM ATIVAR:\n' + exemplosAtivarTexto +
                '\nEXEMPLOS QUE NÃO DEVEM ATIVAR:\n' + exemplosNaoAtivarTexto +
                '\nREGRAS DE EXECUÇÃO E INTERPRETAÇÃO:\n\nAtive APENAS quando a intenção do lead for clara e direta em relação ao gatilho\nConsidere sinônimos diretos, variações ortográficas e erros de digitação óbvios\nNÃO ative para mensagens vagas, genéricas ou apenas tangencialmente relacionadas\nNa dúvida, NÃO ative. Continue a conversa normalmente.\nQuando ativar: chame a ferramenta imediatamente, depois responda ao lead normalmente\nNao mencione que chamou a ferramenta\nNao peça confirmação adicional ao lead';
        }

        function modeloColetarAbrirAtendimento() {
            const chk = document.getElementById('mdlAbrirAtendimentoAtivo');
            if (!chk || !chk.checked) return null;
            const quando = (document.getElementById('mdlAbrirQuando')?.value || '').trim();
            if (!quando) return null;
            const exemplosAtivar = modeloParseLinhasExemplos(document.getElementById('mdlAbrirExemplosAtivar')?.value);
            const exemplosNaoAtivar = modeloParseLinhasExemplos(document.getElementById('mdlAbrirExemplosNao')?.value);
            return {
                ativo: true,
                quandoAtivar: quando,
                exemplos: exemplosAtivar.length ? exemplosAtivar : null,
                exemplosAtivar: exemplosAtivar.length ? exemplosAtivar : null,
                exemplosNaoAtivar: exemplosNaoAtivar.length ? exemplosNaoAtivar : null,
                instrucoes: modeloBuildInstrucaoAbrirAtendimento(quando, exemplosAtivar, exemplosNaoAtivar)
            };
        }

        function modeloColetarNotificarHumano() {
            const chk = document.getElementById('mdlNotificarAtivo');
            if (!chk || !chk.checked) return null;
            const quandoAtivar = (document.getElementById('mdlNotifyQuando')?.value || '').trim();
            if (!quandoAtivar) return null;
            const whatsappAtivo = !!document.getElementById('mdlNotifyWhatsapp')?.checked;
            const whatsapp = (document.getElementById('mdlNotifyWhatsappNum')?.value || '').trim();
            const modeloMensagem = (document.getElementById('mdlNotifyMensagem')?.value || '').trim();
            const variaveis = mdlColetarNotifyVariaveis();
            const exemplosAtivar = modeloParseLinhasExemplos(document.getElementById('mdlNotifyExemplosAtivar')?.value);
            const exemplosNaoAtivar = modeloParseLinhasExemplos(document.getElementById('mdlNotifyExemplosNao')?.value);
            const exemplosAtivarTexto = exemplosAtivar.length ? exemplosAtivar.map(ex => '- ' + ex).join('\n') : '- (sem exemplos)';
            const exemplosNaoAtivarTexto = exemplosNaoAtivar.length ? exemplosNaoAtivar.map(ex => '- ' + ex).join('\n') : '- (sem exemplos)';
            const instrucoes =
                'FERRAMENTA: NOTIFICAR_HUMANO\nGATILHO:\n' + quandoAtivar +
                '\nEXEMPLOS QUE DEVEM ATIVAR:\n' + exemplosAtivarTexto +
                '\nEXEMPLOS QUE NÃO DEVEM ATIVAR:\n' + exemplosNaoAtivarTexto +
                '\nVARIÁVEIS A COLETAR:\n\n' + modeloFormatVariaveisTabela(variaveis) +
                '\n\nREGRAS DE EXECUÇÃO E INTERPRETAÇÃO:\n\nAtive APENAS quando a intenção do lead for clara e direta em relação ao gatilho\nConsidere sinônimos diretos, variações ortográficas e erros de digitação óbvios\nNÃO ative para mensagens vagas, genéricas ou apenas tangencialmente relacionadas\nNa dúvida, NÃO ative. Continue a conversa normalmente.';
            return {
                ativo: true,
                itens: [{
                    quandoAtivar,
                    whatsappAtivo,
                    whatsapp,
                    modeloMensagem,
                    variaveis,
                    exemplos: exemplosAtivar.length ? exemplosAtivar : null,
                    exemplosAtivar: exemplosAtivar.length ? exemplosAtivar : null,
                    exemplosNaoAtivar: exemplosNaoAtivar.length ? exemplosNaoAtivar : null,
                    instrucoes
                }]
            };
        }

        function modeloColetarRequisicaoHttp() {
            const chk = document.getElementById('mdlHttpAtivo');
            if (!chk || !chk.checked) return null;
            const built = modeloBuildCurlHttpMdl();
            if (!built.url) return null;
            const variaveis = mdlColetarHttpVariaveis();
            const titulo = built.url ? (built.url.replace(/^https?:\/\//, '').split('/')[0] || 'Integração HTTP') : 'Integração HTTP';
            const payloadTool = { url: built.url, method: built.method };
            if (built.queryParams && built.queryParams.length) {
                payloadTool.queryParams = {};
                built.queryParams.forEach(p => { payloadTool.queryParams[p.name] = p.value || ''; });
            }
            if (built.headers && built.headers.length) {
                payloadTool.headers = {};
                built.headers.forEach(h => { payloadTool.headers[h.name] = h.value || ''; });
            }
            if (built.body) {
                try {
                    payloadTool.body = JSON.parse(built.body);
                } catch (e) {
                    payloadTool.body = built.body;
                }
            }
            const instrucao =
                'FERRAMENTA: ' + titulo + '\n' +
                'VARIÁVEIS A COLETAR:\n\n' + modeloFormatVariaveisTabela(variaveis) + '\n\n' +
                JSON.stringify(payloadTool, null, 2) + '\n\n' +
                'NÃO altere a estrutura.\n' +
                'NÃO omita headers.\n' +
                'NÃO omita body.\n' +
                'NÃO coloque dentro de query.\n';
            return {
                ativo: true,
                itens: [{
                    curl: built.curl,
                    instrucao,
                    variaveis: variaveis.length ? variaveis : null,
                    method: built.method,
                    url: built.url,
                    body: built.body,
                    queryParams: built.queryParams,
                    headers: built.headers
                }]
            };
        }

        function resetModeloAgenteForm() {
            const set = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
            const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = v; };
            if (typeof mdlResetModeloAgenteUi === 'function') mdlResetModeloAgenteUi();
            set('mdlModeloIA', 'gpt-6-luna');
            set('mdlCriatividade', '0.7');
            const criVal = document.getElementById('mdlCriatividadeVal');
            if (criVal) criVal.textContent = '0.7';
            set('mdlQntHistorico', '20');
            setChk('mdlOuvirAudio', true);
            setChk('mdlAnalisarImagens', true);
            setChk('mdlAparecerDigitando', true);
            setChk('mdlPausarAtendimento', false);
            setChk('mdlAgruparMensagens', false);
            set('mdlIntervaloSegundos', '10');
            set('mdlCrmValor', '');
            set('mdlCrmObs', '');
            resetModeloAtivacaoRegras();
            toggleModeloIntervaloAgrupar();
        }

        function toggleModeloFerramentaCampos() {
            if (typeof mdlToggleRequisicaoHttpConfig === 'function') mdlToggleRequisicaoHttpConfig();
        }

        function syncModeloTipoPicker() {
            const tipo = document.getElementById('modalModeloTipo')?.value || 'crm';
            const editing = !!modeloEditandoId;
            document.querySelectorAll('.modelo-tipo-option').forEach(btn => {
                const active = btn.dataset.tipoValue === tipo;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                btn.disabled = editing;
            });
            const hint = document.getElementById('modelo-tipo-hint');
            if (hint) {
                hint.textContent = editing
                    ? 'O tipo do modelo não pode ser alterado após a criação.'
                    : 'Escolha o que será replicado quando o cliente usar este modelo.';
            }
        }

        function toggleModeloIntervaloAgrupar() {
            const chk = document.getElementById('mdlAgruparMensagens');
            const wrap = document.getElementById('mdlIntervaloWrap');
            if (wrap) wrap.hidden = !(chk && chk.checked);
        }

        function toggleModeloTipoPainel() {
            const tipo = document.getElementById('modalModeloTipo')?.value || 'crm';
            const crmWrap = document.getElementById('modalModeloCrmEtapasWrap');
            const agenteWrap = document.getElementById('modalModeloAgenteWrap');
            const modal = document.getElementById('modal-modelo');
            const kicker = document.getElementById('modal-modelo-kicker');
            if (crmWrap) crmWrap.hidden = tipo !== 'crm';
            if (agenteWrap) agenteWrap.hidden = tipo !== 'agente_ia';
            if (modal) modal.classList.toggle('modal-modelo--agente-open', tipo === 'agente_ia');
            if (kicker) {
                kicker.textContent = tipo === 'agente_ia'
                    ? (modeloEditandoId ? 'Altere instruções, configurações e ferramentas do modelo' : 'Defina o comportamento padrão que será aplicado ao criar um agente')
                    : (modeloEditandoId ? 'Altere o nome ou as etapas do funil' : 'Monte o funil que será replicado nos quadros dos clientes');
            }
            syncModeloTipoPicker();
        }

        function coletarPayloadModeloAgente() {
            const instrucoes = (typeof mdlObterTextoInstrucoesEditor === 'function' ? mdlObterTextoInstrucoesEditor() : '').trim();
            const crmValor = (document.getElementById('mdlCrmValor')?.value || '').trim();
            const crmObs = (document.getElementById('mdlCrmObs')?.value || '').trim();
            let CRM = null;
            if (crmValor || crmObs) {
                CRM = { valorPadrao: crmValor || null, observacaoPadrao: crmObs || null, tarefasPadrao: null };
            }
            return {
                instrucoes: instrucoes || null,
                modelo: document.getElementById('mdlModeloIA')?.value || 'gpt-6-luna',
                criatividade: parseFloat(document.getElementById('mdlCriatividade')?.value || '0.7'),
                ouvirAudio: !!document.getElementById('mdlOuvirAudio')?.checked,
                analisarImagens: !!document.getElementById('mdlAnalisarImagens')?.checked,
                aparecerDigitando: !!document.getElementById('mdlAparecerDigitando')?.checked,
                pausarAtendimento: !!document.getElementById('mdlPausarAtendimento')?.checked,
                agruparMensagens: !!document.getElementById('mdlAgruparMensagens')?.checked,
                intervaloEntreMensagens: parseInt(document.getElementById('mdlIntervaloSegundos')?.value || '10', 10) || 10,
                qntMsgHistorico: parseInt(document.getElementById('mdlQntHistorico')?.value || '20', 10) || 20,
                abrirAtendimento: null,
                notificarHumano: null,
                requisicaoHTTP: typeof mdlColetarRequisicaoHttp === 'function' ? mdlColetarRequisicaoHttp() : null,
                ativacaoRegras: modeloAtivacaoRegras,
                CRM
            };
        }

        function preencherModeloAgenteForm(cfg) {
            if (!cfg) { resetModeloAgenteForm(); return; }
            const set = (id, val) => { const el = document.getElementById(id); if (el && val != null) el.value = val; };
            const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
            if (typeof mdlDefinirConteudoInstrucoesEditor === 'function') {
                mdlDefinirConteudoInstrucoesEditor(cfg.instrucoes || '');
            }
            // Modelos retirados da lista abrem já no substituto (mesmo mapa de src/inbound/agent/modelos.js)
            const modelosRetirados = { 'gpt-4.1-nano': 'gpt-6-luna', 'gpt-4o-mini': 'gpt-6-luna', 'gpt-4.1-mini': 'gpt-6-luna', 'gpt-5-nano': 'gpt-6-luna', 'gpt-5-mini': 'gpt-6-luna', 'gpt-4.1': 'gpt-6.1-terra', 'gpt-4o': 'gpt-6.1-terra', 'gpt-5': 'gpt-6.1-terra', 'gpt-6-sol': 'gpt-6.2-sol', 'gpt-5-pro': 'gpt-6.3-astra' };
            if (cfg.modelo) set('mdlModeloIA', modelosRetirados[cfg.modelo] || cfg.modelo);
            const cri = cfg.criatividade != null ? cfg.criatividade : 0.7;
            set('mdlCriatividade', String(cri));
            const criVal = document.getElementById('mdlCriatividadeVal');
            if (criVal) criVal.textContent = String(cri);
            set('mdlQntHistorico', String(cfg.qntMsgHistorico ?? 20));
            setChk('mdlOuvirAudio', cfg.ouvirAudio !== false);
            setChk('mdlAnalisarImagens', cfg.analisarImagens !== false);
            setChk('mdlAparecerDigitando', cfg.aparecerDigitando !== false);
            setChk('mdlPausarAtendimento', !!cfg.pausarAtendimento);
            setChk('mdlAgruparMensagens', !!cfg.agruparMensagens);
            set('mdlIntervaloSegundos', String(cfg.intervaloEntreMensagens ?? 10));
            if (typeof mdlPreencherRequisicaoHttp === 'function') {
                mdlPreencherRequisicaoHttp(parseModeloJsonField(cfg.requisicaoHTTP));
            }
            const crm = parseModeloJsonField(cfg.CRM);
            if (crm) {
                set('mdlCrmValor', crm.valorPadrao != null ? String(crm.valorPadrao) : '');
                set('mdlCrmObs', crm.observacaoPadrao || '');
            }
            const rawRegras = parseModeloJsonField(cfg.ativacaoRegras);
            modeloAtivacaoRegras = Array.isArray(rawRegras) ? rawRegras.map(function (r) {
                return {
                    tipo: mdlNormalizarTipoAtivacao(r.tipo),
                    prioridade: r.prioridade != null ? r.prioridade : 0,
                    conexoesModo: r.conexoesModo || 'todas',
                    conexoesIds: Array.isArray(r.conexoesIds) ? r.conexoesIds : [],
                    condicao: r.condicao && typeof r.condicao === 'object' ? r.condicao : {},
                    apenasPrimeiraMensagem: false,
                    exclusivo: !!r.exclusivo,
                    ativo: r.ativo !== false
                };
            }) : [];
            renderModeloAtivacaoRegrasList();
            toggleModeloFerramentaCampos();
            if (typeof mdlInitPromptAcoes === 'function') mdlInitPromptAcoes();
            toggleModeloIntervaloAgrupar();
        }

        function validarModeloAgente() {
            const instrucoes = (typeof mdlObterTextoInstrucoesEditor === 'function' ? mdlObterTextoInstrucoesEditor() : '').trim();
            if (instrucoes.length < 50) {
                showError('As instruções do modelo devem ter no mínimo 50 caracteres.');
                return false;
            }
            const reqChk = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
            if (reqChk && reqChk.checked) {
                const items = document.querySelectorAll('#mdl-requisicao-http-itens-list .http-item');
                for (let idx = 0; idx < items.length; idx++) {
                    const url = (document.getElementById('mdl-input-http-url-' + idx)?.value || '').trim();
                    if (!url) {
                        showError('Preencha a URL da requisição HTTP ' + (idx + 1) + '.');
                        return false;
                    }
                }
            }
            return true;
        }

        function resumoFerramentasModelo(cfg) {
            if (!cfg) return 'Sem ferramentas';
            const parts = [];
            const http = parseModeloJsonField(cfg.requisicaoHTTP);
            if (http?.ativo) {
                const n = Array.isArray(http.itens) ? http.itens.length : 1;
                parts.push(n + (n === 1 ? ' HTTP' : ' HTTPs'));
            }
            const regras = parseModeloJsonField(cfg.ativacaoRegras);
            const nRegras = Array.isArray(regras) ? regras.length : 0;
            if (nRegras) parts.push(nRegras + (nRegras === 1 ? ' regra ativação' : ' regras ativação'));
            const txt = (cfg.instrucoes || '').match(/\[\[acao:/g);
            if (txt && txt.length) parts.push(txt.length + (txt.length === 1 ? ' ação' : ' ações'));
            return parts.length ? parts.join(' · ') : 'Prompt base';
        }

        function escapeHtmlModelo(s) {
            return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
        }

        function modeloTipoChipHtml(idx, tipoAtual) {
            const tipos = [
                { v: '', label: '—' },
                { v: 'venda', label: 'Venda' },
                { v: 'perda', label: 'Perda' },
                { v: 'agendamento', label: 'Agend.' }
            ];
            return tipos.map(t => {
                const active = (tipoAtual || '') === t.v ? ' is-active' : '';
                return '<button type="button" class="modelo-tipo-chip' + active + '" data-idx="' + idx + '" data-tipo="' + t.v + '">' + t.label + '</button>';
            }).join('');
        }

        function renderModeloEtapasDraft() {
            const list = document.getElementById('modalModeloEtapasList');
            const empty = document.getElementById('modalModeloEtapasEmpty');
            const countEl = document.getElementById('modeloEtapasCount');
            if (!list) return;
            list.innerHTML = '';
            modeloEtapasDraft.forEach((etapa, idx) => {
                const li = document.createElement('li');
                li.className = 'modelo-funnel-item';
                li.innerHTML =
                    '<span class="modelo-funnel-grip" aria-hidden="true"><i class="fa-solid fa-grip-vertical"></i></span>' +
                    '<span class="modelo-funnel-ordem" aria-hidden="true">' + (idx + 1) + '</span>' +
                    '<span class="modelo-funnel-nome">' + escapeHtmlModelo(etapa.nome) + '</span>' +
                    '<button type="button" class="modelo-funnel-remove" data-remove-idx="' + idx + '" title="Remover etapa" aria-label="Remover etapa ' + escapeHtmlModelo(etapa.nome) + '"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
                    '<div class="modelo-tipo-chips" role="group" aria-label="Tipo da etapa">' + modeloTipoChipHtml(idx, etapa.tipoEtapa) + '</div>';
                list.appendChild(li);
            });
            if (empty) empty.classList.toggle('is-hidden', modeloEtapasDraft.length > 0);
            if (countEl) {
                const n = modeloEtapasDraft.length;
                countEl.textContent = n === 1 ? '1 etapa' : n + ' etapas';
            }
        }

        function setModelosViewState(state) {
            const loading = document.getElementById('modelos-loading');
            const empty = document.getElementById('modelos-empty');
            const grid = document.getElementById('modelos-grid');
            if (loading) loading.hidden = state !== 'loading';
            if (empty) empty.hidden = state !== 'empty';
            if (grid) grid.hidden = state !== 'grid';
        }

        function validarTiposEtapasModelo() {
            const usados = {};
            for (const e of modeloEtapasDraft) {
                const t = e.tipoEtapa;
                if (!t) continue;
                if (usados[t]) {
                    showError('Só pode existir uma etapa de cada tipo: venda, perda e agendamento.');
                    return false;
                }
                usados[t] = true;
            }
            return true;
        }

        function adicionarEtapaAoModeloDraft() {
            const input = document.getElementById('modalModeloEtapaInput');
            const nome = (input?.value || '').trim();
            if (!nome) {
                showError('Digite o nome da etapa.');
                return;
            }
            modeloEtapasDraft.push({ nome, tipoEtapa: null });
            if (input) input.value = '';
            renderModeloEtapasDraft();
            input?.focus();
        }

        async function carregarModelos() {
            if (!supabase) {
                setModelosViewState('empty');
                return;
            }
            setModelosViewState('loading');
            try {
                const res = await supabase
                    .from('SAAS_Modelos')
                    .select('id, nome, tipo, created_at')
                    .order('created_at', { ascending: false });
                if (res.error) throw res.error;
                const modelos = res.data || [];
                const ids = modelos.map(m => m.id);
                modelosEtapasCache = {};
                modelosAgenteCache = {};
                if (ids.length) {
                    const { data: etapas, error: errE } = await supabase
                        .from('SAAS_Modelos_Etapas')
                        .select('modeloId, nome, ordem, tipoEtapa')
                        .in('modeloId', ids)
                        .order('ordem', { ascending: true });
                    if (errE && !/does not exist|relation|42P01/i.test(String(errE.message || ''))) throw errE;
                    (etapas || []).forEach(e => {
                        if (!modelosEtapasCache[e.modeloId]) modelosEtapasCache[e.modeloId] = [];
                        modelosEtapasCache[e.modeloId].push(e);
                    });
                    const { data: agentesCfg, error: errA } = await supabase
                        .from('SAAS_Modelos_AgentesIA')
                        .select('*')
                        .in('modeloId', ids);
                    if (errA && !/does not exist|relation|42P01/i.test(String(errA.message || ''))) throw errA;
                    (agentesCfg || []).forEach(a => { modelosAgenteCache[a.modeloId] = a; });
                }
                modelosLista = modelos.map(m => ({
                    id: m.id,
                    nome: m.nome,
                    tipo: m.tipo || 'crm',
                    etapas: modelosEtapasCache[m.id] || [],
                    agente: modelosAgenteCache[m.id] || null
                }));
                renderListaModelos();
            } catch (e) {
                console.error('Erro ao carregar modelos:', e);
                setModelosViewState('empty');
                const empty = document.getElementById('modelos-empty');
                if (empty) {
                    const h3 = empty.querySelector('h3');
                    const p = empty.querySelector('p');
                    if (h3) h3.textContent = 'Erro ao carregar';
                    const msg = String(e?.message || e || '');
                    if (/does not exist|relation|42P01/i.test(msg)) {
                        if (p) p.textContent = 'As tabelas de modelos ainda não existem no banco. Execute o script criar-tabelas-unificado.sql no Supabase.';
                    } else if (p) {
                        p.textContent = 'Não foi possível listar os modelos. ' + (msg || 'Tente novamente.');
                    }
                }
            }
        }

        function renderListaModelos() {
            const grid = document.getElementById('modelos-grid');
            const countLabel = document.getElementById('modelos-count-label');
            const q = (document.getElementById('search-modelos')?.value || '').trim().toLowerCase();
            if (!grid) {
                setModelosViewState('empty');
                return;
            }
            const filtrados = modelosLista.filter(m => !q || (m.nome || '').toLowerCase().includes(q));
            if (countLabel) {
                const total = modelosLista.length;
                const shown = filtrados.length;
                countLabel.textContent = q && shown !== total
                    ? shown + ' de ' + total + ' modelos'
                    : (total === 1 ? '1 modelo' : total + ' modelos');
            }
            if (!modelosLista.length) {
                const emptyEl = document.getElementById('modelos-empty');
                if (emptyEl) {
                    const h3 = emptyEl.querySelector('h3');
                    const p = emptyEl.querySelector('p');
                    if (h3) h3.textContent = 'Nenhum modelo cadastrado';
                    if (p) p.textContent = 'Crie modelos de funil CRM ou de Agente IA. Seus clientes escolhem o modelo ao criar quadro ou agente.';
                }
                setModelosViewState('empty');
                return;
            }
            if (!filtrados.length) {
                setModelosViewState('grid');
                grid.innerHTML = '<p class="modelos-state" style="grid-column:1/-1;padding:2rem;">Nenhum modelo encontrado para esta busca.</p>';
                return;
            }
            setModelosViewState('grid');
            grid.innerHTML = filtrados.map(m => {
                const isAgente = m.tipo === 'agente_ia';
                if (isAgente) {
                    const cfg = m.agente || {};
                    const previewTxt = (cfg.instrucoes || '').trim().slice(0, 140) || 'Sem instruções';
                    const meta = (cfg.modelo || '—') + ' · ' + resumoFerramentasModelo(cfg);
                    return '<article class="modelo-card" data-editar-modelo="' + m.id + '" tabindex="0" role="button" aria-label="Editar modelo ' + escapeHtmlModelo(m.nome) + '">' +
                        '<div class="modelo-card-head">' +
                        '<span class="modelo-card-icon modelo-card-icon--agente"><i class="fa-solid fa-robot" aria-hidden="true"></i></span>' +
                        '<div class="modelo-card-title-wrap">' +
                        '<h3 class="modelo-card-title">' + escapeHtmlModelo(m.nome) + '</h3>' +
                        '<span class="modelo-card-badge modelo-card-badge--agente">Agente IA</span>' +
                        '</div></div>' +
                        '<div class="modelo-card-preview modelo-card-preview--agente">' + escapeHtmlModelo(previewTxt) + '</div>' +
                        '<div class="modelo-card-footer">' +
                        '<span class="modelo-card-meta">' + escapeHtmlModelo(meta) + '</span>' +
                        '<span class="modelo-card-edit"><i class="fa-solid fa-pen" aria-hidden="true"></i> Editar</span>' +
                        '</div></article>';
                }
                const etapas = m.etapas || [];
                const preview = etapas.slice(0, 5).map(e => {
                    const cls = e.tipoEtapa ? ' modelo-card-step--' + e.tipoEtapa : '';
                    return '<span class="modelo-card-step' + cls + '" title="' + escapeHtmlModelo(e.nome) + '">' + escapeHtmlModelo(e.nome) + '</span>';
                }).join('');
                const mais = etapas.length > 5 ? '<span class="modelo-card-step">+' + (etapas.length - 5) + '</span>' : '';
                const meta = etapas.length === 1 ? '1 etapa' : etapas.length + ' etapas';
                return '<article class="modelo-card" data-editar-modelo="' + m.id + '" tabindex="0" role="button" aria-label="Editar modelo ' + escapeHtmlModelo(m.nome) + '">' +
                    '<div class="modelo-card-head">' +
                    '<span class="modelo-card-icon"><i class="fa-solid fa-chart-line" aria-hidden="true"></i></span>' +
                    '<div class="modelo-card-title-wrap">' +
                    '<h3 class="modelo-card-title">' + escapeHtmlModelo(m.nome) + '</h3>' +
                    '<span class="modelo-card-badge">CRM</span>' +
                    '</div></div>' +
                    '<div class="modelo-card-preview">' + (preview || '<span class="modelo-card-step">Sem etapas</span>') + mais + '</div>' +
                    '<div class="modelo-card-footer">' +
                    '<span class="modelo-card-meta">' + meta + '</span>' +
                    '<span class="modelo-card-edit"><i class="fa-solid fa-pen" aria-hidden="true"></i> Editar</span>' +
                    '</div></article>';
            }).join('');
        }

        function abrirModalModelo(modeloId) {
            modeloEditandoId = modeloId || null;
            modeloEtapasDraft = [];
            const modal = document.getElementById('modal-modelo');
            const title = document.getElementById('modal-modelo-title');
            const btnExcluir = document.getElementById('btnModeloExcluir');
            document.getElementById('modalModeloNome').value = '';
            document.getElementById('modalModeloTipo').value = 'crm';
            document.getElementById('modalModeloEtapaInput').value = '';
            resetModeloAgenteForm();
            if (title) title.textContent = modeloEditandoId ? 'Editar modelo' : 'Novo modelo';
            if (btnExcluir) {
                btnExcluir.classList.toggle('is-edit-only', !!modeloEditandoId);
                btnExcluir.setAttribute('aria-hidden', modeloEditandoId ? 'false' : 'true');
            }
            renderModeloEtapasDraft();
            toggleModeloTipoPainel();
            if (typeof mdlInitPromptAcoes === 'function') mdlInitPromptAcoes();
            if (modal) modal.style.display = 'flex';
            if (modeloEditandoId) carregarModeloParaEdicao(modeloEditandoId);
            setTimeout(() => document.getElementById('modalModeloNome')?.focus(), 80);
        }

        async function carregarModeloParaEdicao(modeloId) {
            try {
                const { data: modelo, error: errM } = await supabase
                    .from('SAAS_Modelos')
                    .select('id, nome, tipo')
                    .eq('id', modeloId)
                    .single();
                if (errM) throw errM;
                document.getElementById('modalModeloNome').value = modelo.nome || '';
                document.getElementById('modalModeloTipo').value = modelo.tipo || 'crm';
                if ((modelo.tipo || 'crm') === 'crm') {
                    const { data: etapas, error: errE } = await supabase
                        .from('SAAS_Modelos_Etapas')
                        .select('nome, ordem, tipoEtapa')
                        .eq('modeloId', modeloId)
                        .order('ordem', { ascending: true });
                    if (errE) throw errE;
                    modeloEtapasDraft = (etapas || []).map(e => ({
                        nome: e.nome,
                        tipoEtapa: e.tipoEtapa || null
                    }));
                    renderModeloEtapasDraft();
                } else {
                    const { data: cfg, error: errA } = await supabase
                        .from('SAAS_Modelos_AgentesIA')
                        .select('*')
                        .eq('modeloId', modeloId)
                        .maybeSingle();
                    if (errA && !/does not exist|relation|42P01/i.test(String(errA.message || ''))) throw errA;
                    preencherModeloAgenteForm(cfg);
                }
                toggleModeloTipoPainel();
            } catch (e) {
                console.error(e);
                showError('Erro ao carregar modelo.');
            }
        }

        function fecharModalModelo() {
            const modal = document.getElementById('modal-modelo');
            if (modal) modal.style.display = 'none';
            modeloEditandoId = null;
            modeloEtapasDraft = [];
        }

        async function salvarModelo() {
            const nome = (document.getElementById('modalModeloNome')?.value || '').trim();
            const tipo = document.getElementById('modalModeloTipo')?.value || 'crm';
            if (!nome) {
                showError('Informe o nome do modelo.');
                return;
            }
            if (tipo === 'crm') {
                if (modeloEtapasDraft.length === 0) {
                    showError('Adicione pelo menos uma etapa ao modelo CRM.');
                    return;
                }
                if (!validarTiposEtapasModelo()) return;
            } else if (tipo === 'agente_ia') {
                if (!validarModeloAgente()) return;
            }

            const btn = document.getElementById('btnModeloSalvar');
            if (btn) btn.disabled = true;
            try {
                let modeloId = modeloEditandoId;
                if (modeloId) {
                    const { error } = await supabase.from('SAAS_Modelos').update({
                        nome,
                        tipo,
                        updated_at: new Date().toISOString()
                    }).eq('id', modeloId);
                    if (error) throw error;
                } else {
                    const { data: inserted, error } = await supabase.from('SAAS_Modelos').insert({ nome, tipo }).select('id').single();
                    if (error) throw error;
                    modeloId = inserted.id;
                }

                if (tipo === 'crm') {
                    await supabase.from('SAAS_Modelos_AgentesIA').delete().eq('modeloId', modeloId);
                    await supabase.from('SAAS_Modelos_Etapas').delete().eq('modeloId', modeloId);
                    const rows = modeloEtapasDraft.map((e, i) => ({
                        modeloId,
                        nome: e.nome,
                        ordem: i + 1,
                        tipoEtapa: e.tipoEtapa || null
                    }));
                    const { error: errEtapas } = await supabase.from('SAAS_Modelos_Etapas').insert(rows);
                    if (errEtapas) throw errEtapas;
                } else {
                    await supabase.from('SAAS_Modelos_Etapas').delete().eq('modeloId', modeloId);
                    const payload = coletarPayloadModeloAgente();
                    payload.modeloId = modeloId;
                    const { data: existente } = await supabase.from('SAAS_Modelos_AgentesIA').select('id').eq('modeloId', modeloId).maybeSingle();
                    if (existente?.id) {
                        const { error: errUp } = await supabase.from('SAAS_Modelos_AgentesIA').update(payload).eq('modeloId', modeloId);
                        if (errUp) throw errUp;
                    } else {
                        const { error: errIns } = await supabase.from('SAAS_Modelos_AgentesIA').insert(payload);
                        if (errIns) throw errIns;
                    }
                }

                showSuccess(modeloEditandoId ? 'Modelo atualizado.' : 'Modelo criado.');
                fecharModalModelo();
                carregarModelos();
            } catch (e) {
                console.error(e);
                showError(e.message || 'Erro ao salvar modelo.');
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        function excluirModelo() {
            if (!modeloEditandoId) return;
            const modelo = modelosLista.find(m => Number(m.id) === Number(modeloEditandoId));
            const nome = (modelo?.nome || '').trim() || 'este modelo';
            const modalConfirm = document.getElementById('confirmar-exclusao-modal');
            const titulo = document.getElementById('confirmar-exclusao-titulo');
            const mensagem = document.getElementById('confirmar-exclusao-mensagem');
            const btnConfirm = document.getElementById('confirmar-exclusao');
            if (!modalConfirm || !btnConfirm) return;
            if (titulo) titulo.textContent = 'Excluir modelo';
            if (mensagem) {
                mensagem.textContent = 'Tem certeza que deseja excluir o modelo "' + nome + '"? Esta ação não pode ser desfeita.';
            }
            btnConfirm.onclick = () => executarExclusaoModelo();
            modalConfirm.style.display = 'flex';
        }

        async function executarExclusaoModelo() {
            if (!modeloEditandoId) return;
            const modalConfirm = document.getElementById('confirmar-exclusao-modal');
            const btnConfirm = document.getElementById('confirmar-exclusao');
            if (modalConfirm) modalConfirm.style.display = 'none';
            if (btnConfirm) btnConfirm.disabled = true;
            try {
                const { error } = await supabase.from('SAAS_Modelos').delete().eq('id', modeloEditandoId);
                if (error) throw error;
                showSuccess('Modelo excluído.');
                fecharModalModelo();
                carregarModelos();
            } catch (e) {
                console.error(e);
                showError(e.message || 'Erro ao excluir modelo.');
            } finally {
                if (btnConfirm) btnConfirm.disabled = false;
            }
        }
        let integPagCriadoPorTeste = false;
        let _integPagListaCache = [];

        function gerarUuidIntegPag() {
            try { return crypto.randomUUID(); } catch (e) {
                return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
                    var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                    return v.toString(16);
                });
            }
        }

        function integPagRenderPayload(payload) {
            const el = document.getElementById('modalIntegPagPayload');
            if (!el) return;
            el.classList.remove('aguardando-dados');
            if (payload == null || payload === '') { el.innerHTML = ''; return; }
            let obj;
            if (typeof payload === 'string') { try { obj = JSON.parse(payload); } catch (e) { el.textContent = payload; return; } } else { obj = payload; }
            const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
            function formatValue(v) {
                if (v === null) return 'null';
                if (typeof v === 'string') return '"' + escapeHtml(v.length > 60 ? v.substring(0, 60) + '...' : v) + '"';
                if (typeof v === 'boolean') return v ? 'true' : 'false';
                return String(v);
            }
            function formatDropValue(v) {
                if (v === null) return 'null';
                if (typeof v === 'string') return v.length > 60 ? v.substring(0, 60) + '...' : v;
                if (typeof v === 'boolean') return v ? 'true' : 'false';
                return String(v);
            }
            function buildJsonHtml(o, indent, pathPrefix) {
                const pad = '  '.repeat(indent); const pad2 = '  '.repeat(indent + 1);
                if (o === null || typeof o !== 'object') return '';
                if (Array.isArray(o)) {
                    let html = '[\n';
                    o.forEach((item, i) => {
                        const p = pathPrefix + '[' + i + ']';
                        if (item !== null && typeof item === 'object') { html += pad2 + buildJsonHtml(item, indent + 1, p) + (i < o.length - 1 ? ',' : '') + '\n'; }
                        else {
                            const preview = p + ': ' + formatDropValue(item);
                            const dropValue = formatDropValue(item);
                            html += pad2 + '<span class="payload-draggable" draggable="true" data-path="' + escapeHtml(p) + '" data-preview="' + escapeHtml(preview) + '" data-drop-value="' + escapeHtml(dropValue) + '" title="Arrastar para mapear">' + formatValue(item) + '</span>' + (i < o.length - 1 ? ',' : '') + '\n';
                        }
                    });
                    html += pad + ']'; return html;
                }
                let html = '{\n'; const entries = Object.entries(o);
                entries.forEach(([k, v], i) => {
                    const path = pathPrefix ? pathPrefix + '.' + k : k; const comma = i < entries.length - 1 ? ',' : '';
                    if (v !== null && typeof v === 'object' && !Array.isArray(v)) { html += pad2 + '"' + escapeHtml(k) + '": ' + buildJsonHtml(v, indent + 1, path) + comma + '\n'; }
                    else if (Array.isArray(v)) { html += pad2 + '"' + escapeHtml(k) + '": ' + buildJsonHtml(v, indent + 1, path) + comma + '\n'; }
                    else {
                        const valStr = formatValue(v);
                        const preview = path + ': ' + formatDropValue(v);
                        const dropValue = formatDropValue(v);
                        html += pad2 + '<span class="payload-draggable" draggable="true" data-path="' + escapeHtml(path) + '" data-preview="' + escapeHtml(preview) + '" data-drop-value="' + escapeHtml(dropValue) + '" title="Arrastar para mapear">"' + escapeHtml(k) + '": ' + valStr + '</span>' + comma + '\n';
                    }
                });
                html += pad + '}'; return html;
            }
            el.innerHTML = '<pre class="payload-json-pre" style="margin:0;white-space:pre-wrap;word-break:break-all;">' + buildJsonHtml(obj, 0, '') + '</pre>';
            el.querySelectorAll('.payload-draggable').forEach(span => { span.addEventListener('dragstart', integPagOnDragStart); });
        }

        function integPagOnDragStart(e) {
            const path = e.target.dataset?.path;
            const preview = e.target.dataset?.preview;
            const dropValue = e.target.dataset?.dropValue;
            if (path) {
                e.dataTransfer.setData('text/plain', preview || path);
                e.dataTransfer.setData('application/x-integ-pag', JSON.stringify({ path, value: dropValue || '' }));
                e.dataTransfer.effectAllowed = 'copy';
            }
        }

        function integPagGetMappedValue(inputEl) {
            if (!inputEl) return '';
            const path = inputEl.dataset?.mapPath?.trim();
            if (path) return path;
            return inputEl.value?.trim() || '';
        }

        function integPagSetFieldPathHint(inputEl, path) {
            if (!inputEl) return;
            const field = inputEl.dataset?.integField;
            const hintEl = document.getElementById(
                field === 'nome' ? 'modalIntegPagFieldNomePath'
                : field === 'email' ? 'modalIntegPagFieldEmailPath'
                : field === 'telefone' ? 'modalIntegPagFieldTelefonePath'
                : field === 'plano' ? 'modalIntegPagFieldPlanoPath'
                : ''
            );
            if (!hintEl) return;
            hintEl.textContent = path ? ('Caminho: ' + path) : '';
        }

        function integPagGetValueByPath(source, path) {
            if (!source || !path) return '';
            try {
                const normalized = String(path).replace(/\[(\d+)\]/g, '.$1');
                const parts = normalized.split('.').filter(Boolean);
                let curr = source;
                for (const part of parts) {
                    if (curr == null) return '';
                    curr = curr[part];
                }
                if (curr == null) return '';
                return String(curr);
            } catch (_) {
                return '';
            }
        }

        function obterMapeamentoIntegPag() {
            const map = {};
            const nome = integPagGetMappedValue(document.getElementById('modalIntegPagFieldNome'));
            const email = integPagGetMappedValue(document.getElementById('modalIntegPagFieldEmail'));
            const tel = integPagGetMappedValue(document.getElementById('modalIntegPagFieldTelefone'));
            const plano = integPagGetMappedValue(document.getElementById('modalIntegPagFieldPlano'));
            if (nome) map.nome = nome;
            if (email) map.email = email;
            if (tel) map.telefone = tel;
            if (plano) map.plano = plano;
            return map;
        }

        function configurarIntegPagDrops() {
            const list = document.getElementById('modalIntegPagFieldList');
            if (list && !list._integPagDrop) {
                list._integPagDrop = true;
                function getInputFromEvent(e) {
                    const item = e.target.closest('.modal-nc-field--full');
                    return item?.querySelector('.modal-nc-input[data-integ-field]') || null;
                }
                list.addEventListener('dragover', (e) => {
                    const input = getInputFromEvent(e);
                    if (input) {
                        e.preventDefault(); e.stopPropagation(); e.dataTransfer.dropEffect = 'copy';
                        list.querySelectorAll('.modal-nc-input.drag-over').forEach(i => i.classList.remove('drag-over'));
                        input.classList.add('drag-over');
                    }
                });
                list.addEventListener('dragleave', (e) => { if (!list.contains(e.relatedTarget)) list.querySelectorAll('.modal-nc-input.drag-over').forEach(i => i.classList.remove('drag-over')); });
                list.addEventListener('drop', (e) => {
                    const input = getInputFromEvent(e);
                    if (input) {
                        e.preventDefault(); e.stopPropagation(); input.classList.remove('drag-over');
                        const raw = e.dataTransfer.getData('application/x-integ-pag');
                        let drop = null;
                        if (raw) { try { drop = JSON.parse(raw); } catch (_) {} }
                        if (drop?.path) {
                            input.dataset.mapPath = String(drop.path);
                            input.value = String(drop.value || '');
                            input.classList.add('tagged-value');
                            integPagSetFieldPathHint(input, String(drop.path));
                        } else {
                            const text = e.dataTransfer.getData('text/plain');
                            if (text) {
                                input.value = text;
                                delete input.dataset.mapPath;
                                input.classList.remove('tagged-value');
                                integPagSetFieldPathHint(input, '');
                            }
                        }
                    }
                    list.querySelectorAll('.modal-nc-input.drag-over').forEach(i => i.classList.remove('drag-over'));
                });
                list.addEventListener('input', (e) => {
                    const input = e.target?.closest('.modal-nc-input[data-integ-field]');
                    if (!input) return;
                    delete input.dataset.mapPath;
                    input.classList.remove('tagged-value');
                    integPagSetFieldPathHint(input, '');
                });
            }
        }

        // ===== Link de cancelamento (botão "Cancelar assinatura" em Configurações → Plano e Uso) =====
        const CONFIGURAR_CANCELAMENTO_URL = '__HUB_BACK_URL__/configurar-cancelamento';
        let cancelamentoAtual = {
            tipo: '__HUB_CANCELAMENTO_TIPO__',
            link: '__HUB_CANCELAMENTO_LINK__',
            telefone: '__HUB_CANCELAMENTO_TELEFONE__'
        };

        function cancelamentoTipoSelecionado() {
            return document.querySelector('#modal-cancelamento-assinatura input[name="cancelamentoTipo"]:checked')?.value || '';
        }

        function atualizarCamposCancelamento() {
            const tipo = cancelamentoTipoSelecionado();
            const campoLink = document.getElementById('cancelamentoCampoLink');
            const campoWhats = document.getElementById('cancelamentoCampoWhatsapp');
            if (campoLink) campoLink.hidden = tipo !== 'link';
            if (campoWhats) campoWhats.hidden = tipo !== 'whatsapp';
        }

        function abrirModalCancelamento() {
            const tipo = cancelamentoAtual.tipo === 'whatsapp' ? 'whatsapp' : 'link';
            document.querySelectorAll('#modal-cancelamento-assinatura input[name="cancelamentoTipo"]').forEach((r) => {
                r.checked = r.value === tipo;
            });
            const link = document.getElementById('cancelamentoLink');
            const tel = document.getElementById('cancelamentoTelefone');
            if (link) link.value = cancelamentoAtual.link || '';
            if (tel) tel.value = cancelamentoAtual.telefone || '';
            const btnRemover = document.getElementById('btnCancelamentoRemover');
            if (btnRemover) btnRemover.style.display = cancelamentoAtual.tipo ? 'inline-flex' : 'none';
            atualizarCamposCancelamento();
            const modal = document.getElementById('modal-cancelamento-assinatura');
            if (modal) modal.style.display = 'flex';
            (tipo === 'whatsapp' ? tel : link)?.focus();
        }

        function fecharModalCancelamento() {
            const modal = document.getElementById('modal-cancelamento-assinatura');
            if (modal) modal.style.display = 'none';
        }

        async function salvarCancelamento(remover) {
            const body = { tipo: '' };
            if (!remover) {
                body.tipo = cancelamentoTipoSelecionado();
                if (body.tipo === 'link') {
                    body.link = (document.getElementById('cancelamentoLink')?.value || '').trim();
                    if (!/^https?:\/\/\S+$/i.test(body.link)) {
                        showError('Cole o link completo, começando com https://');
                        return;
                    }
                } else if (body.tipo === 'whatsapp') {
                    body.telefone = (document.getElementById('cancelamentoTelefone')?.value || '').replace(/\D/g, '');
                    if (body.telefone.length < 10) {
                        showError('Informe o WhatsApp com DDI e DDD (ex.: 5511999998877).');
                        return;
                    }
                } else {
                    showError('Escolha link da plataforma ou mensagem no WhatsApp.');
                    return;
                }
            }
            const btn = document.getElementById(remover ? 'btnCancelamentoRemover' : 'btnCancelamentoSalvar');
            const originalHtml = btn ? btn.innerHTML : '';
            if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Salvando...'; }
            try {
                const res = await fetch(CONFIGURAR_CANCELAMENTO_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body)
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok || data.ok === false) throw new Error(data.error || `Erro ${res.status}`);
                const c = data.cancelamento || {};
                cancelamentoAtual = { tipo: c.tipo || '', link: c.link || '', telefone: c.telefone || '' };
                fecharModalCancelamento();
                showSuccess(remover ? 'Botão de cancelamento removido.' : 'Link de cancelamento salvo.');
            } catch (e) {
                showError(e.message || 'Erro ao salvar link de cancelamento.');
            } finally {
                if (btn) { btn.disabled = false; btn.innerHTML = originalHtml; }
            }
        }

        function abrirModalIntegracaoPagamento(editar) {
            integPagEditandoId = editar ? editar.id : null;
            integPagCriadoPorTeste = false;
            loadPlanosSelect('modalIntegPagPlano');
            const modal = document.getElementById('modal-integracao-pagamento');
            const title = document.getElementById('modal-integ-pag-title');
            if (title) title.textContent = editar ? 'Editar integração de pagamento' : 'Nova integração de pagamento';
            const nomeIn = document.getElementById('modalIntegPagNome');
            if (nomeIn) nomeIn.value = editar?.nome || '';
            const urlEl = document.getElementById('modalIntegPagUrl');
            const token = editar?.tokenWebhook || gerarUuidIntegPag();
            if (urlEl) urlEl.value = INTEG_PAG_WEBHOOK_BASE + '?id=' + token;
            const m = editar?.mapeamento || {};
            const fn = document.getElementById('modalIntegPagFieldNome');
            const fe = document.getElementById('modalIntegPagFieldEmail');
            const ft = document.getElementById('modalIntegPagFieldTelefone');
            const fp = document.getElementById('modalIntegPagFieldPlano');
            if (fn) { fn.value = m.nome || ''; delete fn.dataset.mapPath; fn.classList.remove('tagged-value'); integPagSetFieldPathHint(fn, ''); }
            if (fe) { fe.value = m.email || ''; delete fe.dataset.mapPath; fe.classList.remove('tagged-value'); integPagSetFieldPathHint(fe, ''); }
            if (ft) { ft.value = m.telefone || ''; delete ft.dataset.mapPath; ft.classList.remove('tagged-value'); integPagSetFieldPathHint(ft, ''); }
            if (fp) { fp.value = m.plano || ''; delete fp.dataset.mapPath; fp.classList.remove('tagged-value'); integPagSetFieldPathHint(fp, ''); }
            const planoSel = document.getElementById('modalIntegPagPlano');
            if (planoSel && editar?.planoId != null) planoSel.value = String(editar.planoId);
            const btnEx = document.getElementById('btnIntegPagExcluir');
            if (btnEx) btnEx.style.display = editar ? 'inline-flex' : 'none';
            const dot = document.querySelector('#btnIntegPagAtivarTeste .integ-pag-teste-dot');
            const txt = document.querySelector('#btnIntegPagAtivarTeste .btn-integ-pag-teste-text');
            const testeUiAtivo = editar ? !!editar.teste : true;
            if (testeUiAtivo) {
                if (dot) { dot.classList.remove('vermelho'); dot.classList.add('verde'); }
                if (txt) txt.textContent = 'Ativo';
            } else {
                if (dot) { dot.classList.remove('verde'); dot.classList.add('vermelho'); }
                if (txt) txt.textContent = 'Desativado';
            }
            const payloadEl = document.getElementById('modalIntegPagPayload');
            if (payloadEl) {
                payloadEl.classList.remove('aguardando-dados');
                payloadEl.innerHTML = '';
                if (editar?.ultimoPayload != null) integPagRenderPayload(typeof editar.ultimoPayload === 'string' ? editar.ultimoPayload : editar.ultimoPayload);
                else if (!editar) {
                    payloadEl.textContent = 'Recebendo dados… Envie um POST de teste para a URL.';
                    payloadEl.classList.add('aguardando-dados');
                }
            }
            if (editar) {
                let payloadObj = null;
                if (editar?.ultimoPayload && typeof editar.ultimoPayload === 'object') payloadObj = editar.ultimoPayload;
                if (typeof editar?.ultimoPayload === 'string') {
                    try { payloadObj = JSON.parse(editar.ultimoPayload); } catch (_) { payloadObj = null; }
                }
                if (fn && m.nome) {
                    fn.dataset.mapPath = String(m.nome);
                    fn.value = integPagGetValueByPath(payloadObj, m.nome) || String(m.nome);
                    fn.classList.add('tagged-value');
                    integPagSetFieldPathHint(fn, String(m.nome));
                }
                if (fe && m.email) {
                    fe.dataset.mapPath = String(m.email);
                    fe.value = integPagGetValueByPath(payloadObj, m.email) || String(m.email);
                    fe.classList.add('tagged-value');
                    integPagSetFieldPathHint(fe, String(m.email));
                }
                if (ft && m.telefone) {
                    ft.dataset.mapPath = String(m.telefone);
                    ft.value = integPagGetValueByPath(payloadObj, m.telefone) || String(m.telefone);
                    ft.classList.add('tagged-value');
                    integPagSetFieldPathHint(ft, String(m.telefone));
                }
                if (fp && m.plano) {
                    fp.dataset.mapPath = String(m.plano);
                    fp.value = integPagGetValueByPath(payloadObj, m.plano) || String(m.plano);
                    fp.classList.add('tagged-value');
                    integPagSetFieldPathHint(fp, String(m.plano));
                }
            }
            configurarIntegPagDrops();
            if (modal) modal.style.display = 'flex';
        }

        function fecharModalIntegracaoPagamento() {
            if (integPagCriadoPorTeste && integPagEditandoId && supabase) {
                supabase.from('SAAS_IntegracaoPagamento').delete().eq('id', integPagEditandoId).then(() => {});
            }
            integPagEditandoId = null;
            integPagCriadoPorTeste = false;
            const modal = document.getElementById('modal-integracao-pagamento');
            if (modal) modal.style.display = 'none';
        }

        async function salvarIntegPagParcial(paraTeste) {
            const nome = document.getElementById('modalIntegPagNome')?.value?.trim();
            const url = document.getElementById('modalIntegPagUrl')?.value?.trim();
            if (!nome) { showError('Informe o nome da integração'); return false; }
            if (!url || url.length < 20) return false;
            const planoVal = document.getElementById('modalIntegPagPlano')?.value?.trim();
            const tokenWebhook = (url.includes('?id=') ? url.split('?id=')[1]?.split('&')[0] : url.split('/').pop()) || gerarUuidIntegPag();
            const mapeamento = obterMapeamentoIntegPag();
            const planoId = planoVal ? parseInt(planoVal, 10) : null;
            if (!supabase) return false;
            try {
                if (integPagEditandoId) {
                    integPagCriadoPorTeste = false;
                    const { error } = await supabase.from('SAAS_IntegracaoPagamento').update({
                        nome, mapeamento, planoId, teste: !!paraTeste
                    }).eq('id', integPagEditandoId);
                    if (error) { showError('Erro ao salvar: ' + (error.message || '')); return false; }
                } else {
                    integPagCriadoPorTeste = true;
                    const { data, error } = await supabase.from('SAAS_IntegracaoPagamento').insert({
                        nome, planoId, tokenWebhook, mapeamento, teste: !!paraTeste,
                        ultimoPayload: null, status: true
                    }).select('id').single();
                    if (error) { integPagCriadoPorTeste = false; showError('Erro ao salvar: ' + (error.message || '')); return false; }
                    integPagEditandoId = data?.id;
                    await carregarListaIntegracaoPagamento();
                }
                return true;
            } catch (e) {
                showError('Erro ao salvar.');
                return false;
            }
        }

        async function integPagAtivarOuDesativarTeste() {
            const urlEl = document.getElementById('modalIntegPagUrl');
            const payloadEl = document.getElementById('modalIntegPagPayload');
            const btnTest = document.getElementById('btnIntegPagAtivarTeste');
            if (!urlEl || !urlEl.value || urlEl.value.length < 20) return;
            const dot = btnTest?.querySelector('.integ-pag-teste-dot');
            const isAtivo = dot?.classList.contains('verde');
            if (isAtivo) {
                const salvo = await salvarIntegPagParcial(false);
                if (salvo) {
                    const textSpan = btnTest?.querySelector('.btn-integ-pag-teste-text');
                    if (textSpan) textSpan.textContent = 'Desativado';
                    if (dot) { dot.classList.remove('verde'); dot.classList.add('vermelho'); }
                    if (payloadEl) { payloadEl.innerHTML = ''; payloadEl.classList.remove('aguardando-dados'); }
                }
            } else {
                const salvo = await salvarIntegPagParcial(true);
                if (salvo && payloadEl) {
                    payloadEl.textContent = 'Recebendo dados… Envie um POST de teste para a URL.';
                    payloadEl.classList.add('aguardando-dados');
                    const textSpan = btnTest?.querySelector('.btn-integ-pag-teste-text');
                    if (textSpan) textSpan.textContent = 'Ativo';
                    if (dot) { dot.classList.remove('vermelho'); dot.classList.add('verde'); }
                }
            }
        }

        async function integPagAtualizarPayloadBtn() {
            const payloadEl = document.getElementById('modalIntegPagPayload');
            if (!payloadEl || !integPagEditandoId || !supabase) return;
            const { data, error } = await supabase.from('SAAS_IntegracaoPagamento').select('ultimoPayload').eq('id', integPagEditandoId).single();
            if (error) { showError('Erro ao buscar payload: ' + (error.message || '')); return; }
            const p = data?.ultimoPayload;
            if (p != null) integPagRenderPayload(typeof p === 'string' ? p : p);
            else { payloadEl.classList.remove('aguardando-dados'); payloadEl.innerHTML = ''; }
        }

        function confirmarAtivarProducaoIntegPag() {
            return new Promise((resolve) => {
                const modal = document.getElementById('modal-integ-pag-confirm-producao');
                const btnAtivar = document.getElementById('btnIntegPagConfirmProducaoAtivar');
                const btnCancelar = document.getElementById('btnIntegPagConfirmProducaoCancelar');
                const btnFechar = document.getElementById('fechar-modal-integ-pag-confirm-producao');
                if (!modal || !btnAtivar || !btnCancelar || !btnFechar) { resolve(false); return; }

                const cleanup = () => {
                    btnAtivar.removeEventListener('click', onConfirm);
                    btnCancelar.removeEventListener('click', onCancel);
                    btnFechar.removeEventListener('click', onCancel);
                    modal.removeEventListener('click', onBackdrop);
                };
                const close = (result) => {
                    cleanup();
                    modal.style.display = 'none';
                    resolve(result);
                };
                const onConfirm = () => close(true);
                const onCancel = () => close(false);
                const onBackdrop = (e) => { if (e.target === modal) close(false); };

                btnAtivar.addEventListener('click', onConfirm);
                btnCancelar.addEventListener('click', onCancel);
                btnFechar.addEventListener('click', onCancel);
                modal.addEventListener('click', onBackdrop);
                modal.style.display = 'flex';
            });
        }

        async function salvarIntegracaoPagamentoFinal() {
            const nome = document.getElementById('modalIntegPagNome')?.value?.trim();
            const url = document.getElementById('modalIntegPagUrl')?.value?.trim();
            if (!nome) { showError('Informe o nome da integração'); return; }
            if (!url || url.length < 20) { showError('URL do webhook inválida'); return; }
            const mapeamento = obterMapeamentoIntegPag();
            const planoVal = document.getElementById('modalIntegPagPlano')?.value?.trim();
            const tokenWebhook = (url.includes('?id=') ? url.split('?id=')[1]?.split('&')[0] : url.split('/').pop()) || gerarUuidIntegPag();
            const planoId = planoVal ? parseInt(planoVal, 10) : null;
            const dot = document.querySelector('#btnIntegPagAtivarTeste .integ-pag-teste-dot');
            const testeAtivo = dot?.classList.contains('verde');
            let valorTeste = false;
            if (testeAtivo) {
                const ativarProducao = await confirmarAtivarProducaoIntegPag();
                valorTeste = !ativarProducao;
            }
            if (!supabase) { showError('Sessão inválida'); return; }
            try {
                if (integPagEditandoId) {
                    const { error } = await supabase.from('SAAS_IntegracaoPagamento').update({
                        nome, mapeamento, planoId, teste: valorTeste
                    }).eq('id', integPagEditandoId);
                    if (error) { showError('Erro ao atualizar: ' + (error.message || '')); return; }
                    integPagCriadoPorTeste = false;
                    fecharModalIntegracaoPagamento();
                    await carregarListaIntegracaoPagamento();
                    showSuccess('Integração atualizada');
                } else {
                    const { error } = await supabase.from('SAAS_IntegracaoPagamento').insert({
                        nome, planoId, tokenWebhook, mapeamento, teste: valorTeste,
                        ultimoPayload: null, status: true
                    });
                    if (error) { showError('Erro ao criar: ' + (error.message || '')); return; }
                    integPagCriadoPorTeste = false;
                    fecharModalIntegracaoPagamento();
                    await carregarListaIntegracaoPagamento();
                    showSuccess('Integração criada');
                }
            } catch (e) {
                showError('Erro ao salvar integração.');
            }
        }

        async function excluirIntegracaoPagamento() {
            if (!integPagEditandoId || !supabase) return;
            if (!await showConfirmDialog('Excluir esta integração de pagamento?')) return;
            const { error } = await supabase.from('SAAS_IntegracaoPagamento').delete().eq('id', integPagEditandoId);
            if (error) { showError('Erro ao excluir: ' + (error.message || '')); return; }
            integPagCriadoPorTeste = false;
            integPagEditandoId = null;
            fecharModalIntegracaoPagamento();
            await carregarListaIntegracaoPagamento();
            showSuccess('Integração excluída');
        }

        async function carregarListaIntegracaoPagamento() {
            const emptyEl = document.getElementById('integ-pag-list-empty');
            const listEl = document.getElementById('integ-pag-list');
            if (!supabase) return;
            const { data, error } = await supabase.from('SAAS_IntegracaoPagamento').select('id, nome, "planoId", "tokenWebhook", teste, status, "ultimoPayload", mapeamento, SAAS_Planos(nome)').order('created_at', { ascending: false });
            if (error) {
                console.error(error);
                if (emptyEl) { emptyEl.textContent = 'Nao foi possível carregar (execute o SQL da tabela SAAS_IntegracaoPagamento ou verifique permissões).'; emptyEl.hidden = false; }
                if (listEl) { listEl.hidden = true; listEl.innerHTML = ''; }
                return;
            }
            const rows = data || [];
            _integPagListaCache = rows;
            if (!rows.length) {
                if (emptyEl) { emptyEl.textContent = 'Nenhuma integração cadastrada'; emptyEl.hidden = false; }
                if (listEl) { listEl.hidden = true; listEl.innerHTML = ''; }
                return;
            }
            if (emptyEl) emptyEl.hidden = true;
            if (listEl) listEl.hidden = false;
            const escape = (s) => String(s || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
            listEl.innerHTML = '<div class="integ-pag-table-x-scroll"><table class="integ-pag-table"><thead><tr><th>Nome</th><th>Link</th><th>Plano</th></tr></thead><tbody>' +
                rows.map((row, i) => {
                    const planoNome = row.SAAS_Planos?.nome || (row.planoId != null ? ('Plano #' + row.planoId) : 'Sem plano');
                    const url = row.tokenWebhook ? (INTEG_PAG_WEBHOOK_BASE + '?id=' + row.tokenWebhook) : '';
                    const nomeRaw = row.nome != null ? String(row.nome) : 'Sem nome';
                    const titulo = nomeRaw.split(/\r?\n/).map(l => l.trim()).filter(Boolean)[0] || 'Sem nome';
                    const tag = row.teste
                        ? '<span class="integ-pag-item-badge integ-pag-item-badge--teste">Modo teste</span>'
                        : '<span class="integ-pag-item-badge integ-pag-item-badge--ativo">Ativo</span>';
                    return '<tr data-integ-pag-idx="' + i + '">' +
                        '<td class="integ-pag-name-cell" title="' + escape(titulo) + '">' + escape(titulo) + ' ' + tag + '</td>' +
                        '<td><div class="integ-pag-link-wrap">' +
                            '<span class="integ-pag-link-text" title="' + escape(url) + '">' + escape(url) + '</span>' +
                            '<button type="button" class="integ-pag-copy-btn" data-copy-url="' + escape(url) + '" title="Copiar link"><i class="fa-regular fa-copy" aria-hidden="true"></i></button>' +
                        '</div></td>' +
                        '<td>' + escape(planoNome) + '</td>' +
                    '</tr>';
                }).join('') +
                '</tbody></table></div>';
            listEl.querySelectorAll('tr[data-integ-pag-idx]').forEach(rowEl => {
                rowEl.addEventListener('click', () => {
                    const idx = parseInt(rowEl.getAttribute('data-integ-pag-idx'), 10);
                    const r = _integPagListaCache[idx];
                    if (r) abrirModalIntegracaoPagamento(r);
                });
            });
            listEl.querySelectorAll('.integ-pag-copy-btn').forEach(btn => {
                btn.addEventListener('click', async (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    const url = btn.getAttribute('data-copy-url') || '';
                    if (!url) return;
                    try {
                        await navigator.clipboard.writeText(url);
                        showSuccess('Link copiado');
                    } catch (e) {
                        showError('Nao foi possível copiar o link');
                    }
                });
            });
            filtrarIntegracoesPagamento();
        }

        function refreshEmailPreviews() {
            const conf = document.getElementById('email-confirmation-content');
            const rec = document.getElementById('email-recovery-content');
            if (conf) setEmailPreview('email-confirmation-preview', 'email-confirmation-content');
            if (rec) setEmailPreview('email-recovery-preview', 'email-recovery-content');
        }

        // Função para carregar dados do dashboard
        function loadDashboardData() {
            const totalClientes = clientes.length;
            const clientesAtivos = clientes.filter(c => c.status === true).length;
            
            // Faturamento: soma do preço do plano de cada usuário
            const faturamento = clientes.reduce((total, cliente) => {
                return total + (cliente.plano_preco || 0);
            }, 0);
            
            const mediaCliente = totalClientes > 0 ? faturamento / totalClientes : 0;

            const fmtMoney = (n) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const elFat = document.getElementById('faturamento-amount');
            const elMed = document.getElementById('media-cliente-amount');
            if (elFat) elFat.textContent = fmtMoney(faturamento);
            if (elMed) elMed.textContent = fmtMoney(mediaCliente);
            const elTot = document.getElementById('total-clientes');
            const elAtv = document.getElementById('clientes-ativos');
            if (elTot) elTot.textContent = String(totalClientes);
            if (elAtv) elAtv.textContent = String(clientesAtivos);
            const barA = document.getElementById('stat-clients-bar-active');
            const barR = document.getElementById('stat-clients-bar-rest');
            if (barA && barR) {
                const pct = totalClientes > 0 ? (clientesAtivos / totalClientes) * 100 : 0;
                barA.style.width = pct + '%';
                barR.style.width = (100 - pct) + '%';
            }

            // Gráficos vetoriais (aba Dashboard)
            const dashboardTab = document.getElementById('dashboard-content');
            if (dashboardTab && dashboardTab.classList.contains('active')) {
                setTimeout(() => createCharts(), 100);
            }
        }

        function destroyAllCharts() {
            const dots = document.getElementById('chart-acq-dots');
            if (dots) dots.innerHTML = '';
            const bars = document.getElementById('chart-bars-container');
            if (bars) bars.innerHTML = '';
            const area = document.getElementById('chart-acq-area');
            const line = document.getElementById('chart-acq-line');
            if (area) area.setAttribute('d', '');
            if (line) line.setAttribute('d', '');
        }

        function computeDashboardChartSeries() {
            const mesesNomes = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
            const clientesPorMesMap = {};
            const faturamentoPorMesMap = {};
            mesesNomes.forEach((mes) => {
                clientesPorMesMap[mes] = 0;
                faturamentoPorMesMap[mes] = 0;
            });
            clientes.forEach((cliente) => {
                if (cliente.created_at) {
                    const dataCliente = new Date(cliente.created_at);
                    const nomeMesCliente = mesesNomes[dataCliente.getMonth()];
                    clientesPorMesMap[nomeMesCliente]++;
                }
            });
            const precoMedioPlano =
                clientes.length > 0
                    ? clientes.reduce((t, c) => t + (c.plano_preco || 0), 0) / clientes.length
                    : 0;
            Object.keys(clientesPorMesMap).forEach((mes) => {
                faturamentoPorMesMap[mes] = clientesPorMesMap[mes] * precoMedioPlano;
            });
            const agora = new Date();
            const meses = [];
            const clientesPorMes = [];
            const faturamentoPorMes = [];
            for (let i = 5; i >= 0; i--) {
                const data = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
                const nomeMes = mesesNomes[data.getMonth()];
                meses.push(nomeMes);
                clientesPorMes.push(clientesPorMesMap[nomeMes] || 0);
                faturamentoPorMes.push(faturamentoPorMesMap[nomeMes] || 0);
            }
            const temDadosClientes = clientesPorMes.some((v) => v > 0);
            const temDadosFaturamento = faturamentoPorMes.some((v) => v > 0);
            if (!temDadosClientes && !temDadosFaturamento) {
                for (let i = 0; i < clientesPorMes.length; i++) {
                    clientesPorMes[i] = Math.floor(Math.random() * 5) + 1;
                    faturamentoPorMes[i] = clientesPorMes[i] * 50;
                }
            }
            return { meses, clientesPorMes, faturamentoPorMes };
        }

        function pointsToSmoothPath(points) {
            if (points.length === 0) return '';
            if (points.length === 1) {
                const p = points[0];
                return `M ${p.x},${p.y} L ${p.x},250 L ${p.x},250 Z`;
            }
            let d = `M ${points[0].x},${points[0].y}`;
            for (let i = 0; i < points.length - 1; i++) {
                const p0 = points[i];
                const p1 = points[i + 1];
                const cx = (p0.x + p1.x) / 2;
                d += ` C ${cx},${p0.y} ${cx},${p1.y} ${p1.x},${p1.y}`;
            }
            return d;
        }

        function formatAxisMoney(v) {
            if (v >= 1000) return (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + 'k';
            return Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 0 });
        }

        function createCharts() {
            destroyAllCharts();
            const { meses, clientesPorMes, faturamentoPorMes } = computeDashboardChartSeries();

            const W = 1000;
            const H = 250;
            const padBottom = 24;
            const plotH = H - padBottom;
            const n = clientesPorMes.length;
            const maxC = Math.max(...clientesPorMes, 1);
            const pts = clientesPorMes.map((v, i) => {
                const x = n <= 1 ? W / 2 : (i / (n - 1)) * W;
                const y = plotH - (v / maxC) * (plotH - 20);
                return { x, y, v };
            });
            const lineD = pointsToSmoothPath(pts);
            const areaD =
                pts.length > 0
                    ? lineD + ` L ${pts[pts.length - 1].x},${H} L ${pts[0].x},${H} Z`
                    : '';
            const areaEl = document.getElementById('chart-acq-area');
            const lineEl = document.getElementById('chart-acq-line');
            if (areaEl) areaEl.setAttribute('d', areaD);
            if (lineEl) lineEl.setAttribute('d', lineD);

            const dotsG = document.getElementById('chart-acq-dots');
            if (dotsG) {
                pts.forEach((p) => {
                    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                    c.setAttribute('cx', String(p.x));
                    c.setAttribute('cy', String(p.y));
                    c.setAttribute('r', '5');
                    c.setAttribute('fill', 'white');
                    c.setAttribute('stroke', 'currentColor');
                    c.setAttribute('stroke-width', '3');
                    dotsG.appendChild(c);
                });
            }

            const yTop = document.getElementById('chart-acq-y-top');
            const yMid = document.getElementById('chart-acq-y-mid');
            const yBot = document.getElementById('chart-acq-y-bot');
            if (yTop) yTop.textContent = String(Math.round(maxC));
            if (yMid) yMid.textContent = String(Math.round(maxC / 2));
            if (yBot) yBot.textContent = '0';

            const maxF = Math.max(...faturamentoPorMes, 1e-9);
            const byTop = document.getElementById('chart-bar-y-top');
            const byMid = document.getElementById('chart-bar-y-mid');
            const byBot = document.getElementById('chart-bar-y-bot');
            if (byTop) byTop.textContent = formatAxisMoney(maxF);
            if (byMid) byMid.textContent = formatAxisMoney(maxF / 2);
            if (byBot) byBot.textContent = '0';

            const container = document.getElementById('chart-bars-container');
            if (container) {
                const fmtMoney = (n) =>
                    Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                faturamentoPorMes.forEach((val, idx) => {
                    const ratio = val / maxF;
                    const hPct = Math.max((ratio * 100).toFixed(2), 2);
                    let tier = 'chart-bar--40';
                    if (ratio >= 0.85) tier = 'chart-bar--100';
                    else if (ratio >= 0.55) tier = 'chart-bar--70';
                    else if (ratio >= 0.35) tier = 'chart-bar--50';
                    const bar = document.createElement('div');
                    bar.className = `chart-bar ${tier}`;
                    bar.style.height = hPct + '%';
                    bar.title = meses[idx] + ': R$ ' + fmtMoney(val);
                    const tip = document.createElement('span');
                    tip.className = 'chart-bar-tooltip';
                    tip.textContent = 'R$ ' + fmtMoney(val);
                    bar.appendChild(tip);
                    container.appendChild(bar);
                });
            }
        }

        function clienteEstaExpirado(cliente) {
            const d = extrairDataLocal(cliente.dataValidade || cliente.vencimento);
            if (!d) return false;
            const vd = new Date(d.yyyyMmDd + 'T12:00:00');
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            vd.setHours(0, 0, 0, 0);
            return vd < today;
        }

        function clientesIniciaisAvatar(nome) {
            const s = (nome || '').trim();
            if (!s) return '?';
            const parts = s.split(/\s+/).filter(Boolean);
            if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
            return s.slice(0, 2).toUpperCase();
        }

        function updateClientesPageInfo() {
            const total = clientes.length;
            const el = document.getElementById('clientes-page-info');
            if (!el) return;
            if (total === 0) {
                el.innerHTML = 'A mostrar <span class="clientes-page-info-num">0-0</span> de 0 clientes';
                return;
            }
            const start = (currentClientesPage - 1) * clientesPerPage + 1;
            const end = Math.min(currentClientesPage * clientesPerPage, total);
            el.innerHTML = 'A mostrar <span class="clientes-page-info-num">' + start + '-' + end + '</span> de ' + total + ' clientes';
        }

        function updateClientesBulkBar() {
            const bulk = document.getElementById('clientes-bulk-bar');
            const filters = document.getElementById('clientes-filters-row');
            const badge = document.getElementById('clientes-bulk-count');
            const selAll = document.getElementById('clientes-select-all');
            if (!bulk || !filters) return;
            const n = document.querySelectorAll('#clientes-table-body .clientes-row-cb:checked').length;
            if (n > 0) {
                bulk.hidden = false;
                filters.style.display = 'none';
                if (badge) badge.textContent = n + ' selecionados';
                const bp = document.getElementById('clientes-bulk-plano');
                const bb = document.getElementById('clientes-bulk-block');
                if (bp) bp.disabled = n !== 1;
                if (bb) bb.disabled = true;
            } else {
                bulk.hidden = true;
                filters.style.display = '';
                if (selAll) selAll.checked = false;
            }
        }

        function exportClientesCSV() {
            const rows = [['Nome', 'Email', 'Plano', 'Status', 'Criado', 'Vencimento']];
            clientes.forEach((c) => {
                const em = c.Email || c.email || '';
                const st = c.status === true || c.status === 'true' ? 'Ativo' : 'Bloqueado';
                let cri = '';
                if (c.created_at) {
                    const d = new Date(c.created_at);
                    if (!isNaN(d.getTime())) cri = d.toLocaleDateString('pt-BR');
                }
                let ven = 'Nunca';
                const dataVal = extrairDataLocal(c.dataValidade || c.vencimento);
                if (dataVal) ven = dataVal.ptBr;
                rows.push([c.nome || '', em, c.plano_nome || '', st, cri, ven]);
            });
            const csv = rows.map((r) => r.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n');
            const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'clientes-' + new Date().toISOString().slice(0, 10) + '.csv';
            a.click();
            URL.revokeObjectURL(a.href);
        }

        // Função para carregar dados dos clientes
        function loadClientesData() {
            const elTot = document.getElementById('total-clientes-tab');
            if (elTot && Array.isArray(clientesOriginais)) {
                const totalClientes = clientesOriginais.length;
                const clientesAtivos = clientesOriginais.filter((c) => c.status === true || c.status === 'true').length;
                const clientesBloqueados = totalClientes - clientesAtivos;
                elTot.textContent = totalClientes;
                const elAtv = document.getElementById('clientes-ativos-tab');
                if (elAtv) elAtv.textContent = clientesAtivos;
                const elBlq = document.getElementById('clientes-bloqueados');
                if (elBlq) elBlq.textContent = clientesBloqueados;
            }

            if (document.getElementById('clientes-tab') && document.getElementById('clientes-tab').classList.contains('active')) {
                renderClientesTable();
            }
            loadPlanosFilter();
        }

        // Função para renderizar tabela de clientes (layout gemini.html)
        function renderClientesTable() {
            const tbody = document.getElementById('clientes-table-body');
            if (!tbody) return;
            tbody.innerHTML = '';

            const startIdx = (currentClientesPage - 1) * clientesPerPage;
            const endIdx = startIdx + clientesPerPage;
            const clientesPage = clientes.slice(startIdx, endIdx);

            const selAll = document.getElementById('clientes-select-all');
            if (selAll) selAll.checked = false;
            updateClientesBulkBar();

            clientesPage.forEach((cliente, index) => {
                const isBlocked = cliente.status === false || cliente.status === 'false' || cliente.status === 'bloqueado';
                const row = document.createElement('tr');

                const cbTd = document.createElement('td');
                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.className = 'clientes-checkbox clientes-row-cb';
                cb.value = String(cliente.id);
                cb.addEventListener('change', updateClientesBulkBar);
                cbTd.appendChild(cb);
                row.appendChild(cbTd);

                const email = cliente.Email || cliente.email || '';
                const nome = cliente.nome || '';
                const userTd = document.createElement('td');
                const userWrap = document.createElement('div');
                userWrap.className = 'clientes-cell-user' + (isBlocked ? ' clientes-cell-user--muted' : '');
                const av = document.createElement('div');
                av.className = 'clientes-avatar ' + (isBlocked ? 'clientes-avatar--slate' : 'clientes-avatar--blue');
                av.textContent = clientesIniciaisAvatar(nome);
                const textCol = document.createElement('div');
                const nameP = document.createElement('p');
                nameP.className = 'clientes-user-name';
                nameP.textContent = nome || '—';
                const emailP = document.createElement('p');
                emailP.className = 'clientes-user-email' + (isBlocked ? ' clientes-user-email--strike' : '');
                emailP.textContent = email;
                textCol.appendChild(nameP);
                textCol.appendChild(emailP);
                userWrap.appendChild(av);
                userWrap.appendChild(textCol);
                userTd.appendChild(userWrap);
                row.appendChild(userTd);

                const planTd = document.createElement('td');
                if (cliente.plano_id && cliente.plano_nome) {
                    const nomePlano = (cliente.plano_nome || '').toLowerCase();
                    const isGold = nomePlano.includes('gold');
                    const span = document.createElement('span');
                    span.className = isGold ? 'clientes-plan-badge clientes-plan-badge--gold' : 'clientes-plan-badge clientes-plan-badge--free';
                    if (isGold) {
                        span.innerHTML = '<i class="fa-solid fa-crown" aria-hidden="true"></i> ' + escapeHtml(cliente.plano_nome);
                    } else {
                        span.textContent = cliente.plano_nome;
                    }
                    if (isBlocked) planTd.style.opacity = '0.6';
                    planTd.appendChild(span);
                } else {
                    const addPlanBtn = document.createElement('button');
                    addPlanBtn.type = 'button';
                    addPlanBtn.className = 'clientes-add-plan';
                    addPlanBtn.setAttribute('data-add-plan', String(cliente.id));
                    addPlanBtn.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i> Adicionar Plano';
                    planTd.appendChild(addPlanBtn);
                }
                row.appendChild(planTd);

                const statusTd = document.createElement('td');
                if (isBlocked) {
                    const pill = document.createElement('div');
                    pill.className = 'clientes-status-pill';
                    pill.innerHTML = '<span class="clientes-status-pill-dot" aria-hidden="true"></span><span>Bloqueado</span>';
                    statusTd.appendChild(pill);
                } else {
                    const live = document.createElement('div');
                    live.className = 'clientes-status-live';
                    live.innerHTML = '<div class="clientes-status-dot" aria-hidden="true"></div><span class="clientes-status-label">Ativo</span>';
                    statusTd.appendChild(live);
                }
                row.appendChild(statusTd);

                let dataCriacaoText = '—';
                if (cliente.created_at) {
                    const data = new Date(cliente.created_at);
                    if (!isNaN(data.getTime())) dataCriacaoText = data.toLocaleDateString('pt-BR');
                }
                let vencimentoText = 'Nunca';
                const dataVal = extrairDataLocal(cliente.dataValidade || cliente.vencimento);
                if (dataVal) vencimentoText = dataVal.ptBr;
                const periodTd = document.createElement('td');
                const periodDiv = document.createElement('div');
                periodDiv.className = 'clientes-period';
                if (isBlocked) periodDiv.style.opacity = '0.6';
                periodDiv.innerHTML =
                    '<span class="clientes-period-line clientes-period-line--muted"><i class="fa-regular fa-calendar-plus" aria-hidden="true"></i> ' +
                    escapeHtml(dataCriacaoText) +
                    '</span>' +
                    '<span class="clientes-period-line clientes-period-line--strong"><i class="fa-regular fa-clock" aria-hidden="true"></i> ' +
                    escapeHtml(vencimentoText) +
                    '</span>';
                periodTd.appendChild(periodDiv);
                row.appendChild(periodTd);

                const actionsCell = document.createElement('td');
                const actionsMenu = document.createElement('div');
                actionsMenu.className = 'actions-menu clientes-actions-menu';

                const actionBtn = document.createElement('button');
                actionBtn.type = 'button';
                actionBtn.className = 'actions-trigger';
                actionBtn.innerHTML = '<i class="fa-solid fa-ellipsis" aria-hidden="true"></i>';
                actionBtn.setAttribute('aria-label', 'Ações');
                actionBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleActionsMenu(e.currentTarget);
                });

                const actionsDropdown = document.createElement('div');
                actionsDropdown.className = 'actions-dropdown';

                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.className = 'actions-item';
                editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square w-4 text-center" style="width:1rem;display:inline-block"></i> Editar Cliente';
                editBtn.addEventListener('click', () => editCliente(cliente.id));

                const mudarPlanoBtn = document.createElement('button');
                mudarPlanoBtn.type = 'button';
                mudarPlanoBtn.className = 'actions-item';
                mudarPlanoBtn.innerHTML = '<i class="fa-solid fa-layer-group w-4 text-center" style="width:1rem;display:inline-block"></i> Mudar Plano';
                mudarPlanoBtn.addEventListener('click', () => mudarPlanoCliente(cliente.id));

                const resetarCreditosBtn = document.createElement('button');
                resetarCreditosBtn.type = 'button';
                resetarCreditosBtn.className = 'actions-item';
                resetarCreditosBtn.innerHTML = '<i class="fa-solid fa-arrows-rotate w-4 text-center" style="width:1rem;display:inline-block"></i> Resetar Créditos';
                resetarCreditosBtn.addEventListener('click', () => confirmarResetarCreditos(cliente.id));

                const resetarDisparosBtn = document.createElement('button');
                resetarDisparosBtn.type = 'button';
                resetarDisparosBtn.className = 'actions-item';
                resetarDisparosBtn.innerHTML = '<i class="fa-solid fa-paper-plane w-4 text-center" style="width:1rem;display:inline-block"></i> Resetar Disparos';
                resetarDisparosBtn.addEventListener('click', () => confirmarResetarDisparos(cliente.id));

                const redefinirSenhaBtn = document.createElement('button');
                redefinirSenhaBtn.type = 'button';
                redefinirSenhaBtn.className = 'actions-item';
                redefinirSenhaBtn.innerHTML = '<i class="fa-solid fa-key w-4 text-center" style="width:1rem;display:inline-block"></i> Redefinir Senha';
                redefinirSenhaBtn.addEventListener('click', () => redefinirSenhaCliente(cliente.Email || cliente.email));

                const verUsuariosBtn = document.createElement('button');
                verUsuariosBtn.type = 'button';
                verUsuariosBtn.className = 'actions-item';
                verUsuariosBtn.innerHTML = '<i class="fa-solid fa-users w-4 text-center" style="width:1rem;display:inline-block"></i> Ver usuários';
                verUsuariosBtn.addEventListener('click', () => abrirModalVerUsuarios(cliente.id));

                const blockUnblockBtn = document.createElement('button');
                blockUnblockBtn.type = 'button';
                blockUnblockBtn.className = 'actions-item ' + (isBlocked ? 'actions-item--success' : 'actions-item--danger');
                if (isBlocked) {
                    blockUnblockBtn.innerHTML = '<i class="fa-solid fa-unlock w-4 text-center" style="width:1rem;display:inline-block"></i> Desbloquear';
                    blockUnblockBtn.addEventListener('click', () => confirmarDesbloquearUsuario(cliente.id));
                } else {
                    blockUnblockBtn.innerHTML = '<i class="fa-solid fa-ban w-4 text-center" style="width:1rem;display:inline-block"></i> Bloquear conta';
                    blockUnblockBtn.addEventListener('click', () => confirmarBloquearUsuario(cliente.id));
                }

                if (isBlocked) {
                    actionsDropdown.appendChild(blockUnblockBtn);
                    const sep0 = document.createElement('div');
                    sep0.className = 'clientes-dropdown-sep';
                    actionsDropdown.appendChild(sep0);
                }

                actionsDropdown.appendChild(editBtn);
                actionsDropdown.appendChild(mudarPlanoBtn);
                actionsDropdown.appendChild(resetarCreditosBtn);
                actionsDropdown.appendChild(resetarDisparosBtn);
                actionsDropdown.appendChild(redefinirSenhaBtn);
                actionsDropdown.appendChild(verUsuariosBtn);

                const excluirClienteBtn = document.createElement('button');
                excluirClienteBtn.type = 'button';
                excluirClienteBtn.className = 'actions-item actions-item--danger';
                excluirClienteBtn.innerHTML = '<i class="fa-solid fa-trash w-4 text-center" style="width:1rem;display:inline-block"></i> Excluir';
                excluirClienteBtn.addEventListener('click', () => confirmarExcluirCliente(cliente.id));

                if (!isBlocked) {
                    const sep = document.createElement('div');
                    sep.className = 'clientes-dropdown-sep';
                    actionsDropdown.appendChild(sep);
                    actionsDropdown.appendChild(blockUnblockBtn);
                }

                const sepExcluir = document.createElement('div');
                sepExcluir.className = 'clientes-dropdown-sep';
                actionsDropdown.appendChild(sepExcluir);
                actionsDropdown.appendChild(excluirClienteBtn);

                actionsMenu.appendChild(actionBtn);
                actionsMenu.appendChild(actionsDropdown);
                actionsCell.appendChild(actionsMenu);
                row.appendChild(actionsCell);

                tbody.appendChild(row);
            });

            updateClientesPageInfo();
            renderClientesPagination();
        }
        
        function renderClientesPagination() {
            const paginationContainer = document.getElementById('clientesPagination');
            if (!paginationContainer) return;

            const totalPages = Math.max(1, Math.ceil(clientes.length / clientesPerPage));
            paginationContainer.innerHTML = '';

            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'clientes-page-btn';
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left" style="font-size:10px"></i>';
            prevBtn.disabled = currentClientesPage <= 1;
            prevBtn.addEventListener('click', () => {
                if (currentClientesPage > 1) {
                    currentClientesPage--;
                    renderClientesTable();
                }
            });
            paginationContainer.appendChild(prevBtn);

            const maxBtns = 5;
            let startPage = Math.max(1, currentClientesPage - Math.floor(maxBtns / 2));
            let endPage = Math.min(totalPages, startPage + maxBtns - 1);
            if (endPage - startPage + 1 < maxBtns) startPage = Math.max(1, endPage - maxBtns + 1);

            for (let i = startPage; i <= endPage; i++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'clientes-page-btn' + (i === currentClientesPage ? ' clientes-page-btn--active' : '');
                btn.textContent = String(i);
                btn.disabled = i === currentClientesPage;
                const p = i;
                btn.addEventListener('click', () => {
                    currentClientesPage = p;
                    renderClientesTable();
                });
                paginationContainer.appendChild(btn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'clientes-page-btn';
            nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right" style="font-size:10px"></i>';
            nextBtn.disabled = currentClientesPage >= totalPages;
            nextBtn.addEventListener('click', () => {
                if (currentClientesPage < totalPages) {
                    currentClientesPage++;
                    renderClientesTable();
                }
            });
            paginationContainer.appendChild(nextBtn);
        }

        // Função para carregar dados dos planos
        function loadPlanosData() {
            // Só renderizar se estivermos na aba planos
            if (document.getElementById('planos-tab').classList.contains('active')) {
                renderPlanosTable();
            }
        }

        function updatePlanosPageInfo() {
            const total = planos.length;
            const el = document.getElementById('planos-page-info');
            if (!el) return;
            if (total === 0) {
                el.innerHTML = 'A mostrar <span class="planos-page-info-num">0-0</span> de 0 planos';
                return;
            }
            const start = (currentPlanosPage - 1) * planosPerPage + 1;
            const end = Math.min(currentPlanosPage * planosPerPage, total);
            el.innerHTML =
                'A mostrar <span class="planos-page-info-num">' +
                start +
                '-' +
                end +
                '</span> de ' +
                total +
                ' planos';
        }

        // Função para renderizar tabela de planos
        function renderPlanosTable() {
            const tbody = document.getElementById('planos-table-body');
            tbody.innerHTML = '';

            if (!Array.isArray(planos)) {
                return;
            }

            // Calcular paginação (padrao lista-contatos.html)
            const startIdx = (currentPlanosPage - 1) * planosPerPage;
            const endIdx = startIdx + planosPerPage;
            const planosPage = planos.slice(startIdx, endIdx);
            

            planosPage.forEach((plano) => {
                const row = document.createElement('tr');

                const isUnlimited = (value) => value === 999999999999 || value === '999999999999';
                const formatValue = (value) => (isUnlimited(value) ? 'Livres' : String(value ?? 0));
                const formatPrice = (value) => Number(value || 0).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                    minimumFractionDigits: 2
                });

                const nomePlano = String(plano.nome || '').toLowerCase();
                let planTier = 'default';
                let planIcon = 'fa-rocket';
                if (nomePlano.includes('free')) {
                    planTier = 'free';
                    planIcon = 'fa-seedling';
                } else if (nomePlano.includes('basic')) {
                    planTier = 'basic';
                    planIcon = 'fa-plane-up';
                } else if (nomePlano.includes('gold')) {
                    planTier = 'gold';
                    planIcon = 'fa-crown';
                }

                const nomeCell = document.createElement('td');
                nomeCell.innerHTML = `
                    <div class="plan-name">
                        <span class="plan-icon ${planTier}">
                            <i class="fa-solid ${planIcon}"></i>
                        </span>
                        <div>
                            <div class="plan-title">${escapeHtml(plano.nome || '')}</div>
                            <div class="plan-price">${formatPrice(plano.preco || 0)}${plano.preco > 0 ? ' <span class="plan-price-suffix">/mês</span>' : ''}</div>
                        </div>
                    </div>
                `;

                const limitesCell = document.createElement('td');
                limitesCell.innerHTML = `
                    <div class="plan-meta-col">
                        <span class="plan-meta-item ${isUnlimited(plano.qntConexoes) ? 'unlimited' : ''}">
                            <i class="fa-solid ${isUnlimited(plano.qntConexoes) ? 'fa-infinity' : 'fa-mobile-screen'} meta-icon"></i>
                            ${formatValue(plano.qntConexoes)} Conex${isUnlimited(plano.qntConexoes) ? 'ões' : (Number(plano.qntConexoes) === 1 ? 'ão' : 'ões')}
                        </span>
                        <span class="plan-meta-item ${isUnlimited(plano.qntContatos) ? 'unlimited' : ''}">
                            <i class="fa-solid ${isUnlimited(plano.qntContatos) ? 'fa-infinity' : 'fa-address-book'} meta-icon"></i>
                            ${formatValue(plano.qntContatos)} Contatos
                        </span>
                        <span class="plan-meta-item ${isUnlimited(plano.qntDisparos) ? 'unlimited' : ''}">
                            <i class="fa-solid ${isUnlimited(plano.qntDisparos) ? 'fa-infinity' : 'fa-paper-plane'} meta-icon"></i>
                            ${formatValue(plano.qntDisparos)} Disparos
                        </span>
                        <span class="plan-meta-item ${isUnlimited(plano.qntUsuarios) ? 'unlimited' : ''}">
                            <i class="fa-solid ${isUnlimited(plano.qntUsuarios) ? 'fa-infinity' : 'fa-users'} meta-icon"></i>
                            ${formatValue(plano.qntUsuarios)} Usuár${isUnlimited(plano.qntUsuarios) ? 'ios' : (Number(plano.qntUsuarios) === 1 ? 'io' : 'ios')}
                        </span>
                    </div>
                `;

                const recursosCell = document.createElement('td');
                recursosCell.innerHTML = `
                    <div class="plan-meta-col">
                        <span class="plan-meta-item">
                            <i class="fa-solid fa-table-columns meta-icon"></i>
                            ${formatValue(plano.qntQuadrosCrm || 0)} Quadros CRM
                        </span>
                        <span class="plan-meta-item">
                            <i class="fa-solid fa-robot meta-icon"></i>
                            ${formatValue(plano.qntAgentes || 0)} Agentes IA
                        </span>
                        <span class="plan-meta-item">
                            <i class="fa-solid fa-bolt meta-icon" style="color:#f59e0b;"></i>
                            ${plano.iaChaveCliente === true ? 'IA com a chave do cliente' : `${formatValue(plano.qntCreditos || 0)} Créditos`}
                        </span>
                    </div>
                `;

                const actionsCell = document.createElement('td');
                actionsCell.innerHTML = `
                    <button class="plan-action-btn" title="Editar plano">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                `;
                const editBtn = actionsCell.querySelector('button');
                editBtn.addEventListener('click', () => editPlano(plano.id));

                row.appendChild(nomeCell);
                row.appendChild(limitesCell);
                row.appendChild(recursosCell);
                row.appendChild(actionsCell);
                tbody.appendChild(row);
            });

            updatePlanosPageInfo();
            renderPlanosPagination();
        }

        function renderPlanosPagination() {
            const paginationContainer = document.getElementById('planosPagination');
            if (!paginationContainer) return;

            const totalPages = Math.max(1, Math.ceil(planos.length / planosPerPage));
            paginationContainer.innerHTML = '';

            const prevBtn = document.createElement('button');
            prevBtn.type = 'button';
            prevBtn.className = 'planos-page-btn';
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left" style="font-size:10px" aria-hidden="true"></i>';
            prevBtn.disabled = currentPlanosPage <= 1;
            prevBtn.addEventListener('click', () => {
                if (currentPlanosPage > 1) {
                    currentPlanosPage--;
                    renderPlanosTable();
                }
            });
            paginationContainer.appendChild(prevBtn);

            const maxBtns = 5;
            let startPage = Math.max(1, currentPlanosPage - Math.floor(maxBtns / 2));
            let endPage = Math.min(totalPages, startPage + maxBtns - 1);
            if (endPage - startPage + 1 < maxBtns) startPage = Math.max(1, endPage - maxBtns + 1);

            for (let i = startPage; i <= endPage; i++) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'planos-page-btn' + (i === currentPlanosPage ? ' planos-page-btn--active' : '');
                btn.textContent = String(i);
                btn.disabled = i === currentPlanosPage;
                const p = i;
                btn.addEventListener('click', () => {
                    currentPlanosPage = p;
                    renderPlanosTable();
                });
                paginationContainer.appendChild(btn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'planos-page-btn';
            nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right" style="font-size:10px" aria-hidden="true"></i>';
            nextBtn.disabled = currentPlanosPage >= totalPages;
            nextBtn.addEventListener('click', () => {
                if (currentPlanosPage < totalPages) {
                    currentPlanosPage++;
                    renderPlanosTable();
                }
            });
            paginationContainer.appendChild(nextBtn);
        }
        
        // Funções de reset de paginação (padrao lista-contatos.html)
        function resetClientesPagination() {
            currentClientesPage = 1;
        }
        
        function resetPlanosPagination() {
            currentPlanosPage = 1;
        }

        function filtrarPlanos() {
            if (!Array.isArray(planosOriginais)) return;
            let list = [...planosOriginais];
            const termo = (document.getElementById('search-planos')?.value || '').toLowerCase().trim();
            if (termo) {
                list = list.filter((p) => String(p.nome || '').toLowerCase().includes(termo));
            }
            const precoF = document.getElementById('filter-planos-preco')?.value || '';
            if (precoF === 'gratis') {
                list = list.filter((p) => Number(p.preco || 0) <= 0);
            } else if (precoF === 'pago') {
                list = list.filter((p) => Number(p.preco || 0) > 0);
            }
            const contasF = document.getElementById('filter-planos-contas')?.value || '';
            if (contasF === 'com') {
                list = list.filter((p) => Number(p.total_usuarios || 0) > 0);
            } else if (contasF === 'sem') {
                list = list.filter((p) => Number(p.total_usuarios || 0) <= 0);
            }
            planos = list;
            resetPlanosPagination();
            renderPlanosTable();
        }

        function filtrarIntegracoesPagamento() {
            const termo = (document.getElementById('search-integ-pag')?.value || '').toLowerCase().trim();
            const listEl = document.getElementById('integ-pag-list');
            const emptyEl = document.getElementById('integ-pag-list-empty');
            if (!listEl) return;
            const rows = listEl.querySelectorAll('tr[data-integ-pag-idx]');

            // Reverter para o estado padrao quando a busca estiver vazia
            if (!termo) {
                let total = 0;
                rows.forEach(rowEl => { rowEl.hidden = false; total++; });
                if (emptyEl) emptyEl.hidden = total > 0;
                listEl.hidden = total === 0;
                return;
            }

            let visibleCount = 0;
            rows.forEach(rowEl => {
                const nameCell = rowEl.querySelector('.integ-pag-name-cell');
                const linkCell = rowEl.querySelector('.integ-pag-link-text');
                const planoCell = rowEl.children[2];

                // Usar `title` evita pegar o texto do badge dentro do `td`
                const nameText = (nameCell?.title || '').toLowerCase();
                const linkText = (linkCell?.title || '').toLowerCase();
                const planoText = (planoCell?.textContent || '').toLowerCase();

                const ok = nameText.includes(termo) || linkText.includes(termo) || planoText.includes(termo);
                rowEl.hidden = !ok;
                if (ok) visibleCount++;
            });

            if (emptyEl) emptyEl.hidden = visibleCount > 0;
            listEl.hidden = visibleCount === 0;
        }
        
        // Função de filtro de busca (nome e email)
        function filtrarClientes() {
            const termoBusca = document.getElementById('search-clientes').value.toLowerCase().trim();
            const filtroStatus = document.getElementById('filter-status').value;
            const filtroPlano = document.getElementById('filter-plano').value;
            
            // Filtrar clientes
            let clientesFiltrados = [...clientesOriginais];
            
            // Filtro por busca (nome e email)
            if (termoBusca) {
                clientesFiltrados = clientesFiltrados.filter(cliente => {
                    const nome = (cliente.nome || '').toLowerCase();
                    const email = (cliente.Email || cliente.email || '').toLowerCase();
                    return nome.includes(termoBusca) || email.includes(termoBusca);
                });
            }
            
            if (filtroStatus === 'expirado') {
                clientesFiltrados = clientesFiltrados.filter((cliente) => clienteEstaExpirado(cliente));
            } else if (filtroStatus) {
                const querAtivos = filtroStatus === 'true';
                clientesFiltrados = clientesFiltrados.filter((cliente) => {
                    if (querAtivos) return cliente.status === true || cliente.status === 'true';
                    return cliente.status === false || cliente.status === 'false' || cliente.status === 'bloqueado';
                });
            }
            
            // Filtro por plano
            if (filtroPlano) {
                clientesFiltrados = clientesFiltrados.filter(cliente => {
                    return cliente.plano_id && cliente.plano_id.toString() === filtroPlano;
                });
            }
            
            // Atualizar array de clientes com os filtrados
            clientes = clientesFiltrados;
            
            resetClientesPagination();
            renderClientesTable();
        }

        // Funções para manipulação de clientes
        function editCliente(id) {
            const idStr = String(id);
            const cliente = clientes.find(c => String(c.id) === idStr);
            if (cliente) {
                // Preencher todos os campos com as informacoes do cliente
                document.getElementById('editar-cliente-id').value = cliente.id;
                document.getElementById('editar-nome').value = cliente.nome || '';
                document.getElementById('editar-email').value = cliente.Email || cliente.email || '';
                document.getElementById('editar-telefone').value = cliente.telefone || '';
                
                // Converter status para string se necessário
                const statusValue = cliente.status === true || cliente.status === 'true' ? 'true' : 'false';
                document.getElementById('editar-status').value = statusValue;
                const dotEd = document.getElementById('editar-status-dot');
                const stEd = document.getElementById('editar-status');
                if (dotEd && stEd) dotEd.style.background = stEd.value === 'true' ? '#__HUB_COR__' : '#94a3b8';
                
                // Formatar data de vencimento (extrair YYYY-MM-DD sem timezone para nao diminuir 1 dia)
                const dataVal = extrairDataLocal(cliente.dataValidade || cliente.vencimento);
                document.getElementById('editar-vencimento').value = dataVal ? dataVal.yyyyMmDd : '';
                
                document.getElementById('editar-cliente-modal').style.display = 'flex';
            } else {
                showError('Cliente nao encontrado');
            }
        }

        function mudarPlanoCliente(id) {
            document.getElementById('mudar-plano-cliente-id').value = id;
            loadPlanosSelect('novo-plano');
            document.getElementById('mudar-plano-modal').style.display = 'flex';
        }

        function toggleStatusCliente(id) {
            const cliente = clientes.find(c => c.id === id);
            if (cliente) {
                cliente.status = !cliente.status;
                renderClientesTable();
                loadClientesData();
            }
        }

        // Funções para manipulação de planos
        function isPlanoFree(plano) {
            const nomePlano = String(plano?.nome || '').trim().toLowerCase();
            return nomePlano === 'free';
        }

        function abrirModalTransferenciaPlano(plano) {
            const origemInput = document.getElementById('transferir-plano-origem-id');
            const mensagem = document.getElementById('transferir-plano-mensagem');
            const destinoSelect = document.getElementById('transferir-plano-destino');
            if (!origemInput || !mensagem || !destinoSelect) return;

            origemInput.value = String(plano.id);
            mensagem.textContent = `O plano "${plano.nome}" possui usuários. Escolha um plano para transferir todos os usuários e excluir "${plano.nome}".`;
            destinoSelect.innerHTML = '<option value="">Selecione um plano</option>';

            planosOriginais
                .filter((p) => String(p.id) !== String(plano.id))
                .forEach((p) => {
                    const option = document.createElement('option');
                    option.value = String(p.id);
                    option.textContent = p.nome || `Plano #${p.id}`;
                    destinoSelect.appendChild(option);
                });

            document.getElementById('transferir-plano-modal').style.display = 'flex';
        }

        function editPlano(id) {
            const plano = planosOriginais.find(p => p.id === id);
            if (plano) {
                document.getElementById('editar-plano-id').value = plano.id;
                document.getElementById('editar-plano-nome').value = plano.nome;
                document.getElementById('editar-plano-preco').value = plano.preco;
                document.getElementById('editar-plano-dias-validade').value = plano.diasValidade ?? 30;
                const apiNaoOficialEl = document.getElementById('editar-plano-api-nao-oficial');
                if (apiNaoOficialEl) apiNaoOficialEl.value = (plano.apiNaoOficial === 'uazapi') ? 'uazapi' : 'evolution';
                const liberarApiOficialEl = document.getElementById('editar-plano-liberar-api-oficial');
                if (liberarApiOficialEl) liberarApiOficialEl.checked = plano.liberarApiOficial === true;
                const liberarEmailEl = document.getElementById('editar-plano-liberar-email');
                if (liberarEmailEl) liberarEmailEl.checked = plano.liberarEmail === true;
                const iaChaveClienteEl = document.getElementById('editar-plano-ia-chave-cliente');
                if (iaChaveClienteEl) iaChaveClienteEl.checked = plano.iaChaveCliente === true;
                
                // Configurar conexoes
                const conexoesIlimitado = plano.qntConexoes === 999999999999;
                document.getElementById('editar-plano-conexoes-ilimitado').checked = conexoesIlimitado;
                const conexoesEl = document.getElementById('editar-plano-conexoes');
                conexoesEl.disabled = conexoesIlimitado;
                conexoesEl.value = conexoesIlimitado ? '9999999' : plano.qntConexoes;
                
                
                // Configurar contatos
                const contatosIlimitado = plano.qntContatos === 999999999999;
                document.getElementById('editar-plano-contatos-ilimitado').checked = contatosIlimitado;
                const contatosEl = document.getElementById('editar-plano-contatos');
                contatosEl.disabled = contatosIlimitado;
                contatosEl.value = contatosIlimitado ? '9999999' : plano.qntContatos;
                
                // Configurar disparos
                const disparosIlimitado = plano.qntDisparos === 999999999999;
                document.getElementById('editar-plano-disparos-ilimitado').checked = disparosIlimitado;
                const disparosEl = document.getElementById('editar-plano-disparos');
                disparosEl.disabled = disparosIlimitado;
                disparosEl.value = disparosIlimitado ? '9999999' : plano.qntDisparos;

                // Configurar usuários
                const usuarios = plano.qntUsuarios ?? 1;
                const usuariosIlimitado = usuarios === 999999999999;
                document.getElementById('editar-plano-usuarios-ilimitado').checked = usuariosIlimitado;
                const usuariosEl = document.getElementById('editar-plano-usuarios');
                usuariosEl.disabled = usuariosIlimitado;
                usuariosEl.value = usuariosIlimitado ? '9999999' : usuarios;
                
                // Configurar quadros CRM
                const quadrosCrm = plano.qntQuadrosCrm || 1;
                const quadrosCrmIlimitado = quadrosCrm === 999999999999;
                document.getElementById('editar-plano-quadros-crm-ilimitado').checked = quadrosCrmIlimitado;
                const quadrosCrmEl = document.getElementById('editar-plano-quadros-crm');
                quadrosCrmEl.disabled = quadrosCrmIlimitado;
                quadrosCrmEl.value = quadrosCrmIlimitado ? '9999999' : quadrosCrm;
                
                // Configurar agentes
                const agentes = plano.qntAgentes || 1;
                const agentesIlimitado = agentes === 999999999999;
                document.getElementById('editar-plano-agentes-ilimitado').checked = agentesIlimitado;
                const agentesEl = document.getElementById('editar-plano-agentes');
                agentesEl.disabled = agentesIlimitado;
                agentesEl.value = agentesIlimitado ? '9999999' : agentes;
                
                // Configurar créditos
                const creditos = plano.qntCreditos || 1000;
                const creditosIlimitado = creditos === 999999999999;
                document.getElementById('editar-plano-creditos-ilimitado').checked = creditosIlimitado;
                const creditosEl = document.getElementById('editar-plano-creditos');
                creditosEl.disabled = creditosIlimitado;
                creditosEl.value = creditosIlimitado ? '9999999' : creditos;
                if (!creditosIlimitado) {
                    calcularCustoCreditos('editar-plano-creditos');
                } else {
                    document.getElementById('custo-creditos-editar').textContent = '';
                }
                aplicarChaveIaClientePlano('editar', plano.iaChaveCliente === true);

                // Configurar menu_ocultar
                const menuOcultar = Array.isArray(plano.menu_ocultar) ? plano.menu_ocultar : [];
                document.getElementById('editar-plano-oculta-conexoes').checked = menuOcultar.includes('conexoes');
                document.getElementById('editar-plano-oculta-contatos').checked = menuOcultar.includes('contatos');
                document.getElementById('editar-plano-oculta-disparos').checked = menuOcultar.includes('disparos');
                document.getElementById('editar-plano-oculta-crm').checked = menuOcultar.includes('crm');
                document.getElementById('editar-plano-oculta-agentes-ia').checked = menuOcultar.includes('agentes-ia');
                document.getElementById('editar-plano-oculta-ajuda').checked = menuOcultar.includes('ajuda');

                const excluirBtn = document.getElementById('excluir-editar-plano');
                if (excluirBtn) {
                    const planoBloqueado = isPlanoFree(plano);
                    excluirBtn.dataset.planoId = String(plano.id);
                    excluirBtn.disabled = planoBloqueado;
                    excluirBtn.title = planoBloqueado ? 'O plano Free nao pode ser excluído.' : 'Excluir este plano';
                }
                
                document.getElementById('editar-plano-modal').style.display = 'flex';
                setTimeout(() => {
                    calcularCustoCreditos('editar-plano-creditos');
                    atualizarResultadoMensagensEditar();
                }, 100);
            }
        }

        function deletePlano(id) {
            const plano = planosOriginais.find(p => p.id === id);
            if (plano) {
                document.getElementById('confirmar-exclusao-titulo').textContent = 'Excluir Plano';
                document.getElementById('confirmar-exclusao-mensagem').textContent = `Tem certeza que deseja excluir o plano "${plano.nome}"? Esta ação nao pode ser desfeita.`;
                document.getElementById('confirmar-exclusao').onclick = () => {
                    planosOriginais = planosOriginais.filter(p => p.id !== id);
                    filtrarPlanos();
                    document.getElementById('confirmar-exclusao-modal').style.display = 'none';
                };
                document.getElementById('confirmar-exclusao-modal').style.display = 'flex';
            }
        }

        // Função para abrir modal de adicionar plano
        function adicionarPlanoCliente(contaId) {
            if (!contaId) {
                showError('Ocorreu um erro');
                return;
            }
            
            document.getElementById('adicionar-plano-user-id').value = contaId;
            loadPlanosSelect('adicionar-plano-select');
            document.getElementById('adicionar-plano-modal').style.display = 'flex';
        }

        // Função para abrir modal de confirmação de exclusão de plano
        async function confirmarExcluirPlano(planoId) {
            const plano = planosOriginais.find(p => p.id === planoId);
            if (plano) {
                if (isPlanoFree(plano)) {
                    showError('O plano Free nao pode ser excluído.');
                    return;
                }

                const totalUsuariosNoPlano = await contarUsuariosNoPlano(planoId);
                if (totalUsuariosNoPlano > 0) {
                    abrirModalTransferenciaPlano(plano);
                    return;
                }
                
                // Limpar campo de nome
                document.getElementById('confirmar-nome-exclusao-plano').value = '';
                document.getElementById('confirmar-exclusao-plano').disabled = true;
                
                // Mostrar nome do plano
                document.getElementById('nome-plano-exclusao').textContent = plano.nome;
                
                // Configurar validação do nome
                const nomeInput = document.getElementById('confirmar-nome-exclusao-plano');
                const confirmButton = document.getElementById('confirmar-exclusao-plano');
                
                nomeInput.addEventListener('input', function() {
                    if (this.value.toLowerCase() === plano.nome.toLowerCase()) {
                        confirmButton.disabled = false;
                        this.style.borderColor = '#__HUB_COR__';
                    } else {
                        confirmButton.disabled = true;
                        this.style.borderColor = '#dc2626';
                    }
                });
                
                // Configurar o botao de confirmação
                confirmButton.onclick = async () => {
                    if (nomeInput.value.toLowerCase() !== plano.nome.toLowerCase()) {
                        showError('Ocorreu um erro');
                        return;
                    }
                    
                    const botao = confirmButton;
                    const textoOriginal = botao.textContent;
                    botao.disabled = true;
                    botao.textContent = 'Excluindo...';

                    try {
                        const sucesso = await excluirPlanoAPI(planoId);
                        
                        if (sucesso) {
                            document.getElementById('confirmar-exclusao-plano-modal').style.display = 'none';
                            showSuccess('Plano excluído com sucesso!');
                        } else {
                            showError('Ocorreu um erro');
                        }
                    } catch (error) {
                        console.error('Erro ao excluir plano:', error);
                        showError('Ocorreu um erro');
                    } finally {
                        // Restaurar botao
                        botao.disabled = false;
                        botao.textContent = textoOriginal;
                    }
                };
                
                document.getElementById('confirmar-exclusao-plano-modal').style.display = 'flex';
                nomeInput.focus();
            }
        }

        // Função para abrir modal de confirmação de bloqueio
        function confirmarBloquearUsuario(contaId) {
            const cliente = clientes.find(c => c.id === contaId);
            if (cliente) {
                document.getElementById('confirmar-bloqueio-mensagem').textContent = 
                    `Tem certeza que deseja bloquear o usuário "${cliente.nome || cliente.email}"? Ele perderá o acesso ao sistema.`;
                
                // Configurar o botao de confirmação
                document.getElementById('confirmar-bloqueio').onclick = async () => {
                    const botao = document.getElementById('confirmar-bloqueio');
                    const textoOriginal = botao.textContent;
                    botao.disabled = true;
                    botao.textContent = 'Bloqueando...';

                    try {
                        const sucesso = await bloquearUsuarioAPI(contaId);
                        
                        if (sucesso) {
                            document.getElementById('confirmar-bloqueio-modal').style.display = 'none';
                            showSuccess('Usuário bloqueado com sucesso!');
                        } else {
                            showError('Ocorreu um erro');
                        }
                    } catch (error) {
                        console.error('Erro ao bloquear usuário:', error);
                        showError('Ocorreu um erro');
                    } finally {
                        // Restaurar botao
                        botao.disabled = false;
                        botao.textContent = textoOriginal;
                    }
                };
                
                document.getElementById('confirmar-bloqueio-modal').style.display = 'flex';
            }
        }

        function confirmarExcluirCliente(contaId) {
            const cliente = clientes.find(c => c.id === contaId);
            if (!cliente) return;

            document.getElementById('confirmar-exclusao-cliente-mensagem').textContent =
                `Tem certeza que deseja excluir a conta "${cliente.nome || cliente.email}"? A conta, os usuários e o acesso (Auth) serão removidos. Esta ação não pode ser desfeita.`;

            document.getElementById('confirmar-exclusao-cliente').onclick = async () => {
                const botao = document.getElementById('confirmar-exclusao-cliente');
                const textoOriginal = botao.textContent;
                botao.disabled = true;
                botao.textContent = 'Excluindo...';

                try {
                    const sucesso = await excluirUsuarioAPI(contaId);
                    if (sucesso) {
                        document.getElementById('confirmar-exclusao-cliente-modal').style.display = 'none';
                        showSuccess('Conta e usuário excluídos com sucesso!');
                    }
                } catch (error) {
                    console.error('Erro ao excluir conta:', error);
                    showError(error.message || 'Ocorreu um erro ao excluir a conta');
                } finally {
                    botao.disabled = false;
                    botao.textContent = textoOriginal;
                }
            };

            document.getElementById('confirmar-exclusao-cliente-modal').style.display = 'flex';
        }

        // Função para abrir modal de confirmação de desbloqueio
        function confirmarDesbloquearUsuario(contaId) {
            const cliente = clientes.find(c => c.id === contaId);
            if (cliente) {
                document.getElementById('confirmar-desbloqueio-mensagem').textContent = 
                    `Tem certeza que deseja desbloquear o usuário "${cliente.nome || cliente.email}"? Ele recuperará o acesso ao sistema.`;
                
                // Configurar o botao de confirmação
                document.getElementById('confirmar-desbloqueio').onclick = async () => {
                    const botao = document.getElementById('confirmar-desbloqueio');
                    const textoOriginal = botao.textContent;
                    botao.disabled = true;
                    botao.textContent = 'Desbloqueando...';

                    try {
                        const sucesso = await desbloquearUsuarioAPI(contaId);
                        
                        if (sucesso) {
                            document.getElementById('confirmar-desbloqueio-modal').style.display = 'none';
                            showSuccess('Usuário desbloqueado com sucesso!');
                        } else {
                            showError('Ocorreu um erro');
                        }
                    } catch (error) {
                        console.error('Erro ao desbloquear usuário:', error);
                        showError('Ocorreu um erro');
                    } finally {
                        // Restaurar botao
                        botao.disabled = false;
                        botao.textContent = textoOriginal;
                    }
                };
                
                document.getElementById('confirmar-desbloqueio-modal').style.display = 'flex';
            }
        }

        // Função para abrir modal de confirmação de resetar créditos
        function confirmarResetarCreditos(contaId) {
            const cliente = clientes.find(c => c.id === contaId);
            if (cliente) {
                document.getElementById('confirmar-resetar-creditos-mensagem').textContent = 
                    `Tem certeza que deseja zerar os tokens do cliente "${cliente.nome || cliente.email}"? Esta ação nao pode ser desfeita.`;
                
                // Configurar o botao de confirmação
                document.getElementById('confirmar-resetar-creditos').onclick = async () => {
                    const botao = document.getElementById('confirmar-resetar-creditos');
                    const textoOriginal = botao.textContent;
                    botao.disabled = true;
                    botao.textContent = 'Resetando...';
                    try {
                        await supabase.from('SAAS_AgentesIA').update({ creditosGasto: 0 }).eq('contaId', contaId);
                        await supabase.from('SAAS_Contas').update({ tokens: 0 }).eq('id', contaId);
                        document.getElementById('confirmar-resetar-creditos-modal').style.display = 'none';
                        showSuccess('Créditos resetados com sucesso!');
                        await fetchContas();
                    } catch (error) {
                        console.error('Erro ao resetar créditos:', error);
                        showError('Erro ao resetar créditos. Tente novamente.');
                    } finally {
                        botao.disabled = false;
                        botao.textContent = textoOriginal;
                    }
                };
                
                document.getElementById('confirmar-resetar-creditos-modal').style.display = 'flex';
            }
        }

        // Função para abrir modal de confirmação de resetar disparos
        // A contagem do mês passa a considerar só os envios a partir de agora (SAAS_Contas."disparosResetadosEm").
        function confirmarResetarDisparos(contaId) {
            const cliente = clientes.find(c => c.id === contaId);
            if (cliente) {
                document.getElementById('confirmar-resetar-disparos-mensagem').textContent =
                    `Tem certeza que deseja zerar a quantidade de disparos do mês do cliente "${cliente.nome || cliente.email}"? O histórico de envios é mantido.`;

                document.getElementById('confirmar-resetar-disparos').onclick = async () => {
                    const botao = document.getElementById('confirmar-resetar-disparos');
                    const textoOriginal = botao.textContent;
                    botao.disabled = true;
                    botao.textContent = 'Resetando...';
                    try {
                        const { error } = await supabase.from('SAAS_Contas').update({ disparosResetadosEm: new Date().toISOString() }).eq('id', contaId);
                        if (error) throw error;
                        document.getElementById('confirmar-resetar-disparos-modal').style.display = 'none';
                        showSuccess('Disparos resetados com sucesso!');
                        await fetchContas();
                    } catch (error) {
                        console.error('Erro ao resetar disparos:', error);
                        showError('Erro ao resetar disparos. Tente novamente.');
                    } finally {
                        botao.disabled = false;
                        botao.textContent = textoOriginal;
                    }
                };

                document.getElementById('confirmar-resetar-disparos-modal').style.display = 'flex';
            }
        }

        // Abrir modal Ver usuários da conta
        async function abrirModalVerUsuarios(contaId) {
            const listEl = document.getElementById('ver-usuarios-list');
            const modal = document.getElementById('ver-usuarios-modal');
            if (modal) modal.dataset.contaId = String(contaId);
            listEl.innerHTML = '<p class="loading-text">Carregando...</p>';
            modal.style.display = 'flex';
            try {
                const { data: usuarios, error } = await supabase.from('SAAS_Usuarios').select('id, nome, "Email", funcao').eq('contaId', contaId).order('created_at');
                if (error) throw error;
                if (!usuarios || usuarios.length === 0) {
                    listEl.innerHTML = '<p class="loading-text">Nenhum usuário nesta conta.</p>';
                    return;
                }
                listEl.innerHTML = `
                    <table class="table" style="width:100%;">
                        <thead><tr><th>Nome</th><th>E-mail</th><th>Função</th><th>Ações</th></tr></thead>
                        <tbody>
                            ${usuarios.map(u => {
                                const uid = escapeHtml(String(u.id));
                                const rotulo = escapeHtml((u.nome || u.Email || 'Usuário').trim());
                                const soUm = usuarios.length <= 1;
                                return `<tr>
                                    <td>${escapeHtml(u.nome || '-')}</td>
                                    <td>${escapeHtml(u.Email || '-')}</td>
                                    <td>${escapeHtml(u.funcao || '-')}</td>
                                    <td>
                                        <button type="button" class="ver-usuarios-btn-desv" data-usuario-id="${uid}" data-usuario-rotulo="${rotulo}" ${soUm ? 'disabled title="Nao é possível remover o único usuário da conta"' : 'title="Eliminar registo em SAAS_Usuarios"'}>
                                            Desvincular
                                        </button>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                `;
            } catch (e) {
                console.error(e);
                listEl.innerHTML = '<p class="loading-text">Erro ao carregar usuários.</p>';
            }
        }

        async function desvincularUsuarioSAAS(usuarioId, contaId, rotuloExibicao) {
            if (!usuarioId || !contaId || !supabase) {
                showError('Dados inválidos.');
                return;
            }
            const msg = `Desvincular ${rotuloExibicao || 'este usuário'}?\n\nO registro será excluído da tabela SAAS_Usuarios (perde o acesso a esta conta).`;
            if (!await showConfirmDialog(msg)) return;
            try {
                const { error } = await supabase.from('SAAS_Usuarios').delete().eq('id', usuarioId);
                if (error) throw error;
                showSuccess('Usuário desvinculado.');
                await abrirModalVerUsuarios(contaId);
            } catch (err) {
                console.error(err);
                showError(err.message || 'Erro ao desvincular usuário.');
            }
        }

        // Função para redefinir senha do cliente via email
        async function redefinirSenhaCliente(email) {
            if (!email) {
                showError('Email do cliente nao encontrado.');
                return;
            }

            try {
                console.log('📧 Enviando email de redefinição de senha para:', email);
                
                // Verificar se Supabase está disponível
                if (!supabase) {
                    showError('Erro: Supabase nao está inicializado.');
                    return;
                }

                // Enviar email de redefinição de senha
                const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: '__HUB_BACK_URL__/redefinir-senha',
                });

                if (error) {
                    console.error('❌ Erro ao enviar email de redefinição:', error);
                    showError(`Erro ao enviar email: ${error.message}`);
                    return;
                }

                console.log('✅ Email de redefinição enviado com sucesso');
                showSuccess(`Email de redefinição de senha enviado para ${email}`);
                
            } catch (error) {
                console.error('❌ Erro ao redefinir senha:', error);
                showError('Erro ao enviar email de redefinição. Tente novamente.');
            }
        }

        // Função para carregar planos no select
        function loadPlanosSelect(selectId) {
            const select = document.getElementById(selectId);
            if (!select) return;
            
            select.innerHTML = '<option value="">Selecione um plano</option>';
            planosOriginais.forEach(plano => {
                const option = document.createElement('option');
                option.value = plano.id;
                option.textContent = plano.nome;
                select.appendChild(option);
            });
        }

        // Função para carregar planos no filtro
        function loadPlanosFilter() {
            const select = document.getElementById('filter-plano');
            select.innerHTML = '<option value="">Todos os planos</option>';
            planosOriginais.forEach(plano => {
                const option = document.createElement('option');
                option.value = plano.id ? plano.id.toString() : '';
                option.textContent = plano.nome || 'Sem nome';
                select.appendChild(option);
            });
        }

        // Event Listeners
        document.addEventListener('DOMContentLoaded', async function() {
            // Logout
            document.getElementById('admin-logout-btn')?.addEventListener('click', function(e) {
                e.preventDefault();
                fazerLogoutAdmin();
            });

            // Tab navigation
            document.getElementById('dashboard-tab').addEventListener('click', () => switchTab('dashboard'));
            document.getElementById('clientes-tab').addEventListener('click', () => switchTab('clientes'));
            document.getElementById('planos-tab').addEventListener('click', () => switchTab('planos'));
            document.getElementById('pv-tab').addEventListener('click', () => switchTab('pv'));
            document.getElementById('atualizacoes-tab')?.addEventListener('click', () => switchTab('atualizacoes'));
            document.getElementById('atz-verificar-btn')?.addEventListener('click', carregarAtualizacoes);
            document.getElementById('atz-copiar')?.addEventListener('click', copiarComandoAtualizacao);
            document.getElementById('personalizacao-tab')?.addEventListener('click', () => switchTab('personalizacao'));
            document.getElementById('api-oficial-tab')?.addEventListener('click', () => switchTab('api-oficial'));
            document.getElementById('uazapi-tab')?.addEventListener('click', () => switchTab('uazapi'));
            document.getElementById('uazapi-save-btn')?.addEventListener('click', salvarConfigUazapi);
            document.getElementById('uazapi-instrucoes-toggle')?.addEventListener('click', () => {
                const btn = document.getElementById('uazapi-instrucoes-toggle');
                const body = document.getElementById('uazapi-instrucoes-body');
                if (!btn || !body) return;
                const open = btn.getAttribute('aria-expanded') === 'true';
                btn.setAttribute('aria-expanded', open ? 'false' : 'true');
                body.hidden = open;
            });

            document.getElementById('emails-tab').addEventListener('click', () => switchTab('emails'));
            document.getElementById('api-oficial-save-btn')?.addEventListener('click', salvarConfigApiOficial);
            document.getElementById('api-oficial-content')?.addEventListener('click', (e) => {
                const btn = e.target.closest('[data-api-oficial-copy]');
                if (!btn) return;
                copiarUrlMetaApiOficial(btn.getAttribute('data-api-oficial-copy'));
            });
            atualizarUrlsMetaApiOficial();
            document.getElementById('integracao-pagamento-tab')?.addEventListener('click', () => switchTab('integracao-pagamento'));
            document.getElementById('modelos-tab')?.addEventListener('click', () => switchTab('modelos'));

            document.getElementById('btn-novo-modelo')?.addEventListener('click', () => abrirModalModelo(null));
            document.getElementById('btn-novo-modelo-empty')?.addEventListener('click', () => abrirModalModelo(null));
            document.getElementById('fechar-modal-modelo')?.addEventListener('click', fecharModalModelo);
            document.getElementById('btnModeloCancelar')?.addEventListener('click', fecharModalModelo);
            document.getElementById('btnModeloSalvar')?.addEventListener('click', salvarModelo);
            document.getElementById('btnModeloExcluir')?.addEventListener('click', excluirModelo);
            document.getElementById('btnModeloAdicionarEtapa')?.addEventListener('click', adicionarEtapaAoModeloDraft);
            document.getElementById('modalModeloEtapaInput')?.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') { e.preventDefault(); adicionarEtapaAoModeloDraft(); }
            });
            document.getElementById('modalModeloEtapasList')?.addEventListener('click', (e) => {
                const chip = e.target.closest('.modelo-tipo-chip');
                if (chip) {
                    const idx = parseInt(chip.dataset.idx, 10);
                    const tipo = chip.dataset.tipo || null;
                    if (!Number.isFinite(idx) || !modeloEtapasDraft[idx]) return;
                    if (chip.classList.contains('is-active')) {
                        modeloEtapasDraft[idx].tipoEtapa = null;
                    } else {
                        modeloEtapasDraft[idx].tipoEtapa = tipo || null;
                        if (!validarTiposEtapasModelo()) {
                            modeloEtapasDraft[idx].tipoEtapa = null;
                        }
                    }
                    renderModeloEtapasDraft();
                    return;
                }
                const btn = e.target.closest('[data-remove-idx]');
                if (!btn) return;
                const idx = parseInt(btn.getAttribute('data-remove-idx'), 10);
                if (!Number.isFinite(idx)) return;
                modeloEtapasDraft.splice(idx, 1);
                renderModeloEtapasDraft();
            });
            document.getElementById('search-modelos')?.addEventListener('input', renderListaModelos);
            document.getElementById('modelos-grid')?.addEventListener('click', (e) => {
                const card = e.target.closest('[data-editar-modelo]');
                if (!card) return;
                abrirModalModelo(Number(card.getAttribute('data-editar-modelo')));
            });
            document.getElementById('modelos-grid')?.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                const card = e.target.closest('[data-editar-modelo]');
                if (!card) return;
                e.preventDefault();
                abrirModalModelo(Number(card.getAttribute('data-editar-modelo')));
            });
            document.getElementById('modal-modelo')?.addEventListener('click', (e) => {
                if (e.target.id === 'modal-modelo') fecharModalModelo();
            });
            document.getElementById('modalModeloTipo')?.addEventListener('change', toggleModeloTipoPainel);
            document.getElementById('modeloTipoPicker')?.addEventListener('click', (e) => {
                const btn = e.target.closest('.modelo-tipo-option');
                if (!btn || btn.disabled) return;
                const sel = document.getElementById('modalModeloTipo');
                if (!sel) return;
                sel.value = btn.dataset.tipoValue || 'crm';
                toggleModeloTipoPainel();
            });
            document.getElementById('mdlCriatividade')?.addEventListener('input', (e) => {
                const el = document.getElementById('mdlCriatividadeVal');
                if (el) el.textContent = e.target.value;
            });
            document.getElementById('mdlAgruparMensagens')?.addEventListener('change', toggleModeloIntervaloAgrupar);
            document.getElementById('mdlFerramentaRequisicaoHttpSwitch')?.addEventListener('change', toggleModeloFerramentaCampos);
            document.getElementById('mdlBtnAddHttp')?.addEventListener('click', function () {
                if (typeof mdlAddHttpItem === 'function') mdlAddHttpItem();
            });
            document.getElementById('btnMdlSalvarPromptAcao')?.addEventListener('click', function () {
                if (typeof mdlSalvarModalPromptAcao === 'function') mdlSalvarModalPromptAcao();
            });
            document.querySelectorAll('[data-close="mdlModalPromptAcao"]').forEach(function (el) {
                el.addEventListener('click', function () {
                    if (typeof mdlFecharModalPromptAcao === 'function') mdlFecharModalPromptAcao();
                });
            });
            document.querySelectorAll('.mdl-ativacao-tipo-card').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    abrirMdlModalRegraAtivacao(btn.getAttribute('data-mdl-ativacao-tipo'), null);
                });
            });
            document.getElementById('mdlAtivacaoRegrasList')?.addEventListener('click', function (e) {
                const editBtn = e.target.closest('[data-mdl-ativacao-edit]');
                if (editBtn) {
                    abrirMdlModalRegraAtivacao(null, parseInt(editBtn.getAttribute('data-mdl-ativacao-edit'), 10));
                    return;
                }
                const rmBtn = e.target.closest('[data-mdl-ativacao-remove]');
                if (rmBtn) {
                    const idx = parseInt(rmBtn.getAttribute('data-mdl-ativacao-remove'), 10);
                    if (Number.isFinite(idx)) {
                        modeloAtivacaoRegras.splice(idx, 1);
                        renderModeloAtivacaoRegrasList();
                    }
                }
            });
            document.getElementById('btnMdlSalvarRegraAtivacao')?.addEventListener('click', salvarMdlModalRegraAtivacao);
            document.querySelectorAll('[data-close="mdlModalRegraAtivacao"]').forEach(function (el) {
                el.addEventListener('click', fecharMdlModalRegraAtivacao);
            });

            document.getElementById('btn-config-cancelamento')?.addEventListener('click', abrirModalCancelamento);
            document.getElementById('fechar-modal-cancelamento')?.addEventListener('click', fecharModalCancelamento);
            document.getElementById('btnCancelamentoFechar')?.addEventListener('click', fecharModalCancelamento);
            document.getElementById('modal-cancelamento-assinatura')?.addEventListener('click', (e) => {
                if (e.target.id === 'modal-cancelamento-assinatura') fecharModalCancelamento();
            });
            document.querySelectorAll('#modal-cancelamento-assinatura input[name="cancelamentoTipo"]').forEach((r) => {
                r.addEventListener('change', atualizarCamposCancelamento);
            });
            document.getElementById('btnCancelamentoSalvar')?.addEventListener('click', () => salvarCancelamento(false));
            document.getElementById('btnCancelamentoRemover')?.addEventListener('click', () => salvarCancelamento(true));

            document.getElementById('btn-nova-integracao-pagamento')?.addEventListener('click', () => {
                if (!planosOriginais.length) {
                    fetchPlanos().then(() => { loadPlanosSelect('modalIntegPagPlano'); abrirModalIntegracaoPagamento(null); });
                } else {
                    abrirModalIntegracaoPagamento(null);
                }
            });
            document.getElementById('fechar-modal-integ-pag')?.addEventListener('click', fecharModalIntegracaoPagamento);
            document.getElementById('btnIntegPagCancelar')?.addEventListener('click', fecharModalIntegracaoPagamento);
            document.getElementById('modal-integracao-pagamento')?.addEventListener('click', (e) => {
                if (e.target.id === 'modal-integracao-pagamento') fecharModalIntegracaoPagamento();
            });
            document.getElementById('btnIntegPagSalvar')?.addEventListener('click', () => salvarIntegracaoPagamentoFinal());
            document.getElementById('btnIntegPagExcluir')?.addEventListener('click', () => excluirIntegracaoPagamento());
            document.getElementById('btnIntegPagCopyUrl')?.addEventListener('click', async () => {
                const urlInput = document.getElementById('modalIntegPagUrl');
                if (!urlInput?.value) return;
                if (!integPagEditandoId) {
                    const dotTest = document.querySelector('#btnIntegPagAtivarTeste .integ-pag-teste-dot');
                    const testeAtivo = dotTest?.classList.contains('verde');
                    const ok = await salvarIntegPagParcial(!!testeAtivo);
                    if (!ok) return;
                    integPagCriadoPorTeste = false;
                }
                navigator.clipboard.writeText(urlInput.value).then(() => showSuccess('URL copiada')).catch(() => showError('Nao foi possível copiar'));
            });
            document.getElementById('btnIntegPagAtivarTeste')?.addEventListener('click', () => integPagAtivarOuDesativarTeste());
            document.getElementById('btnIntegPagAtualizarPayload')?.addEventListener('click', () => integPagAtualizarPayloadBtn());
            document.getElementById('search-integ-pag')?.addEventListener('input', filtrarIntegracoesPagamento);

            // Modal close buttons
            document.querySelectorAll('[id$="-modal"]').forEach(modal => {
                const closeButtons = modal.querySelectorAll('button[id*="cancelar"], button[id*="cancel"]');
                closeButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        modal.style.display = 'none';
                    });
                });
            });

            // Botões cancelar específicos
            document.getElementById('cancelar-criar-cliente').addEventListener('click', () => {
                document.getElementById('criar-cliente-modal').style.display = 'none';
            });

            document.getElementById('fechar-criar-cliente-modal')?.addEventListener('click', () => {
                document.getElementById('criar-cliente-modal').style.display = 'none';
            });

            document.getElementById('criar-cliente-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'criar-cliente-modal') {
                    document.getElementById('criar-cliente-modal').style.display = 'none';
                }
            });

            document.getElementById('criar-status')?.addEventListener('change', function () {
                const dot = document.getElementById('criar-status-dot');
                if (dot) dot.style.background = this.value === 'true' ? '#__HUB_COR__' : '#94a3b8';
            });

            document.getElementById('editar-status')?.addEventListener('change', function () {
                const dot = document.getElementById('editar-status-dot');
                if (dot) dot.style.background = this.value === 'true' ? '#__HUB_COR__' : '#94a3b8';
            });
            
            document.getElementById('cancelar-editar-cliente').addEventListener('click', () => {
                document.getElementById('editar-cliente-modal').style.display = 'none';
            });
            document.getElementById('fechar-editar-cliente-modal')?.addEventListener('click', () => {
                document.getElementById('editar-cliente-modal').style.display = 'none';
            });
            document.getElementById('editar-cliente-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'editar-cliente-modal') {
                    document.getElementById('editar-cliente-modal').style.display = 'none';
                }
            });
            
            document.getElementById('cancelar-mudar-plano').addEventListener('click', () => {
                document.getElementById('mudar-plano-modal').style.display = 'none';
            });
            document.getElementById('fechar-mudar-plano-modal')?.addEventListener('click', () => {
                document.getElementById('mudar-plano-modal').style.display = 'none';
            });
            document.getElementById('mudar-plano-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'mudar-plano-modal') {
                    document.getElementById('mudar-plano-modal').style.display = 'none';
                }
            });
            
            document.getElementById('cancelar-criar-plano').addEventListener('click', limparEFecharCriarPlanoModal);
            document.getElementById('fechar-criar-plano-modal')?.addEventListener('click', limparEFecharCriarPlanoModal);
            
            document.getElementById('cancelar-editar-plano').addEventListener('click', limparEFecharEditarPlanoModal);
            document.getElementById('fechar-editar-plano-modal')?.addEventListener('click', limparEFecharEditarPlanoModal);
            document.getElementById('excluir-editar-plano')?.addEventListener('click', () => {
                const idPlano = parseInt(document.getElementById('editar-plano-id')?.value || '0', 10);
                if (!idPlano) {
                    showError('Plano inválido para exclusão.');
                    return;
                }
                limparEFecharEditarPlanoModal();
                confirmarExcluirPlano(idPlano);
            });

            // Fechar e limpar Criar Plano ao clicar fora
            document.getElementById('criar-plano-modal').addEventListener('click', (e) => {
                if (e.target.id === 'criar-plano-modal') limparEFecharCriarPlanoModal();
            });

            // Fechar e limpar Editar Plano ao clicar fora
            document.getElementById('editar-plano-modal').addEventListener('click', (e) => {
                if (e.target.id === 'editar-plano-modal') limparEFecharEditarPlanoModal();
            });
            
            document.getElementById('cancelar-adicionar-plano').addEventListener('click', () => {
                document.getElementById('adicionar-plano-modal').style.display = 'none';
            });
            
            document.getElementById('cancelar-bloqueio').addEventListener('click', () => {
                document.getElementById('confirmar-bloqueio-modal').style.display = 'none';
            });
            
            document.getElementById('cancelar-desbloqueio').addEventListener('click', () => {
                document.getElementById('confirmar-desbloqueio-modal').style.display = 'none';
            });

            document.getElementById('cancelar-exclusao-cliente').addEventListener('click', () => {
                document.getElementById('confirmar-exclusao-cliente-modal').style.display = 'none';
            });

            document.getElementById('cancelar-resetar-creditos').addEventListener('click', () => {
                document.getElementById('confirmar-resetar-creditos-modal').style.display = 'none';
            });

            document.getElementById('cancelar-resetar-disparos').addEventListener('click', () => {
                document.getElementById('confirmar-resetar-disparos-modal').style.display = 'none';
            });
            
            document.getElementById('cancelar-exclusao-plano').addEventListener('click', () => {
                document.getElementById('confirmar-exclusao-plano-modal').style.display = 'none';
            });
            document.getElementById('cancelar-transferir-plano')?.addEventListener('click', () => {
                document.getElementById('transferir-plano-modal').style.display = 'none';
            });
            document.getElementById('transferir-plano-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'transferir-plano-modal') {
                    document.getElementById('transferir-plano-modal').style.display = 'none';
                }
            });
            document.getElementById('confirmar-transferir-plano')?.addEventListener('click', async () => {
                const origemId = parseInt(document.getElementById('transferir-plano-origem-id')?.value || '0', 10);
                const destinoId = parseInt(document.getElementById('transferir-plano-destino')?.value || '0', 10);
                if (!origemId || !destinoId) {
                    showError('Selecione um plano de destino para transferir.');
                    return;
                }
                if (origemId === destinoId) {
                    showError('Selecione um plano de destino diferente do plano de origem.');
                    return;
                }

                const botao = document.getElementById('confirmar-transferir-plano');
                const textoOriginal = botao.textContent;
                botao.disabled = true;
                botao.textContent = 'Transferindo...';
                try {
                    const transferiu = await transferirUsuariosPlanoAPI(origemId, destinoId);
                    if (!transferiu) {
                        showError('Erro ao transferir usuários do plano.');
                        return;
                    }
                    const excluiu = await excluirPlanoAPI(origemId);
                    if (!excluiu) {
                        showError('Usuários transferidos, mas nao foi possível excluir o plano.');
                        return;
                    }
                    document.getElementById('transferir-plano-modal').style.display = 'none';
                    showSuccess('Usuários transferidos e plano excluído com sucesso!');
                } catch (error) {
                    console.error('Erro ao transferir e excluir plano:', error);
                    showError('Ocorreu um erro ao transferir usuários e excluir o plano.');
                } finally {
                    botao.disabled = false;
                    botao.textContent = textoOriginal;
                }
            });

            document.getElementById('fechar-ver-usuarios-modal')?.addEventListener('click', () => {
                document.getElementById('ver-usuarios-modal').style.display = 'none';
            });
            document.getElementById('ver-usuarios-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'ver-usuarios-modal') e.target.style.display = 'none';
            });
            document.getElementById('ver-usuarios-list')?.addEventListener('click', (e) => {
                const btn = e.target.closest('.ver-usuarios-btn-desv');
                if (!btn || btn.disabled) return;
                const usuarioId = btn.getAttribute('data-usuario-id');
                const modal = document.getElementById('ver-usuarios-modal');
                const contaId = modal?.dataset?.contaId;
                const rotulo = btn.getAttribute('data-usuario-rotulo') || '';
                if (!usuarioId || !contaId) return;
                desvincularUsuarioSAAS(usuarioId, contaId, rotulo);
            });

            // Modal close via data-close
            document.querySelectorAll('[data-close]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-close');
                    const m = document.getElementById(id);
                    if (m) {
                        if (id === 'emails-tutorial-video-modal') {
                            const ifr = document.getElementById('emails-tutorial-iframe');
                            if (ifr) ifr.src = '';
                        }
                        if (id === 'api-oficial-tutorial-video-modal') {
                            const ifr = document.getElementById('api-oficial-tutorial-iframe');
                            const ifrAlt = document.getElementById('api-oficial-tutorial-iframe-alt');
                            if (ifr) ifr.src = '';
                            if (ifrAlt) ifrAlt.src = '';
                        }
                        if (id === 'admin-painel-video-modal') {
                            const ifr = document.getElementById('admin-painel-video-iframe');
                            if (ifr) ifr.src = '';
                        }
                        m.style.display = 'none';
                    }
                });
            });

            // Vídeo tutorial E-mails
            const EMAILS_TUTORIAL_YOUTUBE_ID = 'Me8LYpojqpo';
            document.getElementById('emails-tutorial-tag')?.addEventListener('click', function() {
                const modal = document.getElementById('emails-tutorial-video-modal');
                const container = document.getElementById('emails-tutorial-video-container');
                const placeholder = document.getElementById('emails-tutorial-video-placeholder');
                const iframe = document.getElementById('emails-tutorial-iframe');
                if (!modal) return;
                if (EMAILS_TUTORIAL_YOUTUBE_ID) {
                    iframe.src = 'https://www.youtube.com/embed/' + EMAILS_TUTORIAL_YOUTUBE_ID + '?autoplay=1';
                    container.style.display = 'block';
                    placeholder.style.display = 'none';
                } else {
                    container.style.display = 'none';
                    placeholder.style.display = 'block';
                }
                modal.style.display = 'flex';
            });
            document.getElementById('emails-tutorial-tag')?.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
            });
            document.getElementById('emails-tutorial-video-modal')?.addEventListener('click', function(e) {
                if (e.target.id === 'emails-tutorial-video-modal') {
                    document.getElementById('emails-tutorial-iframe').src = '';
                    this.style.display = 'none';
                }
            });

            // Vídeo tutorial API Oficial
            const API_OFICIAL_TUTORIAL_YOUTUBE_ID = 'Q8qCWq5ptc8';
            const API_OFICIAL_TUTORIAL_YOUTUBE_ID_ALT = 'ZINK-ANWoxY';
            document.getElementById('api-oficial-tutorial-tag')?.addEventListener('click', function() {
                const modal = document.getElementById('api-oficial-tutorial-video-modal');
                const container = document.getElementById('api-oficial-tutorial-video-container');
                const placeholder = document.getElementById('api-oficial-tutorial-video-placeholder');
                const iframe = document.getElementById('api-oficial-tutorial-iframe');
                const iframeAlt = document.getElementById('api-oficial-tutorial-iframe-alt');
                if (!modal) return;
                if (API_OFICIAL_TUTORIAL_YOUTUBE_ID) {
                    iframe.src = 'https://www.youtube.com/embed/' + API_OFICIAL_TUTORIAL_YOUTUBE_ID + '?autoplay=1';
                    container.style.display = 'block';
                    placeholder.style.display = 'none';
                } else {
                    container.style.display = 'none';
                    placeholder.style.display = 'block';
                }
                if (iframeAlt && API_OFICIAL_TUTORIAL_YOUTUBE_ID_ALT) {
                    iframeAlt.src = 'https://www.youtube.com/embed/' + API_OFICIAL_TUTORIAL_YOUTUBE_ID_ALT;
                }
                modal.style.display = 'flex';
            });
            document.getElementById('api-oficial-tutorial-video-modal')?.addEventListener('click', function(e) {
                if (e.target.id === 'api-oficial-tutorial-video-modal') {
                    const ifr = document.getElementById('api-oficial-tutorial-iframe');
                    const ifrAlt = document.getElementById('api-oficial-tutorial-iframe-alt');
                    if (ifr) ifr.src = '';
                    if (ifrAlt) ifrAlt.src = '';
                    this.style.display = 'none';
                }
            });

            // Vídeos tutorial do painel (admin e integração de pagamento)
            const ADMIN_PAINEL_VIDEO_YOUTUBE_ID = 'RVUad3oWhpo';
            const INTEG_PAG_VIDEO_YOUTUBE_ID = 'kfflllMsIIE';
            const openAdminPainelTutorial = (youtubeId = ADMIN_PAINEL_VIDEO_YOUTUBE_ID, titulo = 'Tutorial: Painel de Administracao') => {
                const modal = document.getElementById('admin-painel-video-modal');
                const container = document.getElementById('admin-painel-video-container');
                const placeholder = document.getElementById('admin-painel-video-placeholder');
                const iframe = document.getElementById('admin-painel-video-iframe');
                const title = document.getElementById('admin-painel-video-modal-title');
                if (!modal) return;
                if (title) title.textContent = titulo;
                if (youtubeId) {
                    iframe.src = 'https://www.youtube.com/embed/' + youtubeId + '?autoplay=1';
                    container.style.display = 'block';
                    placeholder.style.display = 'none';
                } else {
                    container.style.display = 'none';
                    placeholder.style.display = 'block';
                }
                modal.style.display = 'flex';
            };
            document.getElementById('admin-painel-video-link')?.addEventListener('click', function(e) {
                e.preventDefault();
                openAdminPainelTutorial(ADMIN_PAINEL_VIDEO_YOUTUBE_ID, 'Tutorial: Painel de Administracao');
            });
            document.getElementById('btn-tutorial-integracao-pagamento')?.addEventListener('click', function() {
                openAdminPainelTutorial(INTEG_PAG_VIDEO_YOUTUBE_ID, 'Tutorial: Integração de pagamento');
            });
            document.getElementById('admin-painel-video-modal')?.addEventListener('click', function(e) {
                if (e.target.id === 'admin-painel-video-modal') {
                    document.getElementById('admin-painel-video-iframe').src = '';
                    this.style.display = 'none';
                }
            });

            // E-mails: layout designer (template + modo preview/html)
            document.getElementById('email-template-confirmation')?.addEventListener('click', function() {
                setActiveEmailTemplate('confirmation');
            });
            document.getElementById('email-template-recovery')?.addEventListener('click', function() {
                setActiveEmailTemplate('recovery');
            });
            document.getElementById('emails-view-preview')?.addEventListener('click', function() {
                setEmailViewMode('preview');
            });
            document.getElementById('emails-view-html')?.addEventListener('click', function() {
                setEmailViewMode('html');
            });
            document.getElementById('toggle-html-confirmation')?.addEventListener('click', function() {
                if (activeEmailViewMode === 'preview') {
                    syncPreviewFromTextarea('email-confirmation-content', 'email-confirmation-preview');
                    setEmailViewMode('html');
                } else {
                    setEmailViewMode('preview');
                }
            });
            document.getElementById('toggle-html-recovery')?.addEventListener('click', function() {
                if (activeEmailViewMode === 'preview') {
                    syncPreviewFromTextarea('email-recovery-content', 'email-recovery-preview');
                    setEmailViewMode('html');
                } else {
                    setEmailViewMode('preview');
                }
            });
            document.getElementById('emails-token-focus-btn')?.addEventListener('click', function() {
                const root = document.getElementById('modal-supabase-pat');
                if (!root) return;
                root.style.display = 'flex';
                requestAnimationFrame(function() {
                    document.getElementById('supabase-pat')?.focus();
                });
            });
            document.getElementById('supabase-pat')?.addEventListener('input', function() {
                updateEmailStatusCards();
            });
            document.getElementById('emails-send-test-btn')?.addEventListener('click', async function() {
                const input = document.getElementById('emails-test-dest-email');
                const para = (input?.value || '').trim();
                const btn = this;
                const label = btn.innerHTML;
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-regular fa-paper-plane" aria-hidden="true"></i> Enviando…';
                try {
                    await enviarTesteEmailSmtp(para);
                    showSuccess('E-mail de teste enviado para ' + para + '. Verifique a caixa de entrada (e spam).');
                } catch (e) {
                    showError(e.message || 'Nao foi possível enviar o teste. Confirme o webhook n8n em enviar-teste-email e o SMTP.');
                } finally {
                    btn.disabled = false;
                    btn.innerHTML = label;
                }
            });
            document.getElementById('email-confirmation-content')?.addEventListener('input', function() {
                const iframe = document.getElementById('email-confirmation-preview');
                if (iframe) iframe.srcdoc = wrapEmailForPreview(this.value);
            });
            document.getElementById('email-recovery-content')?.addEventListener('input', function() {
                const iframe = document.getElementById('email-recovery-preview');
                if (iframe) iframe.srcdoc = wrapEmailForPreview(this.value);
            });

            // E-mails: Salvar modelo de novo usuário (apenas banco — nao envia ao Auth do Supabase)
            document.getElementById('salvar-confirmacao-email')?.addEventListener('click', async () => {
                const subject = document.getElementById('email-confirmation-subject').value.trim();
                const content = document.getElementById('email-confirmation-content').value.trim();
                const btn = document.getElementById('salvar-confirmacao-email');
                btn.disabled = true;
                btn.textContent = 'Salvando...';
                try {
                    const patch = {
                        assunto_email_novousuario: subject || 'Bem-vindo ao __HUB_NOME__',
                        html_email_novousuario: content || ''
                    };
                    await saveConfigEmailsToDb(patch);
                    emailTemplateNeedsSave.confirmation = false;
                    renderEmailTemplateSaveWarnings();
                    showSuccess('E-mail de novo usuário salvo no banco.');
                } catch (e) {
                    showError(e.message || 'Erro ao salvar.');
                } finally {
                    btn.disabled = false;
                    btn.textContent = 'Salvar Template';
                    updateEmailStatusCards();
                }
            });

            // E-mails: Salvar Reset de Senha (banco + webhook de e-mail Supabase)
            document.getElementById('salvar-recovery-email')?.addEventListener('click', async () => {
                const subject = document.getElementById('email-recovery-subject').value.trim();
                const content = document.getElementById('email-recovery-content').value.trim();
                const btn = document.getElementById('salvar-recovery-email');
                btn.disabled = true;
                btn.textContent = 'Salvando...';
                try {
                    const patch = {
                        assunto_email_redefinirsenha: subject || 'Reset your password',
                        html_email_redefinirsenha: content || ''
                    };
                    await saveConfigEmailsToDb(patch);
                    await patchAuthConfig({
                        mailer_subjects_recovery: patch.assunto_email_redefinirsenha,
                        mailer_templates_recovery_content: patch.html_email_redefinirsenha
                    }, '', WEBHOOK_EMAIL_SUPABASE_URL);
                    emailTemplateNeedsSave.recovery = false;
                    renderEmailTemplateSaveWarnings();
                    showSuccess('E-mail de reset de senha salvo no banco e sincronizado no webhook.');
                } catch (e) {
                    showError(e.message || 'Erro ao salvar.');
                } finally {
                    btn.disabled = false;
                    btn.textContent = 'Salvar Template';
                    updateEmailStatusCards();
                }
            });

            // E-mails: Abrir modal SMTP (valores ja vêm do banco via loadEmailsData)
            document.getElementById('configurar-smtp-btn')?.addEventListener('click', () => {
                document.getElementById('configurar-smtp-modal').style.display = 'flex';
            });

            document.getElementById('salvar-smtp')?.addEventListener('click', async () => {
                const adminEmail = document.getElementById('smtp-admin-email').value.trim();
                const senderName = document.getElementById('smtp-sender-name').value.trim();
                const host = document.getElementById('smtp-host').value.trim();
                const port = parseInt(document.getElementById('smtp-port').value, 10) || 587;
                const user = document.getElementById('smtp-user').value.trim();
                const passRaw = document.getElementById('smtp-pass').value;
                const btn = document.getElementById('salvar-smtp');
                if (!adminEmail || !host || !user) {
                    showError('Preencha e-mail remetente, host e usuário SMTP.');
                    return;
                }
                btn.disabled = true;
                btn.textContent = 'Salvando...';
                try {
                    const current = await fetchConfigEmailsFromDb().catch(() => null);
                    const smtp_pass = passRaw.length > 0 ? passRaw : (current?.smtp_apikey || '');
                    if (!smtp_pass) {
                        showError('Informe a senha SMTP ou API key (ou guarde uma vez ja existente no banco).');
                        btn.disabled = false;
                        btn.textContent = 'Salvar SMTP';
                        return;
                    }
                    await saveConfigEmailsToDb({
                        smtp_email: adminEmail,
                        smtp_name: senderName || adminEmail,
                        smtp_host: host,
                        smtp_port: port,
                        smtp_user: user,
                        smtp_apikey: smtp_pass
                    });
                    const smtpWebhookRes = await fetch(WEBHOOK_ALTERAR_SMTP_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            smtp_email: adminEmail,
                            smtp_name: senderName || adminEmail,
                            smtp_host: host,
                            smtp_port: String(port),
                            smtp_user: user,
                            smtp_apikey: smtp_pass
                        })
                    });
                    if (!smtpWebhookRes.ok) {
                        const errText = await smtpWebhookRes.text();
                        throw new Error(errText || 'Erro ao enviar credenciais SMTP para o webhook.');
                    }
                    const syncResult = await syncSmtpConfigToSupabaseIfPossible();
                    if (syncResult.sent) {
                        showSuccess('SMTP salvo no banco e sincronizado na API Supabase.');
                    } else if (syncResult.reason === 'cors_blocked') {
                        showWarning('SMTP salvo no banco, mas ocorreu erro de sincronização com o Supabase (CORS no navegador).');
                    } else if (syncResult.reason === 'sync_failed') {
                        showWarning('SMTP salvo no banco, mas ocorreu erro de sincronização com o Supabase.');
                    } else {
                        showSuccess('SMTP salvo no banco.');
                    }
                    document.getElementById('configurar-smtp-modal').style.display = 'none';
                    updateEmailStatusCards();
                } catch (e) {
                    showError(e.message || 'Erro ao salvar SMTP.');
                } finally {
                    btn.disabled = false;
                    btn.textContent = 'Salvar SMTP';
                }
            });

            document.getElementById('salvar-supabase-pat')?.addEventListener('click', async () => {
                const patInput = document.getElementById('supabase-pat');
                const btn = document.getElementById('salvar-supabase-pat');
                const modal = document.getElementById('modal-supabase-pat');
                if (!patInput || !btn) return;
                const pat = patInput.value.trim();
                const labelSalvar = 'Salvar Token';
                btn.disabled = true;
                btn.textContent = 'Salvando...';
                try {
                    await saveConfigEmailsToDb({ supabase_pat: pat.length ? pat : null });
                    let msg = 'Token Salvo.';
                    if (pat.length) {
                        const syncResult = await syncSmtpConfigToSupabaseIfPossible(pat);
                        if (syncResult.sent) {
                            msg = 'Token Salvo e Sincronizado';
                            showSuccess(msg);
                        } else if (syncResult.reason === 'cors_blocked') {
                            showWarning('Token (PAT) salvo no banco, mas ocorreu erro de sincronização com o Supabase (CORS no navegador).');
                        } else if (syncResult.reason === 'missing_smtp') {
                            msg += ' Configure o SMTP para sincronizar com a API Supabase.';
                            showSuccess(msg);
                        } else if (syncResult.reason === 'sync_failed') {
                            showWarning('Token (PAT) salvo no banco, mas ocorreu erro de sincronização com o Supabase.');
                        } else {
                            showSuccess(msg);
                        }
                    } else {
                        showSuccess(msg);
                    }
                    if (modal) modal.style.display = 'none';
                    updateEmailStatusCards();
                } catch (e) {
                    showError(e.message || 'Erro ao salvar token.');
                } finally {
                    btn.disabled = false;
                    btn.textContent = labelSalvar;
                }
            });

            // Criar cliente
            document.getElementById('criar-cliente-btn').addEventListener('click', () => {
                loadPlanosSelect('criar-plano');
                const dot = document.getElementById('criar-status-dot');
                const st = document.getElementById('criar-status');
                if (dot && st) dot.style.background = st.value === 'true' ? '#__HUB_COR__' : '#94a3b8';
                document.getElementById('criar-cliente-modal').style.display = 'flex';
            });

            // Criar pagina de vendas
            document.getElementById('criar-pv-btn')?.addEventListener('click', () => {
                criarPaginaVendas();
            });

            // Personalizar pagina de vendas
            document.getElementById('pv-personalizar-btn')?.addEventListener('click', () => {
                personalizarPaginaVendas();
            });

            // Pagina de Vendas: copiar link publico
            document.getElementById('pv-link-copy-btn')?.addEventListener('click', () => {
                const textEl = document.getElementById('pv-link-text');
                const url = (textEl?.textContent || '').trim() || '__HUB_BACK_URL__/pv';
                if (navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(url)
                        .then(() => showSuccess('Link da pagina de vendas copiado.'))
                        .catch(() => showError('Nao foi possível copiar o link.'));
                } else {
                    showError('Seu navegador nao permite copiar automaticamente. Copie o link manualmente.');
                }
            });

            // Publicar edições da pagina de vendas
            document.getElementById('pv-publicar-btn')?.addEventListener('click', () => {
                publicarPaginaVendasEditada();
            });

            // Copiar link da pagina de vendas
            document.getElementById('pv-link-copy-btn')?.addEventListener('click', () => {
                const input = document.getElementById('pv-link-input');
                if (!input) return;
                const url = input.value || '__HUB_BACK_URL__/pv';

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url)
                        .then(() => showSuccess('Link da pagina de vendas copiado.'))
                        .catch(() => showError('Nao foi possível copiar o link.'));
                } else {
                    input.select();
                    document.execCommand('copy');
                    showSuccess('Link da pagina de vendas copiado.');
                }
            });

            // Criar plano
            document.getElementById('criar-plano-btn').addEventListener('click', () => {
                document.getElementById('criar-plano-modal').style.display = 'flex';
                // Calcular custo de créditos ao abrir o modal
                setTimeout(() => {
                    calcularCustoCreditos('criar-plano-creditos');
                    atualizarResultadoMensagensCriar();
                }, 100);
            });

            // Calcular quantidade de mensagens: expandir/recolher
            const toggleCalcularCriar = document.getElementById('toggle-calcular-mensagens-criar');
            const contentCalcularCriar = document.getElementById('calcular-mensagens-content-criar');
            if (toggleCalcularCriar && contentCalcularCriar) {
                toggleCalcularCriar.addEventListener('click', () => {
                    const expanded = toggleCalcularCriar.getAttribute('aria-expanded') === 'true';
                    toggleCalcularCriar.setAttribute('aria-expanded', !expanded);
                    contentCalcularCriar.hidden = expanded;
                    if (!expanded) atualizarResultadoMensagensCriar();
                });
            }
            document.getElementById('criar-plano-creditos')?.addEventListener('input', atualizarResultadoMensagensCriar);
            document.getElementById('criar-plano-creditos')?.addEventListener('change', atualizarResultadoMensagensCriar);
            document.getElementById('criar-plano-creditos-ilimitado')?.addEventListener('change', atualizarResultadoMensagensCriar);
            document.getElementById('modelo-ia-criar')?.addEventListener('change', atualizarResultadoMensagensCriar);

            const toggleCalcularEditar = document.getElementById('toggle-calcular-mensagens-editar');
            const contentCalcularEditar = document.getElementById('calcular-mensagens-content-editar');
            if (toggleCalcularEditar && contentCalcularEditar) {
                toggleCalcularEditar.addEventListener('click', () => {
                    const expanded = toggleCalcularEditar.getAttribute('aria-expanded') === 'true';
                    toggleCalcularEditar.setAttribute('aria-expanded', !expanded);
                    contentCalcularEditar.hidden = expanded;
                    if (!expanded) atualizarResultadoMensagensEditar();
                });
            }
            document.getElementById('editar-plano-creditos')?.addEventListener('input', atualizarResultadoMensagensEditar);
            document.getElementById('editar-plano-creditos')?.addEventListener('change', atualizarResultadoMensagensEditar);
            document.getElementById('editar-plano-creditos-ilimitado')?.addEventListener('change', atualizarResultadoMensagensEditar);
            document.getElementById('modelo-ia-editar')?.addEventListener('change', atualizarResultadoMensagensEditar);

            // Botao Configurar OpenAI
            document.getElementById('configurar-openai-btn').addEventListener('click', () => {
                document.getElementById('configurar-openai-modal').style.display = 'flex';
                document.getElementById('openai-apikey-input').value = '';
            });

            const personalizacaoSaveBtn = document.querySelector('.personalizacao-save-btn');
            if (personalizacaoSaveBtn) {
                aplicarPreviewPersonalizacaoSidebar();
                personalizacaoSaveBtn.addEventListener('click', async () => {
                    await salvarPersonalizacaoWebhook(personalizacaoSaveBtn);
                });
            }

            const personalizacaoCorInput = document.getElementById('personalizacao-cor-principal');
            const personalizacaoCorPicker = document.getElementById('personalizacao-cor-principal-picker');
            if (personalizacaoCorInput && personalizacaoCorPicker) {
                const syncCorPreview = (fromPicker = false) => {
                    if (fromPicker) {
                        personalizacaoCorInput.value = (personalizacaoCorPicker.value || '').toUpperCase();
                    } else {
                        const cor = normalizarCorHex(personalizacaoCorInput.value || '');
                        if (cor) personalizacaoCorPicker.value = cor;
                    }
                    aplicarPreviewPersonalizacaoSidebar();
                };
                personalizacaoCorInput.addEventListener('input', () => syncCorPreview(false));
                personalizacaoCorInput.addEventListener('change', () => syncCorPreview(false));
                personalizacaoCorPicker.addEventListener('input', () => syncCorPreview(true));
                personalizacaoCorPicker.addEventListener('change', () => syncCorPreview(true));
            }

            const personalizacaoWhatsappInput = document.getElementById('personalizacao-whatsapp');
            if (personalizacaoWhatsappInput) {
                personalizacaoWhatsappInput.addEventListener('input', () => {
                    personalizacaoWhatsappInput.value = (personalizacaoWhatsappInput.value || '').replace(/\D/g, '');
                });
            }

            initPersonalizacaoVideosUrls();
            await carregarVideosPersonalizacao();
            personalizacaoBaseline = getPersonalizacaoState();
            // Sem logo/favicon cadastrados a prévia é a imagem padrão (gerada): não há link para abrir.
            ['personalizacao-logo-link', 'personalizacao-favicon-link'].forEach((id) => {
                const link = document.getElementById(id);
                if (link && !isValidPersonalizacaoMediaUrl(link.getAttribute('href'))) link.style.display = 'none';
            });

            const personalizacaoRoot = document.getElementById('personalizacao-content');
            const logoLink = personalizacaoRoot?.querySelector('.personalizacao-link-discreto');
            const logoPreviewImg = personalizacaoRoot?.querySelector('.personalizacao-logo-preview');
            if (logoLink && typeof MutationObserver !== 'undefined') {
                const observer = new MutationObserver(() => aplicarPreviewLogoSidebar());
                observer.observe(logoLink, { attributes: true, attributeFilter: ['href'] });
            }
            if (logoPreviewImg && typeof MutationObserver !== 'undefined') {
                const observer = new MutationObserver(() => aplicarPreviewLogoSidebar());
                observer.observe(logoPreviewImg, { attributes: true, attributeFilter: ['src'] });
            }

            const logoFileInput = document.getElementById('personalizacao-logo-file');
            const faviconFileInput = document.getElementById('personalizacao-favicon-file');
            const logoUploadBox = document.getElementById('personalizacao-logo-box');
            const faviconUploadBox = document.getElementById('personalizacao-favicon-box');

            logoUploadBox?.addEventListener('click', () => logoFileInput?.click());
            faviconUploadBox?.addEventListener('click', () => faviconFileInput?.click());

            logoFileInput?.addEventListener('change', async (e) => {
                const file = e.target?.files?.[0];
                if (!file) return;
                try {
                    await uploadPersonalizacaoImagem(file, 'logo');
                    showSuccess('Logotipo atualizado. Clique em "Salvar alterações" para publicar.');
                } catch (err) {
                    showError(err?.message || 'Erro ao atualizar logotipo.');
                } finally {
                    logoFileInput.value = '';
                }
            });

            faviconFileInput?.addEventListener('change', async (e) => {
                const file = e.target?.files?.[0];
                if (!file) return;
                try {
                    await uploadPersonalizacaoImagem(file, 'favicon');
                    showSuccess('Favicon atualizado. Clique em "Salvar alterações" para publicar.');
                } catch (err) {
                    showError(err?.message || 'Erro ao atualizar favicon.');
                } finally {
                    faviconFileInput.value = '';
                }
            });

            // Botao Testar API
            document.getElementById('testar-openai-btn').addEventListener('click', async () => {
                await testarOpenAI();
            });

            // Cancelar Configurar OpenAI
            document.getElementById('cancelar-configurar-openai').addEventListener('click', () => {
                document.getElementById('configurar-openai-modal').style.display = 'none';
                document.getElementById('openai-apikey-input').value = '';
            });

            document.getElementById('fechar-configurar-openai-modal')?.addEventListener('click', () => {
                document.getElementById('configurar-openai-modal').style.display = 'none';
                document.getElementById('openai-apikey-input').value = '';
            });

            document.getElementById('configurar-openai-modal')?.addEventListener('click', (e) => {
                if (e.target.id === 'configurar-openai-modal') {
                    document.getElementById('configurar-openai-modal').style.display = 'none';
                    document.getElementById('openai-apikey-input').value = '';
                }
            });

            document.getElementById('configurar-openai-form')?.addEventListener('submit', (e) => {
                e.preventDefault();
            });

            // Botao Inserir Agora do Modal de Aviso
            document.getElementById('inserir-agora-btn').addEventListener('click', () => {
                // Fecha o modal de aviso
                document.getElementById('aviso-openai-modal').style.display = 'none';
                // Abre o modal de configurar APIKEY
                document.getElementById('configurar-openai-modal').style.display = 'flex';
                document.getElementById('openai-apikey-input').value = '';
            });

            // Botao X do Modal de Aviso
            document.getElementById('fechar-aviso-openai-btn').addEventListener('click', () => {
                document.getElementById('aviso-openai-modal').style.display = 'none';
            });

            // Fechar Modal de Aviso ao clicar fora
            document.getElementById('aviso-openai-modal').addEventListener('click', (e) => {
                if (e.target.id === 'aviso-openai-modal') {
                    document.getElementById('aviso-openai-modal').style.display = 'none';
                }
            });

            // Salvar Configurar OpenAI
            document.getElementById('salvar-configurar-openai').addEventListener('click', async () => {
                await salvarOpenAI();
            });

            // Salvar criar cliente
            document.getElementById('salvar-criar-cliente').addEventListener('click', async () => {
                const nome = (document.getElementById('criar-nome').value || '').trim();
                const email = document.getElementById('criar-email').value;
                const senha = document.getElementById('criar-senha').value;
                const telefone = (document.getElementById('criar-telefone').value || '').trim();
                const status = document.getElementById('criar-status').value === 'true';
                const vencimento = document.getElementById('criar-vencimento').value;

                if (!nome) {
                    showError('Indique o nome completo.');
                    return;
                }

                if (!email || !senha || !vencimento) {
                    showError('E-mail, senha e data de expiração são obrigatórios.');
                    return;
                }

                // Validar formato do e-mail
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email.trim())) {
                    showError('Por favor, digite um e-mail válido (ex: usuario@dominio.com).');
                    return;
                }

                const idPlano = document.getElementById('criar-plano').value;
                
                if (!idPlano) {
                    showError('Selecione um plano!');
                    return;
                }

                const dadosUsuario = {
                    nome,
                    email,
                    telefone: telefone || '',
                    senha,
                    dataVencimento: vencimento,
                    status: status ? 'true' : 'false',
                    idPlano: parseInt(idPlano)
                };

                const botao = document.getElementById('salvar-criar-cliente');
                const labelSpan = botao.querySelector('.modal-nc-btn-label');
                const textoOriginal = labelSpan ? labelSpan.textContent.trim() : botao.textContent.trim();
                botao.disabled = true;
                if (labelSpan) labelSpan.textContent = 'Salvando...';
                else botao.textContent = 'Salvando...';

                try {
                    const sucesso = await criarUsuarioAPI(dadosUsuario);
                    
                    if (sucesso) {
                        document.getElementById('criar-cliente-modal').style.display = 'none';
                        // Limpar formulário
                        document.getElementById('criar-cliente-form').reset();
                        showSuccess('Cliente criado com sucesso!');
                    } else {
                        showError('Ocorreu um erro ao criar o cliente');
                    }
                } catch (error) {
                    console.error('Erro ao criar cliente:', error);
                    let msg = error.message || 'Erro desconhecido. Tente novamente.';
                    if (msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('Network request failed')) {
                        msg = 'Erro de conexao. Verifique sua internet e tente novamente.';
                    }
                    showError(msg.startsWith('❌') ? msg : `❌ ${msg}`);
                } finally {
                    botao.disabled = false;
                    if (labelSpan) labelSpan.textContent = textoOriginal;
                    else botao.textContent = textoOriginal;
                }
            });

            // Salvar criar plano
            document.getElementById('salvar-criar-plano').addEventListener('click', async () => {
                const nome = document.getElementById('criar-plano-nome').value;
                const precoInput = document.getElementById('criar-plano-preco').value;
                const preco = parseFloat(precoInput);
                const diasValidadeInput = document.getElementById('criar-plano-dias-validade').value.trim();
                const diasValidade = diasValidadeInput === '' ? 30 : Number(diasValidadeInput);
                
                // Verificar se campos obrigatórios estao preenchidos
                // Permite preço 0, mas nao permite campo vazio ou NaN
                if (!nome || precoInput === '' || isNaN(preco)) {
                    showError('Nome e preço são obrigatórios!');
                    return;
                }
                if (!Number.isInteger(diasValidade) || diasValidade < 1) {
                    showError('Informe um número inteiro de dias maior que zero');
                    return;
                }

                // Obter quantidades (pode ser vazio se ilimitado)
                const conexoesInput = document.getElementById('criar-plano-conexoes');
                const contatosInput = document.getElementById('criar-plano-contatos');
                const disparosInput = document.getElementById('criar-plano-disparos');
                const quadrosCrmInput = document.getElementById('criar-plano-quadros-crm');
                const agentesInput = document.getElementById('criar-plano-agentes');
                const creditosInput = document.getElementById('criar-plano-creditos');
                const usuariosInput = document.getElementById('criar-plano-usuarios');

                // Verificar se checkbox ilimitado está marcado
                const conexoesIlimitado = document.getElementById('criar-plano-conexoes-ilimitado').checked;
                const contatosIlimitado = document.getElementById('criar-plano-contatos-ilimitado').checked;
                const disparosIlimitado = document.getElementById('criar-plano-disparos-ilimitado').checked;
                const quadrosCrmIlimitado = document.getElementById('criar-plano-quadros-crm-ilimitado').checked;
                const agentesIlimitado = document.getElementById('criar-plano-agentes-ilimitado').checked;
                const creditosIlimitado = document.getElementById('criar-plano-creditos-ilimitado').checked;
                const iaChaveClienteCriar = document.getElementById('criar-plano-ia-chave-cliente')?.checked === true;
                const usuariosIlimitado = document.getElementById('criar-plano-usuarios-ilimitado').checked;

                const menuOcultar = [];
                if (document.getElementById('criar-plano-oculta-conexoes')?.checked) menuOcultar.push('conexoes');
                if (document.getElementById('criar-plano-oculta-contatos')?.checked) menuOcultar.push('contatos');
                if (document.getElementById('criar-plano-oculta-disparos')?.checked) {
                    menuOcultar.push('disparos');
                }
                if (document.getElementById('criar-plano-oculta-crm')?.checked) menuOcultar.push('crm');
                if (document.getElementById('criar-plano-oculta-agentes-ia')?.checked) menuOcultar.push('agentes-ia');
                if (document.getElementById('criar-plano-oculta-ajuda')?.checked) menuOcultar.push('ajuda');

                const dadosPlano = {
                    nome,
                    preco,
                    diasValidade,
                    qntConexoes: conexoesIlimitado ? '999999999999' : conexoesInput.value,
                    qntContatos: contatosIlimitado ? '999999999999' : contatosInput.value,
                    qntDisparos: disparosIlimitado ? '999999999999' : disparosInput.value,
                    qntUsuarios: usuariosIlimitado ? '999999999999' : usuariosInput.value,
                    qntQuadrosCrm: quadrosCrmIlimitado ? '999999999999' : quadrosCrmInput.value,
                    qntAgentes: agentesIlimitado ? '999999999999' : agentesInput.value,
                    // Chave do cliente: sem limite de créditos.
                    qntCreditos: iaChaveClienteCriar ? null : (creditosIlimitado ? '999999999999' : creditosInput.value),
                    menu_ocultar: menuOcultar,
                    apiNaoOficial: (document.getElementById('criar-plano-api-nao-oficial')?.value === 'uazapi') ? 'uazapi' : 'evolution',
                    liberarApiOficial: document.getElementById('criar-plano-liberar-api-oficial')?.checked === true,
                    liberarEmail: document.getElementById('criar-plano-liberar-email')?.checked === true,
                    iaChaveCliente: iaChaveClienteCriar
                };

                // Desabilitar botao durante requisição
                const botao = document.getElementById('salvar-criar-plano');
                const labelSpan = botao.querySelector('.modal-np-btn-label');
                const textoOriginal = labelSpan ? labelSpan.textContent : botao.textContent;
                botao.disabled = true;
                if (labelSpan) labelSpan.textContent = 'Salvando...';
                else botao.textContent = 'Salvando...';

                try {
                    const sucesso = await criarPlanoAPI(dadosPlano);
                    
                    if (sucesso) {
                        document.getElementById('criar-plano-modal').style.display = 'none';
                        // Re-habilitar todos os inputs e desmarcar ilimitados
                        const criarIds = ['criar-plano-conexoes', 'criar-plano-contatos', 'criar-plano-disparos', 'criar-plano-usuarios', 'criar-plano-quadros-crm', 'criar-plano-agentes', 'criar-plano-creditos'];
                        const criarDefaults = { 'criar-plano-conexoes': '1', 'criar-plano-contatos': '1000', 'criar-plano-disparos': '5000', 'criar-plano-usuarios': '1', 'criar-plano-quadros-crm': '1', 'criar-plano-agentes': '1', 'criar-plano-creditos': '1000' };
                        criarIds.forEach(id => {
                            const el = document.getElementById(id);
                            if (el) { el.disabled = false; el.value = criarDefaults[id] || ''; }
                        });
                        ['criar-plano-conexoes-ilimitado', 'criar-plano-contatos-ilimitado', 'criar-plano-disparos-ilimitado', 'criar-plano-usuarios-ilimitado', 'criar-plano-quadros-crm-ilimitado', 'criar-plano-agentes-ilimitado', 'criar-plano-creditos-ilimitado', 'criar-plano-oculta-conexoes', 'criar-plano-oculta-contatos', 'criar-plano-oculta-disparos', 'criar-plano-oculta-crm', 'criar-plano-oculta-agentes-ia', 'criar-plano-oculta-ajuda'].forEach(id => {
                            const cb = document.getElementById(id);
                            if (cb) cb.checked = false;
                        });
                        document.getElementById('criar-plano-nome').value = '';
                        document.getElementById('criar-plano-preco').value = '';
                        document.getElementById('criar-plano-dias-validade').value = '30';
                        document.getElementById('custo-creditos-criar').textContent = '';
                        const tglCalc = document.getElementById('toggle-calcular-mensagens-criar');
                        const cntCalc = document.getElementById('calcular-mensagens-content-criar');
                        if (tglCalc) tglCalc.setAttribute('aria-expanded', 'false');
                        if (cntCalc) cntCalc.hidden = true;
                        showSuccess('Plano criado com sucesso!');
                    } else {
                        showError('Ocorreu um erro');
                    }
                } catch (error) {
                    console.error('Erro ao criar plano:', error);
                    showError('Ocorreu um erro');
                } finally {
                    // Restaurar botao
                    botao.disabled = false;
                    if (labelSpan) labelSpan.textContent = textoOriginal;
                    else botao.textContent = textoOriginal;
                }
            });

            // Salvar adicionar plano
            document.getElementById('salvar-adicionar-plano').addEventListener('click', async () => {
                const contaId = document.getElementById('adicionar-plano-user-id').value;
                const idPlano = document.getElementById('adicionar-plano-select').value;

                if (!contaId) {
                    showError('Ocorreu um erro');
                    return;
                }

                if (!idPlano) {
                    showError('Selecione um plano!');
                    return;
                }

                // Garantir que contaId seja uma string
                const userIdString = String(contaId);

                // Desabilitar botao durante requisição
                const botao = document.getElementById('salvar-adicionar-plano');
                const textoOriginal = botao.textContent;
                botao.disabled = true;
                botao.textContent = 'Adicionando...';

                try {
                    const sucesso = await atualizarPlanoCliente(userIdString, parseInt(idPlano));
                    
                    if (sucesso) {
                        document.getElementById('adicionar-plano-modal').style.display = 'none';
                        showSuccess('Plano adicionado com sucesso!');
                    } else {
                        showError('Ocorreu um erro');
                    }
                } catch (error) {
                    console.error('Erro ao adicionar plano:', error);
                    showError('Ocorreu um erro');
                } finally {
                    // Restaurar botao
                    botao.disabled = false;
                    botao.textContent = textoOriginal;
                }
            });

            // Salvar editar cliente
            document.getElementById('salvar-editar-cliente').addEventListener('click', async () => {
                const idRaw = document.getElementById('editar-cliente-id').value;
                const idString = String(idRaw);
                const cliente = clientes.find(c => String(c.id) === idString);
                
                if (!cliente) {
                    showError('Cliente nao encontrado');
                    return;
                }
                
                const nome = (document.getElementById('editar-nome').value || '').trim();
                const telefone = (document.getElementById('editar-telefone').value || '').trim();
                const status = document.getElementById('editar-status').value === 'true';
                const vencimento = document.getElementById('editar-vencimento').value || null;

                if (!nome) {
                    showError('Indique o nome completo.');
                    return;
                }
                if (!vencimento) {
                    showError('Indique a data de expiração.');
                    return;
                }
                
                // Preparar dados para envio
                const dadosCliente = {
                    nome: nome,
                    telefone: telefone,
                    status: status,
                    dataVencimento: vencimento
                };
                
                // Desabilitar botao durante requisição
                const botao = document.getElementById('salvar-editar-cliente');
                const labelSpanEc = botao.querySelector('.modal-nc-btn-label');
                const textoOriginalEc = labelSpanEc ? labelSpanEc.textContent.trim() : botao.textContent.trim();
                botao.disabled = true;
                if (labelSpanEc) labelSpanEc.textContent = 'Salvando...';
                else botao.textContent = 'Salvando...';
                
                try {
                    const sucesso = await atualizarClienteAPI(idString, dadosCliente);
                    
                    if (sucesso) {
                        document.getElementById('editar-cliente-modal').style.display = 'none';
                        showSuccess('Cliente atualizado com sucesso!');
                    } else {
                        showError('Erro ao atualizar cliente');
                    }
                } catch (error) {
                    console.error('Erro ao atualizar cliente:', error);
                    showError('Erro ao atualizar cliente');
                } finally {
                    botao.disabled = false;
                    if (labelSpanEc) labelSpanEc.textContent = textoOriginalEc;
                    else botao.textContent = textoOriginalEc;
                }
            });

            // Salvar editar plano
            document.getElementById('salvar-editar-plano').addEventListener('click', async () => {
                const id = parseInt(document.getElementById('editar-plano-id').value);
                const nome = document.getElementById('editar-plano-nome').value;
                const precoInput = document.getElementById('editar-plano-preco').value;
                const preco = parseFloat(precoInput);
                const diasValidadeInput = document.getElementById('editar-plano-dias-validade').value.trim();
                const diasValidade = diasValidadeInput === '' ? 30 : Number(diasValidadeInput);
                
                // Verificar se os campos ilimitados estao marcados
                const conexoesIlimitadas = document.getElementById('editar-plano-conexoes-ilimitado').checked;
                const contatosIlimitados = document.getElementById('editar-plano-contatos-ilimitado').checked;
                const disparosIlimitados = document.getElementById('editar-plano-disparos-ilimitado').checked;
                const quadrosCrmIlimitados = document.getElementById('editar-plano-quadros-crm-ilimitado').checked;
                const agentesIlimitados = document.getElementById('editar-plano-agentes-ilimitado').checked;
                const creditosIlimitados = document.getElementById('editar-plano-creditos-ilimitado').checked;
                const iaChaveClienteEditar = document.getElementById('editar-plano-ia-chave-cliente')?.checked === true;
                const usuariosIlimitados = document.getElementById('editar-plano-usuarios-ilimitado').checked;
                
                const qntConexoes = conexoesIlimitadas ? '999999999999' : parseInt(document.getElementById('editar-plano-conexoes').value);
                const qntContatos = contatosIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-contatos').value);
                const qntDisparos = disparosIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-disparos').value);
                const qntUsuarios = usuariosIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-usuarios').value);
                const qntQuadrosCrm = quadrosCrmIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-quadros-crm').value);
                const qntAgentes = agentesIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-agentes').value);
                // Chave do cliente: sem limite de créditos.
                const qntCreditos = iaChaveClienteEditar ? null : (creditosIlimitados ? '999999999999' : parseInt(document.getElementById('editar-plano-creditos').value));

                // Permite preço 0, mas nao permite campo vazio ou NaN
                if (!nome || precoInput === '' || isNaN(preco)) {
                    showError('Por favor, preencha nome e preço');
                    return;
                }
                if (!Number.isInteger(diasValidade) || diasValidade < 1) {
                    showError('Informe um número inteiro de dias maior que zero');
                    return;
                }

                if (!conexoesIlimitadas && !document.getElementById('editar-plano-conexoes').value) {
                    showError('Por favor, preencha a quantidade de conexoes');
                    return;
                }


                if (!contatosIlimitados && !document.getElementById('editar-plano-contatos').value) {
                    showError('Por favor, preencha a quantidade de contatos');
                    return;
                }

                if (!disparosIlimitados && !document.getElementById('editar-plano-disparos').value) {
                    showError('Por favor, preencha a quantidade de disparos');
                    return;
                }
                if (!usuariosIlimitados && !document.getElementById('editar-plano-usuarios').value) {
                    showError('Por favor, preencha a quantidade de usuarios');
                    return;
                }

                if (!quadrosCrmIlimitados && !document.getElementById('editar-plano-quadros-crm').value) {
                    showError('Por favor, preencha a quantidade de quadros de CRM');
                    return;
                }

                if (!agentesIlimitados && !document.getElementById('editar-plano-agentes').value) {
                    showError('Por favor, preencha a quantidade de agentes');
                    return;
                }

                if (!iaChaveClienteEditar && !creditosIlimitados && !document.getElementById('editar-plano-creditos').value) {
                    showError('Por favor, preencha a quantidade de créditos');
                    return;
                }

                const menuOcultar = [];
                if (document.getElementById('editar-plano-oculta-conexoes')?.checked) menuOcultar.push('conexoes');
                if (document.getElementById('editar-plano-oculta-contatos')?.checked) menuOcultar.push('contatos');
                if (document.getElementById('editar-plano-oculta-disparos')?.checked) {
                    menuOcultar.push('disparos');
                }
                if (document.getElementById('editar-plano-oculta-crm')?.checked) menuOcultar.push('crm');
                if (document.getElementById('editar-plano-oculta-agentes-ia')?.checked) menuOcultar.push('agentes-ia');
                if (document.getElementById('editar-plano-oculta-ajuda')?.checked) menuOcultar.push('ajuda');

                const dadosPlano = {
                    idPlano: id,
                    nome: nome,
                    preco: preco,
                    diasValidade: diasValidade,
                    qntConexoes: qntConexoes,
                    qntContatos: qntContatos,
                    qntDisparos: qntDisparos,
                    qntUsuarios: qntUsuarios,
                    qntQuadrosCrm: qntQuadrosCrm,
                    qntAgentes: qntAgentes,
                    qntCreditos: qntCreditos,
                    menu_ocultar: menuOcultar,
                    apiNaoOficial: (document.getElementById('editar-plano-api-nao-oficial')?.value === 'uazapi') ? 'uazapi' : 'evolution',
                    liberarApiOficial: document.getElementById('editar-plano-liberar-api-oficial')?.checked === true,
                    liberarEmail: document.getElementById('editar-plano-liberar-email')?.checked === true,
                    iaChaveCliente: iaChaveClienteEditar
                };

                const botao = document.getElementById('salvar-editar-plano');
                const labelSpanEd = botao.querySelector('.modal-np-btn-label');
                const textoOriginalEd = labelSpanEd ? labelSpanEd.textContent : botao.textContent;
                botao.disabled = true;
                if (labelSpanEd) labelSpanEd.textContent = 'Salvando...';
                else botao.textContent = 'Salvando...';

                try {
                    const sucesso = await editarPlanoAPI(dadosPlano);
                    
                    if (sucesso) {
                        document.getElementById('editar-plano-modal').style.display = 'none';
                        const tglEd = document.getElementById('toggle-calcular-mensagens-editar');
                        const cntEd = document.getElementById('calcular-mensagens-content-editar');
                        if (tglEd) tglEd.setAttribute('aria-expanded', 'false');
                        if (cntEd) cntEd.hidden = true;
                        const resEd = document.getElementById('resultado-mensagens-editar');
                        if (resEd) resEd.textContent = '';
                        showSuccess('Plano editado com sucesso!');
                    } else {
                        showError('Ocorreu um erro');
                    }
                } catch (error) {
                    console.error('Erro ao editar plano:', error);
                    showError('Ocorreu um erro');
                } finally {
                    botao.disabled = false;
                    if (labelSpanEd) labelSpanEd.textContent = textoOriginalEd;
                    else botao.textContent = textoOriginalEd;
                }
            });

            // Salvar mudar plano
            document.getElementById('salvar-mudar-plano').addEventListener('click', async () => {
                const clienteId = document.getElementById('mudar-plano-cliente-id').value;
                const novoPlanoId = parseInt(document.getElementById('novo-plano').value);
                
                if (!novoPlanoId) {
                    showError('Selecione um plano!');
                    return;
                }

                const botaoMp = document.getElementById('salvar-mudar-plano');
                const labelMp = botaoMp.querySelector('.modal-nc-btn-label');
                const textoOrigMp = labelMp ? labelMp.textContent.trim() : botaoMp.textContent.trim();
                botaoMp.disabled = true;
                if (labelMp) labelMp.textContent = 'Aplicando...';
                else botaoMp.textContent = 'Aplicando...';
                
                try {
                    const success = await atualizarPlanoCliente(clienteId, novoPlanoId);
                    if (success) {
                        showSuccess('Plano alterado com sucesso!');
                        document.getElementById('mudar-plano-modal').style.display = 'none';
                    } else {
                        showError('Ocorreu um erro');
                    }
                } catch (error) {
                    console.error('Erro ao alterar plano:', error);
                    showError('Ocorreu um erro');
                } finally {
                    botaoMp.disabled = false;
                    if (labelMp) labelMp.textContent = textoOrigMp;
                    else botaoMp.textContent = textoOrigMp;
                }
            });

            // Cancelar exclusão
            document.getElementById('cancelar-exclusao').addEventListener('click', () => {
                document.getElementById('confirmar-exclusao-modal').style.display = 'none';
            });

            // Fechar menus de ações ao clicar fora
            // Event listener global para fechar menus quando clicar fora (baseado no historico-disparos.html)
            document.addEventListener('click', function(event) {
                if (!event.target.closest('.actions-menu') && !event.target.closest('.actions-dropdown')) {
                    document.querySelectorAll('.actions-dropdown').forEach((dropdown) => {
                        dropdown.classList.remove('show');
                        clearClientesActionsDropdownLayout(dropdown);
                    });
                    document.querySelectorAll('#clientes-table-body tr.clientes-row-actions-open').forEach((tr) => {
                        tr.classList.remove('clientes-row-actions-open');
                    });
                }
            });

            document.querySelector('.main-content')?.addEventListener('scroll', closeAllClientesActionDropdowns, { passive: true });
            window.addEventListener('scroll', closeAllClientesActionDropdowns, { passive: true });
            window.addEventListener('resize', closeAllClientesActionDropdowns);
            
            // Event listeners para filtros de clientes (lista gemini)
            document.getElementById('search-clientes')?.addEventListener('input', filtrarClientes);
            document.getElementById('filter-status')?.addEventListener('change', filtrarClientes);
            document.getElementById('filter-plano')?.addEventListener('change', filtrarClientes);
            document.getElementById('search-planos')?.addEventListener('input', filtrarPlanos);
            document.getElementById('filter-planos-preco')?.addEventListener('change', filtrarPlanos);
            document.getElementById('filter-planos-contas')?.addEventListener('change', filtrarPlanos);
            document.getElementById('clientes-select-all')?.addEventListener('change', function () {
                document.querySelectorAll('#clientes-table-body .clientes-row-cb').forEach((cb) => {
                    cb.checked = this.checked;
                });
                updateClientesBulkBar();
            });
            document.getElementById('clientes-table-body')?.addEventListener('click', function (e) {
                const btn = e.target.closest('.clientes-add-plan');
                if (btn && btn.getAttribute('data-add-plan')) {
                    e.preventDefault();
                    adicionarPlanoCliente(btn.getAttribute('data-add-plan'));
                }
            });
            document.getElementById('clientes-export-csv')?.addEventListener('click', exportClientesCSV);
            document.getElementById('clientes-bulk-plano')?.addEventListener('click', () => {
                const ids = [...document.querySelectorAll('#clientes-table-body .clientes-row-cb:checked')].map((cb) => cb.value);
                if (ids.length === 1) mudarPlanoCliente(ids[0]);
                else showError('Selecione exatamente um cliente.');
            });

            // Inicializar: dark mode
            initDarkMode();

            // Verificar se usuário é super_admin; se nao for, redirecionar para dashboard
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session || !session.user) {
                    window.location.replace('__HUB_BACK_URL__/login');
                    return;
                }
                const { data: usuarioData } = await supabase.from('SAAS_Usuarios').select('super_admin').eq('auth_user_id', session.user.id).limit(1);
                const isSuperAdmin = usuarioData && usuarioData.length > 0 && usuarioData[0].super_admin === true;
                if (!isSuperAdmin) {
                    window.location.replace('__HUB_BACK_URL__/dashboard');
                    return;
                }
            } catch (e) {
                window.location.replace('__HUB_BACK_URL__/login');
                return;
            }

            // Carrega em paralelo (antes era um depois do outro). Cada função já
            // atualiza a própria aba quando termina, então quem trocou de aba no meio
            // do carregamento vê os dados chegarem ali.
            carregarVersao();
            // #personalizacao: primeiro acesso do super admin (vem do login) abre direto na Personalização.
            if (location.hash === '#personalizacao') {
                switchTab('personalizacao');
                try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
                showToast('Bem-vindo! Comece personalizando o nome, a cor, a logo e o favicon do seu sistema.', 'info');
            }
            // #atualizacoes: vem do cartão "Nova versão disponível" das telas.
            if (location.hash === '#atualizacoes') {
                switchTab('atualizacoes');
                try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            } else {
                carregarAtualizacoes();
            }
            window.addEventListener('hashchange', function () {
                if (location.hash !== '#atualizacoes') return;
                switchTab('atualizacoes');
                try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
            });
            verificarConfigOpenAIAoCarregar();
            await Promise.all([fetchPlanos(), fetchContas(), loadEmailsData()]);
            // Só volta para o Dashboard se o usuário ainda estiver nele (antes forçava a
            // volta mesmo que ele já tivesse clicado em outra aba durante o carregamento).
            if (document.getElementById('dashboard-tab')?.classList.contains('active')) {
                switchTab('dashboard');
            }

            // Sidebar: expandir/recolher no hover (igual agente-ia)
            (function() {
                var sidebarCollapseTimer = null;
                var SIDEBAR_EDGE = 70;
                var SIDEBAR_EXPANDED_WIDTH = 250;
                var COLLAPSE_DELAY_MS = 120;
                document.addEventListener('mousemove', function(e) {
                    if (window.matchMedia('(max-width: 768px)').matches) return;
                    var sidebar = document.getElementById('sidebar');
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
        });

        // ===== FUNÇÕES MOBILE =====
        function toggleMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            sidebar.classList.toggle('mobile-open');
            overlay.classList.toggle('active');
        }

        function closeMobileMenu() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            sidebar.classList.remove('mobile-open');
            overlay.classList.remove('active');
        }

        window.toggleMobileMenu = toggleMobileMenu;
        window.closeMobileMenu = closeMobileMenu;

        // ===== DARK MODE / LIGHT MODE =====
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
            const dashContent = document.getElementById('dashboard-content');
            if (dashContent && dashContent.classList.contains('active') && typeof loadDashboardData === 'function') {
                setTimeout(function () {
                    loadDashboardData();
                }, 100);
            }
        }

        // getCookie: web/nucleo/cookies.js

        // setCookie: web/nucleo/cookies.js
