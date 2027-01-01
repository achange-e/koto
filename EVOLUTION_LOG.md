# KOTO 演化日志与项目修改资料

## 2027-01-01 · KOTO 4.2.7 语法模块显式标注 Beta 提示与产品主副线透明化

- **动因（B 站评论区真实用户反馈 + 静态内容复核）**：用户指出语法模块存在多处小错误，容易误导零基础初学者。复核 `data/grammar_course.js` 确认 N5/N4 前几课确有早期 AI 生成遗留问题（如 N5 仅 6 节、第 1 课用「会社は日本です」教名词判断句易与存在句混淆、`g-05` て形公式漏特例「行く→行って」、`g-07` ない形漏「う→わ」与「ある→ない」、部分词卡仍留早期「…联想」占位词）。作者当前自身处于《标日》初级上推进阶段，决定不盲目用模型盲改自己尚无法把关的语法内容，而是诚实界定产品边界、先立 Beta 警示止血防误导。
- **核心改动（`outputs/koto/`：`index.html`、`app.js`、`v4-experience.css`、`content.version`、`sw.js`）**：
  - **四处轻量联动 Beta 标识**：① 侧边栏「语法考场」副标题改为 `Beta·模考`；② 语法总览页 `.grammar-page` 顶部新增和纸暖琥珀风格提示卡（`.grammar-beta-notice`），明示「当前 KOTO 主打声音与假名背词；语法课程仍在早期整理阶段，条目偏精简，部分例句与变形特例可能存在疏漏，零基础建议配合《标准日本语》《大家的日本语》等教材与网课，待后续逐课人工核校后再全面扩充」，并配「先去背单词 →」直达按钮；③ 推荐下一节语法课卡片加入 `BETA` 微标；④ 单节语法课「② 语法精讲」内页顶部追加单行 `.lecture-beta-note` 提醒，确保任何入口直达单课均可见。
  - **双主题与移动端适配**：适配昼间和纸与夜间暗炭双主题对比度，393px 移动端按钮自适应全宽、零横向溢出，全量兼容 `chrome66` 转译。
- **验证与产物**：`node --check` 0 错；无头 Edge 实拍 1280×900 昼/夜双主题、393×852 窄屏与单课精讲内页 4 张截图目视验收通过，控制台 0 错、横向溢出 0、「先去背单词 →」跳转 `vocab` 视图实测通过。交付 `KOTO-4.2.7.exe`（52,073,984 B / **49.7 MB**，SHA-256 `5c3d8523…`，桌面快捷方式已同步）与 `KOTO-4.2.7.apk`（52,042,559 B / **49.6 MB**，`versionCode=427`，SHA-256 `f270158e…`，v1/v2/v3 原密钥三重验签通过），均上传 GitHub Release `v4.2.7` 并同步 `koto-pages`（`sw.js` `koto-app-v4.2.7-b427`）。

## 2026-12-31 · KOTO 4.2.6 重复背词与 N4/N3 进度卡死 51% 根治，清洗 6,741 条过时英文占位文案

- **动因（B 站评论区两条真实用户反馈 + 作者自遇痛点）**：① 用户实拍「N4 累计词库」显示 `已背 567 / 1122 (51%)`，连续两天又背了 200 个词，数字依然纹丝不动卡在 567，作者自述此前也曾频繁遇到重复背词；② 用户在全词表检索搜「英文」，意外抓出数千条已配中文释义却仍挂着 `OpenJLPT 英文义待中文校订：...` 与 `英文原句：...` 的条目。
- **根因定位**：
  - **进度分子分母劈叉**：`openLevelCard` 仅对 `n2/n1` 取累计词集，`n4/n3` 分子只数本级（N4 仅 568 词），分母却硬填累计 `OPEN_CUMULATIVE`（N4 = 1,122 词），且未剔除已斩词，导致背穿 N4 全级（567 可练 + 1 斩）永远卡死在 `567 / 1122 (51%)`。
  - **4 条重复背词通道**：① `startOpenJlptSession` 在 `freshWords.length === 0` 时静默 `shuffle` 倒灌 100 个已背旧词且不提示温习；② 仅 N5 弹窗自选 10–50 词，N4–N1 直接硬灌 100 词（200 题），而 `vocabDone` 仅在整轮全通关才写入，中途退出 0 词落袋、次日从头重背；③ `pickVocabBlockWords` 当剩余新词少于所选词数时静默掺入已背旧词凑数；④ 通关弹窗「再背下一组词」对 OpenJLPT 词组错误调用 `startVocabSession()` 跳回精编核心词书。
  - **历史占位与源数据残留**：7,295 词中文释义早已 100% 校订完成，但 `vocab_openjlpt.js` 仍残留 6,741 条 `OpenJLPT 英文义待中文校订：` 桥接文案、6,234 条 `英文原句：` 前缀，以及 304 处 OpenJLPT 源数据带来的 `<ruby>X<rt>#数字</rt></ruby>` 乱码注音。
- **核心修复（`outputs/koto/`：`app.js`、`data/vocab_openjlpt.js`、`index.html`、`sw.js`）**：
  - **同口径进度与显式温习态**：地基卡（N5/N4/N3）明确为「核心词库」，进度条分子分母 100% 同口径为本级可练词（扣去已斩词），副文案另用真累计分子展示含前级累计已背；`pctOf` 修正未背完不提前四舍五入成 100%；全部背完后徽章切为 `已背完 ✓`、按钮切为 `已全部背完 · 随机温习 →`，弹窗与课堂标题醒目标注「随机温习，不增加已背数」。
  - **全等级自选新词 + 零掺旧词 + 中途自动保存**：N5–N1 全部统一走「本次背诵数量」弹窗（默认 20 词、上限 100 词），有未背新词时严格只抽未背新词绝不掺旧词；通关弹窗「继续背下一组」精准留在当前 OpenJLPT 等级或自动顺延同级下一个未背完百词块；`submitAnswer` 实时追踪每词双题答对进度，答对两关即刻落袋写入 `vocabDone` + `state.srs`，中途退出弹出「已自动保存本轮掌握的 X 个新词，下次不会重复背」。
  - **全量清洗 OpenJLPT 占位文案与乱码振假名**：清洗 `vocab_openjlpt.js` 三个数据区全部 37,160 处（6,741 独立词）过时「待中文校订」前缀、34,498 处（6,234 独立词）「英文原句：」前缀与 304 处 `#数字` 乱码 `<rt>`，文件体积由 26.4 MB 瘦身至 **22.92 MB**；界面温柔展示为「参考英义：…」与 `EN · …`，搜索剥离前缀文案，搜「英文」由 6,741 条垃圾骤降至精准 **2 条**（英文 / 英字）。
- **验证与产物**：无头 Edge E2E 精确复现「N4 背 567 词 + 斩 1 词」（显示 `567 / 567 · 100%` + `已背完 ✓` + 弹窗温习提示）、剩 3 新词封顶 3 词零混旧词、中途退出实时保存 1 新词（565→566）+ Toast 提示、搜「英文」精准 2 条、控制台 0 错 0 溢出；`dist/app.js` chrome66 转译无新语法残留。交付 `KOTO-4.2.6.exe`（52,072,960 B / **49.7 MB**，SHA-256 `c0f8aad7…`，桌面快捷方式已同步）与 `KOTO-4.2.6.apk`（52,038,463 B / **49.6 MB**，`versionCode=426`，SHA-256 `dfcdefbb…`，v1/v2/v3 原密钥三重验签通过），均上传 GitHub Release `v4.2.6` 并同步 `koto-pages`（`sw.js` `koto-app-v4.2.6-b426`）。

## 2026-12-30 · KOTO 4.2.5 无限刷独立板块、「我不知道」防盲猜、词池/搜索大修与 84 条精编例句重写

- **动因（B 站评论区 7 项深度真实用户反馈）**：① 用户指出「单词无限刷」是 KOTO 最有辨识度的核心玩法，不应藏在「词书背新词」页面中段，应与背新词、到期复习并列；② 无限刷「已背词 80 词」「易错词 80 词」推送的不是用户实际背过或搜词加入复习列表的词，且缺少按「今日新增 / 今日复习」单独强化的词池；③ 无限刷 4 选 1 强制盲选有 25% 蒙中概率，会污染统计数据，建议增加「我不知道」按钮；④ 词汇搜索搜「城」结果前列却冒出例句里含「城镇」的 **ずっと**、**北**，希望按词形 → 释义 → 例句排序；⑤ 用户敏锐发现精编词书中以「注意」为关键词存在大量机械拼接且中日后半句错位的模板例句（如 **解決**、**見据える**）；⑥ 老版本/老 WebView 反馈入室引导卡片窄屏竖排塌陷重叠。
- **核心修复与改动（`outputs/koto/`：`app.js`、`v4-experience.css`、`cloud-sync.js`、`data/vocab_books.js`、`data/audio_manifest.js`、`audio/examples/`、`index.html`、`sw.js`）**：
  - **84 条精编核心词书例句全量重写 + 七海离线音频同步重录**：全量审计 480 条精编词书与 7,295 条 OpenJLPT 词库，精准定位 84 条批量模板拼接例句全集中于 `vocab_books.js`（N5: 2 / N4: 14 / N3: 15 / N2: 31 / N1: 21 / 伪朋友: 1，OpenJLPT 残留为 0）。全部 84 条重写为符合对应等级语域的地道自然日语例句、准确 `<ruby>` 振假名与逐一对应中文译文（校验模板词残留 **0**、振假名剥离 100% 匹配原句）；同步用 `edge-tts` (`ja-JP-NanamiNeural`) + `ffmpeg` 重录全部 84 条新例句离线 MP3 并清理 84 个旧废弃音频，全库离线音频保持 **8,421 条**、总体积由 45.68 MB 精简至 **44.46 MB**（480/480 核心例句 100% 离线覆盖）。
  - **「单词无限刷」独立子标签 + 词池根治与「今日新增 / 今日到期」**：将单词无限刷从「词书背新词」中抽离为「語·背单词」第 2 个独立并列子标签（`.pill-endless` 高亮边框），内置自动切题/切题自动发音开关与历史高频易错词预览条。根治 `getEndlessVocabPool` 双重 Bug：将「已背/复习词」改为 `vocabDone ∪ state.srs` 并彻底移除 `< 6` 静默顶包当前 80 词书的逻辑（真实显示实际词数，≥1 词即可开刷，0 词给精准引导）；给 `state.srs[id]` 新增 `addedAt` 时间戳（`cloud-sync.js` 的 `pickNewerSrsEntry` 同步保留最大非零 `addedAt`），新增按本机自然日 `localDayKey()` 筛选的 **「今日新增」** 与按 SM-2 筛选的 **「今日到期」** 词池。
  - **防盲猜「我不知道」按钮（单词 + 五十音无限刷）**：未作答时在 4 个选项下方提供 **「我不知道 · 直接看答案 (0)」** 按钮及键盘 `0` 快捷键；点击后直接判错、清零连击、写入 `vocabEndlessStats.fail` / `kanaStats.fail` 并自动播原声展开解析，在 N=1 遥测事件记录 `correct: false, gaveUp: true` 彻底分离 25% 盲猜噪声。
  - **全词表检索多级相关度排序**：`filterVocabWords` 新增 7 档 `vocabSearchScore`（词形精确 100 → 词形前缀 85 → 词形包含 70 → 释义独立义项精确 55 → 释义包含 40 → 桥接包含 25 → 例句包含 10，同档按词形短优先）。实测搜「城」结果由原先第 8 位跃升至 **第 1 位**（依次为 城 → 城下 → 町 → 市 → 濠 → 堀）。
  - **入室引导卡片老 WebView 结构加固**：将 `<button class="path-option">` 改为最稳固的 `display: block; width: 100%` 外壳 + 内层 `<span class="path-option-body">` / `.path-option-head` / `.path-option-desc` 普通 Flex 布局，彻底消灭 `<button>` 作为 CSS Grid 容器在旧版 Android WebView (Chrome < 81) 下的塌陷隐患。
