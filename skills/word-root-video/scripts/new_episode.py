"""新建一期词根视频的工程文件夹。
  python3 new_episode.py <目标文件夹> [--example spect|vert]
不带 --example：拷入引擎 + 三个空白内容文件（script.py、episode.js、scenes.js）。
带 --example：拷入引擎 + 该示例的完整内容，可直接出片，用来验证环境或当作改写起点。"""
import shutil, sys
from pathlib import Path
SK = Path(__file__).resolve().parent.parent/"assets"
if len(sys.argv) < 2: sys.exit(__doc__)
dst = Path(sys.argv[1]).resolve()
if dst.exists() and any(dst.iterdir()): sys.exit(f"{dst} 已存在且非空，换个文件夹名")
dst.mkdir(parents=True, exist_ok=True)
src = SK/"examples"/sys.argv[sys.argv.index("--example")+1] if "--example" in sys.argv else SK/"blank"
if not src.is_dir(): sys.exit(f"没有这个示例：{src.name}")
for d in (SK/"engine", src):
    for f in d.iterdir(): shutil.copy(f, dst/f.name)
print("已创建", dst, "\n内容文件：script.py（旁白） episode.js（单词卡） scenes.js（插画）\n引擎文件：index.html helpers.js build_audio.py render.py（一般不用改）")
