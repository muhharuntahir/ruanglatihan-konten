"""prep.py for ad videos + merge spelled letters (C E F R -> CEFR, A I -> AI). Usage: python3 prep_ad.py <n>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import prep
_display = prep.display
def display(words):
    out = _display(words); res = []; i = 0
    while i < len(out):
        w = out[i]
        if re.fullmatch(r"[A-Z]", w["d"]):
            j = i
            while j < len(out) and re.fullmatch(r"[A-Z][.,!?]?", out[j]["d"]):
                j += 1
                if not re.fullmatch(r"[A-Z]", out[j-1]["d"]): break
            if j - i >= 2:
                res.append({**w, "w": " ".join(x["w"] for x in out[i:j]), "d": "".join(x["d"] for x in out[i:j]), "e": out[j-1]["e"], "num": True})
                i = j; continue
        if w.get("num"):
            m = re.match(r"^(\W*)([\d.]*\d)(\W*)$", w["d"])
            if m:
                v = int(m.group(2).replace(".", ""))
                if "juta" in w["w"] and v % 10**6 == 0: w = {**w, "d": f"{m.group(1)}{v//10**6} juta{m.group(3)}"}
                elif "ribu" in w["w"] and v % 1000 == 0 and v < 10**6: w = {**w, "d": f"{m.group(1)}{v//1000} ribu{m.group(3)}"}
        res.append(w); i += 1
    return res
prep.display = display
prep.main(int(sys.argv[1]))
