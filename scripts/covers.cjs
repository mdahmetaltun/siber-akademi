// Sunum kapaklarını public/covers/ içine üretir. Kullanım: önce `npx vite --port 4399`, sonra `node scripts/covers.cjs`.
const { chromium } = require('playwright');
const fs = require('fs');
const base = 'http://127.0.0.1:4399/';
const load = () => { const window = {}; new Function('window', fs.readFileSync('public/data/sessions.js', 'utf8') + fs.readFileSync('public/data/diger-sunumlar.js', 'utf8'))(window); return window; };
const { SESSIONS, EXTRAS, OTHER_TALKS } = load();
(async () => {
fs.mkdirSync('public/covers', { recursive: true });
const browser = await chromium.launch();
// `node scripts/covers.cjs yeni` yalnız eksik kapakları üretir.
const names = SESSIONS.concat(EXTRAS, OTHER_TALKS).flatMap(x => [].concat(x.full || [], x.points.length ? [`ozet-${x.id}-tr`, `ozet-${x.id}-en`] : [])).filter(n => process.argv[2] !== 'yeni' || !fs.existsSync(`public/covers/${n}.jpg`));
await Promise.all([0, 1, 2, 3].map(async w => {
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
  for (const name of names.filter((_, i) => i % 4 === w)) {
    await page.goto(`${base}sunumlar/${name}/index.html?still=1`, { waitUntil: 'domcontentloaded' });
    await page.addStyleTag({ content: '.ds-ui,.ds-hint,.ds-close,.ds-progress{display:none!important}' });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `public/covers/${name}.jpg`, type: 'jpeg', quality: 82 });
  }
}));
await browser.close();
})();