- **验证与产物**：`node --check` 全部 JS 0 错；无头 Edge 全流程 E2E 回归（360×800 / 393×852 / 1280×800 昼夜双主题）全部断言通过、控制台错误 0、横向溢出 0、4 张关键截图人工目视核验通过；`dist/app.js` chrome66 转译后 `?.` / `??=` / `Object.hasOwn` 全部为 0。交付 `KOTO-4.2.5.exe`（52,298,752 B / **49.9 MB**，SHA-256 `84579f1a…`，桌面快捷方式已同步）与 `KOTO-4.2.5.apk`（52,267,839 B / **49.8 MB**，`versionCode=425`，SHA-256 `bb403ae1…`，v1/v2/v3 原密钥三重验签全 `true`），均上传 GitHub Release `v4.2.5` 并同步 `koto-pages`（`sw.js` `koto-app-v4.2.5-b425`）。
- **剩余待办**：后续可持续观察社区用户使用「今日新增」「我不知道」后的 N=1 遥测分布，以及对 OpenJLPT 英文原句译文进行进一步中文化补全。

## 2026-12-27 · KOTO 4.2.4 在线版启动超时误报根治、APK 三重签名与加速线路修复

- **动因（B 站评论区两则真实用户反馈）**：① 用户使用最新 Quark（Chrome 144）打开在线版触发 v4.2.3 新增的「KOTO 页面启动遇到异常 · 界面初始化超时（可能是系统 WebView 版本过旧）」且页面不可用，追评“不过软件还能用”；② 香港用户反馈下载 APK 后安装显示「解析包出错了」。
- **根因定位**：
  - **在线版误报根因**：`vocab_openjlpt.js` 原始体积 26.4 MB（gzip 传输 6.11 MB），在线版串行加载 11 个脚本超过 3.2 秒即触发 `index.html` 前置死板 `setTimeout(..., 3200)`；更致命的是 `app.js` 启动完成后只设 `window.__kotoBooted = true`，未移除已弹出的全屏 `#kotoBootFallback` 遮罩，且文案硬编码归咎于旧 WebView。
  - **解析包出错隐患**：① `build-apk.ps1` 未显式传 `--min-sdk-version 21`，导致 `apksigner` 跳过 v1 签名（仅 v2/v3）；② 介绍页第 3 条加速线路 `ghfast.top` 已超时失效（HTTP 000），第 2 条 `hk.gh-proxy.com` 先返回 `302 text/html` 重定向，在 B 站/微信等 App 内置浏览器下载极易得到残缺包或 HTML 错误页导致解析包出错。
- **核心修复**：
  - **智能启动检测与自动清罩**：`index.html` 重构为 `DOMContentLoaded` 后 2.8s 检测 + 在线下载 22s 慢网兜底（本地 App 6.5s），精准捕获 `<script>` 资源加载失败并区分「网络加载 6 MB 词库较慢」与「旧版 WebView（Chrome < 95）」；新增 `window.__kotoMarkBooted()`，由 `app.js` 渲染完毕立即取消定时并自动移除遮罩。
  - **APK v1/v2/v3 三重签名与镜像刷新**：`build-apk.ps1` 增加 `--min-sdk-version 21` 实现 v1+v2+v3 原密钥全验签；`koto-pages/index.html` 替换为实测直达 HTTP 200 的三条高速线路（`gh-proxy.com`、`hk.gh-proxy.org`、`edgeone.gh-proxy.org` + GitHub 原链），`zh-HK/TW/MO` 默认直连香港节点；介绍页新增内置浏览器自动高亮与解析包出错排查提示（三语）。
- **验证与产物**：慢网 4.2 秒延迟下载 `vocab_openjlpt.js` 回归测试 0 误报、0 报错、页面完整渲染；`KOTO-4.2.4.apk`（`versionCode=424`，v1/v2/v3 三重验签 + `zipalign` 通过）与 `KOTO-4.2.4.exe` 双端同步发版并推送 `koto-pages`（`sw.js` `koto-app-v4.2.4-b424`）与 GitHub Release `v4.2.4`。

## 2026-12-26 · KOTO 4.2.3 老旧安卓 WebView 白屏根治、拗音片假名修正与介绍页三语数据对齐

- **动因（B 站评论区三则真实用户反馈）**：① 安卓用户反馈打开 APK 停在纯米白背景、点任何位置无反应；② 用户反馈五十音速查总表拗音出现「平假名 + 片假名」奇怪混搭（`きャ / しャ / ちャ`）；③ iOS 用户找不到苹果安装指引中的底部「分享（↑）」按钮；同时介绍页统计口径与缓存文案仍残留旧版 `1,599` 条音频表述。
- **核心修复**：
  - **四层根治老旧安卓 WebView 白屏**：① `app.js` 全面清零 ES2022 `Object.hasOwn()`（6 处）、ES2021 `??=`（3 处）与 `.at(-1)`（1 处），并为原生 `<dialog>.showModal()` 增加 `openDialogSafe` / `closeDialogSafe` 回退；② `index.html` 在业务脚本前插入纯 ES5 兼容垫片（`Object.hasOwn` / `Object.fromEntries` / `Array.prototype.at/flat/flatMap` / `String.prototype.replaceAll/matchAll` / `globalThis`）与 3.2 秒启动异常自检诊断卡片（展示具体报错、WebView 版本、重试与浏览器打开在线版入口）；③ `android-app/build-apk.ps1` 构建期接入 `esbuild --target=chrome66` 自动降级转译 `app.js`、`cloud-sync.js`、`shadow-eval.js`、`data/kana_course.js`，使打进 APK 的脚本 `?.` / `??=` / `Object.hasOwn` 全部归零，兼容 Android 7+ / WebView 66–92；④ `styles.css` / `v4-experience.css` 为关键全屏浮层的 `inset: 0` 补齐 `top/right/bottom/left: 0` 回退及 `dialog.dialog-fallback-open` 兜底样式。
  - **修复 33 个拗音片假名混搭**：定位 `outputs/koto/data/kana_course.js` 第 85 行只替换了小 `ゃゅょ` 而遗漏首假名转片假名，修复全部 33 个拗音的 `kata`（`きャ→キャ` 等）与 `kataOrigin`（`キ+小ゃ→キ+小ャ` 等），校验全库平假名混入 `0`。
  - **苹果 Safari 指引与介绍页数据全量更新**：`app.js` 与 `koto-pages/copy.js`（日/英/中）均在苹果安装第 1 步醒目提示「若从 B 站/微信内置浏览器打开，先点右上角 `···` → 在 Safari 中打开」；同步将介绍页 `index.html` / `copy.js` / `showcase.js` / `README.md` / `version.json` 全部对齐至 **v4.2.3** 与 **8,421 条统一七海离线音频**（含 391 句分级阅读 100% 离线与离线 YIN F0 评分口径），并修正 `showcase.js` `.at(-1)` 兼容写法。
- **验证与产物**：`node --check` 全部 JS 0 错；无头 Chrome 模拟老版 WebView（注入删除 `Object.hasOwn` / `at` / `fromEntries` / `flat` / `flatMap` / `replaceAll`）实测 0 报错启动、33 个拗音格子 0 混搭、360px/393px 昼夜双主题 0 溢出；介绍页日/英/中三语 0 报错且旧口径 `1,599` 清零。发布 `KOTO-4.2.3.apk`（53,209,919 B / 50.7 MB，`versionCode=423`，原密钥 v2/v3 验签通过，`dist/app.js` `?.`/`??=`/`Object.hasOwn` 均为 0）与 `KOTO-4.2.3.exe`（53,466,112 B / 51.0 MB，桌面快捷方式已同步），同步 `sw.js` (`koto-app-v4.2.3-b423`)、GitHub Release `v4.2.3` 与 `koto-pages`。

## 2026-12-21 · KOTO 4.2.2 可选切题自动发音开关与低打扰云同步账号入口

- **动因（B 站社区真实用户反馈 + 账号发现性优化）**：① B 站评论区用户反馈安卓端切到下一个单词或听力题时希望支持自动播放音频（或提供开关），省去逐词手动点喇叭；② 云同步账号入口此前藏在「書房 → 偏好与数据」二级标签深处，新用户不易发现，同时作者要求「一眼能发现但不要常驻顶栏烦人」。
- **核心改动（Codex `gpt-6.3-astra` 实施 + Gemini 无头 Chrome 真视口目视验收）**：
  - **切题自动发音（默认关闭）**：`app.js` 新增 `autoPlayAudio: false` 持久化偏好与防连点重叠的 `maybeAutoPlayAudio()`，并在「書房 → 偏好与数据」、单词/五十音无限刷 HUD、SRS 到期复习页、词块精认与自测页提供同步开关；开启后在切下一词或听力题时自动播放（严格遵守防剧透，`mean_kana` / `kanji_kana` / `mean_word` 答前不提前泄音），关闭时保持全静默手动播放；`cloud-sync.js` 同步合并偏好不覆写较新选择。
  - **显眼但不打扰的云账号入口**：全局顶栏 `.topbar` 保持零常驻干扰；在「今 · 今日」首屏新增一条和纸轻横幅（登录后自动隐藏，点「×」持久化 `cloudBannerDismissed` 永久收起）；在「書 · 書房」段位卡下方、子标签上方置顶精简云账号状态条；点击任一入口打开居中原生 `<dialog id="cloudSyncModal">`（支持昼夜双主题、Esc 与安卓返回键关闭），与偏好页卡片共享表单事件且零重复 ID。
