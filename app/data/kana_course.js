window.KOTO_DATA = window.KOTO_DATA || {};

(function () {
  const basicMeta = {
    あ:['a','安','阿','あい（爱）','「安」草书连笔像あ；「阿」偏旁成ア','先横后弯，收笔绕圈'],
    い:['i','以','伊','いえ（家）','「以」草书化成い；「伊」左旁取形','两笔短促向右'],
    う:['u','宇','宇','うえ（上）','「宇」草书成う；片假名保留宇的上部','弯钩向右，尾部上挑'],
    え:['e','衣','江','えき（车站）','「衣」草书成え；「江」右部取形','横折后绕弯，末笔平伸'],
    お:['o','於','於','あお（蓝）','「於」草书连写成お；片假名取左部','横、竖弯与小圈组合'],
    か:['ka','加','加','かお（脸）','「加」草书成か；片假名取左旁','先写左弯，再加右钩'],
    き:['ki','幾','幾','き（树）','「幾」草书成き；片假名取上部','横画平行，末笔向下钩'],
    く:['ku','久','久','くち（口）','「久」草书成く；片假名取首笔','一笔尖角向下收'],
    け:['ke','計','介','けさ（今天早上）','「計」草书成け；「介」两笔成ケ','左竖与右撇分明'],
    こ:['ko','己','己','ここ（这里）','「己」草书成こ；片假名取折线','上下两横略带弧度'],
    さ:['sa','左','散','さけ（酒）','「左」草书成さ；「散」左部取形','横画后接小弯钩'],
    し:['shi','之','之','すし（寿司）','「之」草书一笔成し；片假名取形','一笔下弯，尾部上扬'],
    す:['su','寸','須','すし（寿司）','「寸」草书成す；「須」右部取形','横竖交叉后绕圈'],
    せ:['se','世','世','せき（座位）','「世」草书成せ；片假名取折笔','竖线穿过三横'],
    そ:['so','曾','曽','そら（天空）','「曾」草书成そ；「曽」上部取形','起笔短横，长弯收尾'],
    た:['ta','太','多','たこ（章鱼）','「太」草书成た；「多」上部取形','横撇交叉，末笔弯钩'],
    ち:['chi','知','千','ちず（地图）','「知」草书成ち；「千」偏旁成チ','先横后竖弯'],
    つ:['tsu','川','川','つき（月）','「川」草书简化成つ；片假名保留川形','一笔弧线，短促上扬'],
    て:['te','天','天','て（手）','「天」草书成て；片假名同源','横画与弯钩连写'],
    と:['to','止','止','とけい（钟）','「止」草书成と；片假名同形','竖线下弯，末端收尖'],
    な:['na','奈','奈','なつ（夏天）','「奈」草书成な；片假名取左部','横竖交叠后绕圈'],
    に:['ni','仁','二','にく（肉）','「仁」草书成に；「二」两横成ニ','两横分层，收笔短'],
    ぬ:['nu','奴','奴','ぬの（布）','「奴」草书成ぬ；片假名取右部','左弯后绕圈并收钩'],
    ね:['ne','祢','祢','ねこ（猫）','「祢」草书成ね；片假名取偏旁','竖弯连写，末笔回钩'],
    の:['no','乃','乃','のり（海苔）','「乃」草书一笔成の；片假名取形','一笔圆转不闭合'],
    は:['ha','波','八','はな（花）','「波」草书成は；「八」两笔成ハ','左竖弯与右短笔分开'],
    ひ:['hi','比','比','ひと（人）','「比」草书成ひ；片假名取左部','一笔弯钩后回收'],
    ふ:['fu','不','不','ふね（船）','「不」草书成ふ；片假名取首笔','上点与下弯分离'],
    へ:['he','部','部','へや（房间）','「部」右部草书成へ；片假名同形','一笔尖峰向右'],
    ほ:['ho','保','保','ほし（星）','「保」草书成ほ；片假名取右部','横竖交叠，末笔长'],
    ま:['ma','末','万','まめ（豆）','「末」草书成ま；「万」折线成マ','横画后连续弯折'],
    み:['mi','美','三','みみ（耳朵）','「美」草书成み；「三」三横成ミ','三段弧线连写'],
    む:['mu','武','牟','むし（虫）','「武」草书成む；「牟」上部取形','横后绕大圈并出钩'],
    め:['me','女','女','め（眼睛）','「女」草书成め；片假名取形','撇折交叉成环'],
    も:['mo','毛','毛','もも（桃）','「毛」草书成も；片假名同形','三横与弯钩相连'],
    や:['ya','也','也','やま（山）','「也」草书成や；片假名同源','左撇与右弯分开'],
    ゆ:['yu','由','由','ゆめ（梦）','「由」草书成ゆ；片假名取中部','竖弯包住短横'],
    よ:['yo','与','與','よる（夜）','「与」草书成よ；「與」上部取形','竖弯与横画相接'],
    ら:['ra','良','良','さくら（樱花）','「良」草书成ら；片假名取上部','短横后弯折下收'],
    り:['ri','利','利','りす（松鼠）','「利」草书成り；片假名取右部','两笔竖钩错落'],
    る:['ru','留','流','るす（留守）','「留」草书成る；片假名取右部','弯圈向右上挑'],
    れ:['re','礼','礼','れきし（历史）','「礼」草书成れ；片假名取偏旁','竖弯后短笔收尾'],
    ろ:['ro','呂','呂','ろく（六）','「呂」草书成ろ；片假名取上部','两段弧线连写'],
    わ:['wa','和','和','わに（鳄鱼）','「和」草书成わ；片假名取右部','左弯接右竖弯'],
    を:['wo','遠','乎','を（助词）','「遠」草书简化成を；「乎」取形','横折后大弯钩'],
    ん:['n','无','尓','ほん（书）','「无」草书成ん；片假名取形','一笔向下弯并上挑']
  };
  const rowDefs = [
    ['あ行',['あ','い','う','え','お']], ['か行',['か','き','く','け','こ']], ['さ行',['さ','し','す','せ','そ']],
    ['た行',['た','ち','つ','て','と']], ['な行',['な','に','ぬ','ね','の']], ['は行',['は','ひ','ふ','へ','ほ']],
    ['ま行',['ま','み','む','め','も']], ['や行',['や',null,'ゆ',null,'よ']], ['ら行',['ら','り','る','れ','ろ']],
    ['わ行',['わ',null,null,null,'を']], ['ん行',['ん',null,null,null,null]]
  ];
  const kataOf = h => String.fromCharCode(h.charCodeAt(0) + 0x60);
  const makeItem = (hira, extra) => {
    const m = basicMeta[hira] || [extra.romaji || '', extra.hiraOrigin || '', extra.kataOrigin || '', extra.sampleWord || '', extra.mnemonic || '', extra.strokeTip || ''];
    return { hira, kata: extra && extra.kata || kataOf(hira), romaji: m[0], hiraOrigin: m[1], kataOrigin: m[2], mnemonic: m[4], strokeTip: m[5], sampleWord: m[3], ...(extra || {}) };
  };
  const seion = rowDefs.map(([row, cells]) => ({ row, items: cells.map(h => h ? makeItem(h) : null), tip: `${row}按五十音顺序朗读，先平假名再片假名。` }));

  const dakuDefs = [
    ['が行','か行','゛',['が','ぎ','ぐ','げ','ご'],['ga','gi','gu','ge','go'],['学校','鍵','具合','元気','午後']],
    ['ざ行','さ行','゛',['ざ','じ','ず','ぜ','ぞ'],['za','ji','zu','ze','zo'],['雑誌','時間','水','全部','家族']],
    ['だ行','た行','゛',['だ','ぢ','づ','で','ど'],['da','ji','zu','de','do'],['大学','鼻血','続く','電話','どこ']],
    ['ば行','は行','゛',['ば','び','ぶ','べ','ぼ'],['ba','bi','bu','be','bo'],['場所','ビール','部屋','勉強','帽子']],
    ['ぱ行','は行','゜',['ぱ','ぴ','ぷ','ぺ','ぽ'],['pa','pi','pu','pe','po'],['パン','ピアノ','プール','ペン','ポスト']]
  ];
  const dakuon = dakuDefs.map(([row, base, mark, hiras, romajis, words]) => ({
    row, base, mark, rule: `${base}加${mark}形成${row}，保持同一元音顺序。`,
    items: hiras.map((h, i) => makeItem(h, { kata: kataOf(h), romaji: romajis[i], hiraOrigin: `${basicMeta[base.replace('行','').charAt(0)] ? basicMeta[base.replace('行','').charAt(0)][1] : ''}+${mark}`, kataOrigin: `${kataOf(h)}（${mark}）`, mnemonic: `清音${base}加${mark}读作${romajis[i]}。`, sampleWord: `${words[i]}（${h}）` }))
  }));
  const yoonDefs = [
    ['きゃ行','き',['きゃ','きゅ','きょ'],['kya','kyu','kyo'],['客','急','今日']], ['しゃ行','し',['しゃ','しゅ','しょ'],['sha','shu','sho'],['写真','趣味','食事']],
    ['ちゃ行','ち',['ちゃ','ちゅ','ちょ'],['cha','chu','cho'],['茶','中','蝶']], ['にゃ行','に',['にゃ','にゅ','にょ'],['nya','nyu','nyo'],['猫','入','女'],],
    ['ひゃ行','ひ',['ひゃ','ひゅ','ひょ'],['hya','hyu','hyo'],['百','冬','表']], ['みゃ行','み',['みゃ','みゅ','みょ'],['mya','myu','myo'],['脈','夢','名']],
    ['りゃ行','り',['りゃ','りゅ','りょ'],['rya','ryu','ryo'],['略','竜','料理']], ['ぎゃ行','ぎ',['ぎゃ','ぎゅ','ぎょ'],['gya','gyu','gyo'],['逆','牛','魚']],
    ['じゃ行','じ',['じゃ','じゅ','じょ'],['ja','ju','jo'],['邪魔','柔道','女王']], ['びゃ行','び',['びゃ','びゅ','びょ'],['bya','byu','byo'],['病','美術','秒']],
    ['ぴゃ行','ぴ',['ぴゃ','ぴゅ','ぴょ'],['pya','pyu','pyo'],['百貨','飛躍','票']]
  ];
  const yoon = yoonDefs.map(([group, base, hiras, romajis, words]) => ({
    group, formula: `${base}行假名+小ゃ/ゅ/ょ，合成一拍拗音。`,
    items: hiras.map((h, i) => {
      const smallK = kataOf(h.slice(-1));
      return { hira:h, kata:`${kataOf(base)}${smallK}`, romaji:romajis[i], hiraOrigin:`${base}+小${h.slice(-1)}`, kataOrigin:`${kataOf(base)}+小${smallK}`, mnemonic:`${base}与小${h.slice(-1)}紧缩为${h}。`, strokeTip:'先写首假名，再写小拗音。', sampleWord:`${words[i]}（${h}）` };
    })
  }));

  const coreByUnit = [
    ['k-01','01','あ行 · 五个元音地基','あ い う え お · ア イ ウ エ オ','清音','先认五个元音，所有日语音节都从这里出发。',['あ','い','う','え','お'],[['あい','爱'],['うえ','上面'],['あお','蓝色'],['いえ','家']]],
    ['k-02','02','か行 · 清音扩展','か き く け こ · カ キ ク ケ コ','清音','か行在元音后加 k，按同一顺序朗读。',['か','き','く','け','こ'],[['かお','脸'],['あか','红色'],['いけ','池塘'],['えき','车站']]],
    ['k-03','03','さ行 · s 音与例外','さ し す せ そ · サ シ ス セ ソ','清音','さ行以 s 开头，し 读作 shi。',['さ','し','す','せ','そ'],[['あさ','早晨'],['すし','寿司'],['かさ','伞'],['いす','椅子']]],
    ['k-04','04','た行 · t 音变化','た ち つ て と · タ チ ツ テ ト','清音','た行里ち读 chi、つ读 tsu，其余按 t 行掌握。',['た','ち','つ','て','と'],[['たこ','章鱼'],['ちず','地图'],['つき','月亮'],['て','手']]],
    ['k-05','05','な行 · 鼻音起步','な に ぬ ね の · ナ ニ ヌ ネ ノ','清音','な行五个音口形稳定，注意ぬ与ね的弯钩。',['な','に','ぬ','ね','の'],[['なつ','夏天'],['にく','肉'],['ぬの','布'],['ねこ','猫']]],
    ['k-06','06','は行 · h 音与ふ','は ひ ふ へ ほ · ハ ヒ フ ヘ ホ','清音','は行里ふ接近 fu，气流轻，不要读成 hu。',['は','ひ','ふ','へ','ほ'],[['はな','花'],['ひと','人'],['ふね','船'],['へや','房间']]],
    ['k-07','07','ま行 · m 音收束','ま み む め も · マ ミ ム メ モ','清音','ま行五音都以 m 起头，连读时保持鼻腔共鸣。',['ま','み','む','め','も'],[['まめ','豆子'],['みみ','耳朵'],['むし','虫'],['め','眼睛']]],
    ['k-08','08','や行 · 半元音','や ゆ よ · ヤ ユ ヨ','清音','や行只有 ya、yu、yo 三个位置，空位不要补读。',['や','ゆ','よ'],[['やま','山'],['ゆめ','梦想'],['よる','夜晚'],['やさい','蔬菜']]],
    ['k-09','09','ら行 · 轻弹音','ら り る れ ろ · ラ リ ル レ ロ','清音','ら行是舌尖轻弹音，介于 r 与 l 之间。',['ら','り','る','れ','ろ'],[['さくら','樱花'],['りす','松鼠'],['るす','留守'],['れきし','历史']]],
    ['k-10','10','わ・ん行 · 终点清音','わ を ん · ワ ヲ ン','清音','わ行只保留わ与を，ん是独立拨音。',['わ','を','ん'],[['わに','鳄鱼'],['ほん','书'],['あん','安心'],['わをん','顺序串读']]],
    ['k-11','11','浊音与半浊音 · 五行规律','が ぎ ざ じ だ ば び ぱ ぴ ぽ','浊音・半浊音','浊点゛让清音声带振动，半浊点゜只用于は行。',['が','ぎ','ざ','じ','だ','ば','び','ぱ','ぴ','ぽ'],[['がく','学习'],['ぎん','银色'],['ざる','笊篱'],['じかん','时间']]],
    ['k-12','12','拗音与特殊拍 · 组合收官','きゃ しゃ ちゃ りょ · っ ー ん','拗音・特殊拍','小ゃゅょ压缩成一拍，っ停顿一拍，ー拉长元音，ん独立计拍。',['きゃ','しゃ','ちゃ','りょ','っ','ー','ん','きゅ'],[['きゃく','客人'],['しゃしん','照片'],['ちゃ','茶'],['りょこう','旅行']]]
  ];
  const unitItems = (id, hiras) => {
    if (id === 'k-11') {
      const special = [['が','ga'],['ぎ','gi'],['ざ','za'],['じ','ji'],['だ','da'],['ば','ba'],['び','bi'],['ぱ','pa'],['ぴ','pi'],['ぽ','po']];
      return special.map(([h, r]) => makeItem(h, { romaji:r, hiraOrigin:'清音加浊点或半浊点', kataOrigin:`${kataOf(h)}（゛/゜）`, mnemonic:`${h}是在清音基础上加符号形成。`, strokeTip:'先写清音，再添浊点或半浊点。', sampleWord: `${hiras.indexOf(h) >= 0 ? hiras[hiras.indexOf(h)] : h}（${h}）` }));
    }
    if (id === 'k-12') {
      const special = [
        ['きゃ','キャ','kya','きゃく（客）'],['しゃ','シャ','sha','しゃしん（照片）'],['ちゃ','チャ','cha','ちゃ（茶）'],['りょ','リョ','ryo','りょこう（旅行）'],
        ['っ','ッ','ッ','きって（邮票）'],['ー','ー','ー','ケーキ（蛋糕）'],['ん','ン','n','ほん（书）'],['きゅ','キュ','kyu','きゅう（九）']
      ];
      return special.map(([h,k,r,w]) => ({ hira:h, kata:k, romaji:r, hiraOrigin:'组合或特殊拍规则', kataOrigin:'片假名对应形式', mnemonic:`${h}按特殊拍规则发音。`, strokeTip:'按部件顺序书写，注意小字或长音符号。', sampleWord:w }));
    }
    return hiras.map(h => makeItem(h));
  };
  const pools = [
    ['a','i','u','e','o'], ['ka','ki','ku','ke','ko'], ['sa','shi','su','se','so'], ['ta','chi','tsu','te','to'], ['na','ni','nu','ne','no'], ['ha','hi','fu','he','ho'], ['ma','mi','mu','me','mo'], ['ya','yu','yo'], ['ra','ri','ru','re','ro'], ['wa','wo','n'], ['ga','gi','za','ji','da','ba','bi','pa','pi','po'], ['kya','sha','cha','ryo','ッ','ー','n','kyu']
  ];
  const makeChoices = (correct, pool, count=4) => [correct, ...[...new Set(pool)].filter(x => x !== correct).slice(0, count-1)];
  const allLearned = (idx) => coreByUnit.slice(0, idx + 1).flatMap(x => unitItems(x[0], x[6]));

  // Deterministic pseudo-random rotation + smart distractor picker:
  // Prioritizes same-unit peers (2) + recent-row or unvoiced/voiced contrast peers (1), never stuck on a/i/u!
  const rotateList = (arr, seed) => {
    const a = [...new Set(arr)].filter(Boolean);
    if (a.length <= 1) return a;
    const shift = ((seed % a.length) + a.length) % a.length;
    return [...a.slice(shift), ...a.slice(0, shift)];
  };

  const smartChoices = (correct, sameUnitPool, prevPool, seed, contrastExtra = []) => {
    const same = rotateList(sameUnitPool.filter(x => x && x !== correct), seed * 3 + 1);
    const prev = rotateList([...contrastExtra, ...prevPool.slice().reverse()].filter(x => x && x !== correct && !same.includes(x)), seed * 5 + 2);
    const distractors = [];
    // Take 1 contrast/previous-row distractor when available (for cross-row discrimination), plus 2 from current row
    if (prev.length && same.length >= 2) {
      distractors.push(same[0], same[1], prev[0]);
    } else {
      for (const x of [...same, ...prev]) {
        if (distractors.length < 3 && !distractors.includes(x)) distractors.push(x);
      }
    }
    const four = [correct, ...distractors.slice(0, 3)];
    // Spread correct answer across A/B/C/D in data layer too (app.js also shuffles dynamically each session)
    return rotateList(four, seed + 1);
  };

  const makeQuestions = (idx, id, hiras, words) => {
    const items = unitItems(id, hiras);
    const prevUnits = coreByUnit.slice(0, idx);
    const prevLearned = prevUnits.flatMap(x => unitItems(x[0], x[6]));

    // For k-12, use speakable/readable kana/yoon items (avoid lone silent っ/ー as audio quiz targets)
    const playable = id === 'k-12' ? items.filter(x => x.hira !== 'っ' && x.hira !== 'ー') : items;
    const pick = (n) => playable[n % playable.length];
    const target = pick(0), second = pick(1), third = pick(2), fourth = pick(3), fifth = pick(4);

    const sameRomaji = playable.map(x => x.romaji);
    const sameHira = playable.map(x => x.hira);
    const sameKata = playable.map(x => x.kata);

    const prevRomaji = prevLearned.map(x => x.romaji);
    const prevHira = prevLearned.map(x => x.hira);
    const prevKata = prevLearned.map(x => x.kata);

    // Voiced/unvoiced contrast extras for k-11 (e.g. ga vs ka, gi vs ki, za vs sa, ji vs shi, da vs ta)
    const contrastRomaji = id === 'k-11' ? ['ka', 'ki', 'sa', 'shi', 'ta', 'ha'] : [];
    const contrastHira = id === 'k-11' ? ['か', 'き', 'さ', 'し', 'た', 'は'] : [];
    const contrastKata = id === 'k-11' ? ['カ', 'キ', 'サ', 'シ', 'タ', 'ハ'] : [];

    const word = words[0];
    const meanings = smartChoices(word[1], words.slice(1).map(x => x[1]), ['风', '水', '太阳', '声音'], idx * 7 + 4);

    return [
      {
        type: 'kana_read', meta: '认形选音', prompt: '看平假名，选择对应读音。',
        display: target.hira, audio: target.hira,
        choices: smartChoices(target.romaji, sameRomaji, prevRomaji, idx * 6 + 1, contrastRomaji),
        answer: target.romaji, note: `${target.hira} 读作 ${target.romaji}（母字「${target.hiraOrigin}」）。`
      },
      {
        type: 'kana_listen', meta: '听音选假名', prompt: '听日语发音，选出对应的平假名。',
        display: '', audio: second.hira,
        choices: smartChoices(second.hira, sameHira, prevHira, idx * 6 + 2, contrastHira),
        answer: second.hira, note: `听到 ${second.romaji}，对应平假名 ${second.hira}。`
      },
      {
        type: 'kana_pair', meta: '平片配对', prompt: '选出与该平假名同音的片假名。',
        display: third.hira, audio: third.hira,
        choices: smartChoices(third.kata, sameKata, prevKata, idx * 6 + 3, contrastKata),
        answer: third.kata, note: `${third.hira} 与 ${third.kata} 同读 ${third.romaji}。`
      },
      {
        type: 'kana_read', meta: '片假名认读', prompt: '看片假名，选择对应读音。',
        display: fourth.kata, audio: fourth.kata,
        choices: smartChoices(fourth.romaji, sameRomaji, prevRomaji, idx * 6 + 4, contrastRomaji),
        answer: fourth.romaji, note: `片假名 ${fourth.kata} 对应平假名 ${fourth.hira}，读作 ${fourth.romaji}。`
      },
      {
        type: 'kana_word', meta: '已学假名拼词', prompt: '只用已学假名拼出的真词，意思是什么？',
        display: word[0], audio: word[0],
        choices: meanings,
        answer: word[1], note: `${word[0]} = ${word[1]}，完全由已学假名组成。`
      },
      {
        type: 'kana_listen', meta: '听音辨形', prompt: '再听一音，选出听到的平假名。',
        display: '', audio: fifth.hira,
        choices: smartChoices(fifth.hira, sameHira, prevHira, idx * 6 + 5, contrastHira),
        answer: fifth.hira, note: `听到 ${fifth.romaji}，对应 ${fifth.hira}（片假名 ${fifth.kata}）。`
      }
    ];
  };

  const units = coreByUnit.map((u, idx) => ({
    id:u[0], number:u[1], title:u[2], subtitle:u[3], group:u[4], tip:u[5], items:unitItems(u[0], u[6]), questions:makeQuestions(idx, u[0], u[6], u[7])
  }));

  const chart = {
    seion,
    dakuon,
    yoon,
    guide: '先横向熟悉元音，再纵向扩展辅音。浊音看゛，半浊音看゜，拗音看小ゃゅょ。'
  };
  window.KOTO_DATA.kanaCourse = { units, chart };
})();


