"""Publish one scheduled post from a posts/<date>-hariNN folder to Instagram AND the Facebook Page.
Usage: python3 template/post_scheduled.py posts/2026-12-09-hari02 reel|carousel
Each platform is skipped when a recent post there already starts with the same caption line,
so a repeated run never double-posts. Tokens are added by the session's network proxy."""
import json, os, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
import publish_ig as ig
import publish_fb as fb

STORIES = False  # set True to auto-post an image Story after each feed post
RAW = "https://raw.githubusercontent.com/muhharuntahir/ruanglatihan-konten/main/"

def ig_posted(first):
    for m in ig.call("GET", f"{ig.IG_USER}/media", fields="caption,permalink", limit="15").get("data", []):
        if (m.get("caption") or "").strip().split("\n")[0].strip() == first:
            return m

def fb_posted(first):
    tok = fb.page_token()
    for edge, field in (("posts", "message"), ("videos", "description")):
        for m in fb.call("GET", f"{fb.PAGE}/{edge}", fields=f"{field},permalink_url", limit="15", access_token=tok).get("data", []):
            if (m.get(field) or "").strip().split("\n")[0].strip() == first:
                return m

def run(name, fn):
    try:
        fn(); return True
    except SystemExit as e:
        if e.code not in (None, 0):
            print(f"{name} GAGAL: {e.code}"); return False
        return True

def main(folder, kind):
    folder = folder.rstrip("/")
    cap_file = os.path.join(folder, "caption-video.txt" if kind == "reel" else "caption-carousel.txt")
    caption = open(cap_file, encoding="utf-8").read().strip()
    first = caption.split("\n")[0].strip()
    base = RAW + urllib.parse.quote(folder) + "/"
    imgs = [base + "ig-4x5/" + f for f in sorted(os.listdir(os.path.join(folder, "ig-4x5"))) if f.endswith(".jpg")] if kind == "carousel" else []

    story_url = base + ("story-reel.jpg" if kind == "reel" else "story-carousel.jpg")
    # Stories are off: the owner shares each post to their Story by hand (a reshare links to the post; the API cannot).
    has_story = STORIES and os.path.exists(os.path.join(folder, os.path.basename(story_url)))

    # A Story goes up only right after its feed post, so a re-run never repeats it.
    def do_ig():
        hit = ig_posted(first)
        if hit:
            print("Instagram: sudah tayang, dilewati", hit.get("permalink")); return
        sys.argv = ["publish_ig.py", "--reel", cap_file, base + "reel.mp4", base + "cover.jpg"] if kind == "reel" else ["publish_ig.py", cap_file] + imgs
        print("Instagram:", end=" ", flush=True); ig.main()
        if has_story:
            print("Instagram Story:", end=" ", flush=True); ig.story(story_url)

    def do_fb():
        hit = fb_posted(first)
        if hit:
            print("Facebook: sudah tayang, dilewati", hit.get("permalink_url")); return
        print("Facebook:", end=" ", flush=True)
        fcap = caption.replace("ruanglatihan.com (link di bio)", "👉 https://ruanglatihan.com")
        fb.video(fcap, base + "reel.mp4") if kind == "reel" else fb.photos(fcap, imgs)
        if has_story:
            print("Facebook Story:", end=" ", flush=True); fb.story(story_url)

    ok = [run("Instagram", do_ig), run("Facebook", do_fb)]
    sys.exit(0 if all(ok) else 1)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
