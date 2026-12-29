---
name: word-root-video
description: 制作“一个词根记一串单词”的英语词根讲解动画视频（横屏 1080p、中文配音、字幕、火柴人小场景、单词拆解卡片、结尾回顾），从选词、写旁白、配音、画插画到渲染成片的全流程。用户说“做一期词根视频”“用词根 port/spect/ject 做一期”“再做一期/换个词根”“词根词缀记单词动画”“仿照这个词根讲解视频做一个”，或给出一个同类参考视频链接要求照着做时，都使用本 skill；修改已有某一期的文案、读音、插画、时长并重新出片时也使用。
license: MIT
compatibility: 需要 Python 3.9+、FFmpeg、Google Chrome 或 Playwright Chromium，以及能访问 Microsoft Edge 在线语音服务的网络。macOS、Windows、Linux 均可。
---

# 词根讲解动画

把一个英语词根做成约 3 分钟的讲解动画：开场引出词根 → 逐个单词“前缀 + 词根 → 词义 → 生活小场景” → 结尾回顾。成片为 1920×1080、30fps、带中文配音的 MP4，另附 SRT 字幕。

画面由一个 HTML 页面按时间 `t` 逐帧画出来，配音决定每句话的时长，动画跟着配音走。所以顺序固定为：**先定稿旁白 → 生成配音和时间线 → 再画画面 → 检查 → 渲染**。先画后配会导致画面和声音对不上。

完整的操作步骤、验收标准和常见故障见 [references/sop.md](references/sop.md)，动手前通读一遍。

## 第一次在这台机器上使用

先跑环境自检，按提示装齐依赖（Windows 上把 `python3` 换成 `python`）：

```bash
python3 -m pip install -r "<本skill目录>/requirements.txt"
python3 "<本skill目录>/scripts/check_env.py"
```

## 一期由哪些文件组成

用脚本建工程（放在用户的工作目录下，文件夹名就是成片文件名，例如 `port-video`）：

```bash
python3 "<本skill目录>/scripts/new_episode.py" "<工作目录>/port-video"
```

| 文件 | 作用 | 每期要改吗 |
|---|---|---|
| `script.py` | 旁白逐句脚本：属于哪个单词、处于哪个阶段、配哪个插画、字幕、配音读法 | 改 |
| `episode.js` | 词根 `ROOT` 和每个单词的卡片内容 `WORDS`（拆解、音标、释义、短语、派生词） | 改 |
| `scenes.js` | 本期的插画 `SCENES`，每个场景一个 `draw({lt,st,k})` 函数，返回 SVG | 改 |
| `index.html` `helpers.js` | 版式引擎和绘图工具 | 一般不改 |
| `build_audio.py` `render.py` | 配音/时间线生成、截图与出片 | 一般不改 |
| `bgm.m4a` | 背景音乐，渲染时自动循环混入；自带的是合成的原创配乐，可换成用户的文件 | 可换 |

三期完整示例在 `assets/examples/vert`、`spect`、`port`。写新一期前读其中一期的三个内容文件，照它的密度和写法来；加 `--example spect` 可以直接拷出一份能出片的工程，用来验证环境。

## 流程概要

1. **定选题**：词根 + 6–10 个单词（8 个最合适）。选词标准和避坑见 SOP 第 1 步。用户没指定词根时自己选一个高频词根并说明，不必停下来问。
2. **写 `episode.js` 和 `script.py`**：每个单词一段，句式是“拆前缀 → 词根 → 推出词义 → 一个画得出来的生活场景 → 点题”，可加短语或派生词。旁白和例子必须原创。
3. **生成配音**：`python3 build_audio.py`，得到 `narration.wav`、`timeline.js`、`subtitles.srt`，并报告总时长。
4. **画 `scenes.js`**：每个单词一个“前缀示意”小图加一个“故事场景”，开场 2 个。绘图工具见 [references/scene-api.md](references/scene-api.md)。
5. **看总览图**：`python3 render.py --sheet`，每句截两帧拼成 `output/sheet*.jpg`，每帧右上角标着“#第几句 · 秒数”。用 Read 工具逐张看，按 SOP 的检查表修，直到没有问题。
6. **出片**：`python3 render.py`（约 3–5 分钟，放后台跑），再抽帧并用 ffprobe 核对规格和音轨。
7. **交付**：发送 MP4，说明规格、时长，以及下面这条读音提醒。

## 几条容易出错的地方

- **配音读音无法由 Claude 核实。** Claude 听不到音频，合成语音念英文前缀、后缀时可能念错。交付时明确告诉用户“读音没有核实，请重点听前缀后缀”，不要说成已验证。在 `script.py` 第五个字段里把短前缀写成字母（`"前缀 R E 表示往回"`）通常比让它当单词念更稳。
- **运动必须只由时间算出来。** 渲染是多进程分段截图再拼接的，场景里用了 `Math.random()`、`Date.now()` 或 CSS 动画，同一时刻就会画出不同画面，成片会闪烁或在分段处跳变。需要“随机”时用 `rnd(i)`。
- **配乐音量同样听不到。** 默认比人声低很多，但是否合适要用户听了才知道；调整音量用 `scripts/add_bgm.py`，几秒钟出一版，不必重渲。
- **自检不通过就先修。** `render.py` 启动时会检查脚本里引用的单词、阶段、场景是否都存在，报错信息会指出是第几句。结尾 `summary` 段必须正好 4 句。
- **改了旁白要重新跑 `build_audio.py`**，时间线才会更新；只改插画或卡片内容则不用。
- **参考别人的视频时只学形式。** 版式、节奏、讲解结构和词源事实可以沿用；旁白措辞、例子和插画要重写重画，并在交付时说明哪些是沿用、哪些是新写的。拆解参考视频的方法见 [references/analyze-reference.md](references/analyze-reference.md)。

## 修改已有的一期

先确认改的是哪类内容，只重跑必要的步骤：

| 改动 | 需要重跑 |
|---|---|
| 旁白文字、读法、音色、语速 | `build_audio.py` → `--sheet` 复查 → `render.py` |
| 单词卡内容、插画 | `--sheet` 复查 → `render.py` |
| 压缩时长 | 调 `RATE`（如 `+15%`）或删句子 → 同第一行 |
| 加配乐、换配乐、调配乐音量 | `scripts/add_bgm.py <无音乐成片>`，不用重渲 |

`render.py` 不覆盖提示，直接重写同名成片；用户想保留旧版时先改名。
