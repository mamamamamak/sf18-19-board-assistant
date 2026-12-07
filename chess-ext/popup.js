const DEFAULTS = {
  enabled: true,
  engine: '18',
  lang: 'en',
  autoMove: false,
  bulletMode: false,
  humanMode: false,
  targetElo: 1800,
  multiPv2: false,
  showThreat: false,
  humanizeDelay: false,
  movetimeMs: 350,
  depth: 0,
  showEval: true
};

const I18N = {
  en: {
    enabled: 'Enabled',
    engine: 'Engine',
    lang: 'Language',
    autoMove: 'Auto-move',
    bulletMode: 'Bullet mode',
    showEval: 'Show Eval',
    humanMode: 'Anti-ban / Humanizer',
    targetElo: 'Target Elo',
    movetime: 'Movetime (ms)',
    depth: 'Fixed Depth (0 = time)',
    experimental: 'Experimental',
    multiPv2: 'MultiPV (2 arrows)',
    showThreat: 'Opponent reply',
    humanizeDelay: 'Auto-move jitter',
    help: 'Help / About'
  },
  ru: {
    enabled: 'Включено',
    engine: 'Движок',
    lang: 'Язык',
    autoMove: 'Автоход',
    bulletMode: 'Режим пули',
    showEval: 'Показывать оценку',
    humanMode: 'Анти-бан / Хьюманайзер',
    targetElo: 'Целевой Elo',
    movetime: 'Время хода (мс)',
    depth: 'Глубина (0 = время)',
    experimental: 'Экспериментальные',
    multiPv2: 'MultiPV (2 стрелки)',
    showThreat: 'Ответ соперника',
    humanizeDelay: 'Рандом-задержка',
    help: 'Справка о программе'
  },
  es: {
    enabled: 'Activado',
    engine: 'Motor',
    lang: 'Idioma',
    autoMove: 'Auto-jugada',
    bulletMode: 'Modo bala',
    showEval: 'Mostrar eval',
    humanMode: 'Anti-ban / Humanizador',
    targetElo: 'Elo objetivo',
    movetime: 'Tiempo (ms)',
    depth: 'Profundidad (0 = tiempo)',
    experimental: 'Experimental',
    multiPv2: 'MultiPV (2 flechas)',
    showThreat: 'Respuesta rival',
    humanizeDelay: 'Retardo aleatorio',
    help: 'Ayuda / Info'
  }
};

const enabledEl = document.getElementById('enabled');
const engineEl = document.getElementById('engine');
const langEl = document.getElementById('lang');
const autoMoveEl = document.getElementById('autoMove');
const bulletModeEl = document.getElementById('bulletMode');
const humanModeEl = document.getElementById('humanMode');
const targetEloEl = document.getElementById('targetElo');
const targetEloValEl = document.getElementById('targetEloVal');
const showEvalEl = document.getElementById('showEval');
const movetimeEl = document.getElementById('movetime');
const movetimeValEl = document.getElementById('movetimeVal');
const depthEl = document.getElementById('depth');
const depthValEl = document.getElementById('depthVal');
const multiPv2El = document.getElementById('multiPv2');
const showThreatEl = document.getElementById('showThreat');
const humanizeDelayEl = document.getElementById('humanizeDelay');
const verBadgeEl = document.getElementById('verBadge');

const localVersion = chrome.runtime.getManifest().version;
verBadgeEl.textContent = `v${localVersion}`;

fetch('http://localhost:3000/api/version', { signal: AbortSignal.timeout(1200) })
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    if (data?.version && data.version !== localVersion) {
      verBadgeEl.textContent = `v${localVersion} → v${data.version}`;
      verBadgeEl.classList.add('update');
    }
  })
  .catch(() => {});

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
}

chrome.storage.local.get(DEFAULTS, (cfg) => {
  enabledEl.checked = cfg.enabled;
  engineEl.value = cfg.engine;
  langEl.value = cfg.lang;
  autoMoveEl.checked = cfg.autoMove;
  bulletModeEl.checked = cfg.bulletMode;
  humanModeEl.checked = cfg.humanMode;
  targetEloEl.value = cfg.targetElo;
  targetEloValEl.textContent = cfg.targetElo;
  showEvalEl.checked = cfg.showEval;
  movetimeEl.value = cfg.movetimeMs;
  movetimeValEl.textContent = cfg.movetimeMs;
  depthEl.value = cfg.depth;
  depthValEl.textContent = cfg.depth;
  multiPv2El.checked = cfg.multiPv2;
  showThreatEl.checked = cfg.showThreat;
  humanizeDelayEl.checked = cfg.humanizeDelay;
  applyLang(cfg.lang);
});

enabledEl.addEventListener('change', () => chrome.storage.local.set({ enabled: enabledEl.checked }));
engineEl.addEventListener('change', () => chrome.storage.local.set({ engine: engineEl.value }));
langEl.addEventListener('change', () => {
  const lang = langEl.value;
  applyLang(lang);
  chrome.storage.local.set({ lang });
});
autoMoveEl.addEventListener('change', () => chrome.storage.local.set({ autoMove: autoMoveEl.checked }));
bulletModeEl.addEventListener('change', () => chrome.storage.local.set({ bulletMode: bulletModeEl.checked }));
humanModeEl.addEventListener('change', () => chrome.storage.local.set({ humanMode: humanModeEl.checked }));
targetEloEl.addEventListener('input', () => {
  const val = Number(targetEloEl.value);
  targetEloValEl.textContent = val;
  chrome.storage.local.set({ targetElo: val });
});
showEvalEl.addEventListener('change', () => chrome.storage.local.set({ showEval: showEvalEl.checked }));
multiPv2El.addEventListener('change', () => chrome.storage.local.set({ multiPv2: multiPv2El.checked }));
showThreatEl.addEventListener('change', () => chrome.storage.local.set({ showThreat: showThreatEl.checked }));
humanizeDelayEl.addEventListener('change', () => chrome.storage.local.set({ humanizeDelay: humanizeDelayEl.checked }));

movetimeEl.addEventListener('input', () => {
  const val = Number(movetimeEl.value);
  movetimeValEl.textContent = val;
  chrome.storage.local.set({ movetimeMs: val });
});

depthEl.addEventListener('input', () => {
  const val = Number(depthEl.value);
  depthValEl.textContent = val;
  chrome.storage.local.set({ depth: val });
});

document.getElementById('openHelp').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('help.html') });
});
