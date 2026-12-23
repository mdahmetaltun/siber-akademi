// Uzman kademesi denemesi. Önce `npx vite preview --port 4398`, sonra `node scripts/e2e-uzman.cjs <görüntü-klasörü>`.
const { chromium } = require('playwright');
const out = process.argv[2] || '.';
const u = 'http://127.0.0.1:4398/';
(async () => {
  const b = await chromium.launch(); const errs = [];
  await Promise.all([['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844 }]].map(async ([name, vp]) => {
    const c = await b.newContext({ viewport: vp, acceptDownloads: true, reducedMotion: 'reduce' }); const p = await c.newPage(); p.setDefaultTimeout(8000);
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    let step = 'start';
    try {
      const go = async h => { step = h; await p.evaluate(h => (location.hash = h), h); await p.waitForTimeout(300); const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > vp.width + 2) errs.push(`${name} overflow ${h} ${w}`); };
      const shot = n => p.screenshot({ path: `${out}/${name}-${n}.png` });
      await p.goto(u); await p.waitForTimeout(600);
      const answerAll = async right => { for (;;) { await p.click(`.answer[data-o="${right ? 0 : 1}"]`); const last = /Bitir|Finish/.test(await p.textContent('[data-next]')); await p.click('[data-next]'); await p.waitForTimeout(80); if (last) break; } };
      /* uzman kademesi */
      const forward = async () => { await p.click('[data-fwd]'); await p.waitForTimeout(80); };
      const lab = s => p.locator('.lab-body ' + s);
      await go('egitim'); if (await p.locator('.level').count() !== 3 || await p.locator('.level:last-of-type .syllabus li').count() !== 10) errs.push('expert list');
      await go('egitim-csf'); await forward(); await forward();
      for (let i = 0; i < 3; i++) { await lab(`[data-lab="${i},GV.SC"]`).click(); await lab(`[data-lab="${i},PR.AT"]`).click(); await lab(`[data-lab="${i},check"]`).click(); }
      await shot('esle'); await forward(); await forward(); await forward();
      for (const [f, v] of [['c', 1], ['g', 3], ['i', 3]]) for (const id of await p.evaluate(() => [...document.querySelectorAll('.lab-body [data-lab$=",c,1"]')].map(b => b.dataset.lab.split(',')[1]))) await lab(`[data-lab="s,${id},${f},${v}"]`).click();
      await lab('[data-lab="expert"]').click(); await lab('.gaps').scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await shot('profil');
      for (const [i, c] of ['GV.RR', 'PR.AA', 'PR.DS'].entries()) { await lab(`[data-plan="${i},cat"]`).selectOption(c); for (const k of ['act', 'role', 'by', 'how']) await lab(`[data-plan="${i},${k}"]`).fill('=deneme ' + k); }
      if (!/Plan tamam/.test(await lab('[data-check]').textContent())) errs.push('plan check');
      { const [d] = await Promise.all([p.waitForEvent('download'), lab('[data-lab="csv"]').click()]); await d.saveAs(`${out}/${name}-profil.csv`); }
      await forward(); for (let i = 0; i < 5; i++) await lab(`[data-lab="${i},0"]`).click(); await forward(); await forward();
      await p.click('[data-quiz]'); await p.click('.answer[data-o="1"]'); await p.waitForTimeout(400); await shot('gerekce'); await p.click('.stage-top a');
      await go('egitim-csf'); await p.click('[data-fwd]'); await p.waitForTimeout(80); await p.click('[data-quiz]'); await answerAll(true); await p.waitForTimeout(300);
      if (!await p.evaluate(() => JSON.parse(localStorage.getItem('cbs.course')).passed.csf)) errs.push('csf pass');
      await go('egitim-olay'); await forward(); await forward(); for (let i = 0; i < 8; i++) await lab(`[data-lab="${i},1"]`).click(); await shot('triyaj');
      await forward(); for (let i = 0; i < 6; i++) await lab(`[data-lab="${i},2"]`).click(); await forward(); await forward(); await forward(); await forward();
      for (const route of [[0, 0, 0, 0, 0, 0, 0, 0], [2, 3, 1, 1, 1, 2, 1, 1], [1, 2, 2, 2, 2, 1, 2, 2]]) {
        for (const [i, o] of route.entries()) { await lab(`.scene-opts [data-lab="${o}"]`).click(); await p.waitForTimeout(60); if (route[0] === 2 && i === 4) await shot('halmer'); }
        if (route[0] === 0 && !/8 karardan 8/.test(await lab('h3').textContent())) errs.push('halmer best');
        if (route[0] === 2) await shot('halmer-son');
        const [d] = await Promise.all([p.waitForEvent('download'), lab('[data-lab="save"]').click()]); await d.saveAs(`${out}/${name}-halmer-${route[0]}.txt`);
        await lab('[data-lab="again"]').click();
      }
      { const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > vp.width + 2) errs.push(`${name} overflow lab ${w}`); }
      /* uzman sınavı ve belgesi: önce kilitli, sekiz modülden sonra açık; temel belge etkilenmez */
      await go('egitim-uzman-final'); if (await p.evaluate(() => location.hash) !== '#egitim') errs.push('expert exam lock');
      await go('egitim-uzman-belge'); if (await p.locator('#cname').count()) errs.push('expert cert lock');
      const ids = await p.evaluate(() => window.EXPERT.map(m => m.id));
      await p.evaluate(ids => { const c = JSON.parse(localStorage.getItem('cbs.course')); ids.slice(0, -1).forEach(i => (c.passed[i] = true)); delete c.xfinal; localStorage.setItem('cbs.course', JSON.stringify(c)); }, ids); await p.goto(u + '#egitim-oncelik'); await p.reload(); await p.waitForTimeout(500);
      while (await p.locator('[data-fwd]').count()) { await p.click('[data-fwd]'); await p.waitForTimeout(50); }
      await p.click('[data-quiz]'); await answerAll(true); await p.waitForTimeout(400); await p.click('.stage a.solid[href="#egitim-uzman-final"]'); await p.waitForTimeout(400);
      await p.click('[data-start]'); await answerAll(false); await p.waitForTimeout(300); if (await p.evaluate(() => JSON.parse(localStorage.getItem('cbs.course')).xfinal)) errs.push('expert fail counted');
      await p.click('[data-start]'); await answerAll(true); await p.waitForTimeout(500); const x = await p.evaluate(() => JSON.parse(localStorage.getItem('cbs.course'))); if (x.xfinal?.score !== 24 || x.final) errs.push('expert score ' + JSON.stringify([x.xfinal, x.final]));
      await p.click('a[href="#egitim-uzman-belge"]'); await p.fill('#cname', 'Ayşe Örnek Öğrenci'); await p.click('.name .btn'); await p.waitForSelector('.cert img[src^="data:image/png"]');
      { const [d] = await Promise.all([p.waitForEvent('download'), p.click('#dl')]); if (!/uzman/.test(d.suggestedFilename())) errs.push('expert cert file'); await d.saveAs(`${out}/${name}-uzman-belge.png`); }
      await go('egitim-belge'); if (await p.locator('#cname').count()) errs.push('core cert opened');
      await go('egitim'); await p.screenshot({ path: `${out}/${name}-egitim.png`, fullPage: true });
      await p.evaluate(() => window.APP.setLang('en')); await go('egitim-uzman-belge'); await p.waitForSelector('.cert img[src^="data:image/png"]'); { const [d] = await Promise.all([p.waitForEvent('download'), p.click('#dl')]); await d.saveAs(`${out}/${name}-uzman-belge-en.png`); }
      await go('egitim-csf'); await go('egitim-olay');
    } catch (e) { errs.push(`${name} at ${step}: ${e.message.split('\n').slice(0, 14).join(' | ')}`); }
    await c.close();
  }));
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