- **验证与产物**：`node --check` 校验 `app.js` / `cloud-sync.js` 零错；无头 Chrome `360×800` / `393×852` / `1280×800` 昼夜双主题实拍核验，横向溢出 `0`、控制台错误 `0`，验证默认关闭不自动播、关闭今日横幅刷新后不复现。同步升级三端版本号至 **v4.2.2（build 422）**（`content.version`、`index.html`、`app.js`、`sw.js` `koto-app-v4.2.2-b422`、`Program.cs`、`AndroidManifest.xml`），重编 `KOTO-4.2.2.exe`（51.0 MB，桌面快捷方式已同步）与 `KOTO-4.2.2.apk`（`versionCode=422`，v2/v3 验签通过），同步 `koto-pages/app/` 与全站文档。

## 2026-12-18 · KOTO 4.2.1 安卓与窄屏移动端全量显示修复及 APK 重编

- **动因（为什么改）**：用户在安卓手机真机打开「書房 → 案头道具 → 动词变形积木 (14)」时，14 个动词按钮被水平压扁成 ~18px 细条并严重叠字。随后由 Gemini（无头 Chrome `360px / 393px / 320px` 真视口 DOM 几何实测）与 Codex `gpt-6.3-astra`（整库 CSS / JS / Android WebView 静态深审）进行双模型交叉排查，共定位 **5 项 P0、6 项 P1、7 项 P2** 同源与隐藏移动端显示缺陷。
- **核心修复（`outputs/koto/`：`styles.css`、`opus-polish.css`、`v4-experience.css`、`app.js`、`index.html`、`sw.js`）**：
  - **P0 全部清零**：① 动词变形积木移动端（`≤720px`）由缺 `flex-shrink:0` 的横向 Flex 改为 3–4 列自适应网格（`minmax(88px, 1fr)`、按钮 `min-height: 44px`），14 词全屏一眼可见且切换不丢滚动位置；② 修正 `opus-polish.css` 第 10.5 节桌面规则排在 `@media (max-width: 720px)` 之后导致的级联覆盖，恢复五十音自选行/字 5 列网格（每格 `12.4px → 51px`）与零左缩进（消除 `88px` 右移）；③ 单词无限刷 6 模式与五十音无限刷 4 模式 HUD 切换栏拆行改 Grid（3×2 / 4×1，显式加 `.vocab-mode-switch` / `.kana-mode-switch` 兼容旧 Android WebView，每钮 `25px → 74~100px`）；④ 新增 `wordHeadHtml(w)` 消除 40 条纯假名/片假名长词（如 `デモンストレーション`）冗余 `<ruby>` 并允许自然折行。
  - **P1/P2 同步修复**：恢复全局 `.toast` 为 `position: fixed` 并上抬至手机底栏上方；到期复习 4 评分钮与偏好页 4 列统计卡在 `≤480px` 切回 2×2 网格；五十音拗音双字符加 `.multi-kana` 降字号防撑框；320px 极窄屏 `.section-head`/`.setting` 允许换行；补齐 `.vocab-room .vocab-word-title` 选择器、朱印卡片紧凑边距、420px 顶栏早安问候防截断、JLPT 听力按钮弹性字号、`feedback-card`/学习日志卡片内边距与安卓端平台自适应存储提示；同步清理 `index.html` 残留的 `4.2.0` 文案并升 `sw.js` 缓存至 `koto-app-v4.2.1-b422`。
- **验证结果**：`node --check outputs/koto/app.js` 零语法错误；无头 Chrome 实测 `360×800`、`393×852`、`320×640` 三视口全部靶点 PASS（横向溢出 `0`，关键页面均已人工查验修复后实图）；重编并签名验证 `outputs/KOTO-4.2.1.apk`（**53,205,823 字节 / 50.7 MB**，`versionCode=421`，v2/v3 签名通过，内嵌全部 **8,421 条**原装七海离线 MP3，与源码 5 个核心 Web 文件 SHA-256 100% 一致），已拷贝至 `C:\Users\32141\Downloads\KOTO-4.2.1.apk` 并同步 `koto-pages/app/`。
- **剩余待办**：桌面 EXE 视需要同步本次 Toast/长词 Ruby 优化（本次安卓 `KOTO-4.2.1.apk` 已真机验收通过并上传至 GitHub Release `v4.2.1`，SHA-256 `7b41b13e6aee…`，`version.json` / `index.html` / `copy.js` / `showcase.js` / `README.md` 已全齐平 `4.2.1 / 50.7 MB`）。

## 2026-12-16 · KOTO 4.2.1 全库原装七海离线发音、双模型音频交叉认证与 4 选 3 自由朱印

- **起因（N=1 真实背词与全库音频交叉审计）**：实测 N5 词条「一昨年（おととし）」「お姉さん（おねえさん）」「開く（あく）」出现语音与罗马音/假名不符。Gemini 与 Codex `gpt-6.3-astra` 独立交叉审查确认三大根因：① `app.js` 的 `wordTtsHint` / `KANA_TO_TTS_KANJI` 将权威假名改写回汉字（导致 `一昨年→いっさくねん`、`お姉さん→おあねさん`、`開く→ひらく`，甚至将 35 个纯假名词误换成 `いつ→佚`、`かばん→下番` 等无关汉字）；② OpenJLPT 7,295 词此前离线假名覆盖率仅 3.92%（286/7,295），30 篇分级阅读覆盖 0/391，动态走有道/百度/Google 杂牌音色；③ 离线清单裸汉字回退导致 N5「私（わたくし）」误播语法课 `わたし` 音频；且同一词卡 1,041 个词在不同按钮请求文本不一致。
- **全库统一原装七海 `ja-JP-NanamiNeural` 离线发音**：编写多线程非阻塞生成器 `work/gen-nanami-v2.py`，采用**片假名喂音防误读规则**（解决连七海念纯平假名 `はし` 也易读成 `わし` 的助词误判；保留 11 个固有 `wa/o` 例外词；短词采用 `-50dB` 保守静音裁剪保留清辅音），新增 **6,432 条 OpenJLPT 独立单词 + 390 条去 `<rt>` 干净分级阅读句 = 6,822 条 MP3（0 失败）**。离线音频总库扩展至 **8,421 条（45.68 MB）**，实现核心词 480/480、OpenJLPT N5–N1 7,295/7,295、分级阅读 391/391 **100% 离线覆盖**；亲耳实听抽检 `おととし / おねえさん / あく / わたくし / はし / こんにちは / 月曜日の朝、雨が降っていました` 7/7 全准。
- **语音管道、数据质量与音调核实加固**：废除 `app.js` 假名改汉字与裸汉字离线回退；禁止标准朗读静默退化为逐拍拼接；修复 `vocab_openjlpt.js` 428 处片假名 `morae` 切分（如 `シャツ → シャ・ツ`）、`vocab_books.js` 8 处 `ん` 后缺撇号罗马音（如 `安易 an'i`）及 3 处矛盾音调；OpenJLPT 未核实占位 `pitch: 0` 改为显示「音调待核实 · 请以七海原声为准」并向 `shadow-eval.js` 传 `pitch: null`，避免误导跟读打分。桌面端 `Program.cs` 升至 `4.2.1-b421` 并将缓存目录切换为 `tts-cache-v2` 隔离历史错音。
- **每日朱印升级「4 选 3 自由模式」**：解决五十音毕业后被迫回新手村刷 15 题的机械打卡痛点，将每日任务扩展为 2×2 四项（五十音 15 题 / 背词复习 5 卡 / 语法模考 1 次 / 分级阅读或跟读 3 次），任选完成 3 项即圆满，并同步升级 `cloud-sync.js` 云端合并兼容。
- **极简「意见反馈」改版**：移除面向公开版本无意义的「来源：日语专业学生/姐姐」输入框与本地历史「已记录反馈」列表，改为暗夜/和纸双主题适配的极简表单，支持一键带版本号跳转 GitHub Issues 或复制反馈文本。
- **发布与交付**：重建 `desktop-exe/embed/koto-assets.zip`（52,536,396 字节），编译发布 `KOTO-4.2.1.exe`（53,600,256 字节 / 51.1 MB，已上传 GitHub Release `v4.2.1` 并更新桌面快捷方式），同步推送网页版 PWA（`koto-pages` commit `2288cb6`）。手机 APK 暂保留 `v4.2.0` 待后续统一包体方案后重编。

## 2026-12-15 · KOTO 4.2.0 云端账号与四端智能合并同步

- 接入 Supabase 免费版云同步（关闭邮件确认、严格 Postgres RLS 锁定 `auth.uid() = user_id`），在「書房 → 偏好与数据」新增云端账号面板，支持用户名或邮箱秒注册/登录。
- 采用离线优先与字段级幂等合并策略：已背单词、语法、五十音、成就取并集；SM-2 复习记录按更高熟练度与更新时间戳合并；连续天数与 XP 取高值，四端（家/公司电脑、安卓、苹果 PWA）绝不互相覆盖。
- 实测匿名 401 拒绝、跨机字段合并、跨账号隔离 0 行泄露全部通过；配置 GitHub Actions `Supabase Keepalive` 每 3 天自动保活防休眠。发布双端 `KOTO-4.2.0.apk`（26.2 MB / 420）与 `KOTO-4.2.0.exe`（27.2 MB / `b420`）。

## 2026-12-14–15 · KOTO 4.1.1–4.1.3 离线声学跟读评分、多线路加速与苹果离线 PWA

- **v4.1.1（build 413）**：接入纯离线声学跟读评分 `shadow-eval.js`（复用 PitchLab 的 YIN F0 算法），实现静音裁剪、半音归一化与东京音调轮廓叠加对比；补齐安卓原生 `RECORD_AUDIO` 权限与 `MediaRecorder` 录音桥；新增 `version.json` 联网更新提示与多线路国内加速下载（`gh-proxy` / `hk.gh-proxy` / `ghfast` / GitHub 原链）。
- **v4.1.2–4.1.3（build 414）**：响应 B 站用户反馈修复手机端入室引导卡片竖排塌陷与假名 `い/イ` 尾音 `-9.8 dB` 杂音裁切；新增 Apple iPhone/iPad/Mac 原生级离线 PWA（和纸图标、`manifest.webmanifest`、`sw.js` 离线缓存、热更新横幅与三语安装引导弹窗）。

## 2026-12-12 · KOTO 4.1.0 学习遥测、播音跟读对比、N4 全真模考与 N3 留学情景对话

