// Render carousel.html slides 1..N in 4:5 (Instagram) and 9:16 (TikTok).
// Usage: node render-carousel.js <carousel.html> <content.js> <outdir> <basename>
// content.js sets window.CONTENT = { cover, items[], closing, labels?, vars? }; slides = items + 2.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const FORMATS = {
  'ig-4x5': { h: 1350, vars: {
    '--h': '1350px', '--pad-top': '44px', '--pad-bot': '56px', '--gap': '22px',
    '--h1a': '118px', '--h1b': '118px', '--h1c': '96px', '--subfs': '52px', '--subfs2': '44px', '--pfs': '38px',
    '--ctxfs': '54px', '--sfs': '62px', '--mfs': '36px', '--tfs': '37px', '--lfs': '38px', '--lgap': '12px', '--illu': '96px', '--swipe-item': 'flex',
    '--g1': '300px', '--g2': '260px', '--g3': '110px', '--g4': '40px',
    '--c1': '150px', '--c2': '180px', '--c3': '150px', '--c4': '120px' } },
  'tiktok-9x16': { h: 1920, vars: {
    // keep text clear of TikTok's top bar (~150px) and caption/buttons (~380px)
    '--h': '1920px', '--pad-top': '160px', '--pad-bot': '380px', '--gap': '28px',
    '--h1a': '124px', '--h1b': '124px', '--h1c': '100px', '--subfs': '54px', '--subfs2': '46px', '--pfs': '40px',
    '--ctxfs': '58px', '--sfs': '68px', '--mfs': '38px', '--tfs': '40px', '--lfs': '42px', '--lgap': '16px', '--illu': '150px', '--swipe-item': 'flex',
    '--g1': '520px', '--g2': '470px', '--g3': '60px', '--g4': '40px',
    '--c1': '40px', '--c2': '70px', '--c3': '220px', '--c4': '120px' } },
};

(async () => {
  const [tpl, contentFile, outdir, base] = process.argv.slice(2);
  const contentSrc = fs.readFileSync(contentFile, 'utf8');
  const N = new Function('window', contentSrc + '; return window.CONTENT.items.length;')({}) + 2;
  const browser = await chromium.launch();
  for (const [name, f] of Object.entries(FORMATS)) {
    const dir = path.join(outdir, `${base}-${name}`);
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 1; i <= N; i++) {
      const page = await browser.newPage({ viewport: { width: 1080, height: f.h }, deviceScaleFactor: 1 });
      await page.addInitScript(contentSrc);
      await page.addInitScript((vars) => { window.FORMAT_VARS = vars; }, f.vars);
      await page.goto('file://' + path.resolve(tpl) + '?slide=' + i);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      const out = path.join(dir, `${String(i).padStart(2, '0')}.png`);
      await page.screenshot({ path: out });
      console.log(out);
      await page.close();
    }
  }
  await browser.close();
})();
