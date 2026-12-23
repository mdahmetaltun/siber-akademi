// Modül 1–9 ve 12–17 dersleri ve uygulamaları. Önce `npx vite preview --port 4398`, sonra `node scripts/e2e-dersler.cjs <görüntü-klasörü> [modül,modül]`.
const { chromium } = require('playwright');
const out = process.argv[2] || '.', only = process.argv[3]?.split(',');
const u = 'http://127.0.0.1:4398/';
(async () => {
  const b = await chromium.launch(); const errs = []; let labs = 0, lessons = 0;
  await Promise.all([['d', 1440, 900, 'tr'], ['m', 390, 844, 'tr'], ['e', 390, 844, 'en']].map(async ([name, width, height, lang]) => {
    const p = await (await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce', acceptDownloads: true })).newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    let step = '';
    try {
      await p.goto(u); await p.evaluate(l => { localStorage.setItem('cbs.lang', JSON.stringify(l)); localStorage.setItem('cbs.course', JSON.stringify({ read: {}, passed: Object.fromEntries(window.COURSE.map(m => [m.id, 1])), final: null, name: '' })); }, lang); await p.reload(); await p.waitForTimeout(400);
      const L = s => p.locator('.lab-body ' + s);
      const special = {
        async kutu(){
          for (let i = 0; i < 6; i++) { await L(`[data-lab="open,${i}"]`).click(); const bad = ![1, 4].includes(i); await L(`[data-lab="say,${bad ? 1 : 0}"]`).click();
            if (bad) { await L('.part').nth(0).click(); await L('.part').nth(1).click(); if (i === 2) await p.screenshot({ path: `${out}/${name}-kutu-1.png` }); await L('[data-lab="check"]').click(); } if (!i) { await L('.mail').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${out}/${name}-kutu-2.png` }); } }
          return /6 tanesinde|6 of six/.test(await L('.lab-status').textContent());
        },
        async yetki(){
          const v = [1, 2, 0, 1, 1, 0, 0, 3, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 3, 3];
          for (let i = 0; i < 20; i++) await L(`[data-cell="${Math.floor(i / 4)},${i % 4}"]`).selectOption(String(v[i]));
          await L('[data-lab="check"]').click(); return /19 tanesi|19 of 20/.test(await L('[role=status]').textContent());
        },
        ...require('./e2e-ozel.cjs')({ L, p, out, name })
      };
      if (name === 'd') { /* her modülün aracı ve slaytı gerçekten var mı? */
        const links = await p.evaluate(() => window.COURSE.concat(window.EXPERT).map(m => [m.id, m.tool, m.from]));
        await p.evaluate(() => (location.hash = 'araclar')); await p.waitForTimeout(250); const tools = await p.locator('.toolgrid a').evaluateAll(a => a.map(x => x.hash.slice(6)));
        for (const [id, tool, from] of links) { if (!tools.includes(tool)) errs.push(`tool ${id} ${tool}`); for (const f of from) if (!await p.evaluate(f => !!window.APP.views['sunum-' + f], f)) errs.push(`talk ${id} ${f}`); }
      }
      for (const id of await p.evaluate(() => window.COURSE.concat(window.EXPERT).map(m => m.id))) {
        if (['csf', 'olay'].includes(id)) continue; /* e2e-uzman.cjs dener */
        if (only && !only.includes(id)) continue;
        await p.evaluate(h => (location.hash = h), 'egitim-' + id); await p.waitForTimeout(250);
        const list = await p.evaluate(id => window.LESSONS[id].map(c => c[4] || null), id);
        for (const [i, lab] of list.entries()) {
          step = `${id}:${i}`; lessons++;
          if (/\|\s|\*\*|^\? /m.test(await p.locator('.lesson-text').evaluate(e => e.innerText))) errs.push(`${name} raw markup ${step}`);
          if (lab) { labs++;
            if (special[lab]) { if (!await special[lab]()) errs.push(`${name} result ${lab}`); }
            else { const n = await L('.lab-item').count(); for (let k = 0; k < n; k++) await L(`[data-lab="${k},${k % 3}"]`).click(); if (await L('.lab-why').count() !== n) errs.push(`${name} why ${lab}`); }
            await p.locator('.lab-body > *').first().scrollIntoViewIfNeeded(); await p.screenshot({ path: `${out}/${name}-lab-${lab}.png` });
          } else if (name === 'd') await p.locator('.stage').screenshot({ path: `${out}/d-${id}-${i}.png` }).catch(() => {});
          const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > width + 2) errs.push(`${name} overflow ${step} ${w}`);
          if (i < list.length - 1) { await p.click('[data-fwd]'); await p.waitForTimeout(60); }
        }
      }
    } catch (e) { errs.push(`${name} at ${step}: ${e.message.split('\n').slice(0, 6).join(' | ')}`); }
  }));
  console.log(errs.join('\n') || 'no errors', `(${lessons} ders, ${labs} uygulama)`); await b.close();
})();
