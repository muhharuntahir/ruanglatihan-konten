"""Publish one scheduled post from a posts/<date>-hariNN folder to Instagram.
Usage: python3 template/post_scheduled.py posts/2026-12-09-hari02 reel|carousel
Skips (exit 0) when a recent post already starts with the same caption line, so a
repeated run never double-posts. The token is added by the session's network proxy."""
import json, os, subprocess, sys, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
import publish_ig as ig

RAW = "https://raw.githubusercontent.com/muhharuntahir/ruanglatihan-konten/main/"

def already_posted(first_line):
    data = ig.call("GET", f"{ig.IG_USER}/media", fields="caption,permalink,timestamp", limit="15")
    for m in data.get("data", []):
        if (m.get("caption") or "").strip().split("\n")[0].strip() == first_line:
            return m
    return None

def main(folder, kind):
    folder = folder.rstrip("/")
    cap_file = os.path.join(folder, "caption-video.txt" if kind == "reel" else "caption-carousel.txt")
    caption = open(cap_file, encoding="utf-8").read().strip()
    hit = already_posted(caption.split("\n")[0].strip())
    if hit:
        print(json.dumps({"skipped": "already posted", **hit})); return
    base = RAW + urllib.parse.quote(folder) + "/"
    if kind == "reel":
        sys.argv = ["publish_ig.py", "--reel", cap_file, base + "reel.mp4", base + "cover.jpg"]
    else:
        imgs = sorted(f for f in os.listdir(os.path.join(folder, "ig-4x5")) if f.endswith(".jpg"))
        sys.argv = ["publish_ig.py", cap_file] + [base + "ig-4x5/" + f for f in imgs]
    ig.main()

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
