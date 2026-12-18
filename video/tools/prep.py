"""Prepare narration audio (with thinking gaps) and caption data for video n.
Usage: python3 prep.py <n>  -> build/n/narration.wav, data/v<n>.json"""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEAD, TAIL = 0.35, 1.4
# (anchor word that ends the phrase, occurrence, seconds of silence inserted after it)
GAPS = {
    1: [("mainan?", 1, 2.2), ("setengahnya?", 1, 2.2)],
    6: [("Mulai!", 1, 6.5), ("Mulai!", 2, 7.0)],
    8: [("keempat?", 1, 2.0), ("hari?", 1, 2.0), ("mungkin?", 1, 2.0)],
    10: [("Mulai!", 1, 10.0)],
    11: [("Ahmad?", 1, 2.0), ("tersisa?", 1, 2.0), ("dimakamkan?", 1, 2.0)],
    12: [("Kenapa?", 1, 2.0), ("bisa?", 1, 2.0), ("bisa?", 2, 2.0)],
    13: [("basah?", 1, 2.0), ("kepala?", 1, 2.0), ("menggigit?", 1, 2.0)],
    14: [("apa?", 1, 2.0), ("tersisa?", 1, 2.0), ("lima?", 1, 2.0)],
    15: [("siapa?", 1, 2.0), ("siapa?", 2, 2.0), ("itu?", 1, 2.0)],
    16: [("mana?", 1, 2.0), ("caranya?", 1, 2.0), ("bisa?", 1, 2.0)],
    17: [("terowongan?", 1, 2.0), ("itu?", 1, 2.0), ("bata?", 1, 2.0)],
}
DIG = {"nol":0,"satu":1,"dua":2,"tiga":3,"empat":4,"lima":5,"enam":6,"tujuh":7,"delapan":8,"sembilan":9,
       "sepuluh":10,"sebelas":11,"seratus":100,"seribu":1000}
MUL = {"belas":None,"puluh":10,"ratus":100,"ribu":1000,"juta":10**6}

def parse_num(ws):
    """ws: list of lowercase words. returns (value, consumed) for the longest number prefix."""
    total, cur, i, last_ok = 0, 0, 0, (None, 0)
    while i < len(ws):
        w = ws[i]
        if w in DIG:
            if cur and DIG[w] >= 10 and cur % 10 == 0 and cur < 100: break
            if cur and DIG[w] < 10 and cur % 10 != 0: break
            if cur and DIG[w] < 10 and cur < 10: break
            cur += DIG[w]
            if DIG[w] in (100, 1000):
                if DIG[w] == 1000: total += cur; cur = 0
        elif w in MUL and i > 0:
            if w == "belas": cur = cur - (cur % 10) + 10 + (cur % 10)
            elif w in ("ribu", "juta"): total += max(cur, 1) * MUL[w]; cur = 0
            else:
                unit = cur % 10 if cur % 10 else cur
                cur = cur - unit + unit * MUL[w]
        else:
            break
        i += 1
        last_ok = (total + cur, i)
    return last_ok

def fmt(v):
    return f"{v:,}".replace(",", ".") if v >= 1000 and not (1900 <= v <= 2100) else str(v)

def display(words):
    """Merge spoken number words into digits; keep timings."""
    out, i = [], 0
    core = lambda w: re.sub(r"^[^\w]+|[^\w]+$", "", w).lower()
    while i < len(words):
        # a run of words without inner punctuation
        j = i; run = []
        while j < len(words):
            c = core(words[j]["w"])
            run.append(c)
            if re.search(r"[^\w]$", words[j]["w"]) : j += 1; break
            j += 1
        prev = core(words[i-1]["w"]) if i else ""
        nxt1 = core(words[i+1]["w"]) if i + 1 < len(words) else ""
        keep = core(words[i]["w"]) == "satu" and (prev in ("salah", "cuma") or nxt1 in ("lagi", "tambahan"))
        v, k = parse_num([core(w["w"]) for w in words[i:j]]) if core(words[i]["w"]) in DIG and not keep else (None, 0)
        if v is not None and k:
            # string of single digits spoken one by one (e.g. "satu dua tiga empat lima enam")
            m = i; digs = []
            while m < len(words) and core(words[m]["w"]) in DIG and DIG[core(words[m]["w"])] < 10:
                digs.append(str(DIG[core(words[m]["w"])]))
                if re.search(r"[^\w]$", words[m]["w"]): m += 1; break
                m += 1
            if len(digs) >= 4:
                k = m - i; txt = "".join(digs)
            else:
                txt = fmt(v)
            first, last = words[i]["w"], words[i + k - 1]["w"]
            pre = re.match(r"^[^\w]*", first).group(0); suf = re.search(r"[^\w]*$", last).group(0)
            out.append({"w": " ".join(w["w"] for w in words[i:i+k]), "d": pre + txt + suf, "num": True,
                        "s": words[i]["s"], "e": words[i + k - 1]["e"], "line": words[i]["line"]})
            i += k
        else:
            w = dict(words[i]); w["d"] = w["w"]; out.append(w); i += 1
    # operators between numbers
    for a in range(1, len(out) - 1):
        if out[a - 1].get("num") and out[a + 1].get("num") and not re.search(r"[^\w]$", out[a-1]["d"]):
            c = out[a]["d"].lower()
            if c == "kali": out[a]["d"] = "×"
            if c == "tambah": out[a]["d"] = "+"
    return out

