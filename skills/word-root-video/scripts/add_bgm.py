"""给一个已有的成片加背景音乐，另存为“<原名>-配乐版.mp4”，不改原文件、不重新渲染画面。
  python3 add_bgm.py <成片.mp4> [--bgm 音乐文件] [--volume 0.14]
不指定 --bgm 时用 skill 自带的原创循环配乐。音乐会自动循环铺满全片，开头淡入、结尾淡出。
--volume 是音乐相对原音量的倍数：0.10 很轻，0.14 默认，0.20 以上可能盖住人声。"""
import subprocess, sys
from pathlib import Path
if len(sys.argv) < 2 or sys.argv[1].startswith("-"): sys.exit(__doc__)
src = Path(sys.argv[1]).resolve()
arg = lambda k, d: sys.argv[sys.argv.index(k)+1] if k in sys.argv else d
bgm = Path(arg("--bgm", Path(__file__).resolve().parent.parent/"assets"/"engine"/"bgm.m4a")).resolve()
vol = float(arg("--volume", 0.14))
if not src.is_file(): sys.exit(f"找不到成片：{src}")
if not bgm.is_file(): sys.exit(f"找不到音乐文件：{bgm}")
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(src)]).decode())
out = src.with_name(src.stem + "-配乐版.mp4")
fc = (f"[1:a]aresample=48000,aloop=loop=-1:size=2000000000,volume={vol},afade=t=in:d=1.5,afade=t=out:st={max(0,dur-2.5):.2f}:d=2.5[b];"
      f"[0:a]aresample=48000[n];[n][b]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
subprocess.check_call(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(src),"-i",str(bgm),"-filter_complex",fc,
    "-map","0:v","-map","[a]","-c:v","copy","-c:a","aac","-b:a","192k","-t",f"{dur:.3f}","-movflags","+faststart",str(out)])
print(f"已保存 {out}（音乐音量 {vol}）")