- 「書房 → 研究证据」汇总单词无限刷与词块自测。题面挂载后按毫秒计时，最低记 120 ms，超过 60,000 ms 标记封顶，计入正确率但不计入平均反应时。对照含日语汉字与去汉字防剧透两组的正确率和中位反应时，按假名字符数近似分为 1–2、3、4、5+ 拍。总数与比率累计，明细和中位数取最近 1,500 条。支持 JSON / CSV 本地导出。
- 全站朗读可选 ×0.7 / ×0.85 / ×1.0。词卡和阅读等场景可录音跟读，显示电平与计时，单次最长 30 秒，可分别播放原声和自录，也可交替回放。录音离页释放，不写入进度。WebView2 仅在请求来源与当前页面均为 `https://koto.local` 时自动允许麦克风。新增 N3 对话采用按需朗读，未随包新增整句录音。
- 「语法考场」新增 `n4-mock-exam-01`，55 分钟，35 题 / 100 分，总分线 60。文字·词汇、语法、阅读分别为 12 / 13 / 10 题，满分 30 / 30 / 40，单科线 18 / 18 / 24。含 5 道 ★ 排序题、4 篇阅读和 35 题中文解析。保留原 6 套卷，共 7 套 182 题（五级 180 分卷共 112 题，N5、N4 两套笔试各 35 题）。
- 「分级阅读」新增 6 篇 N3 留学生活情景对话，涵盖住民登记与医保、看房、研究室面谈、打工面试、初诊及开户办卡。新增 82 句、48 条生词、18 条语法笔记。全库 30 篇 / 391 句（12 篇故事、18 篇对话），逐句合计 1,699 处 `<ruby>` 注音。
- 源目录及 `dist` 的 `app.js` 均通过 `node --check`。`node work/verify-koto-410-data.mjs` 17 项通过，原 6 套卷、24 篇材料与 4.0.18 基线逐条一致。`node work/verify-koto-410-telemetry.mjs` 验证旧档迁移、计时与分组、1,502 次脚本作答保留最近 1,500 条、导出及清空。`node work/verify-koto-410-audio.mjs` 以合成音验证 Edge 原生录音、回放、三档语速、权限异常和资源释放。`node work/verify-koto-mean-kana.mjs` 末轮专项 200 题、混合 400 题中命中该型 79 题，0 违规。
- `node work/verify-koto-410-e2e.mjs` 在真实 Edge 159.0.4402.55 无头运行，源目录和 `dist` 各覆盖 1280px 桌面、390px 移动视口及昼夜双主题。核对标题与双端版本，逐一进入原 6 套卷，逐句检查 N3 全部 82 个跟读入口和三档切换。修正窄屏首页快捷入口副标题截断。两处各完成 1,076 次布局检查，运行时错误 0，横向溢出 0。
- 每种组合完整作答 N4 六轮。100 分和三科恰达线的 60 分均合格。单科分别为 17 / 30 / 40、30 / 17 / 40、30 / 30 / 20 时，对应总分为 87、87、80 分，均判「单科未达标」。17 / 18 / 24 共 59 分判「要復習」。核对错题、全部复盘和历史最高分。以上均为脚本构造的判分用例。
- 隔离加载发布 EXE 中的 WebView2 窗体，以构造的旧档验证内容更新、XP、SM-2、已斩词及语速迁移与写回。虚拟麦克风触发 `Microphone https://koto.local/ Allow`，录音、停止、对比入口和清除通过。尚无实体麦克风长期实测或学习效果结论。
- 沿用 4.0.18 的 ZIP 路径和顺序（根层 6 项、`data/` 9 项、`audio/` 1,600 项）。音频清单映射 1,599 个音频文件，另有 1 个旧版 MP3 未被清单引用，按基线保留。源目录、`dist/`、ZIP、EXE 内嵌及隔离解包的 1,615 个静态文件逐一核验，SHA-256 一致率 100%。`vocab_openjlpt.js` 的 SHA-256 保持 `679860C3ABA77E09098DDC9F503395DEEB680E61AB08C73AADFEF755CC6E5575`。核验清单见 `work/KOTO-4.1.0-static.sha256`。
- 重建 `desktop-exe/embed/koto-assets.zip`（27,228,101 字节，SHA-256 `95F2CB3874444480E31270F91AFC3622B989D94A02B2C42169D7A3B121D01F18`），运行 `desktop-exe/build-exe.ps1` 编译并发布 `outputs/KOTO-4.1.0.exe`（28,290,048 字节，文件版本 4.1.0.0，SHA-256 `4BF81F92AFCF8E923EE3FD4739508EFB40728DCFEB5EF5100F0C8DAE2E1FA0A5`）。编译件与发布件一致，保留 4.0.18 EXE，哈希未变。
- 已回读桌面「KOTO 日语书房.lnk」，目标为 `outputs\KOTO-4.1.0.exe`，工作目录仍为 `outputs`，图标直接引用 `desktop-app\koto.ico,0`，与两版 EXE 内嵌图标一致。

## 2026-12-03 · KOTO 4.0.18 全量单词无限刷与已斩词库

- 单词无限刷的 N5／N4／N3／N2／N1 范围接入对应等级的 OpenJLPT 全量词库，分别为 554、568、1,527、1,744、2,902 词。范围按钮显示扣除已斩词后的可练数量。精编词保留在「全部精编」范围。
- 无限刷、词块认词和自测、到期复习均可用「⚔ 斩词」或 Z 键移出当前词并继续练习。背单词页的「已斩词库」显示总数，支持等级筛选、汉字／假名／中文搜索和逐词恢复。恢复时沿用原学习进度及 SM-2 排程。题池或词块斩空时可直达已斩词库。
- 真实 Edge 158.0.4370.45 无头验收覆盖 1280px 和 390px 的昼夜双主题。逐一命中 N5 全部 554 个词条，验证切题、计数、持久化、恢复、最后一词、词块错题回炉和到期翻卡。运行时错误 0，16 次布局检查横向溢出 0。
- 桌面版启动先读取磁盘存档再写入。隔离 WebView2 实测旧版存档、含已斩词的存档和全新档案均成功加载，Edge 同时验证了斩词和恢复发送的桌面存档消息。桌面「KOTO 日语书房.lnk」的目标和图标已更新，且已回读确认。
- 源目录、dist 和 EXE 内嵌包的 1,615 个文件逐一通过 SHA-256 校验。vocab_openjlpt.js 与升级前逐字节一致，SHA-256 为 `679860C3ABA77E09098DDC9F503395DEEB680E61AB08C73AADFEF755CC6E5575`。
- 重建 desktop-exe/embed/koto-assets.zip（27,189,584 字节，SHA-256 `DC2E32D8D7E0A2253CC515D0D6F03EFCBB1EFBEE8A5E33854FAEF492F9C6D0A1`），编译 outputs/KOTO-4.0.18.exe（28,251,136 字节，文件版本 4.0.18.0，SHA-256 `A197AEEDD462787864E134A4D418031697EB1E8B7FF204520F8FE5E6E02FE170`）。

## 2026-12-03 · KOTO 4.0.17 JLPT N5 全真模拟考卷

- 「语法考场」新增第 1 套 N5 笔试模拟卷。40 分钟，35 题，满分 100 分、总分线 60 分，文字·词汇、语法、阅读的单科线分别为 18、18、24 分。包含 5 道 ★ 排序题、2 篇短文、1 篇带配图的中篇及 35 题中文解析。原 20 题 N5 基础卷及其历史成绩继续保留。
- 原卷 14 项自动质检复跑全通过。真实 Edge 158.0.4370.45 无头验收覆盖 1280px 桌面与 390px 昼夜双主题，逐题核对注音、答案、配图和中文解析。整卷实得 100/100 和 72/100（阅读单科未达标），分科交卷、错题筛选和历史最高分正常。运行时错误 0，横向溢出 0。
- 原有五级模考数据逐套比对一致，N2/N1 另经 Edge 验证入口、听力控件、180 分结算和历史最高分。源目录、dist 和 EXE 内嵌包的 1,615 个静态文件逐文件 SHA-256 一致，词库 vocab_openjlpt.js 的 SHA-256 与升级前一致。
- 重建 desktop-exe/embed/koto-assets.zip（27,186,129 字节，SHA-256 `FF9453056917BBBDE89E6D9541D4354826153AD96C935D1DA8A5F971C2580669`），编译 outputs/KOTO-4.0.17.exe（28,247,552 字节，文件版本 4.0.17.0，SHA-256 `D8C624D1EFF85BA2839FD0D8AA110135C2D13CF97A3944F24293E00B59699FE0`）。已回读确认桌面「KOTO 日语书房.lnk」的目标和图标指向新版。

## 2026-12-03 · KOTO 4.0.16 分级阅读模块 + 五十音自定义区间

- **分级阅读与情景对话（GLM-5.4 开发 + Codex 交叉加固）**：将 work/step5-materials/ 下的 12 篇 N5+N4 Tadoku 风格分级短文与 12 篇生活情景对话转为 outputs/koto/data/reading_materials.js（24 篇 / 309 句 / 1,316 处 <ruby> 注音，0 错误），在「背单词」视图新增「分级阅读」子标签页，支持 N5/N4 与 故事/对话 筛选、独立假名注音开关、中文译文开关、点击句子常速/慢速朗读及生词/语法笔记折叠。
- **五十音无限刷自定义区间**：新增起止序号（1–46）自定义区间模式与行预设，支持自动对调与持久化；Codex 交叉审查修补了阅读正文 <ruby> 白名单防 XSS、2~3 假名窄区间干扰项防越界、输入框失焦不打断点击以及深色模式 .reading-speaker 对比度与 390px .range-panel 溢出。
- **构建与验收**：同步 outputs/koto/dist/（1,614 文件），重建 desktop-exe/embed/koto-assets.zip（26,280,218 字节）并编译 outputs/KOTO-4.0.16.exe（27,341,824 字节，文件版本 4.0.16.0），1,614 个内嵌文件与 ocab_openjlpt.js SHA-256 全量校验一致；390px 昼夜全链路实测（阅读 24 篇、对比度全项 > 5.2、五十音区间 116 题、N4~N1 中文释义）0 错误通过。桌面「KOTO 日语书房.lnk」已更新指向 4.0.16。

## 2026-12-03 · KOTO 4.0.15 OpenJLPT 中文释义发布