def chunks(words, maxw=4, maxc=24):
    res, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        txt = " ".join(words[k]["d"] for k in cur)
        end = bool(re.search(r"[.?!,:]+[\"”']?$|\.\.\.$", w["d"]))
        nxt = words[i + 1] if i + 1 < len(words) else None
        gap = nxt and nxt["s"] - w["e"] > 0.25
        rest = 0
        for x in words[i + 1:]:
            rest += 1
            if re.search(r"[.?!,:]+[\"”']?$|\.\.\.$", x["d"]): break
        full = len(cur) >= maxw or len(txt) >= maxc
        if full and rest == 1 and len(cur) <= maxw: full = False
        if end or gap or full or (nxt and nxt["line"] != w["line"]):
            res.append(cur); cur = []
    if cur: res.append(cur)
    return [{"i": c, "s": words[c[0]]["s"], "e": words[c[-1]]["e"]} for c in res]

def main(n):
    al = json.load(open(os.path.join(ROOT, "data", f"narasi{n}.align.json")))
    words = al["words"]
    # find gap insert points: middle of the pause after the anchor word
    gaps = []
    for anchor, occ, sec in GAPS.get(n, []):
        hits = [k for k, w in enumerate(words) if w["w"] == anchor]
        k = hits[occ - 1]
        nxt = words[k + 1]["s"] if k + 1 < len(words) else al["duration"]
        gaps.append({"src": (words[k]["e"] + nxt) / 2 if nxt - words[k]["e"] < 1.2 else words[k]["e"] + 0.25, "sec": sec, "word": k})
    gaps.sort(key=lambda g: g["src"])
    def shift(t):
        return LEAD + t + sum(g["sec"] for g in gaps if g["src"] <= t)
    for w in words:
        w["s"] = round(shift(w["s"]), 3); w["e"] = round(shift(w["e"]), 3)
    out_g = []
    acc = 0
    for g in gaps:
        out_g.append({"t": round(LEAD + g["src"] + acc, 3), "sec": g["sec"]}); acc += g["sec"]
    dur = LEAD + al["duration"] + acc + TAIL
    # audio
    bd = os.path.join(ROOT, "build", str(n)); os.makedirs(bd, exist_ok=True)
    src = os.path.join(ROOT, "audio", f"narasi{n}.mp3")
    cuts = [0.0] + [g["src"] for g in gaps] + [None]
    parts, filt = [], []
    for i in range(len(cuts) - 1):
        a, b = cuts[i], cuts[i + 1]
        trim = f"atrim=start={a}" + (f":end={b}" if b is not None else "")
        filt.append(f"[0:a]{trim},asetpts=PTS-STARTPTS[p{i}]")
        parts.append(f"[p{i}]")
        if i < len(gaps):
            filt.append(f"anullsrc=r=44100:cl=mono,atrim=duration={gaps[i]['sec']}[g{i}]")
            parts.append(f"[g{i}]")
    filt.append("".join(parts) + f"concat=n={len(parts)}:v=0:a=1,aresample=44100,aformat=channel_layouts=mono,adelay={int(LEAD*1000)},apad=whole_dur={dur}[out]")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-filter_complex", ";".join(filt), "-map", "[out]",
                    "-ar", "44100", "-ac", "1", os.path.join(bd, "narration.wav")], check=True)
    disp = display(words)
    data = {"n": n, "duration": round(dur, 3), "gaps": out_g, "words": disp, "chunks": chunks(disp)}
    json.dump(data, open(os.path.join(ROOT, "data", f"v{n}.json"), "w"), ensure_ascii=False)
    print(f"v{n}: {dur:.1f}s, {len(disp)} words, {len(data['chunks'])} chunks, gaps {out_g}")

if __name__ == "__main__":
    main(int(sys.argv[1]))
