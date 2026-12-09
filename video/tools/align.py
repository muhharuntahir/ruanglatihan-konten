"""Align a known narration script to its audio without ASR.
Pauses (silencedetect) are matched to punctuation boundaries with a monotonic DP;
words inside each speech stretch are spread by syllable count.
Usage: python3 align.py <n>  -> writes data/narasi<n>.align.json"""
import json, math, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from silences import silences

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NASKAH = os.environ.get("NASKAH") or os.path.join(ROOT, "..", "naskah", "narasi-batch-01.md")

def script(n):
    md = open(NASKAH, encoding="utf-8").read()
    part = re.split(r"^## Narasi (\d+)", md, flags=re.M)
    for i in range(1, len(part), 2):
        if int(part[i]) == n:
            return re.search(r"```\n(.*?)```", part[i + 1], re.S).group(1).strip()
    raise SystemExit("no script %d" % n)

def syl(w):
    w = re.sub(r"[^a-zàèéêìòù]", "", w.lower())
    g = re.findall(r"[aiueoèéêàìòù]+", w)
    n = 0
    for x in g:
        n += 1 if x in ("ai", "au", "oi", "ei") or len(x) == 1 else len(x)
    return max(n, 1)

def tokens(text):
    out = []
    for li, line in enumerate(text.split("\n")):
        ws = line.split()
        for j, w in enumerate(ws):
            strength = 0.0
            if re.search(r"(\.\.\.|[.?!])[\"”']?$", w): strength = 1.0
            elif re.search(r"[,:;][\"”']?$", w): strength = 0.55
            if j == len(ws) - 1: strength = 1.0
            if not re.search(r"\w", w):  # lone "..." line
                if out: out[-1]["p"] = 1.0
                continue
            out.append({"w": w, "syl": syl(w), "p": strength, "line": li})
    return out

def align(n, audio):
    toks = tokens(script(n))
    sils, dur = silences(audio)
    T0, T1 = 0.0, dur
    inner = []
    for a, b in sils:
        if a < 0.05: T0 = b
        elif b > dur - 0.05: T1 = a
        else: inner.append((a, b))
    N, M = len(toks), len(inner)
    sylc = [0]
    for t in toks: sylc.append(sylc[-1] + t["syl"])
    speech = (T1 - T0) - sum(b - a for a, b in inner)
    spr = speech / sylc[-1]
    pc = [0.0]  # prefix of unmatched-boundary costs (boundary after word b)
    for b in range(N): pc.append(pc[-1] + 0.9 * toks[b]["p"] ** 2)
    sc = [0.0]
    for a, b in inner: sc.append(sc[-1] + 0.25 + 2.5 * (b - a))

    def seg_cost(ta, tb, b0, b1, skipped_sil):
        D = tb - ta - 0.6 * skipped_sil
        S = sylc[b1 + 1] - sylc[b0 + 1]
        if D <= 0.05 or S <= 0: return 1e9
        r = math.log(D / (S * spr))
        return 6.0 * r * r * math.sqrt(S) / 3

    INF = float("inf")
    # state (k, b): silence k matched to boundary b; start = (-1,-1)
    best = {(-1, -1): (0.0, None)}
    order = [(-1, -1)] + [(k, b) for k in range(M) for b in range(N - 1)]
    def tend(k): return T0 if k < 0 else inner[k][1]
    for k in range(-1, M + 1):
        for b in range(-1, N):
            st = (k, b)
            if st not in best: continue
            c0 = best[st][0]
            if k == M: continue
            for k2 in range(k + 1, min(M, k + 5) + 1):
                skipped = sum(inner[i][1] - inner[i][0] for i in range(k + 1, k2))
                skc = sc[k2] - sc[k + 1]
                ts = tend(k)
                if k2 == M:
                    b2s = [N - 1]
                else:
                    b2s = range(b + 1, min(N - 1, b + 50))
                for b2 in b2s:
                    te = T1 if k2 == M else inner[k2][0]
                    c = c0 + skc + seg_cost(ts, te, b, b2, skipped)
                    c += pc[b2] - pc[b + 1]  # unmatched boundaries in between
                    if k2 < M: c += 1.6 * (1 - toks[b2]["p"])
                    key = (k2, b2)
                    if key not in best or c < best[key][0]:
                        best[key] = (c, st)
    end = (M, N - 1)
    path = []
    st = end
    while st is not None:
        path.append(st); st = best[st][1]
    path.reverse()
    words = []
    for (k, b), (k2, b2) in zip(path, path[1:]):
        ta = tend(k); tb = T1 if k2 == M else inner[k2][0]
        ws = toks[b + 1:b2 + 1]
        wt = [t["syl"] + 0.6 * t["p"] for t in ws]
        tot = sum(wt); t = ta
        for tok, x in zip(ws, wt):
            d = (tb - ta) * x / tot
            sp = d * tok["syl"] / (tok["syl"] + 0.6 * tok["p"])
            words.append({"w": tok["w"], "s": round(t, 3), "e": round(t + sp, 3), "line": tok["line"]})
            t += d
    segs = []
    for (k, b), (k2, b2) in zip(path, path[1:]):
        ta = tend(k); tb = T1 if k2 == M else inner[k2][0]
        S = sylc[b2 + 1] - sylc[b + 1]
        segs.append((round(ta, 2), round(tb, 2), round((tb - ta) / S / spr, 2), " ".join(t["w"] for t in toks[b + 1:b2 + 1])))
    return {"n": n, "duration": dur, "speech_start": T0, "speech_end": T1, "spr": spr,
            "matched": len(path) - 2, "silences": len(inner), "words": words, "segments": segs, "cost": best[end][0]}

if __name__ == "__main__":
    n = int(sys.argv[1])
    res = align(n, os.path.join(ROOT, "audio", f"narasi{n}.mp3"))
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    json.dump(res, open(os.path.join(ROOT, "data", f"narasi{n}.align.json"), "w"), ensure_ascii=False, indent=0)
    print(f"narasi{n}: {res['matched']}/{res['silences']} pauses matched, cost {res['cost']:.1f}")
    if "-v" in sys.argv:
        for s in res["segments"]: print(s)