- 将网页与桌面发布版本升级至 4.0.15，并同步静态资源至 `outputs/koto/dist/`。OpenJLPT 源词库 `outputs/koto/data/vocab_openjlpt.js` 按原文件打包，SHA-256 校验一致。
- 收录已汉化和交叉复核的 N4–N1 共 6,741 条释义。N5–N1 分级词库共 7,295 条，所有 `meaning` 均含汉字，英文字母残留为 0。累计列表和学习块释义与分级词库一致。桥接提示及部分例句译文仍含英文原文。
- 重新生成 `desktop-exe/embed/koto-assets.zip`（26,232,777 字节），发布 `outputs/KOTO-4.0.15.exe`（27,294,208 字节，文件版本 4.0.15.0）。EXE 的 1,613 个内嵌静态文件均与主目录及 `dist/` 的对应文件通过 SHA-256 校验。
- 在隔离目录用成品内的 WebView2 窗体加载词库，确认词表检索显示 N4「以下」、N3「挨拶」、N2「いっていらっしゃい」、N1「愛憎」的中文释义。桌面「KOTO 日语书房.lnk」的目标和图标已更新至 4.0.15 EXE，并回读确认。

## 2026-11-30 · KOTO 4.0.14 词块背诵数量自选

- 保留百词分块和原有词条。N5 主入口进入第一个未背完的词块，N5 仍为 5 块 100 词和 1 块 54 词。每块可选 10、20、30、40、50 或全部，也可自填 1 到本块实际词数。首次默认全部，选项随学习状态保存，短块按自身上限显示。
- 本轮优先安排未学词，再安排到期或需重学的词，剩余名额用同块词补齐。认词进度和结算使用本轮实际词数，返回时更新整块已背进度。通过原有课堂流程保存掌握记录和 SM-2 数据。
- 修改 `outputs/koto/app.js`、`index.html`、`v4-experience.css`、`content.version` 并同步 `dist/`。更新 `desktop-exe/Program.cs`、`Koto.manifest`、`build-exe.ps1`，新增 `work/verify-koto-vocab-blocks.mjs`。
- 验证通过：主源码和 `dist` 的 JS 语法与浏览器测试。覆盖 40 词精确入队、优先抽取和补齐、1/100/54 词边界、刷新记忆、错题回炉、40 词结算、整块进度从 55/100 更新至 95/100、SM-2 旧记录保留及 390px 夜间弹窗。单词无限刷回归测试 0 违规。
- 重建 `desktop-exe/embed/koto-assets.zip`（26,035,466 字节，1,613 项），编译发布 `outputs/KOTO-4.0.14.exe`（27,096,576 字节）。已校验嵌入包与主源码，隔离 WebView2 实测选 40 词后显示 1/40，桌面桥接保存成功。桌面「KOTO 日语书房.lnk」的目标与图标已更新。

---

> 用途：记录 KOTO 从零开始到 4.0.2 的产品、教研、工程与用户反馈演化。可作为作品集、研究计划附件，以及申请日本留学时联系导师/实验室的项目说明材料。
>
> 项目定位：面向中文母语者的日语学习系统。目标是让学习者完成第一阶段后具备 JLPT N2 冲刺能力，完成第二阶段后具备 JLPT N1 冲刺能力，并通过“先懂再练、零超纲、持续反馈”降低日语学习门槛。

---

## 一、项目起点：从学习体验问题出发

### 0.0 · 初始构想
- **起因**：希望为中文母语的普通学习者做一套不依赖昂贵课程、能从零开始逐步通向 N2/N1 的日语学习工具。
- **核心目标**：利用中文母语者的汉字优势，而不是把学习者完全当作英语母语者来教；让学习者先理解规律，再通过练习形成记忆。
- **初始产品判断**：五十音是地基，词汇和语法是主干，真题型练习与复习系统负责检验迁移能力。

### 项目目标原话
> “我的目标就是跟着koto学完第一个阶段我能过n2 学完第二个阶段我能过n1 额度不限量，就帮我优化她，我要让普通人发现学习日语并非难事”

### 初始教研原则
1. **汉字母语红利**：讲清日语汉字词、音读规律、五十音汉字字源和中日伪朋友。
2. **先懂再练**：每节内容先解释，再练习，不让学习者靠盲猜过关。
3. **零超纲**：本课出现的重点词和句型先教后练，避免题目变成生词识别测试。
4. **真题迁移**：逐步加入听音辨义、语法选择、★ 排列组合和长难句结构分析。
5. **可持续复习**：学习结果进入间隔重复队列，并记录学习过程，方便观察长期效果。

---

## 二、KOTO 2.0 → 3.0：关键转向

### 2.0 · 两阶段闯关原型
探索了五十音、基础语法、词汇、互动选择、排序题、长难句解剖、朱印式完成反馈，并确立静态 HTML/CSS/JavaScript、`window.KOTO_DATA`、`file://`/HTTP、本地语音和进度保存基础。`work/backup-v2/` 保留历史快照。

### 真实使用反馈
用户实测后提出：
> “我感觉这个学习的步骤还是不太对，我在学习的时候感觉就是对着一堆不认识的日语在玩对对看一样，我感觉得换个思路，这一版先留着，在这一般的基础上，就像学英语一样，学语法，背单词就可以了”。

因此不再把猜题作为主学习路径，改成五十音、词书、系统语法三条主线：先建立理解，再用题目验证；2.0 留档，3.0 正式重构。

### 3.0 核心资产
- 五十音 12 关、72 道纯假名题与完整速查表。
- N5/N4/N3/N2/N1/伪朋友 6 本词书，原始核心词规模 220，后扩至 480。
- 24 节三步语法课：本课生词预习 → 白话语法精讲 → 4 道巩固题。
- 和纸昼/墨染夜双主题、东京音调 SVG、长难句分析、SM-2、短假名慢读和 390px 防溢出。
- 通过反模板、Ruby、音调、答案命中、零超纲和动态洗牌脚本验收数据。

---

## 三、KOTO 4.0：正式产品版本

### 产品与交互
- “今日 10 分钟修业”唯一主行动、三步入室引导、五键导航。
- 五十音无限刷：前 N 个清音、自选单字、热 `+5` 扩池、错题加权；高级设置、路线图和速查表折叠收纳。
- 12 阶位/XP、每日三枚朱印、12 枚成就、全站 Web Audio 触感音效、物理落印盖章结算。
- 480 核心词、36 节 N5→N1 零超纲语法课（144 题）、N2/N1 两套 20 题 180 分模拟考。
- 575 个离线七海 Neural 音频，支持 `file://`、HTTP、WebView 和桌面封装。

### OpenJLPT 扩充
- 日期：2026-11-23。
- 正式词库使用 OpenJLPT（CC BY-SA 4.0）；不把 CC BY-NC 个人 Anki 牌组纳入公开发行版。
- 口径：官方自 2010 年后未发布固定 JLPT 词表；“N2 约 6000、N1 约 10000”是累计学习目标，不是官方固定门槛。
- 当前排除原有词后：N5=554、N4=568、N3=1527、N2=1744、N1=2902；累计 N2=5652、累计 N1=7295；生成 206 个最多 100 词学习块。
- 词库页现在明确显示五级数量、累计目标并展示全部词块；已同步 `outputs/koto`、`dist`、EXE 嵌入包并重新编译 `outputs/KOTO-4.0.exe`。
- 遗留：英文义、东京音调需要人工校订；需寻找兼容授权的补充分级数据，以继续接近累计 N1 10000。

---

## 四、工程与协作

### 技术架构
原生 HTML5/CSS/ES2020 静态架构，无 ESM/CDN 依赖；`index.html` 加载 `styles.css`、`opus-polish.css`、`v4-experience.css`、`data/` 和 `app.js`。兼容 `file://`、HTTP、WebView。

### 协作分工
- DSH：产品策划、教研反模板/零超纲审计、Chrome CDP 截图与移动端验收。
- `codex.exe`：GPT-6.2 Sol `xhigh` / Astra `ultra` 负责数据和代码重型编写。
- Opus 5.5：独立视觉覆写层、触感音效、盖章动效。
- 关键验收：静态数据审计 + 真实点击 E2E + 桌面/390px 移动截图，不只看 Schema。

### 目录索引
- 主程序与数据：`outputs/koto/`
- 线上镜像：`outputs/koto/dist/`
- 历史版本：`work/backup-v1/`、`work/backup-v2/`、`work/backup-v3/`
- 4.0 教研数据：`work/v4-data/`
- 桌面 EXE：`desktop-exe/`；当前输出：`outputs/KOTO-4.0.exe`
- Android 构建：`android-app/`
- 结构化反馈：`feedback/feedback.jsonl`
- 用户数据：`%LOCALAPPDATA%\Koto\data\progress.json`、`study-log.jsonl`、`feedback.jsonl`
- 本地预览：`node work/server.cjs` → `127.0.0.1:4173`
- 项目交接：`HANDOFF.md`

---

## 五、当前待办

1. 实现五十音无限刷自定义区间，例如第 5 个到第 10 个，而不只是第 1 个到第 N 个。
2. 用户继续实测 KOTO 4.0.2；确认稳定后再决定是否编译含完整离线语音的终版 Android APK。
3. 持续收集真实学习者反馈，观察分部分考试是否需要中途答题存档和更细复习统计。
4. OpenJLPT 补充数据必须保持兼容授权，并人工校订中文义和东京音调。

---

## 六、对外研究简介

KOTO 是面向中文母语者的日语学习系统，利用汉字母语优势、零超纲课程、分级词书、系统语法、JLPT 练习和间隔重复复习，帮助学习者从五十音逐步走向 N2/N1。项目从游戏型原型演化为“先解释后练习”的三主线系统，并加入离线语音、学习日志和结构化用户反馈。

可研究问题：中文母语者的汉字知识如何迁移到日语学习；先解释后练习是否降低认知负担；和风术语和游戏化反馈是否存在文化差异；结构化学习日志如何驱动教学产品迭代。

## 2026-11-23 · 词书介绍文案排版修复
- 为词书页介绍段落增加 vocab-intro-copy，限制宽度并启用正常换行/overflow-wrap，修复用户截图中的横向裁切。
- 修改：outputs/koto/app.js、outputs/koto/v4-experience.css，并同步 dist/。
- 验证：node --check app.js 通过。

## 2026-11-23 · 分级词书卡片与累计词库入口修复
- 词书主卡片明确区分原生精编与 OpenJLPT 扩展词库；增加 N5-N1 扩展数量、累计数量和对应学习入口，全部学习块收进折叠区。
- 修改：outputs/koto/app.js、outputs/koto/v4-experience.css；同步 dist、koto-assets.zip、KOTO-4.0.exe、koto-site.tar.gz。
- 验证：node --check app.js 通过，OpenJLPT计数 N5 554/N4 568/N3 1527/N2 1744/N1 2902，累计N2 5652/N1 7295。

