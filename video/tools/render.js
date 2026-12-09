// node render.js <n> [--stills t1,t2,...] [--workers 3] [--fps 30]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2), n = args[0];
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const FPS = +(opt('--fps') || 30), WORKERS = +(opt('--workers') || 3);
const data = JSON.parse(fs.readFileSync(`${ROOT}/data/v${n}.json`, 'utf8'));
const AD = +n >= 100;
const sceneSrc = AD ? `const VARIANT=${n - 100};\n` + fs.readFileSync(`${ROOT}/scenes/ad-common.js`, 'utf8') : fs.readFileSync(`${ROOT}/scenes/v${n}.js`, 'utf8');
const out = `${ROOT}/build/${n}`; fs.mkdirSync(out, { recursive: true });

async function open(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exit(1); });
  await page.addInitScript(`window.DATA=${JSON.stringify(data)};`);
  await page.route('**/scene.js', r => r.fulfill({ contentType: 'text/javascript', body: sceneSrc }));
  await page.goto('file://' + ROOT + (AD ? '/engine/ad.html' : '/engine/engine.html'));
  await page.evaluate(() => window.__ready);
  return page;
}
(async () => {
  const browser = await chromium.launch();
  const stills = opt('--stills');
  if (stills) {
    const page = await open(browser);
    for (const t of stills.split(',')) {
      await page.evaluate(t => render(t), +t);
      await page.screenshot({ path: `${out}/still-${t}.jpg`, type: 'jpeg', quality: 85 });
    }
    await browser.close(); return;
  }
  const total = Math.ceil(data.duration * FPS);
  const per = Math.ceil(total / WORKERS);
  const t0 = Date.now();
  let sfxSaved = false;
  await Promise.all([...Array(WORKERS).keys()].map(async w => {
    const page = await open(browser);
    if (!sfxSaved) { sfxSaved = true; fs.writeFileSync(`${out}/sfx.json`, JSON.stringify(await page.evaluate(() => window.SFX))); }
    const a = w * per, b = Math.min(total, a + per);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(FPS), `${out}/part${w}.mp4`]);
    for (let f = a; f < b; f++) {
      await page.evaluate(t => render(t), f / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (w === 0 && f % 150 === 0) console.log(`frame ${f}/${b} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    if (w === 0) {
      await page.evaluate(() => render(0));
      await page.screenshot({ path: `${out}/cover.jpg`, type: 'jpeg', quality: 92 });
    }
  }));
  await browser.close();
  fs.writeFileSync(`${out}/parts.txt`, [...Array(WORKERS).keys()].map(w => `file 'part${w}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${out}/parts.txt`, '-c', 'copy', `${out}/video.mp4`]);
  console.log(`video done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})();
