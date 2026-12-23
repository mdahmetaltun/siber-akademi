// Her sunuma tıklar; doğru slaytların açıldığını, göründüğünü ve ilerlediğini denetler. `npx vite preview --port 4398`, sonra `node scripts/e2e-sunum.cjs <görüntü-klasörü> [adres]`.
const { chromium } = require('playwright');
const out = process.argv[2] || '.', u = process.argv[3] || 'http://127.0.0.1:4398/';
(async () => {
  const b = await chromium.launch(), errs = []; let n = 0, extra = 0;
  const run = async (lang, part) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(9000);
    await p.addInitScript(l => { if (window === top) localStorage.setItem('cbs.lang', JSON.stringify(l)); }, lang);
    const bad = []; p.on('pageerror', e => bad.push(e.message)); p.on('response', r => r.status() >= 400 && r.url().startsWith(u) && bad.push(r.status() + ' ' + r.url()));
    await p.goto(u + '#sunumlar', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('.gallery a');
    const ids = await p.evaluate(() => [...document.querySelectorAll('.gallery a')].map(a => a.getAttribute('href')));
    for (const id of ids.filter((_, i) => i % 2 === part)) {
      const at = `${lang} ${id}`; bad.length = 0;
      try {
        await p.evaluate(() => (location.hash = 'sunumlar')); await p.waitForSelector('.gallery');
        const title = await p.textContent(`.gallery a[href="${id}"] strong`);
        await p.click(`.gallery a[href="${id}"]`);
        await p.waitForSelector('.deck iframe');
        if ((await p.textContent('.talk-head h1')).trim() !== title.trim()) errs.push(`${at}: başlık yanlış`);
        const f = await (await p.$('.deck iframe')).contentFrame();
        await f.waitForSelector('#ds-stage > section', { state: 'attached' }); await f.waitForSelector('.ds-count', { state: 'attached' }); await p.waitForTimeout(700);
        const seen = () => f.evaluate(() => { const s = [...document.querySelectorAll('#ds-stage > section')].filter(x => { const r = x.getBoundingClientRect(), c = getComputedStyle(x); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > .5 && r.width > 200 && r.height > 100 && r.left < innerWidth && r.right > 0; }); return { ids: s.map(x => x.id).join(), text: s.map(x => x.innerText + [...x.querySelectorAll('img')].map(i => (i.complete && i.naturalWidth > 200 ? i.alt : '')).join(' ') + [...x.querySelectorAll('video')].map(v => (v.poster || v.currentSrc ? 'film ' + v.src : '')).join(' ')).join(' ').trim().length, count: document.querySelector('.ds-count').textContent }; });
        const a = await seen(); if (!a.ids || a.text < 5) errs.push(`${at}: slayt boş ${JSON.stringify(a)}`);
        await p.locator('.deck').screenshot({ path: `${out}/${lang}-${id.slice(7)}.png` });
        for (let i = 0; i < 40 && (await seen()).count === a.count; i++) { await f.evaluate(() => document.querySelector('[data-act="next"]').click()); await p.waitForTimeout(60); }
        await p.waitForTimeout(150); const z = await seen(); if (z.count === a.count) errs.push(`${at}: ilerlemiyor ${a.count}`); if (z.text < 5) errs.push(`${at}: ikinci slayt boş`);
        /* öteki dil ve özet düğmeleri */
        for (let i = 0; i < await p.locator('[data-deck]').count(); i++) {
          const d = await p.locator('[data-deck]').nth(i).getAttribute('data-deck'); await p.locator('[data-deck]').nth(i).click();
          await p.waitForFunction(d => document.querySelector('.deck iframe').contentWindow.location.pathname.includes(d) && document.querySelector('.deck iframe').contentDocument.querySelector('.ds-count'), d); extra++;
        }
        if (bad.length) errs.push(`${at}: ${bad.join(' ; ')}`); n++;
      } catch (e) { errs.push(`${at}: ${e.message.split('\n')[0]}`); }
    }
    await c.close();
  };
  await Promise.all(['tr', 'en'].flatMap(l => [run(l, 0), run(l, 1)]));
  console.log(errs.join('\n') || 'no errors', `(${n} sunum, ${extra} ek slayt düğmesi açıldı)`); await b.close(); process.exit(errs.length ? 1 : 0);
})();
