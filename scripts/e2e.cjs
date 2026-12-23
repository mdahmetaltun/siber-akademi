// Uçtan uca deneme. Kullanım: `npm run build && npx vite preview --port 4398`, sonra `node scripts/e2e.cjs <görüntü-klasörü> [d|m]` (d masaüstü, m mobil; ikisi aynı anda çalıştırılabilir).
const { chromium } = require('playwright');
const out = process.argv[2] || '.';
const u = 'http://127.0.0.1:4398/';
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [name, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]].filter(x => !process.argv[3] || x[0] === process.argv[3])) {
    const c = await b.newContext({ viewport: vp, acceptDownloads: true }); const p = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => ['error'].includes(m.type()) && errs.push(m.text())); p.on('response', r => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
    let step = 'start';
    try {
      const go = async h => { step = h; await p.evaluate(h => (location.hash = h), h); await p.waitForTimeout(1100); const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > vp.width + 2) errs.push(`${name} overflow ${h} ${w}`); };
      const shot = n => p.screenshot({ path: `${out}/${name}-${n}.png` });
      await p.goto(u); await p.waitForTimeout(2200); await shot('home');
      await p.mouse.move(vp.width / 2, vp.height / 2); await p.mouse.wheel(0, name === 'd' ? 1900 : 900); await p.waitForTimeout(1800); await shot('journey');
      await go('egitim'); await shot('course');
      await go('egitim-bilgi'); if (await p.evaluate(() => location.hash) !== '#egitim') errs.push('lock');
      const ids = await p.evaluate(() => window.COURSE.map(m => m.id));
      const answerAll = async right => { for (;;) { await p.click(`.answer[data-o="${right ? 0 : 1}"]`); const last = /Bitir|Finish/.test(await p.textContent('[data-next]')); await p.click('[data-next]'); await p.waitForTimeout(80); if (last) break; } };
      for (let i = 0; i < ids.length; i++) {
        await go('egitim-' + ids[i]);
        while (await p.locator('[data-fwd]').count()) { if (i === 0 && !(await p.locator('.reader').count())) break; if (i === 1 && /1\//.test(await p.textContent('.stage-count'))) await shot('lesson'); await p.click('[data-fwd]'); await p.waitForTimeout(60); }
        await p.click('[data-quiz]');
        if (i === 0) { await answerAll(false); await p.waitForTimeout(700); if (await p.evaluate(() => !!JSON.parse(localStorage.getItem('cbs.course')).passed.temeller)) errs.push('fail counted'); await p.click('[data-quiz]'); }
        if (i === 1) { await p.waitForTimeout(700); await p.keyboard.press('1'); await p.waitForTimeout(300); await shot('quiz'); await p.click('.stage-top a'); await go('egitim-' + ids[i]); while (await p.locator('[data-fwd]').count()) { await p.click('[data-fwd]'); await p.waitForTimeout(60); } await p.click('[data-quiz]'); }
        await answerAll(true); await p.waitForTimeout(500);
      }
      await go('egitim-final'); await p.click('[data-start]'); await answerAll(true); await p.waitForTimeout(900); await shot('result');
      await go('egitim-belge'); await p.fill('#cname', 'Ayşe Örnek Öğrenci'); await p.click('.name .btn'); await p.waitForSelector('.cert img[src^="data:image/png"]');
      const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#dl')]); await dl.saveAs(`${out}/${name}-cert.png`);
      for (const h of ['sunumlar', 'sunum-hirsizlik', 'sunum-politika', 'araclar', 'arac-varlik', 'arac-tatbikat', 'arac-csf', 'degerlendirme', 'hakkinda']) { await go(h); if (['sunumlar', 'araclar'].includes(h)) await shot(h); }
      await go('degerlendirme'); await p.click('#demo'); await p.waitForTimeout(900); await go('rapor'); await shot('report');
      await p.click('#theme'); await go('home'); await p.waitForTimeout(1200); await shot('dark');
      await p.click('.lang [data-lang-btn="en"]'); await p.waitForTimeout(1500); await go('egitim'); await go('egitim-temeller');
    } catch (e) { errs.push(`${name} at ${step}: ${e.message.split('\n').slice(0, 14).join(' | ')}`); }
    await c.close();
  }
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
