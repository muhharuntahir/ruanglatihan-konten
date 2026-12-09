"""Mix narration + music + synthesized SFX and mux with the rendered video.
Usage: python3 mix.py <n> [musikNN|none]  (default: no background music)  -> out/videoN.mp4"""
import json, os, subprocess, sys, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
MUSIC_DIR = "/home/user/perpustakaan-musik/musik"
rng = np.random.default_rng(7)

def env(n, a=0.002, d=0.1):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1) * np.exp(-t / d)

def tone(f, dur, d=0.1, a=0.002, harm=(1,), fend=None):
    n = int(dur * SR); t = np.arange(n) / SR
    fr = f if fend is None else f * (fend / f) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(fr) / SR
    s = sum(np.sin(ph * k) / k for k in harm)
    return s * env(n, a, d)

def noise(dur, d=0.1, lo=0.0):
    n = int(dur * SR); x = rng.standard_normal(n)
    if lo: x = np.diff(x, prepend=0)  # brighter
    return x * env(n, 0.01, d)

def sweep_noise(dur, up=True):
    n = int(dur * SR); x = rng.standard_normal(n)
    # crude band sweep: moving average with changing width
    out = np.zeros(n); w0, w1 = (40, 4) if up else (4, 40)
    cs = np.cumsum(np.insert(x, 0, 0))
    for i in range(0, n, 256):
        w = int(w0 + (w1 - w0) * i / n)
        j = np.arange(i, min(n, i + 256)); lo = np.maximum(j - w, 0)
        out[j] = (cs[j + 1] - cs[lo]) / (j + 1 - lo)
    e = np.sin(np.pi * np.arange(n) / n) ** 2
    return out * e * 3

def mx(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def delay(x, sec): return np.pad(x, (int(sec * SR), 0))

SOUNDS = {
    "pop": lambda: 0.5 * tone(520, 0.12, d=0.035, fend=900, harm=(1, 2)),
    "swish": lambda: 0.35 * sweep_noise(0.25, True),
    "whoosh": lambda: 0.45 * sweep_noise(0.38, False),
    "stamp": lambda: mx(0.6 * tone(110, 0.25, d=0.07, fend=60), 0.25 * noise(0.2, 0.03)),
    "tick": lambda: 0.35 * tone(1800, 0.05, d=0.012, harm=(1,)),
    "ding": lambda: 0.4 * mx(tone(1318.5, 0.9, d=0.3, harm=(1, 2, 3)), 0.6 * delay(tone(1760, 0.8, d=0.3, harm=(1, 2)), .09)),
    "correct": lambda: 0.4 * np.concatenate([tone(784, 0.12, d=0.08, harm=(1, 2)), tone(1046.5, 0.5, d=0.2, harm=(1, 2, 3))]),
    "wrong": lambda: 0.3 * np.concatenate([tone(220, 0.18, d=0.2, harm=(1, 2, 3, 4)), tone(160, 0.35, d=0.25, harm=(1, 2, 3, 4))]),
    "boing": lambda: 0.4 * tone(300, 0.4, d=0.18, fend=700, harm=(1, 2)),
    "coin": lambda: 0.3 * np.concatenate([tone(1568, 0.06, d=0.04, harm=(1, 2)), tone(2093, 0.35, d=0.14, harm=(1, 2))]),
    "levelup": lambda: 0.35 * np.concatenate([tone(f, 0.11, d=0.09, harm=(1, 2)) for f in (523.3, 659.3, 784, 1046.5)] + [tone(1318.5, 0.6, d=0.25, harm=(1, 2, 3))]),
    "sparkle": lambda: 0.25 * mx(*[delay(tone(f, 0.3, d=0.08), i * 0.05) for i, f in enumerate([1568, 2093, 2637, 3136])]),
}

def write_wav(path, x):
    x = np.clip(x, -1, 1)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())

def main(n, music):
    bd = os.path.join(ROOT, "build", str(n))
    data = json.load(open(os.path.join(ROOT, "data", f"v{n}.json")))
    dur = data["duration"]
    track = np.zeros(int((dur + 2) * SR))
    cache = {}
    for ev in json.load(open(os.path.join(bd, "sfx.json"))):
        if not ev["type"]: continue
        s = cache.setdefault(ev["type"], SOUNDS[ev["type"]]())
        i = int(ev["t"] * SR)
        if i >= len(track): continue
        seg = s[: len(track) - i]
        track[i:i + len(seg)] += seg * ev.get("vol", 1) * 0.55
    write_wav(os.path.join(bd, "sfx.wav"), track[: int(dur * SR)])
    os.makedirs(os.path.join(ROOT, "out"), exist_ok=True)
    out = os.path.join(ROOT, "out", f"video{n}.mp4")
    inputs = ["-i", os.path.join(bd, "video.mp4"), "-i", os.path.join(bd, "narration.wav"), "-i", os.path.join(bd, "sfx.wav")]
    if music and music != "none":
        lufs = {l["id"]: l["lufs"] for l in json.load(open(os.path.join(ROOT, "..", "musik.json")))["lagu"]}[music]
        inputs += ["-i", os.path.join(MUSIC_DIR, music + ".mp3")]
        fc = (f"[1:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=2[nar][sc];"
              f"[3:a]aformat=sample_rates=44100:channel_layouts=stereo,volume={-23 - lufs}dB,atrim=duration={dur},afade=t=in:d=0.6,afade=t=out:st={dur-2.5}:d=2.5[mus];"
              f"[mus][sc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=450:makeup=1[duck];"
              f"[2:a]aformat=sample_rates=44100:channel_layouts=stereo[fx];"
              f"[nar][duck][fx]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    else:  # narration + sound effects only (no background music)
        fc = (f"[1:a]aformat=sample_rates=44100:channel_layouts=stereo[nar];"
              f"[2:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=0.8[fx];"
              f"[nar][fx]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", fc, "-map", "0:v", "-map", "[a]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-movflags", "+faststart", "-shortest", out], check=True)
    print(out)

if __name__ == "__main__":
    main(int(sys.argv[1]), sys.argv[2] if len(sys.argv) > 2 else "none")
