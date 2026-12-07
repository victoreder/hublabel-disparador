import { exporNoWindow } from '@/nucleo/legado.js';

// Nomes globais do script antigo (usados em onclick="..." e por outros scripts da tela).
exporNoWindow({
    get currentWizardStep() { return currentWizardStep; }, set currentWizardStep(v) { currentWizardStep = v; },
    get validateStepTransition() { return validateStepTransition; }, set validateStepTransition(v) { validateStepTransition = v; },
    get goToStep() { return goToStep; }, set goToStep(v) { goToStep = v; },
    get wizardNext() { return wizardNext; }, set wizardNext(v) { wizardNext = v; },
    get wizardPrev() { return wizardPrev; }, set wizardPrev(v) { wizardPrev = v; },
    get updateWizardUI() { return updateWizardUI; }, set updateWizardUI(v) { updateWizardUI = v; },
});
var currentWizardStep = 1;

function validateStepTransition(nextStep) {
    if (currentWizardStep === 1 && nextStep === 2) {
        const campaignName = (document.getElementById('campaignName')?.value || '').trim();
        if (!campaignName) {
            showError('Por favor, informe o nome da campanha.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        if (!Array.isArray(selectedConnections) || selectedConnections.length === 0) {
            showError('Por favor, selecione pelo menos uma conexao.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }
    }

    if (currentWizardStep === 2 && nextStep === 3 && bloquearDisparosPersonalizados && !templateDisparoSelecionado) {
        showError('Esta conta só permite disparos com template: escolha um template de disparo.');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return false;
    } else if (currentWizardStep === 2 && nextStep === 3 && templateDisparoSelecionado) {
        if (!getMensagensTemplateDisparo().some(m => m.text)) {
            showError('O template escolhido não tem mensagem com texto.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }
    } else if (currentWizardStep === 2 && nextStep === 3) {
        const messageItems = document.querySelectorAll('#messagesContainer .message-item');
        let hasTextMessage = false;

        for (const item of messageItems) {
            const textarea = item.querySelector('textarea');
            if (textarea && textarea.value.trim()) {
                hasTextMessage = true;
                break;
            }
        }

        if (!hasTextMessage) {
            showError('Para avançar, adicione pelo menos uma mensagem com texto.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        const hasUploadingMedia = !!document.querySelector('#messagesContainer .media-uploading');
        if (hasUploadingMedia) {
            showError('Aguarde o upload da mídia terminar para continuar.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }
    }

    return true;
}

function goToStep(step) {
    if (step < 1 || step > 3) return;
    if (step > currentWizardStep + 1) return; // Can't skip ahead
    if (step > currentWizardStep && !validateStepTransition(step)) return;

    currentWizardStep = step;
    updateWizardUI();
}

function wizardNext() {
    if (currentWizardStep < 3) {
        if (!validateStepTransition(currentWizardStep + 1)) return;
        currentWizardStep++;
        updateWizardUI();
    }
}

function wizardPrev() {
    if (currentWizardStep > 1) {
        currentWizardStep--;
        updateWizardUI();
    } else {
        navigateToPage('__HUB_BACK_URL__/disparos');
    }
}

function updateWizardUI() {
    // Update step content visibility
    for (var i = 1; i <= 3; i++) {
        var content = document.getElementById('stepContent' + i);
        if (content) {
            content.style.display = (i === currentWizardStep) ? 'block' : 'none';
            if (i === currentWizardStep) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        }
    }

    // Update stepper circles
    for (var i = 1; i <= 3; i++) {
        var stepEl = document.getElementById('stepperStep' + i);
        if (stepEl) {
            stepEl.classList.remove('active', 'completed');
            if (i === currentWizardStep) {
                stepEl.classList.add('active');
            } else if (i < currentWizardStep) {
                stepEl.classList.add('completed');
            }
            // Update circle content
            var circle = stepEl.querySelector('.stepper-circle');
            if (i < currentWizardStep) {
                circle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20,6 9,17 4,12"></polyline></svg>';
            } else if (i === currentWizardStep) {
                if (i === 1) circle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="8"></circle></svg>';
                else if (i === 2) circle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>';
                else if (i === 3) circle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.32 9c.3.55.83.93 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
            } else {
                circle.innerHTML = '<span>' + i + '</span>';
            }
        }
    }

    // Update stepper progress line
    var progress = document.getElementById('stepperProgress');
    if (progress) {
        progress.style.width = ((currentWizardStep - 1) / 2 * 100) * 0.8 + '%';
    }

    // Update step label
    var label = document.getElementById('currentStepLabel');
    if (label) label.textContent = currentWizardStep;

    // Update back button text
    var backText = document.getElementById('wizardBackText');
    if (backText) backText.textContent = (currentWizardStep === 1) ? 'Cancelar' : 'Voltar';

    // Update next button
    var nextBtn = document.getElementById('wizardNextBtn');
    var nextText = document.getElementById('wizardNextText');
    var nextIcon = document.getElementById('wizardNextIcon');
    if (currentWizardStep === 3) {
        nextBtn.style.display = 'none';
    } else {
        nextBtn.style.display = 'flex';
        nextText.textContent = 'Próximo Passo';
    }

    // Show/hide phone preview (only on step 2)
    var phonePreview = document.getElementById('phonePreviewColumn');
    if (phonePreview) {
        phonePreview.style.display = (currentWizardStep === 2) ? 'flex' : 'none';
    }

    // Scroll form to top
    var formCol = document.querySelector('.wizard-form-column');
    if (formCol) formCol.scrollTop = 0;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateWizardUI();
});
