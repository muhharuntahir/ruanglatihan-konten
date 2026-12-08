"""Make 9:16 Story images for every posts/*-hariNN folder:
story-reel.jpg (from cover.jpg) and story-carousel.jpg (from tiktok-9x16/01.jpg).
Usage: NODE_PATH=$(npm root -g) python3 template/make_stories.py"""
import glob, os, subprocess, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""
const { chromium } = require('playwright');
(async () => {
  const jobs = JSON.parse(process.argv[1]);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const j of jobs) {
    await p.goto(j.url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: j.out, type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
"""
jobs = []
for d in sorted(glob.glob(os.path.join(ROOT, "posts", "*-hari*"))):
    tpl = "file://" + os.path.join(ROOT, "template", "story.html")
    if os.path.exists(f"{d}/cover.jpg"):
        q = urllib.parse.urlencode({"img": f"file://{d}/cover.jpg", "badge": "🎬 VIDEO BARU!", "cta": "Tonton selengkapnya di <b>Reels</b><br>@ruanglatihancom 👆"})
        jobs.append({"url": f"{tpl}?{q}", "out": f"{d}/story-reel.jpg"})
    if os.path.exists(f"{d}/tiktok-9x16/01.jpg"):
        q = urllib.parse.urlencode({"img": f"file://{d}/tiktok-9x16/01.jpg", "badge": "📚 POST BARU!", "cta": "Geser sampai habis di <b>feed</b><br>@ruanglatihancom 👆"})
        jobs.append({"url": f"{tpl}?{q}", "out": f"{d}/story-carousel.jpg"})
import json
subprocess.run(["node", "-e", JS, json.dumps(jobs)], check=True)
print(len(jobs), "stories")
