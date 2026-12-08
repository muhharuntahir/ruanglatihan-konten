"""Publish to the Facebook Page "Ruang Latihan" via graph.facebook.com.
The proxy adds the system-user token; this script asks Graph for the Page token at run time
and never prints it. Usage:
  python3 publish_fb.py --video <caption.txt> <video_url>
  python3 publish_fb.py --photos <caption.txt> <image_url> [<image_url> ...]
  python3 publish_fb.py --story <image_url>"""
import json, sys, time, urllib.error, urllib.parse, urllib.request

PAGE = "363080790477195"  # Facebook Page: Ruang Latihan
API = "https://graph.facebook.com/v21.0"

def call(method, path, **params):
    data = urllib.parse.urlencode(params).encode() if method == "POST" else None
    url = f"{API}/{path}" + ("" if data else "?" + urllib.parse.urlencode(params))
    try:
        with urllib.request.urlopen(urllib.request.Request(url, data=data, method=method), timeout=300) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        raise SystemExit(f"{method} {path} failed: {e.code} {body}")

def page_token():
    return call("GET", PAGE, fields="access_token")["access_token"]

def video(caption, url):
    tok = page_token()
    vid = call("POST", f"{PAGE}/videos", file_url=url, description=caption, published="true", access_token=tok)["id"]
    for _ in range(90):
        st = call("GET", vid, fields="status,permalink_url", access_token=tok)
        s = st.get("status", {})
        if s.get("video_status") == "ready" or s.get("publishing_phase", {}).get("status") == "complete":
            break
        if s.get("video_status") == "error":
            raise SystemExit(f"video {vid} failed: {st}")
        time.sleep(10)
    print(json.dumps({"video_id": vid, "permalink": "https://www.facebook.com" + st.get("permalink_url", "")}))

def photos(caption, urls):
    tok = page_token()
    ids = [call("POST", f"{PAGE}/photos", url=u, published="false", access_token=tok)["id"] for u in urls]
    params = {f"attached_media[{i}]": json.dumps({"media_fbid": x}) for i, x in enumerate(ids)}
    post = call("POST", f"{PAGE}/feed", message=caption, access_token=tok, **params)["id"]
    info = call("GET", post, fields="permalink_url", access_token=tok)
    print(json.dumps({"post_id": post, "permalink": info.get("permalink_url")}))

def story(image_url):
    """Publish an image Story on the Page."""
    tok = page_token()
    pid = call("POST", f"{PAGE}/photos", url=image_url, published="false", access_token=tok)["id"]
    res = call("POST", f"{PAGE}/photo_stories", photo_id=pid, access_token=tok)
    print(json.dumps({"story": res}))

if __name__ == "__main__":
    if sys.argv[1] == "--story":
        story(sys.argv[2]); sys.exit()
    mode, cap = sys.argv[1], open(sys.argv[2], encoding="utf-8").read().strip()
    video(cap, sys.argv[3]) if mode == "--video" else photos(cap, sys.argv[3:])
