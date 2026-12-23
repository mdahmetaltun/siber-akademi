// Sunum kapaklarını public/covers/ içine üretir. Kullanım: önce `npx vite --port 4399`, sonra `node scripts/covers.cjs`.
const { chromium } = require('playwright');
const fs = require('fs');
const base = 'http://127.0.0.1:4399/';
const load = () => { const window = {}; new Function('window', fs.readFileSync('public/data/sessions.js', 'utf8'))(window); return window; };
const { SESSIONS, EXTRAS } = load();
(async () => {
fs.mkdirSync('public/covers', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
for (const x of SESSIONS.concat(EXTRAS)) {
  const jobs = x.points.length ? ['tr', 'en'].map(l => [`sunumlar/ozet-${x.id}-${l}/index.html`, `${x.id}-${l}`]) : x.full ? [[`sunumlar/${x.full}/index.html`, x.id]] : [];
  for (const [url, name] of jobs) {
    await page.goto(base + url + '?still=1');
    await page.addStyleTag({ content: '.ds-ui,.ds-hint,.ds-close,.ds-progress{display:none!important}' });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `public/covers/${name}.jpg`, type: 'jpeg', quality: 82 });
  }
}
await browser.close();
})();
