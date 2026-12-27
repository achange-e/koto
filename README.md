# KOTO 4.2.4 — こと · 和紙書房

> 面向中文母语者的日语学习系统与 Research through Design（研究型设计）实践（2.0 → 4.2.4）
>
> **日本語** · 中国語母語話者のための日本語学習システムとデザイン研究（漢字転移・ネタバレ防止インタラクション・音声設計・生成AIとの統制された協働）
>
> **English** · A Japanese learning system and N=1 Research-through-Design study for Chinese L1 learners, exploring kanji transfer, spoiler-free interaction, speech prosody, and controlled multi-model content pipelines.

## Live Demos / オンラインデモ / 在线体验

- **Portfolio Showcase / 作品展示页**：https://achange-e.github.io/koto/
- **KOTO 4.2.4 Web App / 在线书房**：https://achange-e.github.io/koto/app/
- **Sister Project / 姊妹作品（KeigoLab 敬语邮件体检器）**：https://achange-e.github.io/keigolab/

## Offline Clients / オフライン版 / 离线客户端下载 (v4.2.4)

- **Windows Desktop (`KOTO-4.2.4.exe`, 51.0 MB)**：[国内高速加速](https://gh-proxy.com/https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.exe) ｜ [香港加速](https://hk.gh-proxy.org/https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.exe) ｜ [GitHub 原链](https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.exe)
- **Android Mobile (`KOTO-4.2.4.apk`, 50.7 MB)**：[国内高速加速](https://gh-proxy.com/https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.apk) ｜ [香港加速](https://hk.gh-proxy.org/https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.apk) ｜ [GitHub 原链](https://github.com/achange-e/koto/releases/download/v4.2.4/KOTO-4.2.4.apk)
- **Apple Devices (iPhone / iPad / Mac · 离线 PWA)**：请用系统自带 **Safari** 打开 [在线书房](https://achange-e.github.io/koto/app/)（若从 B 站/微信点开，先点右上角 `···` →「在 Safari 中打开」）→ 点底部中间「分享（↑）」→「添加到主屏幕 / 添加到程序坞」，支持全屏无地址栏、离线音频缓存与麦克风跟读评分，永久不过期。

## Portfolio One-Page Summaries (A4 PDF)

- [日本語版 PDF](./KOTO-4.1.0-ja.pdf)
- [English PDF](./KOTO-4.1.0-en.pdf)
- [中文版 PDF](./KOTO-4.1.0-zh.pdf)

## Key Highlights (KOTO 4.2.4)

- **7,295 graded words (N5–N1)** from OpenJLPT (CC BY-SA 4.0) with 100% cross-verified Chinese glosses (0 English residue)
- **8,421 unified offline Japanese audio clips (`ja-JP-NanamiNeural`)** covering 100% of core vocab (480/480), OpenJLPT N5–N1 headwords (7,295/7,295), and 30 graded readings (391/391), plus 3-tier global speech rate (`×0.7 / ×0.85 / ×1.0`), mora-timed slow playback & **Offline YIN F0 Shadowing Evaluation**
- **Spoiler-free `mean_kana` drill** cutting off L1 kanji-guessing shortcuts + **N=1 study telemetry** (RT ms, kana-length error breakdown, kanji-cue comparison, JSON/CSV export)
- **36 zero-out-of-syllabus grammar lessons**, **7 JLPT mock exams** (incl. N5 & N4 full-length 35-question 100-point exams), **30 graded readings**, **3-of-4 flexible daily quests**, and **Supabase RLS 4-device cloud sync**

## Documentation

- [EVOLUTION_LOG.md](./EVOLUTION_LOG.md) — Full version history (2.0 → 4.2.4) and engineering verification records
- [RESEARCH_NOTES.md](./RESEARCH_NOTES.md) — Research framing (RQ1–RQ4), RtD case studies, and explicit evidence boundaries