(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.KotoCloudSync = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const SUPABASE_URL = 'https://ctnidbpznpmuyvpcyfsq.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_q7YIZdPTbufxlDXpxROrcQ_CnYyv7y5';
  const SESSION_KEY = 'koto_cloud_session_v1';
  const USERNAME_DOMAIN = '@koto-sync.app';

  let syncInFlight = null;
  let debounceTimer = null;
  let statusState = {
    state: 'idle', // idle | syncing | synced | error | offline
    lastSyncedAt: '',
    error: ''
  };
  const listeners = new Set();

  function emitStatus(patch) {
    statusState = Object.assign({}, statusState, patch || {});
    listeners.forEach(function (fn) {
      try { fn(getStatus()); } catch (_) {}
    });
  }

  function onStatusChange(fn) {
    if (typeof fn === 'function') listeners.add(fn);
    return function () { listeners.delete(fn); };
  }

  function getStatus() {
    const sess = loadSession();
    return Object.assign({}, statusState, {
      loggedIn: !!(sess && sess.access_token && sess.user && sess.user.id),
      accountLabel: sess && sess.user ? formatAccountLabel(sess.user.email) : '',
      userId: sess && sess.user ? sess.user.id : ''
    });
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.access_token && parsed.user && parsed.user.id ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(sess) {
    try {
      if (!sess) localStorage.removeItem(SESSION_KEY);
      else localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    } catch (_) {}
  }

  function formatAccountLabel(email) {
    const s = String(email || '').trim();
    if (!s) return '';
    if (s.toLowerCase().endsWith(USERNAME_DOMAIN)) {
      return s.slice(0, -USERNAME_DOMAIN.length);
    }
    return s;
  }

  function normalizeAccountToEmail(input) {
    const raw = String(input || '').trim().toLowerCase();
    if (!raw) return { ok: false, error: '请输入账号或邮箱' };
    if (raw.includes('@')) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
        return { ok: false, error: '邮箱格式不正确' };
      }
      return { ok: true, email: raw };
    }
    if (!/^[a-z0-9._-]{3,32}$/.test(raw)) {
      return { ok: false, error: '用户名需为 3–32 位字母、数字或 ._ -，或直接填邮箱' };
    }
    return { ok: true, email: raw + USERNAME_DOMAIN };
  }

  function translateAuthError(msg, status) {
    const m = String(msg || '').toLowerCase();
    if (m.includes('invalid login credentials')) return '账号或密码不正确';
    if (m.includes('user already registered') || m.includes('already been registered')) return '该账号已注册，请直接切到「登录」';
    if (m.includes('password should be at least')) return '密码至少需要 6 位字符';
    if (m.includes('email not confirmed')) return '该账号需验证邮箱，请联系管理员关闭邮件确认';
    if (m.includes('rate limit') || status === 429) return '操作太频繁，请稍等 1 分钟再试';
    if (m.includes('permission denied')) return '云端同步表权限尚未开启，请在 Supabase 执行授权 SQL';
    if (m.includes('failed to fetch') || m.includes('network') || m.includes('abort')) return '无法连接云端，本地学习进度不受影响';
    return msg || ('请求失败 (HTTP ' + status + ')');
  }

  async function fetchJson(url, opts, timeoutMs) {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 12000) : null;
    try {
      const res = await fetch(url, Object.assign({}, opts, ctrl ? { signal: ctrl.signal } : {}));
      const text = await res.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch (_) { data = text; }
      return { ok: res.ok, status: res.status, data: data };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function buildSessionFromAuth(data) {
    if (!data || !data.access_token || !data.user || !data.user.id) return null;
    const expiresIn = Number(data.expires_in) || 3600;
    const expiresAt = data.expires_at
      ? Number(data.expires_at) * 1000
      : Date.now() + expiresIn * 1000;
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token || '',
      expires_at: expiresAt,
      user: {
        id: data.user.id,
        email: data.user.email || ''
      }
    };
  }

  async function signUp(accountInput, password) {
    const norm = normalizeAccountToEmail(accountInput);
    if (!norm.ok) return { ok: false, error: norm.error };
    const pw = String(password || '');
    if (pw.length < 6) return { ok: false, error: '密码至少需要 6 位' };

    try {
      const r = await fetchJson(SUPABASE_URL + '/auth/v1/signup', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: norm.email, password: pw })
      });
      if (!r.ok) {
        const rawErr = (r.data && (r.data.msg || r.data.error_description || r.data.message)) || '';
        return { ok: false, error: translateAuthError(rawErr, r.status) };
      }
      const sess = buildSessionFromAuth(r.data);
      if (!sess) {
        return { ok: false, error: '注册已提交，但服务端要求先验证邮箱后才能登录' };
      }
      saveSession(sess);
      emitStatus({ state: 'idle', error: '' });
      return { ok: true, session: sess };
    } catch (err) {
      return { ok: false, error: translateAuthError(err && err.message, 0) };
    }
  }

  async function signIn(accountInput, password) {
    const norm = normalizeAccountToEmail(accountInput);
    if (!norm.ok) return { ok: false, error: norm.error };
    const pw = String(password || '');
    if (!pw) return { ok: false, error: '请输入密码' };

    try {
      const r = await fetchJson(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: norm.email, password: pw })
      });
      if (!r.ok) {
        const rawErr = (r.data && (r.data.msg || r.data.error_description || r.data.message)) || '';
        return { ok: false, error: translateAuthError(rawErr, r.status) };
      }
      const sess = buildSessionFromAuth(r.data);
      if (!sess) return { ok: false, error: '登录返回缺少凭证，请重试' };
      saveSession(sess);
      emitStatus({ state: 'idle', error: '' });
      return { ok: true, session: sess };
    } catch (err) {
      return { ok: false, error: translateAuthError(err && err.message, 0) };
    }
  }

  async function refreshSession(current) {
    const sess = current || loadSession();
    if (!sess || !sess.refresh_token) return null;
    try {
      const r = await fetchJson(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: sess.refresh_token })
      });
      if (!r.ok) {
        if (r.status === 400 || r.status === 401) {
          saveSession(null);
          emitStatus({ state: 'idle', error: '登录已过期，请重新登录' });
        }
        return null;
      }
      const next = buildSessionFromAuth(r.data);
      if (next) saveSession(next);
      return next;
    } catch (_) {
      return null;
    }
  }

  async function ensureValidSession() {
    let sess = loadSession();
    if (!sess) return null;
    if (sess.expires_at && Date.now() > sess.expires_at - 90000) {
      const refreshed = await refreshSession(sess);
      if (refreshed) return refreshed;
    }
    return sess;
  }

  function signOut() {
    clearTimeout(debounceTimer);
    debounceTimer = null;
    const sess = loadSession();
    saveSession(null);
    emitStatus({ state: 'idle', lastSyncedAt: '', error: '' });
    if (sess && sess.access_token) {
      fetch(SUPABASE_URL + '/auth/v1/logout', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + sess.access_token }
      }).catch(function () {});
    }
  }

  // ===== Conflict-Free Field-Level Progress Merge (Idempotent) =====
  function unionStrings(a, b) {
    const out = [];
    const seen = new Set();
    const lists = [Array.isArray(a) ? a : [], Array.isArray(b) ? b : []];
    for (let i = 0; i < lists.length; i++) {
      for (let j = 0; j < lists[i].length; j++) {
        const v = lists[i][j];
        if (v == null || v === '') continue;
        const k = String(v);
        if (!seen.has(k)) { seen.add(k); out.push(v); }
      }
    }
    return out;
  }

  function mergeSlainWords(a, b) {
    if (Array.isArray(a) || Array.isArray(b)) {
      return unionStrings(Array.isArray(a) ? a : Object.keys(a || {}), Array.isArray(b) ? b : Object.keys(b || {}));
    }
    const out = Object.assign({}, a || {});
    const src = b || {};
    Object.keys(src).forEach(function (k) {
      const av = out[k];
      const bv = src[k];
      if (!av) { out[k] = bv; return; }
      if (typeof av === 'object' && typeof bv === 'object') {
        out[k] = (Number(bv.slainAt || bv.at || 0) >= Number(av.slainAt || av.at || 0)) ? bv : av;
      } else {
        out[k] = bv || av;
      }
    });
    return out;
  }

  function pickNewerSrsEntry(a, b) {
    if (!a) return Object.assign({}, b);
    if (!b) return Object.assign({}, a);
    const aDue = Number(a.dueAt || a.due || 0);
    const bDue = Number(b.dueAt || b.due || 0);
    const aReps = Number(a.reps || 0);
    const bReps = Number(b.reps || 0);
    const aInt = Number(a.interval || 0);
    const bInt = Number(b.interval || 0);
    let picked;
    if (aReps !== bReps) picked = Object.assign({}, bReps > aReps ? b : a);
    else if (aDue !== bDue) picked = Object.assign({}, bDue > aDue ? b : a);
    else picked = Object.assign({}, bInt > aInt ? b : a);
    const addedAt = Math.max(Number(a.addedAt) || 0, Number(b.addedAt) || 0);
    if (addedAt > 0) picked.addedAt = addedAt;
    return picked;
  }

  function mergeSrsMap(a, b) {
    const out = {};
    const keys = unionStrings(Object.keys(a || {}), Object.keys(b || {}));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      out[k] = pickNewerSrsEntry(a && a[k], b && b[k]);
    }
    return out;
  }

  function mergeNumericMapMax(a, b) {
    const out = {};
    const keys = unionStrings(Object.keys(a || {}), Object.keys(b || {}));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const av = a && a[k];
      const bv = b && b[k];
      if (typeof av === 'object' && av && typeof bv === 'object' && bv) {
        const merged = Object.assign({}, av, bv);
        Object.keys(merged).forEach(function (sub) {
          if (typeof av[sub] === 'number' || typeof bv[sub] === 'number') {
            merged[sub] = Math.max(Number(av[sub]) || 0, Number(bv[sub]) || 0);
          }
        });
        out[k] = merged;
      } else if (typeof av === 'number' || typeof bv === 'number') {
        out[k] = Math.max(Number(av) || 0, Number(bv) || 0);
      } else {
        out[k] = av !== undefined ? av : bv;
      }
    }
    return out;
  }

  function mergeQuests(a, b) {
    if (!a && !b) return undefined;
    if (!a) return b;
    if (!b) return a;
    const da = String(a.date || '');
    const db = String(b.date || '');
    if (da !== db) return db > da ? b : a;
    const merged = Object.assign({}, a, b);
    ['k1', 'k2', 'k3', 'k4'].forEach(function (key) {
      merged[key] = !!(a[key] || b[key]);
    });
    const sealed = (q) => q.sealed == null ? q.k1 && q.k2 && q.k3 : q.sealed;
    merged.sealed = !!(sealed(a) || sealed(b));
    if (Array.isArray(a.done) || Array.isArray(b.done)) {
      merged.done = unionStrings(a.done, b.done);
    }
    return merged;
  }

  function mergeTodayQuestProgress(loc, rem) {
    const a = loc.todayQuestProgress;
    const b = rem.todayQuestProgress;
    const da = String(loc.quests?.date || a?.date || '');
    const db = String(rem.quests?.date || b?.date || '');
    if (da !== db) return (db > da ? b : a) || {};
    if (!a || !b) return a || b;
    return mergeNumericMapMax(a, b);
  }

  function mergeTelemetry(a, b) {
    if (!a && !b) return undefined;
    if (!a) return b;
    if (!b) return a;
    const merged = Object.assign({}, b, a);
    if (a.totals || b.totals) {
      merged.totals = mergeNumericMapMax(a.totals, b.totals);
    }
    if (Array.isArray(a.records) || Array.isArray(b.records)) {
      const combined = [].concat(Array.isArray(a.records) ? a.records : [], Array.isArray(b.records) ? b.records : []);
      const seen = new Set();
      const dedup = [];
      for (let i = 0; i < combined.length; i++) {
        const rec = combined[i];
        if (!rec || typeof rec !== 'object') continue;
        const key = String(rec.t || rec.time || '') + '|' + String(rec.wordId || rec.id || '') + '|' + String(rec.rtMs || '');
        if (!seen.has(key)) {
          seen.add(key);
          dedup.push(rec);
        }
      }
      dedup.sort(function (x, y) { return Number(x.t || 0) - Number(y.t || 0); });
      merged.records = dedup.slice(-300);
    }
    return merged;
  }

  function isFreshLocal(st) {
    if (!st || typeof st !== 'object') return true;
    return !(Number(st.xp) > 0)
      && !(Array.isArray(st.vocabDone) && st.vocabDone.length > 0)
      && !(Array.isArray(st.kanaDone) && st.kanaDone.length > 0)
      && !(Array.isArray(st.grammarDone) && st.grammarDone.length > 0);
  }

  function mergeProgress(localState, remoteState) {
    const loc = localState && typeof localState === 'object' ? localState : {};
    const rem = remoteState && typeof remoteState === 'object' ? remoteState : {};
    if (!Object.keys(rem).length) return Object.assign({}, loc);

    // Keep local UI prefs unless local is brand-new
    const base = isFreshLocal(loc) ? Object.assign({}, loc, rem) : Object.assign({}, rem, loc);

    // A new install can change playback before earning XP. Keep the latest explicit choice.
    const localTime = Number(loc.autoPlayAudioChangedAt) || 0;
    const remoteTime = Number(rem.autoPlayAudioChangedAt) || 0;
    if (localTime || remoteTime) {
      base.autoPlayAudio = (remoteTime > localTime ? rem : loc).autoPlayAudio === true;
      base.autoPlayAudioChangedAt = Math.max(localTime, remoteTime);
    }
    base.cloudBannerDismissed = !!(loc.cloudBannerDismissed || rem.cloudBannerDismissed);
    base.onboarded = !!(loc.onboarded || rem.onboarded);
    base.xp = Math.max(Number(loc.xp) || 0, Number(rem.xp) || 0);
    base.streak = Math.max(Number(loc.streak) || 0, Number(rem.streak) || 0);
    base.minutes = Math.max(Number(loc.minutes) || 0, Number(rem.minutes) || 0);
    base.questions = Math.max(Number(loc.questions) || 0, Number(rem.questions) || 0);
    base.bestCombo = Math.max(Number(loc.bestCombo) || 0, Number(rem.bestCombo) || 0);
    base.vocabBestCombo = Math.max(Number(loc.vocabBestCombo) || 0, Number(rem.vocabBestCombo) || 0);

    const lsA = String(loc.lastStudy || '');
    const lsB = String(rem.lastStudy || '');
    base.lastStudy = lsB > lsA ? lsB : lsA;

    base.vocabDone = unionStrings(loc.vocabDone, rem.vocabDone);
    base.kanaDone = unionStrings(loc.kanaDone, rem.kanaDone);
    base.grammarDone = unionStrings(loc.grammarDone, rem.grammarDone);
    base.achievements = unionStrings(loc.achievements, rem.achievements);
    base.slainWords = mergeSlainWords(loc.slainWords, rem.slainWords);
    base.srs = mergeSrsMap(loc.srs, rem.srs);
    base.examBest = mergeNumericMapMax(loc.examBest, rem.examBest);
    base.kanaStats = mergeNumericMapMax(loc.kanaStats, rem.kanaStats);
    base.vocabEndlessStats = mergeNumericMapMax(loc.vocabEndlessStats, rem.vocabEndlessStats);

    const q = mergeQuests(loc.quests, rem.quests);
    if (q !== undefined) base.quests = q;
    const tqp = mergeTodayQuestProgress(loc, rem);
    if (tqp !== undefined) base.todayQuestProgress = tqp;
    const tel = mergeTelemetry(loc.telemetry, rem.telemetry);
    if (tel !== undefined) base.telemetry = tel;

    return base;
  }

  function sanitizeForCloud(state) {
    const copy = JSON.parse(JSON.stringify(state || {}));
    if (copy.telemetry && Array.isArray(copy.telemetry.records) && copy.telemetry.records.length > 300) {
      copy.telemetry.records = copy.telemetry.records.slice(-300);
    }
    return copy;
  }

  async function pullRemote(sess) {
    const url = SUPABASE_URL + '/rest/v1/koto_sync?user_id=eq.' + encodeURIComponent(sess.user.id) + '&select=payload,updated_at';
    return fetchJson(url, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + sess.access_token
      }
    });
  }

  async function pushRemote(sess, payload, clientVersion) {
    const url = SUPABASE_URL + '/rest/v1/koto_sync?on_conflict=user_id';
    return fetchJson(url, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + sess.access_token,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify({
        user_id: sess.user.id,
        payload: sanitizeForCloud(payload),
        client_version: String(clientVersion || '4.2.0'),
        updated_at: new Date().toISOString()
      })
    });
  }

  async function syncNow(ctx) {
    if (syncInFlight) return syncInFlight;
    const options = ctx || {};
    syncInFlight = (async function () {
      let sess = await ensureValidSession();
      if (!sess) return { ok: false, skipped: true, reason: 'not_logged_in' };

      emitStatus({ state: 'syncing', error: '' });
      try {
        let pullRes = await pullRemote(sess);
        if (pullRes.status === 401) {
          const next = await refreshSession(sess);
          if (!next) {
            emitStatus({ state: 'error', error: '登录已过期，请重新登录' });
            return { ok: false, error: '登录已过期，请重新登录' };
          }
          sess = next;
          pullRes = await pullRemote(sess);
        }
        if (!pullRes.ok) {
          const msg = translateAuthError(pullRes.data && (pullRes.data.message || pullRes.data.hint), pullRes.status);
          emitStatus({ state: 'error', error: msg });
          return { ok: false, error: msg };
        }

        const remoteRow = Array.isArray(pullRes.data) && pullRes.data.length ? pullRes.data[0] : null;
        const remotePayload = remoteRow && remoteRow.payload && typeof remoteRow.payload === 'object' ? remoteRow.payload : null;
        const localState = typeof options.getState === 'function' ? options.getState() : {};
        const merged = remotePayload ? mergeProgress(localState, remotePayload) : localState;

        if (remotePayload && typeof options.applyMergedState === 'function') {
          options.applyMergedState(merged);
        }

        const pushRes = await pushRemote(sess, merged, options.clientVersion);
        if (!pushRes.ok) {
          const msg = translateAuthError(pushRes.data && (pushRes.data.message || pushRes.data.hint), pushRes.status);
          emitStatus({ state: 'error', error: msg });
          return { ok: false, error: msg };
        }

        const nowStr = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        emitStatus({ state: 'synced', lastSyncedAt: nowStr, error: '' });
        return { ok: true, merged: merged, pulledRemote: !!remotePayload };
      } catch (err) {
        const msg = translateAuthError(err && err.message, 0);
        emitStatus({ state: 'offline', error: msg });
        return { ok: false, error: msg };
      } finally {
        syncInFlight = null;
      }
    })();
    return syncInFlight;
  }

  function scheduleSync(ctx, delayMs) {
    if (!loadSession()) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () {
      debounceTimer = null;
      syncNow(ctx);
    }, typeof delayMs === 'number' ? delayMs : 10000);
  }

  return {
    SUPABASE_URL: SUPABASE_URL,
    normalizeAccountToEmail: normalizeAccountToEmail,
    formatAccountLabel: formatAccountLabel,
    mergeProgress: mergeProgress,
    sanitizeForCloud: sanitizeForCloud,
    getStatus: getStatus,
    onStatusChange: onStatusChange,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    syncNow: syncNow,
    scheduleSync: scheduleSync
  };
});
