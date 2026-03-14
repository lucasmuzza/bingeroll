const DEFAULT_SETTINGS = {
    theme: 'light',
    language: 'pt-br',
};

function loadSettings() {
    const saved = localStorage.getItem('bingeroll-settings');
    return saved ? JSON.parse(saved) : { ...DEFAULT_SETTINGS };
}

function saveSettings() {
    const current = loadSettings();
    const merged = { ...current, ...pendingSettings };
    localStorage.setItem('bingeroll-settings', JSON.stringify(merged));

    applySettings(merged);
    pendingSettings = {};

    closeSettings();
    showToast();
}

function applySettings(settings) {
    document.documentElement.setAttribute('data-theme', settings.theme);
}

let pendingSettings = {};

function initTheme() {
    const settings = loadSettings();
    applySettings(settings);

    const activeInput = document.querySelector(`.theme-opt input[value="${settings.theme}"]`);
    if (activeInput) {
        activeInput.checked = true;
        activeInput.closest('.theme-opt').classList.add('active');
    }
}

function openSettings() {
    pendingSettings = {};

    fetch('/Common/settings.html')
        .then(res => res.text())
        .then(html => {
            const overlay = document.createElement('div');
            overlay.id = 'settings-overlay';
            overlay.style.cssText = `
                position: fixed; inset: 0;
                background: rgba(0,0,0,0.7);
                backdrop-filter: blur(6px);
                z-index: 999;
                display: flex;
                align-items: center;
                justify-content: center;
            `;
            overlay.innerHTML = html;
            document.body.appendChild(overlay);

            initTheme();

            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeSettings();
            });
        });
}

function closeSettings() {
    // descarta pending e reverte preview
    const settings = loadSettings();
    applySettings(settings);

    const overlay = document.getElementById('settings-overlay');
    if (overlay) overlay.remove();

    pendingSettings = {};
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2800); 
}

function switchTab(tabId, element) {
    document.querySelectorAll('.settings-tab-appearance, .settings-tab-preference, .settings-tab-account, .settings-tab-data')
        .forEach(t => t.classList.remove('active'));

    document.querySelectorAll('.settings-info')
        .forEach(c => c.classList.remove('active'));

    element.classList.add('active');

    const target = document.getElementById(tabId);
    if (target) target.classList.add('active');
}

function setTheme(theme, element) {
    pendingSettings.theme = theme;

    document.querySelectorAll('.theme-opt').forEach(opt => opt.classList.remove('active'));
    element.closest('.theme-opt').classList.add('active');

    // preview
    document.documentElement.setAttribute('data-theme', theme);
}

document.addEventListener("DOMContentLoaded", () => {
    const settings = loadSettings();
    applySettings(settings);
});