'use strict';
const $ = id => document.getElementById(id);
const icon = (name, cls='') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const root = document.documentElement;
const languages = ['ja','en','zh'];
const langTags = ['ja','en','zh-Hans'];
const paths = ['overview','demo','history','research','works'];
const sections = ['demo','production','sound','history','research','works'];
const labels = ['Kanji transfer','Content review','Sound design','Design history','Research questions','Portfolio'];
const metrics = ['7,295','8,421','36','7','30'];
const sample = [
  // KOTO curated entries v-n4-24, v-n3-01, v-n4-60, v-n3-08.
  // Distractors each come from the same KOTO level as the target.
  {jp:'図書館',zh:'图书馆',kana:'としょかん',romaji:'toshokan',mora:['と','しょ','か','ん'],pitch:0,
    meanings:['医院','图书馆','建筑物','公园'],readings:['じゅうしょ','びょういん','としょかん','じゅぎょう']},
  {jp:'経験',zh:'经验、经历',kana:'けいけん',romaji:'keiken',mora:['け','い','け','ん'],pitch:0,
    meanings:['联系、联络','结果','环境','经验、经历'],readings:['けいけん','かんけい','かいぜん','けっか']},
  {jp:'大切',zh:'重要的；珍惜的',kana:'たいせつ',romaji:'taisetsu',mora:['た','い','せ','つ'],pitch:0,
    meanings:['重要的；珍惜的','快乐的、有趣的','方便、便利','远的'],readings:['ひつよう','たのしい','ちかい','たいせつ']},
  {jp:'準備',zh:'准备',kana:'じゅんび',romaji:'junbi',mora:['じゅ','ん','び'],pitch:1,
    meanings:['申请','确认','准备','实施'],readings:['じっし','じゅんび','じょうきょう','しんせい']}
];
const safeURL = value => {
  try { const url = new URL(value); return ['https:','http:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
};
const studyURL = safeURL(window.KOTO_LINKS.study) || '../koto/index.html';
const keigoURL = safeURL(window.KOTO_LINKS.keigo);
const winBaseURL = safeURL(window.KOTO_LINKS.win);
const apkBaseURL = safeURL(window.KOTO_LINKS.apk);
const dlMirrors = Array.isArray(window.KOTO_LINKS.mirrors) && window.KOTO_LINKS.mirrors.length ? window.KOTO_LINKS.mirrors : [''];
const readSetting = (key) => { try {return localStorage.getItem('koto-portfolio-'+key)} catch {return null} };
const saveSetting = (key,v) => {try {localStorage.setItem('koto-portfolio-'+key,v)} catch {}};
let lang = languages.includes(readSetting('lang')) ? readSetting('lang') : 'ja';
const savedMirror = readSetting('mirror');
const navLang = navigator.language || '';
const isHkTwMo = /^zh-(hk|tw|mo|hant)/i.test(navLang);
const prefersCnMirror = lang === 'zh' || /^zh/i.test(navLang);
const defaultMirrorIdx = isHkTwMo ? Math.min(1, dlMirrors.length - 1) : (prefersCnMirror ? 0 : dlMirrors.length - 1);
let mirrorIdx = (savedMirror !== null && +savedMirror >= 0 && +savedMirror < dlMirrors.length)
  ? +savedMirror : defaultMirrorIdx;
const isInAppBrowser = /BiliApp|MicroMessenger|QQ\/|Weibo|ByteLocale|TikTok/i.test(navigator.userAgent || '');
const buildDownloadURL = (base) => {
  if (!base) return '';
  const prefix = dlMirrors[mirrorIdx] || '';
  return prefix ? (prefix + base) : base;
};
const syncDownloadLinks = () => {
  const winHref = buildDownloadURL(winBaseURL);
  const apkHref = buildDownloadURL(apkBaseURL);
  document.querySelectorAll('[data-win]').forEach(a => { if (winHref) a.setAttribute('href', winHref); });
  document.querySelectorAll('[data-apk]').forEach(a => { if (apkHref) a.setAttribute('href', apkHref); });
  document.querySelectorAll('[data-mirror]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.mirror === mirrorIdx));
};
let t, locale, word=0, mode=0, chosen=[null,null], step=0, track=0, rate=1, milestone=MILESTONES.length-1;
const two = n => String(n).padStart(2,'0');
const fill = (id,html) => { $(id).innerHTML=html };
const button = (attrs,content,cls='') => `<button type="button" class="${cls}" ${attrs}>${content}</button>`;
function section(i, intro='') {
  return `<div class="section-heading">
      <div class="eyebrow"><b>${two(i+1)}</b><i></i>${labels[i]}</div>
      <h2 id="${sections[i]}-title">${t.headings[i]}</h2>
      ${intro?`<p class="lead">${intro}</p>`:''}
      ${i===0?`<div class="part-index"><a href="#production">${t.demoLinks[0]}${icon('down')}</a><a href="#sound">${t.demoLinks[1]}${icon('down')}</a></div>`:''}
    </div>`;
}
function stats() {
  return t.stats.map(([unit,text],i)=>`<div class="metric">
    <dt>${text}</dt><dd>${icon(['book','wave','pen','exam','pages'][i])}<span>${metrics[i]}</span><small>${unit}</small></dd>
  </div>`).join('');
}
function heading() {
  document.title = 'KOTO 4.2.4 — '+t.title;
  document.querySelector('meta[name="description"]').content=t.intro.replace('<br>',' ');
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===lang));
  $('nav').setAttribute('aria-label',t.menu);
  fill('nav',paths.map((path,i)=>`<a href="#${path}">${t.nav[i]}</a>`).join(''));
  fill('intro',`<div class="eyebrow hero-tag"><i></i>Research through Design <span>v4.2.4</span></div>
    <h1>KOTO<span class="seal" lang="ja" aria-hidden="true">こと</span></h1>
    <p class="headline">${t.headline}</p><p class="intro-text">${t.intro}</p>
    <div class="author"><span>${t.author}</span><em>×</em><span>${t.ai}</span><em>×</em><span>${t.study}</span></div>
    <div class="hero-actions"><a class="btn primary" data-study href="../koto/index.html">${t.open}${icon('open')}</a>
    <a class="btn" href="#demo">${icon('play')}${t.try}</a></div>
    ${(winBaseURL || apkBaseURL) ? `<div class="hero-downloads" role="group" aria-label="${t.downloadsLabel}">
      ${winBaseURL ? `<a class="dl-btn" data-win href="${buildDownloadURL(winBaseURL)}" download="KOTO-4.2.4.exe">${icon('desktop')}<span><b>${t.dlWin}</b><small>${t.dlWinMeta}</small></span>${icon('down','dl-arrow')}</a>` : ''}
      ${apkBaseURL ? `<a class="dl-btn" data-apk href="${buildDownloadURL(apkBaseURL)}" download="KOTO-4.2.4.apk">${icon('phone')}<span><b>${t.dlApk}</b><small>${t.dlApkMeta}</small></span>${icon('down','dl-arrow')}</a>` : ''}
      <button type="button" class="dl-btn dl-apple" data-apple-guide>${icon('apple')}<span><b>${t.dlApple}</b><small>${t.dlAppleMeta}</small></span>${icon('open','dl-arrow')}</button>
    </div>
    <div class="dl-routes" role="group" aria-label="${t.dlRouteLabel}"><span>${t.dlRouteLabel}</span>${dlMirrors.map((_,i)=>button(`data-mirror="${i}" aria-pressed="${i===mirrorIdx}"`,t.dlRoutes[i]||('#'+(i+1)))).join('')}</div>
    <p class="dl-tip${isInAppBrowser?' is-warn':''}">${isInAppBrowser ? t.dlInAppWarn : t.dlParseTip}</p>` : ''}`);
  fill('scale',stats());
  menu(false);
  appearance();
  activeSection();
}
function menu(open) {
  const toggle=$('nav-toggle');
  toggle.setAttribute('aria-expanded',open);
  toggle.setAttribute('aria-label',open?t.close:t.menu);
  toggle.innerHTML=icon(open?'close':'menu');
  $('nav').classList.toggle('is-open',open);
}
function activeSection() {
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
  const matched = paths.filter(id=>$(id).getBoundingClientRect().top<=innerHeight*.34);
  const active=atEnd?'works':(matched[matched.length-1]||'overview');
  for(const el of $('nav').children) {
    if(el.hash==='#'+active) el.setAttribute('aria-current','location');
    else el.removeAttribute('aria-current');
  }
}
function appearance() {
  const dark = root.dataset.theme==='dark';
  document.querySelector('meta[name="theme-color"]').content=dark?'#1b201f':'#f5f0e6';
  if ($('printscape').dataset.theme!==root.dataset.theme) {
    paintLandscape(dark);
    $('printscape').dataset.theme=root.dataset.theme;
  }
  const theme=$('theme');
  theme.innerHTML=icon(dark?'sun':'moon');
  theme.title=dark?t.toLight:t.toDark;
  theme.setAttribute('aria-label',theme.title);
  theme.setAttribute('aria-pressed',dark);
}
function pitchChart(w) {
  const high=w.mora.map((_,i)=>w.pitch===1?i===0:i>0);
  const pos=i=>[i*40+20,high[i]?7:25];
  const points=high.map((_,i)=>pos(i).join(',')).join(' ');
  return `<div class="pitch"><span>${t.accent}  ${w.pitch?'①':'⓪'}</span>
    <div lang="ja"><svg aria-hidden="true" viewBox="0 0 ${40*high.length} 32"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2"/>
    ${high.map((_,i)=>`<circle cx="${pos(i)[0]}" cy="${pos(i)[1]}" r="4" fill="currentColor"/>`).join('')}</svg>
    <div>${w.mora.map(m=>`<span>${m}</span>`).join('')}</div></div>
    <small>${t.provisional}</small></div>`;
}
function quiz(focus=false) {
  const w=sample[word], reveal=chosen[1]!==null;
  const choices=mode?w.readings:w.meanings;
  const grade=i=>chosen[i]===null?'':(chosen[i]===(i?w.kana:w.zh)?'check':'close');
  const steps=[t.traditional,t.hidden].map((text,i)=>button(`data-mode="${i}" aria-pressed="${mode===i}"`,
    `<span class="mononum">${String.fromCharCode(65+i)}</span>${text}${grade(i)?icon(grade(i)):''}`)).join('');
  const challenge=`<div class="question">
    <p id="quiz-prompt" tabindex="-1">${mode?t.promptB:t.promptA}</p>
    <div id="stimulus" lang="${mode?'zh-Hans':'ja'}">${mode?w.zh:w.jp}</div>
    <div class="choices" role="group" aria-labelledby="quiz-prompt">
      ${choices.map((v,i)=>button(`data-option="${i}" lang="${mode?'ja':'zh-Hans'}"`,`<span class="mononum">${i+1}</span>${v}`)).join('')}
    </div>
    <p class="hint">${mode?t.after:t.before}</p>
  </div>`;
  const answer=reveal?`<div class="result">
    <h3 id="quiz-prompt" tabindex="-1">${t.reveal}</h3>
    <div class="reveal-row"><div><strong lang="ja">${w.jp}</strong>
      <span lang="ja">${w.kana}</span> · ${w.romaji} <span lang="zh-Hans">${w.zh}</span>
      ${button('data-play="word"',icon('audio')+t.listen,'inline-link')}</div>
      ${pitchChart(w)}</div>
    <div class="responses">${chosen.map((v,i)=>v===null?'':`<div class="${grade(i)}">
      ${icon(grade(i))}<b>${i?'B':'A'} · ${grade(i)==='check'?t.good:t.bad}</b>
      <span lang="${i?'ja':'zh-Hans'}">${v}</span></div>`).join('')}</div>
    <p>${t.contrast}</p></div>`:'';
  fill('exercise',`<div class="quiz-top">
    <div class="switch modes" role="group" aria-label="${t.nav[1]}">${steps}</div>
    <span class="count">${t.word} &nbsp; ${two(word+1)} / 04</span></div>
    <div class="quiz-body">${reveal?answer:challenge}</div>
    <div class="quiz-bottom">${button('data-reset',icon('redo')+t.reset,'inline-link')}
      <code>mean_kana</code>${button('data-next',t.next+icon('arrow'),'inline-link')}</div>`);
  if(focus) $('quiz-prompt').focus({preventScroll:true});
}
function produce() {
  fill('process',`<div class="route">${t.stages.map((s,i)=>button(`data-step="${i}" aria-pressed="${i===step}" aria-controls="rule"`,
    `<span class="route-badge">${icon(['pen','layers','inspect'][i])}</span><span><small>0${i+1}</small>${s}</span>${i!==2?icon('arrow'):''}`)).join('')}</div>
    <div id="rule" aria-live="polite"><h3>${t.process[step][0]}</h3><p>${t.process[step][1]}</p></div>`);
}
function production() {
  fill('production',section(1,t.pipeIntro)+`<div class="pipeline"><div id="process"></div>
    <aside class="audit"><div><b>N5</b><small>${t.corrected}</small><strong>509 <span>/ 554</span></strong></div>
      <div><b>N4–N1</b><small>${t.corrected}</small><strong>2,377 <span>/ 6,741</span></strong></div>
      <div><b>N5–N1</b><small>${t.residue}</small><strong>0</strong></div></aside></div>
    <p class="note">${t.audit}</p>`);
  produce();
}

// Absolute sample peaks from 86 equal windows of the bundled sakura.mp3.
// These show the reference recording only, never a learner or a pitch measurement.
const peaks=[0,0,0,1,1,2,3,3,5,6,9,8,10,9,18,21,79,149,163,188,195,179,178,166,111,93,109,72,47,14,5,4,5,3,1,1,0,0,0,2,29,56,22,23,23,53,123,156,160,169,170,177,176,176,175,173,128,30,54,130,141,131,127,123,126,122,124,155,120,141,173,150,144,166,49,19,16,11,5,4,2,1,0,0,0,0];
const rates=[.7,.85,1];
function renderTrack() {
  fill('track',`<div class="steps">${t.flow.map((name,i)=>button(`data-track="${i}" aria-pressed="${i===track}" aria-controls="track-info"`,
    icon(['audio','mic','wave','redo'][i])+name)).join('')}</div><p id="track-info" aria-live="polite">${t.flowInfo[track]}</p>`);
}
function reference() {
  fill('sound',section(2,t.voiceIntro)+`<div class="listening">
    <div class="sound-sample">
      <div class="player-head"><div class="phrase" lang="ja"><span>さ</span><span>く</span><span>ら</span></div>
        <div class="switch rates" aria-label="${t.speed}" role="group">
        ${rates.map(r=>button(`data-rate="${r}" aria-pressed="${rate===r}"`,'×'+(r===1?'1.0':r))).join('')}</div></div>
      <div class="waveform" aria-hidden="true">${peaks.map(v=>`<i style="height:${Math.max(3,Math.sqrt(v)*6.6)}%"></i>`).join('')}</div>
      <div class="play-controls">${button('data-play="sample"',icon('play')+t.voice,'btn primary')}${button('data-play="beats"',icon('wave')+t.beats,'btn')}</div>
      <p class="note">${t.phonetic}</p>
    </div>
    <div class="shadow">
      <span class="tag">${t.schema}</span><h3>${t.shadow}</h3><p>${t.shadowIntro}</p><div id="track"></div>
      <p class="note">${t.mic}</p>
    </div></div>
    <div id="telemetry"><div><h3>${t.telemetry}</h3><span class="tag">${t.instrument}</span>
        <p class="note">${t.instrumentNote}</p></div>
      <table><thead><tr>${t.columns.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${[t.with,t.without].map(k=>`<tr><th scope="row">${k}</th><td>—</td><td>—</td><td>—</td></tr>`).join('')}</tbody></table>
      <details><summary>${t.more}</summary><p>${t.method}</p></details>
    </div>`);
  renderTrack();
}
let player=null, nowPlaying='', frame=0, noticeTimer;
function stopAudio() {
  if (player) {
    player.onended=player.onerror=null;
    player.pause();
    player=null;
  }
  cancelAnimationFrame(frame);
  const trigger=nowPlaying && document.querySelector('[data-play="'+nowPlaying+'"]');
  if(trigger){
    trigger.classList.remove('playing');
    trigger.querySelector('use').setAttribute('href','#'+({word:'audio',sample:'play',beats:'wave'})[nowPlaying]);
  }
  nowPlaying='';
  document.querySelectorAll('.phrase .on,.waveform .on').forEach(el=>el.classList.remove('on'));
}
function play(kind) {
  const repeat=kind===nowPlaying;
  stopAudio();
  $('notice').textContent='';
  if(repeat) return;
  const clips=kind==='word'?[sample[word].romaji]:kind==='sample'?['sakura']:['sa','ku','ra'];
  const trigger=document.querySelector('[data-play="'+kind+'"]');
  const bars=document.querySelectorAll('.waveform i'), beats=document.querySelectorAll('.phrase span');
  trigger.classList.add('playing');
  trigger.querySelector('use').setAttribute('href','#pause');
  nowPlaying=kind;
  function run(i) {
    const audio=player=new Audio('audio/'+clips[i]+'.mp3');
    audio.playbackRate=kind==='beats' ? 0.7 : kind==='word' ? 1 : rate;
    const failed=()=>{
      if(player!==audio) return;
      stopAudio();
      $('notice').textContent=t.audioErr;
      clearTimeout(noticeTimer);
      noticeTimer=setTimeout(()=>$('notice').textContent='',4000);
    };
    audio.onerror=failed;
    audio.onended=()=> {
      if(player!==audio)return;
      cancelAnimationFrame(frame);
      if(i+1<clips.length)run(i+1);
      else stopAudio();
    };
    if(kind==='beats') beats.forEach((el,j)=>el.classList.toggle('on',j===i));
    const progress=()=>{
      if(player!==audio)return;
      const fraction=(i+audio.currentTime/audio.duration)/clips.length;
      bars.forEach((el,j)=>el.classList.toggle('on',j/bars.length<fraction));
      frame=requestAnimationFrame(progress);
    };
    if(kind!=='word') frame=requestAnimationFrame(progress);
    audio.play().catch(failed);
  }
  run(0);
}
function timeline() {
  const list=MILESTONES.map(([v,date,...data],i)=>{
    const [title,detail]=data[locale], active=i===milestone;
    return `<li>${button(`id="v${i}" data-version="${i}" aria-expanded="${active}" aria-controls="milestone-${i}"`,
      `<b>${v}</b><span>${title}</span>${icon('arrow')}`)}
      <div id="milestone-${i}" class="milestone" role="region" aria-labelledby="v${i}" ${active?'':'hidden'}>
        <small>${date||(i===0?t.origin:t.rebuild)}</small><div class="version">v${v}</div>
        <h3>${title}</h3><p>${detail}</p><span class="edition">${two(i+1)} / ${MILESTONES.length}</span>
      </div></li>`;
  }).join('');
  fill('history',section(3,t.timeline)+`<ol class="timeline">${list}</ol>`);
}
function questions() {
  return t.rq.map(([title,q],i)=>`<div class="rq"><span>RQ${i+1}</span><h3>${title}</h3><p>${q}</p></div>`).join('');
}
function attribution() {
  return `<p class="sources">${t.provenance}<br>${t.source} &nbsp; RESEARCH_NOTES.md &nbsp; / &nbsp; EVOLUTION_LOG.md &nbsp; · &nbsp; 2026.12.27</p>`;
}
function research() {
  fill('research',section(4)+`<div class="questions">${questions()}</div>
    <div class="boundaries">${[t.evidence,t.pending].map((name,i)=>`<div>
      <h3>${icon(i?'inspect':'check')}${name}</h3><p>${t.bounds[2*i]}</p><p>${t.bounds[2*i+1]}</p></div>`).join('')}
    </div><details class="scope"><summary>${t.scope}</summary><p>${t.scopeNote}</p></details>`);
  fill('works',section(5)+`<div class="works"><article>
    <div class="eyebrow">${t.main}</div><h3>KOTO <small>4.2.4</small></h3><p>${t.project}</p>
    <div class="work-links">
      <a href="../koto/index.html" class="inline-link" data-study>${t.open}${icon('open')}</a>
      ${winBaseURL ? `<a href="${buildDownloadURL(winBaseURL)}" class="inline-link" data-win download="KOTO-4.2.4.exe">${icon('desktop')}${t.dlWin}${icon('down')}</a>` : ''}
      ${apkBaseURL ? `<a href="${buildDownloadURL(apkBaseURL)}" class="inline-link" data-apk download="KOTO-4.2.4.apk">${icon('phone')}${t.dlApk}${icon('down')}</a>` : ''}
      <button type="button" class="inline-link" data-apple-guide>${icon('apple')}${t.dlApple}${icon('open')}</button>
    </div>
    </article><article>
    <div class="eyebrow">${t.sister}</div><h3>KeigoLab <small>${t.keigo}</small></h3><p>${t.keigoDesc}</p>
    ${keigoURL?`<a id="keigo" class="inline-link">${t.visit}${icon('open')}</a>`:''}
    </article></div>
    <div class="print-action">${button('id="print"',icon('printer')+t.print,'btn primary')}
      <a class="btn" href="KOTO-4.1.0-${lang}.pdf" download>${t.download}${icon('down')}</a></div>`);
  if(keigoURL) $('keigo').href=keigoURL;
  document.querySelectorAll('[data-study]').forEach(a=>{
    a.setAttribute('href',studyURL);
    a.setAttribute('aria-label','KOTO 4.2.4 · '+t.open);
  });
  document.querySelectorAll('[data-win]').forEach(a=>{
    a.setAttribute('aria-label','KOTO 4.2.4 · '+t.dlWin+' ('+t.dlWinMeta+')');
  });
  document.querySelectorAll('[data-apk]').forEach(a=>{
    a.setAttribute('aria-label','KOTO 4.2.4 · '+t.dlApk+' ('+t.dlApkMeta+')');
  });
  fill('footer',`<div><strong>KOTO</strong> &nbsp; / &nbsp; 4.2.4</div>${attribution()}<a href="#top" class="inline-link">${t.back}${icon('down')}</a>`);
}
function brief() {
  const url = /^https?:/.test(studyURL) ? studyURL : /^https?:/.test(location.href) ? new URL(studyURL,location.href).href : '';
  fill('brief',`<header><img src="mark.svg" width="38" height="38" alt=""><div class="eyebrow">Research through Design · ${t.brief}</div>
    <h1>KOTO <small>4.2.4</small></h1><h2>${t.headline}</h2>
    <p>${t.intro.replace('<br>',' ')}</p><p>${t.author} &nbsp; × &nbsp; ${t.ai} &nbsp; × &nbsp; ${t.study}</p>
    <p>${t.authorRole}</p></header><dl class="scale">${stats()}</dl>
    <h2>${t.design}</h2>
    <dl class="brief-decisions">
      <div><dt>mean_kana</dt><dd>${t.abstract}</dd></div>
      <div><dt>${t.stages[2]}</dt><dd>${MILESTONES[9][locale+2][1]}</dd></div>
      <div><dt>${t.shadow}</dt><dd>×0.7 / ×0.85 / ×1.0 &nbsp; ${t.abstractVoice}</dd></div>
      <div><dt>SM-2</dt><dd>${MILESTONES[12][locale+2][1]}</dd></div>
    </dl>
    <h2>${t.headings[4]}</h2><div class="questions">${questions()}</div>
    <div class="boundaries"><div><h3>${t.evidence}</h3><p>${t.bounds[0]} ${t.bounds[1]}</p></div>
    <div><h3>${t.pending}</h3><p>${t.bounds[2]} ${t.bounds[3]}</p></div></div>
    <footer>${attribution()}<p>KeigoLab · ${t.keigo}</p>${url?'<a id="brief-url"></a>':''}</footer>`);
  if(url) { $('brief-url').textContent=url; $('brief-url').href=url; }
}
function render() {
  t=COPY[lang];
  locale=languages.indexOf(lang);
  root.lang=langTags[locale];
  heading();
  fill('demo',section(0,t.demoIntro)+`<div id="exercise" aria-live="polite"></div><p class="note">${t.demoNote}</p>`);
  quiz();
  production();
  reference();
  timeline();
  research();
  sections.forEach(id=>$(id).setAttribute('aria-labelledby',id+'-title'));
  brief();
}
function restart(nextMode) {
  stopAudio();
  mode=nextMode;
  chosen=[null,null];
  quiz(true);
}
function openAppleModal() {
  const old = $('apple-modal');
  if (old) old.remove();
  const backdrop = document.createElement('div');
  backdrop.id = 'apple-modal';
  backdrop.className = 'apple-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = `<div class="apple-modal">
    <button type="button" class="apple-modal-close" data-apple-close aria-label="${t.close}">${icon('close')}</button>
    <div class="eyebrow">APPLE · PWA</div>
    <h3>${t.appleTitle}</h3>
    <p class="apple-modal-lead">${t.appleLead}</p>
    <ol class="apple-modal-steps">${t.appleSteps.map(([title, desc], i) => `<li><b>${i + 1}</b><div><strong>${title}</strong><p>${desc}</p></div></li>`).join('')}</ol>
    <div class="apple-modal-actions">
      <a class="btn primary" href="${studyURL}">${t.appleOpenNow}${icon('open')}</a>
      <button type="button" class="btn" data-apple-close>${t.close}</button>
    </div>
  </div>`;
  backdrop.addEventListener('click', (ev) => {
    if (ev.target === backdrop || ev.target.closest('[data-apple-close]')) backdrop.remove();
  });
  document.body.appendChild(backdrop);
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') $('apple-modal')?.remove();
});
document.addEventListener('click',event=>{
  const el=event.target.closest('button, a');
  if(!event.target.closest('#nav-toggle') && $('nav').classList.contains('is-open'))menu(false);
  if(!el)return;
  const d=el.dataset;
  if(d.appleGuide !== undefined) { openAppleModal(); return; }
  if(el.id==='nav-toggle') menu(el.getAttribute('aria-expanded')!=='true');
  if(el.id==='print') window.print();
  if(d.lang && d.lang!==lang) {
    stopAudio();
    const expanded=[...document.querySelectorAll('details')].map(n=>n.open);
    const anchor=['exercise','process','telemetry','history','research','works',...sections]
      .map($).filter(n=>n && n.getBoundingClientRect().top<innerHeight*.4)
      .sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];
    const top=anchor?.getBoundingClientRect().top;
    lang=d.lang;
    saveSetting('lang',lang);
    $('notice').textContent='';
    render();
    document.querySelectorAll('details').forEach((n,i)=>{n.open=expanded[i]});
    if(anchor) scrollBy({top:$(anchor.id).getBoundingClientRect().top-top,behavior:'instant'});
    activeSection();
  }
  if(el.id==='theme'){
    root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
    saveSetting('theme',root.dataset.theme);
    appearance();
  }
  if('option' in d) {
    const w=sample[word];
    chosen[mode]=(mode?w.readings:w.meanings)[+d.option];
    mode=1;
    quiz(true);
    if(chosen[1]!==null)play('word');
  } else if('mode' in d) restart(+d.mode);
  else if('reset' in d)restart(0);
  else if('next' in d) {word=(word+1)%sample.length;restart(0)}
  else if('step' in d) {
    step=+d.step; produce(); document.querySelector('[data-step="'+step+'"]').focus({preventScroll:true});
  } else if('track' in d) {
    track=+d.track; renderTrack(); document.querySelector('[data-track="'+track+'"]').focus({preventScroll:true});
  } else if('version' in d) {
    const old=$('v'+milestone);
    old.setAttribute('aria-expanded','false');
    $('milestone-'+milestone).hidden=true;
    milestone=+d.version;
    $('milestone-'+milestone).hidden=false;
    el.setAttribute('aria-expanded','true');
    if(matchMedia('(max-width: 760px)').matches) el.scrollIntoView({block:'start'});
  } else if('rate' in d){
    rate=+d.rate;
    if(nowPlaying==='sample')player.playbackRate=rate;
    document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',b===el));
  } else if('mirror' in d) {
    mirrorIdx = +d.mirror;
    saveSetting('mirror', String(mirrorIdx));
    syncDownloadLinks();
    $('notice').textContent = t.dlRouteLabel + ' · ' + (t.dlRoutes[mirrorIdx] || '');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(()=>$('notice').textContent='', 2400);
  } else if(d.play)play(d.play);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && $('nav').classList.contains('is-open')){
    menu(false);$('nav-toggle').focus();
  }
});
window.addEventListener('pagehide',stopAudio);
window.addEventListener('scroll',activeSection,{passive:true});
render();
activeSection();
