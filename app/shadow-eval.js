/* KOTO Shadowing Acoustic Evaluator — Offline YIN F0 & Timing Comparison
 * Reuses PitchLab's sample-domain YIN pitch detector (MIN_HZ=75, MAX_HZ=520).
 * Honest scope: measures pitch contour, speaking pace/timing, and recording dynamics.
 * Does NOT fabricate phoneme-level pronunciation error detection.
 */
(() => {
  'use strict';

  const MIN_HZ = 75;
  const MAX_HZ = 520;
  const RMS_GATE = 0.008;
  const SMALL_KANA = new Set('ゃゅょぁぃぅぇぉャュョァィゥェォ'.split(''));

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const round = (x) => Math.round(x * 100) / 100;

  function median(values) {
    if (!values.length) return null;
    const a = values.slice().sort((x, y) => x - y);
    const k = a.length >> 1;
    return a.length % 2 ? a[k] : (a[k - 1] + a[k]) / 2;
  }

  const semitones = (hz, base) => 12 * Math.log2(hz / base);

  function splitMorae(kana) {
    const clean = String(kana || '').replace(/[^ぁ-ゖァ-ヺー]/g, '');
    const out = [];
    for (const ch of clean) {
      if (SMALL_KANA.has(ch) && out.length) out[out.length - 1] += ch;
      else out.push(ch);
    }
    return out;
  }

  function accentPattern(moraCount, pitchCore) {
    const n = Math.max(0, Number(moraCount) || 0);
    const core = Number(pitchCore);
    if (n < 2 || !Number.isFinite(core) || core < 0) return null;
    const out = [];
    for (let i = 0; i < n; i++) {
      if (core === 0) out.push(i === 0 ? 'L' : 'H');
      else if (core === 1) out.push(i === 0 ? 'H' : 'L');
      else out.push(i > 0 && i < core ? 'H' : 'L');
    }
    return out;
  }

  function accentTypeName(core, moraCount) {
    if (core === 0) return '平板型 ⓪';
    if (core === 1) return '头高型 ①';
    if (core === moraCount) return `尾高型 ${core}`;
    return `中高型 ${core}`;
  }

  function createDetector(rate) {
    const last = Math.ceil(rate / MIN_HZ) + 1;
    const d = new Float64Array(last + 1);
    const history = [];

    function yin(samples, offsetStart, n) {
      let power = 0;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const v = samples[offsetStart + i];
        power += v * v;
        sum += v;
      }
      const rms = n ? Math.sqrt(Math.max(0, power / n - (sum / n) ** 2)) : 0;
      const silent = { hz: null, rms, clarity: 0 };
      const width = n - last;
      if (rms < RMS_GATE || width < last - 2) return silent;

      d[0] = 1;
      let total = 0;
      let best = 1;
      for (let lag = 1; lag <= last; lag++) {
        let diff = 0;
        for (let i = 0; i < width; i++) {
          const delta = samples[offsetStart + i] - samples[offsetStart + i + lag];
          diff += delta * delta;
        }
        total += diff;
        d[lag] = total ? (diff * lag) / total : 1;
        if (lag > 2 && d[lag - 1] < 0.14 && d[lag - 1] <= d[lag]) {
          best = lag - 1;
          break;
        }
        if (lag < last && d[lag] < d[best]) best = lag;
      }
      if (d[best] > 0.22 || best < 2 || d[best] > d[best + 1]) return silent;
      const a = d[best - 1];
      const b = d[best];
      const c = d[best + 1];
      const curvature = a + c - 2 * b;
      const offset = curvature > 0 ? clamp((a - c) / (2 * curvature), -0.5, 0.5) : 0;
      const hz = rate / (best + offset);
      if (hz < MIN_HZ * 0.999 || hz > MAX_HZ * 1.001) return silent;
      return { hz: clamp(hz, MIN_HZ, MAX_HZ), rms, clarity: 1 - b };
    }

    function process(samples, offsetStart, n, time) {
      const result = yin(samples, offsetStart, n);
      if (result.hz == null) {
        history.length = 0;
      } else {
        history.push(result.hz);
        if (history.length > 3) history.shift();
        if (history.length === 3) result.hz = median(history);
      }
      return { hz: result.hz, rms: result.rms, clarity: result.clarity, time };
    }

    return { process };
  }

  function downsampleMono(pcm, sampleRate, targetRate = 16000) {
    if (sampleRate <= targetRate + 500) return { pcm, sampleRate };
    const ratio = sampleRate / targetRate;
    const outLen = Math.floor(pcm.length / ratio);
    const out = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const start = Math.floor(i * ratio);
      const end = Math.min(pcm.length, Math.max(start + 1, Math.floor((i + 1) * ratio)));
      let acc = 0;
      for (let j = start; j < end; j++) acc += pcm[j];
      out[i] = acc / (end - start);
    }
    return { pcm: out, sampleRate: sampleRate / ratio };
  }

  function extractFrames(rawPcm, rawRate) {
    let peak = 0;
    for (let i = 0; i < rawPcm.length; i++) {
      const a = Math.abs(rawPcm[i]);
      if (a > peak) peak = a;
    }
    const { pcm, sampleRate } = downsampleMono(rawPcm, rawRate, 16000);
    const win = 2 ** Math.ceil(Math.log2(0.032 * sampleRate)); // ~512 @ 16kHz
    const hop = Math.max(128, Math.round(0.012 * sampleRate)); // 12ms hop
    const detector = createDetector(sampleRate);
    const frames = [];
    for (let pos = 0; pos + win <= pcm.length; pos += hop) {
      const t = (pos + win * 0.5) / sampleRate;
      frames.push(detector.process(pcm, pos, win, t));
    }
    const voiced = frames.filter((f) => f.hz != null);
    const active = frames.filter((f) => f.rms >= RMS_GATE);
    const start = active.length ? active[0].time : (voiced.length ? voiced[0].time : 0);
    const end = active.length ? active[active.length - 1].time : (voiced.length ? voiced[voiced.length - 1].time : 0);
    const voicedStart = voiced.length ? voiced[0].time : start;
    const voicedEnd = voiced.length ? voiced[voiced.length - 1].time : end;
    const activeRms = active.length ? median(active.map((f) => f.rms)) : 0;
    const avgClarity = voiced.length ? voiced.reduce((s, f) => s + f.clarity, 0) / voiced.length : 0;
    const baselineHz = voiced.length ? median(voiced.map((f) => f.hz)) : null;

    return {
      frames,
      voiced,
      peak: round(peak),
      activeRms: round(activeRms),
      avgClarity: round(avgClarity),
      baselineHz: baselineHz ? round(baselineHz) : null,
      speechDuration: round(Math.max(0, end - start)),
      voicedDuration: round(Math.max(0, voicedEnd - voicedStart)),
      start,
      end,
      voicedStart,
      voicedEnd
    };
  }

  function resampleContour(voiced, baselineHz, points = 24) {
    if (!voiced || voiced.length < 2 || !baselineHz) return [];
    const start = voiced[0].time;
    const end = voiced[voiced.length - 1].time;
    const span = Math.max(0.01, end - start);
    const bins = Array.from({ length: points }, () => []);
    for (const f of voiced) {
      const idx = Math.min(points - 1, Math.max(0, Math.floor(((f.time - start) / span) * points)));
      bins[idx].push(semitones(f.hz, baselineHz));
    }
    const raw = bins.map((b) => (b.length ? median(b) : null));
    // Fill small unvoiced interior gaps linearly for smooth visualization
    for (let i = 0; i < points; i++) {
      if (raw[i] !== null) continue;
      let l = i - 1;
      while (l >= 0 && raw[l] === null) l--;
      let r = i + 1;
      while (r < points && raw[r] === null) r++;
      if (l >= 0 && r < points && r - l <= 4) {
        raw[i] = raw[l] + ((raw[r] - raw[l]) * (i - l)) / (r - l);
      }
    }
    return raw.map((v) => (v == null ? null : round(clamp(v, -9, 9))));
  }

  function resampleEnergy(frames, start, end, points = 24) {
    const span = Math.max(0.01, end - start);
    const bins = Array.from({ length: points }, () => []);
    for (const f of frames) {
      if (f.time < start || f.time > end) continue;
      const idx = Math.min(points - 1, Math.max(0, Math.floor(((f.time - start) / span) * points)));
      bins[idx].push(f.rms);
    }
    const vals = bins.map((b) => (b.length ? Math.max(...b) : 0));
    const peak = Math.max(0.001, ...vals);
    return vals.map((v) => v / peak);
  }

  function pearson(a, b) {
    const pairs = [];
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i] != null && b[i] != null) pairs.push([a[i], b[i]]);
    }
    if (pairs.length < 4) return null;
    const meanA = pairs.reduce((s, p) => s + p[0], 0) / pairs.length;
    const meanB = pairs.reduce((s, p) => s + p[1], 0) / pairs.length;
    let num = 0;
    let denA = 0;
    let denB = 0;
    for (const [x, y] of pairs) {
      const dx = x - meanA;
      const dy = y - meanB;
      num += dx * dy;
      denA += dx * dx;
      denB += dy * dy;
    }
    if (denA < 1e-6 || denB < 1e-6) return 0;
    return num / Math.sqrt(denA * denB);
  }

  function measureWordAccent(voiced, morae, accentCore) {
    const pattern = accentPattern(morae.length, accentCore);
    if (!pattern || voiced.length < Math.max(4, morae.length * 2)) return null;
    const start = voiced[0].time;
    const end = voiced[voiced.length - 1].time;
    if (end <= start) return null;
    const count = pattern.length;
    const step = (end - start) / count;
    const baseline = median(voiced.map((f) => f.hz));
    const bins = Array.from({ length: count }, () => []);
    for (const f of voiced) {
      const bin = Math.min(count - 1, Math.floor((f.time - start) / step));
      bins[bin].push(f.hz);
    }
    const moras = bins.map((bin, idx) => {
      if (bin.length < 1) return { kana: morae[idx], target: pattern[idx], hz: null, st: null, frames: 0 };
      const stVal = median(bin.map((hz) => semitones(hz, baseline)));
      return { kana: morae[idx], target: pattern[idx], hz: round(median(bin)), st: round(stVal), frames: bin.length };
    });

    // Interpolate at most 1 voiceless mora (e.g. sokuon or devoiced vowel) if neighbors exist
    const stWork = moras.map((m) => m.st);
    let missingCount = 0;
    for (let i = 0; i < count; i++) {
      if (stWork[i] !== null) continue;
      missingCount++;
      const prev = i > 0 ? stWork[i - 1] : null;
      const next = i < count - 1 ? stWork[i + 1] : null;
      if (prev !== null && next !== null) stWork[i] = round((prev + next) / 2);
      else if (prev !== null) stWork[i] = prev;
      else if (next !== null) stWork[i] = next;
    }
    if (missingCount > Math.ceil(count / 3) || stWork.some((v) => v === null)) {
      return { moras, pattern, incomplete: true, missingIndex: moras.findIndex((m) => m.st === null) };
    }

    const span = Math.max(...stWork) - Math.min(...stWork);
    const deltas = stWork.slice(1).map((v, i) => v - stWork[i]);
    const transitions = pattern.slice(1).map((p, i) => Number(p === 'H') - Number(pattern[i] === 'H'));
    const fall = Math.min(...deltas);
    const detectedCore = fall <= -1.35 ? deltas.indexOf(fall) + 1 : 0;
    const observable = accentCore < count;
    const coreHit = observable ? detectedCore === accentCore : null;

    const highVals = stWork.filter((_, i) => pattern[i] === 'H');
    const lowVals = stWork.filter((_, i) => pattern[i] === 'L');
    const center = (highVals.length && lowVals.length) ? (median(highVals) + median(lowVals)) / 2 : 0;
    const fit = (x, expected) => clamp(1 - Math.max(0, Math.abs(x - expected) - 0.55) / 3.2, 0, 1);
    const register = stWork.reduce((s, x, i) => s + fit(x - center, pattern[i] === 'H' ? 2 : -2), 0) / count;
    let weighted = 0;
    let weights = 0;
    transitions.forEach((direction, i) => {
      const w = direction === 0 ? 1 : 3;
      weighted += w * (direction === 0 ? fit(deltas[i], 0) : clamp((direction * deltas[i] - 0.35) / 2.45, 0, 1));
      weights += w;
    });
    const contour = 45 * register + 35 * (weights ? weighted / weights : 1);
    const pitchScore = Math.round(clamp(observable ? contour + (coreHit ? 20 : 0) : contour * 1.25, 15, 100));

    return {
      moras: moras.map((m, i) => ({ ...m, stDisplay: stWork[i] })),
      pattern,
      span: round(span),
      deltas,
      transitions,
      detectedCore,
      observable,
      coreHit,
      pitchScore
    };
  }

  function scoreDynamics(feat) {
    let score = 96;
    const tips = [];
    if (feat.activeRms < 0.018) {
      score -= 28;
      tips.push('录音音量偏轻，试着离麦克风更近或提高一点发声响度。');
    } else if (feat.activeRms < 0.03) {
      score -= 10;
    }
    if (feat.peak >= 0.97) {
      score -= 16;
      tips.push('局部出现削波爆音，距离麦克风稍远约 10–15 cm 会更清晰。');
    }
    if (feat.avgClarity < 0.72) {
      score -= 14;
      tips.push('背景噪音或气声稍重，尽量在安静环境下清晰发声。');
    } else if (feat.avgClarity < 0.82) {
      score -= 6;
    }
    return { score: Math.round(clamp(score, 25, 100)), tips };
  }

  function scoreTiming(userDur, refDur, rate = 1, textMoraCount = 0) {
    const safeRate = clamp(Number(rate) || 1, 0.5, 1.5);
    if (refDur && refDur > 0.12) {
      const expected = refDur / safeRate;
      const ratio = userDur / expected;
      const deviation = Math.abs(Math.log2(clamp(ratio, 0.25, 4)));
      // Within ~15% (log2 ~0.2) gets 92-100; smooth decay outside
      const score = Math.round(clamp(100 - Math.max(0, deviation - 0.14) * 95, 25, 100));
      const pct = Math.round((ratio - 1) * 100);
      let tip = '';
      if (pct >= 24) tip = `语速偏慢（比示范慢约 ${pct}%），可以适当收紧拍间拖音。`;
      else if (pct <= -22) tip = `语速偏快（比示范快约 ${Math.abs(pct)}%），试着把每一拍念饱满。`;
      return { score, ratio: round(ratio), expectedDuration: round(expected), pct, tip };
    }
    if (textMoraCount >= 2) {
      const expected = (textMoraCount * 0.165) / safeRate;
      const ratio = userDur / expected;
      const deviation = Math.abs(Math.log2(clamp(ratio, 0.25, 4)));
      const score = Math.round(clamp(96 - Math.max(0, deviation - 0.25) * 75, 35, 96));
      const pct = Math.round((ratio - 1) * 100);
      let tip = '';
      if (pct >= 38) tip = '整句节奏偏慢，熟悉后可以试着一口气连贯读完。';
      else if (pct <= -32) tip = '整句语速偏快，注意长音、促音和句末停顿。';
      return { score, ratio: round(ratio), expectedDuration: round(expected), pct, tip };
    }
    return { score: 80, ratio: 1, expectedDuration: round(userDur), pct: 0, tip: '' };
  }

  function evaluatePcm({ userPcm, userRate, refPcm = null, refRate = null, kana = '', pitch = null, text = '', speechRate = 1 }) {
    const user = extractFrames(userPcm, userRate);
    if (user.voiced.length < 4 || user.speechDuration < 0.15) {
      return {
        ok: false,
        reason: '未检测到清晰人声（录音过短或音量太低），请靠近麦克风重试。'
      };
    }

    const ref = refPcm && refRate ? extractFrames(refPcm, refRate) : null;
    const morae = splitMorae(kana || text);
    const hasAccent = morae.length >= 2 && morae.length <= 8 && pitch !== null && pitch !== '' && Number.isFinite(Number(pitch));
    const accentCore = hasAccent ? Number(pitch) : null;

    const dynamics = scoreDynamics(user);
    const timing = scoreTiming(
      user.speechDuration,
      ref ? ref.speechDuration : 0,
      speechRate,
      morae.length
    );

    const advice = [];
    let mode = 'sentence';
    let pitchScore = 75;
    let wordReport = null;
    let userContour = resampleContour(user.voiced, user.baselineHz, hasAccent ? 24 : 32);
    let refContour = ref && ref.voiced.length >= 4 ? resampleContour(ref.voiced, ref.baselineHz, hasAccent ? 24 : 32) : [];

    if (hasAccent) {
      const measured = measureWordAccent(user.voiced, morae, accentCore);
      if (measured && !measured.incomplete) {
        mode = 'word';
        wordReport = measured;
        pitchScore = measured.pitchScore;
        const typeLabel = accentTypeName(accentCore, morae.length);
        const firstGap = measured.transitions[0] === 1 && measured.deltas[0] < 1.35;

        if (firstGap) {
          advice.push(`第 1 拍「${morae[0]}」到第 2 拍「${morae[1]}」抬升不够明显，起音压低一点会更自然。`);
        }
        if (!measured.observable) {
          advice.push(`此词为${typeLabel}，单读时尾拍保持高位，接助词（如「が・は」）后再落调。`);
        } else if (!measured.coreHit && accentCore === 0) {
          const dropKana = morae[Math.max(0, measured.detectedCore - 1)] || '';
          advice.push(`${typeLabel}在「${dropKana}」后出现降调，试着把后半拍平稳托在高位不下滑。`);
        } else if (!measured.coreHit && measured.detectedCore && measured.detectedCore < accentCore) {
          advice.push(`降调核提前落在了第 ${measured.detectedCore} 拍「${morae[measured.detectedCore - 1]}」，应保持高位到第 ${accentCore} 拍「${morae[accentCore - 1]}」后再降。`);
        } else if (!measured.coreHit) {
          advice.push(`重音核在第 ${accentCore} 拍「${morae[accentCore - 1]}」，这一拍后需要明显往下落约 2–3 个半音。`);
        }
        if (measured.span < 1.35) {
          advice.push(`整词音高起伏偏平（${measured.span} 半音），可把高低拍拉开约 3–4 半音。`);
        } else if (measured.span > 7.5) {
          advice.push(`音高跨度偏大（${measured.span} 半音），收轻一点会更接近日常自然东京音。`);
        }
      } else if (measured && measured.incomplete) {
        advice.push(`第 ${measured.missingIndex + 1} 拍「${morae[measured.missingIndex] || ''}」声音偏弱或有停顿，建议连贯读完整个词。`);
      }
    }

    if (mode === 'sentence') {
      const span = userContour.filter((v) => v != null);
      const userSpan = span.length ? Math.max(...span) - Math.min(...span) : 0;
      if (refContour.length && userContour.length) {
        const corr = pearson(userContour, refContour);
        const envCorr = pearson(
          resampleEnergy(user.frames, user.start, user.end, 24),
          resampleEnergy(ref.frames, ref.start, ref.end, 24)
        );
        const pitchFromCorr = corr == null ? 72 : clamp(52 + corr * 46, 30, 98);
        pitchScore = Math.round(pitchFromCorr);
        if (envCorr != null) {
          const rhythmFromEnv = clamp(55 + envCorr * 42, 35, 98);
          timing.score = Math.round(timing.score * 0.65 + rhythmFromEnv * 0.35);
        }
        if (corr != null && corr < 0.25) {
          advice.push('整体语调起伏与示范曲线偏差较大，建议先听一遍示范的重音停顿再跟读。');
        } else if (corr != null && corr < 0.55) {
          advice.push('语调走向大致接近，注意句中重音词的抬升与句尾自然收落。');
        }
      } else {
        pitchScore = userSpan >= 2 && userSpan <= 11 ? 82 : userSpan < 1.5 ? 64 : 74;
        if (userSpan < 1.6) {
          advice.push('整句语调偏平，试着在重点词处做轻重高低起伏，句尾自然落音。');
        }
      }
    }

    if (timing.tip) advice.push(timing.tip);
    for (const t of dynamics.tips) advice.push(t);

    const overallScore = Math.round(clamp(
      pitchScore * (ref || mode === 'word' ? 0.58 : 0.45) +
      timing.score * (ref ? 0.27 : 0.30) +
      dynamics.score * (ref || mode === 'word' ? 0.15 : 0.25),
      20,
      99
    ));

    if (!advice.length) {
      if (overallScore >= 86) {
        advice.push(mode === 'word'
          ? `音调走向与${accentTypeName(accentCore, morae.length)}高度吻合，节奏稳定清晰。`
          : '语调起伏与示范贴合度很高，语速和清晰度都很稳！');
      } else {
        advice.push('整体表现不错，可用「原声→自录 交替对比」再细听一遍起伏细节。');
      }
    }

    const grade = overallScore >= 88 ? '优秀' : overallScore >= 76 ? '良好' : overallScore >= 62 ? '接近' : '再练一次';

    return {
      ok: true,
      mode,
      overallScore,
      grade,
      scores: {
        pitch: pitchScore,
        timing: timing.score,
        clarity: dynamics.score
      },
      userDuration: user.speechDuration,
      refDuration: ref ? ref.speechDuration : null,
      timingRatio: timing.ratio,
      timingPct: timing.pct,
      baselineHz: user.baselineHz,
      hasRefAudio: !!ref,
      wordReport,
      userContour,
      refContour,
      morae,
      accentCore,
      advice: advice.slice(0, 3)
    };
  }

  function fetchArrayBuffer(url) {
    return new Promise((resolve, reject) => {
      if (typeof fetch === 'function' && !/^file:/i.test(window.location?.protocol || '')) {
        fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))))
          .then(resolve).catch(reject);
        return;
      }
      // On Android WebView file://, XHR works cleanly with allowUniversalAccessFromFileURLs
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url, true);
      xhr.responseType = 'arraybuffer';
      xhr.onload = () => {
        if ((xhr.status === 200 || xhr.status === 0) && xhr.response && xhr.response.byteLength > 64) {
          resolve(xhr.response);
        } else {
          reject(new Error('XHR ' + xhr.status));
        }
      };
      xhr.onerror = () => reject(new Error('XHR error'));
      xhr.send();
    });
  }

  function decodeAudioDataCompat(ctx, arrayBuffer) {
    const copy = arrayBuffer.slice(0);
    return new Promise((resolve, reject) => {
      try {
        const ret = ctx.decodeAudioData(copy, resolve, reject);
        if (ret && typeof ret.then === 'function') {
          ret.then(resolve, reject);
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  async function decodeToMonoPcm(ctx, arrayBuffer) {
    const audioBuffer = await decodeAudioDataCompat(ctx, arrayBuffer);
    const channels = audioBuffer.numberOfChannels;
    const len = audioBuffer.length;
    if (channels === 1) {
      return { pcm: audioBuffer.getChannelData(0), sampleRate: audioBuffer.sampleRate };
    }
    const mixed = new Float32Array(len);
    for (let c = 0; c < channels; c++) {
      const ch = audioBuffer.getChannelData(c);
      for (let i = 0; i < len; i++) mixed[i] += ch[i] / channels;
    }
    return { pcm: mixed, sampleRate: audioBuffer.sampleRate };
  }

  async function evaluateAudio({ userBlob, refUrl = '', kana = '', pitch = null, text = '', speechRate = 1 }) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx || !userBlob) {
      return { ok: false, reason: '当前环境不支持离线声学解码。' };
    }
    const ctx = new AudioCtx();
    try {
      const userBuf = await userBlob.arrayBuffer();
      const userDecoded = await decodeToMonoPcm(ctx, userBuf);
      let refDecoded = null;
      if (refUrl) {
        try {
          const refBuf = await fetchArrayBuffer(refUrl);
          refDecoded = await decodeToMonoPcm(ctx, refBuf);
        } catch (_) {
          refDecoded = null;
        }
      }
      return evaluatePcm({
        userPcm: userDecoded.pcm,
        userRate: userDecoded.sampleRate,
        refPcm: refDecoded ? refDecoded.pcm : null,
        refRate: refDecoded ? refDecoded.sampleRate : null,
        kana,
        pitch,
        text,
        speechRate
      });
    } catch (_) {
      return { ok: false, reason: '音频解码失败，仍可正常点击原声与自录交替对比。' };
    } finally {
      try { await ctx.close(); } catch (_) {}
    }
  }

  function renderCurveSvg(report) {
    const W = 280;
    const H = 68;
    const padX = 16;
    const padTop = 10;
    const padBot = report.mode === 'word' && report.wordReport ? 20 : 10;
    const innerW = W - padX * 2;
    const innerH = H - padTop - padBot;
    const mapY = (st) => {
      const clamped = clamp(st, -6, 6);
      return round(padTop + ((6 - clamped) / 12) * innerH);
    };

    if (report.mode === 'word' && report.wordReport) {
      const moras = report.wordReport.moras;
      const n = moras.length;
      const xAt = (i) => round(padX + (n === 1 ? innerW / 2 : (i / (n - 1)) * innerW));
      const targetPts = moras.map((m, i) => `${xAt(i)},${mapY(m.target === 'H' ? 2.4 : -2.2)}`).join(' ');
      const userPts = moras.map((m, i) => `${xAt(i)},${mapY(m.stDisplay)}`).join(' ');
      const dots = moras.map((m, i) =>
        `<circle cx="${xAt(i)}" cy="${mapY(m.stDisplay)}" r="3.4" class="se-dot-user"/>` +
        `<text x="${xAt(i)}" y="${H - 4}" text-anchor="middle" class="se-mora">${m.kana}</text>`
      ).join('');
      return `<svg class="se-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="音调走向对比图">` +
        `<line x1="${padX}" y1="${mapY(0)}" x2="${W - padX}" y2="${mapY(0)}" class="se-midline"/>` +
        `<polyline points="${targetPts}" class="se-line-ref"/>` +
        `<polyline points="${userPts}" class="se-line-user"/>` +
        dots + `</svg>`;
    }

    const buildPath = (arr) => {
      if (!arr || arr.length < 2) return '';
      const step = innerW / (arr.length - 1);
      let d = '';
      let pen = false;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] == null) { pen = false; continue; }
        const x = round(padX + i * step);
        const y = mapY(arr[i]);
        d += (pen ? ' L ' : 'M ') + x + ' ' + y;
        pen = true;
      }
      return d;
    };
    const refPath = buildPath(report.refContour);
    const userPath = buildPath(report.userContour);
    return `<svg class="se-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="语调轮廓对比图">` +
      `<line x1="${padX}" y1="${mapY(0)}" x2="${W - padX}" y2="${mapY(0)}" class="se-midline"/>` +
      (refPath ? `<path d="${refPath}" class="se-line-ref"/>` : '') +
      (userPath ? `<path d="${userPath}" class="se-line-user"/>` : '') +
      `</svg>`;
  }

  globalThis.KotoShadowEval = {
    splitMorae,
    accentPattern,
    evaluatePcm,
    evaluateAudio,
    renderCurveSvg
  };
})();
