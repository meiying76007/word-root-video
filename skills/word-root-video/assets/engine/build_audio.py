"""把 script.py 的旁白合成配音，并生成时间线。
输出：narration.wav（整条配音）、timeline.js（每句起止时间，动画按它对齐）、subtitles.srt（字幕文件）。
用法：python3 build_audio.py        依赖：pip install edge-tts，系统有 ffmpeg
可在 script.py 里写 VOICE / RATE 覆盖默认音色与语速。只有改过的句子会重新合成。"""
import asyncio, hashlib, json, os, shutil, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).parent; os.chdir(ROOT); sys.path.insert(0, str(ROOT))
import script
S = script.S
VOICE = getattr(script, "VOICE", "zh-CN-YunxiNeural")
RATE = getattr(script, "RATE", "+6%")
if not (shutil.which('ffmpeg') and shutil.which('ffprobe')): sys.exit('找不到 ffmpeg/ffprobe，请先安装并加入 PATH')
GAP, SECGAP, LEAD, TAIL = 0.22, 0.75, 0.5, 1.6   # 句间、换单词、片头、片尾的停顿（秒）

def dur(p): return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]).decode())
def plain(t): return t.replace("{","").replace("}","")
async def tts(text):
    p = f"audio/{hashlib.md5((VOICE+RATE+text).encode()).hexdigest()[:12]}.mp3"
    if not os.path.exists(p):
        import edge_tts
        for k in range(4):
            try: await edge_tts.Communicate(text, VOICE, rate=RATE).save(p); break
            except Exception as e:
                print("重试", text[:12], e); await asyncio.sleep(2)
        else: raise SystemExit(f"配音失败：{text}")
    return p
def ts(t): h=int(t//3600); m=int(t%3600//60); s=t%60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(s%1*1000):03d}"
async def main():
    os.makedirs("audio", exist_ok=True)
    sem = asyncio.Semaphore(4)
    async def one(s):
        async with sem: return await tts(plain(s[4] or s[3]))
    paths = await asyncio.gather(*[one(s) for s in S])
    t = LEAD; tl = []; ins = []; filt = []
    for i, (s, p) in enumerate(zip(S, paths)):
        if i and S[i-1][0] != s[0]: t += SECGAP - GAP
        d = dur(p)
        tl.append(dict(sec=s[0], stage=s[1], scene=s[2], text=s[3], start=round(t,3), end=round(t+d,3)))
        ins += ["-i", p]; filt.append(f"[{i}:a]adelay={int(t*1000)}:all=1[a{i}]")
        t += d + GAP
    total = round(t - GAP + TAIL, 2)
    fc = ";".join(filt) + ";" + "".join(f"[a{i}]" for i in range(len(S))) + f"amix=inputs={len(S)}:normalize=0,apad=whole_dur={total},loudnorm=I=-16:TP=-1.5[o]"
    subprocess.check_call(["ffmpeg","-hide_banner","-loglevel","error","-y",*ins,"-filter_complex",fc,"-map","[o]","-ar","48000","-ac","2","narration.wav"])
    Path("timeline.js").write_text("window.TL="+json.dumps(tl,ensure_ascii=False,indent=1)+";\nwindow.DURATION="+str(total)+";\n", encoding="utf-8")
    Path("subtitles.srt").write_text("".join(f"{i+1}\n{ts(x['start'])} --> {ts(x['end'])}\n{plain(x['text'])}\n\n" for i,x in enumerate(tl)), encoding="utf-8")
    print("序号  开始   时长  单词/阶段/场景")
    for i, x in enumerate(tl): print(f"{i+1:>3}  {x['start']:>6.2f} {x['end']-x['start']:>5.2f}  {x['sec']}/{x['stage']}/{x['scene']}")
    print(f"共 {len(tl)} 句，总时长 {total} 秒（{int(total//60)} 分 {int(total%60)} 秒），音色 {VOICE} 语速 {RATE}")
asyncio.run(main())