## 2026-11-23 · KOTO 语音播放修复与单词独立发音
- 修复 N2/N1 模拟考试中“朗读原句”按钮点击后无声音的问题，为题库中 40 条带音频的模考句子生成并接入本地离线音频。
- 为词汇详情、词卡和易混淆词卡的单词标题右侧增加独立发音按钮，学习者无需依赖例句即可播放单词读音。
- 修复离线音频播放失败时不触发回退的问题，增加 Android TTS 启动重试和浏览器日语语音回退；修正假名「て」的音频路径。
- 修改：outputs/koto/app.js、outputs/koto/styles.css、outputs/koto/data/audio_manifest.js、outputs/koto/audio/exam/；同步 outputs/koto/dist/、android-app/assets/www/ 和桌面嵌入资源。
- 构建：重新生成 outputs/KOTO-4.0.exe 和 outputs/KOTO-4.0.0.apk，安卓包通过 apksigner v2/v3 校验。
- 验证：node --check app.js 通过；音频映射 1168 个、音频文件 615 个、缺失 0 个；模考音频 40/40；source 与 dist 的 app.js 内容校验一致。

## 2026-11-23 · 分级词库目标显示与词书说明排版修复
- 修复背单词侧栏仍显示“480词”的问题，侧栏、首页快捷入口和词书页面现在明确显示 N2 约 6000 词、N1 约 10000 词的累计学习目标。
- 将原生 480 词与 OpenJLPT 扩展词库接入全词表检索、搜索过滤、到期复习和随堂小测；当前可检索词条共 7775 条，其中原生词 480 条、OpenJLPT 扩展词 7295 条。
- 修正 N2/N1 OpenJLPT 累计词库卡片和学习入口，使 N2 累计块使用 5652 条、N1 累计块使用 7295 条实际可用词条。
- 修复词书介绍段落的 HTML class 属性写法，并加强最大宽度、换行和行高，解决第二张截图中标题下方说明文字的排版问题。
- 修改：outputs/koto/app.js、outputs/koto/index.html、outputs/koto/v4-experience.css；同步 outputs/koto/dist/、android-app/assets/www/ 和桌面嵌入资源。
- 桌面封装同步升级 content.version 和 EmbeddedRuntime 的资源标记为 KOTO 4.0.3，确保 WebView 不复用旧的 480 词缓存页面。
- 构建：重新生成 outputs/KOTO-4.0.exe 和 outputs/KOTO-4.0.0.apk，安卓包通过 apksigner v2/v3 校验。
- 验证：node --check app.js 通过；原生词 480、扩展词 7295、总词条 7775；N2 累计数据 5652、N1 累计数据 7295；source 与 dist 的 app.js 内容校验一致。
- 口径说明：N2 约 6000、N1 约 10000 是产品累计学习目标。当前兼容授权数据实际覆盖到 7775 条可检索词条，缺口没有用占位词填充。

## 2026-11-23 · KOTO 4.0.4 背单词模块架构与和纸留白重塑（Opus 5.5 高推理精修）
- **问题**：背单词模块卡片与网格过紧、`.openjlpt-panel` 缺少内边距贴边、5 张 OpenJLPT 等级卡呈 3+2 缺口、按钮紧贴进度条、左栏「背单词」被长副标挤成两行、GitHub 链接呈原生蓝色下划线。
- **改动**：调用 `claude-opus-5-5-high` (`reasoning_effort=high`) 对照实拍截图重构 `renderVocab()` 与排版样式：
  1. 重排信息流：顶部「今日背新词」双栏焦点卡（含点击即读词预览胶囊）→ 3×2「精编核心词书（480 词）」→「OpenJLPT 累计冲刺词库」（N2/N1 2 列冲刺 + N5/N4/N3 3 列地基消灭缺口、32px 宽松内边距、和纸胶囊外链、`百词学习块` 可按等级筛选折叠抽屉）。
  2. 修复左侧栏 `.nav-item` 网格比例与 `white-space: nowrap`（副标精简为 `精编·7295词`），彻底消除「背单词」换行。
  3. 同步纳入此前 4.0.3 的单词右侧独立读音按钮（`word-speak-button`）与 N2/N1 模考 40 句离线七海音频支持，升级版本号至 `KOTO 4.0.4`（`content.version` + `desktop-exe/Program.cs`）。
- **涉及文件**：`outputs/koto/index.html`、`outputs/koto/app.js`、`outputs/koto/v4-experience.css`、`outputs/koto/content.version`、`desktop-exe/Program.cs`、`outputs/koto/dist/`、`outputs/KOTO-4.0.exe`、`work/koto-site.tar.gz`。
- **验证**：`node --check app.js` 通过；Chrome CDP 1440×950 与 390×844 全流程真点击（`背单词` 单行 `lines=1`、抽屉 N2 筛选 18 块、认词卡片右侧朗读按钮、N2 模考离线音频命中 `AUDIO_MAP`）0 报错、0 404、0 横向溢出；重编 `KOTO-4.0.exe`（9.53 MB，剔除冗余 `dist` 重复打包）。

## 2026-11-24 · KOTO 4.0.5 中文字体栈统一与引言卡片排版精修（Opus 5.5）
- **问题**：用户截图中「每组先逐词精认，再只考刚背过的这组词；过关自动进入间隔重复复习队列。」出现明显字体混排与标点/字符间距断裂。根因：`--font-sans` 将日文 `Yu Gothic UI` 排在 `Microsoft YaHei UI` / `Noto Sans SC` 之前，Windows 上部分简体字命中日文比例字体、其余回落微软雅黑，造成字重与基线不均；`--font-serif` 同样缺少 `Noto Serif SC` 优先声明。
- **改动**：使用 `claude-opus-5-5-high` 精修并写入 `v4-experience.css`：全局 `:root` 字体栈改为简体中文（`PingFang SC` / `Noto Sans SC` / `Microsoft YaHei UI` 及 `Noto Serif SC`）优先，同时为 `[lang="ja"]`、`.ex-jp`、`.vocab-word-title` 等日文元素独立映射 `--font-jp-serif` / `--font-jp-sans`；专门调整 `.vocab-hero .intro-card h2` 与 `.vocab-intro-copy` 的字距、行高、避头尾与昼夜主题字重；升版至 `KOTO 4.0.5`。
- **验证**：Chrome CDP 1440×950 & 390×844 全检 0 报错 0 溢出，同步 `dist/` 并重编 `outputs/KOTO-4.0.exe`。

## 2026-11-24 · KOTO 4.0.5 全端版本统一
- 用户确认统一升级桌面与 Android 版本至 4.0.5。
- 网页标题/品牌、反馈记录版本、content.version、桌面 manifest/EXE 输出名、AndroidManifest versionCode=405/versionName=4.0.5 均已更新。
- 桌面输出：outputs/KOTO-4.0.5.exe；Android 输出：outputs/KOTO-4.0.5.apk。
- WebView2 EXE 签名编译成功；Android 使用 build-tools 36.1.0 + JDK 25 编译，apksigner v2/v3 验证通过；dist 与 tar.gz 已同步。

## 2026-11-24 · KOTO 4.0.6 全离线七海语音补齐与发音引擎根治（GPT-6.2 Astra Ultra + 离线语音补录）
- **问题**：学语法页点击例句喇叭读出中文；多处点击喇叭无声。
- **根因**：1）中文版 Win11 仅预装 `Huihui/Kangkang/Yaoyao (zh-CN)` 与 `Zira (en-US)`，零 `ja-JP` 本地 SAPI 声线且 WebView2 不暴露 Edge 云端声线；此前离线包仅含 615 音，漏收全部语法例句/生词/习题、480 词书例句、动词变形及部分假名拼词，落回 `speechSynthesis` 后默认中文语音把汉字念成中文、把纯假名吞成静音；2）`synth.cancel()` 错写在 `setTimeout` 内与 `speak()` 同 tick 触发 Chromium 吞音；3）`playSequence` 固定 460ms 定时器与 `stopAudio()` 互杀；4）桌面 EXE 缺少 OpenJLPT 7295 生词的按需日语 TTS 桥接。
- **改动**：
  1. `edge-tts` (`ja-JP-NanamiNeural`) + `ffmpeg` 补录 874 条离线音频，离线库扩至 **1,488 音 / 2,934 键（11.88 MB）**，100% 覆盖五十音、480 词及例句、36 节语法生词/例句/习题、14 动词 8 态变形、40 伪朋友、40 题模考与试听句（0 miss）。
  2. 由 `gpt-6.2-astra` (`ultra`) 重构 `app.js` 发音链与 `desktop-exe/Program.cs`：严格筛选真日语声线（无日语声线时严禁调用中文默认语音）、`cancel()` 移至 `setTimeout(50ms)` 外并持有全局引用防 GC、`playSequence` 改 `ended` 事件串播、`[data-speak]` 优先拦截防误触；桌面端新增 WebView2 `TTS:` 桥接与 `%LOCALAPPDATA%\Koto\tts-cache`（`koto-tts.local` 虚拟域名），任意 OpenJLPT 生词按需拉取真日语 MP3（有道直连 → Google TTS 兜底）并永久缓存。
- **构建与验收**：全模块音频覆盖率 100%（`badFile=0`）、`app.js` 语法 0 错、`Program.cs` `/langversion:5` 编译通过；发布 `outputs/KOTO-4.0.6.exe`（17.90 MB，桌面快捷方式已同步，启动存活 `content.version=KOTO 4.0.6`，原有进度/日志/反馈完整保留）与 `outputs/KOTO-4.0.6.apk`（17.16 MB，`apksigner v2/v3` 验签通过）。

## 2026-11-25 · KOTO 4.0.7 JLPT N5–N1 全真分科模拟考场重构（Opus 5.5 高推理 + 离线听力）
- **改动**：
  1. 委托 `claude-opus-5-5-high` (`reasoning_effort=high`) 重构 `outputs/koto/data/jlpt_exams.js`，全面对齐 JLPT 官方真题题型与计分制度：新增 **N5 / N4 / N3** 全真模拟卷，连同 **N2 / N1** 组成完整五级 112 题题库（涵盖漢字読み、表記、語形成、文脈規定、言い換え類義、用法、文の文法1、文の文法2(★)、文章の文法、内容理解(短文/中文)、主張理解、統合理解、情報検索、課題理解、ポイント理解、概要理解、発話表現、即時応答）。
  2. 实现官方分科计分与**单科合格线红线判定**：N5/N4 为「言語知識・読解 (120, ≥38) + 聴解 (60, ≥19)」两科制，N3/N2/N1 为「言語知識 (60, ≥19) + 読解 (60, ≥19) + 聴解 (60, ≥19)」三科制；总分达标但单科未过线明确判「单科未达标」。
  3. 使用 `edge-tts` (`ja-JP-NanamiNeural`) + `ffmpeg` 为全部模拟卷聴解与原句生成 **111 条**离线 MP3 存入 `audio/exam/`（全库共 1,599 音 / 11.6 MB），新增考场内听力播放区与可折叠听力原文。
  4. 调用 `claude-opus-5-5-high` 产出 `v4-experience.css` 考场和纸覆写层（含题型徽章、阅读/情报检索公告纸面卡、五级卡片网格与双主题适配）。
