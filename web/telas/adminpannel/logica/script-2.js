/**
 * Editor de instruções com ações + HTTP multi-item para modelos de agente (admin.html)
 */
(function () {
    'use strict';

    const MDL_PROMPT_ACAO_LABELS = {
        'enviar-midia': 'Enviar mídia',
        'adicionar-etiqueta': 'Adicionar etiqueta',
        'remover-etiqueta': 'Remover etiqueta',
        'campo-personalizado': 'Campo personalizado',
        'transferir-atendente': 'Transferir atendente',
        'notificar-humano': 'Notificar humano',
        'transferir-setor': 'Transferir setor',
        'transferir-agente-ia': 'Transferir agente IA',
        'crm': 'CRM',
        'crm-mover': 'CRM',
        'crm-preencher': 'CRM',
        'ferramenta-http': 'Ferramenta HTTP'
    };

    const MDL_CRM_ACAO_MODOS = {
        criar: { label: 'Criar card', icon: 'fa-plus-circle', hint: 'Novo card' },
        mover: { label: 'Mover card', icon: 'fa-arrow-right-arrow-left', hint: 'Muda etapa' },
        preencher: { label: 'Preencher', icon: 'fa-pen-to-square', hint: 'Atualiza card' }
    };

    function mdlNormalizarTipoAcaoCrm(tipo, dados) {
        const d = Object.assign({}, dados || {});
        if (tipo === 'crm') return { tipo: 'crm', dados: d };
        if (tipo === 'crm-mover') { d.modo = d.modo || 'mover'; return { tipo: 'crm', dados: d }; }
        if (tipo === 'crm-preencher') { d.modo = d.modo || 'preencher'; return { tipo: 'crm', dados: d }; }
        return null;
    }

    function mdlMontarHtmlPreencherCrm(d) {
        let html = '<div class="crm-acao-preencher-panel"><p class="crm-acao-preencher-panel-title">O que preencher com IA</p>';
        html += '<label style="display:flex;gap:8px;margin-bottom:8px;align-items:center"><input type="checkbox" id="mdlModalAcaoCrmObs"' + (d.observacoes ? ' checked' : '') + ' onchange="mdlAtualizarModalAcaoCrm()"> Observações</label>';
        html += '<div id="mdlModalAcaoCrmObsWrap" hidden><div class="mdl-ft-field"><label class="mdl-ft-label" for="mdlModalAcaoCrmObsInstrucao">Instrução observações</label>';
        html += '<textarea id="mdlModalAcaoCrmObsInstrucao" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="2" placeholder="Ex.: Resuma a conversa">' + mdlEsc(d.instrucaoObservacoes || '') + '</textarea></div></div>';
        html += '<label style="display:flex;gap:8px;margin-bottom:8px;align-items:center"><input type="checkbox" id="mdlModalAcaoCrmValor"' + (d.valor ? ' checked' : '') + ' onchange="mdlAtualizarModalAcaoCrm()"> Valor</label>';
        html += '<div id="mdlModalAcaoCrmValorWrap" hidden><div class="mdl-ft-field"><label class="mdl-ft-label" for="mdlModalAcaoCrmValorInstrucao">Instrução valor</label>';
        html += '<textarea id="mdlModalAcaoCrmValorInstrucao" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="2">' + mdlEsc(d.instrucaoValor || '') + '</textarea></div></div>';
        html += '<label style="display:flex;gap:8px;margin-bottom:8px;align-items:center"><input type="checkbox" id="mdlModalAcaoCrmTarefa"' + (d.tarefa ? ' checked' : '') + ' onchange="mdlAtualizarModalAcaoCrm()"> Tarefa</label>';
        html += '<div id="mdlModalAcaoCrmTarefaWrap" hidden><div class="mdl-ft-field"><label class="mdl-ft-label" for="mdlModalAcaoCrmTarefaInstrucao">Instrução tarefa</label>';
        html += '<textarea id="mdlModalAcaoCrmTarefaInstrucao" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="2">' + mdlEsc(d.instrucaoTarefa || '') + '</textarea></div>';
        html += '<div class="mdl-ft-field"><label class="mdl-ft-label" for="mdlModalAcaoCrmTarefaDataInstrucao">Instrução data</label>';
        html += '<input type="text" id="mdlModalAcaoCrmTarefaDataInstrucao" class="modal-nc-input" placeholder="Ex.: Amanhã 10h" value="' + mdlEsc(d.instrucaoTarefaData || '') + '"></div></div></div>';
        return html;
    }

    function mdlMontarHtmlModalAcaoCrm(d) {
        const modo = d.modo || 'criar';
        let html = '<div class="crm-acao-modo-grid" role="radiogroup">';
        Object.keys(MDL_CRM_ACAO_MODOS).forEach(function (key) {
            const m = MDL_CRM_ACAO_MODOS[key];
            html += '<button type="button" class="crm-acao-modo-card' + (modo === key ? ' is-selected' : '') + '" data-crm-modo="' + key + '" onclick="mdlSelecionarModoAcaoCrm(\'' + key + '\')">';
            html += '<i class="fa-solid ' + m.icon + '"></i><strong>' + m.label + '</strong><span>' + m.hint + '</span></button>';
        });
        html += '</div><input type="hidden" id="mdlModalAcaoCrmModo" value="' + mdlEsc(modo) + '">';
        html += '<div class="mdl-ft-field"><label class="mdl-ft-label" for="mdlModalAcaoQuadroNome">Nome do quadro</label>';
        html += '<input type="text" id="mdlModalAcaoQuadroNome" class="modal-nc-input" placeholder="Ex.: Funil Vendas" value="' + mdlEsc(d.quadroNome || '') + '"></div>';
        html += '<div id="mdlModalAcaoCrmEtapaWrap" class="mdl-ft-field"><label class="mdl-ft-label" id="mdlModalAcaoCrmEtapaLabel" for="mdlModalAcaoEtapaNome">Etapa inicial</label>';
        html += '<input type="text" id="mdlModalAcaoEtapaNome" class="modal-nc-input" placeholder="Ex.: Novo lead" value="' + mdlEsc(d.etapaNome || '') + '"></div>';
        html += '<p class="mdl-ft-hint">Cliente vincula quadro e etapa na conta dele.</p>';
        html += '<div id="mdlModalAcaoCrmPreencherWrap">' + mdlMontarHtmlPreencherCrm(d) + '</div>';
        return html;
    }

    window.mdlSelecionarModoAcaoCrm = function (modo) {
        const input = document.getElementById('mdlModalAcaoCrmModo');
        if (input) input.value = modo;
        document.querySelectorAll('#mdlModalPromptAcaoBody .crm-acao-modo-card').forEach(function (btn) {
            btn.classList.toggle('is-selected', btn.getAttribute('data-crm-modo') === modo);
        });
        mdlAtualizarModalAcaoCrm();
    };

    function mdlAtualizarModalAcaoCrm() {
        const modo = document.getElementById('mdlModalAcaoCrmModo')?.value || 'criar';
        const etapaWrap = document.getElementById('mdlModalAcaoCrmEtapaWrap');
        const etapaLabel = document.getElementById('mdlModalAcaoCrmEtapaLabel');
        const preencherWrap = document.getElementById('mdlModalAcaoCrmPreencherWrap');
        if (etapaWrap) etapaWrap.hidden = modo === 'preencher';
        if (etapaLabel) etapaLabel.textContent = modo === 'mover' ? 'Etapa destino' : 'Etapa inicial';
        if (preencherWrap) preencherWrap.hidden = !(modo === 'criar' || modo === 'preencher');
        [['mdlModalAcaoCrmObs', 'mdlModalAcaoCrmObsWrap'], ['mdlModalAcaoCrmValor', 'mdlModalAcaoCrmValorWrap'], ['mdlModalAcaoCrmTarefa', 'mdlModalAcaoCrmTarefaWrap']].forEach(function (pair) {
            const chk = document.getElementById(pair[0]);
            const wrap = document.getElementById(pair[1]);
            if (chk && wrap) wrap.hidden = !chk.checked;
        });
    }
    window.mdlAtualizarModalAcaoCrm = mdlAtualizarModalAcaoCrm;

    function mdlMontarLabelAcaoCrm(dados) {
        const modo = dados.modo || 'criar';
        const modoLabels = { criar: 'Criar', mover: 'Mover', preencher: 'Preencher' };
        let label = 'CRM: ' + (modoLabels[modo] || modo);
        if (dados.quadroNome) label += ' · ' + dados.quadroNome;
        if ((modo === 'mover' || modo === 'criar') && dados.etapaNome) {
            label += modo === 'mover' ? ' → ' + dados.etapaNome : ' · ' + dados.etapaNome;
        }
        if (modo === 'criar' || modo === 'preencher') {
            const p = [];
            if (dados.observacoes) p.push('obs');
            if (dados.valor) p.push('valor');
            if (dados.tarefa) p.push('tarefa');
            if (p.length) label += ' · ' + p.join(', ');
        }
        return label;
    }

    function mdlAbrirModalAcaoCrm(dadosPreset) {
        mdlPromptAcaoPendente = { tipo: 'crm', dados: dadosPreset || {} };
        const titulo = document.getElementById('mdlModalPromptAcaoTitulo');
        const body = document.getElementById('mdlModalPromptAcaoBody');
        if (titulo) titulo.textContent = 'Ação CRM';
        if (!body) return;
        const d = dadosPreset || {};
        if (!d.modo) d.modo = 'criar';
        body.innerHTML = mdlMontarHtmlModalAcaoCrm(d);
        mdlAtualizarModalAcaoCrm();
        const modal = document.getElementById('mdlModalPromptAcao');
        if (modal) modal.style.display = 'flex';
    }

    let mdlPromptAcaoPendente = null;
    let mdlPromptAcaoDropRange = null;

    function mdlEsc(s) {
        return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    }
    function mdlEscAttr(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    }
    function mdlTruncarLabel(texto, limite) {
        const t = String(texto || '');
        const max = limite == null ? 20 : limite;
        return t.length <= max ? t : t.slice(0, max) + '…';
    }

    function mdlHtmlParaMarkdown(html) {
        if (!html) return '';
        const temp = document.createElement('div');
        temp.innerHTML = html;
        function walk(el) {
            if (el.nodeType === Node.TEXT_NODE) return el.textContent || '';
            if (el.nodeType !== Node.ELEMENT_NODE) return '';
            const tag = el.tagName.toLowerCase();
            const kids = Array.from(el.childNodes).map(walk).join('');
            if (tag === 'span' && el.classList && el.classList.contains('prompt-acao-chip')) {
                const raw = el.getAttribute('data-acao');
                if (raw) return '[[acao:' + raw + ']]';
            }
            if (tag === 'br') return '\n';
            if (tag === 'div' || tag === 'p') return kids.trim() ? kids + '\n' : '\n';
            if (tag === 'strong' || tag === 'b') return '**' + kids.trim() + '**';
            return kids;
        }
        return Array.from(temp.childNodes).map(walk).join('').replace(/\n{3,}/g, '\n\n').trim();
    }

    function mdlConverterChipsAcaoHtmlParaMarkdown(texto) {
        let t = String(texto || '');
        if (t.includes('&lt;span') || (t.includes('&quot;') && t.includes('prompt-acao-chip'))) {
            const el = document.createElement('textarea');
            el.innerHTML = t;
            t = el.value;
        }
        const chipRe = /<span\b[^>]*\bclass="[^"]*\bprompt-acao-chip\b[^"]*"[^>]*\bdata-acao=(['"])((?:\\.|(?!\1).)*)\1[^>]*>[\s\S]*?<\/span>/gi;
        return t.replace(chipRe, function (_, _q, data) {
            const decoded = data.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
            return '[[acao:' + decoded + ']]';
        });
    }

    function mdlNormalizarInstrucoesParaTexto(instrucoes) {
        if (!instrucoes) return '';
        let texto = String(instrucoes);
        if (texto.includes('prompt-acao-chip')) {
            texto = mdlConverterChipsAcaoHtmlParaMarkdown(texto);
        }
        if (texto.includes('<')) {
            texto = mdlHtmlParaMarkdown(texto);
        }
        return texto;
    }

    function mdlMarkdownParaHTMLComTags(md) {
        if (!md) return '';
        let text = String(md);
        text = text.replace(/\[\[acao:([\s\S]*?)\]\]/g, function (_, json) {
            try {
                const parsed = JSON.parse(json);
                const label = mdlMontarLabelAcaoChip(parsed.tipo, parsed.dados || {});
                const vis = parsed.tipo === 'ferramenta-http' ? mdlTruncarLabel(label) : label;
                const cls = parsed.tipo === 'ferramenta-http' ? 'prompt-acao-chip prompt-acao-chip--http' : 'prompt-acao-chip';
                const title = parsed.tipo === 'ferramenta-http' ? ' title="' + mdlEscAttr(label) + '"' : '';
                return '<span class="' + cls + '" contenteditable="false"' + title + ' data-acao="' + mdlEsc(json) + '">' +
                    mdlEsc(vis) + '<button type="button" class="prompt-acao-chip-remove" onclick="mdlRemoverAcaoChip(this)">&times;</button></span>';
            } catch (e) { return ''; }
        });
        return text.replace(/\n/g, '<br>');
    }

    window.mdlObterTextoInstrucoesEditor = function () {
        const ed = document.getElementById('mdlInstrucoesEditor');
        if (!ed) return '';
        return mdlHtmlParaMarkdown(ed.innerHTML || '');
    };

    window.mdlDefinirConteudoInstrucoesEditor = function (conteudo) {
        const ed = document.getElementById('mdlInstrucoesEditor');
        if (!ed) return;
        const texto = mdlNormalizarInstrucoesParaTexto(conteudo);
        ed.innerHTML = mdlMarkdownParaHTMLComTags(texto);
        mdlSyncPromptPlaceholder();
    };

    window.mdlLimparInstrucoesEditor = function () {
        const ed = document.getElementById('mdlInstrucoesEditor');
        if (ed) ed.innerHTML = '';
        mdlSyncPromptPlaceholder();
    };

    function mdlSyncPromptPlaceholder() {
        const ed = document.getElementById('mdlInstrucoesEditor');
        const ph = document.getElementById('mdlPromptPlaceholder');
        if (!ed || !ph) return;
        const has = mdlObterTextoInstrucoesEditor().trim().length > 0 || !!ed.querySelector('.prompt-acao-chip');
        ph.classList.toggle('hidden', has);
    }

    function mdlInserirHtmlNoCursor(editor, html) {
        if (!editor) return;
        editor.focus();
        const sel = window.getSelection();
        let range;
        if (sel && sel.rangeCount > 0) {
            range = sel.getRangeAt(0);
            if (!editor.contains(range.commonAncestorContainer)) {
                range = document.createRange();
                range.selectNodeContents(editor);
                range.collapse(false);
            }
        } else {
            range = document.createRange();
            range.selectNodeContents(editor);
            range.collapse(false);
        }
        range.deleteContents();
        const temp = document.createElement('div');
        temp.innerHTML = html;
        const frag = document.createDocumentFragment();
        let last = null;
        while (temp.firstChild) { last = temp.firstChild; frag.appendChild(last); }
        range.insertNode(frag);
        if (last) {
            range = document.createRange();
            range.setStartAfter(last);
            range.collapse(true);
            const sp = document.createTextNode(' ');
            range.insertNode(sp);
            range.setStartAfter(sp);
            range.collapse(true);
        }
        if (sel) { sel.removeAllRanges(); sel.addRange(range); }
    }

    window.mdlMontarLabelAcaoChip = function (tipo, dados) {
        const base = MDL_PROMPT_ACAO_LABELS[tipo] || tipo;
        const d = dados || {};
        if (tipo === 'ferramenta-http') {
            const idx = d.httpIndex != null ? parseInt(d.httpIndex, 10) : NaN;
            if (!isNaN(idx)) return mdlObterResumoHttpRequisicao(idx);
            if (d.method && d.url) return d.method + ' - ' + d.url;
        }
        if (d.etiquetaNome) return base + ': ' + d.etiquetaNome;
        if (d.campoNome) return base + ': ' + d.campoNome;
        if (d.setorNome) return base + ': ' + d.setorNome;
        if (d.agenteNome) return base + ': ' + d.agenteNome;
        if (tipo === 'transferir-atendente') {
            return d.atendenteModo === 'especifico' && d.atendenteNome ? base + ': ' + d.atendenteNome : base + ': aleatório';
        }
        if (tipo === 'crm' || tipo === 'crm-mover' || tipo === 'crm-preencher') {
            const dd = Object.assign({}, d);
            if (!dd.modo) {
                if (tipo === 'crm-mover') dd.modo = 'mover';
                else if (tipo === 'crm-preencher') dd.modo = 'preencher';
                else dd.modo = 'criar';
            }
            return mdlMontarLabelAcaoCrm(dd);
        }
        if (d.mensagem && tipo === 'notificar-humano') return base;
        return base;
    };

    window.mdlInserirAcaoChipNoEditor = function (config) {
        const editor = document.getElementById('mdlInstrucoesEditor');
        if (!editor) return;
        const payload = JSON.stringify({ tipo: config.tipo, dados: config.dados || {} });
        const cls = config.tipo === 'ferramenta-http' ? 'prompt-acao-chip prompt-acao-chip--http' : 'prompt-acao-chip';
        const label = config.label || mdlMontarLabelAcaoChip(config.tipo, config.dados);
        const vis = config.tipo === 'ferramenta-http' ? mdlTruncarLabel(label) : label;
        const title = config.tipo === 'ferramenta-http' ? ' title="' + mdlEscAttr(label) + '"' : '';
        const html = '<span class="' + cls + '" contenteditable="false"' + title + ' data-acao=\'' + payload.replace(/'/g, '&#39;') + '\'>' +
            mdlEsc(vis) + '<button type="button" class="prompt-acao-chip-remove" onclick="mdlRemoverAcaoChip(this)">&times;</button></span>&nbsp;';
        if (mdlPromptAcaoDropRange) {
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(mdlPromptAcaoDropRange);
        }
        mdlInserirHtmlNoCursor(editor, html);
        mdlPromptAcaoDropRange = null;
        mdlSyncPromptPlaceholder();
    };

    window.mdlRemoverAcaoChip = function (btn) {
        const chip = btn && btn.closest('.prompt-acao-chip');
        if (chip) chip.remove();
        mdlSyncPromptPlaceholder();
    };

    window.mdlAbrirModalPromptAcao = function (tipo, dadosPreset) {
        const normCrm = mdlNormalizarTipoAcaoCrm(tipo, dadosPreset);
        if (normCrm) return mdlAbrirModalAcaoCrm(normCrm.dados);

        mdlPromptAcaoPendente = { tipo: tipo, dados: dadosPreset || {} };
        const titulo = document.getElementById('mdlModalPromptAcaoTitulo');
        const body = document.getElementById('mdlModalPromptAcaoBody');
        if (titulo) titulo.textContent = MDL_PROMPT_ACAO_LABELS[tipo] || 'Configurar ação';
        if (!body) return;
        const d = dadosPreset || {};
        let html = '';
        const inp = (id, label, ph, val) =>
            '<div class="mdl-ft-field"><label class="mdl-ft-label" for="' + id + '">' + label + '</label>' +
            '<input type="text" id="' + id + '" class="modal-nc-input" placeholder="' + mdlEsc(ph || '') + '" value="' + mdlEsc(val || '') + '"></div>';
        const ta = (id, label, ph, val) =>
            '<div class="mdl-ft-field"><label class="mdl-ft-label" for="' + id + '">' + label + '</label>' +
            '<textarea id="' + id + '" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="3" placeholder="' + mdlEsc(ph || '') + '">' + mdlEsc(val || '') + '</textarea></div>';

        if (tipo === 'adicionar-etiqueta' || tipo === 'remover-etiqueta') {
            html = inp('mdlModalAcaoEtiquetaNome', 'Nome da etiqueta', 'Ex.: VIP', d.etiquetaNome);
            html += '<p class="mdl-ft-hint">Cliente vincula pela etiqueta na conta dele.</p>';
        } else if (tipo === 'campo-personalizado') {
            html = inp('mdlModalAcaoCampoNome', 'Nome do campo', 'Ex.: CPF', d.campoNome);
            html += inp('mdlModalAcaoCampoValor', 'Instrução de valor', 'Ex.: Pergunte o CPF do cliente', d.instrucaoValor || d.valor);
        } else if (tipo === 'transferir-atendente') {
            const modo = d.atendenteModo || 'aleatorio';
            html = '<div class="mdl-ft-field"><label class="mdl-ft-label">Modo</label><select id="mdlModalAcaoAtendenteModo" class="modal-nc-select">' +
                '<option value="aleatorio"' + (modo === 'aleatorio' ? ' selected' : '') + '>Atendente aleatório</option>' +
                '<option value="especifico"' + (modo === 'especifico' ? ' selected' : '') + '>Atendente específico (por nome)</option></select></div>';
            html += inp('mdlModalAcaoAtendenteNome', 'Nome do atendente', 'Opcional se aleatório', d.atendenteNome);
        } else if (tipo === 'notificar-humano') {
            html = ta('mdlModalAcaoNotifyMsg', 'Mensagem de notificação', 'Ex.: Cliente precisa de ajuda humana', d.mensagem);
        } else if (tipo === 'transferir-setor') {
            html = inp('mdlModalAcaoSetorNome', 'Nome do setor', 'Ex.: Comercial', d.setorNome);
            html += '<p class="mdl-ft-hint">Cliente mapeia o setor na conta dele.</p>';
        } else if (tipo === 'transferir-agente-ia') {
            html = inp('mdlModalAcaoAgenteNome', 'Nome do agente IA', 'Ex.: Agente Suporte', d.agenteNome);
        } else if (tipo === 'ferramenta-http') {
            const resumo = mdlObterResumoHttpRequisicao(d.httpIndex);
            html = '<p class="mdl-ft-hint">Requisição: <strong title="' + mdlEscAttr(resumo) + '">' + mdlEsc(mdlTruncarLabel(resumo)) + '</strong></p>';
        }
        body.innerHTML = html;
        const modal = document.getElementById('mdlModalPromptAcao');
        if (modal) modal.style.display = 'flex';
    };

    window.mdlSalvarModalPromptAcao = function () {
        if (!mdlPromptAcaoPendente) return;
        const tipo = mdlPromptAcaoPendente.tipo;
        const dados = Object.assign({}, mdlPromptAcaoPendente.dados);
        if (tipo === 'adicionar-etiqueta' || tipo === 'remover-etiqueta') {
            dados.etiquetaNome = (document.getElementById('mdlModalAcaoEtiquetaNome')?.value || '').trim();
            if (!dados.etiquetaNome) { showError('Informe o nome da etiqueta.'); return; }
        } else if (tipo === 'campo-personalizado') {
            dados.campoNome = (document.getElementById('mdlModalAcaoCampoNome')?.value || '').trim();
            dados.instrucaoValor = (document.getElementById('mdlModalAcaoCampoValor')?.value || '').trim();
            if (!dados.campoNome) { showError('Informe o nome do campo.'); return; }
        } else if (tipo === 'transferir-atendente') {
            dados.atendenteModo = document.getElementById('mdlModalAcaoAtendenteModo')?.value || 'aleatorio';
            dados.atendenteNome = (document.getElementById('mdlModalAcaoAtendenteNome')?.value || '').trim();
        } else if (tipo === 'notificar-humano') {
            dados.mensagem = (document.getElementById('mdlModalAcaoNotifyMsg')?.value || '').trim();
            if (!dados.mensagem) { showError('Informe a mensagem de notificação.'); return; }
        } else if (tipo === 'transferir-setor') {
            dados.setorNome = (document.getElementById('mdlModalAcaoSetorNome')?.value || '').trim();
            if (!dados.setorNome) { showError('Informe o nome do setor.'); return; }
        } else if (tipo === 'transferir-agente-ia') {
            dados.agenteNome = (document.getElementById('mdlModalAcaoAgenteNome')?.value || '').trim();
            if (!dados.agenteNome) { showError('Informe o nome do agente IA.'); return; }
        } else if (tipo === 'crm') {
            dados.modo = document.getElementById('mdlModalAcaoCrmModo')?.value || 'criar';
            dados.quadroNome = (document.getElementById('mdlModalAcaoQuadroNome')?.value || '').trim();
            if (!dados.quadroNome) { showError('Informe o nome do quadro.'); return; }
            if (dados.modo === 'mover' || dados.modo === 'criar') {
                dados.etapaNome = (document.getElementById('mdlModalAcaoEtapaNome')?.value || '').trim();
                if (!dados.etapaNome) {
                    showError(dados.modo === 'mover' ? 'Informe a etapa destino.' : 'Informe a etapa inicial.');
                    return;
                }
            }
            if (dados.modo === 'criar' || dados.modo === 'preencher') {
                dados.observacoes = !!document.getElementById('mdlModalAcaoCrmObs')?.checked;
                dados.valor = !!document.getElementById('mdlModalAcaoCrmValor')?.checked;
                dados.tarefa = !!document.getElementById('mdlModalAcaoCrmTarefa')?.checked;
                if (dados.modo === 'preencher' && !dados.observacoes && !dados.valor && !dados.tarefa) {
                    showError('Selecione ao menos um campo para preencher.'); return;
                }
                if (dados.observacoes) dados.instrucaoObservacoes = (document.getElementById('mdlModalAcaoCrmObsInstrucao')?.value || '').trim();
                if (dados.valor) dados.instrucaoValor = (document.getElementById('mdlModalAcaoCrmValorInstrucao')?.value || '').trim();
                if (dados.tarefa) {
                    dados.instrucaoTarefa = (document.getElementById('mdlModalAcaoCrmTarefaInstrucao')?.value || '').trim();
                    dados.instrucaoTarefaData = (document.getElementById('mdlModalAcaoCrmTarefaDataInstrucao')?.value || '').trim();
                }
            }
        } else if (tipo === 'ferramenta-http') {
            Object.assign(dados, mdlMontarDadosAcaoHttp(mdlPromptAcaoPendente.dados.httpIndex));
        }
        mdlInserirAcaoChipNoEditor({ tipo: tipo, label: mdlMontarLabelAcaoChip(tipo, dados), dados: dados });
        mdlFecharModalPromptAcao();
    };

    window.mdlFecharModalPromptAcao = function () {
        const modal = document.getElementById('mdlModalPromptAcao');
        if (modal) modal.style.display = 'none';
        mdlPromptAcaoPendente = null;
    };

    window.mdlInitPromptAcoes = function () {
        const dropZone = document.getElementById('mdlInstrucoesEditorDropZone');
        const editor = document.getElementById('mdlInstrucoesEditor');
        if (!editor) return;

        function bindTag(tag) {
            if (!tag || tag.dataset.mdlBound === '1') return;
            tag.dataset.mdlBound = '1';
            let moved = false;
            tag.addEventListener('mousedown', function () { moved = false; });
            tag.addEventListener('dragstart', function (e) {
                moved = true;
                tag.classList.add('is-dragging');
                const tipo = tag.dataset.acaoTipo;
                let payload = 'prompt-acao:' + tipo;
                if (tipo === 'ferramenta-http' && tag.dataset.httpIndex != null) payload = 'prompt-acao:http:' + tag.dataset.httpIndex;
                e.dataTransfer.setData('text/plain', payload);
                e.dataTransfer.effectAllowed = 'copy';
            });
            tag.addEventListener('dragend', function () {
                tag.classList.remove('is-dragging');
                setTimeout(function () { moved = false; }, 50);
            });
            tag.addEventListener('click', function () {
                if (moved) return;
                const tipo = tag.dataset.acaoTipo;
                if (tipo === 'ferramenta-http') {
                    mdlInserirAcaoChipNoEditor({
                        tipo: tipo,
                        label: mdlObterResumoHttpRequisicao(tag.dataset.httpIndex),
                        dados: mdlMontarDadosAcaoHttp(tag.dataset.httpIndex)
                    });
                    return;
                }
                mdlAbrirModalPromptAcao(tipo);
            });
        }

        document.querySelectorAll('#modalModeloAgenteWrap .prompt-acao-tag').forEach(bindTag);

        if (!editor.dataset.mdlInputBound) {
            editor.dataset.mdlInputBound = '1';
            editor.addEventListener('input', mdlSyncPromptPlaceholder);
        }
        mdlSyncPromptPlaceholder();

        if (!dropZone || dropZone.dataset.mdlDropBound === '1') return;
        dropZone.dataset.mdlDropBound = '1';

        function onOver(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            dropZone.classList.add('drag-over');
        }
        function onLeave(e) {
            if (!dropZone.contains(e.relatedTarget)) dropZone.classList.remove('drag-over');
        }
        function onDrop(e) {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            const plain = e.dataTransfer.getData('text/plain');
            if (!plain || plain.indexOf('prompt-acao:') !== 0) return;
            const payload = plain.slice('prompt-acao:'.length);
            if (payload.indexOf('http:') === 0) {
                const idx = payload.slice(5);
                mdlInserirAcaoChipNoEditor({
                    tipo: 'ferramenta-http',
                    label: mdlObterResumoHttpRequisicao(idx),
                    dados: mdlMontarDadosAcaoHttp(idx)
                });
                return;
            }
            mdlAbrirModalPromptAcao(payload);
        }
        dropZone.addEventListener('dragover', onOver);
        dropZone.addEventListener('dragleave', onLeave);
        dropZone.addEventListener('drop', onDrop);
        editor.addEventListener('dragover', onOver);
        editor.addEventListener('dragleave', onLeave);
        editor.addEventListener('drop', onDrop);
    };

    // ===== HTTP =====
    function mdlGetHttpItemHtml(idx) {
        return '<div class="http-item-header" data-mdl-http-toggle="' + idx + '">' +
            '<span class="item-title">Requisição ' + (idx + 1) + '</span>' +
            '<div style="display:flex;align-items:center;gap:8px;">' +
            (idx > 0 ? '<button type="button" class="item-remove" data-mdl-http-remove="' + idx + '">Remover</button>' : '') +
            '<i class="fa-solid fa-chevron-down item-chevron"></i></div></div>' +
            '<div class="http-item-body" id="mdl-http-item-body-' + idx + '">' +
            '<div class="mdl-ft-field"><label class="mdl-ft-label">Método HTTP</label>' +
            '<select id="mdl-select-http-method-' + idx + '" class="modal-nc-select" data-mdl-http-title="' + idx + '">' +
            '<option value="GET">GET</option><option value="POST">POST</option><option value="PUT">PUT</option>' +
            '<option value="PATCH">PATCH</option><option value="DELETE">DELETE</option></select></div>' +
            '<div class="mdl-ft-field"><label class="mdl-ft-label">URL</label>' +
            '<input type="url" id="mdl-input-http-url-' + idx + '" class="modal-nc-input" placeholder="https://api.exemplo.com/endpoint" data-mdl-http-title="' + idx + '" data-mdl-http-vars="' + idx + '"></div>' +
            '<div class="mdl-ft-field"><div style="display:flex;justify-content:space-between;align-items:center">' +
            '<label class="mdl-ft-label">Query params</label>' +
            '<label class="mdl-switch"><input type="checkbox" id="mdl-toggle-http-query-' + idx + '" data-mdl-http-section="query" data-mdl-http-idx="' + idx + '"><span class="mdl-switch-slider"></span></label></div>' +
            '<div id="mdl-http-query-container-' + idx + '" class="mdl-ft-params-box" hidden><div id="mdl-http-query-list-' + idx + '"></div>' +
            '<button type="button" class="mdl-ft-param-add" data-mdl-http-param="query" data-mdl-http-idx="' + idx + '"><i class="fa-solid fa-plus"></i> Parâmetro</button></div></div>' +
            '<div class="mdl-ft-field"><div style="display:flex;justify-content:space-between;align-items:center">' +
            '<label class="mdl-ft-label">Headers</label>' +
            '<label class="mdl-switch"><input type="checkbox" id="mdl-toggle-http-headers-' + idx + '" data-mdl-http-section="headers" data-mdl-http-idx="' + idx + '"><span class="mdl-switch-slider"></span></label></div>' +
            '<div id="mdl-http-headers-container-' + idx + '" class="mdl-ft-params-box" hidden><div id="mdl-http-headers-list-' + idx + '"></div>' +
            '<button type="button" class="mdl-ft-param-add" data-mdl-http-param="headers" data-mdl-http-idx="' + idx + '"><i class="fa-solid fa-plus"></i> Header</button></div></div>' +
            '<div class="mdl-ft-field"><div style="display:flex;justify-content:space-between;align-items:center">' +
            '<label class="mdl-ft-label">Body</label>' +
            '<label class="mdl-switch"><input type="checkbox" id="mdl-toggle-http-body-' + idx + '" data-mdl-http-section="body" data-mdl-http-idx="' + idx + '"><span class="mdl-switch-slider"></span></label></div>' +
            '<div id="mdl-http-body-container-' + idx + '" class="mdl-ft-params-box" hidden>' +
            '<textarea id="mdl-textarea-http-body-' + idx + '" class="modelo-agente-textarea modelo-agente-textarea--sm" rows="5" placeholder=\'{"nome":"[nome]"}\' data-mdl-http-vars="' + idx + '"></textarea></div></div>' +
            '<div id="mdl-http-variables-area-' + idx + '" class="mdl-ft-var-area" hidden>' +
            '<h5 class="mdl-ft-var-title">Variáveis detectadas</h5><div id="mdl-http-variables-list-' + idx + '" class="mdl-ft-var-list"></div></div></div>';
    }

    window.mdlToggleRequisicaoHttpConfig = function () {
        const chk = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
        const box = document.getElementById('mdlRequisicaoHttpConfig');
        const card = document.getElementById('mdlCardHttp');
        if (box) box.hidden = !(chk && chk.checked);
        if (card) card.classList.toggle('is-on', !!(chk && chk.checked));
        if (chk && chk.checked) mdlInitHttpItens();
        mdlSyncHttpTagsToPalette();
    };

    window.mdlInitHttpItens = function () {
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        if (!list || list.querySelectorAll('.http-item').length) return;
        const wrap = document.createElement('div');
        wrap.className = 'http-item expanded';
        wrap.setAttribute('data-index', '0');
        wrap.innerHTML = mdlGetHttpItemHtml(0);
        list.appendChild(wrap);
        mdlBindHttpItemEvents(wrap);
    };

    window.mdlAddHttpItem = function () {
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        if (!list) return;
        const idx = list.querySelectorAll('.http-item').length;
        const wrap = document.createElement('div');
        wrap.className = 'http-item expanded';
        wrap.setAttribute('data-index', String(idx));
        wrap.innerHTML = mdlGetHttpItemHtml(idx);
        list.appendChild(wrap);
        mdlReindexHttpItems();
    };

    function mdlBindHttpItemEvents(item) {
        if (!item || item.dataset.mdlHttpBound === '1') return;
        item.dataset.mdlHttpBound = '1';
        item.querySelector('[data-mdl-http-toggle]')?.addEventListener('click', function (e) {
            if (e.target.closest('[data-mdl-http-remove]')) return;
            const idx = item.getAttribute('data-index');
            const body = document.getElementById('mdl-http-item-body-' + idx);
            if (!body) return;
            const hidden = body.classList.toggle('hidden');
            item.classList.toggle('expanded', !hidden);
        });
        item.querySelector('[data-mdl-http-remove]')?.addEventListener('click', function (e) {
            e.stopPropagation();
            mdlRemoveHttpItem(parseInt(item.getAttribute('data-index'), 10));
        });
        item.querySelectorAll('[data-mdl-http-section]').forEach(function (chk) {
            chk.addEventListener('change', function () {
                mdlToggleHttpSection(chk.getAttribute('data-mdl-http-section'), parseInt(chk.getAttribute('data-mdl-http-idx'), 10));
            });
        });
        item.querySelectorAll('[data-mdl-http-param]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                mdlAddHttpParamRow(btn.getAttribute('data-mdl-http-param'), parseInt(btn.getAttribute('data-mdl-http-idx'), 10));
            });
        });
        item.querySelectorAll('[data-mdl-http-title]').forEach(function (el) {
            el.addEventListener('input', function () { mdlUpdateHttpItemTitle(parseInt(el.getAttribute('data-mdl-http-title'), 10)); });
            el.addEventListener('change', function () { mdlUpdateHttpItemTitle(parseInt(el.getAttribute('data-mdl-http-title'), 10)); });
        });
        item.querySelectorAll('[data-mdl-http-vars]').forEach(function (el) {
            el.addEventListener('input', function () { mdlParseVariablesHttp(parseInt(el.getAttribute('data-mdl-http-vars'), 10)); });
        });
    }

    window.mdlRemoveHttpItem = function (idx) {
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        const item = list && list.querySelector('.http-item[data-index="' + idx + '"]');
        if (!item || idx === 0) return;
        item.remove();
        mdlReindexHttpItems();
    };

    window.mdlReindexHttpItems = function () {
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        if (!list) return;
        list.querySelectorAll('.http-item').forEach(function (el, i) {
            el.setAttribute('data-index', String(i));
            el.innerHTML = mdlGetHttpItemHtml(i);
            el.dataset.mdlHttpBound = '';
            mdlBindHttpItemEvents(el);
            mdlUpdateHttpItemTitle(i);
        });
    };

    window.mdlToggleHttpSection = function (section, idx) {
        const map = { query: 'mdl-http-query-container-', headers: 'mdl-http-headers-container-', body: 'mdl-http-body-container-' };
        const chkMap = { query: 'mdl-toggle-http-query-', headers: 'mdl-toggle-http-headers-', body: 'mdl-toggle-http-body-' };
        const chk = document.getElementById(chkMap[section] + idx);
        const box = document.getElementById(map[section] + idx);
        if (chk && box) {
            box.hidden = !chk.checked;
            if (chk.checked && section !== 'body') {
                const listId = section === 'query' ? 'mdl-http-query-list-' + idx : 'mdl-http-headers-list-' + idx;
                const list = document.getElementById(listId);
                if (list && !list.querySelector('.mdl-ft-param-row')) mdlAddHttpParamRow(section, idx);
            }
        }
        mdlParseVariablesHttp(idx);
    };

    window.mdlAddHttpParamRow = function (section, idx) {
        const listId = section === 'query' ? 'mdl-http-query-list-' + idx : 'mdl-http-headers-list-' + idx;
        const list = document.getElementById(listId);
        if (!list) return;
        const row = document.createElement('div');
        row.className = 'mdl-ft-param-row';
        row.innerHTML =
            '<div class="mdl-ft-param-cell"><label>Chave</label><input type="text" class="mdl-ft-param-input" data-param="name"></div>' +
            '<div class="mdl-ft-param-cell"><label>Valor</label><input type="text" class="mdl-ft-param-input" data-param="value"></div>' +
            '<button type="button" class="mdl-ft-param-delete"><i class="fa-solid fa-trash"></i></button>';
        row.querySelector('.mdl-ft-param-delete')?.addEventListener('click', function () {
            row.remove();
            mdlParseVariablesHttp(idx);
        });
        row.querySelectorAll('input').forEach(function (inp) {
            inp.addEventListener('input', function () { mdlParseVariablesHttp(idx); });
        });
        list.appendChild(row);
    };

    window.mdlObterResumoHttpRequisicao = function (idx) {
        const i = parseInt(idx, 10);
        if (isNaN(i)) return 'HTTP';
        const method = (document.getElementById('mdl-select-http-method-' + i)?.value || 'GET').trim();
        const url = (document.getElementById('mdl-input-http-url-' + i)?.value || '').trim();
        return url ? method + ' - ' + url : method + ' - (sem URL)';
    };

    window.mdlMontarDadosAcaoHttp = function (idx) {
        const i = parseInt(idx, 10);
        return {
            httpIndex: String(i),
            method: (document.getElementById('mdl-select-http-method-' + i)?.value || 'GET').trim(),
            url: (document.getElementById('mdl-input-http-url-' + i)?.value || '').trim()
        };
    };

    window.mdlUpdateHttpItemTitle = function (idx) {
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        const item = list && list.querySelector('.http-item[data-index="' + idx + '"]');
        if (!item) return;
        const title = item.querySelector('.item-title');
        const resumo = mdlObterResumoHttpRequisicao(idx);
        if (title) { title.textContent = mdlTruncarLabel(resumo); title.title = resumo; }
        mdlSyncHttpTagsToPalette();
        mdlAtualizarChipsHttpNasInstrucoes();
    };

    function mdlExtrairVars(...textos) {
        const set = new Set();
        textos.forEach(function (t) {
            const m = (t || '').match(/\[([^\]]+)\]/g);
            if (m) m.forEach(function (v) { set.add(v.replace(/^\[|\]$/g, '')); });
        });
        return [...set].filter(Boolean);
    }

    window.mdlParseVariablesHttp = function (idx) {
        const url = document.getElementById('mdl-input-http-url-' + idx)?.value || '';
        const body = document.getElementById('mdl-textarea-http-body-' + idx)?.value || '';
        const area = document.getElementById('mdl-http-variables-area-' + idx);
        const list = document.getElementById('mdl-http-variables-list-' + idx);
        if (!area || !list) return;
        const prev = {};
        list.querySelectorAll('.mdl-ft-var-row').forEach(function (row) {
            const tag = row.querySelector('.mdl-ft-var-tag');
            const inp = row.querySelector('.mdl-ft-var-desc');
            if (tag && inp) prev[(tag.textContent || '').replace(/^\[|\]$/g, '')] = inp.value;
        });
        const nomes = mdlExtrairVars(url, body);
        list.innerHTML = '';
        if (!nomes.length) { area.hidden = true; return; }
        area.hidden = false;
        nomes.forEach(function (nome) {
            const row = document.createElement('div');
            row.className = 'mdl-ft-var-row';
            row.innerHTML = '<span class="mdl-ft-var-tag">[' + mdlEsc(nome) + ']</span>' +
                '<input type="text" class="mdl-ft-var-desc" placeholder="Descrição para coleta">';
            const inp = row.querySelector('.mdl-ft-var-desc');
            if (inp && prev[nome] != null) inp.value = prev[nome];
            list.appendChild(row);
        });
    };

    function mdlFormatVariaveisTabela(itens) {
        if (!itens || !itens.length) return '(Nenhuma variável para coletar nesta integração.)';
        const esc = function (s) { return String(s || '-').replace(/\|/g, '\\|').trim(); };
        const linhas = ['| Variável | Origem | Normalização obrigatória |', '|----------|--------|--------------------------|'];
        itens.forEach(function (v) {
            linhas.push('| ' + esc('[' + v.nome + ']') + ' | Usuário | ' + esc(v.descricao) + ' |');
        });
        return linhas.join('\n');
    }

    function mdlConstruirCurlHttp(idx) {
        const method = document.getElementById('mdl-select-http-method-' + idx)?.value || 'GET';
        let url = (document.getElementById('mdl-input-http-url-' + idx)?.value || '').trim();
        const headers = [];
        if (document.getElementById('mdl-toggle-http-headers-' + idx)?.checked) {
            document.querySelectorAll('#mdl-http-headers-list-' + idx + ' .mdl-ft-param-row').forEach(function (row) {
                const n = row.querySelector('[data-param="name"]');
                const v = row.querySelector('[data-param="value"]');
                if (n && n.value.trim()) headers.push({ name: n.value.trim(), value: (v && v.value) || '' });
            });
        }
        const queryParams = [];
        if (document.getElementById('mdl-toggle-http-query-' + idx)?.checked) {
            document.querySelectorAll('#mdl-http-query-list-' + idx + ' .mdl-ft-param-row').forEach(function (row) {
                const n = row.querySelector('[data-param="name"]');
                const v = row.querySelector('[data-param="value"]');
                if (n && n.value.trim()) queryParams.push({ name: n.value.trim(), value: (v && v.value) || '' });
            });
        }
        if (queryParams.length) {
            url += (url.indexOf('?') >= 0 ? '&' : '?') + queryParams.map(function (p) {
                return encodeURIComponent(p.name) + '=' + encodeURIComponent(p.value || '');
            }).join('&');
        }
        let body = null;
        if (document.getElementById('mdl-toggle-http-body-' + idx)?.checked) {
            const ta = document.getElementById('mdl-textarea-http-body-' + idx);
            if (ta && ta.value.trim()) body = ta.value.trim();
        }
        let curl = 'curl -X ' + method + ' "' + url.replace(/"/g, '\\"') + '"';
        headers.forEach(function (h) { curl += ' -H "' + h.name + ': ' + (h.value || '').replace(/"/g, '\\"') + '"'; });
        if (body && method !== 'GET' && method !== 'HEAD') curl += " -d '" + body.replace(/'/g, "'\\''") + "'";
        return curl;
    }

    function mdlConstruirInstrucaoHttp(idx) {
        const method = document.getElementById('mdl-select-http-method-' + idx)?.value || 'GET';
        const url = (document.getElementById('mdl-input-http-url-' + idx)?.value || '').trim();
        const titulo = url ? (url.replace(/^https?:\/\//, '').split('/')[0] || 'Integração HTTP') : 'Integração HTTP';
        const vars = [];
        document.querySelectorAll('#mdl-http-variables-list-' + idx + ' .mdl-ft-var-row').forEach(function (row) {
            const tag = row.querySelector('.mdl-ft-var-tag');
            const inp = row.querySelector('.mdl-ft-var-desc');
            if (tag && inp) {
                const nome = (tag.textContent || '').replace(/^\[|\]$/g, '').trim();
                if (nome) vars.push({ nome: nome, descricao: (inp.value || '').trim() || 'Coletar do usuário.' });
            }
        });
        const payload = { url: url, method: method };
        if (document.getElementById('mdl-toggle-http-query-' + idx)?.checked) {
            payload.queryParams = {};
            document.querySelectorAll('#mdl-http-query-list-' + idx + ' .mdl-ft-param-row').forEach(function (row) {
                const n = row.querySelector('[data-param="name"]');
                const v = row.querySelector('[data-param="value"]');
                const nome = (n && n.value || '').trim();
                if (nome) payload.queryParams[nome] = (v && v.value) || '';
            });
        }
        if (document.getElementById('mdl-toggle-http-headers-' + idx)?.checked) {
            payload.headers = {};
            document.querySelectorAll('#mdl-http-headers-list-' + idx + ' .mdl-ft-param-row').forEach(function (row) {
                const n = row.querySelector('[data-param="name"]');
                const v = row.querySelector('[data-param="value"]');
                const nome = (n && n.value || '').trim();
                if (nome) payload.headers[nome] = (v && v.value) || '';
            });
        }
        if (document.getElementById('mdl-toggle-http-body-' + idx)?.checked) {
            const bodyStr = (document.getElementById('mdl-textarea-http-body-' + idx)?.value || '').trim();
            if (bodyStr) {
                try { payload.body = JSON.parse(bodyStr); } catch (e) { payload.body = bodyStr; }
            }
        }
        return 'FERRAMENTA: ' + titulo + '\nVARIÁVEIS A COLETAR:\n\n' + mdlFormatVariaveisTabela(vars) + '\n\n' +
            JSON.stringify(payload, null, 2) + '\n\nNÃO altere a estrutura.\nNÃO omita headers.\nNÃO omita body.\nNÃO coloque dentro de query.\n';
    }

    window.mdlColetarRequisicaoHttp = function () {
        const chk = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
        if (!chk || !chk.checked) return null;
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        const items = list ? list.querySelectorAll('.http-item') : [];
        const itens = [];
        items.forEach(function (el, idx) {
            const variaveis = [];
            document.querySelectorAll('#mdl-http-variables-list-' + idx + ' .mdl-ft-var-row').forEach(function (row) {
                const tag = row.querySelector('.mdl-ft-var-tag');
                const inp = row.querySelector('.mdl-ft-var-desc');
                if (tag && inp) {
                    const nome = (tag.textContent || '').replace(/^\[|\]$/g, '').trim();
                    if (nome) variaveis.push({ nome: nome, descricao: (inp.value || '').trim() || '' });
                }
            });
            itens.push({
                curl: mdlConstruirCurlHttp(idx),
                instrucao: mdlConstruirInstrucaoHttp(idx),
                variaveis: variaveis.length ? variaveis : null
            });
        });
        return itens.length ? { ativo: true, itens: itens } : null;
    };

    window.mdlResetModeloHttp = function () {
        const sw = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
        if (sw) sw.checked = false;
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        if (list) list.innerHTML = '';
        mdlToggleRequisicaoHttpConfig();
        mdlSyncHttpTagsToPalette();
    };

    function mdlParseCurlBasico(str) {
        const r = { method: 'GET', url: '' };
        if (!str) return r;
        const m = str.match(/-X\s+(\w+)/i);
        if (m) r.method = m[1].toUpperCase();
        const u = str.match(/https?:\/\/[^\s'"]+/);
        if (u) r.url = u[0];
        return r;
    }

    window.mdlPreencherRequisicaoHttp = function (raw) {
        mdlResetModeloHttp();
        const http = typeof raw === 'string' ? (function () { try { return JSON.parse(raw); } catch (e) { return null; } })() : raw;
        if (!http || !http.ativo) return;
        const sw = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
        if (sw) { sw.checked = true; mdlToggleRequisicaoHttpConfig(); }
        const itens = Array.isArray(http.itens) ? http.itens : [];
        if (!itens.length) { mdlInitHttpItens(); return; }
        const list = document.getElementById('mdl-requisicao-http-itens-list');
        if (list) list.innerHTML = '';
        itens.forEach(function (item, idx) {
            if (idx === 0) mdlInitHttpItens();
            else mdlAddHttpItem();
            const parsed = item.curl ? mdlParseCurlBasico(item.curl) : {};
            const method = item.method || parsed.method || 'GET';
            const url = item.url || parsed.url || '';
            const sel = document.getElementById('mdl-select-http-method-' + idx);
            if (sel) sel.value = method;
            const inp = document.getElementById('mdl-input-http-url-' + idx);
            if (inp && url) inp.value = url;
            if (item.variaveis && Array.isArray(item.variaveis)) {
                setTimeout(function () {
                    mdlParseVariablesHttp(idx);
                    item.variaveis.forEach(function (v) {
                        document.querySelectorAll('#mdl-http-variables-list-' + idx + ' .mdl-ft-var-row').forEach(function (row) {
                            const tag = row.querySelector('.mdl-ft-var-tag');
                            const inp = row.querySelector('.mdl-ft-var-desc');
                            if (tag && inp && (tag.textContent || '').indexOf(v.nome) >= 0) inp.value = v.descricao || '';
                        });
                    });
                }, 30 + idx * 20);
            }
            mdlUpdateHttpItemTitle(idx);
        });
    };

    window.mdlSyncHttpTagsToPalette = function () {
        const wrap = document.getElementById('mdlPromptAcoesHttpPalette');
        if (!wrap) return;
        wrap.innerHTML = '';
        const sw = document.getElementById('mdlFerramentaRequisicaoHttpSwitch');
        if (!sw || !sw.checked) return;
        document.querySelectorAll('#mdl-requisicao-http-itens-list .http-item').forEach(function (item, idx) {
            const resumo = mdlObterResumoHttpRequisicao(idx);
            const tag = document.createElement('span');
            tag.className = 'prompt-acao-tag prompt-acao-tag--crm prompt-acao-tag--http';
            tag.draggable = true;
            tag.dataset.acaoTipo = 'ferramenta-http';
            tag.dataset.httpIndex = String(idx);
            tag.innerHTML = '<i class="fa-solid fa-plug"></i> ' + mdlEsc(mdlTruncarLabel(resumo));
            tag.title = resumo;
            wrap.appendChild(tag);
        });
        mdlInitPromptAcoes();
    };

    function mdlAtualizarChipsHttpNasInstrucoes() {
        const editor = document.getElementById('mdlInstrucoesEditor');
        if (!editor) return;
        editor.querySelectorAll('.prompt-acao-chip').forEach(function (chip) {
            const raw = chip.getAttribute('data-acao');
            if (!raw) return;
            try {
                const parsed = JSON.parse(raw.replace(/&#39;/g, "'"));
                if (parsed.tipo !== 'ferramenta-http') return;
                const idx = parsed.dados?.httpIndex != null ? parseInt(parsed.dados.httpIndex, 10) : NaN;
                if (!isNaN(idx)) Object.assign(parsed.dados, mdlMontarDadosAcaoHttp(idx));
                const label = mdlMontarLabelAcaoChip('ferramenta-http', parsed.dados);
                chip.setAttribute('data-acao', JSON.stringify(parsed));
                chip.title = label;
                const btn = chip.querySelector('.prompt-acao-chip-remove');
                chip.textContent = '';
                chip.appendChild(document.createTextNode(mdlTruncarLabel(label)));
                if (btn) chip.appendChild(btn);
            } catch (e) { /* ignore */ }
        });
    }

    window.mdlResetModeloAgenteUi = function () {
        mdlLimparInstrucoesEditor();
        mdlResetModeloHttp();
        mdlInitPromptAcoes();
    };

})();
