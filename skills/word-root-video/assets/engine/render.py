"""逐帧渲染 index.html。
  python3 render.py --sheet          每句话截一帧，拼成总览图 output/sheet*.jpg（先看这个再出片）
  python3 render.py --shots 12.5 30  指定秒数截图到 output/shots/
  python3 render.py [--workers 6]    渲染全片 output/<文件夹名>.mp4（1920x1080，30fps，带配音）
背景音乐：工程里有 bgm.m4a / bgm.mp3 / bgm.wav 就自动循环混入（开头淡入、结尾淡出）。
  --bgm-volume 0.14   音乐音量倍数（0.10 很轻，0.20 以上可能盖住人声）
  --no-bgm            这次不要音乐；想永久不要就删掉工程里的 bgm 文件
依赖：pip install playwright，ffmpeg，以及 Google Chrome（没有则先执行 python -m playwright install chromium）。全片约需 3–5 分钟，建议后台运行。"""
import sys, os, re, json, math, subprocess, functools, http.server, threading
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent; FPS = 30; W, H, SCALE = 1280, 720, 1.5
_tl = (ROOT/"timeline.js").read_text(encoding="utf-8")
DUR = float(re.search(r"DURATION=([\d.]+)", _tl).group(1))
TL = json.loads(re.search(r"window.TL=(\[.*?\]);", _tl, re.S).group(1))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def serve():
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT)))
    threading.Thread(target=s.serve_forever, daemon=True).start(); return s
def page_ctx(pw, port):
    try: b = pw.chromium.launch(channel="chrome", headless=True)
    except Exception: b = pw.chromium.launch(headless=True)   # 没装 Chrome 时用 playwright 自带的 chromium
    p = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=SCALE)
    errs = []; p.on("pageerror", lambda e: errs.append(str(e)))
    p.goto(f"http://127.0.0.1:{port}/index.html?export=1", wait_until="load"); p.evaluate("document.fonts.ready")
    if errs: raise SystemExit("页面脚本出错：\n  " + "\n  ".join(errs))
    bad = p.evaluate("window.EPISODE_ERRORS||[]")
    if bad: raise SystemExit("本期内容自检未通过：\n  " + "\n  ".join(bad))
    return b, p, errs
def part(args):
    i, f0, f1 = args; s = serve(); out = ROOT/"output"/f"part{i:02d}.mp4"
    with sync_playwright() as pw:
        b, p, errs = page_ctx(pw, s.server_port)
        ff = subprocess.Popen(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","image2pipe","-vcodec","mjpeg","-framerate",str(FPS),"-i","pipe:0",
            "-c:v","libx264","-pix_fmt","yuv420p","-crf","17","-preset","medium",str(out)], stdin=subprocess.PIPE)
        for f in range(f0, f1):
            p.evaluate("t=>window.renderAt(t)", f/FPS)
            if errs: raise RuntimeError(f"第 {f/FPS:.2f} 秒出错：{errs[0]}")
            ff.stdin.write(p.screenshot(type="jpeg", quality=97))
        ff.stdin.close(); ff.wait(); b.close()
    s.shutdown(); return str(out)
def shots(times, d, label=False):
    s = serve(); d.mkdir(parents=True, exist_ok=True); bad = []
    with sync_playwright() as pw:
        b, p, errs = page_ctx(pw, s.server_port)
        for n, t in enumerate(times):
            p.evaluate("t=>window.renderAt(t)", t)
            if label:   # 总览图上标出“第几句 · 秒数”，方便定位要改的地方
                n_s = max([i for i, s in enumerate(TL) if s["start"] <= t + 0.01] or [0]) + 1
                p.evaluate("x=>{let e=document.getElementById('__lb');if(!e){e=document.createElement('div');e.id='__lb';e.style.cssText='position:fixed;right:10px;top:8px;font:700 26px sans-serif;color:#fff;background:#d00;padding:2px 10px;border-radius:6px';document.body.appendChild(e)}e.textContent=x}", f"#{n_s} · {t:.1f}s")
            if errs: bad.append(f"{t:.2f}s: {errs[-1]}"); errs.clear()
            p.screenshot(path=str(d/f"{n:04d}.jpg"), type="jpeg", quality=82)
        b.close()
    if bad: print("以下时刻绘制出错（场景代码有 bug）：\n  " + "\n  ".join(bad)); sys.exit(1)
if __name__ == "__main__":
    out = ROOT/"output"; out.mkdir(exist_ok=True)
    if "--shots" in sys.argv:
        shots([float(x) for x in sys.argv[sys.argv.index("--shots")+1:]], out/"shots"); print("已保存到", out/"shots"); sys.exit()
    if "--sheet" in sys.argv:
        d = out/"_sheet"
        for f in list(d.glob("*.jpg")) if d.exists() else []: f.unlink()
        for f in out.glob("sheet*.jpg"): f.unlink()
        # 每句取两帧：句子中段（看动态）和句末（看最终状态）
        ts = sorted({round(x, 2) for s in TL for x in ((s["start"]+s["end"])/2, s["end"]-0.2)})
        shots(ts, d, label=True)
        subprocess.check_call(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(d/"%04d.jpg"),"-vf","scale=640:-1,tile=4x6","-q:v","3",str(out/"sheet%02d.jpg")])
        for f in d.glob("*.jpg"): f.unlink()
        d.rmdir(); print(f"共 {len(ts)} 帧，总览图：", *sorted(str(x) for x in out.glob("sheet*.jpg")), sep="\n  "); sys.exit()
    n = int(sys.argv[sys.argv.index("--workers")+1]) if "--workers" in sys.argv else 6
    total = math.ceil(DUR*FPS); step = math.ceil(total/n)
    jobs = [(i, i*step, min(total, (i+1)*step)) for i in range(n) if i*step < total]
    with ProcessPoolExecutor(n) as ex: parts = list(ex.map(part, jobs))
    lst = out/"parts.txt"; lst.write_text("".join(f"file '{p}'\n" for p in parts))
    final = out/f"{ROOT.name}.mp4"
    bgm = None if "--no-bgm" in sys.argv else next((ROOT/f"bgm.{e}" for e in ("m4a","mp3","wav") if (ROOT/f"bgm.{e}").is_file()), None)
    cmd = ["ffmpeg","-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",str(lst),"-i",str(ROOT/"narration.wav")]
    if bgm:
        vol = float(sys.argv[sys.argv.index("--bgm-volume")+1]) if "--bgm-volume" in sys.argv else 0.14
        cmd += ["-i",str(bgm),"-filter_complex",
            f"[2:a]aresample=48000,aloop=loop=-1:size=2000000000,volume={vol},afade=t=in:d=1.5,afade=t=out:st={max(0,DUR-2.5):.2f}:d=2.5[b];"
            f"[1:a][b]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]","-map","0:v","-map","[a]"]
    else: cmd += ["-map","0:v","-map","1:a"]
    subprocess.check_call(cmd + ["-c:v","copy","-c:a","aac","-b:a","192k","-t",str(total/FPS),"-movflags","+faststart",str(final)])
    for p in parts: os.remove(p)
    os.remove(lst); print(f"成片：{final}（{total/FPS:.1f} 秒，背景音乐：{bgm.name if bgm else '无'}）")