- **版本与产物**：升级至 **KOTO 4.0.7**（`index.html`、`app.js`、`content.version`、`Program.cs`、`build-exe.ps1`），同步 `outputs/koto/dist/` 与 `koto-assets.zip`，编译发布 `outputs/KOTO-4.0.7.exe`（26.95 MB，桌面快捷方式已同步）。
- **验证**：`node --check` 校验 `app.js` 与 `jlpt_exams.js` 语法 0 错；5 套模拟卷分科满分之和与答案命中率 100% 审计通过；Chrome CDP 真实点击 N5–N1 卡片、N2 聴解、交卷成绩单；实拍核验后补修 `漢字読み`/`表記` 题去剧透与 `【】` 标靶高亮、新增题干中文指令提示、隐藏读音题作答前朗读按钮并统一桌面窗体标题为 `KOTO 4.0.7`。

## 2026-11-25 · KOTO 4.0.7 新增「单词无限刷（音·假名·义三联特训）」
- **需求**：针对“汉字词看字猜意思、记不住假名与读音”的汉字红利陷阱，仿照五十音无限刷在背单词页新增「单词无限刷」。
- **实现**：`outputs/koto/app.js` 新增 `endless_vocab` 模式与 `endlessVocabCfg`/`vocabEndlessStats` 持久化，支持 `N5/N4/N3/N2/N1/已背词/易错词/全部精编` 词池与 `全能交替/听音辨义/听音选假名/纯假名选义/看字选音` 5 种训练模式（屏蔽汉字强练声音与假名反射、答完揭晓完整词卡与例句、错题加权重刷、1-4/Space/Enter 快捷键）；`v4-experience.css` 新增 `.endless-vocab-*` 样式；同步 `dist/`、`koto-assets.zip` 并编译 `desktop-exe/build/KOTO-4.0.7.exe`（26.95 MB）。
- **验证**：`node --check app.js` 通过；Chrome CDP 真实点测背单词页入口与「纯假名选义」房间渲染正常，0 报错 0 溢出。

## 2026-11-25 · 新增独立桌面悬浮背词/语法条 `outputs/KOTO-Lyric.exe`
- **需求**：实现类似 QQ 音乐桌面歌词的半透明置顶悬浮条，边用电脑边看单词与语法。
- **实现**：新增 `lyric-bar/`（`Program.cs`、`lyric.html`、`build-lyric.ps1`），基于 WebView2 无边框置顶窗体（`780×148`），支持鼠标拖动、透明度实时调节（`45%~100%`）、`单词/语法` 切换、`N5~N1/全` 筛选、8 秒自动轮播、`遮汉字` 开关，并直接映射 `outputs/koto` 复用 480 精编词、36 节语法课与七海离线 MP3。
- **产物**：编译发布 `outputs/KOTO-Lyric.exe`（0.96 MB）并在桌面创建快捷方式「KOTO 悬浮歌词背词.lnk」。

## 2026-11-26 · KOTO 4.0.9 新增「浊音无限刷（只练浊音）」
- **需求**：五十音无限刷此前只有「前 N 个清音 / 全清音 / 含浊音 71 / 全假名」等范围，无法单独只刷浊音与半浊音。新增纯浊音题池，只练 25 个浊音（がざだば行 20 + ぱ行半浊音 5）。
- **实现**：`outputs/koto/app.js` 新增 `getEndlessPool` 的 `scope === 'dakuonOnly'`（返回 `group === 'dakuon'` 的 25 音）；启动卡 `endless-quick-row` 新增直接开刷按钮 `data-start-endless-dakuon`（文案「浊音无限刷 (25) →」，点击即设 scope、持久化并 `startEndlessKana()`，无需展开抽屉）；刷题范围 `.segmented` 在 `seion` 与 `dakuon` 之间新增「纯浊音 (25)」，选中后复用 `.first-n-panel` / `.pool-preview-strip` 展示 25 音预览条（点击 `data-speak` 可听发音）；`custom-quick-ops` 新增 `data-custom-preset="dakuonOnly"`（「只选浊音」）；补齐 `scopeLabel`、`startEndlessKana` 的 `scopeNames`、HUD 等处「纯浊音 25 音」文案。
- **去重修复**：`じ/ぢ`、`ず/づ` 两组同 romaji（ji/zu）撞车，`buildEndlessDistractors` 在选平/片假名（`romaji→kana`）时排除同 romaji 干扰项，避免出现「两个都算对」的选项。
- **版本**：升级至 `KOTO 4.0.9`（`content.version`、`index.html` 标题/品牌、`app.js` 反馈版本、`desktop-exe/Program.cs` 的 `CurrentVersionTag` 与窗体标题、`build-exe.ps1` 输出名）。
- **验证**：`node --check app.js` 通过；`work/verify-koto-dakuononly.mjs` 模拟加载数据——`dakuon` 25 条、romaji 撞车组 `ji=[じ,ぢ]` `zu=[ず,づ]`、25 音离线音频 0 缺失；`getEndlessPool({scope:'dakuonOnly'})`=25 且全为 dakuon；4 种模式各 200 题（共 800 题）四选项无重复、答案命中、均来自浊音池，失败 0；同 romaji 去重失败 0。
- **产物**：同步 `outputs/koto/dist/`（app.js / index.html / content.version 哈希一致），重建 `desktop-exe/embed/koto-assets.zip`（25.89 MB，不含 dist），编译 `desktop-exe/build/KOTO-4.0.9.exe` 并复制为 `outputs/KOTO-4.0.9.exe`（26,954,240 字节）；桌面「KOTO 日语书房.lnk」目标已更新指向 `outputs/KOTO-4.0.9.exe`（「KOTO 悬浮歌词背词.lnk」未动）。
- **待办**：五十音无限刷「自定义区间（如第 5 到第 10 个）」仍待实现。

## 2026-11-26 · KOTO 4.0.10 N5 词库中文化
- **需求**：OpenJLPT 扩展词库此前英文义仅以「OpenJLPT 英文义待中文校订」占位、例句仅以「英文原句」占位。本次将 N5 段 554 条全部回写为中文义（`meaning`）、中文桥接注解（`chineseBridge`）、伪朋友标记（`isFalseFriend`）与中文例句（`example.zh`），其余 N4~N1 保持原样。
- **双模型交叉修订**：GPT 与 Opus 双模型对 12 个批次交叉翻译后终审，Opus 修正 **509 / 554** 条，终稿落在 `work/n5-zh-cache/final.json`（554 条，字段 id/meaning/chineseBridge/isFalseFriend/exampleZh）。
- **修改文件**：`outputs/koto/data/vocab_openjlpt.js`（`work/writeback-n5zh.mjs` 按 id 精确回写 blocks.n5、targetBlocks、studyBlocks 中全部 N5 副本，共 3324 处 / 554 唯一 id）；同步 `outputs/koto/dist/`（data/vocab_openjlpt.js、content.version、index.html、app.js 哈希一致）。
- **验证结果**：`node --check` 语法 0 错；vm 解析后 n5=554、全库 7295、id 100% 对齐且唯一；n5 中 meaning 为空 0、chineseBridge 含「待中文校订」0、example.zh 含「英文原句」0；meaning 含连续 2+ 英文字母 0（CD/TV/OK 类外来缩写亦无残留）；n4~n1 段与回写前备份字节级一致（SHA256 相同）。
- **产物**：重建 `desktop-exe/embed/koto-assets.zip`（26,045,439 字节，不含 dist），编译 `desktop-exe/build/KOTO-4.0.10.exe` 并复制为 `outputs/KOTO-4.0.10.exe`（27,106,816 字节）；桌面「KOTO 日语书房.lnk」目标已更新指向 `outputs/KOTO-4.0.10.exe`（「KOTO 悬浮歌词背词.lnk」未动）。
- **剩余待办**：N4~N1 尚未汉化，英文义与「待中文校订」「英文原句」占位仍待后续批次中文化；东京音调（pitch）仍为 0 占位，待人工校订。

## 2026-11-27 · KOTO 4.0.11 修掉 N5 刷题选项漏英文（menu / Mama）
- **现象**：刷 N5 单词时，A/C 选项里会冒出英文（如 `menu`、`Mama`）。
- **根因（两处，全在 `app.js`，不在词库）**：① `buildVocabQuestions()` 里 `bookWords(bookId).length >= 6 ? bookWords(bookId) : [...WORDS, ...OPEN_WORDS]`——OpenJLPT 词书 id 是 `openjlpt-n5` / `n5-01`，`bookWords()` 只认精编 480 词因而恒返回 0 条，于是干扰项直接掉进全库 7221 词池，其中 N4~N1 共 **6741 条 meaning 仍是英文原文**（`献立=menu；program；schedule`、`メニュー=menu` 属 N2，`ママ=Mama` 属 N3），抽 3 个干扰项必中英文。② 首页随堂小测 `startMiniQuiz()` 的兜底池 `ALL_WORDS.filter(level in N5/N4/N3)` 与干扰项取自全 `ALL_WORDS`，同一条漏网路径。N5 词库本身是干净的：OpenJLPT n5 554 条 + 精编 n5 80 条 + 词书 480 条，`meaning` 含英文字母 **0** 条，因此本轮**未触发 8318 双模型翻译（0 条待译）**。
- **修复**：新增中文释义闸门 `CJK_GLOSS_RE` / `hasChineseGloss()` / `chineseGlossWords()` / `ZH_WORDS` / `ZH_ALL_WORDS`；新增 `vocabQuizPool(bookId)`——本级优先（`openjlpt-n5` → OpenJLPT n5 554 + 精编 n5 80 = 634，全中文），不足 6 条才退回全中文池，**永不跨级抽英文**；`getEndlessVocabPool()` 所有 scope（n5~n1/learned/weak/all）与 `generateEndlessVocabQuestion()` 的词源、干扰项、兜底池全部改走中文池，`pickUnique()` 对 `meaning` 字段额外校验含中日文字；`startMiniQuiz()` 题干池与干扰项池同样中文化；「抽 5 张提前练」的兜底池一并加闸。
- **验证**：`node --check outputs/koto/app.js` 通过。新写 `work/sim-n5-english-leak.mjs`（vm 载入 39 MB 真数据 + app.js，掐掉末尾 init 换成内部函数导出），对 **N5 无限刷 150 题 + learned/weak/all 各 8 题 + OpenJLPT N5 整级/学习块/精编 N5 六个测验场景 + 随堂小测 5 轮×6 题** 共 **330 题 / 1320 个选项**断言：纯英文选项 0、中英混杂 0、选项重复 0、答案不在选项内 0 → **0 违规**；`dist/` 副本同脚本复跑同样 0 违规。
- **版本与产物**：升级 `KOTO 4.0.11`（`content.version`、`index.html` 标题/品牌、`app.js` 反馈版本、`Program.cs` 的 `CurrentVersionTag` 与窗体标题、`build-exe.ps1` 输出名），同步 `outputs/koto/dist/`（app.js、index.html、content.version，`node --check dist/app.js` 通过并复跑模拟）；重建 `desktop-exe/embed/koto-assets.zip`（26,032,517 字节，不含 `dist/`），编译 `desktop-exe/build/KOTO-4.0.11.exe` 并复制为 `outputs/KOTO-4.0.11.exe`（**27,093,504 字节**）；桌面「KOTO 日语书房.lnk」目标已更新为 `outputs/KOTO-4.0.11.exe`（「KOTO 悬浮歌词背词.lnk」未动）。
- **剩余待办**：N4~N1 共 6741 条 meaning 仍是英文原文，闯关式「看日语选中文义」在这些等级仍会显示英文答案（但已不可能污染 N5 选项）；东京音调（pitch）仍为 0 占位。

