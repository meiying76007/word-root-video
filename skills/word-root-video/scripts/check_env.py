"""检查这台机器能不能出片。全部打勾后再开始做视频。
  python3 check_env.py"""
import importlib.util, shutil, subprocess, sys
ok = True
def row(good, name, fix=""):
    global ok; ok = ok and good
    print(("  ✓ " if good else "  ✗ ") + name + ("" if good else f"\n      → {fix}"))
print("环境检查")
row(sys.version_info >= (3, 9), f"Python {sys.version.split()[0]}（需要 3.9 以上）", "安装新版 Python")
for exe in ("ffmpeg", "ffprobe"):
    row(bool(shutil.which(exe)), exe, "安装 FFmpeg 并加入 PATH：macOS `brew install ffmpeg`，Windows `winget install ffmpeg`，Linux `sudo apt install ffmpeg`")
for mod, pipname in (("edge_tts", "edge-tts"), ("playwright", "playwright"), ("numpy", "numpy")):
    row(importlib.util.find_spec(mod) is not None, f"Python 包 {pipname}" + ("（仅重新合成配乐时需要）" if mod == "numpy" else ""), f"{sys.executable} -m pip install {pipname}")
if importlib.util.find_spec("playwright"):
    from playwright.sync_api import sync_playwright
    which = None
    try:
        with sync_playwright() as pw:
            for kw, label in (({"channel": "chrome"}, "Google Chrome"), ({}, "Playwright Chromium")):
                try: b = pw.chromium.launch(headless=True, **kw); b.close(); which = label; break
                except Exception: pass
    except Exception: pass
    row(bool(which), f"可用的浏览器：{which or '无'}", f"安装 Google Chrome，或执行 {sys.executable} -m playwright install chromium")
if importlib.util.find_spec("edge_tts"):
    import asyncio, edge_tts, tempfile, os
    async def t():
        f = os.path.join(tempfile.gettempdir(), "_wrv_tts_test.mp3")
        await edge_tts.Communicate("测试", "zh-CN-YunxiNeural").save(f); n = os.path.getsize(f); os.remove(f); return n
    try: good = asyncio.run(asyncio.wait_for(t(), 30)) > 500
    except Exception: good = False
    row(good, "在线配音服务可连通（Microsoft Edge TTS）", "检查网络；该服务在部分网络环境下需要代理")
if shutil.which("fc-list"):
    fonts = subprocess.run(["fc-list", ":lang=zh", "family"], capture_output=True, text=True).stdout
    row(bool(fonts.strip()), "系统有中文字体", "Linux 上安装：sudo apt install fonts-noto-cjk")
print("\n全部通过，可以开始。" if ok else "\n有未通过的项目，按箭头后的提示处理后重新检查。")
sys.exit(0 if ok else 1)
