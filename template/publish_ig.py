"""Publish a single image or a carousel to Instagram via the Graph API (Facebook Login token).

The access token is NOT read here: the session's network proxy adds it to requests to
graph.facebook.com. Usage:

  python3 publish_ig.py <caption.txt> <image_url> [<image_url> ...]
  python3 publish_ig.py --reel <caption.txt> <video_url> [<cover_url>]
  python3 publish_ig.py --story <image_url>

One URL posts a single image; 2-10 URLs post a carousel. Images must be public JPEG URLs.
--reel posts an MP4 (H.264/AAC, 9:16) as a Reel that is also shared to the feed.
"""
import json
import sys
import time
import urllib.parse
import urllib.request

IG_USER = "17841471871764498"  # @ruanglatihancom
API = "https://graph.facebook.com/v21.0"


def call(method, path, **params):
    data = urllib.parse.urlencode(params).encode() if method == "POST" else None
    url = f"{API}/{path}" + ("" if data else "?" + urllib.parse.urlencode(params))
    req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise SystemExit(f"{method} {path} failed: {e.code} {e.read().decode()}")


def wait_ready(container_id):
    for _ in range(60):
        st = call("GET", container_id, fields="status_code,status")
        if st.get("status_code") == "FINISHED":
            return
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            raise SystemExit(f"container {container_id} failed: {st}")
        time.sleep(5)
    raise SystemExit(f"container {container_id} not ready in time")


def reel():
    caption = open(sys.argv[2], encoding="utf-8").read().strip()
    params = dict(media_type="REELS", video_url=sys.argv[3], caption=caption, share_to_feed="true")
    if len(sys.argv) > 4:
        params["cover_url"] = sys.argv[4]
    container = call("POST", f"{IG_USER}/media", **params)["id"]
    print("reel container", container, flush=True)
    for _ in range(120):
        st = call("GET", container, fields="status_code,status")
        if st.get("status_code") == "FINISHED":
            break
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            raise SystemExit(f"container {container} failed: {st}")
        time.sleep(10)
    else:
        raise SystemExit("reel not processed in time")
    media_id = call("POST", f"{IG_USER}/media_publish", creation_id=container)["id"]
    info = call("GET", media_id, fields="permalink,timestamp,media_type")
    print(json.dumps({"media_id": media_id, **info}))


def story(image_url):
    """Publish an image Story (9:16 JPEG at a public URL)."""
    container = call("POST", f"{IG_USER}/media", media_type="STORIES", image_url=image_url)["id"]
    wait_ready(container)
    media_id = call("POST", f"{IG_USER}/media_publish", creation_id=container)["id"]
    print(json.dumps({"story_media_id": media_id}))


def main():
    if sys.argv[1] == "--reel":
        return reel()
    if sys.argv[1] == "--story":
        return story(sys.argv[2])
    caption = open(sys.argv[1], encoding="utf-8").read().strip()
    urls = sys.argv[2:]
    if len(urls) == 1:
        container = call("POST", f"{IG_USER}/media", image_url=urls[0], caption=caption)["id"]
    else:
        children = []
        for u in urls:
            cid = call("POST", f"{IG_USER}/media", image_url=u, is_carousel_item="true")["id"]
            children.append(cid)
            print("item", cid, flush=True)
        for cid in children:
            wait_ready(cid)
        container = call("POST", f"{IG_USER}/media", media_type="CAROUSEL",
                         children=",".join(children), caption=caption)["id"]
    wait_ready(container)
    media_id = call("POST", f"{IG_USER}/media_publish", creation_id=container)["id"]
    info = call("GET", media_id, fields="permalink,timestamp,media_type")
    print(json.dumps({"media_id": media_id, **info}))


if __name__ == "__main__":
    main()