## 2026-11-28 · KOTO 4.0.12 修复中文/日文输入法（IME）搜索框无法组词
- **现象**：背单词「全词表检索」`#vocabSearch` 与案头道具「伪朋友排雷墙」`#falseSearch` 无法用中文/日文输入法输入，敲拼音字母就中断组词。
- **根因**：两个输入框的 `input` 回调每次按键都直接 `renderVocab()` / `renderTools()` 重建整页 DOM，再 `focus()` + `setSelectionRange()`；输入法组词期间 `input` 会随每个拼音字母触发，重建直接销毁了正在组词的 `<input>` 节点，拼音/假名永远无法上屏。
- **修复**：新增 `bindImeSafeInput(el, handler)` 统一处理 `compositionstart` / `compositionend` / `ev.isComposing`（组词期间绝不重绘、不抢焦点），并把两处搜索改为**只局部更新结果区**：新增 `filterVocabWords()` / `vocabSearchGridHtml()` / `refreshVocabSearchResults()` 与 `filterFalseFriends()` / `renderFalseCard()` / `falseFriendsGridHtml()` / `refreshFalseFriendResults()`，仅重写 `#vocabSearchGrid` / `#falseGrid` 的 innerHTML 并同步输入框 placeholder 计数与「已显示前 100 / N 条」提示，输入框节点与光标全程保留。级别筛选 pill、计数、朗读（`data-speak`）、加入复习（`data-add-srs`）仍走原事件委托，行为不变。
- **修改文件**：`outputs/koto/app.js`（搜索逻辑重构 + IME 绑定）、`outputs/koto/index.html`、`outputs/koto/content.version`、`desktop-exe/Program.cs`、`desktop-exe/build-exe.ps1`（输出名）；同步 `outputs/koto/dist/`（app.js / index.html / content.version，SHA256 与源一致），重建 `desktop-exe/embed/koto-assets.zip`。
- **验证**：`node --check outputs/koto/app.js` 与 `dist/app.js` 均 0 错。Chrome CDP 真事件模拟（`compositionstart` → 逐字母 `input{isComposing:true}` → `compositionend` + 最终 `input`）：组词期间输入框节点未被销毁、焦点未丢、结果区不闪变；上屏后「手紙」25 条、「でんわ」命中 電話、「勉強」28 条；仅靠 `compositionstart` 标记（不填 `isComposing` 的 WebView）同样被拦截；空查询恢复 7775 条与「已显示前 100 / 7775 条」提示；N3 筛选 1607 条、N3 内输入「学」61 条；`data-add-srs` 点击后变「已在复习」，证明局部重绘后事件仍有效；伪朋友墙 40 张 → 「手紙」1 张，朗读/加入复习正常；控制台 0 报错；单次按键局部重绘 3~15 ms。
- **版本与产物**：升级 `KOTO 4.0.12`（`content.version`、`index.html` 标题/品牌、`app.js` 反馈版本、`Program.cs` 的 `CurrentVersionTag` 与窗体标题、`build-exe.ps1` 输出名）；重编 `desktop-exe/build/KOTO-4.0.12.exe` 并复制为 `outputs/KOTO-4.0.12.exe`（**27,094,528 字节**）；桌面「KOTO 日语书房.lnk」目标与图标已更新为 `outputs/KOTO-4.0.12.exe`（「KOTO 悬浮歌词背词.lnk」未动）。启动实测窗口标题 `KOTO 4.0.12 · こと和紙書房`，`%LOCALAPPDATA%\Koto\4.0.0\content\content.version` = `KOTO 4.0.12` 且解包 app.js SHA256 与源一致，原进度/日志/反馈文件保留。
- **剩余待办**：N4~N1 共 6741 条 meaning 仍是英文原文；东京音调（pitch）仍为 0 占位。

## 2026-11-29 · KOTO 4.0.13 单词无限刷新增第 6 模式「看中选假名（mean_kana）」（GPT-6.2-sol 施工）
- **需求**：`endless_vocab` 原 5 模式（全能交替/听音辨义/听音选假名/纯假名选义/看字选音）都是「听得懂、看得懂假名」，缺一条「看着中文能反推假名」的输出方向。新增第 6 模式「看中选假名」：题干只给中文释义，四选项全是假名。
- **施工**：调用本机官方 `codex.exe`（`C:\Program Files\WindowsApps\OpenAI.Codex_26.1120.6357.0_x64__2p2nqsd0c76g0\app\resources\codex.exe`，codex-cli 0.171.0-alpha.13.2）以 `-m gpt-6.2-sol -c model_reasoning_effort=high --dangerously-bypass-approvals-and-sandbox --skip-git-repo-check` 修改 `outputs/koto/app.js`：① 启动卡模式分段（L1176 `evModes`）、房间标题 `modeNames`（L1977）、房内 HUD 实时切换栏（L2101）各加 `['mean_kana', '看中选假名']`（HUD 短文案「看中假名」）；② `types` 数组（L1880）加入 `mean_kana`，全能交替按 5 型随机轮换；③ `generateEndlessVocabQuestion` 新增题型（L1943-1953）：`display: item.meaning` 只显示中文释义，`badge: '看中选假名'`、`targetTag: '中文释义 ↔ 假名拼写'`、`prompt` 不含目标词汉字/假名，`choices: pickUnique('kana', item.kana)` 得 4 个互异假名、答案 100% 命中，`isAudio: false` 不自动朗读；`meaning`/`kana` 缺失时回退 `listen_mean`（L1882-1885），`startEndlessVocab` 增加空题保护。
- **防剧透加固**（同轮补齐）：作答前关掉全部读音入口——题干区 🔊 按钮仍只给 `kana_mean`（L2130，`mean_kana` 不加）、本轮易错词栏 `mean_kana` 答前隐藏（L2166）、`R`/`Space` 快捷键在 `mean_kana` 答前不发声（L3440）；作答后照旧显示汉字+假名+罗马音+中文助记并 `speakJapanese(item.kana)`。
- **版本**：升至 `KOTO 4.0.13`（`content.version`、`index.html` 标题/品牌、`app.js` 反馈版本 L4440、`Program.cs` 的 `CurrentVersionTag` L54 与窗体标题 L228、`build-exe.ps1` 输出名 L8）。
- **验证**：`node --check outputs/koto/app.js` 与 `dist/app.js` 均 0 错。新写 `work/verify-koto-mean-kana.mjs`（vm 载入 39 MB 真数据 + app.js，缺省 init 尾部换成内部函数导出）：N5 池 80 词全部有假名与中文义；`mean_kana` 连出 **200 题** 断言题面 === 中文释义且无假名、4 选项全为纯假名且互不重复、答案 100% 命中、徽章与 `isAudio:false` 正确 → **0 违规**；`mix` 连出 400 题（listen_mean 76 / kana_mean 85 / kanji_kana 88 / listen_kana 68 / **mean_kana 83**），抽到的 `mean_kana` 逐题同样 0 违规；`dist/` 副本复跑 200 题 + mix 400 题同样 0 违规。
- **产物**：`outputs/koto/{app.js,index.html,content.version}` 与 `dist/` 三件 SHA256 一致；重建 `desktop-exe/embed/koto-assets.zip`（**26,033,413 字节 / 1613 条目，0 条 dist**）；编译 `desktop-exe/build/KOTO-4.0.13.exe` 并复制为 `outputs/KOTO-4.0.13.exe`（**27,094,528 字节**）；桌面「KOTO 日语书房.lnk」目标与图标已改为 `outputs\KOTO-4.0.13.exe`（「KOTO 悬浮歌词背词.lnk」未动）。启动实测窗口标题 `KOTO 4.0.13 · こと和紙書房`，`%LOCALAPPDATA%\Koto\4.0.0\content\content.version` = `KOTO 4.0.13`，解包 `app.js` SHA256 `A8F75C4D…8561C0` 与源一致。
- **剩余待办**：N4~N1 共 6741 条 meaning 仍是英文原文（`mean_kana` 用 `hasChineseGloss` 闸门，英文义词不会进池）；东京音调（pitch）仍为 0 占位；五十音无限刷「自定义区间（第 5 到第 10 个）」仍待实现。

## 2026-12-02 · OpenJLPT N4~N1 全量 6,741 词中文汉化 + Codex 交叉验证 + 分级阅读/对话素材归档
- **词库汉化与交叉验证**：利用 Step Code (step-5) 批量翻译 ocab_openjlpt.js 中 N4(568) + N3(1,527) + N2(1,744) + N1(2,902) 共 6,741 词，随后由本机 codex.exe (gpt-6.2-sol, easoning_effort=high) 分 4 批逐条交叉验证，累计修正 2,377 条（N4+N2 修正 551 条、N3 修正 447 条、N1-A 修正 666 条、N1-B 修正 713 条），验收报告归档于 work/step5-zh-audit/。
- **合入与验收**：原文件已备份至 work/vocab_openjlpt.js.bak-pre-n4n1zh-20261202。已同步更新 outputs/koto/data/vocab_openjlpt.js 的 locks (6,741)、	argetBlocks (11,839)、studyBlocks (18,580)，经 m.runInNewContext 全量复验：N5~N1 全部 7,295 词中文覆盖率 100%，英文残留 0 条。
- **新增素材归档**：work/step5-materials/n5_n4_stories.json（12 篇 N5+N4 Tadoku 风格分级阅读短文，126.8 KB，合法 JSON）与 work/step5-materials/n5_n4_dialogues.json（12 篇日本高频生活情景对话，72.4 KB，合法 JSON），待后续按需接入前端界面及重新打包 EXE。
