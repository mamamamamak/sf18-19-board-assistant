const TEXTS = {
  ru: {
    heroBadge: 'Chrome MV3 • Offline WASM',
    heroTitle: 'Умный шахматный ассистент для Chess.com и Lichess',
    heroSub: 'Локальный движок Stockfish 18 и Stockfish 19 прямо в браузере. Мгновенный расчёт позиции, SVG-оверлей, режим пули и гибкая настройка.',
    btnFeatures: 'Возможности',
    btnInstall: 'Установка',
    f1Title: 'Stockfish 18 & 19 WASM',
    f1Desc: 'Обе однопоточные сборки работают локально в offscreen-воркере без интернета и задержек сервера.',
    f2Title: 'Режим пули',
    f2Desc: 'Дебаунс 25 мс, лимит расчёта 70 мс и быстрые клики автохода для игр 1+0.',
    f3Title: 'Автоход и джиттер',
    f3Desc: 'Опциональный автоклик лучшего хода с поддержкой превращения пешек и случайной задержкой.',
    f4Title: 'MultiPV & Угрозы',
    f4Desc: 'Вторая линия (голубая стрелка) и ожидаемый ответ соперника (оранжевый пунктир) в экспериментальном блоке.',
    installTitle: 'Быстрый старт',
    s1: 'Открой <code>chrome://extensions</code> и включи <b>Developer mode</b>.',
    s2: 'Нажми <b>Load unpacked</b> и выбери папку <code>chess-ext</code>.',
    s3: 'Зайди на <code>chess.com</code> или <code>lichess.org</code> — версия в углу попапа синхронизирована с этим сайтом.'
  },
  en: {
    heroBadge: 'Chrome MV3 • Offline WASM',
    heroTitle: 'Smart Chess Assistant for Chess.com & Lichess',
    heroSub: 'Local Stockfish 18 and Stockfish 19 engines running directly in your browser. Instant evaluation, SVG overlay, bullet mode, and custom settings.',
    btnFeatures: 'Features',
    btnInstall: 'Install',
    f1Title: 'Stockfish 18 & 19 WASM',
    f1Desc: 'Both single-threaded WASM builds run offline inside an offscreen worker with zero server latency.',
    f2Title: 'Bullet Mode',
    f2Desc: '25 ms debounce, 70 ms search cap, and fast auto-move clicks tuned for 1+0 bullet.',
    f3Title: 'Auto-move & Jitter',
    f3Desc: 'Optional best-move auto-click with pawn promotion support and randomized delay.',
    f4Title: 'MultiPV & Threats',
    f4Desc: 'Secondary line (blue arrow) and expected opponent reply (dashed orange) in Experimental.',
    installTitle: 'Quick Start',
    s1: 'Open <code>chrome://extensions</code> and enable <b>Developer mode</b>.',
    s2: 'Click <b>Load unpacked</b> and select the <code>chess-ext</code> folder.',
    s3: 'Open <code>chess.com</code> or <code>lichess.org</code> — the popup corner version stays synced with this site.'
  }
};

let currentLang = 'ru';
const langBtn = document.getElementById('langToggle');

function applyLang(lang) {
  currentLang = lang;
  const dict = TEXTS[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.innerHTML = dict[k];
  });
  langBtn.textContent = lang === 'ru' ? 'EN' : 'RU';
}

langBtn.addEventListener('click', () => {
  applyLang(currentLang === 'ru' ? 'en' : 'ru');
});

async function syncVersion() {
  try {
    const res = await fetch('/api/version');
    if (!res.ok) return;
    const data = await res.json();
    const ver = `v${data.version}`;
    document.getElementById('siteVersion').textContent = ver;
    document.getElementById('footerVer').textContent = `${data.name} • ${ver}`;
  } catch {
    // keep fallback version
  }
}

syncVersion();
