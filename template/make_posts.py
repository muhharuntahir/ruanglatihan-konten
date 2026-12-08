"""Assemble daily post folders: posts/<date>-hariNN/{reel.mp4, cover.jpg, caption-video.txt,
ig-4x5/*.jpg, tiktok-9x16/*.jpg, caption-carousel.txt}.
Usage: python3 template/make_posts.py <start-date YYYY-MM-DD> <carousel-png-dir> <captions-carousel.json>"""
import datetime, glob, json, os, re, shutil, subprocess, sys
CTA = "Belajar di rumah bisa seru seperti main game 🎮\nCoba gratis di ruanglatihan.com (link di bio)"

def video_captions(naskah):
    md = open(naskah, encoding="utf-8").read()
    parts = re.split(r"^## Narasi (\d+)", md, flags=re.M)
    out = {}
    for i in range(1, len(parts), 2):
        c = re.search(r"\*\*Caption\*\*\n((?:> .*\n?)+)", parts[i + 1]).group(1)
        lines = [l[2:].replace("_(", "(").replace(")_", ")") for l in c.strip().split("\n")]
        tags, body = lines[-1], lines[1:-1]
        k = next((i for i, l in enumerate(body) if "👇" in l or "komentar" in l), len(body))
        txt = [lines[0], "", "\n".join(body[:k]), "", "\n".join(body[k:]), "", CTA, "", tags + " #ruanglatihancom"]
        out[int(parts[i])] = re.sub(r"\n{3,}", "\n\n", "\n".join(txt)).strip() + "\n"
    return out

def main(start, cardir, capjson):
    caps = video_captions("naskah/narasi-batch-01.md")
    car = json.load(open(capjson, encoding="utf-8"))
    cfiles = sorted(glob.glob("content/hari*.js"))
    for n in range(1, len(cfiles) + 1):
        date = (datetime.date.fromisoformat(start) + datetime.timedelta(days=n - 1)).isoformat()
        d = f"posts/{date}-hari{n:02d}"
        os.makedirs(d, exist_ok=True)
        base = os.path.basename(cfiles[n - 1])[:-3]
        for fmt in ("ig-4x5", "tiktok-9x16"):
            os.makedirs(f"{d}/{fmt}", exist_ok=True)
            for p in sorted(glob.glob(f"{cardir}/{base}-{fmt}/*.png")):
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-q:v", "2", f"{d}/{fmt}/{os.path.basename(p)[:-4]}.jpg"], check=True)
        t, tags = car[str(n)]
        open(f"{d}/caption-carousel.txt", "w").write(t + "\n\n" + CTA + "\n\n" + tags + "\n")
        open(f"{d}/caption-video.txt", "w").write(caps[n])
        if os.path.exists(f"video/out/video{n}.mp4"):
            shutil.copy(f"video/out/video{n}.mp4", f"{d}/reel.mp4")
            shutil.copy(f"video/build/{n}/cover.jpg", f"{d}/cover.jpg")
        print(d, len(os.listdir(f"{d}/ig-4x5")), os.path.exists(f"{d}/reel.mp4"))

if __name__ == "__main__":
    main(*sys.argv[1:4])
