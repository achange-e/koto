(function () {
  'use strict';

  const hasOwn = (obj, key) => !!obj && Object.prototype.hasOwnProperty.call(obj, key);
  function openDialogSafe(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      try { if (!dlg.open) dlg.showModal(); return; } catch (_) {}
    }
    dlg.setAttribute('open', '');
    dlg.classList.add('dialog-fallback-open');
  }
  function closeDialogSafe(dlg) {
    if (!dlg) return;
    dlg.classList.remove('dialog-fallback-open');
    if (typeof dlg.close === 'function') {
      try { if (dlg.open) dlg.close(); return; } catch (_) {}
    }
    dlg.removeAttribute('open');
  }

  const DATA = window.KOTO_DATA || {};
  const KANA = DATA.kanaCourse || { units: [], chart: { seion: [], dakuon: [], yoon: [] } };
  const VOCAB = DATA.vocabBooks || { books: [], words: [] };
  const OPENJLPT = DATA.openJlptVocab || { blocks: {}, studyBlocks: [] };
  const OPEN_BLOCKS = OPENJLPT.blocks || {};
  const OPEN_STUDY_BLOCKS = Array.isArray(OPENJLPT.studyBlocks) ? OPENJLPT.studyBlocks : [];
  const OPEN_WORDS = Object.values(OPEN_BLOCKS).flat();
  const OPEN_TARGET_WORDS = OPENJLPT.targetBlocks || {};
  const GRAMMAR = DATA.grammarCourse || { stages: [], lessons: [] };
  const TOOLS = DATA.toolsData || { verbs: [], falseFriends: [] };
  const READING = DATA.readingMaterials || { items: [] };
  const READING_ITEMS = Array.isArray(READING.items) ? READING.items : [];

  const BOOKS = VOCAB.books || [];
  const WORDS = VOCAB.words || [];
  const ALL_WORDS = [...WORDS, ...OPEN_WORDS];
  const WORD_BY_ID = new Map(ALL_WORDS.map((word) => [word.id, word]));

  // 中文释义闸门：OpenJLPT 的 N4~N1 词条还有一部分 meaning 是英文原文（标记“待中文校订”），
  // 这些词只能留在自己等级的题库里，绝不能作为干扰项混进 N5 选项（就是 menu / Mama 的来源）。
  const CJK_GLOSS_RE = /[\u3040-\u30ff\u3400-\u9fff]/;
  const hasChineseGloss = (word) => !!word && CJK_GLOSS_RE.test(String(word.meaning || ''));
  const chineseGlossWords = (list) => (Array.isArray(list) ? list : []).filter(hasChineseGloss);
  const ZH_WORDS = chineseGlossWords(WORDS);
  const ZH_ALL_WORDS = chineseGlossWords(ALL_WORDS);

  const OPEN_COUNTS = Object.fromEntries(Object.entries(OPEN_BLOCKS).map(([level, words]) => [level, words.length]));
  const OPEN_CUMULATIVE = {
    n5: OPEN_COUNTS.n5 || 0,
    n4: (OPEN_COUNTS.n5 || 0) + (OPEN_COUNTS.n4 || 0),
    n3: (OPEN_COUNTS.n5 || 0) + (OPEN_COUNTS.n4 || 0) + (OPEN_COUNTS.n3 || 0),
    n2: (OPEN_TARGET_WORDS.n2Cumulative || []).length || ((OPEN_COUNTS.n5 || 0) + (OPEN_COUNTS.n4 || 0) + (OPEN_COUNTS.n3 || 0) + (OPEN_COUNTS.n2 || 0)),
    n1: (OPEN_TARGET_WORDS.n1Cumulative || []).length || OPEN_WORDS.length
  };
  const VOCAB_TARGETS = { n2: 6000, n1: 10000 };
  const LESSONS = GRAMMAR.lessons || [];
  const STAGES = GRAMMAR.stages || [];
  const VERBS = TOOLS.verbs || [];
  const FALSE_FRIENDS = TOOLS.falseFriends || [];

  const STORAGE_KEY = 'koto-4-progress-v1';
  const LEGACY_KEY = 'koto-3-progress-v1';
  const LOG_KEY = 'koto-4-logs-v1';
  const TODAY = new Date().toISOString().slice(0, 10);
  const VIEWS = ['today', 'kana', 'vocab', 'grammar', 'studio'];
  const SPEECH_RATES = [0.7, 0.85, 1];

  const DEFAULTS = {
    view: 'today',
    theme: 'light',
    autoPlayAudio: false,
    cloudBannerDismissed: false,
    sound: true,
    xp: 0,
    onboarded: false,
    quests: { date: '', k1: false, k2: false, k3: false, k4: false, sealed: false },
    achievements: [],
    examBest: {},
    todayQuestProgress: { kana: 0, vocab: 0, grammar: 0, reading: 0 },
    furigana: 'always',
    speechRate: 1,
    freeJump: false,
    goal: 20,
    streak: 0,
    lastStudy: '',
    minutes: 0,
    questions: 0,
    kanaDone: [],
    grammarDone: [],
    vocabDone: [],
    slainWords: {},
    srs: {},
    book: 'n5',
    batchSize: 8,
    vocabBlockSize: 'all',
    vocabTab: 'books',
    readingZh: false,          // 分级阅读：中文译文开关
    readingFurigana: null,     // 初次打开时沿用全局注音设置
    grammarStage: 'stage1',
    toolsTab: 'verbs',
    kanaStats: {},
    vocabEndlessStats: {},
    bestCombo: 0,
    vocabBestCombo: 0,
    endlessVocabCfg: {
      scope: 'n5',          // 'today_new' | 'today_due' | 'learned' | 'weak' | 'n5' | 'n4' | 'n3' | 'n2' | 'n1' | 'all'
      mode: 'mix',          // 'mix' | 'listen_mean' | 'listen_kana' | 'kana_mean' | 'kanji_kana' | 'mean_kana'
      autoNext: true
    },
    endlessCfg: {
      scope: 'firstN',      // 'firstN' | 'range' | 'seion' | 'learned' | 'dakuonOnly' | 'dakuon' | 'all' | 'weak' | 'custom'
      firstN: 10,           // 4..46
      mode: 'mix',          // 'mix' | 'pair' | 'read' | 'listen'
      autoNext: true,
      customRows: ['あ行', 'か行'],
      customKana: ['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け', 'こ'],
      rangeStart: 5,        // 自选区间：清音序号起点（1..46，含）
      rangeEnd: 10          // 自选区间：清音序号终点（1..46，含），与起点至少构成 2 个假名
    }
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  // 自选区间（第 N ～ 第 M 个清音）的归一化：序号取整并限制在 1..max；用户刚编辑的一端保持不动、另一端跟随（见 keep），预设值起点>终点时整体对调，至少保留 2 个假名。
  // keep 指明用户刚编辑的是哪一端（'start' | 'end'）：该端保持用户输入，另一端顺延适配；
  // 预设 / 持久化值（keep 为空）在起点>终点时才整体对调。
  function sanitizeRangePair(start, end, max = 46, keep = '') {
    const toInt = (v, fallback) => {
      const n = v == null || v === '' ? NaN : Math.round(Number(v));
      return Number.isFinite(n) ? n : fallback;
    };
    let s = Math.max(1, Math.min(max, toInt(start, 5)));
    let e = Math.max(1, Math.min(max, toInt(end, 10)));
    if (e < s) {
      if (keep === 'start') e = Math.min(max, s + 1);
      else if (keep === 'end') s = Math.max(1, e - 1);
      else { const t = s; s = e; e = t; }
    }
    if (e === s) {
      if (e < max) e++;
      else if (s > 1) s--;
    }
    return { start: s, end: e };
  }

  function normalizeSlainWords(saved) {
    return Object.fromEntries(Object.entries(saved || {}).filter(([id, value]) => value === true && WORD_BY_ID.has(id)));
  }

  // 学习遥测只随进度存档。累计值独立于滚动明细，中位数从明细计算。
  const TELEMETRY_LIMIT = 1500;
  const KANA_BUCKETS = [['1-2', '1–2 拍'], ['3', '3 拍'], ['4', '4 拍'], ['5+', '5+ 拍']];
  const HAS_KANJI = /\p{Script=Han}/u;
  const DRILL_MODES = { listen_mean: 'audio_meaning', listen_kana: 'audio_kana', kana_mean: 'kana_meaning' };

  function emptyTelemetry() {
    return { version: 1, events: [], agg: { total: 0, byMode: {}, byKanaLen: {}, byLevel: {} } };
  }

  function kanaBucket(len) {
    return len <= 2 ? '1-2' : len >= 5 ? '5+' : String(len);
  }

  function tallyTelemetry(agg, event) {
    const add = (stats) => {
      stats.total++;
      stats.correct = (stats.correct || 0) + Number(event.correct);
      // 挂机仍计入样本与正确率，保留截断值供复核，排除在均值之外。
      stats.rtSum = (stats.rtSum || 0) + (event.capped ? 0 : event.rtMs);
      stats.rtCount = (stats.rtCount || 0) + (event.capped ? 0 : 1);
    };
    add(agg);
    if (agg.byHasKanjiCue == null) agg.byHasKanjiCue = {};
    for (const [groups, key] of [
      [agg.byMode, event.mode], [agg.byHasKanjiCue, event.hasKanjiCue],
      [agg.byKanaLen, kanaBucket(event.kanaLen)], [agg.byLevel, event.level]
    ]) {
      if (!hasOwn(groups, key)) groups[key] = { total: 0 };
      add(groups[key]);
    }
  }

  function normalizeTelemetry(saved) {
    const result = emptyTelemetry();
    if (saved?.version !== 1 || !Array.isArray(saved.events)) return result;
    const events = saved.events.filter((e) => e && Number.isFinite(e.ts) && Math.abs(e.ts) <= 8.64e15 &&
      ['drill', 'block'].includes(e.source) && typeof e.mode === 'string' && typeof e.level === 'string' &&
      typeof e.hasKanjiCue === 'boolean' && typeof e.correct === 'boolean' && typeof e.kana === 'string' &&
      Number.isInteger(e.kanaLen) && e.kanaLen >= 0 && e.rtMs >= 120 && e.rtMs <= 60000 && Number.isFinite(e.rtMs));
    result.events = events.slice(-TELEMETRY_LIMIT);
    const { agg } = saved;
    const validStats = (s) => s && ['total', 'correct', 'rtSum', 'rtCount'].every((k) =>
      Number.isSafeInteger(s[k]) && s[k] >= 0) && s.correct <= s.total && s.rtCount <= s.total;
    if (validStats(agg) && agg.total >= events.length && agg.total > 0 &&
        [agg.byMode, agg.byHasKanjiCue, agg.byKanaLen, agg.byLevel].every((groups) =>
          groups && !Array.isArray(groups) && Object.values(groups).every(validStats) &&
          Object.values(groups).reduce((n, group) => n + group.total, 0) === agg.total)) {
      result.agg = agg;
    } else {
      // 仅在摘要缺损时重建，正常读档不能用最近 1500 条覆盖历史累计。
      events.forEach((event) => tallyTelemetry(result.agg, event));
    }
    return result;
  }

  function recordVocabAnswer(q, correct, gaveUp = false) {
    if (room.visibleQuestion !== q) return;
    const elapsed = performance.now() - room.questionShownAt;
    const drill = room.kind === 'endless_vocab';
    const word = drill ? q.item : q.word;
    const mode = drill ? (DRILL_MODES[q.qType] || q.qType) : q.studyMode;
    // 中文释义不算日语汉字线索。中选日的词块题在选项中也会露出日语汉字。
    const hasKanjiCue = mode === 'mean_word' ? q.choices.some((s) => HAS_KANJI.test(s))
      : mode === 'kanji_meaning' || (mode === 'kanji_kana' && HAS_KANJI.test(q.display));
    const kana = String(word.kana || '');
    const event = {
      ts: Date.now(), source: drill ? 'drill' : 'block', mode, hasKanjiCue,
      level: word.level || room.data.level || '未知', wordId: word.id, kana,
      kanaLen: (kana.normalize('NFKC').match(/[\p{Script=Hiragana}\p{Script=Katakana}ー]/gu) || []).length,
      correct, rtMs: Math.max(120, Math.min(60000, Math.round(elapsed)))
    };
    if (gaveUp) event.gaveUp = true;
    if (elapsed > 60000) event.capped = true;
    const { events, agg } = state.telemetry;
    tallyTelemetry(agg, event);
    events.push(event);
    if (events.length > TELEMETRY_LIMIT) events.shift();
  }

  // 旧版 0.75 / 1 / 1.15 按最近的可用档迁移，存档只保留一个语速来源。
  function migrateSpeechRate({ rate, speechRate, ...saved }) {
    const value = Number(speechRate ?? rate);
    saved.speechRate = SPEECH_RATES.includes(value) ? value
      : speechRate == null && value === 0.75 ? 0.7 : DEFAULTS.speechRate;
    return saved;
  }

  let localSpeechRateMissing = true;
  let localTelemetryMissing = true;
  function loadState() {
    try {
      let raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) {
        const old = JSON.parse(localStorage.getItem(LEGACY_KEY) || '{}');
        raw = {
          theme: old.theme || DEFAULTS.theme,
          furigana: old.furigana || DEFAULTS.furigana,
          rate: old.rate,
          streak: old.streak || 0
        };
      }
      const rc = sanitizeRangePair(raw.endlessCfg?.rangeStart, raw.endlessCfg?.rangeEnd, 46);
      localTelemetryMissing = raw.telemetry == null;
      localSpeechRateMissing = raw.speechRate == null;
      return {
        ...DEFAULTS,
        ...migrateSpeechRate(raw),
        kanaDone: Array.isArray(raw.kanaDone) ? raw.kanaDone : [],
        grammarDone: Array.isArray(raw.grammarDone) ? raw.grammarDone : [],
        vocabDone: Array.isArray(raw.vocabDone) ? raw.vocabDone : [],
        telemetry: normalizeTelemetry(raw.telemetry),
        slainWords: normalizeSlainWords(raw.slainWords),
        srs: raw && typeof raw.srs === 'object' && raw.srs ? { ...raw.srs } : {},
        kanaStats: raw && typeof raw.kanaStats === 'object' && raw.kanaStats ? { ...raw.kanaStats } : {},
        vocabEndlessStats: raw && typeof raw.vocabEndlessStats === 'object' && raw.vocabEndlessStats ? { ...raw.vocabEndlessStats } : {},
        bestCombo: Number(raw.bestCombo) || 0,
        vocabBestCombo: Number(raw.vocabBestCombo) || 0,
        endlessVocabCfg: {
          ...DEFAULTS.endlessVocabCfg,
          ...(raw.endlessVocabCfg || {})
        },
        endlessCfg: {
          ...DEFAULTS.endlessCfg,
          ...(raw.endlessCfg || {}),
          firstN: Math.max(4, Math.min(46, Number(raw.endlessCfg?.firstN) || DEFAULTS.endlessCfg.firstN)),
          rangeStart: rc.start,
          rangeEnd: rc.end,
          customRows: Array.isArray(raw.endlessCfg?.customRows) && raw.endlessCfg.customRows.length
            ? raw.endlessCfg.customRows
            : [...DEFAULTS.endlessCfg.customRows],
          customKana: Array.isArray(raw.endlessCfg?.customKana) && raw.endlessCfg.customKana.length
            ? raw.endlessCfg.customKana
            : [...DEFAULTS.endlessCfg.customKana]
        }
      };
    } catch (_) {
      return {
        ...DEFAULTS,
        telemetry: emptyTelemetry(),
        kanaDone: [], grammarDone: [], vocabDone: [], srs: {}, kanaStats: {},
        endlessCfg: {
          ...DEFAULTS.endlessCfg,
          customRows: [...DEFAULTS.endlessCfg.customRows],
          customKana: [...DEFAULTS.endlessCfg.customKana]
        }
      };
    }
  }

  let state = loadState();
  let desktopProgressPending = !!window.chrome?.webview;
  let studyLogs = (() => {
    try {
      const arr = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  })();
  const FEEDBACK_KEY = 'koto-feedback-v1';
  let feedbackItems = (() => {
    try { const arr = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || '[]'); return Array.isArray(arr) ? arr : []; } catch (_) { return []; }
  })();
  function saveFeedbackItem(item) {
    feedbackItems.push(item);
    if (feedbackItems.length > 300) feedbackItems = feedbackItems.slice(-300);
    try { localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedbackItems)); } catch (_) {}
    try { if (window.chrome && window.chrome.webview) window.chrome.webview.postMessage('FEEDBACK:' + JSON.stringify(item)); } catch (_) {}
    renderStudio();
    toast('反馈已保存');
  }
  function exportFeedback() {
    const lines = feedbackItems.map((x) => JSON.stringify(x)).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines], { type: 'application/x-ndjson' })); a.download = 'koto-feedback.jsonl'; a.click();
  }

  function medianRtMs(events) {
    if (!events.length) return null;
    const times = events.map((e) => e.rtMs).sort((a, b) => a - b);
    const mid = Math.floor(times.length / 2);
    return times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
  }

  function telemetrySummary({ agg, events }) {
    return {
      accuracy: agg.total ? agg.correct / agg.total : null,
      meanRtMs: agg.rtCount ? Math.round(agg.rtSum / agg.rtCount) : null,
      cappedCount: agg.total - (agg.rtCount || 0),
      medianRtMs: medianRtMs(events),
      medianSampleSize: events.length
    };
  }

  function telemetryCsv(events) {
    const cell = (value) => {
      let s = String(value);
      if (/^\s*[=+@-]/.test(s)) s = "'" + s;
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const header = 'timestamp,source,mode,hasKanjiCue,level,kana,kanaLen,correct,rtMs';
    const rows = events.map((e) => [
      new Date(e.ts).toISOString(), e.source, e.mode, e.hasKanjiCue, e.level, e.kana, e.kanaLen, e.correct, e.rtMs
    ].map(cell).join(','));
    return '\uFEFF' + [header, ...rows].join('\r\n') + '\r\n';
  }

  function exportTelemetry(format) {
    const now = new Date();
    const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('');
    const { version, agg, events } = state.telemetry;
    const csv = format === 'csv';
    const content = csv ? telemetryCsv(events) : JSON.stringify({
      exportedAt: now.toISOString(), appVersion: '4.1.0', version, agg, summary: telemetrySummary(state.telemetry), events
    }, null, 2);
    const blob = new Blob([content], { type: csv ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = `koto-study-telemetry-${date}.${format}`;
    // 在用户点击内发起下载，给 WebView2 留出读取 Blob 的时间。
    a.hidden = true;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  let currentView = VIEWS.includes(state.view) ? state.view : 'today';
  let kanaDrawerOpen = false;
  let kanaChartOpen = false;
  let chartMode = 'both';
  let selectedChartKana = null;
  let vocabLevelFilter = '全部';
  let vocabSearchQuery = '';
  let slainLevel = '全部';
  let slainQuery = '';
  const SLAIN_PAGE_SIZE = 60;
  let slainLimit = SLAIN_PAGE_SIZE;
  let falseSearchQuery = '';
  let selectedVerbId = VERBS[0]?.id || '';
  let reviewState = { flipped: false, extraPool: [], extraIndex: 0 };

  let room = {
    open: false,
    kind: '',        // 'kana' | 'vocab' | 'grammar' | 'mini' | 'endless_kana'
    data: null,
    step: 1,
    studyIndex: 0,   // Step 1 index (kana item or vocab card)
    qIndex: 0,       // Quiz question index (preserved when viewing earlier steps!)
    queue: [],
    originalCount: 0,
    firstCorrect: 0,
    answered: false,
    lastCorrect: false,
    selected: '',
    star: [],
    dissect: false,
    finished: false,
    startedAt: 0,
    endless: null    // { pool, currentQ, lastHira, combo, maxCombo, total, right, sessionWeak, autoTimer }
  };

  let applyingCloudMerge = false;
  function save() {
    state.view = currentView;
    const payload = JSON.stringify(state);
    try { localStorage.setItem(STORAGE_KEY, payload); } catch (_) {}
    try {
      if (!desktopProgressPending && window.chrome?.webview) {
        window.chrome.webview.postMessage('SAVE:' + payload);
      }
    } catch (_) {}
    if (!applyingCloudMerge && window.KotoCloudSync) {
      window.KotoCloudSync.scheduleSync(buildCloudSyncCtx(), 10000);
    }
  }

  function appendStudyLog(reason, xpDelta) {
    const entry = {
      time: new Date().toISOString(),
      date: new Date().toISOString().slice(0, 10),
      reason: String(reason || '学习记录'),
      xpDelta: Number(xpDelta) || 0,
      totalXp: Number(state.xp) || 0,
      questions: Number(state.questions) || 0,
      minutes: Number(state.minutes) || 0
    };
    studyLogs.push(entry);
    if (studyLogs.length > 200) studyLogs = studyLogs.slice(-200);
    try { localStorage.setItem(LOG_KEY, JSON.stringify(studyLogs)); } catch (_) {}
    try {
      if (window.chrome && window.chrome.webview) {
        window.chrome.webview.postMessage('LOG:' + JSON.stringify(entry));
      }
    } catch (_) {}
  }

  function touchStudyDay(addMinutes) {
    if (addMinutes > 0) state.minutes = (state.minutes || 0) + addMinutes;
    if (state.lastStudy !== TODAY) {
      state.streak = (state.streak || 0) + 1;
      state.lastStudy = TODAY;
    }
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function applyPrefs() {
    document.documentElement.dataset.theme = state.theme;
    document.body.dataset.theme = state.theme;
    document.body.dataset.furigana = state.furigana;
    const fjSide = $('#freeJumpSide');
    if (fjSide) fjSide.checked = !!state.freeJump;
    const streakEl = $('#streakCount');
    if (streakEl) streakEl.textContent = state.streak || 0;
    if (window.AndroidShell && typeof window.AndroidShell.setStatusBar === 'function') {
      try { window.AndroidShell.setStatusBar(state.theme === 'dark'); } catch (_) {}
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', state.theme === 'dark' ? '#171614' : '#F5F0E6');
  }

  function initHeader() {
    const now = new Date();
    const h = now.getHours();
    const greet = h < 11 ? 'おはようございます' : h < 18 ? 'こんにちは' : 'こんばんは';
    const gEl = $('#greeting');
    const dEl = $('#todayDate');
    if (gEl) gEl.textContent = greet;
    if (dEl) dEl.textContent = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' });
  }

  // ===== Japanese Speech Engine (offline -> desktop bridge -> Android/online -> ja-JP fallback) =====
  function speechRateControls() {
    return `<div class="speech-rate" role="group" aria-label="朗读语速">
      ${SPEECH_RATES.map((rate) => `<button type="button" data-speech-rate="${rate}"
        aria-pressed="${state.speechRate === rate}">×${rate === 1 ? '1.0' : rate}</button>`).join('')}
    </div>`;
  }

  function setSpeechRate(rate) {
    if (!SPEECH_RATES.includes(rate)) return;
    state.speechRate = rate;
    localSpeechRateMissing = false;
    $$('[data-speech-rate]').forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.speechRate) === rate));
    });
    save();
  }

  let speakTimer = null;
  let speechRetryTimer = null;
  let speechRequestId = 0;
  let pendingTtsRequest = null;
  let voiceListener = null;
  let androidSpeaking = false;
  function splitMoraText(t) {
    const s = String(t || '').trim();
    if (!/^[\u3041-\u3096\u30A1-\u30FAー]+$/.test(s)) return s;
    const out = [];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i], nx = s[i + 1];
      if (nx && /[ゃゅょぁぃぅぇぉゎャュョァィゥェォヮ]/.test(nx)) {
        out.push(ch + nx);
        i++;
      } else {
        out.push(ch);
      }
    }
    return out.length > 1 ? out.join('、') : s;
  }

  function pickJaVoice(synth) {
    const voices = synth && typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const ja = voices.filter((v) => /^ja([-_]|$)/i.test(v.lang)
      || (!v.lang && /nanami|keita|haruka|ayumi|ichiro|sayaka|kyoko|o-ren|japanese|日本語/i.test(v.name || '')));
    if (!ja.length) return null;
    return ja.find((v) => /nanami|keita|haruka|ayumi|ichiro|sayaka|kyoko|o-ren/i.test(String(v.name || ''))) || ja[0];
  }

  function isPureKanaText(text) {
    const s = String(text || '').trim();
    return s.length >= 2 && s.length <= 10 && /^[\u3041-\u3096\u30A1-\u30FAー]+$/.test(s);
  }

  function sequenceFromOffline(clean) {
    if (!isPureKanaText(clean)) return null;
    const parts = splitMoraText(clean).split('、');
    return parts.length > 1 && parts.every((p) => lookupOfflineAudio(p)) ? parts : null;
  }

  function speakWithJaVoice({ clean, rate, id, onEnded }) {
    const synth = window.speechSynthesis;
    if (!synth || id !== speechRequestId) return false;
    const voice = pickJaVoice(synth);
    if (!voice) return false;
    clearTimeout(speakTimer);
    // Chromium 的 cancel 和 speak 必须分开，避免下一句被取消。
    try { synth.cancel(); } catch (_) {}
    try { if (synth.paused && typeof synth.resume === 'function') synth.resume(); } catch (_) {}
    speakTimer = setTimeout(() => {
      if (id !== speechRequestId) return;
      try {
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = 'ja-JP';
        u.voice = voice;
        u.rate = rate;
        window.__kotoActiveUtterance = u;
        u.onend = () => {
          if (window.__kotoActiveUtterance !== u) return;
          window.__kotoActiveUtterance = null;
          if (id === speechRequestId) onEnded?.();
        };
        u.onerror = () => {
          if (window.__kotoActiveUtterance === u) window.__kotoActiveUtterance = null;
          if (id === speechRequestId) toast('这段日语暂时无法播放，请检查系统日语声音。');
        };
        synth.speak(u);
      } catch (_) {
        window.__kotoActiveUtterance = null;
        if (id === speechRequestId) toast('这段日语暂时无法播放，请检查系统日语声音。');
      }
    }, 50);
    return true;
  }

  function stopVoiceWatch() {
    clearTimeout(speechRetryTimer);
    if (voiceListener) window.speechSynthesis?.removeEventListener?.('voiceschanged', voiceListener);
    voiceListener = null;
  }

  function fallbackSpeech(request) {
    const { id } = request;
    if (id !== speechRequestId) return;
    const synth = window.speechSynthesis;
    if (speakWithJaVoice(request)) return;
    const unavailable = () => toast('当前设备无日语语音包且未联网，核心课程离线音频仍可正常播放');
    if (!synth || synth.getVoices?.().length) { unavailable(); return; }
    // 声线列表可能异步到达。事件与轮询只允许其中一个启动朗读。
    let attempts = 0;
    const retry = () => {
      if (id !== speechRequestId || voiceListener !== retry) return;
      clearTimeout(speechRetryTimer);
      if (speakWithJaVoice(request)) { stopVoiceWatch(); return; }
      if (++attempts >= 10) { stopVoiceWatch(); unavailable(); return; }
      speechRetryTimer = setTimeout(retry, 150);
    };
    voiceListener = retry;
    synth.addEventListener?.('voiceschanged', retry);
    speechRetryTimer = setTimeout(retry, 100);
  }

  function playTtsAudio(url, request) {
    if (request.id !== speechRequestId) return;
    const failed = () => fallbackSpeech(request);
    if (!playOffline(url, request.rate, failed, { onEnded: request.onEnded })) failed();
  }

  const KANA_TTS_OVERRIDES = {
    'こんにちは': 'コンニチワ', 'こんばんは': 'コンバンワ', 'それでは': 'ソレデワ',
    'では': 'デワ', 'または': 'マタワ', 'あるいは': 'アルイワ',
    'じつは': 'ジツワ', 'ひいては': 'ヒイテワ', 'もしくは': 'モシクワ',
    'きをつける': 'キオツケル', 'やむをえない': 'ヤムオエナイ'
  };
  function resolveOnlineTtsText(clean) {
    if (!/^[ぁ-ゖー]+$/.test(clean)) return clean;
    return KANA_TTS_OVERRIDES[clean] || clean.replace(/[ぁ-ゖ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));
  }

  function playOnlineTtsCascade(onlineText, request) {
    if (request.id !== speechRequestId) return;
    const encoded = encodeURIComponent(onlineText);
    const baiduUrl = 'https://fanyi.baidu.com/gettts?lan=jp&text=' + encoded + '&spd=3&source=web';
    const youdaoUrl = 'https://dict.youdao.com/dictvoice?audio=' + encoded + '&le=jap';
    const isSentence = onlineText.length >= 7 || /[。、？！?!，,]/.test(onlineText);
    const queue = isSentence ? [baiduUrl, youdaoUrl] : [youdaoUrl, baiduUrl];
    let idx = 0;
    const tryNext = () => {
      if (request.id !== speechRequestId) return;
      if (idx >= queue.length) { fallbackSpeech(request); return; }
      const url = queue[idx++];
      if (!playOffline(url, request.rate, tryNext, { onEnded: request.onEnded })) tryNext();
    };
    tryNext();
  }

  let autoPlayTimer;
  function isAutoPlayAudioEnabled() {
    return state.autoPlayAudio === true;
  }

  function syncAutoPlaySwitches() {
    $$('[data-toggle-autoplay]').forEach(input => { input.checked = isAutoPlayAudioEnabled(); });
  }

  function setAutoPlayAudio(enabled) {
    state.autoPlayAudio = enabled === true;
    state.autoPlayAudioChangedAt = Date.now();
    if (!enabled) clearTimeout(autoPlayTimer);
    save();
    syncAutoPlaySwitches();
    toast(enabled ? '已开启切题自动发音' : '已关闭切题自动发音');
  }

  function autoPlaySwitch(profile = false) {
    return `<label class="switch-line${profile ? ' autoplay-setting' : ' auto-toggle compact autoplay-pill'}">
      ${profile ? '' : '<span>自动发音</span>'}
      <input type="checkbox" data-toggle-autoplay ${profile ? 'id="autoPlayAudioProfile"' : ''}
        aria-label="切题自动发音" ${isAutoPlayAudioEnabled() ? 'checked' : ''}><i></i>
    </label>`;
  }

  function maybeAutoPlayAudio(text) {
    clearTimeout(autoPlayTimer);
    if (!text || !isAutoPlayAudioEnabled()) return;
    autoPlayTimer = setTimeout(() => {
      if (isAutoPlayAudioEnabled() && !shadowCapture) speakJapanese(text);
    }, 100);
  }

  function speakJapanese(text, { rate = state.speechRate, moraSplit, onEnded, skipOffline, skipBridge } = {}) {
    if (!text) return;
    const clean = String(text).replace(/<[^>]*>/g, '').trim();
    if (!clean) return;
    if (shadowCapture) { toast('请先停止跟读录音，再播放原声'); return; }
    stopAudio();
    const parts = moraSplit === true ? sequenceFromOffline(clean) : null;
    if (parts) { playSequence(parts, rate, onEnded); return; }
    const id = speechRequestId;
    const missing = () => {
      if (id !== speechRequestId) return;
      const onlineText = resolveOnlineTtsText(clean);
      const request = { clean: onlineText, rawKana: clean, rate, id, onEnded };
      if (!skipBridge && window.chrome?.webview) {
        pendingTtsRequest = request;
        try { window.chrome.webview.postMessage('TTS:' + request.id + '|' + onlineText); return; }
        catch (_) { pendingTtsRequest = null; }
      }
      // Android 的 speak 只回报是否已接单。交替对比需要能回报真正结束的播放通道。
      if (!onEnded && typeof window.AndroidTTS?.speak === 'function') {
        try {
          androidSpeaking = window.AndroidTTS.speak(onlineText, rate) !== false;
          if (androidSpeaking) return;
        } catch (_) {}
      }
      playOnlineTtsCascade(onlineText, request);
    };
    if (skipOffline || !playOffline(clean, rate, missing, { onEnded })) missing();
  }
  // 保留页面外部调用的参数顺序。
  window.speakJapanese = (text, rate, moraSplit, skipOffline, skipBridge) =>
    speakJapanese(text, { rate: Number(rate) || state.speechRate, moraSplit, skipOffline, skipBridge });

  // ===== Tokyo Pitch Accent SVG Renderer =====
  function hasVerifiedPitch(w) {
    if (String(w?.id || '').startsWith('openjlpt-') && w.pitchVerified !== true) return false;
    return Number.isInteger(w?.pitch) && w.pitch >= 0;
  }

  function renderWordPitch(w) {
    return hasVerifiedPitch(w) ? renderPitchSvg(w.morae, w.pitch)
      : '<div class="pitch-pending section-sub">音调待核实 · 请以七海原声为准</div>';
  }

  function wordShadowToolbar(w) {
    return shadowToolbar(w.kana, { kana: w.kana, pitch: hasVerifiedPitch(w) ? w.pitch : null });
  }

  function renderPitchSvg(morae, pitchVal) {
    const arr = Array.isArray(morae) && morae.length ? morae : ['あ'];
    const n = arr.length;
    const num = Math.max(0, Math.min(n, Number(pitchVal) || 0));
    const step = 30, padL = 20;
    const hasTail = (num === 0 || (num >= 2 && num === n));
    const tail = hasTail ? 28 : 10;
    const w = padL + (n - 1) * step + tail + 34;
    const lowY = 30, highY = 10;
    const x = (i) => padL + i * step;

    const levels = arr.map((_, i) => {
      if (num === 0) return i === 0 ? lowY : highY;
      if (num === 1) return i === 0 ? highY : lowY;
      return (i > 0 && i < num) ? highY : lowY;
    });

    const pathD = levels.map((y, i) => `${i ? 'L' : 'M'} ${x(i)} ${y}`).join(' ');
    const hasFall = (num === 1 && n > 1) || (num >= 2 && num < n);
    const fallFrom = num === 1 ? 0 : num - 1;
    const helperX = x(n);
    const circleLabels = ['⓪', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'];

    return `<svg class="pitch-svg" width="${w}" height="56" viewBox="0 0 ${w} 56" role="img" aria-label="东京音调 ${num}">
      <path d="${pathD}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      ${hasFall ? `<path d="M ${x(fallFrom)} ${levels[fallFrom]} L ${x(fallFrom + 1)} ${levels[fallFrom + 1]}" fill="none" stroke="var(--vermilion)" stroke-width="2.5" stroke-linecap="round"/>` : ''}
      ${num > 0 ? `<circle cx="${x(num - 1)}" cy="${levels[num - 1]}" r="3.6" fill="var(--vermilion)"/>` : ''}
      ${num === 0 ? `<path d="M ${x(n - 1)} ${levels[n - 1]} L ${helperX} ${highY}" stroke="var(--ink-3)" stroke-dasharray="2.5 3" fill="none"/><circle cx="${helperX}" cy="${highY}" r="3.4" fill="var(--bg-card)" stroke="var(--ink-3)" stroke-width="1.5"/>` : ''}
      ${num >= 2 && num === n ? `<path d="M ${x(n - 1)} ${highY} L ${helperX} ${lowY}" stroke="var(--vermilion)" stroke-dasharray="3 3" fill="none"/><circle cx="${helperX}" cy="${lowY}" r="3.4" fill="var(--bg-card)" stroke="var(--vermilion)" stroke-width="1.5"/>` : ''}
      ${arr.map((m, i) => `<text x="${x(i)}" y="49" text-anchor="middle">${esc(m)}</text>`).join('')}
      <text x="${w - 16}" y="14" text-anchor="middle">${circleLabels[Math.min(circleLabels.length - 1, num)]}</text>
    </svg>`;
  }
  window.renderPitchSvg = renderPitchSvg;

  // ===== Helpers =====
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function bookWords(bookId) {
    return WORDS.filter((w) => w.bookId === bookId);
  }

  function isAvailableWord(word) {
    return !hasOwn(state.slainWords, word.id);
  }

  function bookDoneCount(bookId) {
    const set = new Set(state.vocabDone);
    return bookWords(bookId).filter((w) => isAvailableWord(w) && set.has(w.id)).length;
  }

  function getNextBatch(bookId, size) {
    const all = bookWords(bookId).filter(isAvailableWord);
    const doneSet = new Set(state.vocabDone);
    const fresh = all.filter((w) => !doneSet.has(w.id));
    if (fresh.length) return { words: fresh.slice(0, size), isReviewBatch: false };
    return { words: shuffle(all).slice(0, size), isReviewBatch: true };
  }

  function localDayKey(ts = Date.now()) {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function addSrs(wordId, dueNow = false, markToday = false) {
    if (!wordId) return false;
    const now = Date.now();
    if (!state.srs[wordId]) {
      state.srs[wordId] = {
        interval: dueNow ? 0 : 1,
        ease: 2.5,
        reps: 0,
        dueAt: dueNow ? now : now + 86400000,
        addedAt: now
      };
      return true;
    }
    if (markToday && !state.srs[wordId].addedAt) {
      state.srs[wordId].addedAt = now;
    }
    return false;
  }

  function getDueWords() {
    const now = Date.now();
    return Object.entries(state.srs)
      .filter(([id, meta]) => !hasOwn(state.slainWords, id) && (meta?.dueAt || 0) <= now)
      .sort((a, b) => (a[1].dueAt || 0) - (b[1].dueAt || 0))
      .map(([id]) => WORD_BY_ID.get(id))
      .filter(Boolean);
  }

  function isKanaUnlocked(index) {
    if (state.freeJump || index <= 0) return true;
    const u = KANA.units[index];
    const prev = KANA.units[index - 1];
    return state.kanaDone.includes(u?.id) || state.kanaDone.includes(prev?.id);
  }

  function isGrammarUnlocked(globalIndex) {
    if (state.freeJump || globalIndex <= 0) return true;
    const l = LESSONS[globalIndex];
    const prev = LESSONS[globalIndex - 1];
    return state.grammarDone.includes(l?.id) || state.grammarDone.includes(prev?.id);
  }

  function setView(view, scroll = true) {
    if (view !== currentView) leaveAudioPage();
    currentView = view;
    state.view = view;
    save();
    $$('.view').forEach((el) => el.classList.toggle('active', el.id === `${view}-view`));
    $$('[data-view]').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
    if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== View 1: Kana Foundation & Endless Kana Drill Engine =====
  const CONFUSABLE_MAP = {
    'あ': ['お', 'ぬ', 'め', 'の'], 'お': ['あ', 'す', 'む', 'ぬ'], 'い': ['り', 'こ'], 'う': ['つ', 'ら', 'え'],
    'え': ['ん', 'そ', 'う'], 'か': ['や', 'が'], 'き': ['さ', 'ち', 'ぎ'], 'く': ['へ', 'し', 'て'],
    'け': ['は', 'に', 'た'], 'こ': ['い', 'に', 'た'], 'さ': ['き', 'ち', 'ざ'], 'し': ['つ', 'く', 'じ'],
    'す': ['む', 'お', 'ぬ'], 'せ': ['サ', 'ぜ'], 'そ': ['ろ', 'る', 'ぞ'], 'た': ['に', 'こ', 'け'],
    'ち': ['さ', 'き', 'ら'], 'つ': ['う', 'し', 'て'], 'て': ['そ', 'と', 'で'], 'と': ['こ', 'て', 'ど'],
    'な': ['た', 'は', 'よ'], 'に': ['た', 'こ', 'け'], 'ぬ': ['め', 'ね', 'わ', 'れ'], 'ね': ['わ', 'れ', 'ぬ'],
    'の': ['め', 'ぬ', 'あ'], 'は': ['ほ', 'ま', 'よ', 'ば'], 'ひ': ['し', 'つ', 'び'], 'ふ': ['う', 'ぶ', 'ぷ'],
    'へ': ['く', 'べ', 'ぺ'], 'ほ': ['は', 'ま', 'ぼ'], 'ま': ['ほ', 'は', 'も'], 'み': ['む', 'よ'],
    'む': ['す', 'お', 'み'], 'め': ['ぬ', 'あ', 'の'], 'も': ['ま', 'し'], 'や': ['か', 'ゆ'],
    'ゆ': ['の', 'ぬ', 'め'], 'よ': ['は', 'ま', 'な'], 'ら': ['ち', 'う', 'ろ'], 'り': ['い', 'け'],
    'る': ['ろ', 'そ', 'ぬ'], 'れ': ['わ', 'ね', 'ぬ'], 'ろ': ['る', 'そ', 'ら'], 'わ': ['ね', 'れ', 'ぬ'],
    'を': ['ち', 'お', 'あ'], 'ん': ['え', 'そ', 'く'],
    'ア': ['マ', 'ヤ', 'ナ'], 'イ': ['ト', 'テ', 'リ'], 'ウ': ['ワ', 'フ', 'ク', 'ラ'], 'エ': ['ユ', 'コ', 'ニ'],
    'オ': ['ホ', 'ナ', 'チ'], 'カ': ['力', 'ガ', 'ヤ'], 'キ': ['チ', 'テ', 'モ'], 'ク': ['ケ', 'タ', 'ワ', 'ウ'],
    'ケ': ['ク', 'タ', 'レ', 'テ'], 'コ': ['ユ', 'ヨ', 'ニ'], 'サ': ['セ', 'ナ', 'チ'], 'シ': ['ツ', 'ソ', 'ン'],
    'ス': ['ヌ', 'フ', 'マ'], 'セ': ['サ', 'ヒ', 'モ'], 'ソ': ['ン', 'シ', 'ツ', 'ノ'], 'タ': ['ク', 'ケ', 'ヌ'],
    'チ': ['テ', 'ラ', 'ナ', 'サ'], 'ツ': ['シ', 'ソ', 'ン'], 'テ': ['チ', 'ラ', 'ケ'], 'ト': ['イ', 'ド'],
    'ナ': ['メ', 'ヌ', 'チ', 'サ'], 'ニ': ['コ', 'エ', 'ミ'], 'ヌ': ['メ', 'ス', 'タ', 'ナ'], 'ネ': ['ホ', 'オ', 'メ'],
    'ノ': ['ソ', 'メ', 'ン'], 'ハ': ['ル', 'レ', 'バ'], 'ヒ': ['セ', 'ビ', 'ピ'], 'フ': ['ワ', 'ラ', 'ヲ', 'ウ'],
    'ヘ': ['ベ', 'ペ', 'ク'], 'ホ': ['オ', 'ネ', 'ボ'], 'マ': ['ア', 'ム', 'ス'], 'ミ': ['ニ', '三', 'ヨ'],
    'ム': ['マ', 'ヌ', 'レ'], 'メ': ['ナ', 'ヌ', 'ノ'], 'モ': ['キ', 'ヨ', 'セ'], 'ヤ': ['ア', 'カ', 'マ'],
    'ユ': ['コ', 'ヨ', 'エ'], 'ヨ': ['コ', 'ユ', 'モ'], 'ラ': ['フ', 'ヲ', 'テ', 'チ'], 'リ': ['イ', 'ソ', 'ル'],
    'ル': ['レ', 'ハ', 'リ'], 'レ': ['ル', 'ム', 'ハ'], 'ロ': ['コ', 'ヨ'], 'ワ': ['ウ', 'フ', 'ク'],
    'ヲ': ['ラ', 'フ', 'テ'], 'ン': ['ソ', 'シ', 'ツ', 'ノ']
  };

  function flattenYoonChart() {
    const raw = KANA.chart?.yoon || [];
    if (!raw.length) return [];
    return raw.flatMap((entry) => Array.isArray(entry?.items) ? entry.items : [entry]).filter(Boolean);
  }

  function getAllKanaEntries() {
    const out = [];
    const seen = new Set();
    const pushItem = (item, rowName, groupName) => {
      if (!item || !item.hira || seen.has(item.hira)) return;
      seen.add(item.hira);
      out.push({
        hira: item.hira,
        kata: item.kata || item.hira,
        romaji: item.romaji || '',
        hiraOrigin: item.hiraOrigin || item.base || '',
        kataOrigin: item.kataOrigin || '',
        mnemonic: item.mnemonic || '',
        strokeTip: item.strokeTip || '',
        sampleWord: item.sampleWord || item.word || '',
        row: rowName,
        group: groupName
      });
    };
    (KANA.chart?.seion || []).forEach((r) => (r.items || []).forEach((it) => pushItem(it, r.row, 'seion')));
    (KANA.chart?.dakuon || []).forEach((r) => (r.items || []).forEach((it) => pushItem(it, r.row, 'dakuon')));
    flattenYoonChart().forEach((it) => pushItem(it, '拗音', 'yoon'));
    return out;
  }

  const ALL_KANA_ENTRIES = getAllKanaEntries();
  const SEION_COUNT = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion').length || 46;
  const CUSTOM_ROW_OPTIONS = [
    ...(KANA.chart?.seion || []).map((r) => ({ id: r.row, label: r.row })),
    { id: '浊音', label: '浊音・半浊音' },
    { id: '拗音', label: '拗音' }
  ];

  function getWeakKanaList(limit = 6) {
    return ALL_KANA_ENTRIES
      .map((item) => {
        const st = state.kanaStats[item.hira] || { ok: 0, fail: 0 };
        const score = st.fail * 3 - st.ok * 0.4;
        return { item, ok: st.ok || 0, fail: st.fail || 0, score };
      })
      .filter((x) => x.fail > 0)
      .sort((a, b) => b.fail - a.fail || b.score - a.score)
      .slice(0, limit);
  }

  function normalizeKanaRange(cfg) {
    return sanitizeRangePair(cfg?.rangeStart, cfg?.rangeEnd, SEION_COUNT);
  }

  // 保留输入框及相邻按钮，避免失焦时重绘打断点击。
  function syncRangePanelDom(rg) {
    $$('[data-range-sum]').forEach((el) => {
      const key = el.dataset.rangeSum;
      el.textContent = key === 'count' ? `（共 ${rg.end - rg.start + 1} 音）` : String(rg[key]);
    });
    $$('[data-range-idx]').forEach((chip) => {
      const n = Number(chip.dataset.rangeIdx);
      const on = n >= rg.start && n <= rg.end;
      chip.classList.toggle('in-range', on);
      chip.classList.toggle('out-range', !on);
      chip.classList.toggle('range-start', n === rg.start);
      chip.classList.toggle('range-end', n === rg.end);
    });
    $$('[data-range-preset]').forEach((b) => {
      const [ps, pe] = String(b.dataset.rangePreset).split('-').map(Number);
      b.classList.toggle('active', ps === rg.start && pe === rg.end);
    });
    const scopeBtn = $('[data-endless-scope="range"]');
    if (scopeBtn) scopeBtn.textContent = `区间 ${rg.start}–${rg.end}`;
    const startBtn = $('[data-start-endless]');
    if (startBtn) startBtn.textContent = `开始无限刷（第 ${rg.start}–${rg.end} 个清音）→`;
    const modeNames = { mix: '全能交替', pair: '平↔片互选', read: '看形选音', listen: '听音辨形' };
    const chip = $('.endless-stats-badges .meta-chip');
    if (chip) chip.textContent = `第 ${rg.start}–${rg.end} 个清音 · ${modeNames[state.endlessCfg.mode] || '全能交替'}`;
  }

  function getEndlessPool(cfg = state.endlessCfg) {
    const scope = cfg?.scope || 'firstN';
    const seionList = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion');
    if (scope === 'firstN') {
      const n = Math.max(4, Math.min(seionList.length, Number(cfg?.firstN) || 10));
      return seionList.slice(0, n);
    }
    if (scope === 'range') {
      // 自选区间：第 start ～ 第 end 个清音（含首尾），同样严格限制在清音表内，不泄漏未学假名
      const rg = normalizeKanaRange(cfg);
      return seionList.slice(rg.start - 1, rg.end);
    }
    if (scope === 'seion') return seionList;
    if (scope === 'dakuonOnly') return ALL_KANA_ENTRIES.filter((x) => x.group === 'dakuon');
    if (scope === 'dakuon') return ALL_KANA_ENTRIES.filter((x) => x.group === 'seion' || x.group === 'dakuon');
    if (scope === 'all') return ALL_KANA_ENTRIES;
    if (scope === 'weak') {
      const weak = getWeakKanaList(20).map((x) => x.item);
      if (weak.length >= 4) return weak;
      return seionList.slice(0, 10);
    }
    if (scope === 'learned') {
      const doneIds = new Set(state.kanaDone);
      const learnedHiras = new Set();
      (KANA.units || []).forEach((u, idx) => {
        if (doneIds.has(u.id) || (doneIds.size === 0 && idx < 2)) {
          (u.items || []).forEach((it) => { if (it.hira) learnedHiras.add(it.hira); });
        }
      });
      const matched = ALL_KANA_ENTRIES.filter((x) => learnedHiras.has(x.hira));
      return matched.length >= 4 ? matched : seionList.slice(0, 10);
    }
    if (scope === 'custom') {
      const pickedKana = new Set(cfg?.customKana || []);
      const matched = ALL_KANA_ENTRIES.filter((x) => pickedKana.has(x.hira));
      return matched.length >= 4 ? matched : seionList.slice(0, 10);
    }
    return seionList;
  }

  function pickWeightedKana(pool, lastHira, sessionWeakMap) {
    const candidates = pool.length > 1 ? pool.filter((x) => x.hira !== lastHira) : pool;
    const weights = candidates.map((x) => {
      const st = state.kanaStats[x.hira] || { ok: 0, fail: 0 };
      const sw = sessionWeakMap[x.hira] || 0;
      return Math.max(0.35, 1 + (st.fail || 0) * 2.8 + sw * 4.5 - Math.min(0.65, (st.ok || 0) * 0.1));
    });
    const totalW = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * totalW;
    for (let i = 0; i < candidates.length; i++) {
      r -= weights[i];
      if (r <= 0) return candidates[i];
    }
    return candidates[candidates.length - 1];
  }

  function buildEndlessDistractors(target, pool, field, rangeOnly) {
    const ans = target[field];
    const confKeys = field === 'kata' ? (CONFUSABLE_MAP[target.kata] || []) : (CONFUSABLE_MAP[target.hira] || []);
    const confSet = new Set(confKeys);
    // じ/ぢ、ず/づ 等同音不同字：选平/片假名时排除同 romaji 的干扰项，避免出现两个都算对的选项
    const sameRomaji = new Set((field === 'hira' || field === 'kata')
      ? pool.filter((x) => x.romaji && x.romaji === target.romaji && x.hira !== target.hira).map((x) => x.hira)
      : []);
    const notAns = (x) => x[field] !== ans && !sameRomaji.has(x.hira);

    // Strictly prioritize in-pool distractors so "前 5 个 / 前 10 个 / 自选" never leak unlearned kana!
    const confMatches = shuffle(pool.filter((x) => notAns(x) && (confSet.has(x.hira) || confSet.has(x.kata))));
    const rowMatches = shuffle(pool.filter((x) => notAns(x) && x.row === target.row));
    const restInPool = shuffle(pool.filter((x) => notAns(x)));

    const picks = [];
    const addUnique = (val) => {
      if (val && val !== ans && !picks.includes(val) && picks.length < 3) picks.push(val);
    };
    confMatches.slice(0, 2).forEach((x) => addUnique(x[field]));
    rowMatches.slice(0, 2).forEach((x) => addUnique(x[field]));
    restInPool.forEach((x) => addUnique(x[field]));
    if (!rangeOnly && picks.length < 3) {
      shuffle(ALL_KANA_ENTRIES.filter((x) => notAns(x))).forEach((x) => addUnique(x[field]));
    }
    return shuffle([ans, ...picks.slice(0, 3)]);
  }

  function generateEndlessQuestion(pool, lastHira, sessionWeakMap, { mode, scope }) {
    const item = pickWeightedKana(pool, lastHira, sessionWeakMap);
    const choicesFor = (field) => buildEndlessDistractors(item, pool, field, scope === 'range');
    const kindPools = {
      mix: ['hira_to_romaji', 'kata_to_romaji', 'hira_to_kata', 'kata_to_hira', 'romaji_to_hira', 'romaji_to_kata', 'audio_to_hira', 'audio_to_kata'],
      pair: ['hira_to_kata', 'kata_to_hira'],
      read: ['hira_to_romaji', 'kata_to_romaji'],
      listen: ['audio_to_hira', 'audio_to_kata']
    };
    const types = kindPools[mode] || kindPools.mix;
    const qKind = types[Math.floor(Math.random() * types.length)];

    const base = { item, qKind, audio: item.hira };
    if (qKind === 'hira_to_romaji') {
      return { ...base, badge: '平假名', badgeCls: 'hira', targetTag: '选读音', prompt: '这个平假名怎么读？', display: item.hira, choices: choicesFor('romaji'), answer: item.romaji, isAudio: false };
    }
    if (qKind === 'kata_to_romaji') {
      return { ...base, badge: '片假名', badgeCls: 'kata', targetTag: '选读音', prompt: '这个片假名怎么读？', display: item.kata, choices: choicesFor('romaji'), answer: item.romaji, isAudio: false };
    }
    if (qKind === 'hira_to_kata') {
      return { ...base, badge: '平假名', badgeCls: 'hira', targetTag: '选片假名', prompt: '选出对应的片假名', display: item.hira, choices: choicesFor('kata'), answer: item.kata, isAudio: false };
    }
    if (qKind === 'kata_to_hira') {
      return { ...base, badge: '片假名', badgeCls: 'kata', targetTag: '选平假名', prompt: '选出对应的平假名', display: item.kata, choices: choicesFor('hira'), answer: item.hira, isAudio: false };
    }
    if (qKind === 'romaji_to_hira') {
      return { ...base, badge: '罗马音', badgeCls: 'romaji', targetTag: '选平假名', prompt: '选出对应的平假名', display: item.romaji, choices: choicesFor('hira'), answer: item.hira, isAudio: false };
    }
    if (qKind === 'romaji_to_kata') {
      return { ...base, badge: '罗马音', badgeCls: 'romaji', targetTag: '选片假名', prompt: '选出对应的片假名', display: item.romaji, choices: choicesFor('kata'), answer: item.kata, isAudio: false };
    }
    if (qKind === 'audio_to_kata') {
      return { ...base, badge: '听音辨形', badgeCls: 'audio', targetTag: '选片假名', prompt: '听日语发音，选出对应片假名', display: '', choices: choicesFor('kata'), answer: item.kata, isAudio: true };
    }
    return { ...base, badge: '听音辨形', badgeCls: 'audio', targetTag: '选平假名', prompt: '听日语发音，选出对应平假名', display: '', choices: choicesFor('hira'), answer: item.hira, isAudio: true };
  }

  function renderKanaChart() {
    const groups = [
      ...(KANA.chart?.seion || []),
      ...(KANA.chart?.dakuon || []),
      { row: '拗音 · 常用组合', items: flattenYoonChart(), isYoon: true }
    ];
    return groups.map((g) => `
      <section class="kana-section">
        <h3>${esc(g.row || '假名')}</h3>
        <div class="kana-grid ${g.isYoon ? 'kana-grid-yoon' : ''}">
          ${(g.items || []).map((item) => {
            if (!item) return '<div class="kana-spacer" aria-hidden="true"></div>';
            const label = chartMode === 'hira' ? item.hira : chartMode === 'kata' ? item.kata : `${item.hira || ''} ${item.kata || ''}`;
            const isSel = selectedChartKana && selectedChartKana.hira === item.hira;
            return `<button class="kana-cell ${isSel ? 'active' : ''}" data-chart-item="${esc(item.hira)}">
              <b>${esc(label)}</b>
              <small>${esc(item.romaji || '')}</small>
            </button>`;
          }).join('')}
        </div>
      </section>
    `).join('');
  }

  function findChartKana(hira) {
    return ALL_KANA_ENTRIES.find((x) => x.hira === hira) || null;
  }

  function renderKana() {
    const units = KANA.units || [];
    const done = state.kanaDone.length;
    const total = units.length || 12;
    const pct = Math.round((done / total) * 100);
    const nextIdx = units.findIndex((u, i) => !state.kanaDone.includes(u.id) && isKanaUnlocked(i));
    const nextUnit = units[nextIdx >= 0 ? nextIdx : 0];
    const allDone = done >= total && total > 0;

    const ecfg = state.endlessCfg || DEFAULTS.endlessCfg;
    const previewPool = getEndlessPool(ecfg);
    const weakList = getWeakKanaList(5);
    const rangeNow = normalizeKanaRange(ecfg);
    const scopeLabel = ecfg.scope === 'firstN' ? `前 ${ecfg.firstN || 10} 个清音`
      : ecfg.scope === 'range' ? `第 ${rangeNow.start}–${rangeNow.end} 个清音`
      : ecfg.scope === 'custom' ? `自选 ${previewPool.length} 音`
      : ecfg.scope === 'seion' ? '全清音 46 音'
      : ecfg.scope === 'dakuonOnly' ? '纯浊音 25 音'
      : ecfg.scope === 'dakuon' ? '清音+浊音 71 音'
      : ecfg.scope === 'all' ? '全假名 104 音'
      : ecfg.scope === 'weak' ? `易错专攻 (${weakList.length})`
      : '已学行';
    const modeLabel = { mix: '全能交替', pair: '平↔片互选', read: '看形选音', listen: '听音辨形' }[ecfg.mode] || '全能交替';

    $('#kanaMount').innerHTML = `
      <div class="kana-page">
        <article class="card endless-launcher">
          <div class="endless-launcher-head">
            <div>
              <span class="eyebrow">ENDLESS DRILL · 五十音无限刷</span>
              <h2>像背单词一样，刷到条件反射</h2>
              <p class="section-sub">平假名、片假名、罗马音、听音交替出题；错题自动拉高频率反复强化。</p>
            </div>
            <div class="endless-stats-badges">
              <span class="meta-chip">${esc(scopeLabel)} · ${esc(modeLabel)}</span>
              <span class="meta-chip">最高连击 ${state.bestCombo || 0}</span>
            </div>
          </div>

          <div class="endless-quick-row">
            <button class="button primary" data-start-endless>开始无限刷（${esc(scopeLabel)}）→</button>
            <button class="button" data-start-endless-dakuon>浊音无限刷 (25) →</button>
            <button class="button" data-toggle-kana-cfg>${kanaDrawerOpen ? '收起范围与题型 ▴' : '调整范围 / 区间 / 自选 ▾'}</button>
            <label class="switch-line auto-toggle">
              <span>答对自动切题</span>
              <input id="endlessAutoNext" type="checkbox" ${ecfg.autoNext ? 'checked' : ''}>
              <i></i>
            </label>
          </div>

          ${kanaDrawerOpen ? `
            <div class="endless-config-grid">
              <div class="endless-config-group">
                <span class="config-label">刷题范围</span>
                <div class="segmented">
                  ${[
                    ['firstN', `前 ${ecfg.firstN || 10} 个`],
                    ['range', ecfg.scope === 'range' ? `区间 ${rangeNow.start}–${rangeNow.end}` : '自选区间'],
                    ['custom', '自选行/字'],
                    ['seion', '全清音 (46)'],
                    ['learned', '已学行'],
                    ['dakuonOnly', '纯浊音 (25)'],
                    ['dakuon', '含浊音 (71)'],
                    ['all', '全假名 (104)'],
                    ['weak', `专攻易错 (${weakList.length})`]
                  ].map(([val, lab]) =>
                    `<button class="${ecfg.scope === val ? 'active' : ''}" data-endless-scope="${val}">${lab}</button>`
                  ).join('')}
                </div>
              </div>

              ${ecfg.scope === 'firstN' ? (() => {
                const curN = Math.max(4, Math.min(46, Number(ecfg.firstN) || 10));
                const chosen = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion').slice(0, curN);
                return `
                  <div class="first-n-panel">
                    <div class="first-n-top">
                      <span class="config-label">只刷前 <strong>${curN}</strong> 个清音</span>
                      <div class="first-n-presets">
                        ${[5, 10, 15, 20, 25, 30, 35, 46].map((n) =>
                          `<button class="row-chip ${curN === n ? 'active' : ''}" data-first-n="${n}">前 ${n}</button>`
                        ).join('')}
                      </div>
                    </div>
                    <div class="first-n-slider-row">
                      <button class="step-mini-btn" data-first-n-delta="-1" aria-label="减少 1 个">−</button>
                      <input type="range" id="firstNSlider" class="first-n-slider" min="4" max="46" value="${curN}">
                      <button class="step-mini-btn" data-first-n-delta="1" aria-label="增加 1 个">+</button>
                    </div>
                    <div class="pool-preview-strip">
                      ${chosen.map((it) => `<button class="pool-chip" data-speak="${esc(it.hira)}" title="点击听发音">${esc(it.hira)}<small>${esc(it.kata)}</small></button>`).join('')}
                    </div>
                  </div>
                `;
              })() : ''}

              ${ecfg.scope === 'range' ? (() => {
                const seionAll = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion');
                // 按「行」自动推导快捷区间（あ行 1–5、か行 6–10 …），单假名的行不单独出预设
                const rowRanges = [];
                seionAll.forEach((x, i) => {
                  const last = rowRanges[rowRanges.length - 1];
                  if (last && last.row === x.row) last.end = i + 1;
                  else rowRanges.push({ row: x.row, start: i + 1, end: i + 1 });
                });
                const inCount = rangeNow.end - rangeNow.start + 1;
                const stepBtn = (step, delta, label) => `<button class="step-mini-btn" data-range-step="${step}" data-range-delta="${delta}" aria-label="${label}">${delta < 0 ? '−' : '+'}</button>`;
                return `
                  <div class="first-n-panel range-panel">
                    <div class="first-n-top">
                      <span class="config-label">只刷第 <strong data-range-sum="start">${rangeNow.start}</strong> ～ 第 <strong data-range-sum="end">${rangeNow.end}</strong> 个清音<em class="range-count" data-range-sum="count">（共 ${inCount} 音）</em></span>
                      <div class="first-n-presets">
                        ${rowRanges.filter((r) => r.end > r.start).map((r) =>
                          `<button class="row-chip ${rangeNow.start === r.start && rangeNow.end === r.end ? 'active' : ''}" data-range-preset="${r.start}-${r.end}" title="第 ${r.start}～${r.end} 个清音">${esc(r.row)} ${r.start}–${r.end}</button>`
                        ).join('')}
                      </div>
                    </div>
                    <div class="range-input-row">
                      <span class="range-field"><span>起点</span>${stepBtn('start', -1, '起点减 1')}<input type="number" inputmode="numeric" id="rangeStartInput" class="range-input" min="1" max="${seionAll.length}" step="1" value="${rangeNow.start}" aria-label="区间起点，第几个清音">${stepBtn('start', 1, '起点加 1')}</span>
                      <span class="range-dash">～</span>
                      <span class="range-field"><span>终点</span>${stepBtn('end', -1, '终点减 1')}<input type="number" inputmode="numeric" id="rangeEndInput" class="range-input" min="1" max="${seionAll.length}" step="1" value="${rangeNow.end}" aria-label="区间终点，第几个清音">${stepBtn('end', 1, '终点加 1')}</span>
                    </div>
                    <div class="pool-preview-strip range-preview">
                      ${seionAll.map((it, i) => {
                        const n = i + 1;
                        const on = n >= rangeNow.start && n <= rangeNow.end;
                        return `<button class="pool-chip range-chip ${on ? 'in-range' : 'out-range'} ${n === rangeNow.start ? 'range-start' : ''} ${n === rangeNow.end ? 'range-end' : ''}" data-speak="${esc(it.hira)}" data-range-idx="${n}" title="第 ${n} 个清音 · 点击听发音"><i class="range-idx">${n}</i>${esc(it.hira)}<small>${esc(it.kata)}</small></button>`;
                      }).join('')}
                    </div>
                    <p class="drawer-note">输入 1–${seionAll.length} 的起止序号（含首尾）；起点超过终点时，另一端会自动跟随调整。区间含 2 或 3 音时，选项数随区间缩减。</p>
                  </div>
                `;
              })() : ''}

              ${ecfg.scope === 'dakuonOnly' ? (() => {
                const dakuonAll = ALL_KANA_ENTRIES.filter((x) => x.group === 'dakuon');
                return `
                  <div class="first-n-panel">
                    <div class="first-n-top">
                      <span class="config-label">只刷 <strong>${dakuonAll.length}</strong> 个浊音 / 半浊音</span>
                    </div>
                    <div class="pool-preview-strip">
                      ${dakuonAll.map((it) => `<button class="pool-chip" data-speak="${esc(it.hira)}" title="点击听发音">${esc(it.hira)}<small>${esc(it.kata)}</small></button>`).join('')}
                    </div>
                  </div>
                `;
              })() : ''}

              ${ecfg.scope === 'custom' ? (() => {
                const pickedSet = new Set(ecfg.customKana || []);
                const seionAll = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion');
                return `
                  <div class="custom-kana-panel">
                    <div class="custom-panel-head">
                      <span class="config-label">按行快速勾选（已选 ${pickedSet.size} 个）</span>
                      <div class="custom-quick-ops">
                        <button class="row-chip" data-custom-preset="top10">前 10 个</button>
                        <button class="row-chip" data-custom-preset="seion">全选清音</button>
                        <button class="row-chip" data-custom-preset="dakuonOnly">只选浊音</button>
                        <button class="row-chip" data-custom-preset="clear">留前 5</button>
                      </div>
                    </div>
                    <div class="row-picker">
                      ${CUSTOM_ROW_OPTIONS.map((r) => {
                        const rowEntries = ALL_KANA_ENTRIES.filter((x) =>
                          x.row === r.id || (r.id === '浊音' && x.group === 'dakuon') || (r.id === '拗音' && x.group === 'yoon')
                        );
                        const allOn = rowEntries.length > 0 && rowEntries.every((x) => pickedSet.has(x.hira));
                        const partOn = !allOn && rowEntries.some((x) => pickedSet.has(x.hira));
                        return `<button class="row-chip ${allOn ? 'active' : partOn ? 'partial' : ''}" data-custom-row="${esc(r.id)}">${esc(r.label)}</button>`;
                      }).join('')}
                    </div>
                    <div class="kana-pick-grid">
                      ${seionAll.map((it) => `
                        <button class="pick-kana-btn ${pickedSet.has(it.hira) ? 'active' : ''}" data-pick-kana="${esc(it.hira)}">
                          <b>${esc(it.hira)}</b><small>${esc(it.kata)}</small>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                `;
              })() : ''}

              <div class="endless-config-group">
                <span class="config-label">交替题型</span>
                <div class="segmented">
                  ${[
                    ['mix', '全能交替（平/片/音/听）'],
                    ['pair', '平↔片互选'],
                    ['read', '看假名选音'],
                    ['listen', '听音选假名']
                  ].map(([val, lab]) =>
                    `<button class="${ecfg.mode === val ? 'active' : ''}" data-endless-mode="${val}">${lab}</button>`
                  ).join('')}
                </div>
              </div>
            </div>
          ` : ''}

          ${weakList.length ? `
            <div class="endless-weak-bar">
              <span class="config-label">高频易错</span>
              ${weakList.map((w) =>
                `<button class="weak-chip" data-speak="${esc(w.item.hira)}">${esc(w.item.hira)}/${esc(w.item.kata)} <small>${esc(w.item.romaji)} · 错${w.fail}</small></button>`
              ).join('')}
            </div>
          ` : ''}
        </article>

        ${nextUnit ? `
          <article class="card hero-card">
            <span class="hero-kicker">${allDone ? '五十音已全通关 · 随时温习' : `逐行精学 · 进度 ${done}/${total} 关（${pct}%）`} · ${esc(nextUnit.group)}</span>
            <h2>${esc(nextUnit.title)}</h2>
            <p>${esc(nextUnit.tip)}</p>
            <div class="hero-meta">
              <span class="meta-chip">${esc(nextUnit.subtitle)}</span>
              <span class="meta-chip">${(nextUnit.items || []).length} 假名精学 + ${(nextUnit.questions || []).length} 题零超纲小测</span>
            </div>
            <div class="card-actions">
              <button class="button primary" data-kana="${esc(nextUnit.id)}">开始这一关 →</button>
              ${allDone
                ? `<button class="button" data-view="vocab">去背单词 →</button>`
                : `<button class="button" data-master-kana>我已会五十音，全部点亮</button>`}
            </div>
          </article>
        ` : ''}

        <details class="card kana-drawer">
          <summary class="drawer-summary">
            <div class="drawer-head-copy"><strong>12 关逐行精学路线图</strong><small>已完成 ${done} / ${total} 关 · 点击展开全部关卡</small></div>
          </summary>
          <div class="drawer-body">
            <div class="lesson-grid">
              ${units.map((u, i) => {
                const isDone = state.kanaDone.includes(u.id);
                const unlocked = isKanaUnlocked(i);
                return `<button class="lesson-card ${isDone ? 'done' : ''} ${!unlocked ? 'locked' : ''}" data-kana="${esc(u.id)}">
                  <span class="lesson-number">${esc(u.number)}</span>
                  <strong>${esc(u.title)}</strong>
                  <small>${esc(u.subtitle)}</small>
                  <span class="lesson-status ${!unlocked ? 'locked' : ''}">${isDone ? '✓ 已通关' : unlocked ? '可开始' : '🔒 按序解锁'}</span>
                </button>`;
              }).join('')}
            </div>
          </div>
        </details>

        <details class="card kana-drawer" ${kanaChartOpen ? 'open' : ''}>
          <summary class="drawer-summary" data-toggle-kana-chart>
            <div class="drawer-head-copy"><strong>五十音速查总表（104 音离线点读）</strong><small>清音 · 浊音 · 拗音 · 汉字母字与口诀</small></div>
          </summary>
          <div class="drawer-body">
            <div class="section-head" style="margin-bottom:12px">
              <span class="section-sub">点击任意格即播离线七海真人发音</span>
              <div class="segmented">
                <button class="${chartMode === 'both' ? 'active' : ''}" data-chart="both">双显</button>
                <button class="${chartMode === 'hira' ? 'active' : ''}" data-chart="hira">平假名</button>
                <button class="${chartMode === 'kata' ? 'active' : ''}" data-chart="kata">片假名</button>
              </div>
            </div>
            ${selectedChartKana ? `
              <div class="origin-box" style="margin-bottom:14px">
                <b>${esc(selectedChartKana.hira || '')} / ${esc(selectedChartKana.kata || '')}</b>（${esc(selectedChartKana.romaji || '')}）
                ${selectedChartKana.hiraOrigin ? ` · 平母字「${esc(selectedChartKana.hiraOrigin)}」` : ''}
                ${selectedChartKana.kataOrigin ? ` · 片母字「${esc(selectedChartKana.kataOrigin)}」` : ''}
                ${selectedChartKana.mnemonic ? `<br><b>口诀</b> ${esc(selectedChartKana.mnemonic)}` : ''}
                ${selectedChartKana.sampleWord ? `<br><b>例词</b> ${esc(selectedChartKana.sampleWord)}` : ''}
              </div>
            ` : ''}
            ${renderKanaChart()}
          </div>
        </details>
      </div>
    `;
  }

  // ===== View 2: Vocab Books + SM-2 Review + Lexicon =====
  function wordHeadHtml(w) {
    if (!w) return '';
    if (w.kanji && w.kana && w.kanji === w.kana) return esc(w.kanji);
    return w.rubyHtml || esc(w.kanji || w.kana || '');
  }

  function formatBridgeText(w, withLabel = false) {
    const raw = String(w?.chineseBridge || '').trim();
    if (!raw) return '';
    if (raw.startsWith('EN · ')) {
      const en = raw.slice(5).trim();
      return en ? `参考英义：${en}` : '';
    }
    if (raw.startsWith('OpenJLPT 英文义待中文校订：')) {
      const en = raw.slice('OpenJLPT 英文义待中文校订：'.length).trim();
      return en ? `参考英义：${en}` : '';
    }
    return withLabel ? `中文汉字桥接：${raw}` : raw;
  }

  function formatBridgeHtml(w, withLabel = false) {
    const txt = formatBridgeText(w, withLabel);
    return txt ? `<p class="bridge-note">${esc(txt)}</p>` : '';
  }

  function exampleTranslationText(ex) {
    if (!ex) return '';
    const zh = String(ex.zh || '').trim();
    if (zh && !zh.startsWith('英文原句：')) return zh;
    const en = String(ex.en || (zh.startsWith('英文原句：') ? zh.slice('英文原句：'.length) : '') || '').trim();
    return en ? `EN · ${en}` : '';
  }

  function openCumulativeWords(lv) {
    const order = ['n5', 'n4', 'n3', 'n2', 'n1'];
    if ((lv === 'n2' || lv === 'n1') && Array.isArray(OPEN_TARGET_WORDS[`${lv}Cumulative`])) {
      return OPEN_TARGET_WORDS[`${lv}Cumulative`];
    }
    const idx = order.indexOf(lv);
    if (idx < 0) return OPEN_BLOCKS[lv] || [];
    const out = [];
    for (let i = 0; i <= idx; i++) {
      const arr = OPEN_BLOCKS[order[i]];
      if (Array.isArray(arr)) out.push(...arr);
    }
    return out;
  }

  function renderWordCard(w) {
    const inSrs = !!state.srs[w.id];
    const learned = state.vocabDone.includes(w.id);
    const exTrans = exampleTranslationText(w.example);
    return `
      <article class="card word-card">
        <div class="word-top">
          <div>
            <div class="word-title-line"><h3>${wordHeadHtml(w)}</h3><button class="word-speak-button" data-speak="${esc(w.kana)}" aria-label="播放${esc(w.kana)}的发音" title="播放单词发音">🔊</button></div>
            <div class="word-kana">${esc(w.kana)} · ${esc(w.romaji)} · ${esc(w.pos || '')}</div>
          </div>
          <span class="level-tag">${w.isFalseFriend ? '伪朋友' : esc(w.level)}</span>
        </div>
        <p class="word-meaning">${esc(w.meaning)}</p>
        ${formatBridgeHtml(w, false)}
        ${renderWordPitch(w)}
        ${w.example ? `
          <div class="example">
            <div class="ex-jp">${w.example.rubyHtml || esc(w.example.jp)}</div>
            ${exTrans ? `<small>${esc(exTrans)}</small>` : ''}
          </div>
        ` : ''}
        <div class="card-actions">
          <button class="button" data-speak="${esc(w.kana)}">🔊 朗读</button>
          ${wordShadowToolbar(w)}
          ${w.example ? `<button class="button" data-speak="${esc(w.example.jp)}">🔊 例句</button>` : ''}
          <button class="button ${inSrs ? 'matsu' : ''}" data-add-srs="${esc(w.id)}">${inSrs ? (learned ? '已背 · 在复习' : '已在复习') : '加入复习'}</button>
        </div>
      </article>
    `;
  }

  let openJlptBlockFilter = '全部';
  let openJlptDrawerOpen = false;

  // ===== IME（中文/日文输入法）安全绑定：组词期间绝不重绘 =====
  // 输入法组词时 `input` 事件会逐拼音字母触发，此时任何 innerHTML 重建都会摧毁
  // 正在组词的输入框，导致拼音/假名无法上屏。这里统一用 composition 状态拦截。
  function bindImeSafeInput(el, handler) {
    let composing = false;
    let lastApplied = null;
    const run = (value) => {
      const v = String(value == null ? '' : value);
      if (v === lastApplied) return;
      lastApplied = v;
      handler(v);
    };
    el.addEventListener('compositionstart', () => { composing = true; });
    el.addEventListener('compositionend', (ev) => {
      composing = false;
      run(ev.target.value);
    });
    el.addEventListener('input', (ev) => {
      if (composing || ev.isComposing) return;
      run(ev.target.value);
    });
    el.addEventListener('blur', () => { composing = false; });
  }

  // ===== 全词表检索：只局部更新结果区，不重建输入框；按词形→释义→桥接→例句分级排序 =====
  function vocabSearchScore(w, needle) {
    const kanji = String(w.kanji || '').toLowerCase();
    const kana = String(w.kana || '').toLowerCase();
    const romaji = String(w.romaji || '').toLowerCase();
    const meaning = String(w.meaning || '').toLowerCase();
    const rawBridge = String(w.chineseBridge || '');
    const bridge = rawBridge.replace(/^(?:EN · |OpenJLPT 英文义待中文校订：)/, '').toLowerCase();
    const exJp = String(w.example?.jp || '').toLowerCase();
    const rawExZh = String(w.example?.zh || '');
    const exZh = rawExZh.startsWith('英文原句：') ? '' : rawExZh.toLowerCase();
    const exEn = String(w.example?.en || '').toLowerCase();

    if (kanji === needle || kana === needle || romaji === needle) return 100;
    if (kanji.startsWith(needle) || kana.startsWith(needle) || romaji.startsWith(needle)) return 85;
    if (kanji.includes(needle) || kana.includes(needle) || romaji.includes(needle)) return 70;
    const senses = meaning.split(/[；;、,，/（）()]+/).map((s) => s.trim()).filter(Boolean);
    if (senses.includes(needle)) return 55;
    if (meaning.includes(needle)) return 40;
    if (bridge.includes(needle)) return 25;
    if (exJp.includes(needle) || exZh.includes(needle) || exEn.includes(needle)) return 10;
    return 0;
  }

  function filterVocabWords(query) {
    const needle = String(query || '').trim().toLowerCase();
    const base = ALL_WORDS.filter((w) => vocabLevelFilter === '全部'
      || (vocabLevelFilter === '伪朋友' ? w.isFalseFriend : w.level === vocabLevelFilter));
    if (!needle) return base;
    const scored = [];
    for (let i = 0; i < base.length; i++) {
      const w = base[i];
      const score = vocabSearchScore(w, needle);
      if (score > 0) {
        scored.push({ w, score, len: String(w.kanji || w.kana || '').length, idx: i });
      }
    }
    scored.sort((a, b) => (b.score - a.score) || (a.len - b.len) || (a.idx - b.idx));
    return scored.map((x) => x.w);
  }

  function vocabSearchGridHtml(list) {
    return list.slice(0, 100).map(renderWordCard).join('') || '<p class="section-sub">没有匹配的词条。</p>';
  }

  function vocabSearchPlaceholder(list) {
    return `搜索汉字 / 假名 / 罗马音 / 中文释义（共 ${list.length} 条）`;
  }

  function refreshVocabSearchResults() {
    const grid = $('#vocabSearchGrid');
    if (!grid) return;
    leaveAudioPage();
    const list = filterVocabWords(vocabSearchQuery);
    grid.innerHTML = vocabSearchGridHtml(list);
    const inputEl = $('#vocabSearch');
    if (inputEl) inputEl.setAttribute('placeholder', vocabSearchPlaceholder(list));
    const note = $('#vocabSearchNote');
    if (note) {
      const text = list.length > 100 ? `已显示前 100 / ${list.length} 条 · 输入关键词可精确定位` : '';
      note.textContent = text;
      note.style.display = text ? '' : 'none';
    }
  }

  // ===== 伪朋友排雷墙：同样只局部更新结果区 =====
  function filterFalseFriends(query) {
    const needle = String(query || '').trim().toLowerCase();
    return FALSE_FRIENDS.filter((f) => !needle
      || [f.kanji, f.kana, f.jpMeaning, f.cnTrap].join(' ').toLowerCase().includes(needle));
  }

  function renderFalseCard(f) {
    const matchWord = WORDS.find((w) => w.kanji === f.kanji);
    const inSrs = matchWord && !!state.srs[matchWord.id];
    return `<article class="card false-card">
              <div class="word-top">
                <div class="word-title-line"><h3>${f.rubyHtml || esc(f.kanji)}</h3><button class="word-speak-button" data-speak="${esc(f.kana)}" aria-label="播放${esc(f.kana)}的发音" title="播放单词发音">🔊</button></div>
                <span class="level-tag">${esc(f.level || '排雷')}</span>
              </div>
              <div class="word-kana">${esc(f.kana)}</div>
              <p><b>日语真义</b>：${esc(f.jpMeaning)}</p>
              <p style="color:var(--vermilion)"><b>中文警报</b>：${esc(f.cnTrap)}</p>
              ${f.exampleJp ? `<div class="example"><div class="ex-jp">${esc(f.exampleJp)}</div><small>${esc(f.exampleZh || '')}</small></div>` : ''}
              <div class="card-actions">
                <button class="button" data-speak="${esc(f.kana)}">🔊 朗读</button>
                ${matchWord ? `<button class="button ${inSrs ? 'matsu' : ''}" data-add-srs="${esc(matchWord.id)}">${inSrs ? '已在复习' : '加入复习'}</button>` : ''}
              </div>
            </article>`;
  }

  function falseFriendsGridHtml(list) {
    return list.map(renderFalseCard).join('') || '<p class="section-sub">没有匹配的伪朋友词条。</p>';
  }

  function refreshFalseFriendResults() {
    const grid = $('#falseGrid');
    if (!grid) return;
    grid.innerHTML = falseFriendsGridHtml(filterFalseFriends(falseSearchQuery));
  }

  const slainLibraryButton = '<button type="button" class="button" data-open-slain>打开已斩词库 →</button>';
  const slainScopeMessage = '这个范围的词已全部斩完。你可以在已斩词库里恢复词条，再继续练习。';

  function slayWordButton(word) {
    return `<button type="button" class="button slay-word" data-slay-word="${esc(word.id)}" aria-keyshortcuts="Z">
      <span aria-hidden="true">⚔</span> 斩词 <kbd>Z</kbd>
    </button>`;
  }

  function renderSlainResults() {
    const needle = slainQuery.trim().normalize('NFKC').toLowerCase();
    const words = Object.keys(state.slainWords).reverse().map((id) => WORD_BY_ID.get(id));
    const list = words.filter((word) => (slainLevel === '全部' || word.level === slainLevel)
      && [word.kanji, word.kana, word.meaning].join(' ').normalize('NFKC').toLowerCase().includes(needle));
    if (!words.length) return '<p class="section-sub">还没有已斩词。练习中点「斩词」，就能把已熟记的词收在这里。</p>';
    if (!list.length) return '<p class="section-sub">没有匹配的已斩词。</p>';
    return `<p class="section-sub" role="status">找到 ${list.length} 词</p>
      <ul class="slain-list">${list.slice(0, slainLimit).map((word) => `
        <li class="slain-entry">
          <div>
            <div class="slain-word-title">
              <h3 lang="ja">${esc(word.kanji || word.kana)}</h3>
              <span class="level-tag">${esc(word.level)}</span>
            </div>
            <div class="word-kana" lang="ja">${esc(word.kana)}</div>
            <p>${esc(word.meaning)}</p>
          </div>
          <button type="button" class="button" data-restore-word="${esc(word.id)}">移出斩词</button>
        </li>`).join('')}</ul>
      ${list.length > slainLimit ? `<button type="button" class="button" data-more-slain>显示更多（已显示 ${slainLimit} / ${list.length} 词）</button>` : ''}`;
  }

  function openSlainLibrary() {
    slainLevel = '全部';
    slainQuery = '';
    slainLimit = SLAIN_PAGE_SIZE;
    state.vocabTab = 'slain';
    currentView = 'vocab';
    if (room.open) closeRoom();
    else { setView('vocab', false); renderVocab(); }
    $('#slainTitle').focus({ preventScroll: true });
    $('#slainTitle').scrollIntoView({ block: 'start' });
  }

  function renderVocab(playReview = false) {
    // 课堂内斩词也会刷新背后的词书，不能打断新题刚启动的听力。
    if (!room.open) leaveAudioPage();
    const tab = state.vocabTab || 'books';
    const activeBook = BOOKS.find((x) => x.id === state.book) || BOOKS[0];
    const dueList = getDueWords();
    const totalSrs = Object.keys(state.srs).filter((id) => !hasOwn(state.slainWords, id)).length;
    const slainCount = Object.keys(state.slainWords).length;
    const pctOf = (done, total) => {
      if (!total) return 0;
      if (done >= total) return 100;
      return Math.min(99, Math.round((done / total) * 100));
    };
    let body = '';

    if (tab === 'books' && activeBook) {
      const batchSize = Number(state.batchSize) || 8;
      const batch = getNextBatch(activeBook.id, batchSize);
      const activeTotal = bookWords(activeBook.id).filter(isAvailableWord).length;
      const activeDone = bookDoneCount(activeBook.id);
      const activePct = pctOf(activeDone, activeTotal);

      /* ① 今日背新词 · 焦点主卡 */
      const previewChips = batch.words.map((w) => `
        <button class="preview-chip" data-speak="${esc(w.kana)}" title="点读 ${esc(w.kana)}">
          <span class="preview-chip-word">${w.rubyHtml || esc(w.kanji)}</span>
          <small class="preview-chip-meaning">${esc(w.meaning || '')}</small>
        </button>`).join('');

      const focusHtml = `
        <article class="card new-vocab-panel">
          <div class="new-vocab-main">
            <span class="eyebrow">TODAY · ${batch.isReviewBatch ? '全书温习组' : '今日新词组'}</span>
            <h2>${batch.isReviewBatch ? '温习词组' : '今日背新词'}</h2>
            <p class="new-vocab-book">${esc(activeBook.title)}</p>
            <p class="new-vocab-sub">${!batch.words.length ? slainScopeMessage : batch.isReviewBatch ? '本词书的可练词已背完，随机抽一组巩固记忆。' : esc(activeBook.subtitle)}</p>
            <div class="new-vocab-meter">
              <div class="progress-label"><span>本书进度 ${activeDone} / ${activeTotal}</span><strong>${activePct}%</strong></div>
              <div class="bar"><i style="width:${activePct}%"></i></div>
            </div>
            <div class="new-vocab-controls">
              <span class="control-label">每组词量</span>
              <div class="segmented">
                ${[5, 8, 10].map((sz) => `<button class="${batchSize === sz ? 'active' : ''}" data-batch-size="${sz}">${sz} 词</button>`).join('')}
              </div>
            </div>
            ${batch.words.length ? `<button class="button primary new-vocab-start" data-start-vocab>开始背这一组 · ${batch.words.length} 词 →</button>` : slainLibraryButton}
          </div>
          <div class="new-vocab-preview">
            <div class="preview-head">
              <span class="eyebrow">PREVIEW · 点词即读</span>
              <small>${batch.words.length} 个词</small>
            </div>
            <div class="preview-words">${previewChips || '<p class="section-sub">暂无可预览的词。</p>'}</div>
          </div>
        </article>`;

      /* ② 精编核心词书 */
      const curatedTotal = BOOKS.reduce((sum, b) => sum + bookWords(b.id).length, 0);
      const bookCardsHtml = BOOKS.map((b) => {
        const total = bookWords(b.id).filter(isAvailableWord).length;
        const done = bookDoneCount(b.id);
        const pct = pctOf(done, total);
        const isActive = b.id === activeBook.id;
        return `<button class="book-card ${esc(b.accent)} ${isActive ? 'selected' : ''}" data-book="${esc(b.id)}">
          <div class="book-card-top">
            <span class="level-tag">${esc(b.level)}</span>
            ${isActive ? '<span class="book-current">学习中</span>' : ''}
          </div>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.subtitle)}</p>
          <div class="book-card-progress">
            <div class="progress-label"><span>已背 ${done} / ${total}</span><strong>${pct}%</strong></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
          </div>
        </button>`;
      }).join('');

      const curatedHtml = `
        <section class="vocab-section-block">
          <header class="vocab-section-head">
            <div>
              <span class="eyebrow">CURATED · 原生精编</span>
              <h2>精编核心词书 · ${curatedTotal} 词</h2>
            </div>
            <p class="vocab-section-sub">人工地道例句 · 东京音调 · 离线七海语音</p>
          </header>
          <div class="book-grid">${bookCardsHtml}</div>
        </section>`;

      /* ③ OpenJLPT 累计冲刺词库 */
      const learnedSet = new Set(state.vocabDone || []);
      const openLevelCard = (lv, tier) => {
        const isSprint = tier === 'sprint';
        const levelAll = OPEN_BLOCKS[lv] || [];
        const levelTotal = levelAll.length;
        const cumAll = openCumulativeWords(lv);
        const targetAll = isSprint ? cumAll : levelAll;
        const pool = targetAll.filter(isAvailableWord);
        const slainInPool = targetAll.length - pool.length;
        const total = pool.length;
        const done = pool.filter((w) => learnedSet.has(w.id)).length;
        const remaining = Math.max(0, total - done);
        const pct = pctOf(done, total);
        const cumAvail = cumAll.filter(isAvailableWord);
        const cumDone = cumAvail.filter((w) => learnedSet.has(w.id)).length;
        const LV = lv.toUpperCase();
        const subLine = isSprint
          ? `本级 ${levelTotal} 词 · 累计可练 ${total} 词${slainInPool ? `（已斩 ${slainInPool}）` : ''}`
          : (lv === 'n5'
            ? `本级 ${levelTotal} 词${slainInPool ? `（已斩 ${slainInPool}）` : ''}`
            : `本级 ${levelTotal} 词${slainInPool ? `（已斩 ${slainInPool}）` : ''} · 含前级累计已背 ${cumDone} / ${cumAvail.length}`);
        return `<article class="book-card openjlpt-level-card ${isSprint ? 'is-sprint' : 'is-base'} ${total > 0 && remaining === 0 ? 'is-done' : ''}">
          <div class="book-card-top">
            <span class="level-tag">${LV} · OpenJLPT</span>
            <span class="tier-mark">${total > 0 && remaining === 0 ? '已背完 ✓' : (isSprint ? '冲刺' : '地基')}</span>
          </div>
          <h3>${LV} ${isSprint ? '累计词库' : '核心词库'}</h3>
          <p>${subLine}</p>
          <div class="book-card-progress">
            <div class="progress-label"><span>已背 ${done} / ${total}</span><strong>${pct}%</strong></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
          </div>
          <div class="card-foot">
            ${total ? `<button class="button ${remaining === 0 ? 'ghost' : (isSprint ? 'primary' : 'ghost')}" data-openjlpt-study-level="${lv}" aria-haspopup="dialog">${remaining > 0 ? `开始${LV}词库（剩 ${remaining} 新词）→` : `已全部背完 · 随机温习${LV} →`}</button>`
              : `<p class="section-sub">这个词库的词已全部斩完。</p>${slainLibraryButton}`}
          </div>
        </article>`;
      };
      const sprintLevels = ['n2', 'n1'].filter((lv) => lv in OPEN_COUNTS);
      const baseLevels = ['n5', 'n4', 'n3'].filter((lv) => lv in OPEN_COUNTS);

      const sealsHtml = Object.entries(OPEN_COUNTS).map(([lv, total]) =>
        `<span class="count-seal"><b>${total}</b><small>${lv.toUpperCase()}</small></span>`).join('');
      const targetsHtml = `
        <div class="target-pills">
          <span class="target-pill"><small>N2 累计</small><b>${OPEN_CUMULATIVE.n2 || 0}</b><em>/ 约${VOCAB_TARGETS.n2}</em></span>
          <span class="target-pill"><small>N1 累计</small><b>${OPEN_CUMULATIVE.n1 || 0}</b><em>/ 约${VOCAB_TARGETS.n1}</em></span>
        </div>`;

      const filterLevels = ['全部', 'N5', 'N4', 'N3', 'N2', 'N1'];
      const blockLevelOf = (block) => String(block.level || '').toUpperCase();
      const filteredBlocks = openJlptBlockFilter === '全部'
        ? OPEN_STUDY_BLOCKS
        : OPEN_STUDY_BLOCKS.filter((b) => blockLevelOf(b) === openJlptBlockFilter);
      const shownBlocks = openJlptBlockFilter === '全部' ? filteredBlocks.slice(0, 24) : filteredBlocks;

      const blockCardsHtml = openJlptDrawerOpen ? shownBlocks.map((block) => {
        const words = block.words.filter(isAvailableWord);
        const done = words.filter((w) => learnedSet.has(w.id)).length;
        const rem = Math.max(0, words.length - done);
        const pct = pctOf(done, words.length);
        return `<article class="book-card openjlpt-card ${words.length > 0 && rem === 0 ? 'is-done' : ''}">
          <span class="level-tag">${esc(block.level)} · 开源</span>
          <h3>${esc(block.label || block.id)}</h3>
          <p>${words.length ? (rem > 0 ? `剩 ${rem} 个新词 · 离线七海原声` : `全部 ${words.length} 词已背完 · 可随机温习`) : '这一块的词已全部斩完。'}</p>
          <div class="book-card-progress">
            <div class="progress-label"><span>已背 ${done} / ${words.length}</span><strong>${pct}%</strong></div>
            <div class="bar"><i style="width:${pct}%"></i></div>
          </div>
          <div class="card-foot">
            ${words.length ? `<button class="button ghost" data-openjlpt-study-block="${esc(block.id)}" aria-haspopup="dialog">${rem > 0 ? '继续背这一块 →' : '随机温习这一块 →'}</button>` : slainLibraryButton}
          </div>
        </article>`;
      }).join('') : '';

      const drawerHtml = `
        <details class="openjlpt-blocks-drawer ${openJlptDrawerOpen ? 'open' : ''}" ${openJlptDrawerOpen ? 'open' : ''}>
          <summary class="drawer-summary">
            <span class="drawer-title">百词学习块</span>
            <span class="drawer-meta">共 ${OPEN_STUDY_BLOCKS.length} 块 · 每块约 100 词</span>
            <span class="drawer-chevron" aria-hidden="true">${openJlptDrawerOpen ? '收起' : '展开'}</span>
          </summary>
          <div class="drawer-body">
            <div class="drawer-filter">
              ${filterLevels.map((lv) => {
                const count = lv === '全部' ? OPEN_STUDY_BLOCKS.length : OPEN_STUDY_BLOCKS.filter((b) => blockLevelOf(b) === lv).length;
                return `<button class="pill ${openJlptBlockFilter === lv ? 'active' : ''}" data-openjlpt-filter="${lv}">${lv}<small>${count}</small></button>`;
              }).join('')}
            </div>
            <div class="book-grid openjlpt-block-grid">${blockCardsHtml || '<p class="section-sub">该等级暂无学习块。</p>'}</div>
            ${openJlptBlockFilter === '全部' && filteredBlocks.length > shownBlocks.length
              ? `<p class="drawer-note">已显示前 ${shownBlocks.length} / ${filteredBlocks.length} 块 · 选择等级可查看该级全部学习块</p>`
              : ''}
          </div>
        </details>`;

      const openHtml = `
        <section class="card openjlpt-panel">
          <header class="openjlpt-head">
            <div class="openjlpt-head-copy">
              <span class="eyebrow">OPEN SOURCE VOCABULARY</span>
              <h2>OpenJLPT 累计冲刺词库</h2>
              <p>累计学习目标，非官方固定词表；全部 7,295 词已完成中文释义校订并配齐离线七海原声，东京音调持续核实中。</p>
            </div>
            <a class="openjlpt-source-link" href="https://github.com/evanclan/OpenJLPT" target="_blank" rel="noreferrer">CC BY-SA 4.0 · GitHub ↗</a>
          </header>
          <div class="openjlpt-total-strip">
            <div class="count-seals">${sealsHtml}</div>
            ${targetsHtml}
          </div>
          <div class="openjlpt-tier">
            <div class="tier-label"><span>冲刺主目标</span><small>N2 · N1</small></div>
            <div class="book-grid openjlpt-tier-sprint">${sprintLevels.map((lv) => openLevelCard(lv, 'sprint')).join('')}</div>
          </div>
          <div class="openjlpt-tier">
            <div class="tier-label"><span>夯实地基</span><small>N5 · N4 · N3</small></div>
            <div class="book-grid openjlpt-tier-base">${baseLevels.map((lv) => openLevelCard(lv, 'base')).join('')}</div>
          </div>
          ${drawerHtml}
        </section>`;

      body = `<div class="vocab-books-flow">${focusHtml}${curatedHtml}${openHtml}</div>`;
    } else if (tab === 'endless') {
      const vcfg = state.endlessVocabCfg || DEFAULTS.endlessVocabCfg;
      const evScopes = [
        ['today_new', '今日新增'], ['today_due', '今日到期'],
        ['learned', '已背/复习词'], ['weak', '易错词'],
        ['n5', 'N5'], ['n4', 'N4'], ['n3', 'N3'], ['n2', 'N2'], ['n1', 'N1'],
        ['all', '全部精编']
      ].map(([scope, label]) => {
        const pool = getEndlessVocabPool({ scope });
        return { scope, label, count: pool.length };
      });
      const activeScopeObj = evScopes.find((option) => option.scope === vcfg.scope) || evScopes[0];
      const evCount = activeScopeObj.count;
      const evModes = [
        ['mix', '全能交替'], ['listen_mean', '听音辨义'], ['listen_kana', '听音选假名'],
        ['kana_mean', '纯假名选义'], ['kanji_kana', '看字选音'], ['mean_kana', '看中选假名']
      ];
      const emptyHint = (() => {
        if (evCount > 0) return '';
        if (vcfg.scope === 'today_new') {
          return '<div class="endless-vocab-empty"><p>今天还没有新背完或新加入复习的词。去「词书背新词」背完一组，或在「全词表检索」点「加入复习」，就会自动出现在这里。</p><div class="card-actions"><button class="button primary" data-vtab="books">去词书背新词 →</button><button class="button" data-vtab="all">去全词表检索</button></div></div>';
        }
        if (vcfg.scope === 'today_due') {
          return '<div class="endless-vocab-empty"><p>当前没有到期的复习词。你可以切到「今日新增」或「已背/复习词」加练，也可以去背一组新词。</p><div class="card-actions"><button class="button" data-ev-scope="today_new">切到今日新增</button><button class="button" data-ev-scope="learned">切到已背/复习词</button></div></div>';
        }
        if (vcfg.scope === 'learned') {
          return '<div class="endless-vocab-empty"><p>还没有已背或加入复习的词。完成第一组词书学习，或在词典中点击「加入复习」后即可在这里集中特训。</p><div class="card-actions"><button class="button primary" data-vtab="books">去词书背新词 →</button><button class="button" data-vtab="all">去全词表检索</button></div></div>';
        }
        if (vcfg.scope === 'weak') {
          return '<div class="endless-vocab-empty"><p>还没有记录到易错词。先刷几题，遇到不会的词直接点「我不知道」，答错或跳过的词会自动收集到这里。</p><div class="card-actions"><button class="button" data-ev-scope="n5">先刷 N5 词库</button></div></div>';
        }
        return `<div class="endless-vocab-empty"><p>${slainScopeMessage}</p><div class="card-actions">${slainLibraryButton}</div></div>`;
      })();
      const weakPreview = Object.entries(state.vocabEndlessStats || {})
        .filter(([id, rec]) => (rec?.fail || 0) > 0 && !hasOwn(state.slainWords, id))
        .sort((a, b) => (b[1].fail || 0) - (a[1].fail || 0))
        .slice(0, 10)
        .map(([id, rec]) => ({ word: WORD_BY_ID.get(id), fail: rec.fail }))
        .filter((x) => x.word);

      body = `
        <article class="card endless-vocab-entry">
          <div class="endless-vocab-entry-head">
            <div>
              <span class="eyebrow">ENDLESS VOCAB · 音·假名·义三联特训</span>
              <h2>单词无限刷</h2>
              <p class="section-sub">专治“只看汉字猜意思”：屏蔽汉字，强迫耳朵和眼睛把「声音 ↔ 假名 ↔ 词义」直接连成反射；遇到不会的词可点「我不知道」，不靠蒙污染统计。</p>
            </div>
            ${evCount ? `<button class="button primary endless-vocab-start" data-start-endless-vocab>开始无限刷 · ${evCount} 词 →</button>` : ''}
          </div>
          ${emptyHint}
          <div class="endless-vocab-cfg-row">
            <div class="cfg-group">
              <span class="control-label">词池范围</span>
              <div class="segmented">
                ${evScopes.map(({ scope, label, count }) => `<button class="${vcfg.scope === scope ? 'active' : ''}" data-ev-scope="${scope}" aria-pressed="${vcfg.scope === scope}">${label} <small>${count} 词</small></button>`).join('')}
              </div>
            </div>
            <div class="cfg-group">
              <span class="control-label">特训模式</span>
              <div class="segmented">
                ${evModes.map(([k, lbl]) => `<button class="${vcfg.mode === k ? 'active' : ''}" data-ev-mode="${k}">${lbl}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="endless-vocab-toggles">
            <label class="switch-line auto-toggle">
              <span>答对自动切下一题</span>
              <input id="evAutoEntry" type="checkbox" ${vcfg.autoNext ? 'checked' : ''}>
              <i></i>
            </label>
            ${autoPlaySwitch()}
          </div>
          ${weakPreview.length ? `
            <div class="endless-weak-bar">
              <span class="config-label">历史高频易错词（点词听发音）</span>
              ${weakPreview.map(({ word, fail }) => `<button class="weak-chip" data-speak="${esc(word.kana)}">${esc(word.kana)} <small>${esc(word.kanji)} · 错${fail}</small></button>`).join('')}
            </div>
          ` : ''}
        </article>`;
    } else if (tab === 'due') {
      const activePool = dueList.length ? dueList : reviewState.extraPool;
      const isExtra = !dueList.length && reviewState.extraPool.length > 0;
      const w = activePool[isExtra ? (reviewState.extraIndex % activePool.length) : 0];
      if (playReview && !reviewState.flipped && !room.open && currentView === 'vocab') maybeAutoPlayAudio(w?.kana);
      const slainDue = !dueList.length && Object.keys(state.slainWords).some((id) => {
        const record = state.srs[id];
        return record && (record.dueAt || 0) <= Date.now();
      });

      body = `
        <article class="card review-card vocab-due-card">
          <div class="section-head">
            <div>
              <h2 class="section-title">主动回忆 · SM-2 翻卡复习</h2>
              <p class="section-sub">先在心里想起读音与中文义，再点“显示答案”或按空格键翻卡。</p>
            </div>
            ${autoPlaySwitch()}
            <span class="meta-chip">${isExtra ? `加练中 (${activePool.length})` : `到期 ${dueList.length} / 已入库 ${totalSrs}`}</span>
          </div>
          ${w ? `
            <div class="flashcard">
              <span class="eyebrow">${esc(w.level)} · ${esc(w.pos || '')}</span>
              <h2>${reviewState.flipped ? wordHeadHtml(w) : esc(w.kanji || w.kana || '')}</h2>
              ${reviewState.flipped ? `
                <div class="word-kana">${esc(w.kana)} · ${esc(w.romaji)}</div>
                <p class="word-meaning">${esc(w.meaning)}</p>
                ${renderWordPitch(w)}
                ${formatBridgeHtml(w, true)}
                ${w.example ? `
                  <div class="example vocab-example">
                    <div class="ex-jp">${w.example.rubyHtml || esc(w.example.jp)}</div>
                    ${exampleTranslationText(w.example) ? `<small>${esc(exampleTranslationText(w.example))}</small>` : ''}
                    <button class="button example-speak" data-speak="${esc(w.example.jp)}">🔊 读例句</button>
                  </div>
                ` : ''}
              ` : '<p class="meaning">看字形先回忆读音和意思，再翻卡自测</p>'}
              <div class="flash-actions">
                <button class="button" data-speak="${esc(w.kana)}">🔊 标准朗读</button>
                <button class="button" data-speak="${esc(w.kana)}" data-slow data-split>分拍慢读</button>
                ${reviewState.flipped ? wordShadowToolbar(w) : ''}
                ${slayWordButton(w)}
                ${!reviewState.flipped ? '<button class="button primary" data-flip>显示答案　Space</button>' : ''}
              </div>
            </div>
            ${reviewState.flipped ? `
              <div class="rating-grid">
                <button data-rate-card="again" data-word-id="${esc(w.id)}"><strong>生疏 · 重来</strong><small>10 分钟后</small></button>
                <button data-rate-card="hard" data-word-id="${esc(w.id)}"><strong>模糊</strong><small>1 天后</small></button>
                <button data-rate-card="good" data-word-id="${esc(w.id)}"><strong>掌握</strong><small>4 天后</small></button>
                <button data-rate-card="easy" data-word-id="${esc(w.id)}"><strong>秒懂</strong><small>7 天+</small></button>
              </div>
            ` : ''}
          ` : `
            <div class="finish">
              <div class="finish-seal">清 零</div>
              <h2>${slainDue ? '当前到期词已全部斩完' : totalSrs ? '今日到期复习已清零' : '还没有词进入复习队列'}</h2>
              <p>${slainDue ? '你可以在已斩词库里恢复要复习的词。' : totalSrs ? '可以先去背一组新词，或抽 5 张已学词汇提前加练。' : '去「词书背新词」背完第一组，词条会自动按遗忘曲线排进这里。'}</p>
              <div class="card-actions" style="justify-content:center">
                <button class="button primary" data-vtab="books">去背一组新词 →</button>
                 <button class="button" data-extra-review>抽 5 张提前练</button>
                 ${slainCount ? slainLibraryButton : ''}
              </div>
            </div>
          `}
        </article>
      `;
    } else if (tab === 'slain') {
      body = `<section class="card review-card vocab-search-card slain-panel" aria-labelledby="slainTitle">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="slainTitle" tabindex="-1">已斩词库</h2>
            <p class="section-sub">移出斩词后，词条会回到相应的背词、复习和无限刷范围。</p>
          </div>
          <span class="meta-chip" id="slainTotal">已斩 ${slainCount} 词</span>
        </div>
        <div class="filter-row">
          <div class="filter-pills" role="group" aria-label="按等级筛选">
            ${['全部', 'N5', 'N4', 'N3', 'N2', 'N1', '伪朋友'].map((level) => `
              <button type="button" class="pill ${slainLevel === level ? 'active' : ''}" data-slain-level="${level}" aria-pressed="${slainLevel === level}">${level}</button>`).join('')}
          </div>
          <input type="search" id="slainSearch" class="search-input" aria-label="搜索已斩词" placeholder="搜索汉字 / 假名 / 中文释义" value="${esc(slainQuery)}">
        </div>
        <div id="slainResults">${renderSlainResults()}</div>
      </section>`;
    } else if (tab === 'reading') {
      body = renderReading();
    } else {
      const filtered = filterVocabWords(vocabSearchQuery);
      const noteText = filtered.length > 100 ? `已显示前 100 / ${filtered.length} 条 · 输入关键词可精确定位` : '';

      body = `
        <article class="card review-card vocab-search-card">
          <div class="filter-row">
            <div class="filter-pills">
              ${['全部', 'N5', 'N4', 'N3', 'N2', 'N1', '伪朋友'].map((lv) =>
                `<button class="pill ${vocabLevelFilter === lv ? 'active' : ''}" data-level="${lv}">${lv}</button>`
              ).join('')}
            </div>
            <input id="vocabSearch" class="search-input" placeholder="${esc(vocabSearchPlaceholder(filtered))}" value="${esc(vocabSearchQuery)}">
          </div>
          <div class="word-grid" id="vocabSearchGrid">
            ${vocabSearchGridHtml(filtered)}
          </div>
          <p class="drawer-note" id="vocabSearchNote"${noteText ? '' : ' style="display:none"'}>${esc(noteText)}</p>
        </article>
      `;
    }

    const mount = $('#vocabMount');
    mount.innerHTML = `
      <div class="vocab-page">
        <header class="vocab-hero">
          <div class="card intro-card">
            <span class="eyebrow">${tab === 'reading'
              ? `READING · 分级阅读 · ${readingFiltered('全部', 'story').length} 篇故事 + ${readingFiltered('全部', 'dialogue').length} 篇对话`
              : tab === 'endless'
                ? 'ENDLESS VOCAB · 音·假名·义三联无限刷'
                : 'VOCABULARY · 分级词书 + SM-2'}</span>
            <h2>${tab === 'reading'
              ? '读得值的短文，听得清的对话'
              : tab === 'endless'
                ? '屏蔽汉字，把声音和假名练成条件反射'
                : '把一眼能认的汉字，练成真正能想起的词'}</h2>
            <p class="vocab-intro-copy">${tab === 'reading'
              ? '按等级和体裁选文，点击日文句子即可听读。译文随开随关，生词与语法笔记折叠在文末。'
              : tab === 'endless'
                ? '支持按今日新增、今日到期、已背/复习词、易错词与 N5–N1 自由组池循环刷题，答错自动提高复现权重。'
                : '每组先逐词精认，再只考刚背过的这组词；过关自动进入间隔复习队列。'}</p>
          </div>
          <nav class="subtabs">
            <button class="pill ${tab === 'books' ? 'active' : ''}" data-vtab="books">词书背新词</button>
            <button class="pill pill-endless ${tab === 'endless' ? 'active' : ''}" data-vtab="endless">单词无限刷</button>
            <button class="pill ${tab === 'due' ? 'active' : ''}" data-vtab="due">到期复习 (${dueList.length})</button>
            <button class="pill ${tab === 'slain' ? 'active' : ''}" data-vtab="slain" id="slainTab">已斩词库 (${slainCount})</button>
            <button class="pill ${tab === 'all' ? 'active' : ''}" data-vtab="all">全词表检索 (${ALL_WORDS.length})</button>
            <button class="pill pill-reading ${tab === 'reading' ? 'active' : ''}" data-vtab="reading">分级阅读</button>
          </nav>
        </header>
        ${body}
      </div>
    `;

    const scrollHostOf = (el) => {
      let n = el && el.parentElement;
      while (n && n !== document.body) {
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) return n;
        n = n.parentElement;
      }
      return document.scrollingElement || document.documentElement;
    };
    const rerenderKeepingScroll = () => {
      const host = scrollHostOf(mount);
      const top = host.scrollTop;
      renderVocab();
      host.scrollTop = top;
    };

    const drawer = mount.querySelector('.openjlpt-blocks-drawer');
    if (drawer) {
      drawer.addEventListener('toggle', () => {
        if (drawer.open === openJlptDrawerOpen) return;
        openJlptDrawerOpen = drawer.open;
        rerenderKeepingScroll();
      });
    }
    mount.querySelectorAll('[data-openjlpt-filter]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        openJlptBlockFilter = btn.dataset.openjlptFilter;
        openJlptDrawerOpen = true;
        rerenderKeepingScroll();
      });
    });

    const searchInput = $('#vocabSearch');
    if (searchInput) {
      bindImeSafeInput(searchInput, (value) => {
        vocabSearchQuery = value;
        refreshVocabSearchResults();
      });
    }
    const slainInput = $('#slainSearch');
    if (slainInput) {
      bindImeSafeInput(slainInput, (value) => {
        slainQuery = value;
        slainLimit = SLAIN_PAGE_SIZE;
        $('#slainResults').innerHTML = renderSlainResults();
      });
    }
  }

  // ===== View 2b: 分级阅读（Graded Reading · N5/N4/N3 短文 + 情景对话） =====
  const READING_KIND_LABEL = { story: '短文故事', dialogue: '情景对话' };
  const READING_LEVELS = ['全部', 'N5', 'N4', 'N3'];
  let readingLevelFilter = '全部';
  let readingKindFilter = '全部';    // '全部' | 'story' | 'dialogue'
  let readingOpenId = null;          // 当前打开阅读的文章 id；null = 列表视图

  // 朗读用纯文本：优先用构建时生成的 plain（已去掉 <rt> 注音），否则现场去标签
  function readingPlain(sentence) {
    if (sentence?.plain) return sentence.plain;
    return String(sentence?.jp || '').replace(/<rt>[\s\S]*?<\/rt>/g, '').replace(/<[^>]*>/g, '').trim();
  }

  function readingRubyHtml(sentence) {
    return rubyOnlyHtml(sentence.jp || sentence.plain || '');
  }

  function rubyOnlyHtml(source) {
    source = String(source ?? '');
    const ruby = /<ruby>([^<>]+)<rt>([^<>]+)<\/rt><\/ruby>/g;
    let html = '';
    let offset = 0;
    for (const match of source.matchAll(ruby)) {
      html += esc(source.slice(offset, match.index));
      html += `<ruby>${esc(match[1])}<rt>${esc(match[2])}</rt></ruby>`;
      offset = match.index + match[0].length;
    }
    return html + esc(source.slice(offset));
  }

  function readingFiltered(level = readingLevelFilter, kind = readingKindFilter) {
    return READING_ITEMS.filter((it) =>
      (level === '全部' || it.level === level) && (kind === '全部' || it.kind === kind)
    );
  }

  function renderReading() {
    const showZh = !!state.readingZh;
    const readingFurigana = state.readingFurigana ?? state.furigana;
    const seg = (attr, val, label) => {
      const active = (attr === 'reading-level' ? readingLevelFilter : readingKindFilter) === val;
      return `<button class="${active ? 'active' : ''}" aria-pressed="${active}" data-${attr}="${val}">${label}</button>`;
    };
    const zhSwitch = (id) => `
      <label class="switch-line reading-zh-toggle" title="显示 / 隐藏每句的中文译文">
        <span>中文译文</span>
        <input id="${id}" type="checkbox" ${showZh ? 'checked' : ''}>
        <i></i>
      </label>`;
    const toolbar = `
      <div class="reading-toolbar" role="group" aria-label="分级阅读筛选">
        <div class="cfg-group">
          <span class="control-label">等级</span>
          <div class="segmented">${READING_LEVELS.map((level) =>
            seg('reading-level', level, `${level} <small>${readingFiltered(level).length}</small>`)
          ).join('')}</div>
        </div>
        <div class="cfg-group">
          <span class="control-label">体裁</span>
          <div class="segmented">${seg('reading-kind', '全部', '全部')}${seg('reading-kind', 'story', '故事')}${seg('reading-kind', 'dialogue', '对话')}</div>
        </div>
        ${readingOpenId ? '' : speechRateControls()}
        ${zhSwitch('readingZhToggle')}
      </div>`;

    if (!READING_ITEMS.length) {
      return toolbar + `
        <article class="card reading-card">
          <div class="finish">
            <div class="finish-seal">無 題</div>
            <h2>分级阅读素材尚未加载</h2>
            <p>请确认 index.html 已引入 ./data/reading_materials.js。</p>
          </div>
        </article>`;
    }

    const list = readingFiltered();
    const sentenceTotal = list.reduce((a, it) => a + (it.sentences?.length || 0), 0);
    const kindTag = (it) => `<span class="reading-kind-tag ${esc(it.kind)}">${READING_KIND_LABEL[it.kind] || esc(it.kind)}</span>`;
    const openIdx = readingOpenId ? list.findIndex((it) => it.id === readingOpenId) : -1;
    const item = openIdx >= 0 ? list[openIdx] : null;

    /* 阅读视图：逐句点读 + 译文开关 + 生词 / 语法折叠 */
    if (item) {
      const prev = openIdx > 0 ? list[openIdx - 1] : null;
      const next = openIdx < list.length - 1 ? list[openIdx + 1] : null;
      // 对话里不同角色的说话人标签用不同颜色区分（最多 3 色循环）
      const speakerSeq = [];
      const speakerClass = (name) => {
        if (!speakerSeq.includes(name)) speakerSeq.push(name);
        return `sp-${speakerSeq.indexOf(name) % 3}`;
      };
      const lines = (item.sentences || []).map((s, i) => {
        const plain = readingPlain(s);
        const text = esc(plain);
        return `
        <div class="reading-line ${s.speaker ? 'has-speaker' : ''}">
          ${s.speaker
            ? `<span class="reading-speaker ${speakerClass(s.speaker)}" lang="ja">${esc(s.speaker)}</span>`
            : `<span class="reading-line-no" aria-hidden="true">${i + 1}</span>`}
          <div class="reading-line-body">
            <div class="reading-jp-row">
              <button class="reading-jp" lang="ja" data-speak="${text}" title="点击朗读这一句">${readingRubyHtml(s)}</button>
              <button class="reading-slow" data-speak="${text}" data-slow title="慢速朗读" aria-label="慢速朗读第 ${i + 1} 句">🐢</button>
            </div>
            <p class="reading-zh">${esc(s.zh || '')}</p>
            ${shadowToolbar(plain)}
          </div>
        </div>`;
      }).join('');
      return toolbar + `
        <article class="card reading-reader" data-reading-id="${esc(item.id)}">
          <header class="reading-reader-head">
            <button class="button reading-back" data-reading-back>← 返回列表</button>
            <div class="reading-reader-title">
              <div class="reading-tags">
                <span class="level-tag">${esc(item.level)}</span>${kindTag(item)}
                <span class="meta-chip">${(item.sentences || []).length} 句 · 生词 ${(item.vocab || []).length} · 语法 ${(item.grammarNotes || []).length}</span>
              </div>
              <h2 lang="ja">${esc(item.title)}</h2>
              ${item.titleZh ? `<p class="reading-title-zh">${esc(item.titleZh)}</p>` : ''}
            </div>
            <div class="reading-reader-switches">
              <label class="switch-line reading-zh-toggle" title="显示 / 隐藏假名注音">
                <span>假名注音</span>
                <input id="readingFuriganaToggle" type="checkbox" ${readingFurigana !== 'off' ? 'checked' : ''}>
                <i></i>
              </label>
              ${zhSwitch('readingZhToggleReader')}
              ${speechRateControls()}
            </div>
          </header>
          <div class="reading-passages ${showZh ? 'show-zh' : ''}" data-reading-furigana="${esc(readingFurigana)}">${lines}</div>
          <p class="reading-zh-hint" ${showZh ? 'hidden' : ''}>译文已隐藏 · 打开「中文译文」可逐句对照</p>
          <details class="reading-notes">
            <summary><strong>生词</strong><small>${(item.vocab || []).length} 个 · 点击听读音</small></summary>
            <div class="reading-vocab-grid">
              ${(item.vocab || []).map((v) => `
                <button class="reading-vocab" data-speak="${esc(v.kana)}" title="点击听读音">
                  <b lang="ja">${esc(v.word)}</b><small lang="ja">${esc(v.kana)}</small><span>${esc(v.zh)}</span>
                </button>`).join('') || '<p class="section-sub">本篇没有生词表。</p>'}
            </div>
          </details>
          <details class="reading-notes">
            <summary><strong>语法笔记</strong><small>${(item.grammarNotes || []).length} 条</small></summary>
            <ol class="reading-grammar-list">${(item.grammarNotes || []).map((g) => `<li>${esc(g)}</li>`).join('')}</ol>
          </details>
          <footer class="reading-reader-foot">
            ${prev ? `<button class="button" data-reading-open="${esc(prev.id)}">← 上一篇</button>` : '<span></span>'}
            ${next ? `<button class="button" data-reading-open="${esc(next.id)}">下一篇 →</button>` : ''}
          </footer>
        </article>`;
    }

    /* 列表视图：按等级 / 体裁筛选后的文章卡片 */
    const cards = list.map((it) => {
      const excerpt = readingPlain((it.sentences || [])[0] || {});
      return `
      <button class="reading-item ${esc(it.kind)}" data-reading-open="${esc(it.id)}">
        <span class="reading-tags"><span class="level-tag">${esc(it.level)}</span>${kindTag(it)}</span>
        <span class="reading-item-title" lang="ja">${esc(it.title)}</span>
        <span class="reading-title-zh">${esc(it.titleZh || '')}</span>
        <span class="reading-excerpt" lang="ja">${esc(excerpt.length > 42 ? excerpt.slice(0, 42) + '…' : excerpt)}</span>
        <span class="reading-item-meta">
          <span>${(it.sentences || []).length} 句</span><span>生词 ${(it.vocab || []).length}</span><span>语法 ${(it.grammarNotes || []).length}</span>
        </span>
      </button>`;
    }).join('');

    return toolbar + `
      <div class="reading-summary">
        <span class="meta-chip">${list.length} 篇 · ${sentenceTotal} 句</span>
        <small>点击日文句子即可朗读；生词与语法笔记折叠在每篇文末。</small>
      </div>
      ${cards ? `<div class="reading-grid">${cards}</div>` : `
        <article class="card reading-card"><div class="finish"><h2>这个组合下暂时没有文章</h2><p>换一个等级或体裁试试。</p></div></article>`}`;
  }

  // ===== View 3: System Grammar Course =====
  function renderGrammar() {
    const activeStage = state.grammarStage || 'stage1';
    const s1Lessons = LESSONS.filter((l) => l.stage === 'stage1');
    const s2Lessons = LESSONS.filter((l) => l.stage === 'stage2');
    const s1Done = s1Lessons.filter((l) => state.grammarDone.includes(l.id)).length;
    const s2Done = s2Lessons.filter((l) => state.grammarDone.includes(l.id)).length;
    const list = activeStage === 'stage2' ? s2Lessons : s1Lessons;

    const nextLesson = list.find((l) => {
      const gi = LESSONS.findIndex((x) => x.id === l.id);
      return !state.grammarDone.includes(l.id) && isGrammarUnlocked(gi);
    }) || list[0];

    $('#grammarMount').innerHTML = `
      <div class="grammar-page">
        <aside class="card grammar-beta-notice" role="note" aria-label="语法模块实验性提示">
          <div class="grammar-beta-main">
            <div class="grammar-beta-head">
              <span class="grammar-beta-badge">BETA</span>
              <strong>语法速览 · 实验性模块（仅供参考）</strong>
            </div>
            <p class="grammar-beta-desc">当前 KOTO 主打<b>声音与假名背词</b>；语法课程仍在早期整理阶段，条目偏精简，部分例句与变形特例可能存在疏漏。零基础系统学语法建议配合《标准日本语》《大家的日本语》等教材与网课，待后续逐课人工核校后再全面扩充。</p>
          </div>
          <div class="grammar-beta-actions">
            <button type="button" class="button grammar-beta-link" data-view="vocab">先去背单词 →</button>
          </div>
        </aside>

        <div class="stage-switcher">
          <button class="stage-tab ${activeStage === 'stage1' ? 'active' : ''}" data-gstage="stage1">
            <span class="tab-code">STAGE I · 松绿</span>
            <strong>第一阶段 · 零基础 → 直通 N2（${s1Lessons.length} 课）</strong>
            <small>${s1Done} / ${s1Lessons.length} 节 · ${s1Lessons.length ? Math.round(s1Done / s1Lessons.length * 100) : 0}%</small>
            <div class="stage-meter"><i style="width:${s1Lessons.length ? (s1Done / s1Lessons.length * 100) : 0}%"></i></div>
          </button>
          <button class="stage-tab indigo ${activeStage === 'stage2' ? 'active' : ''}" data-gstage="stage2">
            <span class="tab-code">STAGE II · 靛蓝</span>
            <strong>第二阶段 · N2 → 冲刺 N1（${s2Lessons.length} 课）</strong>
            <small>${s2Done} / ${s2Lessons.length} 节 · ${s2Lessons.length ? Math.round(s2Done / s2Lessons.length * 100) : 0}%</small>
            <div class="stage-meter"><i style="width:${s2Lessons.length ? (s2Done / s2Lessons.length * 100) : 0}%"></i></div>
          </button>
        </div>

        ${nextLesson ? `
          <article class="card hero-card ${activeStage === 'stage2' ? 'indigo' : ''}">
            <span class="hero-kicker">推荐下一节语法课 · ${esc(nextLesson.level)} <span class="grammar-beta-chip">BETA</span></span>
            <h2>${esc(nextLesson.title)}</h2>
            <p>${esc(nextLesson.subtitle)}</p>
            <div class="hero-meta">
              <span class="meta-chip">① ${(nextLesson.preVocab || []).length} 个本课生词</span>
              <span class="meta-chip">② 白话公式精讲</span>
              <span class="meta-chip">③ ${(nextLesson.questions || []).length} 题零超纲巩固</span>
            </div>
            <button class="button primary" data-grammar="${esc(nextLesson.id)}">开始本节课 →</button>
          </article>
        ` : ''}

        <div class="lesson-grid">
          ${list.map((l) => {
            const gi = LESSONS.findIndex((x) => x.id === l.id);
            const isDone = state.grammarDone.includes(l.id);
            const unlocked = isGrammarUnlocked(gi);
            return `<button class="lesson-card ${isDone ? 'done' : ''} ${!unlocked ? 'locked' : ''}" data-grammar="${esc(l.id)}">
              <span class="lesson-number">${esc(l.number)}</span>
              <strong>${esc(l.title)}</strong>
              <small>${esc(l.level)} · 约 ${l.minutes || 6} 分钟</small>
              <span class="lesson-status ${!unlocked ? 'locked' : ''}">${isDone ? '✓ 已修了' : unlocked ? '可开始' : '🔒 按序解锁'}</span>
            </button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ===== View 4: Tools =====
  function renderTools() {
    const tab = state.toolsTab || 'verbs';
    let body = '';

    if (tab === 'verbs') {
      const v = VERBS.find((x) => x.id === selectedVerbId) || VERBS[0];
      const formLabels = {
        masu: 'ます形（礼貌）', te: 'て形（连接/请求）', ta: 'た形（简体过去）',
        nai: 'ない形（简体否定）', potential: '可能形（能做）', ba: 'ば形（假定条件）',
        passive: '被动形（被……）', causative: '使役形（让……做）'
      };
      body = `
        <div class="verb-layout">
          <div class="card verb-list">
            ${VERBS.map((item) => `
              <button class="verb-pick ${item.id === v?.id ? 'active' : ''}" data-verb-id="${esc(item.id)}">
                ${esc(item.dict)} <small style="opacity:.65">${esc(item.meaning)}</small>
              </button>
            `).join('')}
          </div>
          ${v ? `
            <div class="card verb-workbench">
              <span class="eyebrow">${esc(v.group)} · 8 态积木实验</span>
              <h3 style="margin:6px 0">${v.rubyHtml || esc(v.dict)} <small style="font-size:15px;font-weight:400;color:var(--ink-2)">（${esc(v.meaning)}）</small></h3>
              <p class="verb-meaning">${esc(v.ruleHint)}</p>
              <div class="blocks">
                <span class="block stem">${esc(v.stem)}</span>
                <span class="block suffix">${esc(v.ending)}</span>
                <button class="button" data-speak="${esc(v.kana)}">🔊 原形发音</button>
              </div>
              <div class="form-grid">
                ${Object.entries(v.forms || {}).map(([key, f]) => `
                  <button class="form-card" data-speak="${esc(f.reading)}">
                    <strong>${esc(f.stem)}<span style="color:var(--vermilion)">${esc(f.suffix)}</span></strong>
                    <small>${esc(f.reading)} · ${esc(formLabels[key] || key)}</small>
                    <small style="display:block;margin-top:3px;opacity:.8">${esc(f.usage)}</small>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (tab === 'false') {
      body = `
        <div class="filter-row" style="margin-bottom:14px">
          <input id="falseSearch" class="search-input" placeholder="搜索伪朋友（如 手紙 / 大丈夫 / 勉強）" value="${esc(falseSearchQuery)}">
        </div>
        <div class="false-grid" id="falseGrid">
          ${falseFriendsGridHtml(filterFalseFriends(falseSearchQuery))}
        </div>
      `;
    } else {
      body = `
        <article class="card review-card">
          <h2 class="section-title">随堂综合小测（6 题极速热身）</h2>
          <p class="section-sub">优先从你已经背过的词书和学过的语法课里随机抽题；若刚开始学，将从 N5~N3 入门题库抽 6 题热身。</p>
          <div class="card-actions" style="margin-top:16px">
            <button class="button primary" data-mini-quiz="mixed">开始 6 题综合热身 →</button>
            <button class="button" data-mini-quiz="vocab">只测词汇（6 题）</button>
            <button class="button" data-mini-quiz="grammar">只测语法（6 题）</button>
          </div>
        </article>
      `;
    }

    (document.getElementById('studioToolsMount') || {}).innerHTML = `
      <div class="tools-page">
        <div class="card intro-card">
          <span class="eyebrow">TOOLS · 案头工具箱</span>
          <h2>把复杂规则拆成可点、可听、可拼的微型实验</h2>
        </div>
        <div class="tool-tabs">
          <button class="pill ${tab === 'verbs' ? 'active' : ''}" data-ttab="verbs">动词变形积木 (${VERBS.length})</button>
          <button class="pill ${tab === 'false' ? 'active' : ''}" data-ttab="false">伪朋友排雷墙 (${FALSE_FRIENDS.length})</button>
          <button class="pill ${tab === 'test' ? 'active' : ''}" data-ttab="test">随堂综合小测</button>
        </div>
        ${body}
      </div>
    `;

    const fs = $('#falseSearch');
    if (fs) {
      bindImeSafeInput(fs, (value) => {
        falseSearchQuery = value;
        refreshFalseFriendResults();
      });
    }
  }

  // ===== View 5: Profile & Settings =====
  function renderProfile() {
    const s1Words = WORDS.filter((w) => w.stage === 'stage1');
    const s2Words = WORDS.filter((w) => w.stage === 'stage2');
    const v1 = s1Words.filter((w) => state.vocabDone.includes(w.id)).length;
    const v2 = s2Words.filter((w) => state.vocabDone.includes(w.id)).length;
    const g1Total = LESSONS.filter((l) => l.stage === 'stage1').length;
    const g2Total = LESSONS.filter((l) => l.stage === 'stage2').length;
    const g1 = LESSONS.filter((l) => l.stage === 'stage1' && state.grammarDone.includes(l.id)).length;
    const g2 = LESSONS.filter((l) => l.stage === 'stage2' && state.grammarDone.includes(l.id)).length;
    const kTotal = KANA.units.length || 12;

    const p1Pct = Math.round(((v1 + g1 * 10) / Math.max(1, s1Words.length + g1Total * 10)) * 100);
    const p2Pct = Math.round(((v2 + g2 * 10) / Math.max(1, s2Words.length + g2Total * 10)) * 100);

    (document.getElementById('studioProfileMount') || {}).innerHTML = `
      <div class="profile-page">
        <div class="card intro-card">
          <span class="eyebrow">RECORD · 記録</span>
          <h2>把学习轨迹留在和纸上</h2>
          <p>五十音地基、分级词书与系统语法三支柱同步推进，每天完成一点都是实打实的积累。</p>
        </div>

        <div class="pillar-grid">
          <article class="card pillar">
            <span>五十音地基</span>
            <strong>${state.kanaDone.length} / ${kTotal} 关</strong>
            <div class="bar"><i style="width:${Math.round(state.kanaDone.length / kTotal * 100)}%"></i></div>
          </article>
          <article class="card pillar matsu">
            <span>第一阶段 · 过 N2</span>
            <strong>词书 ${v1}/${s1Words.length} · 语法 ${g1}/${g1Total}</strong>
            <div class="bar"><i style="width:${p1Pct}%;background:var(--matsu)"></i></div>
          </article>
          <article class="card pillar indigo">
            <span>第二阶段 · 冲 N1</span>
            <strong>词书 ${v2}/${s2Words.length} · 语法 ${g2}/${g2Total}</strong>
            <div class="bar"><i style="width:${p2Pct}%;background:var(--indigo)"></i></div>
          </article>
        </div>

        <article class="card profile-card">
          <div class="stat-grid">
            <div class="stat"><strong>${state.minutes || 0}</strong><small>累计分钟</small></div>
            <div class="stat"><strong>${state.questions || 0}</strong><small>完成题数</small></div>
            <div class="stat"><strong>${state.vocabDone.length}</strong><small>已背词数</small></div>
            <div class="stat"><strong>${state.streak || 0}</strong><small>连续朱印天数</small></div>
          </div>
        </article>

        <article class="card profile-card cloud-sync-card" id="cloudSyncCard">
          ${renderCloudSyncCardHtml()}
        </article>

        <article class="card profile-card">
          <h2>偏好与数据</h2>
          <div class="settings">
            <div class="setting">
              <span>振假名模式</span>
              <div class="segmented">
                ${[['always', '总是'], ['hover', '悬停'], ['off', '隐藏']].map(([v, label]) =>
                  `<button class="${state.furigana === v ? 'active' : ''}" data-furi="${v}">${label}</button>`
                ).join('')}
              </div>
            </div>
            <div class="setting speech-setting">
              <span>朗读语速</span>
              ${speechRateControls()}
              <button class="speech-preview" data-speak="こんにちは、日本語の勉強は楽しいです。">试听</button>
            </div>
            <div class="setting">
              <span>自由跳级模式</span>
              <label class="switch-line"><input id="freeJumpProfile" type="checkbox" ${state.freeJump ? 'checked' : ''}><i></i></label>
            </div>
            <div class="setting goal-setting">
              <span>每日目标</span>
              <div class="segmented">
                ${[10, 20, 30, 45].map((v) =>
                  `<button class="${Number(state.goal) === v ? 'active' : ''}" data-goal="${v}">${v} 分钟</button>`
                ).join('')}
              </div>
            </div>
            <div class="setting">
              <span>和纸昼 / 墨染夜</span>
              <button class="button" data-theme>${state.theme === 'dark' ? '切回和纸昼' : '切到墨染夜'}</button>
            </div>
            <div class="setting">
              <span>切题自动发音<small class="autoplay-hint">切到下一个单词或听力题时自动播放</small></span>
              ${autoPlaySwitch(true)}
            </div>
            <div class="setting">
              <span>和风交互音效</span>
              <label class="switch-line"><input id="soundToggleProfile" type="checkbox" ${state.sound !== false ? 'checked' : ''}><i></i></label>
            </div>
            <div class="setting">
              <span>语音引擎状态</span>
              <span class="voice-pill ${Object.keys(AUDIO_MAP).length ? 'ready' : ''}"><span class="voice-dot ${Object.keys(AUDIO_MAP).length ? 'ready' : ''}"></span>${Object.keys(AUDIO_MAP).length ? `离线微软七海 · ${DATA.audioManifest?.count || Object.keys(AUDIO_MAP).length} 音就绪` : '系统 / 浏览器 TTS'}</span>
            </div>
            <div class="setting">
              <span>客户端版本与更新</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="meta-chip">v${APP_VERSION} · build ${getLocalAppBuild()}</span>
                <button class="button" data-check-update>检查更新</button>
              </div>
            </div>
            ${detectClientPlatform() === 'web' ? `
            <div class="setting">
              <span>苹果 / 桌面主屏安装</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="meta-chip">${isStandalonePwa() ? '已安装为独立 App' : '支持 iPhone · iPad · Mac'}</span>
                <button class="button" data-open-apple-guide>${isStandalonePwa() ? '查看说明' : '添加到主屏幕'}</button>
              </div>
            </div>
            <div class="setting">
              <span>离线音频缓存（断网可用）</span>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="pwa-cache-status" id="pwaAudioStatus">${pwaAudioStatusText()}</span>
                <button class="button" data-pwa-cache="kana" ${pwaCaching ? 'disabled' : ''}>缓存假名音 (114)</button>
                <button class="button" data-pwa-cache="all" ${pwaCaching ? 'disabled' : ''}>缓存全套 (${DATA.audioManifest?.count || 8421})</button>
              </div>
            </div>` : ''}
          </div>
          <div class="card-actions" style="margin-top:18px">
            <button class="button" data-replay-onboard>重看入室引导</button>
            <button class="button" data-export>导出进度 JSON</button>
            <button class="button" data-export-logs>导出学习日志 JSONL</button>
            <label class="button">导入进度 JSON<input id="importProgress" type="file" accept="application/json" hidden></label>
            <button class="button" data-reset>重置全部进度</button>
          </div>
        </article>
        <article class="card study-log-card">
          <h3>学习日志</h3>
          <p class="section-sub">${detectClientPlatform() === 'windows'
            ? '学习日志保存在本机用户目录下的 AppData\\Local\\Koto\\data\\study-log.jsonl。'
            : '学习日志保存在应用本地存储中，可开启云同步。'}</p>
          <div style="max-height:240px;overflow:auto;display:flex;flex-direction:column;gap:8px;margin-top:12px">
            ${(studyLogs.length ? studyLogs.slice(-30).reverse() : []).map((lg) => {
              const tm = String(lg.time || '').slice(0, 16).replace('T', ' ');
              const xpTag = lg.xpDelta ? ('+' + lg.xpDelta + ' XP') : '记录';
              return '<div class="study-log-row" style="padding:8px 10px;border-radius:10px;background:rgba(128,128,128,0.08);font-size:13px">' +
                '<div><b>' + esc(lg.reason || '学习') + '</b><div class="section-sub" style="margin:2px 0 0;font-size:12px">' + esc(tm) + ' · 累计 ' + (lg.totalXp || 0) + ' XP · 做题 ' + (lg.questions || 0) + '</div></div>' +
                '<span class="meta-chip">' + esc(xpTag) + '</span></div>';
            }).join('') || '<p class="section-sub">暂无学习流水，开始刷题或背词后将自动记录。</p>'}
          </div>
        </article>
      </div>
    `;
  }

  function renderAll() {
    applyPrefs();
    renderToday();
    renderKana();
    renderVocab();
    renderGrammar();
    renderExams();
    renderStudio();
    renderTools();
    renderProfile();
    if (room.open) syncAutoPlaySwitches();
    setView(currentView, false);
  }

  // ===== Fullscreen Classroom Engine (Kana / Vocab / Grammar / Mini Quiz) =====
  function prepareQuestion(q, isRetry = false) {
    const copy = { ...q };
    if (isRetry) copy._retry = true;
    if (Array.isArray(copy.choices) && copy.choices.length > 1) {
      copy.choices = shuffle(copy.choices);
    }
    return copy;
  }

  function openRoom(kind, data, quizQueue) {
    const prepared = (quizQueue || []).map((q) => prepareQuestion(q, false));
    const wordNeed = {};
    if (kind === 'vocab') {
      prepared.forEach((q) => {
        if (q.word?.id) wordNeed[q.word.id] = (wordNeed[q.word.id] || 0) + 1;
      });
    }
    room = {
      open: true,
      kind,
      data,
      step: kind === 'mini' ? 2 : 1,
      studyIndex: 0,
      qIndex: 0,
      queue: prepared,
      originalCount: prepared.length,
      firstCorrect: 0,
      wordNeed,
      wordHits: {},
      savedMidway: 0,
      answered: false,
      lastCorrect: false,
      selected: '',
      star: [],
      dissect: false,
      finished: false,
      startedAt: Date.now()
    };

    const screen = $('#lessonScreen');
    screen.classList.add('open');
    screen.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lesson-open');
    document.body.classList.add('lesson-open');
    $('#lessonUnit').textContent =
      kind === 'kana' ? `KANA · ${data.group || '五十音'}` :
      kind === 'vocab' ? `VOCAB · ${data.level || '词书'}` :
      kind === 'grammar' ? `GRAMMAR · ${data.level || '语法'}` :
      'MINI QUIZ · 随堂小测';
    $('#lessonTitle').textContent = data.title || '练习室';
    renderRoom();
  }

  function closeRoom() {
    stopAudio();
    if (room.endless?.autoTimer) {
      clearTimeout(room.endless.autoTimer);
      room.endless.autoTimer = null;
    }
    if ((room.kind === 'endless_kana' || room.kind === 'endless_vocab') && room.endless?.total > 0) {
      const mins = Math.max(1, Math.round((Date.now() - room.startedAt) / 60000));
      touchStudyDay(mins);
      save();
    }
    const midwaySaved = (!room.finished && room.kind === 'vocab' && room.savedMidway > 0) ? room.savedMidway : 0;
    if (midwaySaved > 0) {
      const mins = Math.max(1, Math.round((Date.now() - room.startedAt) / 60000));
      touchStudyDay(mins);
      save();
    }
    const screen = $('#lessonScreen');
    if (screen && screen.classList.contains('open')) {
      screen.classList.remove('open');
      screen.setAttribute('aria-hidden', 'true');
      document.documentElement.classList.remove('lesson-open');
      document.body.classList.remove('lesson-open');
      room.open = false;
      renderAll();
      if (midwaySaved > 0) {
        toast(`已自动保存本轮掌握的 ${midwaySaved} 个新词，下次不会重复背`);
      }
      if (room.data?.blockId && currentView === 'vocab' && state.vocabTab === 'books') {
        const button = $(`#vocabMount [data-openjlpt-study-block="${CSS.escape(room.data.blockId)}"]`);
        button?.focus({ preventScroll: true });
        button?.closest('.openjlpt-card')?.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function getEndlessVocabPool(cfg) {
    const scope = cfg?.scope || 'n5';
    const valid = (w) => hasChineseGloss(w) && !!w.kana;
    const curated = ZH_WORDS.filter(valid);
    if (scope === 'all') return (curated.length ? curated : ZH_ALL_WORDS.filter(valid)).filter(isAvailableWord);
    if (scope === 'today_new') {
      const todayStr = localDayKey();
      const srs = state.srs || {};
      return ZH_ALL_WORDS.filter((w) => valid(w) && isAvailableWord(w) && srs[w.id]?.addedAt && localDayKey(srs[w.id].addedAt) === todayStr);
    }
    if (scope === 'today_due') {
      return getDueWords().filter((w) => valid(w) && isAvailableWord(w));
    }
    if (scope === 'learned') {
      const learnedIds = new Set([...(state.vocabDone || []), ...Object.keys(state.srs || {})]);
      return ZH_ALL_WORDS.filter((w) => valid(w) && isAvailableWord(w) && learnedIds.has(w.id));
    }
    if (scope === 'weak') {
      const stats = state.vocabEndlessStats || {};
      return ZH_ALL_WORDS.filter((w) => valid(w) && isAvailableWord(w) && (stats[w.id]?.fail || 0) > 0);
    }
    return (OPEN_BLOCKS[scope] || OPEN_BLOCKS.n5 || []).filter((w) => valid(w) && isAvailableWord(w));
  }

  function generateEndlessVocabQuestion(pool, lastId, sessionWeak, mode) {
    if (!pool.length) return null;
    const stats = state.vocabEndlessStats || {};
    const candidates = pool.length > 1 ? pool.filter((w) => w.id !== lastId) : pool;
    const weights = candidates.map((w) => 1 + Math.round((sessionWeak[w.id] || 0) * 3)
      + Math.min(4, Math.max(0, Number(stats[w.id]?.fail) || 0)));
    let draw = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
    const item = candidates.find((_, index) => (draw -= weights[index]) < 0) || candidates[0];

    const types = ['listen_mean', 'listen_kana', 'kana_mean', 'kanji_kana', 'mean_kana'];
    let qType = mode === 'mix' ? types[Math.floor(Math.random() * types.length)] : (mode || 'listen_mean');
    if (qType === 'kanji_kana' && (!item.kanji || item.kanji === item.kana)) {
      qType = 'listen_mean';
    }

    const pickUnique = (field, targetVal) => {
      const seen = new Set([targetVal]);
      const out = [];
      const takeFrom = (list) => {
        for (const w of shuffle(list)) {
          const val = w[field];
          if (!val || seen.has(val)) continue;
          if (field === 'meaning' && !hasChineseGloss(w)) continue;
          seen.add(val);
          out.push(val);
          if (out.length >= 3) break;
        }
      };
      takeFrom(pool);
      if (out.length < 3) takeFrom(ZH_WORDS.filter(isAvailableWord));
      if (out.length < 3) takeFrom(ZH_ALL_WORDS.filter(isAvailableWord));
      return shuffle([targetVal, ...out]);
    };

    if (qType === 'listen_mean') {
      return {
        qType, item, isAudio: true, audio: item.kana,
        badge: '听音辨义', badgeCls: 'hira',
        targetTag: '屏蔽汉字 · 听音直接反射词义',
        prompt: '听日语发音，选出正确的中文意思',
        display: '',
        choices: pickUnique('meaning', item.meaning),
        answer: item.meaning
      };
    }
    if (qType === 'listen_kana') {
      return {
        qType, item, isAudio: true, audio: item.kana,
        badge: '听音选假名', badgeCls: 'kata',
        targetTag: '耳朵 ↔ 假名拼写锁死',
        prompt: '听日语发音，选出正确的假名拼写',
        display: '',
        choices: pickUnique('kana', item.kana),
        answer: item.kana
      };
    }
    if (qType === 'kana_mean') {
      return {
        qType, item, isAudio: false, audio: item.kana,
        badge: '纯假名选义', badgeCls: 'hira',
        targetTag: '脱敏汉字 · 只看假名选意思',
        prompt: '不看汉字，根据假名读音选出中文意思',
        display: item.kana,
        choices: pickUnique('meaning', item.meaning),
        answer: item.meaning
      };
    }
    if (qType === 'mean_kana') {
      // 个别中文义项含「接て形」「～がある」等日语用例，只在揭晓时显示完整释义。
      const display = item.meaning.split('；').filter((part) => !/[\u3040-\u30ff]/.test(part)).join('；') || item.meaning;
      return {
        qType, item: display === item.meaning ? item : { ...item, meaning: display },
        isAudio: false, audio: item.kana, revealMeaning: item.meaning,
        badge: '看中选假名', badgeCls: 'hira',
        targetTag: '中文释义 ↔ 假名拼写',
        prompt: '看释义，选出对应拼写',
        display,
        choices: pickUnique('kana', item.kana),
        answer: item.kana
      };
    }
    return {
      qType: 'kanji_kana', item, isAudio: false, audio: item.kana,
      badge: '看字选音', badgeCls: 'kata',
      targetTag: '汉字 ↔ 正确假名读音',
      prompt: `选出「${item.kanji}（${item.meaning}）」的正确读音`,
      display: item.kanji,
      choices: pickUnique('kana', item.kana),
      answer: item.kana
    };
  }

  function startEndlessVocab() {
    const cfg = state.endlessVocabCfg || DEFAULTS.endlessVocabCfg;
    const pool = getEndlessVocabPool(cfg);
    if (!pool.length) {
      if (['today_new', 'today_due', 'learned', 'weak'].includes(cfg.scope)) {
        toast('该词池当前还没有词条，请先背词、加入复习或切换其他词池。');
      } else {
        openSlainLibrary();
      }
      return;
    }
    const firstQ = generateEndlessVocabQuestion(pool, '', {}, cfg.mode);
    const scopeNames = {
      today_new: '今日新增', today_due: '今日到期',
      n5: 'N5 词库', n4: 'N4 词库', n3: 'N3 词库', n2: 'N2 词库', n1: 'N1 词库',
      learned: '已背/复习词', weak: '易错专攻', all: '全部精编词'
    };
    const modeNames = {
      mix: '全能交替', listen_mean: '听音辨义', listen_kana: '听音选假名',
      kana_mean: '纯假名选义', kanji_kana: '看字选音', mean_kana: '看中选假名'
    };

    room = {
      open: true,
      kind: 'endless_vocab',
      data: { title: `单词无限刷 · ${scopeNames[cfg.scope] || 'N5'}（${modeNames[cfg.mode] || '全能交替'}）` },
      step: 1, studyIndex: 0, qIndex: 0, queue: [],
      originalCount: 0, firstCorrect: 0,
      answered: false, lastCorrect: false, gaveUp: false, selected: '',
      star: [], dissect: false, finished: false,
      startedAt: Date.now(),
      endless: {
        pool,
        currentQ: firstQ,
        lastId: firstQ.item.id,
        combo: 0,
        maxCombo: 0,
        total: 0,
        right: 0,
        sessionWeak: {},
        autoTimer: null
      }
    };

    const screen = $('#lessonScreen');
    screen.classList.add('open');
    screen.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lesson-open');
    document.body.classList.add('lesson-open');
    $('#lessonUnit').textContent = `ENDLESS VOCAB · ${pool.length} 词循环`;
    $('#lessonTitle').textContent = room.data.title;
    renderRoom();
  }

  // 涉及猜读音或从中文回忆词形时，重播快捷键和易错词也要等揭晓。
  function hidesWordAudio(q) {
    return !room.answered && (q?.qType === 'mean_kana' || q?.qType === 'kanji_kana' || q?.studyMode === 'mean_word');
  }

  function nextEndlessVocabQuestion() {
    const en = room.endless;
    if (!en) return;
    if (en.autoTimer) { clearTimeout(en.autoTimer); en.autoTimer = null; }
    const cfg = state.endlessVocabCfg || DEFAULTS.endlessVocabCfg;
    en.pool = en.pool.filter(isAvailableWord);
    const nextQ = generateEndlessVocabQuestion(en.pool, en.lastId, en.sessionWeak, cfg.mode);
    en.currentQ = nextQ;
    en.lastId = nextQ?.item.id || '';
    room.answered = false;
    room.lastCorrect = false;
    room.gaveUp = false;
    room.selected = '';
    $('#lessonUnit').textContent = `ENDLESS VOCAB · ${en.pool.length} 词循环`;
    renderRoom();
  }

  function submitEndlessVocabAnswer(chosenVal, gaveUp = false) {
    const en = room.endless;
    if (!en?.currentQ || room.answered) return;
    const q = en.currentQ;
    const ok = !gaveUp && chosenVal === q.answer;
    recordVocabAnswer(q, ok, gaveUp);
    room.answered = true;
    room.lastCorrect = ok;
    room.gaveUp = !!gaveUp;
    room.selected = gaveUp ? '__DONT_KNOW__' : chosenVal;

    en.total++;
    state.questions = (state.questions || 0) + 1;
    state.vocabEndlessStats = state.vocabEndlessStats || {};
    const wKey = q.item.id;
    const rec = state.vocabEndlessStats[wKey] || { ok: 0, fail: 0 };

    if (ok) {
      try { bumpQuest('vocab', 1); } catch (_) {}
      sfxGood(en.combo);
      en.right++;
      en.combo++;
      if (en.combo > en.maxCombo) en.maxCombo = en.combo;
      if (en.combo > (state.vocabBestCombo || 0)) state.vocabBestCombo = en.combo;
      rec.ok = (rec.ok || 0) + 1;
      if (en.sessionWeak[wKey] > 0) en.sessionWeak[wKey] = Math.max(0, en.sessionWeak[wKey] - 0.5);
    } else {
      en.combo = 0;
      try { sfxBad(); } catch (_) {}
      rec.fail = (rec.fail || 0) + 1;
      en.sessionWeak[wKey] = (en.sessionWeak[wKey] || 0) + 1;
    }
    state.vocabEndlessStats[wKey] = rec;
    touchStudyDay(0);
    save();
    renderRoom();

    speakJapanese(q.item.kana);
    if (ok && state.endlessVocabCfg?.autoNext) {
      en.autoTimer = setTimeout(() => {
        if (room.open && room.kind === 'endless_vocab' && room.answered && room.lastCorrect) {
          nextEndlessVocabQuestion();
        }
      }, 1100);
    }
  }

  function renderEndlessVocabPanel() {
    const en = room.endless;
    if (!en?.currentQ) return renderSlainRoomEmpty();
    const q = en.currentQ;
    const item = q.item;
    const acc = en.total ? Math.round((en.right / en.total) * 100) : 100;
    const autoOn = !!state.endlessVocabCfg?.autoNext;
    const modeNow = state.endlessVocabCfg?.mode || 'mix';
    const sessionWeakItems = Object.entries(en.sessionWeak)
      .filter(([id, v]) => v > 0 && !hasOwn(state.slainWords, id))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id]) => WORD_BY_ID.get(id))
      .filter(Boolean);

    return `
      <div class="endless-stage">
        <div class="endless-hud">
          <div class="combo-pill ${en.combo >= 5 ? 'hot' : ''}">
            <span>连击</span>
            <strong>${en.combo}</strong>
            <small>最高 ${Math.max(en.maxCombo, state.vocabBestCombo || 0)}</small>
          </div>
          <div class="hud-stat"><span>已刷</span><strong>${en.total}</strong></div>
          <div class="hud-stat"><span>正确率</span><strong>${acc}%</strong></div>
          <div class="hud-controls">
            <div class="segmented hud-mode-switch vocab-mode-switch">
              ${[['mix', '全能'], ['listen_mean', '听音义'], ['listen_kana', '听音假名'], ['kana_mean', '假名义'], ['kanji_kana', '看字音'], ['mean_kana', '看中假名']].map(([m, l]) =>
                `<button class="${modeNow === m ? 'active' : ''}" data-ev-live-mode="${m}">${l}</button>`
              ).join('')}
            </div>
            <label class="switch-line auto-toggle compact">
              <span>自动切题</span>
              <input id="evAutoLive" type="checkbox" ${autoOn ? 'checked' : ''}>
              <i></i>
            </label>
            ${autoPlaySwitch()}
          </div>
        </div>

        <article class="card endless-card">
          <div class="endless-badges">
            <span class="script-badge ${esc(q.badgeCls)}">${esc(q.badge)}</span>
            <span class="target-tag">${esc(q.targetTag)}</span>
            <span class="row-tag">${esc(item.level || 'N5')} · ${esc(item.pos || '词')}</span>
          </div>
          <h2 class="endless-prompt">${esc(q.prompt)}</h2>

          ${q.isAudio ? `
            <div class="endless-audio-stage">
              <button class="listen-button" data-speak="${esc(q.audio)}">◉</button>
              <div class="quiz-audio-actions" style="justify-content:center">
                <button class="button" data-speak="${esc(q.audio)}">🔊 再听一遍 (R)</button>
                <button class="button" data-speak="${esc(q.audio)}" data-slow>🐢 慢速朗读</button>
              </div>
            </div>
          ` : `
            <div class="endless-vocab-glyph">
              <span>${esc(q.display)}</span>
              ${q.qType === 'kana_mean' ? `<button class="word-speak-button word-speak-button-large" data-speak="${esc(item.kana)}" title="听读音">🔊</button>` : ''}
            </div>
          `}

          <div class="endless-choices">
            ${(q.choices || []).map((c, i) => {
              const cls = room.answered
                ? (c === q.answer ? 'correct' : (room.selected === c ? 'wrong' : ''))
                : '';
              return `<button class="choice-button endless-choice ${cls}" data-ev-choice="${esc(c)}" ${room.answered ? 'disabled' : ''}>
                <span class="choice-key">${i + 1}</span>
                <span class="endless-choice-text">${esc(c)}</span>
              </button>`;
            }).join('')}
          </div>

          <div class="card-actions slay-actions endless-aux-actions">
            ${!room.answered ? '<button type="button" class="button endless-dont-know" data-ev-skip aria-keyshortcuts="0">我不知道 · 直接看答案 <kbd>0</kbd></button>' : ''}
            ${slayWordButton(item)}
          </div>
          ${room.answered ? `
            <div class="endless-feedback ${room.lastCorrect ? 'good' : 'retry'}">
              <div class="endless-fb-main">
                <strong>${room.lastCorrect ? '正解！' : room.gaveUp ? '已记入易错词，直接看答案：' : '记牢读音与词义：'}${esc(item.kanji)}【${esc(item.kana)}】= ${esc(q.revealMeaning || item.meaning)}</strong>
                <p>
                  ${formatBridgeText(item, false) ? esc(formatBridgeText(item, false)) : ''}
                  ${item.example?.jp ? ` · 例：${esc(item.example.jp)}${exampleTranslationText(item.example) ? `（${esc(exampleTranslationText(item.example))}）` : ''}` : ''}
                </p>
                ${wordShadowToolbar(item)}
              </div>
              <div class="endless-fb-actions">
                <button class="button" data-speak="${esc(item.kana)}">🔊 读单词</button>
                ${item.example?.jp ? `<button class="button" data-speak="${esc(item.example.jp)}">🔊 读例句</button>` : ''}
                <button class="button primary" data-ev-next>下一题 →</button>
              </div>
            </div>
          ` : ''}
        </article>

        ${sessionWeakItems.length && !hidesWordAudio(q) ? `
          <div class="endless-weak-bar in-room">
            <span class="config-label">本轮易错词（已提高出现频率 · 点词听发音）</span>
            ${sessionWeakItems.map((it) =>
              `<button class="weak-chip" data-speak="${esc(it.kana)}">${esc(it.kana)} <small>${esc(it.kanji)} · ${esc(it.meaning)}</small></button>`
            ).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function startEndlessKana() {
    const cfg = state.endlessCfg || DEFAULTS.endlessCfg;
    const pool = getEndlessPool(cfg);
    if (pool.length < 2) { toast('这个范围暂时没有足够的假名。'); return; }
    const firstQ = generateEndlessQuestion(pool, '', {}, cfg);
    const scopeNames = {
      firstN: `前 ${Math.max(4, Math.min(46, Number(cfg.firstN) || 10))} 个清音`,
      range: (() => { const rg = normalizeKanaRange(cfg); return `第 ${rg.start}–${rg.end} 个清音`; })(),
      seion: '全清音', learned: '已学行', dakuonOnly: '纯浊音 25 音', dakuon: '清音+浊音', all: '全假名', weak: '专攻易错', custom: `自选 ${pool.length} 音`
    };
    const modeNames = { mix: '全能交替', pair: '平↔片互选', read: '看形选音', listen: '听音辨形' };

    room = {
      open: true,
      kind: 'endless_kana',
      data: { title: `五十音无限刷 · ${scopeNames[cfg.scope] || '全清音'}（${modeNames[cfg.mode] || '全能交替'}）` },
      step: 1,
      studyIndex: 0,
      qIndex: 0,
      queue: [],
      originalCount: 0,
      firstCorrect: 0,
      answered: false,
      lastCorrect: false,
      selected: '',
      star: [],
      dissect: false,
      finished: false,
      startedAt: Date.now(),
      endless: {
        pool,
        currentQ: firstQ,
        lastHira: firstQ.item.hira,
        combo: 0,
        maxCombo: 0,
        total: 0,
        right: 0,
        sessionWeak: {},
        autoTimer: null
      }
    };

    const screen = $('#lessonScreen');
    screen.classList.add('open');
    screen.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lesson-open');
    document.body.classList.add('lesson-open');
    $('#lessonUnit').textContent = `ENDLESS KANA · ${pool.length} 音循环`;
    $('#lessonTitle').textContent = room.data.title;
    renderRoom();
  }

  function nextEndlessQuestion() {
    const en = room.endless;
    if (!en) return;
    if (en.autoTimer) { clearTimeout(en.autoTimer); en.autoTimer = null; }
    const cfg = state.endlessCfg || DEFAULTS.endlessCfg;
    const nextQ = generateEndlessQuestion(en.pool, en.lastHira, en.sessionWeak, cfg);
    en.currentQ = nextQ;
    en.lastHira = nextQ.item.hira;
    room.answered = false;
    room.lastCorrect = false;
    room.gaveUp = false;
    room.selected = '';
    renderRoom();
  }

  function submitEndlessAnswer(chosenVal, gaveUp = false) {
    const en = room.endless;
    if (!en || room.answered) return;
    const q = en.currentQ;
    const ok = !gaveUp && chosenVal === q.answer;
    room.answered = true;
    room.lastCorrect = ok;
    room.gaveUp = !!gaveUp;
    room.selected = gaveUp ? '__DONT_KNOW__' : chosenVal;

    en.total++;
    state.questions = (state.questions || 0) + 1;

    const hKey = q.item.hira;
    const rec = state.kanaStats[hKey] || { ok: 0, fail: 0 };
    if (ok) {
      try { bumpQuest('kana', 1); } catch (_) {}
      sfxGood(en.combo);
      en.right++;
      en.combo++;
      if (en.combo > en.maxCombo) en.maxCombo = en.combo;
      if (en.combo > (state.bestCombo || 0)) state.bestCombo = en.combo;
      rec.ok = (rec.ok || 0) + 1;
      if (en.sessionWeak[hKey] > 0) en.sessionWeak[hKey] = Math.max(0, en.sessionWeak[hKey] - 0.5);
    } else {
      en.combo = 0;
      try { sfxBad(); } catch (_) {}
      rec.fail = (rec.fail || 0) + 1;
      en.sessionWeak[hKey] = (en.sessionWeak[hKey] || 0) + 1;
    }
    state.kanaStats[hKey] = rec;
    touchStudyDay(0);
    save();
    renderRoom();

    if (ok) {
      speakJapanese(q.item.hira);
      if (state.endlessCfg?.autoNext) {
        en.autoTimer = setTimeout(() => {
          if (room.open && room.kind === 'endless_kana' && room.answered && room.lastCorrect) {
            nextEndlessQuestion();
          }
        }, 480);
      }
    } else if (gaveUp) {
      speakJapanese(q.item.hira);
    }
  }

  function renderEndlessPanel() {
    const en = room.endless;
    if (!en || !en.currentQ) return '';
    const q = en.currentQ;
    const acc = en.total ? Math.round((en.right / en.total) * 100) : 100;
    const autoOn = !!state.endlessCfg?.autoNext;
    const modeNow = state.endlessCfg?.mode || 'mix';
    const sessionWeakKeys = Object.entries(en.sessionWeak)
      .filter(([, v]) => v > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([h]) => ALL_KANA_ENTRIES.find((x) => x.hira === h))
      .filter(Boolean);

    return `
      <div class="endless-stage">
        <div class="endless-hud">
          <div class="combo-pill ${en.combo >= 5 ? 'hot' : ''}">
            <span>连击</span>
            <strong>${en.combo}</strong>
            <small>最高 ${Math.max(en.maxCombo, state.bestCombo || 0)}</small>
          </div>
          <div class="hud-stat"><span>已刷</span><strong>${en.total}</strong></div>
          <div class="hud-stat"><span>正确率</span><strong>${acc}%</strong></div>
          <div class="hud-controls">
            ${state.endlessCfg?.scope === 'firstN' && (Number(state.endlessCfg?.firstN) || 10) < 46 ? `
              <button class="hud-expand-btn" data-endless-expand="5" title="熟了就无缝加 5 个新假名进来继续连刷">前 ${Number(state.endlessCfg.firstN)} → +5</button>
            ` : ''}
            <div class="segmented hud-mode-switch kana-mode-switch">
              ${[['mix', '全能'], ['pair', '平↔片'], ['read', '读音'], ['listen', '听音']].map(([m, l]) =>
                `<button class="${modeNow === m ? 'active' : ''}" data-endless-live-mode="${m}">${l}</button>`
              ).join('')}
            </div>
            <label class="switch-line auto-toggle compact">
              <span>自动切题</span>
              <input id="endlessAutoLive" type="checkbox" ${autoOn ? 'checked' : ''}>
              <i></i>
            </label>
            ${autoPlaySwitch()}
          </div>
        </div>

        <article class="card endless-card">
          <div class="endless-badges">
            <span class="script-badge ${esc(q.badgeCls)}">${esc(q.badge)}</span>
            <span class="target-tag">${esc(q.targetTag)}</span>
            <span class="row-tag">${esc(q.item.row)}</span>
          </div>
          <h2 class="endless-prompt">${esc(q.prompt)}</h2>

          ${q.isAudio ? `
            <div class="endless-audio-stage">
              <button class="listen-button" data-speak="${esc(q.audio)}">◉</button>
              <div class="quiz-audio-actions" style="justify-content:center">
                <button class="button" data-speak="${esc(q.audio)}">🔊 再听一遍 (R)</button>
                <button class="button" data-speak="${esc(q.audio)}" data-slow>慢速朗读</button>
              </div>
            </div>
          ` : `
            <div class="endless-glyph ${esc(q.badgeCls)}${q.badgeCls !== 'romaji' && Array.from(String(q.display || '')).length > 1 ? ' multi-kana' : ''}">${esc(q.display)}</div>
          `}

          <div class="endless-choices">
            ${(q.choices || []).map((c, i) => {
              const cls = room.answered
                ? (c === q.answer ? 'correct' : (room.selected === c ? 'wrong' : ''))
                : '';
              return `<button class="choice-button endless-choice ${cls}" data-endless-choice="${esc(c)}" ${room.answered ? 'disabled' : ''}>
                <span class="choice-key">${i + 1}</span>
                <span class="endless-choice-text">${esc(c)}</span>
              </button>`;
            }).join('')}
          </div>

          ${!room.answered ? `
            <div class="card-actions endless-aux-actions">
              <button type="button" class="button endless-dont-know" data-endless-skip aria-keyshortcuts="0">我不知道 · 直接看答案 <kbd>0</kbd></button>
            </div>
          ` : ''}

          ${room.answered ? `
            <div class="endless-feedback ${room.lastCorrect ? 'good' : 'retry'}">
              <div class="endless-fb-main">
                <strong>${room.lastCorrect ? `正解！${esc(q.item.hira)} / ${esc(q.item.kata)}（${esc(q.item.romaji)}）` : `${room.gaveUp ? '已记入易错 · ' : '记牢它：'}平「${esc(q.item.hira)}」 ↔ 片「${esc(q.item.kata)}」 = ${esc(q.item.romaji)}`}</strong>
                ${!room.lastCorrect ? `
                  <p>
                    ${q.item.hiraOrigin ? `母字：平「${esc(q.item.hiraOrigin)}」${q.item.kataOrigin ? ` / 片「${esc(q.item.kataOrigin)}」` : ''} · ` : ''}
                    ${esc(q.item.mnemonic || '')}
                    ${q.item.sampleWord ? ` · 例：${esc(q.item.sampleWord)}` : ''}
                  </p>
                ` : `<p>${autoOn ? '0.5 秒后自动下一题…（也可直接按 Enter）' : '按 Enter 或点击下一题继续连刷'}</p>`}
              </div>
              <div class="endless-fb-actions">
                <button class="button" data-speak="${esc(q.item.hira)}">🔊 发音</button>
                <button class="button primary" data-endless-next>下一题 →</button>
              </div>
            </div>
          ` : ''}
        </article>

        ${sessionWeakKeys.length ? `
          <div class="endless-weak-bar in-room">
            <span class="config-label">本轮易错（已提高出现频率）</span>
            ${sessionWeakKeys.map((it) =>
              `<button class="weak-chip" data-speak="${esc(it.hira)}">${esc(it.hira)}/${esc(it.kata)} <small>${esc(it.romaji)}</small></button>`
            ).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  // 刷词测验的干扰项词池：本级优先，且只接受中文释义词条，绝不跨级抽英文 meaning
  function vocabQuizLevelTag(bookId) {
    const hit = String(bookId || '').toLowerCase().match(/n[1-5]/);
    return hit ? hit[0] : '';
  }

  function vocabQuizPool(bookId) {
    const own = chineseGlossWords(bookWords(bookId)).filter(isAvailableWord);
    if (own.length >= 6) return own;
    const level = vocabQuizLevelTag(bookId);
    const sameLevel = level
      ? chineseGlossWords((OPEN_BLOCKS[level] || []).concat(bookWords(level))).filter(isAvailableWord)
      : [];
    if (sameLevel.length >= 6) return sameLevel;
    const curated = ZH_WORDS.filter(isAvailableWord);
    if (curated.length >= 6) return curated;
    return ZH_ALL_WORDS.filter(isAvailableWord);
  }

  function buildVocabQuestions(batchWords, bookId) {
    const pool = vocabQuizPool(bookId);
    const round1 = batchWords.map((w, idx) => {
      const distractors = shuffle(pool.filter((x) => x.id !== w.id && x.meaning !== w.meaning)).slice(0, 3).map((x) => x.meaning);
      const isListen = idx % 2 === 1;
      return {
        type: isListen ? 'listen' : 'choice',
        studyMode: isListen ? 'audio_meaning' : HAS_KANJI.test(w.kanji) ? 'kanji_meaning' : 'kana_meaning',
        meta: isListen ? '听音选中文义' : '看日语选中文义',
        prompt: isListen ? '点击上方播放键听发音，选出对应中文释义' : `「${w.kanji}（${w.kana}）」是什么意思？`,
        displayJp: isListen ? '' : w.kanji,
        displayRuby: isListen ? '' : wordHeadHtml(w),
        revealRuby: wordHeadHtml(w),
        audio: w.kana,
        choices: shuffle([w.meaning, ...distractors]),
        answer: w.meaning,
        note: `${w.kanji}（${w.kana}）= ${w.meaning}。${formatBridgeText(w, false)}`,
        word: w
      };
    });

    const round2 = batchWords.map((w) => {
      const distractors = shuffle(pool.filter((x) => x.id !== w.id && x.kanji !== w.kanji)).slice(0, 3).map((x) => `${x.kanji}（${x.kana}）`);
      const ans = `${w.kanji}（${w.kana}）`;
      return {
        type: 'choice',
        studyMode: 'mean_word',
        meta: '看中文选日语词',
        prompt: `选出“${w.meaning}”对应的日语词`,
        displayJp: '',
        displayRuby: '',
        audio: w.kana,
        choices: shuffle([ans, ...distractors]),
        answer: ans,
        note: `${w.meaning} → ${w.kanji}（${w.kana}）。例：${w.example?.jp || ''}`,
        word: w
      };
    });

    return [...round1, ...round2];
  }

  function startVocabSession() {
    const activeBook = BOOKS.find((x) => x.id === state.book) || BOOKS[0];
    if (!activeBook) return;
    const size = Number(state.batchSize) || 8;
    const batch = getNextBatch(activeBook.id, size);
    if (!batch.words.length) { openSlainLibrary(); return; }
    const qs = buildVocabQuestions(batch.words, activeBook.id);
    openRoom('vocab', {
      id: activeBook.id,
      level: activeBook.level,
      title: batch.isReviewBatch ? `温习 · ${activeBook.title}` : activeBook.title,
      isReviewBatch: batch.isReviewBatch,
      words: batch.words
    }, qs);
  }

  function startOpenJlptSession(level) {
    const isSprint = level === 'n2' || level === 'n1';
    const rawPool = isSprint ? openCumulativeWords(level) : (OPEN_BLOCKS[level] || []);
    const available = rawPool.filter(isAvailableWord);
    if (!available.length) { openSlainLibrary(); return; }
    const LV = level.toUpperCase();
    openVocabBlockSetup({
      id: `level-${level}`,
      openJlptLevel: level,
      level: LV,
      label: isSprint ? `OpenJLPT ${LV} 累计词库` : `OpenJLPT ${LV} 核心词库`,
      words: rawPool
    }, true);
  }

  function vocabBlockCount(choice, cap, defaultSize = 20) {
    if (choice === 'all') return cap;
    const n = Number.isFinite(choice) ? Math.trunc(choice) : defaultSize;
    return Math.max(1, Math.min(cap, n));
  }

  function pickVocabBlockWords(words, count) {
    const learned = new Set(state.vocabDone);
    const fresh = words.filter((word) => !learned.has(word.id));
    if (fresh.length) {
      return { words: fresh.slice(0, count), isReviewBatch: false };
    }
    const now = Date.now();
    const review = [];
    const mastered = [];
    for (const word of words) {
      const srs = state.srs[word.id];
      if (srs && (srs.reps === 0 || (srs.dueAt || 0) <= now)) review.push(word);
      else mastered.push(word);
    }
    return { words: [...shuffle(review), ...shuffle(mastered)].slice(0, count), isReviewBatch: true };
  }

  function openVocabBlockSetup(block, fromLevel = false) {
    if (!block) return;
    const available = (block.words || []).filter(isAvailableWord);
    const total = available.length;
    if (!total) { openSlainLibrary(); return; }
    const dialog = $('#vocabBlockSetup');
    if (dialog.open) return;

    const learned = new Set(state.vocabDone || []);
    const freshCount = available.filter((w) => !learned.has(w.id)).length;
    const doneCount = total - freshCount;
    const isReviewMode = freshCount === 0;
    const poolCount = isReviewMode ? total : freshCount;
    const maxBatch = Math.min(poolCount, 100);
    const title = block.label || block.id;
    const saved = state.vocabBlockSize;
    const fallbackDefault = Math.min(20, maxBatch);
    let choice = (saved === 'all' && maxBatch <= 50 && !fromLevel)
      ? 'all'
      : (Number.isFinite(saved) ? Math.min(Math.max(1, Math.trunc(saved)), maxBatch) : fallbackDefault);
    let count = vocabBlockCount(choice, maxBatch, fallbackDefault);
    let edited = false;

    const presetVals = maxBatch <= 50 ? [10, 20, 30, 40, 50, 'all'] : [10, 20, 30, 50, 100];
    const subtitleText = isReviewMode
      ? `已背 ${doneCount} / ${total}（新词已全部背完 ✓ · 本轮为随机温习，不增加已背数）`
      : `剩余未背新词 ${freshCount} 词（已背 ${doneCount} / ${total} · 只出未背新词，不重复）`;

    dialog.innerHTML = `
      <form novalidate>
        <header>
          <p>${esc(title)}</p>
          <h2 id="vocabBlockSetupTitle" tabindex="-1" autofocus>${isReviewMode ? '随机温习数量' : '本次背诵新词数量'}</h2>
          <p class="section-sub" style="margin-top:4px">${esc(subtitleText)}</p>
        </header>
        <div class="vocab-block-presets" role="group" aria-label="快捷词数">
          ${presetVals.map((size) => `
            <button type="button" class="button" data-block-count="${size}" aria-pressed="false" ${size !== 'all' && size > maxBatch ? 'disabled' : ''}>
              ${size === 'all' ? `${isReviewMode ? '全部温习' : '全部新词'}（${maxBatch}）` : size}
            </button>`).join('')}
        </div>
        <div class="vocab-block-custom">
          <label for="vocabBlockCount">自定义词数</label>
          <input type="number" id="vocabBlockCount" min="1" max="${maxBatch}" step="1" inputmode="numeric" aria-describedby="vocabBlockRange">
          <span id="vocabBlockRange">1–${maxBatch} 词</span>
        </div>
        <footer>
          <button type="button" class="button ghost" data-block-cancel>取消</button>
          <button type="submit" class="button primary" data-block-start></button>
        </footer>
      </form>`;

    const input = dialog.querySelector('#vocabBlockCount');
    const presets = dialog.querySelectorAll('[data-block-count]');
    const start = dialog.querySelector('[data-block-start]');
    const update = () => {
      input.value = count;
      presets.forEach((button) => button.setAttribute('aria-pressed', button.dataset.blockCount === String(choice)));
      start.textContent = isReviewMode ? `开始随机温习 · ${count} 词 →` : `开始背新词 · ${count} 词 →`;
    };
    const select = (value) => {
      count = vocabBlockCount(value, maxBatch, fallbackDefault);
      choice = value === 'all' ? value : count;
      edited = false;
      state.vocabBlockSize = choice;
      save();
      update();
    };
    const commitInput = () => {
      if (!edited) return;
      edited = false;
      if (Number.isFinite(input.valueAsNumber)) select(input.valueAsNumber);
      else update();
    };
    presets.forEach((button) => button.addEventListener('click', () => {
      const value = button.dataset.blockCount;
      select(value === 'all' ? value : Number(value));
    }));
    input.addEventListener('input', () => { edited = true; });
    input.addEventListener('blur', commitInput);
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      commitInput();
    });
    dialog.querySelector('[data-block-cancel]').addEventListener('click', () => closeDialogSafe(dialog));
    dialog.querySelector('form').addEventListener('submit', (event) => {
      event.preventDefault();
      commitInput();
      const picked = pickVocabBlockWords(available, count);
      const id = block.openJlptLevel ? `openjlpt-${block.openJlptLevel}` : `openjlpt-${block.id}`;
      closeDialogSafe(dialog);
      openRoom('vocab', {
        id,
        openJlptLevel: block.openJlptLevel || '',
        blockId: block.openJlptLevel ? '' : block.id,
        level: block.level,
        isReviewBatch: picked.isReviewBatch,
        title: picked.isReviewBatch ? `温习 · ${title}（${picked.words.length} 词）` : `${title} · 新词 ${picked.words.length} 词`,
        words: picked.words
      }, buildVocabQuestions(picked.words, id));
      $('#lessonScreen').scrollTop = 0;
      $('#lessonTitle').focus({ preventScroll: true });
    });
    update();
    openDialogSafe(dialog);
  }

  function startMiniQuiz(mode) {
    const learnedWords = chineseGlossWords(ALL_WORDS.filter((w) => state.vocabDone.includes(w.id)));
    const earlyWords = chineseGlossWords(ALL_WORDS.filter((w) => ['N5', 'N4', 'N3'].includes(w.level)));
    const vPool = learnedWords.length >= 4 ? learnedWords : (earlyWords.length >= 4 ? earlyWords : ZH_WORDS);
    const learnedLessons = LESSONS.filter((l) => state.grammarDone.includes(l.id));
    const gPool = learnedLessons.length >= 2 ? learnedLessons : LESSONS.slice(0, 8);

    const makeVocabQs = (count) => {
      const picks = shuffle(vPool).slice(0, count);
      return picks.map((w) => {
        const dist = shuffle(vPool.filter((x) => x.id !== w.id && x.meaning !== w.meaning)).slice(0, 3).map((x) => x.meaning);
        if (dist.length < 3) {
          for (const x of shuffle(ZH_WORDS)) {
            if (dist.length >= 3) break;
            if (x.id === w.id || x.meaning === w.meaning || dist.includes(x.meaning)) continue;
            dist.push(x.meaning);
          }
        }
        return {
          type: 'choice',
          meta: `词汇热身 · ${w.level}`,
          prompt: `「${w.kanji}」的意思是？`,
          displayJp: w.kanji,
          displayRuby: w.rubyHtml || esc(w.kanji),
          audio: w.kana,
          choices: shuffle([w.meaning, ...dist]),
          answer: w.meaning,
          note: `${w.kanji}（${w.kana}）= ${w.meaning}。${formatBridgeText(w, false)}`
        };
      });
    };

    const makeGrammarQs = (count) => {
      const allG = gPool.flatMap((l) => (l.questions || []).map((q) => ({ ...q, meta: `${l.level} · ${q.meta || '语法'}` })));
      return shuffle(allG).slice(0, count);
    };

    let qs = [];
    if (mode === 'vocab') qs = makeVocabQs(6);
    else if (mode === 'grammar') qs = makeGrammarQs(6);
    else qs = shuffle([...makeVocabQs(3), ...makeGrammarQs(3)]);

    openRoom('mini', { title: mode === 'vocab' ? '词汇随堂小测' : mode === 'grammar' ? '语法随堂小测' : '综合随堂小测' }, qs);
  }

  function renderStepper(labels) {
    return `<div class="stepper">${labels.map((label, idx) =>
      `<button class="step ${room.step === idx + 1 ? 'active' : ''}" data-step="${idx + 1}">${label}</button>`
    ).join('')}</div>`;
  }

  function renderKanaStep1(unit) {
    const items = unit.items || [];
    const x = items[room.studyIndex] || items[0];
    if (!x) return '';
    const isLast = room.studyIndex >= items.length - 1;
    return `
      <article class="card study-card">
        <span class="eyebrow">逐字精学 · ${room.studyIndex + 1} / ${items.length}</span>
        <div class="kana-big"><span>${esc(x.hira)}</span><span>${esc(x.kata)}</span></div>
        <h2>${esc(x.romaji)}</h2>
        <div class="origin-box">
          <b>母字</b>：平「${esc(x.hiraOrigin || '—')}」 · 片「${esc(x.kataOrigin || '—')}」<br>
          <b>口诀</b>：${esc(x.mnemonic || '')}<br>
          <b>笔顺</b>：${esc(x.strokeTip || '')}<br>
          <b>例词</b>：${esc(x.sampleWord || '')}
        </div>
        <div class="card-actions">
          <button class="button" data-speak="${esc(x.hira)}">🔊 发音</button>
          <button class="button" data-speak="${esc(x.hira)}" data-slow>慢速听音</button>
          <button class="button primary" data-knext>${isLast ? '都认得了，开始纯假名小测 →' : '下一个假名 →'}</button>
        </div>
      </article>
      <div class="mini-list">
        ${items.map((it, i) => `<button class="${i === room.studyIndex ? 'active' : ''}" data-study-index="${i}">${esc(it.hira)}</button>`).join('')}
      </div>
    `;
  }

  function renderVocabStep1(data) {
    const list = data.words || [];
    const w = list[room.studyIndex] || list[0];
    if (!w) return '';
    const isLast = room.studyIndex >= list.length - 1;
    return `
      <article class="card vocab-room">
        <div class="autoplay-heading"><span class="eyebrow">逐词精认 · 认词 ${room.studyIndex + 1} / ${list.length}</span> ${autoPlaySwitch()}</div>
        <div class="vocab-word-heading"><h2 class="vocab-word-title">${wordHeadHtml(w)}</h2><button class="word-speak-button word-speak-button-large" data-speak="${esc(w.kana)}" aria-label="播放${esc(w.kana)}的发音" title="播放单词发音">🔊</button></div>
        <div class="word-kana">${esc(w.kana)} · ${esc(w.romaji)} · ${esc(w.pos || '')}</div>
        ${renderWordPitch(w)}
        <p class="word-meaning">${esc(w.meaning)}</p>
        ${formatBridgeHtml(w, true)}
        ${w.example ? `
          <div class="example vocab-example">
            <div class="ex-jp">${w.example.rubyHtml || esc(w.example.jp)}</div>
            ${exampleTranslationText(w.example) ? `<small>${esc(exampleTranslationText(w.example))}</small>` : ''}
            <button class="button example-speak" data-speak="${esc(w.example.jp)}">🔊 读例句</button>
          </div>
        ` : ''}
        <div class="card-actions">
          <button class="button" data-speak="${esc(w.kana)}">🔊 标准朗读</button>
          <button class="button" data-speak="${esc(w.kana)}" data-slow data-split>分拍慢读</button>
          ${wordShadowToolbar(w)}
          ${room.finished ? '' : slayWordButton(w)}
          <button class="button primary" data-vnext>${isLast ? '全部认完，开始当场自测 →' : '认得了，下一个 →'}</button>
        </div>
      </article>
      <div class="mini-list">
        ${list.map((it, i) => `<button class="${i === room.studyIndex ? 'active' : ''}" data-study-index="${i}">${esc(it.kanji)}</button>`).join('')}
      </div>
    `;
  }

  function renderGrammarStep1(lesson) {
    return `
      <div class="study-grid">
        ${(lesson.preVocab || []).map((v) => `
          <article class="card pre-vocab">
            <h3>${v.rubyHtml || esc(v.kanji)}</h3>
            <p>${esc(v.kana)} · ${esc(v.meaning)}</p>
            ${renderWordPitch(v)}
            <p class="bridge-note">${esc(v.bridge || '')}</p>
            <button class="button" data-speak="${esc(v.kana)}">🔊 点读</button>
          </article>
        `).join('')}
      </div>
      <button class="button primary wide" data-step="2">生词认得了，看语法讲解 →</button>
    `;
  }

  function renderGrammarStep2(lesson) {
    const lec = lesson.lecture || {};
    return `
      <article class="card lecture">
        <div class="lecture-beta-note" role="note">
          <span class="grammar-beta-chip">BETA</span>
          <span>实验性速览笔记，可能省略部分变形特例，零基础建议对照《标日》等系统教材学习。</span>
        </div>
        <span class="eyebrow">语法白话精讲</span>
        <h2>${esc(lec.coreIdea || '')}</h2>
        <div class="analog-box"><b>英语 / 中文类比</b><p>${esc(lec.englishAnalog || '')}</p></div>
        <div class="formula-box">${esc(lec.formula || '')}</div>
        ${(lec.contrasts || []).length ? `
          <table class="contrast-table">
            <tbody>
              ${lec.contrasts.map((c) => `<tr><th>${esc(c.form)}</th><td>${esc(c.sense)}</td><td>${esc(c.sample)}</td></tr>`).join('')}
            </tbody>
          </table>
        ` : ''}
        <div class="example-list">
          ${(lec.examples || []).map((ex) => `
            <div class="example lecture-example">
              <div class="ex-body">
                <div class="ex-jp">${ex.rubyHtml || esc(ex.jp)}</div>
                <div class="ex-zh">${esc(ex.zh || '')}</div>
                ${ex.highlight ? `<span class="ex-highlight">重点：${esc(ex.highlight)}</span>` : ''}
              </div>
              <button class="button ex-speak" data-speak="${esc(ex.jp)}">🔊</button>
            </div>
          `).join('')}
        </div>
        ${lec.tip ? `<p class="tip-box">避坑：${esc(lec.tip)}</p>` : ''}
      </article>
      <button class="button primary wide" data-step="3">语法看懂了，开始 ${(lesson.questions || []).length} 题巩固 →</button>
    `;
  }

  function replayStamp(stage) {
    if (!stage) return;
    stage.classList.add('replaying');
    void stage.offsetWidth;
    stage.classList.remove('replaying');
    sfxSeal(350);
  }

  function finishHarvestHTML() {
    const chip = (c, i) => `
      <button type="button" class="harvest-chip" data-speak="${esc(c.speak)}" data-sfx="none" style="--i:${i}">
        <span class="jp" lang="ja">${esc(c.jp)}</span>${c.sub ? `<small>${esc(c.sub)}</small>` : ''}
      </button>`;

    if (room.kind === 'kana') {
      const chips = (room.data?.items || []).map((k) => ({
        jp: k.kata ? `${k.hira}/${k.kata}` : k.hira,
        sub: k.romaji ? `(${k.romaji})` : '',
        speak: k.hira || k.kata
      })).filter((x) => x.speak);
      if (!chips.length) return '';
      return `<section class="finish-harvest">
        <p class="harvest-title"><b>本关收获</b> · 点击可听真人发音</p>
        <div class="harvest-chips">${chips.map(chip).join('')}</div></section>`;
    }
    if (room.kind === 'vocab') {
      const words = room.data?.words || [];
      const chips = words.slice(0, 12).map((w) => ({
        jp: w.kana && w.kana !== w.kanji ? `${w.kanji}(${w.kana})` : (w.kanji || w.kana),
        sub: w.meaning ? `· ${w.meaning}` : '',
        speak: w.kana || w.kanji
      })).filter((x) => x.speak);
      if (!chips.length) return '';
      return `<section class="finish-harvest">
        <p class="harvest-title"><b>${words.length > chips.length ? `本组前 ${chips.length} 词` : `本组词汇 ${chips.length} 个`}</b> · 点击可听发音</p>
        <div class="harvest-chips">${chips.map(chip).join('')}</div></section>`;
    }
    if (room.kind === 'grammar') {
      const lec = room.data?.lecture || {};
      const formula = lec.formula || '';
      const ex = (lec.examples || [])[0];
      if (!formula && !ex?.jp) return '';
      return `<section class="finish-harvest">
        <p class="harvest-title"><b>核心公式回顾</b>${ex?.jp ? ' · 点击例句可听' : ''}</p>
        ${formula ? `<div class="harvest-formula">${esc(formula)}</div>` : ''}
        ${ex?.jp ? `<button type="button" class="harvest-example" data-speak="${esc(ex.jp)}" data-sfx="none">
          <span class="jp" lang="ja">${esc(ex.jp)}</span>${ex.zh ? `<small>${esc(ex.zh)}</small>` : ''}
        </button>` : ''}
      </section>`;
    }
    return '';
  }

  function finishNextTarget() {
    if (room.kind === 'kana') {
      const units = KANA.units || [];
      const idx = units.findIndex((u) => u.id === room.data?.id);
      const after = idx >= 0 ? units.slice(idx + 1) : [];
      const nextU = after.find((u) => !state.kanaDone.includes(u.id)) || after[0];
      return nextU ? { attr: `data-next-kana="${esc(nextU.id)}"`, label: `下一关：${nextU.title} →` } : null;
    }
    if (room.kind === 'grammar') {
      const idx = LESSONS.findIndex((l) => l.id === room.data?.id);
      const nextL = idx >= 0 ? LESSONS[idx + 1] : null;
      return nextL ? { attr: `data-next-grammar="${esc(nextL.id)}"`, label: `下一课：${nextL.title} →` } : null;
    }
    if (room.kind === 'vocab') {
      const learned = new Set(state.vocabDone || []);
      if (room.data.openJlptLevel) {
        const lv = room.data.openJlptLevel;
        const pool = ((lv === 'n2' || lv === 'n1') ? openCumulativeWords(lv) : (OPEN_BLOCKS[lv] || [])).filter(isAvailableWord);
        const rem = pool.filter((w) => !learned.has(w.id)).length;
        return rem > 0
          ? { attr: `data-openjlpt-study-level="${esc(lv)}" aria-haspopup="dialog"`, label: `继续背 ${lv.toUpperCase()} 新词（剩 ${rem} 词）→` }
          : null;
      }
      if (room.data.blockId) {
        const block = OPEN_STUDY_BLOCKS.find((b) => b.id === room.data.blockId);
        const rem = block ? block.words.filter((w) => isAvailableWord(w) && !learned.has(w.id)).length : 0;
        if (rem > 0) {
          return { attr: `data-openjlpt-study-block="${esc(block.id)}" aria-haspopup="dialog"`, label: `继续背这一块（剩 ${rem} 新词）→` };
        }
        const nextBlock = block && OPEN_STUDY_BLOCKS.find((b) => b.level === block.level && b.id !== block.id && b.words.some((w) => isAvailableWord(w) && !learned.has(w.id)));
        return nextBlock
          ? { attr: `data-openjlpt-study-block="${esc(nextBlock.id)}" aria-haspopup="dialog"`, label: `下一块：${nextBlock.label || nextBlock.id} →` }
          : null;
      }
      const activeBook = BOOKS.find((x) => x.id === state.book) || BOOKS[0];
      const bookRem = activeBook ? bookWords(activeBook.id).filter((w) => isAvailableWord(w) && !learned.has(w.id)).length : 0;
      return bookRem > 0
        ? { attr: 'data-next-vocab="1"', label: `再背下一组新词（剩 ${bookRem} 词）→` }
        : { attr: 'data-next-vocab="1"', label: '随机温习本词书 →' };
    }
    return null;
  }

  function renderFinishPanel() {
    const seal = room.kind === 'grammar' ? '修 了' : room.kind === 'vocab' ? '習 得' : room.kind === 'mini' ? '熱 身 完 了' : '通 関';
    const pct = room.originalCount ? Math.round((room.firstCorrect / room.originalCount) * 100) : 100;
    const mins = Math.max(1, Math.round((Date.now() - room.startedAt) / 60000));
    const xpMap = { kana: 25, vocab: 35, grammar: 45, mini: 15 };
    const xp = xpMap[room.kind] ?? 20;
    const next = finishNextTarget();
    const blockCount = room.data.blockId ? room.data.words.length : 0;

    const sub = room.kind === 'kana'
      ? (pct === 100 ? '纯假名小测全数通过，已为你解锁下一行。' : '本关纯假名小测已完成，可点击下方胶囊继续巩固。')
      : room.kind === 'vocab'
        ? (room.data.isReviewBatch
          ? `本轮随机温习完成（共 ${(room.data.words || []).length} 词）。温习用于巩固记忆，不重复增加已背新词数。`
          : `本轮完成 ${(room.data.words || []).length} 个新词，已标记掌握并入 SM-2 记忆曲线，按时提醒复习。`)
      : room.kind === 'grammar' ? '本节语法公式与例句已收入书房，可直通下一课。'
      : '随堂热身完成，手感已经拉满。';

    const actions = [];
    if (next) actions.push(`<button type="button" class="btn-primary" ${next.attr}>${esc(next.label)}</button>`);
    if (room.kind === 'vocab') actions.push('<button type="button" class="btn-ghost" data-close-to-review>去复习队列</button>');
    actions.push(`<button type="button" class="${next ? 'btn-ghost' : 'btn-primary'}" data-close-room>${blockCount ? '返回词块' : '返回路线图'}</button>`);

    requestAnimationFrame(() => {
      const box = document.querySelector('.finish');
      const stage = box?.querySelector('.stamp-stage');
      if (!box || box._stampBound) return;
      box._stampBound = true;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      sfxSeal(reduced ? 0 : 350);
      stage?.addEventListener('click', () => replayStamp(stage));
      stage?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); replayStamp(stage); }
      });
    });

    return `
      <div class="finish" role="status" aria-live="polite">
        <div class="stamp-stage" tabindex="0" role="button" aria-label="${esc(seal.replace(/\s/g, ''))} 朱印，轻触可重盖">
          <div class="stamp-target" aria-hidden="true"></div>
          <div class="stamp-ripple" aria-hidden="true"></div>
          <div class="finish-seal${seal.replace(/\s/g, '').length > 2 ? ' is-long' : ''}" lang="ja">${esc(seal)}</div>
          <div class="stamp-sparks" aria-hidden="true">${'<i class="stamp-spark"></i>'.repeat(6)}</div>
          <div class="stamp-body" aria-hidden="true"></div>
          <span class="stamp-hint">轻触朱印可重盖</span>
        </div>

        <h2 class="finish-title">${esc(room.data.title || '这一组')} · 完成了！</h2>
        <p class="finish-sub">${esc(sub)}</p>

        <div class="finish-metrics">
          <div class="metric"><b>${pct}%</b><span>首次正确率</span></div>
          <div class="metric"><b>${mins}′</b><span>本次用时</span></div>
          <div class="metric xp"><b>+${xp}</b><span>经验 XP</span></div>
        </div>

        ${finishHarvestHTML()}

        <div class="finish-actions">${actions.join('')}</div>
      </div>
    `;
  }

  function renderQuizPanel() {
    if (room.finished || room.qIndex >= room.queue.length) return renderFinishPanel();
    const q = room.queue[room.qIndex];
    const isAnswered = room.answered;
    const retryBadge = q._retry ? ' · 错题回炉' : '';
    let body = `<article class="card question-card">
      <div class="autoplay-heading">
        <span class="eyebrow">${esc(q.meta || q.type)}${retryBadge} · ${room.qIndex + 1} / ${room.queue.length}</span>
        ${room.kind === 'vocab' || room.kind === 'kana' ? autoPlaySwitch() : ''}
      </div>
      <h2>${esc(q.prompt || '请作答')}</h2>`;

    // Listen button (listen / kana_listen)
    if (q.type === 'listen' || q.type === 'kana_listen') {
      body += `
        <button class="listen-button" data-speak="${esc(q.audio)}">◉</button>
        <div class="quiz-audio-actions" style="justify-content:center">
          <button class="button" data-speak="${esc(q.audio)}">🔊 标准朗读</button>
          <button class="button" data-speak="${esc(q.audio)}" data-slow>慢速朗读</button>
        </div>
      `;
    } else if (q.type === 'cloze') {
      const clozeOk = room.selected === q.answer;
      body += `
        <div class="cloze-sentence">
          ${q.rubyBefore || esc(q.sentenceBefore || '')}
          <span class="blank ${isAnswered ? (clozeOk ? 'correct' : 'wrong') : ''}">${isAnswered ? esc(room.selected) : '＿＿'}</span>
          ${isAnswered && !clozeOk ? `<span class="cloze-correct">正确：${esc(q.answer)}</span>` : ''}
          ${q.rubyAfter || esc(q.sentenceAfter || '')}
        </div>
        ${q.translationHint ? `<p class="section-sub">${esc(q.translationHint)}</p>` : ''}
        ${isAnswered && q.audio ? `<div class="quiz-audio-actions"><button class="button" data-speak="${esc(q.audio)}">🔊 朗读完整例句</button></div>` : ''}
      `;
    } else if (q.type === 'star_order') {
      body += `
        ${q.prefix || q.rubyPrefix ? `<div class="star-prefix">${q.rubyPrefix || esc(q.prefix)}</div>` : ''}
        <div class="star-board">
          ${[0, 1, 2, 3].map((i) => {
            const val = room.star[i];
            const slotCls = isAnswered ? (val === q.answerOrder?.[i] ? 'correct' : 'wrong') : '';
            const isStar = i === q.starIndex;
            return `<button class="star-slot ${isStar ? 'starred' : ''} ${slotCls}" data-star-slot="${i}" ${isAnswered ? 'disabled' : ''}>
              ${isStar ? '<span class="star-marker">★</span>' : ''}
              ${val ? esc(val) : '点击词块'}
            </button>`;
          }).join('')}
        </div>
        ${q.suffix || q.rubySuffix ? `<div class="star-suffix">${q.rubySuffix || esc(q.suffix)}</div>` : ''}
        <div class="token-row">
          ${(q.tokens || []).map((tok) =>
            `<button class="token" data-token="${esc(tok)}" ${(isAnswered || room.star.includes(tok)) ? 'disabled' : ''}>${esc(tok)}</button>`
          ).join('')}
        </div>
        <div class="card-actions">
          <button class="button" data-clear-star ${isAnswered ? 'disabled' : ''}>清空重排</button>
          <button class="button primary" data-star-confirm ${(isAnswered || room.star.length < 4) ? 'disabled' : ''}>确认答案</button>
        </div>
      `;
    } else if (q.type === 'dissect') {
      body += `
        <div class="dissect-actions">
          <button class="button" data-toggle-dissect>${room.dissect ? '收起结构' : '解剖主干结构'}</button>
          ${q.audio ? `<button class="button" data-speak="${esc(q.audio)}">🔊 朗读长句</button>` : ''}
        </div>
        <div class="dissect-passage ${room.dissect ? 'analyzed' : ''}">
          ${(q.segments || []).map((s) =>
            `<span class="dissect-seg" data-role="${esc(s.role || 'plain')}">${room.dissect && s.tag ? `<span class="seg-tag">${esc(s.tag)}</span>` : ''}${room.dissect && s.ruby ? s.ruby : esc(s.text)}</span>`
          ).join('')}
        </div>
      `;
    } else {
      // choice / kana_read / kana_pair / kana_word
      const disp = q.displayRuby || (q.displayJp ? esc(q.displayJp) : q.display ? esc(q.display) : '');
      if (disp) body += `<div class="question-display">${disp}</div>`;
      // Don't spoil pronunciation before answering kana_read or Chinese->Japanese choice!
      const allowAudioNow = q.audio && q.type !== 'kana_read' && (q.display || q.displayJp || isAnswered);
      if (allowAudioNow) {
        const isShortKana = /^[\u3041-\u3096\u30A1-\u30FAー]{2,6}$/.test(String(q.audio).trim());
        body += `<div class="quiz-audio-actions">
          <button class="button" data-speak="${esc(q.audio)}">🔊 发音</button>
          ${isShortKana ? `<button class="button" data-speak="${esc(q.audio)}" data-slow data-split>分拍慢读</button>` : ''}
        </div>`;
      }
    }

    // Choices for all non-star_order questions
    if (q.type !== 'star_order') {
      body += `<div class="choices">
        ${(q.choices || []).map((c, i) => {
          const cls = isAnswered
            ? (c === q.answer ? 'correct' : (room.selected === c ? 'wrong' : ''))
            : '';
          return `<button class="choice-button ${cls}" data-choice="${esc(c)}" ${isAnswered ? 'disabled' : ''}>
            <span class="choice-key">${String.fromCharCode(65 + i)}</span>
            <span>${esc(c)}</span>
          </button>`;
        }).join('')}
      </div>`;
      if (isAnswered && (q.type === 'listen') && (q.revealRuby || q.revealJp)) {
        body += `<div class="answer-reveal">${q.revealRuby || esc(q.revealJp)}</div>`;
      }
    }

    // Feedback box
    if (isAnswered) {
      const isLastQ = room.qIndex >= room.queue.length - 1;
      const correctOrderLine = (!room.lastCorrect && q.type === 'star_order')
        ? `<p><b>正确语序</b>：${esc((q.prefix || '') + (q.answerOrder || []).join(' ') + (q.suffix || ''))}</p>`
        : '';
      body += `<div class="feedback show ${room.lastCorrect ? 'good' : 'retry'}" id="roomFeedback">
        <strong>${room.lastCorrect ? '正解 · 掌握得很稳' : '再确认 · 错题已放到本课末尾回炉'}</strong>
        <p>${esc(q.note || '把这条表达放回语境再看一遍就会记住。')}</p>
        ${correctOrderLine}
        <div class="card-actions" style="margin-top:10px">
          ${q.audio ? `<button class="button" data-speak="${esc(q.audio)}">🔊 听发音</button>` : ''}
          ${room.kind === 'vocab' && q.word ? wordShadowToolbar(q.word) : ''}
          <button class="button primary" data-nextq>${isLastQ ? '完成并盖朱印 →' : '下一题 →'}</button>
        </div>
      </div>`;
    } else {
      body += '<div class="feedback" id="roomFeedback"></div>';
    }

    if (room.kind === 'vocab' && q.word) body += `<div class="card-actions slay-actions">${slayWordButton(q.word)}</div>`;
    body += '</article>';
    return body;
  }

  // Track the actual card so answer reveals, filters and HUD redraws stay silent.
  function playRoomCard() {
    let card;
    let text;
    if (room.kind === 'exam') {
      if (!room.exam.submitted && !room.exam.reviewSection) {
        card = room.data.questions[room.qIndex];
        if (card.section === '聴解' || card.listeningScript) text = card.audio || card.listeningScript;
      }
    } else if (room.endless) {
      card = room.endless.currentQ;
      if (room.kind === 'endless_vocab' ? !hidesWordAudio(card) : card?.isAudio) text = card?.audio;
    } else if (room.kind === 'vocab' && room.step === 1) {
      card = room.data.words[room.studyIndex];
      text = card?.kana;
    } else if (!room.finished && !room.answered && room.step >= 2) {
      card = room.queue[room.qIndex];
      const listening = card?.type === 'listen' || card?.type === 'kana_listen';
      if ((listening || room.kind === 'vocab' || room.kind === 'kana') &&
          card?.type !== 'kana_read' && !hidesWordAudio(card)) text = card?.audio;
    }
    if (room.audioCard === card) return;
    room.audioCard = card;
    maybeAutoPlayAudio(text);
  }

  function renderRoom() {
    if (shadowCapture || shadowClips.size) leaveAudioPage();
    let html = '';
    let pct = 0;
    let question = null;

    if (room.kind === 'exam') {
      html = renderExamStage();
      pct = room.exam?.submitted ? 100 : Math.round(((room.qIndex + 1) / Math.max(1, (room.data?.questions || []).length)) * 100);
    } else if (room.kind === 'endless_kana') {
      html = renderEndlessPanel();
      pct = Math.min(100, ((room.endless?.total || 0) % 20) * 5);
    } else if (room.kind === 'endless_vocab') {
      html = renderEndlessVocabPanel();
      if (!room.answered) question = room.endless?.currentQ;
      pct = Math.min(100, ((room.endless?.total || 0) % 20) * 5);
    } else if (room.kind === 'kana') {
      html = renderStepper(['① 逐字精学', '② 纯假名小测']);
      html += room.step === 1 ? renderKanaStep1(room.data) : renderQuizPanel();
      pct = room.finished ? 100 : room.step === 1
        ? Math.round((room.studyIndex / Math.max(1, (room.data.items || []).length)) * 35)
        : 35 + Math.round((room.qIndex / Math.max(1, room.queue.length)) * 65);
    } else if (room.kind === 'vocab') {
      if (room.step === 2 && !room.answered && !room.finished && room.data.words.length) {
        question = room.queue[room.qIndex];
      }
      html = room.data.words.length
        ? renderStepper(['① 逐词精认', '② 当场巩固自测']) + (room.step === 1 ? renderVocabStep1(room.data) : renderQuizPanel())
        : renderSlainRoomEmpty();
      pct = room.finished ? 100 : room.step === 1
        ? Math.round((room.studyIndex / Math.max(1, (room.data.words || []).length)) * 35)
        : 35 + Math.round((room.qIndex / Math.max(1, room.queue.length)) * 65);
    } else if (room.kind === 'grammar') {
      html = renderStepper(['① 本课生词', '② 语法精讲', '③ 巩固练习']);
      html += room.step === 1 ? renderGrammarStep1(room.data)
        : room.step === 2 ? renderGrammarStep2(room.data)
        : renderQuizPanel();
      pct = room.finished ? 100 : room.step === 1 ? 15 : room.step === 2 ? 35
        : 35 + Math.round((room.qIndex / Math.max(1, room.queue.length)) * 65);
    } else {
      html = renderQuizPanel();
      pct = room.finished ? 100 : Math.round((room.qIndex / Math.max(1, room.queue.length)) * 100);
    }

    if (hidesWordAudio(question)) stopAudio();
    $('#lessonContent').innerHTML = html;
    playRoomCard();
    // 题面挂载后才开始计时。同题重绘沿用起点，切题、返回自测与错题回炉重新计时。
    if (room.visibleQuestion !== question) {
      room.visibleQuestion = question;
      if (question) room.questionShownAt = performance.now();
    }
    $('#lessonProgress').style.width = `${Math.min(100, pct)}%`;
  }

  function submitAnswer(chosenVal) {
    if (room.answered || room.finished) return;
    const q = room.queue[room.qIndex];
    if (!q) return;

    let ok = false;
    if (q.type === 'star_order') {
      if (room.star.length < 4) return;
      ok = room.star.join('|') === (q.answerOrder || []).join('|');
      room.selected = room.star.join('');
    } else {
      room.selected = chosenVal;
      ok = chosenVal === q.answer;
    }

    if (room.kind === 'vocab' && q.word) recordVocabAnswer(q, ok);
    room.answered = true;
    room.lastCorrect = ok;
    state.questions = (state.questions || 0) + 1;
    try { if (ok) sfxGood(room.firstCorrect); else sfxBad(); } catch (_) {}

    if (room.kind === 'vocab' && ok && q.word?.id) {
      const wid = q.word.id;
      room.wordHits = room.wordHits || {};
      room.wordHits[wid] = (room.wordHits[wid] || 0) + 1;
      const need = (room.wordNeed && room.wordNeed[wid]) || 2;
      if (room.wordHits[wid] >= need) {
        const isFresh = !state.vocabDone.includes(wid);
        if (isFresh) {
          state.vocabDone.push(wid);
          room.savedMidway = (room.savedMidway || 0) + 1;
        }
        addSrs(wid, true, isFresh);
      }
    }

    if (!q._retry && ok) {
      q.firstCorrect = true;
      room.firstCorrect++;
    }
    if (!ok) {
      room.queue.push(prepareQuestion(q, true));
    }
    save();
    renderRoom();
  }

  function finishRoom() {
    if (room.finished) return;
    room.finished = true;
    room.answered = false;

    const elapsedMins = Math.max(1, Math.round((Date.now() - room.startedAt) / 60000));
    touchStudyDay(elapsedMins);

    if (room.kind === 'kana' && room.data?.id && !state.kanaDone.includes(room.data.id)) {
      state.kanaDone.push(room.data.id);
    } else if (room.kind === 'grammar' && room.data?.id && !state.grammarDone.includes(room.data.id)) {
      state.grammarDone.push(room.data.id);
    } else if (room.kind === 'vocab') {
      (room.data?.words || []).forEach((w) => {
        const isFresh = !state.vocabDone.includes(w.id);
        if (isFresh) state.vocabDone.push(w.id);
        addSrs(w.id, true, isFresh); // Immediately available in due review / SM-2
      });
    }
    try { onRoomFinished(); } catch (_) {}
    save();
    renderRoom();
  }

  function advanceQuestion() {
    if (!room.answered) return;
    if (room.qIndex >= room.queue.length - 1) {
      finishRoom();
    } else {
      room.qIndex++;
      room.answered = false;
      room.lastCorrect = false;
      room.selected = '';
      room.star = [];
      room.dissect = false;
      renderRoom();
    }
  }

  function renderSlainRoomEmpty() {
    return `<article class="card review-card slain-room-empty">
      <h2 class="section-title">本轮已没有可练的词</h2>
      <p class="section-sub">你可以在已斩词库恢复词条，或返回词书选择其他范围。</p>
      <div class="card-actions">${slainLibraryButton}<button type="button" class="button ghost" data-close-room>结束本轮 →</button></div>
    </article>`;
  }

  function removeSlainWordFromRoom(word) {
    const list = room.data.words;
    const studyPos = list.findIndex((entry) => entry.id === word.id);
    if (studyPos < 0) return;
    list.splice(studyPos, 1);
    if (room.studyIndex > studyPos) room.studyIndex--;
    if (room.studyIndex >= list.length) {
      room.studyIndex = Math.max(0, list.length - 1);
      room.step = 2;
    }

    const currentQuestion = room.queue[room.qIndex];
    room.qIndex -= room.queue.slice(0, room.qIndex).filter((q) => q.word.id === word.id).length;
    room.queue = room.queue.filter((q) => {
      if (q.word.id !== word.id) return true;
      if (!q._retry) room.originalCount--;
      if (q.firstCorrect) room.firstCorrect--;
      return false;
    });
    if (currentQuestion?.word.id === word.id) {
      room.answered = false;
      room.lastCorrect = false;
      room.selected = '';
    }
    if (list.length && room.qIndex >= room.queue.length) {
      room.step = 2;
      finishRoom();
    } else {
      renderRoom();
    }
  }

  function slayCurrentWord(id) {
    const word = WORD_BY_ID.get(id);
    if (!word || !isAvailableWord(word)) return;
    state.slainWords = { ...state.slainWords, [id]: true };
    save();
    stopAudio();

    const extraPos = reviewState.extraPool.findIndex((entry) => entry.id === id);
    if (extraPos !== -1) {
      reviewState.extraPool.splice(extraPos, 1);
      if (reviewState.extraIndex > extraPos) reviewState.extraIndex--;
      reviewState.extraIndex %= Math.max(1, reviewState.extraPool.length);
    }
    reviewState.flipped = false;
    if (room.open && room.kind === 'endless_vocab') {
      delete room.endless.sessionWeak[id];
      nextEndlessVocabQuestion();
    } else if (room.open && room.kind === 'vocab') {
      removeSlainWordFromRoom(word);
    }
    renderVocab(true);
    renderToday();
    toast(`「${word.kanji || word.kana}」已斩，可在已斩词库恢复`);
    const container = room.open ? $('#lessonContent') : $('#vocabMount');
    (container.querySelector('[data-slay-word]') || container.querySelector('[data-open-slain]'))?.focus({ preventScroll: true });
  }

  // ===== SM-2 Card Rating =====
  function rateSrsCard(wordId, quality) {
    const rec = state.srs[wordId] || { interval: 0, ease: 2.5, reps: 0, dueAt: Date.now() };
    const DAY = 86400000;
    if (quality === 'again') {
      rec.interval = 0;
      rec.reps = 0;
      rec.ease = Math.max(1.3, (rec.ease || 2.5) - 0.2);
      rec.dueAt = Date.now() + 10 * 60 * 1000; // 10 min
    } else if (quality === 'hard') {
      rec.interval = Math.max(1, Math.round((rec.interval || 1) * 1.2));
      rec.reps = (rec.reps || 0) + 1;
      rec.ease = Math.max(1.3, (rec.ease || 2.5) - 0.05);
      rec.dueAt = Date.now() + rec.interval * DAY;
    } else if (quality === 'good') {
      rec.interval = rec.reps === 0 ? 4 : Math.max(4, Math.round((rec.interval || 2) * (rec.ease || 2.5)));
      rec.reps = (rec.reps || 0) + 1;
      rec.dueAt = Date.now() + rec.interval * DAY;
    } else {
      rec.interval = rec.reps === 0 ? 7 : Math.max(7, Math.round((rec.interval || 4) * ((rec.ease || 2.5) + 0.15)));
      rec.reps = (rec.reps || 0) + 1;
      rec.ease = (rec.ease || 2.5) + 0.15;
      rec.dueAt = Date.now() + rec.interval * DAY;
    }
    state.srs[wordId] = rec;
    state.questions = (state.questions || 0) + 1;
    touchStudyDay(0);
    save();

    reviewState.flipped = false;
    if (reviewState.extraPool.length) {
      reviewState.extraIndex++;
      if (reviewState.extraIndex >= reviewState.extraPool.length) {
        reviewState.extraPool = [];
        reviewState.extraIndex = 0;
        toast('5 张加练完成！');
      }
    }
    try { bumpQuest('vocab', 1); } catch (_) {}
    renderVocab(true);
    applyPrefs();
  }

  // ===== Global Event Delegation (strict hasAttribute checks for boolean data-*!) =====
  document.addEventListener('click', (e) => {
    const shadowButton = e.target.closest('[data-shadow]');
    if (shadowButton) { handleShadowButton(shadowButton); return; }
    const speakBtn = e.target.closest('[data-speak]');
    if (speakBtn && !speakBtn.disabled) {
      e.stopPropagation();
      speakBtn.classList.add('is-speaking');
      clearTimeout(speakBtn._speakUiTimer);
      speakBtn._speakUiTimer = setTimeout(() => speakBtn.classList.remove('is-speaking'), 900);
      speakJapanese(speakBtn.dataset.speak, {
        rate: speakBtn.hasAttribute('data-slow') ? 0.7 : state.speechRate,
        moraSplit: speakBtn.hasAttribute('data-split')
      });
      if (!shadowCapture && speakBtn.matches('.reading-jp, .reading-slow')) bumpQuest('reading', 1);
      return;
    }

    const t = e.target.closest('button, label');
    if (!t) return;

    if (t.dataset.view) { setView(t.dataset.view); return; }

    if (t.hasAttribute('data-theme') || t.id === 'themeToggle' || t.id === 'themeToggleMobile') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      save();
      // 跟读时保留当前卡片节点和临时录音。
      if (shadowCapture || shadowClips.size) { applyPrefs(); renderProfile(); }
      else renderAll();
      return;
    }

    // Kana view
    if (t.dataset.kana) {
      const idx = KANA.units.findIndex((u) => u.id === t.dataset.kana);
      if (idx < 0) return;
      if (!isKanaUnlocked(idx)) { toast('请先完成上一关，或在左下角打开“自由跳级”。'); return; }
      openRoom('kana', KANA.units[idx], KANA.units[idx].questions);
      return;
    }
    if (t.hasAttribute('data-master-kana')) {
      state.kanaDone = KANA.units.map((u) => u.id);
      save(); renderAll();
      toast('五十音 12 关已全部点亮，可以去背单词或学语法了！');
      return;
    }
    if (t.hasAttribute('data-toggle-kana-cfg')) { kanaDrawerOpen = !kanaDrawerOpen; renderKana(); return; }
    if (t.dataset.chart) { chartMode = t.dataset.chart; kanaChartOpen = true; renderKana(); return; }
    if (t.dataset.chartItem) {
      kanaChartOpen = true;
      selectedChartKana = findChartKana(t.dataset.chartItem);
      if (selectedChartKana) speakJapanese(selectedChartKana.hira || selectedChartKana.kata);
      renderKana();
      return;
    }

    // Endless Kana config & room controls
    if (t.dataset.endlessScope) {
      state.endlessCfg.scope = t.dataset.endlessScope;
      save(); renderKana(); return;
    }
    if (t.dataset.endlessMode) {
      state.endlessCfg.mode = t.dataset.endlessMode;
      save(); renderKana(); return;
    }
    if (t.dataset.firstN) {
      state.endlessCfg.scope = 'firstN';
      state.endlessCfg.firstN = Math.max(4, Math.min(46, Number(t.dataset.firstN) || 10));
      save(); renderKana(); return;
    }
    if (t.dataset.firstNDelta) {
      state.endlessCfg.scope = 'firstN';
      state.endlessCfg.firstN = Math.max(4, Math.min(46, (Number(state.endlessCfg.firstN) || 10) + Number(t.dataset.firstNDelta)));
      save(); renderKana(); return;
    }
    if (t.dataset.rangePreset) {
      const [ps, pe] = String(t.dataset.rangePreset).split('-').map(Number);
      const r = sanitizeRangePair(ps, pe, SEION_COUNT);
      state.endlessCfg.scope = 'range';
      state.endlessCfg.rangeStart = r.start;
      state.endlessCfg.rangeEnd = r.end;
      save(); renderKana(); return;
    }
    if (t.dataset.rangeStep) {
      const cur = normalizeKanaRange(state.endlessCfg);
      const delta = Number(t.dataset.rangeDelta) || 0;
      const r = sanitizeRangePair(
        t.dataset.rangeStep === 'start' ? cur.start + delta : cur.start,
        t.dataset.rangeStep === 'end' ? cur.end + delta : cur.end,
        SEION_COUNT
      );
      state.endlessCfg.scope = 'range';
      state.endlessCfg.rangeStart = r.start;
      state.endlessCfg.rangeEnd = r.end;
      save(); renderKana(); return;
    }
    if (t.dataset.customPreset) {
      const seionHiras = ALL_KANA_ENTRIES.filter((x) => x.group === 'seion').map((x) => x.hira);
      if (t.dataset.customPreset === 'top10') state.endlessCfg.customKana = seionHiras.slice(0, 10);
      else if (t.dataset.customPreset === 'seion') state.endlessCfg.customKana = seionHiras;
      else if (t.dataset.customPreset === 'dakuonOnly') state.endlessCfg.customKana = ALL_KANA_ENTRIES.filter((x) => x.group === 'dakuon').map((x) => x.hira);
      else state.endlessCfg.customKana = seionHiras.slice(0, 5);
      save(); renderKana(); return;
    }
    if (t.dataset.customRow) {
      const r = t.dataset.customRow;
      const rowHiras = ALL_KANA_ENTRIES
        .filter((x) => x.row === r || (r === '浊音' && x.group === 'dakuon') || (r === '拗音' && x.group === 'yoon'))
        .map((x) => x.hira);
      const cur = new Set(state.endlessCfg.customKana || []);
      const allOn = rowHiras.length > 0 && rowHiras.every((h) => cur.has(h));
      if (allOn) {
        const remaining = [...cur].filter((h) => !rowHiras.includes(h));
        if (remaining.length < 4) { toast('至少保留 4 个假名才能凑满四选一'); return; }
        state.endlessCfg.customKana = remaining;
      } else {
        rowHiras.forEach((h) => cur.add(h));
        state.endlessCfg.customKana = [...cur];
      }
      save(); renderKana(); return;
    }
    if (t.dataset.pickKana) {
      const h = t.dataset.pickKana;
      const cur = new Set(state.endlessCfg.customKana || []);
      if (cur.has(h)) {
        if (cur.size <= 4) { toast('至少保留 4 个假名才能出四选一'); return; }
        cur.delete(h);
      } else {
        cur.add(h);
      }
      state.endlessCfg.customKana = [...cur];
      save(); renderKana(); return;
    }
    if (t.dataset.endlessExpand && room.endless) {
      const nextN = Math.min(46, (Number(state.endlessCfg.firstN) || 10) + Number(t.dataset.endlessExpand));
      state.endlessCfg.firstN = nextN;
      room.endless.pool = getEndlessPool(state.endlessCfg);
      const modeNames = { mix: '全能交替', pair: '平↔片互选', read: '看形选音', listen: '听音辨形' };
      room.data.title = `五十音无限刷 · 前 ${nextN} 个清音（${modeNames[state.endlessCfg.mode] || '全能交替'}）`;
      $('#lessonUnit').textContent = `ENDLESS KANA · ${room.endless.pool.length} 音循环`;
      $('#lessonTitle').textContent = room.data.title;
      save();
      toast(`已扩充至前 ${nextN} 个清音，连击继续！`);
      renderRoom();
      return;
    }
    if (t.hasAttribute('data-start-endless')) {
      startEndlessKana(); return;
    }
    if (t.hasAttribute('data-start-endless-dakuon')) {
      state.endlessCfg.scope = 'dakuonOnly';
      save();
      startEndlessKana();
      return;
    }
    if (t.dataset.endlessLiveMode) {
      state.endlessCfg.mode = t.dataset.endlessLiveMode;
      save();
      nextEndlessQuestion();
      return;
    }
    if (t.dataset.endlessChoice !== undefined) {
      submitEndlessAnswer(t.dataset.endlessChoice);
      return;
    }
    if (t.hasAttribute('data-endless-skip')) {
      submitEndlessAnswer('', true);
      return;
    }
    if (t.hasAttribute('data-endless-next')) {
      nextEndlessQuestion();
      return;
    }

    // Endless Vocab
    if (t.dataset.evScope) {
      state.endlessVocabCfg = state.endlessVocabCfg || { ...DEFAULTS.endlessVocabCfg };
      state.endlessVocabCfg.scope = t.dataset.evScope;
      save(); renderVocab(); return;
    }
    if (t.dataset.evMode) {
      state.endlessVocabCfg = state.endlessVocabCfg || { ...DEFAULTS.endlessVocabCfg };
      state.endlessVocabCfg.mode = t.dataset.evMode;
      save(); renderVocab(); return;
    }
    if (t.hasAttribute('data-start-endless-vocab')) {
      startEndlessVocab(); return;
    }
    if (t.dataset.evLiveMode) {
      state.endlessVocabCfg = state.endlessVocabCfg || { ...DEFAULTS.endlessVocabCfg };
      state.endlessVocabCfg.mode = t.dataset.evLiveMode;
      save();
      nextEndlessVocabQuestion();
      return;
    }
    if (t.dataset.evChoice !== undefined) {
      submitEndlessVocabAnswer(t.dataset.evChoice);
      return;
    }
    if (t.hasAttribute('data-ev-skip')) {
      submitEndlessVocabAnswer('', true);
      return;
    }
    if (t.hasAttribute('data-ev-next')) {
      nextEndlessVocabQuestion();
      return;
    }

    // Vocab view
    if (t.hasAttribute('data-open-slain')) { openSlainLibrary(); return; }
    if (t.dataset.slayWord) { slayCurrentWord(t.dataset.slayWord); return; }
    if (t.dataset.slainLevel) {
      slainLevel = t.dataset.slainLevel;
      slainLimit = SLAIN_PAGE_SIZE;
      $$('[data-slain-level]').forEach((button) => {
        const active = button === t;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', active);
      });
      $('#slainResults').innerHTML = renderSlainResults();
      return;
    }
    if (t.hasAttribute('data-more-slain')) {
      const firstNew = slainLimit;
      slainLimit += SLAIN_PAGE_SIZE;
      $('#slainResults').innerHTML = renderSlainResults();
      $$('[data-restore-word]')[firstNew]?.focus();
      return;
    }
    if (t.dataset.restoreWord) {
      const id = t.dataset.restoreWord;
      const word = WORD_BY_ID.get(id);
      if (!word || isAvailableWord(word)) return;
      const pos = $$('[data-restore-word]').indexOf(t);
      delete state.slainWords[id];
      save();
      const count = Object.keys(state.slainWords).length;
      $('#slainTab').textContent = `已斩词库 (${count})`;
      $('#slainTotal').textContent = `已斩 ${count} 词`;
      $('[data-vtab="due"]').textContent = `到期复习 (${getDueWords().length})`;
      $('#slainResults').innerHTML = renderSlainResults();
      const buttons = $$('[data-restore-word]');
      (buttons[pos] || buttons[buttons.length - 1] || $('#slainSearch')).focus({ preventScroll: true });
      renderToday();
      toast(`「${word.kanji || word.kana}」已恢复，可继续练习`);
      return;
    }
    if (t.dataset.vtab) {
      const enteringReview = t.dataset.vtab === 'due' && state.vocabTab !== 'due';
      state.vocabTab = t.dataset.vtab;
      reviewState.flipped = false;
      save();
      renderVocab(enteringReview);
      return;
    }
    if (t.dataset.openjlptStudyLevel) { startOpenJlptSession(t.dataset.openjlptStudyLevel); return; }
    if (t.dataset.openjlptBlock) { startOpenJlptSession(t.dataset.openjlptBlock); return; }
    if (t.dataset.openjlptStudyBlock) {
      openVocabBlockSetup(OPEN_STUDY_BLOCKS.find((block) => block.id === t.dataset.openjlptStudyBlock));
      return;
    }
    if (t.dataset.book) { state.book = t.dataset.book; save(); renderVocab(); return; }
    if (t.dataset.batchSize) { state.batchSize = Number(t.dataset.batchSize); save(); renderVocab(); return; }
    if (t.hasAttribute('data-start-vocab')) { startVocabSession(); return; }
    if (t.dataset.addSrs) {
      if (hasOwn(state.slainWords, t.dataset.addSrs)) {
        toast('请先在已斩词库恢复这个词');
        return;
      }
      const added = addSrs(t.dataset.addSrs, true);
      save();
      toast(added ? '已加入 SM-2 到期复习队列' : '该词已在复习队列中');
      renderVocab(); renderTools();
      return;
    }
    if (t.hasAttribute('data-flip')) { reviewState.flipped = true; renderVocab(); return; }
    if (t.dataset.rateCard && t.dataset.wordId) { rateSrsCard(t.dataset.wordId, t.dataset.rateCard); return; }
    if (t.hasAttribute('data-extra-review')) {
      const pool = chineseGlossWords(Object.keys(state.srs).map((id) => WORD_BY_ID.get(id))).filter(isAvailableWord);
      const sameBook = ZH_ALL_WORDS.filter((w) => (w.bookId === state.book || w.bookId === `openjlpt-${state.book}`) && isAvailableWord(w));
      const src = pool.length ? pool : (sameBook.length ? sameBook : ZH_ALL_WORDS.filter(isAvailableWord));
      if (!src.length) { openSlainLibrary(); return; }
      reviewState.extraPool = shuffle(src).slice(0, 5);
      reviewState.extraIndex = 0;
      reviewState.flipped = false;
      renderVocab(true);
      return;
    }
    if (t.dataset.level) { vocabLevelFilter = t.dataset.level; renderVocab(); return; }

    // Reading sub-tab (inside vocab view)
    if (t.dataset.readingLevel !== undefined) { readingLevelFilter = t.dataset.readingLevel; readingOpenId = null; renderVocab(); return; }
    if (t.dataset.readingKind !== undefined) { readingKindFilter = t.dataset.readingKind; readingOpenId = null; renderVocab(); return; }
    if (t.dataset.readingOpen) {
      readingOpenId = t.dataset.readingOpen;
      renderVocab();
      const reader = $('.reading-reader');
      if (reader) reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (t.hasAttribute('data-reading-back')) { readingOpenId = null; renderVocab(); return; }

    // Grammar view
    if (t.dataset.gstage) { state.grammarStage = t.dataset.gstage; save(); renderGrammar(); renderExams(); return; }
    if (t.dataset.grammar) {
      const gi = LESSONS.findIndex((l) => l.id === t.dataset.grammar);
      if (gi < 0) return;
      if (!isGrammarUnlocked(gi)) { toast('请先完成上一课，或在左下角打开“自由跳级”。'); return; }
      openRoom('grammar', LESSONS[gi], LESSONS[gi].questions);
      return;
    }

    // Tools view
    if (t.dataset.ttab) { state.toolsTab = t.dataset.ttab; save(); renderTools(); return; }
    if (t.dataset.verbId) { selectedVerbId = t.dataset.verbId; renderTools(); return; }
    if (t.dataset.miniQuiz) { startMiniQuiz(t.dataset.miniQuiz); return; }

    // Profile settings
    if (t.dataset.furi) { state.furigana = t.dataset.furi; save(); applyPrefs(); renderProfile(); return; }
    if (t.dataset.speechRate) { setSpeechRate(Number(t.dataset.speechRate)); return; }
    if (t.dataset.goal) { state.goal = Number(t.dataset.goal); save(); renderProfile(); return; }
    if (t.hasAttribute('data-export')) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
      a.download = 'koto-4-progress.json';
      a.click();
      return;
    }
    if (t.hasAttribute('data-export-logs')) {
      const lines = studyLogs.map((x) => JSON.stringify(x)).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([lines], { type: 'application/x-ndjson' }));
      a.download = 'koto-study-log.jsonl';
      a.click();
      return;
    }
    if (t.hasAttribute('data-reset')) {
      if (confirm('确定要重置全部五十音、词书、语法、段位、复习进度、已斩词和学习遥测吗？')) {
        state = {
          ...DEFAULTS,
          telemetry: emptyTelemetry(),
          kanaDone: [], grammarDone: [], vocabDone: [], srs: {}, kanaStats: {},
          slainWords: {},
          achievements: [], examBest: {},
          quests: { date: '', k1: false, k2: false, k3: false, k4: false, sealed: false },
          todayQuestProgress: { kana: 0, vocab: 0, grammar: 0, reading: 0 },
          endlessCfg: { ...DEFAULTS.endlessCfg, customRows: [...DEFAULTS.endlessCfg.customRows], customKana: [...DEFAULTS.endlessCfg.customKana] }
        };
        save(); renderAll(); toast('全部进度已重置');
      }
      return;
    }

    // ===== Classroom Interactions =====
    if (t.dataset.step) {
      room.step = Number(t.dataset.step);
      renderRoom(); // Preserves qIndex, answered, selected, star, dissect when jumping back and forth!
      return;
    }
    if (t.dataset.studyIndex !== undefined) {
      room.studyIndex = Number(t.dataset.studyIndex);
      renderRoom();
      return;
    }
    if (t.hasAttribute('data-knext')) {
      const max = (room.data?.items || []).length - 1;
      if (room.studyIndex < max) room.studyIndex++;
      else room.step = 2;
      renderRoom();
      return;
    }
    if (t.hasAttribute('data-vnext')) {
      const max = (room.data?.words || []).length - 1;
      if (room.studyIndex < max) room.studyIndex++;
      else room.step = 2;
      renderRoom();
      return;
    }
    if (t.dataset.choice !== undefined) {
      submitAnswer(t.dataset.choice);
      return;
    }
    if (t.dataset.token !== undefined) {
      if (!room.answered && !room.star.includes(t.dataset.token)) {
        room.star.push(t.dataset.token);
        renderRoom();
      }
      return;
    }
    if (t.dataset.starSlot !== undefined) {
      if (!room.answered) {
        const i = Number(t.dataset.starSlot);
        if (room.star[i] !== undefined) { room.star.splice(i, 1); renderRoom(); }
      }
      return;
    }
    if (t.hasAttribute('data-clear-star')) {
      if (!room.answered) { room.star = []; renderRoom(); }
      return;
    }
    if (t.hasAttribute('data-star-confirm')) {
      submitAnswer();
      return;
    }
    if (t.hasAttribute('data-toggle-dissect')) {
      room.dissect = !room.dissect;
      renderRoom();
      return;
    }
    if (t.hasAttribute('data-nextq')) {
      advanceQuestion();
      return;
    }
    if (t.hasAttribute('data-close-room')) {
      closeRoom();
      return;
    }
    if (t.dataset.nextKana) {
      const u = (KANA.units || []).find((x) => x.id === t.dataset.nextKana);
      if (u) openRoom('kana', u, u.questions);
      return;
    }
    if (t.dataset.nextGrammar) {
      const l = LESSONS.find((x) => x.id === t.dataset.nextGrammar);
      if (l) openRoom('grammar', l, l.questions);
      return;
    }
    if (t.hasAttribute('data-next-vocab')) {
      startVocabSession();
      return;
    }
    if (t.hasAttribute('data-close-to-review')) {
      state.vocabTab = 'due';
      currentView = 'vocab';
      reviewState.flipped = false;
      save();
      closeRoom();
      renderVocab(true);
      return;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'firstNSlider') {
      state.endlessCfg.scope = 'firstN';
      state.endlessCfg.firstN = Math.max(4, Math.min(46, Number(e.target.value) || 10));
      save(); renderKana();
      const s = $('#firstNSlider');
      if (s) s.focus();
    }
    if (e.target.id === 'rangeStartInput' || e.target.id === 'rangeEndInput') {
      const cfg = state.endlessCfg;
      const keep = e.target.id === 'rangeStartInput' ? 'start' : 'end';
      syncRangePanelDom(sanitizeRangePair($('#rangeStartInput').value || cfg.rangeStart, $('#rangeEndInput').value || cfg.rangeEnd, SEION_COUNT, keep));
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'rangeStartInput' || e.target.id === 'rangeEndInput') {
      const cfg = state.endlessCfg;
      const startInput = $('#rangeStartInput');
      const endInput = $('#rangeEndInput');
      const keep = e.target.id === 'rangeStartInput' ? 'start' : 'end';
      const range = sanitizeRangePair(startInput.value || cfg.rangeStart, endInput.value || cfg.rangeEnd, SEION_COUNT, keep);
      startInput.value = cfg.rangeStart = range.start;
      endInput.value = cfg.rangeEnd = range.end;
      syncRangePanelDom(range);
      save();
      return;
    }
    if (e.target.id === 'readingFuriganaToggle') {
      state.readingFurigana = e.target.checked ? 'always' : 'off';
      $('.reading-passages').dataset.readingFurigana = state.readingFurigana;
      save();
      return;
    }
    if (e.target.id === 'readingZhToggle' || e.target.id === 'readingZhToggleReader') {
      state.readingZh = e.target.checked;
      save();
      $$('#readingZhToggle, #readingZhToggleReader').forEach((el) => { el.checked = state.readingZh; });
      $$('.reading-passages').forEach((el) => el.classList.toggle('show-zh', state.readingZh));
      $$('.reading-zh-hint').forEach((el) => { el.hidden = state.readingZh; });
      return;
    }
    if (e.target.id === 'evAutoLive' || e.target.id === 'evAutoEntry') {
      state.endlessVocabCfg = state.endlessVocabCfg || { ...DEFAULTS.endlessVocabCfg };
      state.endlessVocabCfg.autoNext = e.target.checked;
      save();
      if (room.open && room.kind === 'endless_vocab') renderRoom();
      else renderVocab();
      return;
    }
    if (e.target.id === 'endlessAutoNext' || e.target.id === 'endlessAutoLive') {
      state.endlessCfg.autoNext = e.target.checked;
      save();
      if (room.open && room.kind === 'endless_kana') renderRoom();
      else renderKana();
      return;
    }
    if (e.target.matches('[data-toggle-autoplay]')) { setAutoPlayAudio(e.target.checked); return; }
    if (e.target.id === 'soundToggleProfile') {
      state.sound = e.target.checked;
      save();
      if (state.sound) sfxGood(2);
      toast(state.sound ? '已开启和风交互音效' : '已静音交互音效');
      return;
    }
    if (e.target.id === 'freeJumpSide' || e.target.id === 'freeJumpProfile') {
      state.freeJump = e.target.checked;
      save(); applyPrefs(); renderKana(); renderGrammar(); renderExams(); renderProfile();
      return;
    }
    if (e.target.id === 'importProgress' && e.target.files?.[0]) {
      const r = new FileReader();
      r.onload = () => {
        try {
          const imp = JSON.parse(r.result);
          state = {
            ...DEFAULTS, ...migrateSpeechRate(imp), telemetry: normalizeTelemetry(imp.telemetry),
            srs: { ...(imp.srs || {}) }, slainWords: normalizeSlainWords(imp.slainWords)
          };
          reviewState = { flipped: false, extraPool: [], extraIndex: 0 };
          save(); renderAll(); toast('进度已导入');
        } catch (_) { toast('JSON 格式无法读取'); }
      };
      r.readAsText(e.target.files[0]);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ($('#vocabBlockSetup')?.open || $('#cloudSyncModal')?.open) return;
    if (e.target?.matches?.('[data-shadow]') && (e.key === 'Enter' || e.code === 'Space')) return;
    if (e.isComposing || e.target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
    if (e.key.toLowerCase() === 'z' && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      const slay = room.open ? $('#lessonContent [data-slay-word]')
        : currentView === 'vocab' && state.vocabTab === 'due' && $('#vocabMount [data-slay-word]');
      if (slay && !e.repeat) { e.preventDefault(); slay.click(); }
      return;
    }
    if (e.key === 'Enter' && e.target?.matches?.('[data-slay-word], [data-open-slain]')) return;
    if (room.open) {
      if (e.key === 'Escape') { closeRoom(); return; }
      if (room.kind === 'endless_kana' || room.kind === 'endless_vocab') {
        if (e.key.toLowerCase() === 'r' || e.code === 'Space') {
          if (e.code === 'Space') e.preventDefault();
          const q = room.endless?.currentQ;
          if (q?.audio && !hidesWordAudio(q)) speakJapanese(q.audio);
          return;
        }
        if (e.key === 'Enter' && room.answered) {
          if (room.kind === 'endless_vocab') nextEndlessVocabQuestion();
          else nextEndlessQuestion();
          return;
        }
        if (/^[1-4]$/.test(e.key) && !room.answered) {
          $$('.endless-choice')[Number(e.key) - 1]?.click();
        } else if (e.key === '0' && !room.answered) {
          $('[data-ev-skip], [data-endless-skip]')?.click();
        }
        return;
      }
      if (e.key.toLowerCase() === 'r') {
        const q = room.queue[room.qIndex];
        const w = room.data?.words?.[room.studyIndex];
        const k = room.data?.items?.[room.studyIndex];
        const audio = room.step === 1
          ? (room.kind === 'kana' ? k?.hira : room.kind === 'vocab' ? w?.kana : '')
          : (q?.audio || q?.displayJp || '');
        if (audio && (room.step === 1 || !hidesWordAudio(q))) speakJapanese(audio);
        return;
      }
      if (e.key === 'Enter') {
        if (room.finished) { closeRoom(); return; }
        if (room.kind === 'kana' && room.step === 1) { $('[data-knext]')?.click(); return; }
        if (room.kind === 'vocab' && room.step === 1) { $('[data-vnext]')?.click(); return; }
        if (room.answered) { advanceQuestion(); return; }
      }
      if (/^[1-4]$/.test(e.key) && !room.answered) {
        $$('.choice-button')[Number(e.key) - 1]?.click();
      }
      return;
    }
    if (currentView === 'vocab' && state.vocabTab === 'due' && e.code === 'Space') {
      e.preventDefault();
      if (!reviewState.flipped) { reviewState.flipped = true; renderVocab(); }
    }
  });

  window.__kotoHandleBack = function () {
    const cloud = $('#cloudSyncModal');
    if (cloud?.open) { cloud.close(); return true; }
    const setup = $('#vocabBlockSetup');
    if (setup?.open) { setup.close(); return true; }
    if ($('#celebrateOverlay')?.classList.contains('open')) { closeCelebrate(); return true; }
    if ($('#onboardingOverlay')?.classList.contains('open')) { closeOnboarding(); return true; }
    if (room.open) { closeRoom(); return true; }
    if (currentView !== 'today') { setView('today'); return true; }
    return false;
  };

  $('#closeLesson')?.addEventListener('click', closeRoom);
  $('#skipLesson')?.addEventListener('click', closeRoom);

  // ================= KOTO 4.0 · 今日减法 / 和风段位 / 离线语音 / JLPT 考场 =================
  const AUDIO_MAP = (DATA.audioManifest && DATA.audioManifest.map) || {};
  const DYNAMIC_AUDIO_MAP = Object.create(null);
  const AUDIO_VOICE = (DATA.audioManifest && DATA.audioManifest.voice) || 'ja-JP-NanamiNeural';
  const EXAMS = DATA.jlptExams || [];
  let _audioEl = null, _audioSeq = null;

  function normalizeAudioKey(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().replace(/[。\s]+$/g, '').trim();
  }

  function lookupOfflineAudio(clean) {
    const raw = String(clean || '');
    if (!raw) return '';
    if (Object.prototype.hasOwnProperty.call(DYNAMIC_AUDIO_MAP, raw)) return DYNAMIC_AUDIO_MAP[raw];
    if (Object.prototype.hasOwnProperty.call(AUDIO_MAP, raw)) return AUDIO_MAP[raw];
    const key = normalizeAudioKey(raw);
    if (Object.prototype.hasOwnProperty.call(DYNAMIC_AUDIO_MAP, key)) return DYNAMIC_AUDIO_MAP[key];
    if (Object.prototype.hasOwnProperty.call(AUDIO_MAP, key)) return AUDIO_MAP[key];
    const maps = [DYNAMIC_AUDIO_MAP, AUDIO_MAP];
    for (let m = 0; m < maps.length; m++) {
      const map = maps[m];
      const found = Object.keys(map).find((candidate) => normalizeAudioKey(candidate) === key);
      if (found) return map[found];
    }
    return '';
  }

  function detachAudio(el) {
    if (!el) return;
    try { el.pause(); } catch (_) {}
    if (el.__kotoError) { try { el.removeEventListener('error', el.__kotoError); } catch (_) {} }
    if (el.__kotoEnded) { try { el.removeEventListener('ended', el.__kotoEnded); } catch (_) {} }
    el.__kotoError = null;
    el.__kotoEnded = null;
  }

  function stopAudio() {
    clearTimeout(autoPlayTimer);
    speechRequestId++;
    pendingTtsRequest = null;
    clearTimeout(speakTimer);
    stopVoiceWatch();
    clearTimeout(shadowGapTimer);
    if (_audioSeq) { clearTimeout(_audioSeq); _audioSeq = null; }
    playSequence._id = null;
    if (_audioEl) { detachAudio(_audioEl); _audioEl = null; }
    if (window.__kotoActiveUtterance) {
      window.__kotoActiveUtterance = null;
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (androidSpeaking) {
      androidSpeaking = false;
      try { window.AndroidTTS.stop(); } catch (_) {}
    }
  }

  function playOffline(textOrUrl, rate, onFailure, opts) {
    const options = opts || {};
    const value = String(textOrUrl || '');
    const src = (options.clip || /^https?:\/\//i.test(value)) ? value : lookupOfflineAudio(value);
    if (!src) return false;
    try {
      if (!options.keepSeq && _audioSeq) { clearTimeout(_audioSeq); _audioSeq = null; }
      if (!options.keepSeq) playSequence._id = null;
      if (_audioEl) { detachAudio(_audioEl); _audioEl = null; }
      const a = new Audio(src);
      a.defaultPlaybackRate = rate;
      a.playbackRate = rate;
      for (const prop of ['preservesPitch', 'mozPreservesPitch', 'webkitPreservesPitch']) {
        if (prop in a) a[prop] = true;
      }
      let settled = false;
      const fail = () => {
        if (settled || _audioEl !== a) return;
        settled = true;
        _audioEl = null;
        detachAudio(a);
        if (typeof onFailure === 'function') onFailure();
      };
      const ended = () => {
        if (settled || _audioEl !== a) return;
        settled = true;
        _audioEl = null;
        detachAudio(a);
        if (typeof options.onEnded === 'function') options.onEnded();
      };
      a.__kotoError = fail;
      a.__kotoEnded = ended;
      a.addEventListener('error', fail);
      a.addEventListener('ended', ended);
      _audioEl = a;
      try { a.play()?.catch(fail); } catch (_) { fail(); }
      return true;
    } catch (_) { return false; }
  }

  function playSequence(parts, rate, onEnded) {
    const queue = Array.isArray(parts) ? parts.slice() : [];
    let i = 0;
    const sequenceId = Date.now() + Math.random();
    playSequence._id = sequenceId;
    const step = () => {
      if (playSequence._id !== sequenceId) return;
      if (i >= queue.length) {
        playSequence._id = null;
        onEnded?.();
        return;
      }
      const part = queue[i++];
      let advanced = false;
      const advance = () => {
        if (advanced || playSequence._id !== sequenceId) return;
        advanced = true;
        if (_audioSeq) { clearTimeout(_audioSeq); _audioSeq = null; }
        step();
      };
      const played = playOffline(part, rate, advance, { keepSeq: true, onEnded: advance });
      if (!played) { advance(); return; }
      if (advanced) return;
      const timeoutMs = Math.max(900, Math.min(7000, (650 + String(part || '').length * 260) / Math.max(0.5, Number(rate) || 1)));
      _audioSeq = setTimeout(advance, timeoutMs);
    };
    if (queue.length) step();
  }

  // ---- 跟读对比。每张卡仅保留上一次成功录音，离开当前页面即释放，不进存档。 ----
  const shadowClips = new Map();
  const shadowReports = new Map();
  let shadowCapture = null;
  let shadowGapTimer = null;
  const shadowRecordButton = '<button type="button" data-shadow="record" title="录音跟读，最长 30 秒">🎙 跟读</button>';

  function shadowToolbar(text, meta) {
    if (!text) return '';
    const kanaAttr = meta?.kana ? ` data-shadow-kana="${esc(meta.kana)}"` : '';
    const pitchVal = meta && meta.pitch !== undefined && meta.pitch !== null && meta.pitch !== '' ? String(meta.pitch) : '';
    const pitchAttr = pitchVal !== '' ? ` data-shadow-pitch="${esc(pitchVal)}"` : '';
    return `<div class="shadow-studio" role="group" aria-label="跟读对比" data-shadow-text="${esc(text)}"${kanaAttr}${pitchAttr}>${shadowRecordButton}</div>`;
  }

  function renderShadowReportHtml(report) {
    if (!report) return '';
    if (report.loading) {
      return '<div class="shadow-eval-card is-loading"><span class="se-loading">正在离线分析音调与节奏…</span></div>';
    }
    if (!report.ok) {
      return `<div class="shadow-eval-card is-warn"><p class="se-warn-text">${esc(report.reason || '暂无法分析这条录音')}</p></div>`;
    }
    const tier = report.overallScore >= 86 ? 'high' : report.overallScore >= 70 ? 'mid' : 'low';
    const svg = window.KotoShadowEval?.renderCurveSvg ? window.KotoShadowEval.renderCurveSvg(report) : '';
    const refLegend = report.mode === 'word' ? '东京标准音调' : (report.hasRefAudio ? '示范音 F0' : '');
    const durText = report.refDuration
      ? `用时 ${report.userDuration.toFixed(2)}s / 示范 ${report.refDuration.toFixed(2)}s`
      : `有效发声 ${report.userDuration.toFixed(2)}s`;
    const items = (report.advice || []).map((tip) => `<li>${esc(tip)}</li>`).join('');
    return `<div class="shadow-eval-card tier-${tier}">
      <div class="se-head">
        <div class="se-score-box">
          <strong class="se-score">${report.overallScore}</strong>
          <div class="se-score-meta">
            <span class="se-grade">${esc(report.grade)}</span>
            <small>${esc(durText)}</small>
          </div>
        </div>
        <div class="se-pills">
          <span>音调 <b>${report.scores.pitch}</b></span>
          <span>节奏 <b>${report.scores.timing}</b></span>
          <span>清晰 <b>${report.scores.clarity}</b></span>
        </div>
      </div>
      ${svg ? `<div class="se-chart">${svg}<div class="se-legend">${refLegend ? `<span><i class="se-lg-ref"></i>${refLegend}</span>` : ''}<span><i class="se-lg-user"></i>你的实测音高</span></div></div>` : ''}
      ${items ? `<ul class="se-advice">${items}</ul>` : ''}
      <p class="se-foot">离线声学参考（PitchLab YIN F0）· 仅测音调走向、语速与音量，不做单字音素判错</p>
    </div>`;
  }

  function showShadowControls(bar, mode = 'idle', message = '') {
    const focused = bar.contains(document.activeElement);
    const hasClip = shadowClips.has(bar);
    const report = hasClip ? shadowReports.get(bar) : null;
    bar.classList.toggle('is-open', mode !== 'idle' || hasClip || !!message);
    if (mode === 'waiting') {
      bar.innerHTML = '<button type="button" data-shadow="cancel">取消</button><span role="status">正在请求麦克风权限…</span>';
    } else if (mode === 'recording') {
      bar.innerHTML = `<button type="button" data-shadow="stop">■ 停止</button>
        <span class="shadow-level" aria-hidden="true"><i></i></span>
        <span class="shadow-time" role="timer">00:00</span><span>／ 00:30</span>`;
    } else {
      bar.innerHTML = (hasClip ? `
        <button type="button" data-shadow="record">🎙 重录</button>
        <button type="button" data-shadow="original">▶ 听原声</button>
        <button type="button" data-shadow="self">▶ 听自录</button>
        <button type="button" data-shadow="compare">⇄ 原声→自录 交替对比</button>
        <button type="button" data-shadow="clear" title="删除这条录音" aria-label="删除这条录音">×</button>` : shadowRecordButton)
        + (message ? `<span role="status">${esc(message)}</span>` : '')
        + (report ? renderShadowReportHtml(report) : '');
    }
    if (focused) bar.querySelector('button')?.focus({ preventScroll: true });
  }

  async function runShadowEvaluation(bar, blob, clipUrl) {
    if (!bar || !blob || !window.KotoShadowEval?.evaluateAudio) return;
    shadowReports.set(bar, { loading: true });
    if (shadowClips.get(bar) === clipUrl && !shadowCapture && bar.isConnected) {
      showShadowControls(bar);
    }
    const text = bar.dataset.shadowText || '';
    const kana = bar.dataset.shadowKana || '';
    const pitch = bar.dataset.shadowPitch !== undefined && bar.dataset.shadowPitch !== '' ? Number(bar.dataset.shadowPitch) : null;
    const refUrl = lookupOfflineAudio(text) || (kana ? lookupOfflineAudio(kana) : '') || '';
    const report = await window.KotoShadowEval.evaluateAudio({
      userBlob: blob,
      refUrl,
      kana,
      pitch,
      text,
      speechRate: state.speechRate
    });
    if (shadowClips.get(bar) !== clipUrl) return;
    shadowReports.set(bar, report);
    if (!shadowCapture && bar.isConnected) {
      showShadowControls(bar);
    }
  }

  function releaseShadowInput(session) {
    clearTimeout(session.limit);
    cancelAnimationFrame(session.frame);
    session.stream?.getTracks().forEach((track) => track.stop());
    session.stream = null;
    try { session.source?.disconnect(); session.context?.close()?.catch(() => {}); } catch (_) {}
    session.source = session.context = null;
  }

  function endShadowCapture(session, message = '') {
    if (session !== shadowCapture) return;
    shadowCapture = null;
    if (session.androidId && !session.stopping) {
      try { window.AndroidRecorder?.cancel?.(session.androidId); } catch (_) {}
    }
    const rec = session.recorder;
    if (rec) {
      rec.ondataavailable = rec.onerror = rec.onstop = null;
      try { if (rec.state !== 'inactive') rec.stop(); } catch (_) {}
    }
    releaseShadowInput(session);
    showShadowControls(session.bar, 'idle', message);
  }

  function stopShadowRecording(session) {
    if (session !== shadowCapture || session.stopping) return;
    if (session.androidId) {
      if (session.waitingPermission) { endShadowCapture(session); return; }
      session.stopping = true;
      releaseShadowInput(session);
      try { window.AndroidRecorder.stop(session.androidId); }
      catch (_) { endShadowCapture(session, '录音未完成，请重试。'); }
      return;
    }
    if (!session.recorder) { endShadowCapture(session); return; }
    session.stopping = true;
    try {
      session.recorder.stop();
      // 立即关麦，最后一块数据由异步 dataavailable / stop 交付。
      releaseShadowInput(session);
    } catch (_) { endShadowCapture(session, '录音未完成，请重试。'); }
  }

  function base64ToAudioBlob(b64, mimeType = 'audio/mp4') {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mimeType });
  }

  function startAndroidShadowMeter(session) {
    const timer = session.bar.querySelector('.shadow-time');
    const meter = session.bar.querySelector('.shadow-level i');
    const start = performance.now();
    let smooth = 0;
    const tick = () => {
      if (session !== shadowCapture || session.stopping) return;
      const seconds = Math.min(30, Math.floor((performance.now() - start) / 1000));
      const time = '00:' + String(seconds).padStart(2, '0');
      if (timer && timer.textContent !== time) timer.textContent = time;
      if (meter) {
        let raw = 0;
        try { raw = Number(window.AndroidRecorder?.getLevel?.()) || 0; } catch (_) {}
        smooth = Math.max(raw, smooth * 0.82);
        meter.style.transform = `scaleX(${Math.min(1, Math.max(0.03, smooth))})`;
      }
      session.frame = requestAnimationFrame(tick);
    };
    tick();
  }

  window.__kotoAndroidRecCallback = function (event, reqId, payload) {
    const session = shadowCapture;
    if (!session || session.androidId !== reqId) return;
    if (event === 'started') {
      session.waitingPermission = false;
      session.limit = setTimeout(() => stopShadowRecording(session), 30000);
      showShadowControls(session.bar, 'recording');
      startAndroidShadowMeter(session);
      return;
    }
    if (event === 'saved') {
      if (!payload) { endShadowCapture(session, '没有录到声音，请再试一次。'); return; }
      try {
        const clip = base64ToAudioBlob(payload, 'audio/mp4');
        const url = URL.createObjectURL(clip);
        if (!session.bar.isConnected) {
          URL.revokeObjectURL(url);
          endShadowCapture(session);
          return;
        }
        clearShadowClip(session.bar);
        shadowClips.set(session.bar, url);
        endShadowCapture(session);
        runShadowEvaluation(session.bar, clip, url);
        bumpQuest('reading', 1);
      } catch (_) {
        endShadowCapture(session, '无法生成录音，请重试。');
      }
      return;
    }
    if (event === 'denied') {
      endShadowCapture(session, '麦克风未授权，请在手机系统设置中允许 KOTO 使用麦克风。仍可正常使用原声慢读。');
      return;
    }
    if (event === 'empty') {
      endShadowCapture(session, '录音时间过短或未录到声音，请再试一次。');
      return;
    }
    endShadowCapture(session, '暂时无法使用麦克风，请检查录音权限后重试。仍可正常使用原声慢读。');
  };

  function startShadowMeter(session) {
    const timer = session.bar.querySelector('.shadow-time');
    const meter = session.bar.querySelector('.shadow-level i');
    const start = performance.now();
    let analyser, samples;
    try {
      // 不依赖交互音效开关，麦克风也不接到扬声器。
      const context = session.context = new (window.AudioContext || window.webkitAudioContext)();
      if (context.state === 'suspended') context.resume().catch(() => {});
      session.source = context.createMediaStreamSource(session.stream);
      analyser = context.createAnalyser();
      analyser.fftSize = 512;
      samples = new Uint8Array(analyser.fftSize);
      session.source.connect(analyser);
    } catch (_) {
      analyser = null;
      meter.parentElement.hidden = true;
    }
    const tick = () => {
      if (session !== shadowCapture || session.stopping) return;
      const seconds = Math.min(30, Math.floor((performance.now() - start) / 1000));
      const time = '00:' + String(seconds).padStart(2, '0');
      if (timer.textContent !== time) timer.textContent = time;
      if (analyser) {
        analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const value of samples) sum += (value - 128) ** 2;
        const level = Math.min(1, Math.sqrt(sum / samples.length) / 32);
        meter.style.transform = `scaleX(${level})`;
      }
      session.frame = requestAnimationFrame(tick);
    };
    tick();
  }

  function clearShadowClip(bar) {
    const url = shadowClips.get(bar);
    if (url) URL.revokeObjectURL(url);
    shadowClips.delete(bar);
    shadowReports.delete(bar);
  }

  async function startShadowRecording(bar) {
    stopAudio();
    if (room.open && room.kind === 'endless_vocab' && room.endless?.autoTimer) {
      clearTimeout(room.endless.autoTimer);
      room.endless.autoTimer = null;
    }
    const session = shadowCapture = { bar };
    try {
      if (typeof window.AndroidRecorder?.start === 'function') {
        const reqId = 'rec_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        session.androidId = reqId;
        session.waitingPermission = true;
        showShadowControls(bar, 'waiting');
        window.AndroidRecorder.start(reqId);
        return;
      }
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        endShadowCapture(session, '当前环境不支持录音，请使用安全连接或桌面版。仍可正常使用原声慢读。');
        return;
      }
      showShadowControls(bar, 'waiting');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // 授权对话框弹出时，用户可能已经换篇、切题或取消。
      if (session !== shadowCapture) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      session.stream = stream;
      const mimeType = ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4']
        .find((type) => MediaRecorder.isTypeSupported?.(type));
      const rec = session.recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
      const chunks = [];
      rec.ondataavailable = (event) => { if (event.data?.size) chunks.push(event.data); };
      rec.onerror = () => endShadowCapture(session, '录音中断，请检查麦克风后重试。');
      rec.onstop = () => {
        if (shadowCapture !== session) return;
        if (!chunks.length) { endShadowCapture(session, '没有录到声音，请再试一次。'); return; }
        try {
          const clip = new Blob(chunks, { type: rec.mimeType || chunks[0].type || mimeType });
          const url = URL.createObjectURL(clip);
          clearShadowClip(bar);
          shadowClips.set(bar, url);
          endShadowCapture(session);
          runShadowEvaluation(bar, clip, url);
          bumpQuest('reading', 1);
        } catch (_) { endShadowCapture(session, '无法生成录音，请重试。'); }
      };
      rec.start();
      session.limit = setTimeout(() => stopShadowRecording(session), 30000);
      showShadowControls(bar, 'recording');
      startShadowMeter(session);
    } catch (error) {
      const message = error?.name === 'NotAllowedError' ? '麦克风未授权，请在设备或浏览器设置中允许录音。'
        : error?.name === 'NotFoundError' ? '未检测到麦克风，请连接设备后重试。' : '暂时无法使用麦克风，请检查设备或录音权限。';
      endShadowCapture(session, message + '仍可正常使用原声慢读。');
    }
  }

  function handleShadowButton(button) {
    const bar = button.closest('.shadow-studio');
    const action = button.dataset.shadow;
    if (!bar || button.disabled || !bar.isConnected) return;
    if (room.open) {
      const learning = room.kind === 'vocab' && room.step === 1;
      if (!bar.closest('#lessonContent') || (!learning && !room.answered)) return;
    } else if (!bar.closest('#vocab-view.active')) return;
    if (shadowCapture) {
      if (bar !== shadowCapture.bar) { toast('请先结束当前跟读录音'); return; }
      if (action === 'cancel' || action === 'stop') stopShadowRecording(shadowCapture);
      return;
    }
    if (action === 'record') { startShadowRecording(bar); return; }
    if (action === 'clear') {
      stopAudio();
      clearShadowClip(bar);
      showShadowControls(bar);
      return;
    }
    const url = shadowClips.get(bar);
    if (!url) return;
    const playClip = () => {
      if (!bar.isConnected || shadowClips.get(bar) !== url) return;
      stopAudio();
      const failed = () => toast('自录暂时无法播放，请重新录制。');
      if (!playOffline(url, 1, failed, { clip: true })) failed();
    };
    if (action === 'self') playClip();
    else if (action === 'original') speakJapanese(bar.dataset.shadowText);
    else if (action === 'compare') {
      speakJapanese(bar.dataset.shadowText, {
        onEnded: () => { shadowGapTimer = setTimeout(playClip, 350); }
      });
    }
  }

  function leaveAudioPage() {
    stopAudio();
    if (shadowCapture) endShadowCapture(shadowCapture);
    for (const bar of shadowClips.keys()) {
      clearShadowClip(bar);
      showShadowControls(bar);
    }
  }

  window.addEventListener('pagehide', leaveAudioPage);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && shadowCapture && !shadowCapture.waitingPermission) stopShadowRecording(shadowCapture);
  });

  // ---- Opus 5.5 · 和风触感音效引擎（Web Audio API 零外部文件） ----
  let _ac = null;
  let _master = null;
  let _noiseBuf = null;
  const PENTA = [523.25, 587.33, 698.46, 783.99, 880.0, 1046.5];

  function audioCtx() {
    if (state.sound === false) return null;
    try {
      if (!_ac) {
        _ac = new (window.AudioContext || window.webkitAudioContext)();
        _master = _ac.createGain();
        _master.gain.value = 0.9;
        const comp = _ac.createDynamicsCompressor();
        comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.003; comp.release.value = 0.12;
        _master.connect(comp).connect(_ac.destination);
      }
      if (_ac.state === 'suspended') _ac.resume();
      return _ac;
    } catch (_) { return null; }
  }
  function noiseBuffer(ac) {
    if (_noiseBuf && _noiseBuf.sampleRate === ac.sampleRate) return _noiseBuf;
    const len = Math.floor(ac.sampleRate * 0.5);
    _noiseBuf = ac.createBuffer(1, len, ac.sampleRate);
    const d = _noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return _noiseBuf;
  }
  function tone(ac, opts) {
    const f0 = opts.f0, f1 = opts.f1 || f0, dur = opts.dur || 0.08, gain = opts.gain || 0.05, type = opts.type || 'sine', at = opts.at || 0, attack = opts.attack || 0.004;
    const t = ac.currentTime + at;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(_master);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function noiseBurst(ac, opts) {
    const dur = opts.dur || 0.04, gain = opts.gain || 0.03, type = opts.type || 'bandpass', freq = opts.freq || 2000, q = opts.q || 1, at = opts.at || 0, attack = opts.attack || 0.002;
    const t = ac.currentTime + at;
    const src = ac.createBufferSource(); src.buffer = noiseBuffer(ac);
    const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(_master);
    src.start(t, Math.random() * 0.3); src.stop(t + dur + 0.03);
  }
  function sfxTap() {
    const ac = audioCtx(); if (!ac) return;
    noiseBurst(ac, { dur: 0.018, gain: 0.028, freq: 2600, q: 2.2 });
    tone(ac, { f0: 680, f1: 420, dur: 0.035, gain: 0.042, type: 'sine', attack: 0.002 });
  }
  function sfxToggle(on) {
    const ac = audioCtx(); if (!ac) return;
    const a = on ? 520 : 640, b = on ? 780 : 420;
    tone(ac, { f0: a, dur: 0.045, gain: 0.038, type: 'triangle', attack: 0.002 });
    tone(ac, { f0: b, dur: 0.06, gain: 0.038, type: 'triangle', at: 0.045, attack: 0.002 });
  }
  function sfxFlip() {
    const ac = audioCtx(); if (!ac) return;
    noiseBurst(ac, { dur: 0.065, gain: 0.022, type: 'highpass', freq: 3800, q: 0.6, attack: 0.012 });
    noiseBurst(ac, { dur: 0.04, gain: 0.012, type: 'bandpass', freq: 6200, q: 1.4, at: 0.025 });
  }
  function sfxPick() {
    const ac = audioCtx(); if (!ac) return;
    tone(ac, { f0: 500, f1: 470, dur: 0.04, gain: 0.048, type: 'sine', attack: 0.003 });
    noiseBurst(ac, { dur: 0.012, gain: 0.012, freq: 1800, q: 1.5 });
  }
  function sfxStampImpact() {
    const ac = audioCtx(); if (!ac) return;
    tone(ac, { f0: 130, f1: 52, dur: 0.18, gain: 0.15, type: 'sine', attack: 0.003 });
    tone(ac, { f0: 260, f1: 110, dur: 0.06, gain: 0.05, type: 'triangle', attack: 0.002 });
    noiseBurst(ac, { dur: 0.05, gain: 0.065, type: 'lowpass', freq: 1400, q: 0.7 });
    noiseBurst(ac, { dur: 0.02, gain: 0.028, type: 'bandpass', freq: 3200, q: 1.8 });
    tone(ac, { f0: 523.25, dur: 0.45, gain: 0.04, type: 'sine', at: 0.08, attack: 0.006 });
    tone(ac, { f0: 783.99, dur: 0.55, gain: 0.03, type: 'sine', at: 0.1, attack: 0.006 });
  }
  function sfxGood(combo) {
    const ac = audioCtx(); if (!ac) return;
    const i = Math.min(PENTA.length - 2, Math.max(0, Math.floor((combo || 0) / 2)));
    tone(ac, { f0: PENTA[i], dur: 0.14, gain: 0.05, type: 'sine' });
    tone(ac, { f0: PENTA[i + 1], dur: 0.22, gain: 0.045, type: 'sine', at: 0.07 });
  }
  function sfxBad() {
    const ac = audioCtx(); if (!ac) return;
    tone(ac, { f0: 240, f1: 180, dur: 0.16, gain: 0.06, type: 'triangle' });
    noiseBurst(ac, { dur: 0.03, gain: 0.015, type: 'lowpass', freq: 900 });
  }
  function sfxSeal(delayMs = 350) {
    const ac = audioCtx(); if (!ac) return;
    if (delayMs > 0) {
      noiseBurst(ac, { dur: 0.24, gain: 0.008, type: 'bandpass', freq: 900, q: 0.5, attack: 0.16 });
      setTimeout(sfxStampImpact, delayMs);
    } else {
      sfxStampImpact();
    }
  }
  function sfxRank() {
    const ac = audioCtx(); if (!ac) return;
    PENTA.forEach((f, i) => tone(ac, { f0: f, dur: 0.3, gain: 0.035, type: 'sine', at: i * 0.07 }));
  }
  function installSfx() {
    if (installSfx._done) return;
    installSfx._done = true;
    document.addEventListener('click', (e) => {
      const el = e.target.closest('button, [role="button"], label, a, [data-speak], .stamp-stage');
      if (!el) return;
      if (shadowCapture || el.matches('.stamp-stage, [data-sfx="none"], [data-speak], [data-shadow]')) return;
      if (el.id === 'soundToggleProfile' || el.matches('label:has(#soundToggleProfile)')) return;
      if (el.matches('label.switch-line, input[type="checkbox"]')) {
        const inp = el.matches('input[type="checkbox"]') ? el : el.querySelector('input[type="checkbox"]');
        sfxToggle(inp ? !inp.checked : true);
        return;
      }
      if (el.matches('[data-flip], details > summary, [data-toggle-kana-cfg], [data-toggle-dissect], [data-exam-dissect]')) { sfxFlip(); return; }
      if (el.matches('.choice-button, .endless-choice, .token, .star-slot, [data-exam-choice]')) { sfxPick(); return; }
      sfxTap();
    }, true);
  }

  // ---- 12 阶和风段位 ----
  const RANKS = [
    { xp: 0, name: '白紙', seal: '白' },
    { xp: 100, name: '入門', seal: '入' },
    { xp: 250, name: '五級', seal: '五' },
    { xp: 500, name: '四級', seal: '四' },
    { xp: 900, name: '三級', seal: '三' },
    { xp: 1400, name: '二級', seal: '二' },
    { xp: 2100, name: '一級', seal: '一' },
    { xp: 3000, name: '初段', seal: '初' },
    { xp: 4200, name: '二段', seal: '弐' },
    { xp: 6000, name: 'N2 免許', seal: 'N2' },
    { xp: 8500, name: '皆伝', seal: '皆' },
    { xp: 12000, name: 'N1 大師', seal: 'N1' }
  ];
  function rankIndex(xp) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) if ((xp || 0) >= RANKS[i].xp) idx = i;
    return idx;
  }
  function rankInfo() {
    const xp = state.xp || 0;
    const idx = rankIndex(xp);
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const base = cur.xp;
    const span = next ? next.xp - base : 1;
    const pct = next ? Math.max(0, Math.min(100, Math.round(((xp - base) / span) * 100))) : 100;
    return { xp, idx, cur, next, pct, need: next ? Math.max(0, next.xp - xp) : 0 };
  }

  // ---- 12 枚朱印成就 ----
  const ACHIEVEMENTS = [
    { id: 'a-first-kana', name: '初遇五十音', desc: '完成第一关五十音', seal: '初', test: () => state.kanaDone.length >= 1 },
    { id: 'a-combo-10', name: '十连斩', desc: '无限刷达成 10 连击', seal: '十', test: () => (state.bestCombo || 0) >= 10 },
    { id: 'a-combo-30', name: '三十连斩', desc: '无限刷达成 30 连击', seal: '卅', test: () => (state.bestCombo || 0) >= 30 },
    { id: 'a-kana-all', name: '五十音全制霸', desc: '点亮全部 12 关', seal: '音', test: () => state.kanaDone.length >= (KANA.units || []).length },
    { id: 'a-vocab-100', name: '词海百词', desc: '背完 100 个词', seal: '百', test: () => state.vocabDone.length >= 100 },
    { id: 'a-vocab-300', name: '词汇大家', desc: '背完 300 个词', seal: '語', test: () => state.vocabDone.length >= 300 },
    { id: 'a-grammar-12', name: '语法初成', desc: '修完 12 节语法课', seal: '文', test: () => state.grammarDone.length >= 12 },
    { id: 'a-grammar-all', name: 'N1 语法通', desc: '修完全部语法课', seal: '法', test: () => state.grammarDone.length >= (LESSONS || []).length },
    { id: 'a-ff-all', name: '伪朋友克星', desc: '背完全部伪朋友词', seal: '罠', test: () => { const ffs = WORDS.filter((w) => w.isFalseFriend); return ffs.length > 0 && ffs.every((w) => state.vocabDone.includes(w.id)); } },
    { id: 'a-streak-7', name: '七日不辍', desc: '连续学习 7 天', seal: '七', test: () => (state.streak || 0) >= 7 },
    { id: 'a-exam-n2', name: 'N2 合格线', desc: 'N2 模考达合格线', seal: 'N2', test: () => (state.examBest['n2-mock'] || 0) >= 90 },
    { id: 'a-exam-n1', name: 'N1 合格线', desc: 'N1 模考达合格线', seal: 'N1', test: () => (state.examBest['n1-mock'] || 0) >= 100 }
  ];
  function unlockAchievement(id) {
    if (state.achievements.includes(id)) return null;
    state.achievements.push(id);
    const meta = ACHIEVEMENTS.find((a) => a.id === id);
    save();
    if (meta) celebrate('朱印成就解锁', [meta.name, meta.desc], meta.seal);
    return meta;
  }
  function checkAchievements(silent) {
    let newly = [];
    for (const a of ACHIEVEMENTS) {
      if (state.achievements.includes(a.id)) continue;
      let ok = false;
      try { ok = a.test(); } catch (_) { ok = false; }
      if (ok) {
        state.achievements.push(a.id);
        newly.push(a);
      }
    }
    if (newly.length) {
      save();
      if (!silent) {
        const first = newly[0];
        celebrate('朱印成就解锁', [first.name, first.desc].concat(newly.length > 1 ? ['还有 ' + (newly.length - 1) + ' 枚一同点亮'] : []), first.seal);
      }
    }
    return newly;
  }

  // ---- XP ----
  function addXp(amount, why) {
    if (!amount) return;
    const before = rankIndex(state.xp || 0);
    state.xp = Math.max(0, (state.xp || 0) + amount);
    const after = rankIndex(state.xp);
    save();
    appendStudyLog(why || '获得经验', amount);
    const note = document.getElementById('sideRankNote');
    if (note) note.textContent = why ? ('+' + amount + ' XP · ' + why) : ('+' + amount + ' XP');
    if (after > before) {
      sfxRank();
      appendStudyLog('段位晋升 · ' + RANKS[after].name, 0);
      celebrate('段位晋升', ['恭喜晋升「' + RANKS[after].name + '」', '累计 ' + state.xp + ' XP · 继续稳扎稳打'], RANKS[after].seal);
    }
    checkAchievements(true);
    renderTinyStatus();
  }

  // ---- 每日朱印 · 四选三 ----
  const QUESTS = [
    { key: 'k1', title: '五十音刷题 15 题', desc: '无限刷或逐行精学均可', goal: 15, xp: 30, field: 'kana' },
    { key: 'k2', title: '背 1 组词 / 复习 5 卡', desc: '词书背新词或 SM-2 复习', goal: 5, xp: 40, field: 'vocab' },
    { key: 'k3', title: '学 1 节语法 / 1 次模考', desc: '三步语法课或 JLPT 模拟卷', goal: 1, xp: 50, field: 'grammar' },
    { key: 'k4', title: '分级阅读 / 跟读 3 次', desc: '点读分级阅读句或完成跟读录音', goal: 3, xp: 40, field: 'reading' }
  ];
  function completedQuestCount() {
    return QUESTS.filter((q) => state.quests[q.key]).length;
  }
  function sealDailyQuests() {
    if (state.quests.sealed || completedQuestCount() < 3) return;
    state.quests.sealed = true;
    save();
    setTimeout(() => celebrate('今日三印圆满', ['今日 4 选 3 朱印已集齐', '不用回新手村刷五十音，照样圆满'], '皆'), 380);
  }
  function ensureQuests() {
    const d = new Date().toISOString().slice(0, 10);
    if (!state.quests || state.quests.date !== d) {
      state.quests = { date: d, k1: false, k2: false, k3: false, k4: false, sealed: false };
      state.todayQuestProgress = { kana: 0, vocab: 0, grammar: 0, reading: 0 };
      save();
    }
    const q = state.quests;
    if (q.k4 == null || q.sealed == null || state.todayQuestProgress?.reading == null) {
      if (q.k4 == null) q.k4 = false;
      // 旧版已集齐三印的用户当天已经庆祝过。
      if (q.sealed == null) q.sealed = !!(q.k1 && q.k2 && q.k3);
      state.todayQuestProgress = { kana: 0, vocab: 0, grammar: 0, reading: 0, ...state.todayQuestProgress };
      save();
    }
    sealDailyQuests();
  }
  function bumpQuest(field, n) {
    ensureQuests();
    const prog = state.todayQuestProgress;
    prog[field] = (prog[field] || 0) + (n || 1);
    const q = QUESTS.find((x) => x.field === field);
    if (q && !state.quests[q.key] && prog[field] >= q.goal) {
      state.quests[q.key] = true;
      save();
      sfxSeal();
      addXp(q.xp, '每日任务 · ' + q.title);
      sealDailyQuests();
      renderToday();
    }
    save();
  }

  // ---- 庆祝浮层 ----
  function celebrate(title, lines, seal) {
    const el = $('#celebrateOverlay');
    if (!el) return;
    el.innerHTML = '<div class="celebrate-modal">' +
      '<div class="celebrate-seal">' + esc(seal || '佳') + '</div>' +
      '<h2>' + esc(title) + '</h2>' +
      (lines || []).map((l) => '<p>' + esc(l) + '</p>').join('') +
      '<div class="card-actions" style="justify-content:center"><button class="button primary" data-celebrate-close>收下朱印</button></div>' +
      '</div><div class="petal-layer">' + Array.from({ length: 10 }).map((_, i) => '<span class="petal" style="left:' + (6 + i * 9.2) + '%;animation-delay:' + (i * 0.13).toFixed(2) + 's"></span>').join('') + '</div>';
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    sfxSeal();
  }
  function closeCelebrate() {
    const el = $('#celebrateOverlay');
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    renderAll();
  }

  // ---- 入室引导 ----
  function startOnboardingIfNeeded() {
    ensureQuests();
    if (state.onboarded) return;
    const el = $('#onboardingOverlay');
    if (!el) return;
    el.innerHTML = '<div class="onboarding-modal">' +
      '<button class="onboarding-skip" data-onboard-skip>跳过，直接进书房</button>' +
      '<div class="hanko brand-mark" style="margin-bottom:14px">こと</div>' +
      '<span class="eyebrow">WELCOME · 入室帖</span>' +
      '<h2>欢迎来到 KOTO 和纸书房</h2>' +
      '<p class="section-sub">先告诉我你现在在哪里，我把最该做的那一件事直接递给你。書房=进度、成就与工具中心；朱印=学习成就印章/完成记录。</p>' +
      '<div class="onboarding-paths">' +
      '<button type="button" class="path-option" data-onboard-path="zero"><span class="path-option-body"><span class="path-option-head"><b>🌱 零基础起步</b><i>约 3 分钟</i></span><span class="path-option-desc">从あ行五个元音开始，3 分钟体验第一关</span></span></button>' +
      '<button type="button" class="path-option" data-onboard-path="n2"><span class="path-option-body"><span class="path-option-head"><b>📘 已会五十音 · 目标 N2</b><i>推荐</i></span><span class="path-option-desc">直接进入词书与系统语法，稳步打通 N2</span></span></button>' +
      '<button type="button" class="path-option" data-onboard-path="n1"><span class="path-option-body"><span class="path-option-head"><b>🏆 有 N2 基础 · 冲刺 N1</b><i>进阶</i></span><span class="path-option-desc">直指 N1 高阶词书、社论语法与模拟考场</span></span></button>' +
      '</div></div>';
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  }
  function closeOnboarding() {
    const el = $('#onboardingOverlay');
    if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); }
    state.onboarded = true;
    save();
  }
  function applyOnboardingPath(kind) {
    if (kind === 'zero') {
      state.view = 'kana';
      closeOnboarding();
      renderAll();
      const u = (KANA.units || [])[0];
      if (u) openRoom('kana', u, u.questions);
      return;
    }
    if (kind === 'n2') {
      state.kanaDone = (KANA.units || []).map((u) => u.id);
      state.grammarStage = 'stage1';
      state.view = 'vocab';
      addXp(20, '入室礼');
    } else {
      state.kanaDone = (KANA.units || []).map((u) => u.id);
      state.freeJump = true;
      state.grammarStage = 'stage2';
      state.view = 'grammar';
      addXp(20, '入室礼');
    }
    closeOnboarding();
    save();
    renderAll();
  }

  // ---- 今日主行动推荐 ----
  function nextRecommended() {
    const kanaUnits = KANA.units || [];
    if (state.kanaDone.length === 0 && kanaUnits.length) {
      const u = kanaUnits[0];
      return { kind: 'kana-room', id: u.id, badge: '起步 · 五十音地基', title: u.title, sub: '先认五个元音，再用纯假名小测巩固，全程零生词。', mins: 4, cta: '开始 あ行 3 分钟体验' };
    }
    const due = getDueWords();
    if (due.length >= 3) {
      return { kind: 'review', badge: '复习 · SM-2', title: '先清掉 ' + due.length + ' 张到期复习', sub: '间隔重复的关键就在到期当天，趁热打铁最省力。', mins: Math.max(3, Math.ceil(due.length * 0.6)), cta: '开始到期复习', tab: 'due' };
    }
    const book = BOOKS.find((b) => b.id === state.book) || BOOKS[0];
    if (book) {
      const batch = getNextBatch(book.id, Number(state.batchSize) || 8);
      if (batch.words.length) {
        return { kind: 'vocab-batch', badge: '背词 · ' + book.level, title: '背一组 ' + batch.words.length + ' 个 ' + book.level + ' 高频词', sub: '先逐词精认，再只考刚背的这组词，通过即入复习队列。', mins: 6, cta: '开始背这组词' };
      }
    }
    let gi = -1;
    for (let k = 0; k < LESSONS.length; k++) {
      const cand = LESSONS[k];
      if (!state.grammarDone.includes(cand.id) && isGrammarUnlocked(k)) { gi = k; break; }
    }
    if (gi >= 0) {
      const l = LESSONS[gi];
      return { kind: 'grammar-room', id: l.id, badge: '语法 · ' + l.level, title: l.title, sub: '① 本课生词 → ② 白话公式精讲 → ③ 4 题零超纲巩固。', mins: l.minutes || 8, cta: '开始本节语法课' };
    }
    return { kind: 'endless', badge: '固本 · 无限刷', title: '五十音无限刷保持手感', sub: '把平片假名练成条件反射，随时进考场。', mins: 5, cta: '开始无限刷五十音' };
  }

  function renderTinyStatus() {
    const r = rankInfo();
    const cur = $('#streakCount');
    if (cur) cur.textContent = state.streak || 0;
    const note = $('#sideRankNote');
    if (note) note.textContent = r.cur.name + ' · ' + r.xp + ' XP' + (r.next ? '（距' + r.next.name + ' 还差 ' + r.need + '）' : ' · 已至最高段');
    const voice = $('#voicePill');
    if (voice) voice.classList.toggle('ready', Object.keys(AUDIO_MAP).length > 0);
  }

  // ---- 今日页 ----
  function renderToday() {
    const mount = $('#todayMount');
    if (!mount) return;
    ensureQuests();
    const r = rankInfo();
    const rec = nextRecommended();
    const q = state.quests;
    const prog = state.todayQuestProgress;
    const audioCount = (DATA.audioManifest && DATA.audioManifest.count) || Object.keys(AUDIO_MAP).length;
    const streakDays = Math.min(7, Math.max(0, Number(state.streak) || 0));
    const week = Array.from({ length: 7 }).map((_, i) => {
      const on = i < streakDays;
      return '<span class="day-seal' + (on ? ' on' : '') + '">' + (i + 1) + '</span>';
    }).join('');

    const questRow = (item) => {
      const done = !!q[item.key];
      const cur = Math.min(item.goal, prog[item.field] || 0);
      const pct = Math.round((cur / item.goal) * 100);
      return '<article class="quest-card' + (done ? ' done' : '') + '">' +
        (done ? '<span class="quest-stamp">済</span>' : '') +
        '<strong>' + esc(item.title) + '</strong>' +
        '<small>' + esc(item.desc) + '</small>' +
        '<div class="quest-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="quest-foot"><span>' + cur + ' / ' + item.goal + '</span><b class="quest-xp">+' + item.xp + ' XP</b></div>' +
        '</article>';
    };

    mount.innerHTML = '<div class="today-page">' +
      '<div class="today-status-bar">' +
        '<div class="rank-badge"><span class="rank-seal">' + esc(r.cur.seal) + '</span><div><b>' + esc(r.cur.name) + '</b><small>' + r.xp + ' XP' + (r.next ? ' / ' + r.next.xp : '') + '</small></div></div>' +
        '<div class="xp-track"><i style="width:' + r.pct + '%"></i></div>' +
        '<div class="voice-pill' + (audioCount ? ' ready' : '') + '" id="voicePill"><span class="voice-dot' + (audioCount ? ' ready' : '') + '"></span>' + (audioCount ? '离线七海语音 · ' + audioCount + ' 音就绪' : '浏览器语音模式') + '</div>' +
      '</div>' +

      '<article class="card today-hero">' +
        '<span class="today-kicker">TODAY · ' + esc(rec.badge) + '</span>' +
        '<h2>' + esc(rec.title) + '</h2>' +
        '<p>' + esc(rec.sub) + '</p>' +
        '<div class="today-meta"><span class="meta-chip">约 ' + rec.mins + ' 分钟</span><span class="meta-chip">' + (r.next ? '再 ' + r.need + ' XP 晋升「' + esc(r.next.name) + '」' : '已达最高段位') + '</span></div>' +
        '<button class="button primary today-cta" data-today-cta>' + esc(rec.cta) + ' →</button>' +
      '</article>' +

      cloudEntry('today') +
      '<div class="daily-quests">' +
        '<div class="section-head"><h2 class="section-title">每日朱印 · 任选 3 项即圆满 (' + Math.min(3, completedQuestCount()) + '/3)</h2><span class="section-sub">四选三 · 第四项仍可获得经验</span></div>' +
        '<div class="quest-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(220px,45%)),1fr))">' + QUESTS.map(questRow).join('') + '</div>' +
      '</div>' +

      '<div class="today-bottom-grid">' +
        '<div class="today-shortcuts">' +
          '<button class="shortcut-tile" data-view="kana"><span class="sc-seal">音</span><div><b>五十音</b><small>无限刷 · 前 N 个渐进</small></div></button>' +
          '<button class="shortcut-tile" data-view="vocab"><span class="sc-seal">語</span><div><b>背单词</b><small>N2≈6000 · N1≈10000</small></div></button>' +
          '<button class="shortcut-tile" data-view="grammar"><span class="sc-seal">文</span><div><b>语法考场</b><small>' + LESSONS.length + ' 课 · ' + EXAMS.length + ' 套模考</small></div></button>' +
          '<button class="shortcut-tile" data-view="studio"><span class="sc-seal">書</span><div><b>書房</b><small>段位 · 成就 · 偏好</small></div></button>' +
        '</div>' +
        '<aside class="card week-card"><span class="eyebrow">連続 · 朱印</span><h3>' + (state.streak || 0) + ' 天不辍</h3><div class="week-track">' + week + '</div><p class="section-sub">今天已学 ' + (state.minutes || 0) + ' 分钟 · 累计 ' + (state.questions || 0) + ' 题</p></aside>' +
      '</div>' +
    '</div>';

    renderTinyStatus();
  }

  function handleTodayCta() {
    const rec = nextRecommended();
    if (rec.kind === 'kana-room') {
      const u = (KANA.units || []).find((x) => x.id === rec.id);
      if (u) openRoom('kana', u, u.questions);
      return;
    }
    if (rec.kind === 'review') {
      state.vocabTab = 'due';
      reviewState.flipped = false;
      setView('vocab');
      renderVocab(true);
      return;
    }
    if (rec.kind === 'vocab-batch') { startVocabSession(); return; }
    if (rec.kind === 'grammar-room') {
      const gi = LESSONS.findIndex((l) => l.id === rec.id);
      if (gi >= 0) { openRoom('grammar', LESSONS[gi], LESSONS[gi].questions); return; }
    }
    state.view = 'kana';
    setView('kana');
    startEndlessKana();
  }

  // ---- 書房（段位 + 成就 + 学习遥测 + 道具 + 偏好） ----
  let studioTab = 'rank';

  function renderTelemetryPanel() {
    const { agg, events } = state.telemetry;
    const summary = telemetrySummary(state.telemetry);
    const pct = (ratio) => ratio == null ? '—' : Math.round(ratio * 1000) / 10 + '%';
    const ms = (value) => value == null ? '—' : value + ' ms';
    const bar = (ratio) =>
      `<div class="telemetry-track" aria-hidden="true"><i style="width:${(ratio || 0) * 100}%"></i></div>`;
    const groups = [true, false].map((cue) => {
      const stats = agg.byHasKanjiCue?.[cue];
      return {
        cue, total: stats?.total || 0,
        accuracy: stats?.total ? stats.correct / stats.total : null,
        median: medianRtMs(events.filter((e) => e.hasKanjiCue === cue))
      };
    });
    const scale = Math.max(1, ...groups.map((g) => g.median || 0));
    const comparison = groups.map(({ cue, total, accuracy, median }) => `
      <div class="telemetry-group" data-kanji-cue="${cue}">
        <h4>${cue ? '含汉字题面' : '去汉字防剧透'}</h4>
        <span>${total} 条样本</span>
        <div class="telemetry-reading"><span>正确率</span><strong>${pct(accuracy)}</strong></div>
        ${bar(accuracy)}
        <div class="telemetry-reading"><span>中位反应时</span><strong>${ms(median)}</strong></div>
        ${bar(median / scale)}
      </div>`).join('');
    const rows = KANA_BUCKETS.map(([key, label]) => {
      const stats = agg.byKanaLen[key];
      const error = stats?.total ? (stats.total - stats.correct) / stats.total : null;
      const median = medianRtMs(events.filter((e) => kanaBucket(e.kanaLen) === key));
      return `<tr data-kana-bucket="${key}">
        <th scope="row">${label}</th><td>${stats?.total || 0}</td>
        <td><div class="telemetry-error">${bar(error)}<span>${pct(error)}</span></div></td>
        <td>${ms(median)}</td>
      </tr>`;
    }).join('');

    return `<article class="card telemetry-panel" aria-labelledby="telemetryTitle">
      <header>
        <h2 class="section-title" id="telemetryTitle">研究证据 · N=1 学习遥测</h2>
        <p>单词无限刷与词块自测的个人作答记录，仅随学习进度保存在本地。</p>
      </header>
      <dl class="telemetry-metrics">
        <div><dt>总样本数</dt><dd>${agg.total}</dd></div>
        <div><dt>总体正确率</dt><dd>${pct(summary.accuracy)}</dd></div>
        <div><dt>中位反应时</dt><dd>${ms(summary.medianRtMs)}</dd></div>
        <div><dt>防剧透样本 · 看中选假名</dt><dd>${agg.byMode.mean_kana?.total || 0}</dd></div>
      </dl>
      ${agg.total ? `
        <div class="telemetry-notes">
          <p>累计平均反应时 <strong>${ms(summary.meanRtMs)}</strong>。超过 60 秒的 ${summary.cappedCount} 条记录按 60 秒封顶，计算平均值时略去。</p>
          <p>样本数和比率按历史累计。中位数与导出明细取最近 ${events.length} 条，最多保留 ${TELEMETRY_LIMIT} 条。</p>
        </div>
        <section>
          <h3>RQ1 · 汉字红利对照</h3>
          <p>日语题干或选项出现汉字就计入含汉字组。看中选假名（mean_kana）、纯假名和听音题归入去汉字组。</p>
          <div class="telemetry-compare">${comparison}</div>
          <p>反应时条以两组中较长的中位数为满格。横线表示暂无样本。</p>
        </section>
        <section>
          <h3>假名长度分层</h3>
          <p>按假名字符数近似计拍，小假名单独计数，空格与标点不计。</p>
          <table class="telemetry-lengths" aria-label="各假名长度的错误率与中位反应时">
            <thead><tr><th scope="col">长度</th><th scope="col">样本数</th><th scope="col">错误率</th><th scope="col">中位反应时</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </section>` : `
        <div class="telemetry-empty">
          <h3>从第一题开始</h3>
          <p>还没有作答记录。去「背单词」试试单词无限刷或词块自测，答完一题就能在这里看到结果。</p>
          <button type="button" class="button" data-telemetry-practice>去背单词 →</button>
        </div>`}
      <footer class="telemetry-actions">
        <button type="button" class="button" data-export-telemetry="json">导出 JSON 日志</button>
        <button type="button" class="button" data-export-telemetry="csv">导出 CSV 样本</button>
        <button type="button" class="button" data-clear-telemetry ${agg.total ? '' : 'disabled'}>清空遥测</button>
      </footer>
    </article>`;
  }

  function renderFeedbackPanel() {
    return '<div class="feedback-panel"><article class="card feedback-card">' +
      '<h2>意见反馈</h2>' +
      '<p class="section-sub feedback-row">遇到读音错误、词条问题或有新功能想法？选好分类写下内容，一键提交到 GitHub Issues 或复制发给作者。</p>' +
      '<form id="feedbackForm" class="feedback-form">' +
        '<select name="category" class="feedback-input" aria-label="反馈分类">' +
          '<option value="audio">读音 / 词条勘误</option>' +
          '<option value="feature">功能建议</option>' +
          '<option value="bug">界面 / 兼容问题</option>' +
          '<option value="other">其他反馈</option>' +
        '</select>' +
        '<textarea name="content" class="feedback-input feedback-textarea" rows="4" placeholder="例如：N5「一昨年」读音、某个界面排版、或希望新增的小功能…" required></textarea>' +
        '<div class="feedback-actions">' +
          '<button type="submit" class="button primary">提交到 GitHub Issues</button>' +
          '<button type="button" class="button" data-copy-feedback>复制反馈文本</button>' +
        '</div>' +
      '</form>' +
    '</article></div>';
  }
  function renderStudio() {
    const mount = $('#studioMount');
    if (!mount) return;
    const r = rankInfo();
    const ladder = RANKS.map((rk, i) => '<span class="rank-step' + (i <= r.idx ? ' on' : '') + '">' + esc(rk.name) + '</span>').join('');
    const badges = ACHIEVEMENTS.map((a) => {
      const got = state.achievements.includes(a.id);
      return '<article class="badge-card' + (got ? ' unlocked' : '') + '">' +
        '<span class="badge-seal">' + esc(a.seal) + '</span>' +
        '<div class="badge-body"><b>' + esc(a.name) + '</b><small>' + esc(a.desc) + '</small></div>' +
        '<span class="badge-state">' + (got ? '已解锁' : '未解锁') + '</span></article>';
    }).join('');

    mount.innerHTML = '<div class="studio-page">' +
      '<div class="card rank-showcase">' +
        '<div class="rank-big-seal">' + esc(r.cur.seal) + '</div>' +
        '<div class="rank-show-main">' +
          '<span class="eyebrow">RANK · 段位</span>' +
          '<h2>' + esc(r.cur.name) + '</h2>' +
          '<p class="section-sub">累计 ' + r.xp + ' XP' + (r.next ? ' · 距「' + esc(r.next.name) + '」还差 ' + r.need + ' XP' : ' · 已至最高段') + '</p>' +
          '<div class="xp-track big"><i style="width:' + r.pct + '%"></i></div>' +
          '<div class="rank-ladder">' + ladder + '</div>' +
        '</div>' +
      '</div>' +
      cloudEntry('studio') +
      '<div class="subtabs">' +
        [['rank', '朱印成就 (' + state.achievements.length + '/' + ACHIEVEMENTS.length + ')'], ['telemetry', '研究证据'], ['tools', '案头道具'], ['prefs', '偏好与数据'], ['feedback', '意见反馈']].map(([k, t]) =>
          '<button class="pill ' + (studioTab === k ? 'active' : '') + '" data-studio-tab="' + k + '">' + t + '</button>').join('') +
      '</div>' +
      (studioTab === 'rank' ? '<div class="badge-grid">' + badges + '</div>' : '') +
      (studioTab === 'telemetry' ? renderTelemetryPanel() : '') +
      (studioTab === 'tools' ? '<div id="studioToolsMount"></div>' : '') +
      (studioTab === 'prefs' ? '<div id="studioProfileMount"></div>' : '') +
      (studioTab === 'feedback' ? renderFeedbackPanel() : '') +
      '</div>';
  }

  // ---- JLPT 全真模拟考场 ----
  function startExam(examId) {
    const exam = EXAMS.find((e) => e.id === examId);
    if (!exam) return;
    room = {
      open: true,
      kind: 'exam',
      data: exam,
      step: 1, studyIndex: 0, qIndex: 0, queue: [],
      originalCount: exam.questions.length, firstCorrect: 0,
      answered: false, lastCorrect: false, selected: '',
      star: [], dissect: false, finished: false,
      startedAt: Date.now(),
      exam: { answers: {}, submitted: false, report: null, filter: 'wrong', sectionSubmitted: {}, reviewSection: null }
    };
    const screen = $('#lessonScreen');
    screen.classList.add('open');
    screen.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lesson-open');
    document.body.classList.add('lesson-open');
    $('#lessonUnit').textContent = 'JLPT MOCK · ' + exam.level;
    $('#lessonTitle').textContent = exam.title;
    renderRoom();
  }

  function examAnswerKey(q) {
    return q.type === 'star_order' ? (q.answerOrder || []).join('') : q.answer;
  }

  function examSectionRules(exam) {
    if (Array.isArray(exam.sectionRules) && exam.sectionRules.length) return exam.sectionRules;
    return (exam.sections || []).map((name) => ({ name, maxScore: Math.round((exam.maxScore || 180) / Math.max(1, (exam.sections || []).length)), passScore: 19 }));
  }

  function examScore() {
    const exam = room.data;
    let right = 0, total = 0;
    const bySec = {};
    const rules = examSectionRules(exam);
    rules.forEach((r) => {
      bySec[r.name] = { right: 0, total: 0, maxScore: r.maxScore || 60, passScore: r.passScore || 19 };
    });
    exam.questions.forEach((q, i) => {
      const pts = q.points || 9;
      total += pts;
      bySec[q.section] = bySec[q.section] || { right: 0, total: 0, maxScore: 60, passScore: 19 };
      bySec[q.section].total += pts;
      if (room.exam.answers[i] === examAnswerKey(q)) {
        right += pts;
        bySec[q.section].right += pts;
      }
    });
    const scaled = Math.round((right / Math.max(1, total)) * (exam.maxScore || 180));
    let sectionFail = false;
    Object.values(bySec).forEach((v) => {
      v.scaled = Math.round((v.right / Math.max(1, v.total)) * v.maxScore);
      v.pass = v.scaled >= v.passScore;
      if (!v.pass) sectionFail = true;
    });
    const totalPass = scaled >= (exam.passScore || 90);
    const pass = totalPass && !sectionFail;
    return { raw: right, total, scaled, bySec, totalPass, sectionFail, pass };
  }

  function examSectionScore(section) {
    const exam = room.data;
    const rule = examSectionRules(exam).find((r) => r.name === section) || { maxScore: 60, passScore: 19 };
    let right = 0, total = 0;
    exam.questions.forEach((q, i) => {
      if (q.section !== section) return;
      const pts = q.points || 9;
      total += pts;
      if (room.exam.answers[i] === examAnswerKey(q)) right += pts;
    });
    const scaled = Math.round((right / Math.max(1, total)) * rule.maxScore);
    return { right, total, scaled, maxScore: rule.maxScore, passScore: rule.passScore, pass: scaled >= rule.passScore };
  }

  function examPromptHtml(q) {
    return q.promptRubyHtml ? rubyOnlyHtml(q.promptRubyHtml) : esc(q.prompt);
  }

  function renderExamReviewRow(q, i, showSection) {
    const chosen = room.exam.answers[i];
    const ok = chosen === examAnswerKey(q);
    const expected = q.type === 'star_order' ? (q.answerOrder || []).join(' → ') : q.answer;
    const label = (showSection ? ' · ' + q.section : '') +
      (q.subType ? (showSection ? ' / ' : ' · ') + q.subType : '');
    return '<div class="exam-review-row ' + (ok ? 'ok' : 'no') + '">' +
      '<b>Q' + (i + 1) + esc(label) + '</b>' +
      '<p class="exam-prompt-text">' + examPromptHtml(q) + '</p>' +
      (q.listeningScript ? '<details class="exam-script-fold"><summary>查看听力原文</summary><p class="exam-script-body">' + esc(q.listeningScript) + '</p></details>' : '') +
      '<p class="section-sub">你的答案：' + esc(chosen || '未作答') + ' ｜ 正确答案：' + esc(expected) + '</p>' +
      (q.completeSentence ? '<p class="section-sub" lang="ja">' + rubyOnlyHtml(q.completeSentence) + '</p>' : '') +
      (q.note ? '<p class="section-sub">考点：' + esc(q.note) + '</p>' : '') +
      (q.translation ? '<p class="section-sub">译文：' + esc(q.translation) + '</p>' : '') +
      (q.passageTranslation ? '<details class="exam-script-fold"><summary>查看阅读译文</summary>' +
        '<p class="exam-script-body">' + esc(q.questionZh) + '\n\n' + esc(q.passageTranslation) + '</p></details>' : '') +
      '</div>';
  }

  function renderExamSectionReview(section) {
    const score = examSectionScore(section);
    const rows = room.data.questions.map((q, i) =>
      q.section === section ? renderExamReviewRow(q, i, false) : '').join('');
    const next = (room.data.sections || []).find((s) => !room.exam.sectionSubmitted[s]);
    return '<div class="exam-report"><div class="card exam-report-card">' +
      '<div class="exam-verdict ' + (score.pass ? 'pass' : 'fail') + '">' + (score.pass ? '本部分达标' : '未过单科线') + '</div>' +
      '<h2 class="exam-score-big">' + score.right + ' <small>/ ' + score.total + '</small></h2>' +
      '<p class="section-sub">' + esc(section) + ' · 单科合格线 ' + score.passScore + ' / ' + score.maxScore + ' · 答案已锁定</p></div>' +
      '<div class="card"><h3>本部分逐题解析</h3><div class="exam-review-list">' + rows + '</div></div>' +
      '<div class="card-actions" style="justify-content:center">' +
      (next ? '<button class="button primary" data-exam-next-section>继续下一部分 →</button>' : '') +
      '<button class="button" data-exam-submit>整卷交卷</button></div></div>';
  }

  function renderExamStage() {
    const exam = room.data;
    if (room.exam.submitted && room.exam.report) return renderExamReport();
    if (room.exam.reviewSection) return renderExamSectionReview(room.exam.reviewSection);
    const i = room.qIndex;
    const q = exam.questions[i];
    const ans = room.exam.answers[i];
    const secIdx = exam.sections.indexOf(q.section);
    const sectionLocked = !!room.exam.sectionSubmitted[q.section];
    const picked = ans !== undefined;
    const isListening = q.section === '聴解' || !!q.listeningScript;
    const hideAudioInQuiz = q.subType === '漢字読み' || q.subType === '表記';
    const promptZhMap = {
      '漢字読み': '选出【　】内汉字的正确读音',
      '表記': '选出【　】内假名对应的正确汉字写法',
      '語形成': '选出最合适填入（ ）的词缀/构词成分',
      '文脈規定': '根据上下文选出最合适的词汇',
      '言い換え類義': '选出与【　】内词语意思最相近的一项',
      '用法': '选出该词用法最自然正确的一项句子',
      '文の文法1': '选出最合适填入（ ）的语法表达',
      '文の文法2(★)': '将四个词块重新排序组成通顺句子，选出 ★ 位置应填的词块',
      '文章の文法': '结合上下文段落逻辑，选出（ ）内最合适的接续或表达'
    };
    const promptZh = promptZhMap[q.subType] || '';
    let body = '';

    if (q.passage) {
      const illustration = q.illustration && exam.resources?.find((resource) => resource.file === q.illustration);
      body += '<div class="exam-passage">' + (q.passageRubyHtml || esc(q.passage)) +
        (illustration ? '<img class="exam-illustration" src="./data/' + encodeURIComponent(illustration.file) +
          '" alt="' + esc(illustration.alt) + '">' : '') + '</div>';
    }

    if (isListening && (q.audio || q.listeningScript)) {
      const playText = q.audio || q.listeningScript;
      body += '<div class="exam-audio-box">' +
        '<button class="button primary exam-play-btn" data-speak="' + esc(playText) + '">🔊 播放听力录音</button>' +
        '<span class="section-sub">先听录音再作答 · 贴近 JLPT 聴解流程</span>' +
        '<details class="exam-script-fold"><summary>查看听力原文（练习参考）</summary><p class="exam-script-body">' + esc(q.listeningScript || playText) + '</p></details>' +
      '</div>';
    }

    if (q.type === 'star_order') {
      const slots = room.star || [];
      const tokenHtml = (token) => q.tokenRuby?.[token] ? rubyOnlyHtml(q.tokenRuby[token]) : esc(token);
      body += (q.rubyPrefix || q.prefix ? '<div class="star-prefix">' + (q.rubyPrefix || esc(q.prefix)) + '</div>' : '') +
        '<div class="star-board">' + [0, 1, 2, 3].map((k) =>
          '<button class="star-slot ' + (k === q.starIndex ? 'starred' : '') + '" data-exam-slot="' + k + '" ' + (sectionLocked ? 'disabled' : '') + '>' +
          (k === q.starIndex ? '<span class="star-marker">★</span>' : '') + (slots[k] ? tokenHtml(slots[k]) : '点击词块') + '</button>').join('') + '</div>' +
        (q.rubySuffix || q.suffix ? '<div class="star-suffix">' + (q.rubySuffix || esc(q.suffix)) + '</div>' : '') +
        '<div class="token-row">' + (q.tokens || []).map((t) =>
          '<button class="token" data-exam-token="' + esc(t) + '" ' + (slots.includes(t) || sectionLocked ? 'disabled' : '') + '>' + tokenHtml(t) + '</button>').join('') + '</div>' +
        '<div class="card-actions"><button class="button" data-exam-clear ' + (sectionLocked ? 'disabled' : '') + '>清空重排</button><button class="button primary" data-exam-confirm ' + (slots.length < 4 || sectionLocked ? 'disabled' : '') + '>确定本题</button></div>';
      if (picked) body += '<p class="section-sub">已保存本题排序：' + esc(ans) + '</p>';
    } else {
      if (q.type === 'cloze') {
        body += '<div class="cloze-sentence">' + (q.rubyBefore || esc(q.sentenceBefore || '')) +
          ' <span class="blank">' + (picked ? esc(ans) : '＿＿') + '</span> ' +
          (q.rubyAfter || esc(q.sentenceAfter || '')) + '</div>';
      } else if (q.type === 'dissect') {
        body += '<div class="dissect-passage ' + (room.dissect ? 'analyzed' : '') + '">' +
          (q.segments || []).map((s) => '<span class="dissect-seg" data-role="' + esc(s.role || 'plain') + '">' +
            (room.dissect && s.tag ? '<span class="seg-tag">' + esc(s.tag) + '</span>' : '') +
            (room.dissect && s.ruby ? s.ruby : esc(s.text)) + '</span>').join('') + '</div>' +
          '<button class="button" data-exam-dissect>' + (room.dissect ? '收起结构' : '解剖主干结构') + '</button>';
      }
      body += '<div class="choices">' + (q.choices || []).map((c, k) =>
        '<button class="choice-button ' + (picked && c === ans ? 'selected' : '') + '" data-exam-choice="' + esc(c) + '" ' + (sectionLocked ? 'disabled' : '') + '>' +
        '<span class="choice-key">' + String.fromCharCode(65 + k) + '</span><span>' + esc(c) + '</span></button>').join('') + '</div>';
    }

    return '<div class="exam-room">' +
      '<div class="exam-hud">' +
        '<span class="exam-sec-tag">' + esc(q.section || '') + '</span>' +
        '<span class="exam-idx">Q ' + (i + 1) + ' / ' + exam.questions.length + '</span>' +
        '<span class="exam-timer" id="examTimer">' + Math.max(0, (exam.durationMinutes || 20) - Math.floor((Date.now() - room.startedAt) / 60000)) + ' 分钟</span>' +
        '<button class="button" data-exam-section-submit ' + (sectionLocked ? 'disabled' : '') + '>提交本部分并查看解析</button>' +
        '<button class="button primary" data-exam-submit>整卷交卷</button>' +
      '</div>' +
      '<div class="exam-section-nav">' + (exam.sections || []).map((s) => '<button class="pill ' + (s === q.section ? 'active' : '') + '" data-exam-section="' + esc(s) + '">' + esc(s) + (room.exam.sectionSubmitted[s] ? ' ✓' : '') + '</button>').join('') + '</div>' +
      '<div class="exam-sheet">' + exam.questions.map((qq, k) =>
        '<button class="exam-dot' + (k === i ? ' cur' : '') + (room.exam.answers[k] !== undefined ? ' done' : '') + '" data-exam-jump="' + k + '">' + (k + 1) + '</button>').join('') + '</div>' +
      '<article class="card exam-sheet-card">' +
        '<div class="endless-badges"><span class="script-badge ' + (secIdx % 2 ? 'kata' : 'hira') + '">' + esc(q.section) + '</span>' +
        (q.subType ? '<span class="exam-sub-badge">' + esc(q.subType) + '</span>' : '') +
        '<span class="exam-pts-badge">' + (q.points || 5) + ' 分</span></div>' +
        '<h2 class="endless-prompt exam-prompt-text">' + examPromptHtml(q) + '</h2>' +
        (promptZh ? '<p class="section-sub" style="margin-top:-6px">中文指令：' + esc(promptZh) + '</p>' : '') +
        (!isListening && !hideAudioInQuiz && q.audio ? '<div class="quiz-audio-actions" style="justify-content:center"><button class="button" data-speak="' + esc(q.audio) + '">🔊 朗读原句</button></div>' : '') +
        body +
      '</article>' +
      '<div class="card-actions" style="justify-content:center">' +
        '<button class="button" data-exam-prev ' + (i === 0 ? 'disabled' : '') + '>← 上一题</button>' +
        '<button class="button" data-exam-next ' + (i >= exam.questions.length - 1 ? 'disabled' : '') + '>下一题 →</button>' +
      '</div>' +
    '</div>';
  }

  function renderExamReport() {
    const exam = room.data;
    const rep = room.exam.report;
    const pass = rep.pass !== undefined ? rep.pass : (rep.scaled >= (exam.passScore || 90));
    const verdictText = pass ? '合 格' : (rep.totalPass && rep.sectionFail ? '单科未达标' : '要 復 習');
    const secRows = Object.entries(rep.bySec).map(([sec, v]) =>
      '<div class="exam-sec-row"><span>' + esc(sec) + '</span>' +
      '<div class="quest-bar"><i style="width:' + Math.round((v.right / Math.max(1, v.total)) * 100) + '%"></i></div>' +
      '<b>' + v.right + ' / ' + v.total + '</b>' +
      '<small class="exam-sec-status ' + (v.pass ? 'pass' : 'fail') + '">最低线 ' + v.passScore + ' · ' + (v.pass ? '达标' : '未达标') + '</small></div>').join('');
    const filter = room.exam.filter || 'wrong';
    const list = exam.questions.map((q, i) =>
      filter === 'all' || room.exam.answers[i] !== examAnswerKey(q) ? renderExamReviewRow(q, i, true) : ''
    ).join('') || '<p class="section-sub">全部答对，无需复盘。</p>';

    return '<div class="exam-report">' +
      '<div class="card exam-report-card">' +
        '<div class="exam-verdict ' + (pass ? 'pass' : 'fail') + '">' + verdictText + '</div>' +
        '<h2 class="exam-score-big">' + rep.scaled + ' <small>/ ' + (exam.maxScore || 180) + '</small></h2>' +
        '<p class="section-sub">' + esc(exam.title) + ' · 总分线 ' + (exam.passScore || 90) + ' · 历史最高 ' + (state.examBest[exam.id] || 0) + (rep.totalPass && rep.sectionFail ? ' · 总分已够但有单科低于基准线' : '') + '</p>' +
        '<div class="exam-sec-grid">' + secRows + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="section-head"><h3>逐题复盘</h3><div class="segmented">' +
          '<button class="' + (filter === 'wrong' ? 'active' : '') + '" data-exam-filter="wrong">只看错题</button>' +
          '<button class="' + (filter === 'all' ? 'active' : '') + '" data-exam-filter="all">全部</button></div></div>' +
        '<div class="exam-review-list">' + list + '</div>' +
      '</div>' +
      '<div class="card-actions" style="justify-content:center"><button class="button primary" data-close-room>返回书房</button></div>' +
    '</div>';
  }

  function submitExam() {
    const rep = examScore();
    room.exam.submitted = true;
    room.exam.report = rep;
    const exam = room.data;
    if (rep.scaled > (state.examBest[exam.id] || 0)) state.examBest[exam.id] = rep.scaled;
    touchStudyDay(Math.max(1, Math.round((Date.now() - room.startedAt) / 60000)));
    save();
    bumpQuest('grammar', 1);
    addXp(rep.pass ? 90 : 40, exam.level + ' 模拟考');
    checkAchievements(true);
    sfxSeal();
    renderRoom();
  }

  function submitExamSection(section) {
    if (!section || room.exam.sectionSubmitted[section]) return;
    room.exam.sectionSubmitted[section] = true;
    room.exam.reviewSection = section;
    save();
    renderRoom();
  }

  // ---- 完成房间时的任务/经验钩子 ----
  function onRoomFinished() {
    if (room.kind === 'kana') { bumpQuest('kana', 5); addXp(25, '通关五十音'); }
    else if (room.kind === 'vocab') { bumpQuest('vocab', 5); addXp(35, '背完一组词'); }
    else if (room.kind === 'grammar') { bumpQuest('grammar', 1); addXp(45, '完成语法课'); }
    else if (room.kind === 'mini') { addXp(15, '随堂小测'); }
    checkAchievements(true);
    renderToday();
  }

  // ---- KOTO 4.0 交互绑定（独立监听，不干扰既有课堂事件） ----
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, label');
    if (!t) return;

    if (t.hasAttribute('data-today-cta')) { handleTodayCta(); return; }
    if (t.hasAttribute('data-celebrate-close')) { closeCelebrate(); return; }
    if (t.dataset.onboardSkip !== undefined || t.hasAttribute('data-onboard-skip')) { closeOnboarding(); renderAll(); return; }
    if (t.dataset.onboardPath) { applyOnboardingPath(t.dataset.onboardPath); return; }
    if (t.dataset.studioTab) { studioTab = t.dataset.studioTab; renderStudio(); if (studioTab === 'tools') renderTools(); if (studioTab === 'prefs') renderProfile(); return; }
    if (t.hasAttribute('data-telemetry-practice')) {
      state.vocabTab = 'books';
      setView('vocab');
      renderVocab();
      return;
    }
    if (t.dataset.exportTelemetry) { exportTelemetry(t.dataset.exportTelemetry); return; }
    if (t.hasAttribute('data-clear-telemetry')) {
      if (confirm('确定清空全部遥测样本和累计统计吗？清空后无法恢复。学习进度、SM-2 复习、已斩词库和成就都会保留。')) {
        state.telemetry = emptyTelemetry();
        save();
        renderStudio();
        toast('学习遥测已清空');
      }
      return;
    }
    if (t.dataset.startExam) { startExam(t.dataset.startExam); return; }
    if (t.dataset.replayOnboard !== undefined) { state.onboarded = false; save(); startOnboardingIfNeeded(); return; }
    if (t.hasAttribute('data-copy-feedback')) {
      const form = $('#feedbackForm');
      const content = String(form?.elements?.content?.value || '').trim();
      const catEl = form?.elements?.category;
      const catLabel = catEl?.options?.[catEl.selectedIndex]?.text || '意见反馈';
      if (!content) { toast('请先写下反馈内容'); return; }
      const text = `[KOTO v${APP_VERSION} · ${catLabel}]\n${content}`;
      navigator.clipboard?.writeText?.(text)
        .then(() => toast('反馈文本已复制，可直接发给作者'))
        .catch(() => toast('复制失败，请手动复制文本框内容'));
      return;
    }

    if (!room.open || room.kind !== 'exam') return;
    const exam = room.data;

    if (t.dataset.examSection !== undefined) {
      const section = t.dataset.examSection;
      const first = exam.questions.findIndex((q) => q.section === section);
      if (first >= 0) { room.qIndex = first; room.exam.reviewSection = room.exam.sectionSubmitted[section] ? section : null; room.dissect = false; room.star = []; renderRoom(); }
      return;
    }
    if (t.hasAttribute('data-exam-next-section')) {
      const next = (exam.sections || []).find((s) => !room.exam.sectionSubmitted[s]);
      if (next) {
        const first = exam.questions.findIndex((q) => q.section === next);
        room.qIndex = first >= 0 ? first : room.qIndex;
        room.exam.reviewSection = null;
        room.dissect = false; room.star = []; renderRoom();
      }
      return;
    }
    if (t.hasAttribute('data-exam-section-submit')) { submitExamSection(exam.questions[room.qIndex].section); return; }
    if (t.dataset.examJump !== undefined) { room.qIndex = Number(t.dataset.examJump); room.dissect = false; room.star = []; renderRoom(); return; }
    if (t.hasAttribute('data-exam-prev')) { if (room.qIndex > 0) { room.qIndex--; room.dissect = false; room.star = []; renderRoom(); } return; }
    if (t.hasAttribute('data-exam-next')) { if (room.qIndex < exam.questions.length - 1) { room.qIndex++; room.dissect = false; room.star = []; renderRoom(); } return; }
    if (t.hasAttribute('data-exam-dissect')) { room.dissect = !room.dissect; renderRoom(); return; }
    if (t.hasAttribute('data-exam-submit')) { submitExam(); return; }
    if (t.dataset.examFilter) { room.exam.filter = t.dataset.examFilter; renderRoom(); return; }

    if (t.dataset.examChoice !== undefined) {
      if (room.exam.sectionSubmitted[exam.questions[room.qIndex].section]) return;
      room.exam.answers[room.qIndex] = t.dataset.examChoice;
      save();
      if (room.qIndex < exam.questions.length - 1) room.qIndex++;
      room.dissect = false; room.star = [];
      renderRoom();
      return;
    }
    if (t.dataset.examToken !== undefined) {
      if (room.exam.sectionSubmitted[exam.questions[room.qIndex].section]) return;
      room.star = room.star || [];
      if (!room.star.includes(t.dataset.examToken) && room.star.length < 4) { room.star.push(t.dataset.examToken); renderRoom(); }
      return;
    }
    if (t.dataset.examSlot !== undefined) {
      if (room.exam.sectionSubmitted[exam.questions[room.qIndex].section]) return;
      const k = Number(t.dataset.examSlot);
      if (room.star && room.star[k]) { room.star.splice(k, 1); renderRoom(); }
      return;
    }
    if (t.hasAttribute('data-exam-clear')) { room.star = []; renderRoom(); return; }
    if (t.hasAttribute('data-exam-confirm')) {
      if (room.exam.sectionSubmitted[exam.questions[room.qIndex].section]) return;
      const q = exam.questions[room.qIndex];
      room.exam.answers[room.qIndex] = (room.star || []).join('');
      save();
      if (room.qIndex < exam.questions.length - 1) room.qIndex++;
      room.star = [];
      renderRoom();
      return;
    }
  });

  document.addEventListener('submit', (e) => {
    if (!e.target || e.target.id !== 'feedbackForm') return;
    e.preventDefault();
    const fd = new FormData(e.target);
    const content = String(fd.get('content') || '').trim();
    if (!content) return;
    const cat = String(fd.get('category') || 'other');
    const catNames = { audio: '读音/词条勘误', feature: '功能建议', bug: '界面/兼容问题', other: '其他反馈' };
    const catLabel = catNames[cat] || '意见反馈';
    saveFeedbackItem({ feedbackId: 'fb-' + Date.now(), time: new Date().toISOString(), source: '用户', category: cat, rawSummary: content, requestedChange: content, status: '已提交', version: 'KOTO ' + APP_VERSION });
    const title = encodeURIComponent(`[${catLabel}] ${content.slice(0, 36)}`);
    const body = encodeURIComponent(`**版本**：KOTO v${APP_VERSION} (build ${APP_BUILD})\n**分类**：${catLabel}\n\n**反馈内容**：\n${content}\n`);
    const url = `https://github.com/achange-e/koto/issues/new?title=${title}&body=${body}`;
    if (window.chrome?.webview) {
      try { window.chrome.webview.postMessage('OPEN_URL:' + url); } catch (_) {}
    } else if (typeof window.AndroidShell?.openExternal === 'function') {
      try { window.AndroidShell.openExternal(url); } catch (_) { window.open(url, '_blank', 'noopener'); }
    } else {
      window.open(url, '_blank', 'noopener');
    }
    e.target.reset();
    e.target.reset();
  });
  setInterval(() => {
    if (!room.open || room.kind !== 'exam' || room.exam?.submitted) return;
    const el = document.getElementById('examTimer');
    if (!el) return;
    const left = Math.max(0, (room.data.durationMinutes || 15) - Math.floor((Date.now() - room.startedAt) / 60000));
    el.textContent = left + ' 分钟';
    if (left === 0) submitExam();
  }, 1000);


  // ---- JLPT 考场入口（追加在语法页底部） ----
  function renderExams() {
    const mount = $('#grammarMount');
    if (!mount) return;
    const page = mount.querySelector('.grammar-page');
    if (!page || page.querySelector('.exam-grid')) return;
    const cards = EXAMS.map((ex) => {
      const best = state.examBest[ex.id] || 0;
      const pass = best >= (ex.passScore || 90);
      const rules = examSectionRules(ex);
      const thresholds = rules.map((r) => r.passScore);
      const secLine = thresholds.every((score) => score === thresholds[0])
        ? '各科 ≥ ' + thresholds[0] + ' 分' : '单科 ≥ ' + thresholds.join(' / ');
      return '<article class="exam-card ' + esc(ex.accent || 'matsu') + '">' +
        '<div class="exam-card-head"><span class="level-tag">' + esc(ex.level) + '</span>' +
        (best ? '<span class="exam-best' + (pass ? ' pass' : '') + '">最高 ' + best + ' 分</span>' : '<span class="exam-best">未考</span>') + '</div>' +
        '<h3>' + esc(ex.title) + '</h3>' +
        '<p class="section-sub">' + esc(ex.subtitle) + '</p>' +
        '<div class="exam-meta"><span class="meta-chip">' + (ex.questions || []).length + ' 题</span>' +
        '<span class="meta-chip">' + (ex.durationMinutes || 20) + ' 分钟</span>' +
        '<span class="meta-chip">总分线 ' + (ex.passScore || 90) + ' / ' + (ex.maxScore || 180) + '</span>' +
        '<span class="meta-chip">' + secLine + '</span></div>' +
        '<div class="exam-sec-tags">' + rules.map((r) => '<span>' + esc(r.name) + ' · ' + r.maxScore + '分</span>').join('') + '</div>' +
        '<button class="button primary" data-start-exam="' + esc(ex.id) + '">进入模拟考场 →</button>' +
        '</article>';
    }).join('');
    page.insertAdjacentHTML('beforeend',
      '<div class="section-head" style="margin-top:26px"><h2 class="section-title">JLPT 全真模拟考场</h2></div>' +
      '<div class="exam-grid">' + cards + '</div>');
  }

  function initDesktopBridge() {
    if (!(window.chrome && window.chrome.webview)) return;
    try {
      window.chrome.webview.addEventListener('message', (ev) => {
        const msg = typeof ev.data === 'string' ? ev.data : '';
        if (msg.startsWith('TTS_OK:') || msg.startsWith('TTS_ERR:')) {
          const request = pendingTtsRequest;
          const sep = msg.indexOf('|');
          if (!request || sep < 0 || Number(msg.slice(msg.indexOf(':') + 1, sep)) !== request.id) return;
          pendingTtsRequest = null;
          if (msg.startsWith('TTS_OK:')) {
            const url = msg.slice(sep + 1);
            DYNAMIC_AUDIO_MAP[request.rawKana] = url;
            playTtsAudio(url, request);
          } else fallbackSpeech(request);
          return;
        }
        if (msg.startsWith('PROGRESS:')) {
          const migrateTelemetry = desktopProgressPending && localTelemetryMissing && !state.telemetry.agg.total;
          desktopProgressPending = false;
          try {
            const remote = JSON.parse(msg.slice(9));
            if (remote && typeof remote === 'object') {
              const rXp = Number(remote.xp) || 0;
              const rQ = Number(remote.questions) || 0;
              const lXp = Number(state.xp) || 0;
              const lQ = Number(state.questions) || 0;
              const incomingSlainWords = normalizeSlainWords(remote.slainWords ?? state.slainWords);
              if (rXp > lXp || rQ > lQ || (!state.onboarded && (remote.onboarded || Object.keys(incomingSlainWords).length))) {
                state = {
                  ...DEFAULTS,
                  ...migrateSpeechRate(remote),
                  kanaDone: Array.isArray(remote.kanaDone) ? remote.kanaDone : [],
                  grammarDone: Array.isArray(remote.grammarDone) ? remote.grammarDone : [],
                  vocabDone: Array.isArray(remote.vocabDone) ? remote.vocabDone : [],
                  telemetry: remote.telemetry == null ? state.telemetry : normalizeTelemetry(remote.telemetry),
                  slainWords: incomingSlainWords,
                  srs: remote.srs && typeof remote.srs === 'object' ? { ...remote.srs } : {},
                  kanaStats: remote.kanaStats && typeof remote.kanaStats === 'object' ? { ...remote.kanaStats } : {},
                  bestCombo: Number(remote.bestCombo) || 0
                };
                currentView = VIEWS.includes(state.view) ? state.view : 'today';
                if (state.onboarded) {
                  const ob = $('#onboardingOverlay');
                  if (ob) { ob.classList.remove('open'); ob.setAttribute('aria-hidden', 'true'); }
                }
                renderAll();
                toast('已加载本地存档 · ' + (state.xp || 0) + ' XP');
                return;
              }
              // 进度相同或本地领先时仍沿用本地进度，给缺字段的旧档补齐桌面偏好与遥测。
              // 用户主动清空后的空结构有版本号，不能被旧副本恢复。
              if (migrateTelemetry && remote.telemetry) {
                state.telemetry = normalizeTelemetry(remote.telemetry);
                if (studioTab === 'telemetry') renderStudio();
              }
              if (localSpeechRateMissing && remote.speechRate != null) {
                setSpeechRate(migrateSpeechRate(remote).speechRate);
                return;
              }
            }
            save();
          } catch (_) {}
          return;
        }
        if (msg.startsWith('FEEDBACKS:')) {
          try { const arr = JSON.parse(msg.slice(10)); if (Array.isArray(arr)) { feedbackItems = arr; localStorage.setItem(FEEDBACK_KEY, JSON.stringify(arr)); renderStudio(); } } catch (_) {}
          return;
        }
        if (msg.startsWith('LOGS:')) {
          try {
            const arr = JSON.parse(msg.slice(5));
            if (Array.isArray(arr) && arr.length) {
              studyLogs = arr;
              try { localStorage.setItem(LOG_KEY, JSON.stringify(studyLogs)); } catch (_) {}
              renderProfile();
            }
          } catch (_) {}
        }
      });
      window.chrome.webview.postMessage('LOAD');
      window.chrome.webview.postMessage('GET_LOGS');
      window.chrome.webview.postMessage('GET_FEEDBACK');
    } catch (_) { desktopProgressPending = false; }
  }

  // ---- 联网检查客户端更新（离线静默跳过，不收集任何数据） ----
  const APP_VERSION = '4.2.7';
  const APP_BUILD = 427;
  const UPDATE_MANIFEST_URL = 'https://achange-e.github.io/koto/version.json';
  const UPDATE_DISMISS_KEY = 'koto_dismissed_update_build';
  let updateChecking = false;

  function detectClientPlatform() {
    if (window.AndroidShell || window.AndroidRecorder || window.AndroidTTS) return 'android';
    if (window.chrome && window.chrome.webview) return 'windows';
    return 'web';
  }

  function getLocalAppBuild() {
    try {
      const code = Number(window.AndroidShell?.getVersionCode?.());
      if (Number.isFinite(code) && code > 0) return code;
    } catch (_) {}
    return APP_BUILD;
  }

  function openExternalUrl(url) {
    const clean = String(url || '').trim();
    if (!/^https?:\/\//i.test(clean)) return;
    try {
      if (typeof window.AndroidShell?.openExternal === 'function') {
        window.AndroidShell.openExternal(clean);
        return;
      }
      if (window.chrome && window.chrome.webview) {
        window.chrome.webview.postMessage('OPEN_URL:' + clean);
        return;
      }
      window.open(clean, '_blank', 'noopener,noreferrer');
    } catch (_) {
      try { window.open(clean, '_blank', 'noopener,noreferrer'); } catch (__) {}
    }
  }

  function removeUpdateBanner() {
    const old = $('#kotoUpdateBanner');
    if (old) old.remove();
  }

  let pwaSwReg = null;
  let pwaReloading = false;

  async function applyPwaUpdate() {
    if (pwaReloading) return;
    pwaReloading = true;
    toast('正在切换到最新版本…');
    try {
      const reg = pwaSwReg || (await navigator.serviceWorker?.getRegistration?.('./'));
      if (reg && reg.waiting) {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          location.reload();
        }, { once: true });
        reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        setTimeout(() => location.reload(), 1500);
        return;
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith('koto-app-')).map((k) => caches.delete(k)));
      }
    } catch (_) {}
    location.reload();
  }

  function renderUpdateBanner(info) {
    const wrap = $('.content-wrap');
    if (!wrap || !info) return;
    removeUpdateBanner();
    const isPwa = info.mode === 'pwa';
    const banner = document.createElement('aside');
    banner.id = 'kotoUpdateBanner';
    banner.className = 'update-banner';
    banner.setAttribute('role', 'status');
    const title = isPwa
      ? (info.version ? 'KOTO v' + esc(info.version) + ' 新版本已就绪' : 'KOTO 新版本已就绪')
      : ('KOTO v' + esc(info.version) + ' 已发布' + (info.size ? ' · ' + esc(info.size) : ''));
    const note = info.notes || (isPwa ? '点击立即刷新即可生效，学习记录与已缓存音频均不受影响。' : '');
    banner.innerHTML =
      '<div class="update-banner-main">' +
        '<div class="update-banner-head">' +
          '<span class="update-banner-tag">新版本</span>' +
          '<strong>' + title + '</strong>' +
        '</div>' +
        (note ? '<p class="update-banner-note">' + esc(note) + '</p>' : '') +
      '</div>' +
      '<div class="update-banner-actions">' +
        (isPwa
          ? '<button type="button" class="button primary" data-update-reload>立即刷新更新</button>'
          : ((info.url ? '<button type="button" class="button primary" data-update-download>下载新版</button>' : '') +
             (info.page ? '<button type="button" class="button" data-update-page>打开下载页</button>' : ''))) +
        '<button type="button" class="text-button update-banner-dismiss" data-update-dismiss>' + (isPwa ? '稍后' : '暂不提醒') + '</button>' +
      '</div>';
    banner.querySelector('[data-update-reload]')?.addEventListener('click', () => applyPwaUpdate());
    banner.querySelector('[data-update-download]')?.addEventListener('click', () => openExternalUrl(info.url));
    banner.querySelector('[data-update-page]')?.addEventListener('click', () => openExternalUrl(info.page));
    banner.querySelector('[data-update-dismiss]')?.addEventListener('click', () => {
      if (!isPwa && info.build) {
        try { localStorage.setItem(UPDATE_DISMISS_KEY, String(info.build)); } catch (_) {}
      }
      removeUpdateBanner();
    });
    wrap.prepend(banner);
  }

  async function checkAppUpdate(manual = false) {
    if (updateChecking) return;
    const platform = detectClientPlatform();
    updateChecking = true;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 5000) : null;
    try {
      if (platform === 'web' && pwaSwReg) {
        try { await pwaSwReg.update(); } catch (_) {}
        if (pwaSwReg.waiting) {
          renderUpdateBanner({ mode: 'pwa' });
          if (manual) toast('发现新版本，点击顶部「立即刷新更新」即可生效');
          return;
        }
      }
      const res = await fetch(UPDATE_MANIFEST_URL + '?t=' + Date.now(), {
        cache: 'no-store',
        signal: controller ? controller.signal : undefined
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const manifest = await res.json();
      const target = (platform === 'android' ? manifest.android : platform === 'windows' ? manifest.windows : null) || manifest;
      const remoteBuild = Number(target.build || manifest.build) || 0;
      const remoteVersion = String(target.version || manifest.version || APP_VERSION);
      const localBuild = getLocalAppBuild();
      if (remoteBuild > localBuild) {
        let dismissed = 0;
        try { dismissed = Number(localStorage.getItem(UPDATE_DISMISS_KEY)) || 0; } catch (_) {}
        if (manual || dismissed < remoteBuild) {
          if (platform === 'web') {
            renderUpdateBanner({
              mode: 'pwa',
              version: remoteVersion,
              build: remoteBuild,
              notes: manifest.notes || ''
            });
          } else {
            renderUpdateBanner({
              version: remoteVersion,
              build: remoteBuild,
              size: target.size || '',
              notes: target.notes || manifest.notes || '',
              url: target.url || manifest.url || 'https://achange-e.github.io/koto/',
              page: target.page || manifest.page || 'https://achange-e.github.io/koto/'
            });
          }
          if (manual) toast('发现新版本 KOTO v' + remoteVersion);
        }
      } else if (manual) {
        removeUpdateBanner();
        toast('当前已是最新版本 v' + APP_VERSION + ' (build ' + localBuild + ')');
      }
    } catch (_) {
      if (manual) toast('检查更新失败，请确认网络已连接后重试');
    } finally {
      if (timer) clearTimeout(timer);
      updateChecking = false;
    }
  }

  // ---- Apple / PWA 离线支持与主屏安装引导 ----
  const APPLE_BANNER_DISMISS_KEY = 'koto_apple_pwa_banner_dismissed';
  let pwaAudioCachedCount = null;
  let pwaCaching = false;
  let pwaCacheProgressText = '';

  function isAppleTouchDevice() {
    const ua = navigator.userAgent || '';
    const isIosUa = /iPad|iPhone|iPod/.test(ua);
    const isIpadOs = navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1;
    return isIosUa || isIpadOs;
  }

  function isStandalonePwa() {
    return !!(window.navigator.standalone || window.matchMedia?.('(display-mode: standalone)')?.matches);
  }

  function pwaAudioStatusText() {
    const total = DATA.audioManifest?.count || 8421;
    if (pwaCacheProgressText) return pwaCacheProgressText;
    if (pwaAudioCachedCount === null) return '播放过的音频会自动离线保存';
    return '已离线缓存 ' + pwaAudioCachedCount + ' / ' + total + ' 条';
  }

  function updatePwaStatusUi() {
    const el = $('#pwaAudioStatus');
    if (el) el.textContent = pwaAudioStatusText();
    document.querySelectorAll('[data-pwa-cache]').forEach((b) => { b.disabled = pwaCaching; });
  }

  function openAppleInstallGuide() {
    const old = $('#appleGuideOverlay');
    if (old) old.remove();
    const isApple = isAppleTouchDevice();
    const el = document.createElement('div');
    el.id = 'appleGuideOverlay';
    el.className = 'apple-guide-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML =
      '<div class="apple-guide-modal">' +
        '<span class="eyebrow">APPLE · PWA 独立应用</span>' +
        '<h3>添加到' + (isApple ? ' iPhone / iPad 主屏幕' : '苹果设备主屏幕 / 程序坞') + '</h3>' +
        '<p class="section-sub" style="margin:0">安装后全屏无地址栏、学习记录持久化、支持离线学习与麦克风跟读评分，且永久不过期。</p>' +
        '<ol class="apple-guide-steps">' +
          '<li><b>1</b><div><strong>先用系统自带 Safari 打开</strong>：如果是从 B 站 / 微信内直接点开的，请先点右上角 <strong>「···」→「在 Safari 中打开」</strong>（内置浏览器没有添加入口）。</div></li>' +
          '<li><b>2</b><div><strong>添加到主屏幕</strong>：在 Safari 底部工具栏点正中间的 <strong>分享按钮（方框带向上箭头 ↑）</strong>，往下滑选 <strong>「添加到主屏幕」</strong> → 点右上角「添加」即可。</div></li>' +
          '<li><b>3</b><div><strong>Mac（Safari 17+）</strong>：顶部菜单点 <strong>「文件 → 添加到程序坞」</strong>，即可变身独立桌面应用，免系统安全拦截。</div></li>' +
        '</ol>' +
        '<div class="card-actions" style="margin-top:16px;justify-content:flex-end">' +
          '<button type="button" class="button primary" data-close-apple-guide>知道了</button>' +
        '</div>' +
      '</div>';
    el.addEventListener('click', (ev) => {
      if (ev.target === el || ev.target.closest('[data-close-apple-guide]')) el.remove();
    });
    document.body.appendChild(el);
  }

  function maybeShowApplePwaBanner() {
    if (detectClientPlatform() !== 'web') return;
    if (!isAppleTouchDevice() || isStandalonePwa()) return;
    try { if (localStorage.getItem(APPLE_BANNER_DISMISS_KEY) === '1') return; } catch (_) {}
    const wrap = $('.content-wrap');
    if (!wrap || $('#applePwaBanner')) return;
    const banner = document.createElement('aside');
    banner.id = 'applePwaBanner';
    banner.className = 'apple-pwa-banner';
    banner.innerHTML =
      '<div class="apple-pwa-banner-text">' +
        '<strong>添加到主屏幕，像原生 App 一样离线学习</strong>' +
        '<span>全屏无地址栏 · 支持离线音频与麦克风跟读评分 · 永不过期</span>' +
      '</div>' +
      '<div class="apple-pwa-banner-actions">' +
        '<button type="button" class="button primary" data-open-apple-guide>安装步骤</button>' +
        '<button type="button" class="text-button" data-dismiss-apple-banner>暂不提示</button>' +
      '</div>';
    banner.querySelector('[data-dismiss-apple-banner]')?.addEventListener('click', () => {
      try { localStorage.setItem(APPLE_BANNER_DISMISS_KEY, '1'); } catch (_) {}
      banner.remove();
    });
    wrap.prepend(banner);
  }

  function collectAudioUrls(scope) {
    const unique = [...new Set(Object.values(AUDIO_MAP || {}))];
    if (scope === 'kana') return unique.filter((u) => String(u).includes('audio/kana/')).map((u) => './' + u.replace(/^\.?\//, ''));
    return unique.map((u) => './' + u.replace(/^\.?\//, ''));
  }

  async function triggerPwaAudioCache(scope) {
    if (pwaCaching) return;
    if (!('serviceWorker' in navigator)) {
      toast('当前浏览器不支持离线缓存，请使用 Safari 或 Chrome 打开');
      return;
    }
    try {
      const reg = await navigator.serviceWorker.ready;
      const worker = reg.active || navigator.serviceWorker.controller;
      if (!worker) {
        toast('离线引擎正在初始化，请稍候 2 秒后再点');
        return;
      }
      const urls = collectAudioUrls(scope);
      if (!urls.length) return;
      pwaCaching = true;
      pwaCacheProgressText = '正在缓存 0 / ' + urls.length + '…';
      updatePwaStatusUi();
      worker.postMessage({ type: 'CACHE_AUDIO_LIST', urls });
    } catch (_) {
      pwaCaching = false;
      pwaCacheProgressText = '';
      updatePwaStatusUi();
      toast('离线缓存启动失败，请确认网络已连接');
    }
  }

  function initAppleAndPwa() {
    // Unlock Web Audio on first user touch/click (iOS Safari requirement)
    const unlockAudio = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          const tmp = new AC();
          if (tmp.state === 'suspended') tmp.resume().catch(() => {});
          setTimeout(() => { try { tmp.close(); } catch (_) {} }, 200);
        }
      } catch (_) {}
      window.removeEventListener('touchstart', unlockAudio, true);
      window.removeEventListener('pointerdown', unlockAudio, true);
    };
    window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
    window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });

    // Register Service Worker only on HTTP(S), never on file:// Android/Windows shells
    const canSw = detectClientPlatform() === 'web'
      && 'serviceWorker' in navigator
      && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
    if (canSw) {
      navigator.serviceWorker.addEventListener('message', (ev) => {
        const msg = ev.data || {};
        if (msg.type === 'AUDIO_CACHE_STATUS') {
          pwaAudioCachedCount = Number(msg.count) || 0;
          updatePwaStatusUi();
        } else if (msg.type === 'CACHE_AUDIO_PROGRESS') {
          pwaAudioCachedCount = Number(msg.cachedCount) || pwaAudioCachedCount;
          if (msg.finished) {
            pwaCaching = false;
            pwaCacheProgressText = '';
            updatePwaStatusUi();
            toast('离线音频缓存完成（已缓存 ' + pwaAudioCachedCount + ' 条）');
          } else {
            pwaCacheProgressText = '正在缓存 ' + msg.done + ' / ' + msg.total + '…';
            updatePwaStatusUi();
          }
        }
      });
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          pwaSwReg = reg;
          if (reg.waiting) {
            renderUpdateBanner({ mode: 'pwa' });
          }
          reg.addEventListener('updatefound', () => {
            const installing = reg.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                renderUpdateBanner({ mode: 'pwa' });
              }
            });
          });
          const w = reg.active || navigator.serviceWorker.controller;
          if (w) w.postMessage({ type: 'GET_AUDIO_CACHE_STATUS' });
          else navigator.serviceWorker.ready.then((r) => r.active?.postMessage({ type: 'GET_AUDIO_CACHE_STATUS' })).catch(() => {});
        })
        .catch(() => {});
    }

    maybeShowApplePwaBanner();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-check-update]');
    if (btn) checkAppUpdate(true);
    if (e.target.closest('[data-open-apple-guide]')) openAppleInstallGuide();
    const cacheBtn = e.target.closest('[data-pwa-cache]');
    if (cacheBtn) triggerPwaAudioCache(cacheBtn.dataset.pwaCache);
  });

  window.__kotoCheckUpdate = checkAppUpdate;
  window.__kotoOpenAppleGuide = openAppleInstallGuide;

  // ---- 云端账号与四端智能合并同步 (v4.2.0) ----
  let cloudAuthMode = 'login'; // login | signup
  let cloudAuthBusy = false;
  let cloudAuthError = '';

  function buildCloudSyncCtx() {
    return {
      clientVersion: APP_VERSION,
      getState: () => state,
      applyMergedState: (merged) => {
        if (!merged || typeof merged !== 'object') return;
        applyingCloudMerge = true;
        try {
          Object.keys(merged).forEach((k) => { state[k] = merged[k]; });
          save();
          applyPrefs();
          renderAll();
        } finally {
          applyingCloudMerge = false;
        }
      }
    };
  }

  function renderCloudSyncCardHtml() {
    const cs = window.KotoCloudSync;
    if (!cs) return '';
    const st = cs.getStatus();
    const pillCls = st.state === 'synced' ? 'is-ok' : (st.state === 'error' ? 'is-err' : '');
    const pillText = !st.loggedIn
      ? '本地离线模式'
      : st.state === 'syncing'
        ? '同步中…'
        : st.state === 'synced'
          ? ('☁️ 已同步' + (st.lastSyncedAt ? ' · ' + st.lastSyncedAt : ''))
          : st.state === 'error'
            ? '同步异常'
            : st.state === 'offline'
              ? '离线待同步'
              : '☁️ 云端已连接';

    if (st.loggedIn) {
      return `
        <div class="cloud-sync-head">
          <div>
            <span class="eyebrow">CLOUD SYNC · 四端云同步</span>
            <h2>云端账号与进度同步</h2>
            <p class="section-sub" style="margin:0">公司电脑、家用电脑、手机四端自动智能合并：已背词与复习记录取并集与最新进度，绝不互相覆盖。</p>
          </div>
          <span class="cloud-status-pill ${pillCls}">${esc(pillText)}</span>
        </div>
        <div class="cloud-account-bar">
          <div class="cloud-account-info">
            <strong>☁️ ${esc(st.accountLabel || '已登录用户')}</strong>
            <span>${st.lastSyncedAt ? ('最近同步：' + esc(st.lastSyncedAt) + ' · 学习操作后约 10 秒自动同步') : '打开软件与学习结束后自动同步进度'}</span>
          </div>
          <div class="cloud-account-actions">
            <button type="button" class="button primary" data-cloud-sync-now ${st.state === 'syncing' ? 'disabled' : ''}>${st.state === 'syncing' ? '同步中…' : '立即同步'}</button>
            <button type="button" class="button" data-cloud-logout>退出账号</button>
          </div>
        </div>
        ${st.error ? `<p class="cloud-sync-error">${esc(st.error)}</p>` : ''}
      `;
    }

    return `
      <div class="cloud-sync-head">
        <div>
          <span class="eyebrow">CLOUD SYNC · 四端云同步</span>
          <h2>云端账号与进度同步</h2>
          <p class="section-sub" style="margin:0">不登录也能 100% 离线使用；登录后可在公司电脑、家用电脑、安卓与苹果端自动合并背词进度。</p>
        </div>
        <span class="cloud-status-pill">${esc(pillText)}</span>
      </div>
      <div class="cloud-auth-tabs" role="tablist">
        <button type="button" class="${cloudAuthMode === 'login' ? 'active' : ''}" data-cloud-mode="login">登录同步</button>
        <button type="button" class="${cloudAuthMode === 'signup' ? 'active' : ''}" data-cloud-mode="signup">免费注册</button>
      </div>
      <form class="cloud-auth-form" data-cloud-form="${cloudAuthMode}">
        <input type="text" name="account" autocomplete="username" placeholder="用户名（3位以上字母数字）或邮箱" required ${cloudAuthBusy ? 'disabled' : ''}>
        <input type="password" name="password" autocomplete="${cloudAuthMode === 'signup' ? 'new-password' : 'current-password'}" placeholder="${cloudAuthMode === 'signup' ? '设置密码（至少 6 位）' : '输入密码'}" minlength="6" required ${cloudAuthBusy ? 'disabled' : ''}>
        <button type="submit" class="button primary" ${cloudAuthBusy ? 'disabled' : ''}>${cloudAuthBusy ? '处理中…' : (cloudAuthMode === 'signup' ? '注册并同步' : '登录并同步')}</button>
      </form>
      ${cloudAuthError ? `<p class="cloud-sync-error">${esc(cloudAuthError)}</p>` : ''}
    `;
  }

  function cloudEntry(place) {
    const st = window.KotoCloudSync?.getStatus();
    const today = place === 'today';
    if (!st || (today && (st.loggedIn || state.cloudBannerDismissed))) {
      return `<div data-cloud-entry="${place}" hidden></div>`;
    }
    const status = { syncing: '同步中…', synced: '已同步', error: '同步异常', offline: '离线待同步' };
    const message = st.loggedIn
      ? esc(st.accountLabel || '已登录用户') + ' · ' + (status[st.state] || '云端已连接')
      : today ? '登录云账号，跨设备自动同步进度与词库' : '云同步账号 · 登录后电脑 / 手机进度自动合并';
    return `<div data-cloud-entry="${place}" class="cloud-entry">
      <span>☁ ${message}</span>
      ${st.loggedIn ? `<button class="button primary" data-cloud-sync-now ${st.state === 'syncing' ? 'disabled' : ''}>立即同步</button>` : ''}
      <button class="button ${st.loggedIn ? '' : 'primary'}" data-open-cloud-modal>${st.loggedIn ? '管理账号' : '登录 / 注册'}</button>
      ${today ? '<button class="cloud-close" data-dismiss-cloud-banner aria-label="暂不显示">×</button>' : ''}
    </div>`;
  }

  function refreshCloudSyncCard() {
    $$('[data-cloud-entry]').forEach(el => { el.outerHTML = cloudEntry(el.dataset.cloudEntry); });
    $$('#cloudSyncCard, #cloudSyncModal[open] .cloud-content').forEach(card => {
      card.innerHTML = renderCloudSyncCardHtml();
    });
  }

  function initCloudSync() {
    const cs = window.KotoCloudSync;
    if (!cs) return;
    const modal = $('#cloudSyncModal');
    const content = modal.querySelector('.cloud-content');
    modal.addEventListener('close', () => { content.innerHTML = ''; });
    modal.addEventListener('click', ev => {
      if (ev.target === modal || ev.target.closest('[data-close-cloud]')) closeDialogSafe(modal);
    });
    cs.onStatusChange(refreshCloudSyncCard);

    document.addEventListener('click', async (ev) => {
      if (ev.target.closest('[data-dismiss-cloud-banner]')) {
        state.cloudBannerDismissed = true;
        save();
        ev.target.closest('[data-cloud-entry]').outerHTML = cloudEntry('today');
        return;
      }
      if (ev.target.closest('[data-open-cloud-modal]')) {
        content.innerHTML = renderCloudSyncCardHtml();
        openDialogSafe(modal);
        return;
      }
      const modeBtn = ev.target.closest('[data-cloud-mode]');
      if (modeBtn && !cloudAuthBusy) {
        cloudAuthMode = modeBtn.dataset.cloudMode === 'signup' ? 'signup' : 'login';
        cloudAuthError = '';
        refreshCloudSyncCard();
        return;
      }
      if (ev.target.closest('[data-cloud-sync-now]')) {
        const res = await cs.syncNow(buildCloudSyncCtx());
        if (res.ok) toast('云端同步完成（已背 ' + state.vocabDone.length + ' 词）');
        else if (res.error) toast(res.error);
        return;
      }
      if (ev.target.closest('[data-cloud-logout]')) {
        cs.signOut();
        cloudAuthError = '';
        refreshCloudSyncCard();
        toast('已退出云端账号，本地学习进度已保留');
      }
    });

    document.addEventListener('submit', async (ev) => {
      const form = ev.target.closest('[data-cloud-form]');
      if (!form) return;
      ev.preventDefault();
      if (cloudAuthBusy) return;
      const account = (form.querySelector('input[name="account"]')?.value || '').trim();
      const password = form.querySelector('input[name="password"]')?.value || '';
      cloudAuthBusy = true;
      cloudAuthError = '';
      refreshCloudSyncCard();
      try {
        const authRes = cloudAuthMode === 'signup'
          ? await cs.signUp(account, password)
          : await cs.signIn(account, password);
        if (!authRes.ok) {
          cloudAuthError = authRes.error || '认证失败，请重试';
          return;
        }
        const syncRes = await cs.syncNow(buildCloudSyncCtx());
        if (syncRes.ok) {
          toast((cloudAuthMode === 'signup' ? '注册成功，已上传本地进度' : '登录成功，已合并云端进度') + '（' + state.vocabDone.length + ' 词）');
        } else {
          cloudAuthError = syncRes.error || '登录成功，但首次同步失败';
        }
      } finally {
        cloudAuthBusy = false;
        refreshCloudSyncCard();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && cs.getStatus().loggedIn) {
        cs.syncNow(buildCloudSyncCtx());
      }
    });

    if (cs.getStatus().loggedIn) {
      setTimeout(() => { cs.syncNow(buildCloudSyncCtx()); }, 1800);
    }
  }

  installSfx();
  initHeader();
  renderAll();
  if (typeof window.__kotoMarkBooted === 'function') window.__kotoMarkBooted();
  else window.__kotoBooted = true;
  startOnboardingIfNeeded();
  initDesktopBridge();
  initAppleAndPwa();
  initCloudSync();
  setTimeout(() => checkAppUpdate(false), 2500);
})();



