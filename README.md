# word-root-video · 词根讲解动画 skill

把一个英语词根做成一条约 3 分钟的讲解动画：开场引出词根 → 逐个单词“前缀 + 词根 → 词义 → 生活小场景” → 结尾回顾。
成片为 **1920×1080、30fps、中文配音 + 字幕 + 背景音乐** 的 MP4，另附 SRT 字幕文件。

![预览](docs/preview.jpg)

这是一个 [Claude Code](https://claude.com/claude-code) 的 Agent Skill，也可以完全不用 Claude、只靠命令行出片。仓库里包含：

- 渲染引擎（一个 HTML 页面按时间逐帧作画，Python 截图并用 FFmpeg 合成）
- 配音与时间线生成脚本（在线语音合成，画面自动对齐配音）
- 三期完整示例：`vert`（转）、`spect`（看）、`port`（运）
- 一份标准作业流程（SOP）和绘图工具文档

## 三分钟复刻一期（不需要 Claude）

需要：Python 3.9+、[FFmpeg](https://ffmpeg.org/download.html)、Google Chrome（或 Playwright 自带的 Chromium）、能联网。macOS / Windows / Linux 均可，Windows 上把 `python3` 换成 `python`。

```bash
git clone https://github.com/meiying76007/word-root-video.git
cd word-root-video/skills/word-root-video

python3 -m pip install -r requirements.txt
python3 scripts/check_env.py                       # 逐项检查环境，全部打勾再继续

python3 scripts/new_episode.py ../../demo-port --example port   # 拷出示例工程
cd ../../demo-port
python3 build_audio.py                             # 合成配音，生成时间线和字幕
python3 render.py                                  # 渲染成片，约 3–5 分钟
```

成片在 `demo-port/output/demo-port.mp4`。把 `port` 换成 `vert` 或 `spect` 可复刻另外两期。

想先看画面再出片：`python3 render.py --sheet` 会把每句话截两帧拼成总览图。

## 做你自己的一期

```bash
python3 scripts/new_episode.py ../../dict-video    # 不带 --example，得到空白工程
```

然后只需要改三个文件，其余是引擎：

| 文件 | 内容 |
|---|---|
| `script.py` | 旁白逐句脚本：属于哪个单词、处于哪个阶段、配哪幅插画、字幕、配音读法 |
| `episode.js` | 词根和每个单词的卡片内容：拆解、音标、释义、短语、派生词 |
| `scenes.js` | 插画：每个场景一个函数，输入时间、输出 SVG |

详细步骤、选词标准、验收清单和常见故障见 [SOP](skills/word-root-video/references/sop.md)，绘图工具见 [scene-api](skills/word-root-video/references/scene-api.md)。

## 作为 Claude Code skill 使用

装好之后对 Claude 说“用词根 dict 做一期词根视频”即可，它会按 SOP 完成选词、写稿、配音、画插画、检查和渲染。

**方式一：作为插件安装**（在 Claude Code 里输入）

```
/plugin marketplace add meiying76007/word-root-video
/plugin install word-root-video@word-root-video
```

**方式二：手动放进 skill 目录**

```bash
git clone https://github.com/meiying76007/word-root-video.git
cp -R word-root-video/skills/word-root-video ~/.claude/skills/        # 个人级，所有项目可用
# 或者放进某个项目： <项目>/.claude/skills/word-root-video
```

第一次使用前同样先装依赖并运行 `scripts/check_env.py`。

## 仓库结构

```
.claude-plugin/            插件与市场清单
skills/word-root-video/
├── SKILL.md               skill 入口：流程概要与注意事项
├── requirements.txt
├── references/            SOP、绘图工具文档、参考视频拆解方法
├── scripts/               check_env / new_episode / add_bgm / make_bgm
└── assets/
    ├── engine/            版式页面、绘图工具、配音脚本、渲染脚本、默认配乐
    ├── blank/             空白的三个内容文件
    └── examples/          vert、spect、port 三期完整内容
docs/preview.jpg
```

## 需要知道的几件事

- **配音来自在线服务。** 配音通过开源库 [edge-tts](https://github.com/rany2/edge-tts) 调用 Microsoft Edge 的在线朗读语音，需要联网，旁白文字会发送给该服务。它不是微软面向开发者的正式接口，商用前请自行确认相关条款，或把 `build_audio.py` 里的 `tts()` 换成你有授权的语音服务。
- **合成语音念英文前缀、后缀可能不准。** 出片后请亲自听一遍；读错的地方在 `script.py` 每句的第五个字段改写读法（例如写成 `R E` 让它逐字母念），重新运行 `build_audio.py` 和 `render.py`。
- **不同系统字体不同。** 引擎使用系统字体并逐级回退（macOS：Avenir Next + 苹方；Windows：Segoe UI + 微软雅黑；Linux：需安装 Noto CJK）。版式一致，字形会有差异；预览图是在 macOS 上渲染的。
- **背景音乐是代码合成的原创循环配乐**（`scripts/make_bgm.py` 生成），随仓库以 MIT 许可提供。想换成自己的音乐，把文件放进工程并命名为 `bgm.mp3`；不想要音乐加 `--no-bgm`。
- **版式参考了常见的词根讲解短视频形式**，示例中的旁白、例句和插画均为原创。用它仿做别人的视频时，请只借鉴形式，文案与画面自己创作。

## 许可

[MIT](LICENSE)

---

**English summary.** A Claude Code Agent Skill (also usable from the plain command line) that turns one English word root into a ~3-minute explainer animation with Chinese narration, subtitles and background music: 1080p MP4 rendered frame by frame from an HTML/SVG scene engine with Python, Playwright and FFmpeg. Three complete example episodes (`vert`, `spect`, `port`) are included; see the quick-start commands above to reproduce one.
