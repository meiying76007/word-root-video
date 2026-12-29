"""合成一段原创的轻快循环配乐（木琴拨奏 + 低音 + 铺底），首尾无缝，可无限循环。
  python3 make_bgm.py <输出.m4a> [--bpm 92] [--seed 1]
纯代码生成，没有版权问题。依赖 numpy 和 ffmpeg。"""
import sys, subprocess, tempfile, wave
import numpy as np
out = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("-") else sys.exit(__doc__)
arg = lambda k, d: type(d)(sys.argv[sys.argv.index(k)+1]) if k in sys.argv else d
SR = 44100; BPM = arg("--bpm", 92); rng = np.random.default_rng(arg("--seed", 1))
beat = 60 / BPM; BARS = 8; N = int(round(BARS * 4 * beat * SR))
L = np.zeros(N); R = np.zeros(N)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def add(buf, start, sig, gain):            # 写入并首尾环绕，保证循环无缝
    idx = (int(start * SR) + np.arange(len(sig))) % N
    np.add.at(buf, idx, sig * gain)
def pluck(m, dur=1.1):                     # 木琴/马林巴感的拨奏
    t = np.arange(int(dur * SR)) / SR; f = hz(m)
    return (np.sin(2*np.pi*f*t) * np.exp(-t*5.5) + 0.35*np.sin(2*np.pi*f*4*t) * np.exp(-t*22) + 0.15*np.sin(2*np.pi*f*2*t) * np.exp(-t*9)) * np.minimum(1, t/0.004)
def bass(m, dur):
    t = np.arange(int(dur * SR)) / SR; f = hz(m)
    return (np.sin(2*np.pi*f*t) + 0.25*np.sin(2*np.pi*2*f*t)) * np.exp(-t*2.2) * np.minimum(1, t/0.01)
def pad(ms, dur):
    t = np.arange(int(dur * SR)) / SR; env = np.minimum(1, t/0.5) * np.minimum(1, (dur - t)/0.5)
    return sum(np.sin(2*np.pi*hz(m)*t + i) + 0.3*np.sin(2*np.pi*hz(m)*2*t) for i, m in enumerate(ms)) * env / len(ms)
def shaker(dur=0.07):
    n = rng.standard_normal(int(dur * SR)); n = np.diff(n, prepend=0)   # 简单高通
    return n * np.exp(-np.arange(len(n)) / SR * 60)
CH = [[60,64,67],[57,60,64],[53,57,60],[55,59,62],[52,55,59],[57,60,64],[53,57,60],[55,59,62]]   # C Am F G Em Am F G
PAT = [0, 2, 1, 2, 3, 2, 1, 2]              # 每小节 8 个八分音符，在和弦音上上下行
for b, ch in enumerate(CH):
    t0 = b * 4 * beat; tones = [ch[0]+12, ch[1]+12, ch[2]+12, ch[0]+24]
    for i, p in enumerate(PAT):
        if b % 4 == 3 and i == 7: continue  # 句尾留一个气口
        g = 0.30 if i % 2 == 0 else 0.20; pan = 0.5 + 0.25 * np.sin(i * 1.7 + b)
        s = pluck(tones[p]); add(L, t0 + i*beat/2, s, g*(1-pan)*2); add(R, t0 + i*beat/2, s, g*pan*2)
    for k, bt in enumerate((0, 2, 3.5)):
        s = bass(ch[0]-24 if k != 1 else ch[2]-24, beat*1.6); add(L, t0 + bt*beat, s, 0.30); add(R, t0 + bt*beat, s, 0.30)
    s = pad([m for m in ch], 4*beat + 0.5); add(L, t0, s, 0.10); add(R, t0, s, 0.10)
    for i in range(8):
        if i % 2: s = shaker(); add(L, t0 + i*beat/2, s, 0.018); add(R, t0 + i*beat/2, s, 0.022)
mix = np.stack([L, R], 1); mix = mix / np.abs(mix).max() * 0.7
with tempfile.NamedTemporaryFile(suffix=".wav") as f:
    with wave.open(f.name, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
    subprocess.check_call(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",f.name,"-c:a","aac","-b:a","128k",out])
print(f"已生成 {out}：{N/SR:.2f} 秒一循环，{BPM} BPM，{BARS} 小节")
