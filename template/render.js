// Render template.html to PNG in two formats: 4:5 (Instagram) and 9:16 (TikTok).
// Usage: node render.js <template.html> <outdir> <basename>
const { chromium } = require('playwright');
const path = require('path');

const FORMATS = {
  'ig-4x5': {
    h: 1350,
    vars: {
      '--h': '1350px', '--pad-top': '44px', '--pad-bot': '48px', '--gap': '24px',
      '--h1a': '84px', '--h1b': '104px', '--q': '58px', '--ogap': '18px', '--opad': '12px 22px',
      '--ofs': '44px', '--wfs': '40px', '--cfs': '46px',
      '--g1': '330px', '--g2': '300px', '--g3': '120px', '--g4': '60px',
      '--c1': '36px', '--c2': '60px', '--c3': '40px', '--c4': '30px', '--cshow': 'none', '--c1show': 'none',
    },
  },
  'tiktok-9x16': {
    h: 1920,
    vars: {
      // keep text clear of TikTok's top bar (~150px) and caption/UI (~380px)
      '--h': '1920px', '--pad-top': '170px', '--pad-bot': '390px', '--gap': '32px',
      '--h1a': '96px', '--h1b': '120px', '--q': '60px', '--ogap': '22px', '--opad': '16px 24px',
      '--ofs': '46px', '--wfs': '42px', '--cfs': '48px',
      '--g1': '540px', '--g2': '470px', '--g3': '60px', '--g4': '40px',
      '--c1': '40px', '--c2': '70px', '--c3': '220px', '--c4': '120px', '--cshow': 'block',
    },
  },
};

(async () => {
  const [tpl, outdir, base] = process.argv.slice(2);
  const browser = await chromium.launch();
  for (const [name, f] of Object.entries(FORMATS)) {
    const page = await browser.newPage({ viewport: { width: 1080, height: f.h }, deviceScaleFactor: 1 });
    await page.goto('file://' + path.resolve(tpl));
    await page.evaluate((vars) => {
      for (const [k, v] of Object.entries(vars)) document.documentElement.style.setProperty(k, v);
    }, f.vars);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const out = path.join(outdir, `${base}-${name}.png`);
    await page.screenshot({ path: out });
    console.log(out);
    await page.close();
  }
  await browser.close();
})();
