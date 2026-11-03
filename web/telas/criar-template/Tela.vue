<script setup>
import AppSidebar from '@/componentes/AppSidebar.vue';
import MenuMobile from '@/componentes/MenuMobile.vue';
</script>

<template>
    <div class="toast-container" id="toastContainer"></div>
    <MenuMobile />

    <div class="app-layout">
        <AppSidebar ativo="" />

        <div class="main-content">
            <div class="page-header">
                <a href="#" class="page-back-link" id="linkVoltar" onclick="cancelarFormulario(); return false;">
                    <span class="material-symbols-rounded" style="font-size:16px;">arrow_back</span> Voltar
                </a>
                <h1>Criar template WhatsApp</h1>
                <p>Envie um template para análise da Meta, vinculado a uma conexão API Oficial.</p>
            </div>

            <div id="viewOnlyBanner" class="view-only-banner" style="display:none;">
                Modo visualização — este template não pode ser editado.
            </div>

            <div id="loadingConexoes" class="alert-box alert-warning">Carregando conexões API Oficial...</div>
            <div id="emptyConexoes" class="form-card empty-conexoes" style="display:none;">
                <p>Nenhuma conexão API Oficial encontrada. Conecte um número na Meta antes de criar templates.</p>
                <button type="button" class="btn btn-primary" onclick="navigateToPage('__HUB_BACK_URL__/conexoes')">Ir para Conexões API Oficial</button>
            </div>

            <div id="successPanel" class="form-card">
                <div class="alert-box alert-success">
                    <strong>Template enviado para análise</strong><br>
                    A Meta está revisando seu template. O status inicial é <span class="status-badge pending" id="successStatus">Em análise</span>.
                </div>
                <p style="margin-bottom:8px;font-size:0.875rem;color:#64748b;" id="successDetails"></p>
                <p class="success-timeline">A Meta costuma analisar em 24–48 horas. Você pode acompanhar o status na listagem de templates — ao aprovar, o template fica disponível para disparos.</p>
                <div class="form-actions" style="border:none;padding-top:0;margin-top:16px;">
                    <button type="button" class="btn btn-primary" id="btnVerTemplates">Ver templates da conexão</button>
                    <button type="button" class="btn btn-secondary" id="btnNovoTemplate">Criar outro template</button>
                </div>
            </div>

            <div id="formPanel" class="template-layout" style="display:none;">
                <div class="mobile-tabs" id="mobileTabs">
                    <button type="button" class="mobile-tab active" data-tab="form">Editar</button>
                    <button type="button" class="mobile-tab" data-tab="preview">Preview</button>
                </div>

                <aside class="meta-panel">
                    <div class="meta-section">
                        <label for="conexaoSelect" class="label-with-tip">Conexão WhatsApp<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Número da API Oficial (Meta) onde o template será criado. Cada template pertence a uma conexão e só pode ser usado nos disparos dela.">?</span></label>
                        <select id="conexaoSelect" required></select>
                    </div>
                    <div class="meta-section">
                        <label for="templateName" class="label-with-tip">Nome do modelo<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Identificador interno do template na Meta. Use só letras minúsculas, números e _ (ex.: confirmacao_pedido). O cliente não vê esse nome.">?</span></label>
                        <input type="text" id="templateName" placeholder="confirmacao_pedido" autocomplete="off" required>
                        <span class="field-feedback" id="nameFeedback"></span>
                    </div>
                    <div class="meta-section">
                        <label for="categorySelect" class="label-with-tip">Categoria do modelo<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Marketing: promoções, ofertas, novidades. Utilidade: confirmações, atualizações de pedido ou conta. A Meta pode reclassificar se a categoria não combinar com o conteúdo, e o preço por mensagem muda conforme a categoria.">?</span></label>
                        <select id="categorySelect">
                            <option value="MARKETING">Marketing</option>
                            <option value="UTILITY">Utilidade</option>
                        </select>
                    </div>
                    <div class="meta-section">
                        <label for="templateLanguage" class="label-with-tip">Idiomas<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Idioma em que o texto do template está escrito. A Meta analisa o conteúdo nesse idioma.">?</span></label>
                        <div class="language-list">
                            <div class="language-chip" id="languageChip">Portuguese (BR)</div>
                            <select id="templateLanguage">
                                <option value="pt_BR" :selected.attr="''">pt_BR — Português (Brasil)</option>
                                <option value="en_US">en_US — Inglês (EUA)</option>
                                <option value="es_ES">es_ES — Espanhol</option>
                                <option value="es_AR">es_AR — Espanhol (Argentina)</option>
                            </select>
                        </div>
                    </div>
                </aside>

                <div class="editor-panel">
                    <div class="editor-header">
                        <div class="editor-header-row">
                            <h2 class="editor-title" id="editorTemplateTitle">nome_do_template</h2>
                            <span class="editor-status">Rascunho</span>
                        </div>
                        <p class="editor-subtitle" id="editorLanguageLabel">Portuguese (BR)</p>
                    </div>

                    <form class="editor-form" id="templateForm" onsubmit="return false;">
                        <div class="form-section">
                            <div class="form-section-title label-with-tip">Cabeçalho<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Primeira linha da mensagem, em destaque. Pode ser um texto curto (até 60 caracteres e no máximo 1 variável) ou uma mídia: imagem, vídeo ou documento.">?</span></div>
                            <div class="form-section-desc">Opcional</div>
                            <div class="radio-group" style="margin-bottom:14px;" id="headerModeGroup">
                                <label class="radio-pill"><input type="radio" name="headerMode" :value.attr="'none'" :checked.attr="''"> Sem cabeçalho</label>
                                <label class="radio-pill"><input type="radio" name="headerMode" :value.attr="'text'"> Texto</label>
                                <label class="radio-pill"><input type="radio" name="headerMode" :value.attr="'media'"> Mídia</label>
                            </div>
                            <div id="headerMediaBlock" style="display:none;">
                                <div class="form-group" style="margin-bottom:12px;">
                                    <label class="label-with-tip">Tipo de mídia<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="A mídia enviada aqui é o exemplo que a Meta usa na análise e também a mídia padrão dos disparos. Imagem: JPG/PNG até 5 MB. Vídeo: MP4 até 16 MB. Documento: PDF até 100 MB.">?</span></label>
                                    <div class="radio-group" id="headerMediaTypeGroup">
                                        <label class="radio-pill"><input type="radio" name="headerMediaType" :value.attr="'IMAGE'" :checked.attr="''"> Imagem</label>
                                        <label class="radio-pill"><input type="radio" name="headerMediaType" :value.attr="'VIDEO'"> Vídeo</label>
                                        <label class="radio-pill"><input type="radio" name="headerMediaType" :value.attr="'DOCUMENT'"> Documento</label>
                                    </div>
                                </div>
                                <div class="media-upload-box" id="mediaUploadBox" onclick="document.getElementById('headerMediaFile').click()">
                                    <span class="material-symbols-rounded" style="font-size:28px;color:#94a3b8;">cloud_upload</span>
                                    <p style="font-size:0.8125rem;font-weight:600;color:#64748b;margin-top:8px;" id="mediaUploadLabel">Clique para enviar imagem</p>
                                    <p style="font-size:0.7rem;color:#94a3b8;margin-top:4px;" id="mediaUploadHint">JPG ou PNG, até 5 MB</p>
                                </div>
                                <input type="file" id="headerMediaFile" style="display:none" accept="image/jpeg,image/png">
                                <div id="mediaPreviewContainer"></div>
                                <p class="media-status" id="mediaUploadStatus"></p>
                            </div>
                            <div id="headerTextBlock" style="display:none;">
                                <div class="form-group">
                                    <label for="headerText" class="label-with-tip">Texto do cabeçalho<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Texto curto em negrito no topo da mensagem. Aceita no máximo 1 variável ({{1}}).">?</span></label>
                                    <div class="textarea-toolbar">
                                        <button type="button" class="btn-insert-var" onclick="inserirVariavel('headerText')">
                                            <span class="material-symbols-rounded" style="font-size:14px;">add</span> Inserir variável
                                        </button>
                                    </div>
                                    <input type="text" id="headerText" placeholder="Pedido confirmado" maxlength="60">
                                    <div class="field-meta">
                                        <span class="hint" v-pre>Variáveis {{1}}, {{2}}…</span>
                                        <span class="char-counter" id="headerCharCounter">0/60</span>
                                    </div>
                                </div>
                                <div id="headerVarsSection" class="vars-section" style="display:none;">
                                    <div class="vars-section-title label-with-tip">Exemplos das variáveis do cabeçalho<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Para cada variável, informe um valor de exemplo (exigido pela Meta na análise) e o campo do contato que vai preencher a variável no disparo.">?</span></div>
                                    <div class="vars-grid" id="headerVarsGrid"></div>
                                </div>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title label-with-tip">Mensagem<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Corpo da mensagem (até 1024 caracteres). Use variáveis {{1}}, {{2}}… para personalizar: no disparo, cada variável é trocada pelo campo do contato escolhido. As variáveis devem ser sequenciais e a mensagem não pode começar nem terminar com uma variável.">?</span></div>
                            <div class="form-section-desc">Obrigatório</div>
                            <div class="form-group">
                                <div class="textarea-toolbar">
                                    <button type="button" class="btn-insert-var" onclick="inserirVariavel('bodyText')">
                                        <span class="material-symbols-rounded" style="font-size:14px;">add</span> Inserir variável
                                    </button>
                                </div>
                                <textarea id="bodyText" placeholder="Olá {{1}}, seu pedido {{2}} foi confirmado e será enviado em breve." maxlength="1024" required></textarea>
                                <div class="field-meta">
                                    <span class="field-feedback" id="bodyFeedback"></span>
                                    <span class="char-counter" id="bodyCharCounter">0/1024</span>
                                </div>
                                <div class="editor-body-preview" id="editorBodyPreview"></div>
                                <span class="hint" style="margin-top:8px;display:block;" v-pre>Não pode começar ou terminar apenas com variável. Preencha exemplos abaixo quando usar {{n}}.</span>
                            </div>
                            <div id="bodyVarsSection" class="vars-section" style="display:none;">
                                <div class="vars-section-title label-with-tip">Exemplos das variáveis (Meta) e vínculo com campos do contato<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Valor de exemplo: texto que a Meta vê na análise (ex.: Maria). Campo do contato: de onde vem o valor real no disparo (ex.: Nome). Os dois são obrigatórios para cada variável.">?</span></div>
                                <div class="vars-grid" id="bodyVarsGrid"></div>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title label-with-tip">Rodapé<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Texto pequeno e cinza no fim da mensagem (até 60 caracteres), ex.: “Responda SAIR para não receber mais”. Não aceita variáveis.">?</span></div>
                            <div class="form-section-desc">Opcional</div>
                            <div class="form-group">
                                <input type="text" id="footerText" placeholder="" maxlength="60">
                                <div class="field-meta">
                                    <span class="field-feedback" id="footerFeedback"></span>
                                    <span class="char-counter" id="footerCharCounter">0/60</span>
                                </div>
                                <span class="hint">Texto fixo, sem variáveis</span>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-section-title label-with-tip">Botões<span class="help-tip" tabindex="0" role="button" aria-label="Ajuda" data-tip="Respostas rápidas: até 3 botões que o cliente toca para responder. Ações: até 2 botões de link (URL) e 1 de ligação (telefone), no máximo 3 no total. Não dá para misturar os dois tipos.">?</span></div>
                            <div class="form-section-desc">Opcional</div>
                            <div class="radio-group" style="margin-bottom:14px;" id="buttonModeGroup">
                                <label class="radio-pill"><input type="radio" name="buttonMode" :value.attr="'none'" :checked.attr="''"> Sem botões</label>
                                <label class="radio-pill"><input type="radio" name="buttonMode" :value.attr="'quick_reply'"> Respostas rápidas</label>
                                <label class="radio-pill"><input type="radio" name="buttonMode" :value.attr="'action'"> Ações</label>
                            </div>
                            <div id="buttonsEditor" style="display:none;">
                                <div class="buttons-list" id="buttonsList"></div>
                                <button type="button" class="btn-add" id="btnAddButton" style="margin-top:12px;">
                                    <span class="material-symbols-rounded" style="font-size:18px;">add</span> Adicionar botão
                                </button>
                            </div>
                        </div>

                        <div id="formError" class="alert-box alert-error" style="display:none;"></div>

                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="cancelarFormulario()">Cancelar</button>
                            <button type="button" class="btn btn-primary" id="btnSalvarVinculos" style="display:none;" onclick="salvarVinculosTemplate()">Salvar vínculos</button>
                            <button type="submit" class="btn btn-primary" id="btnSubmit">
                                <span id="btnSubmitText">Enviar para análise</span>
                            </button>
                        </div>
                    </form>
                </div>

                <aside class="preview-panel">
                    <div class="phone-frame">
                        <div class="phone-screen">
                            <div class="phone-wa-topbar">
                                <div class="phone-avatar" id="previewAvatar">W</div>
                                <div>
                                    <div class="phone-contact-name" id="previewContact">Conexão API Oficial</div>
                                    <div class="phone-contact-sub">Conta comercial</div>
                                </div>
                            </div>
                            <div class="wa-phone">
                                <div class="wa-bubble">
                                    <div id="previewHeaderMedia" class="wa-header-media" style="display:none;"></div>
                                    <div class="wa-header" id="previewHeader" style="display:none;"></div>
                                    <div class="wa-body" id="previewBody">Digite a mensagem para ver o preview...</div>
                                    <div class="wa-footer" id="previewFooter" style="display:none;"></div>
                                    <div class="wa-time" id="previewTime"></div>
                                </div>
                                <div class="wa-buttons" id="previewButtons"></div>
                            </div>
                            <div class="phone-input-bar">
                                <div class="phone-input-fake"></div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    </div>
</template>
