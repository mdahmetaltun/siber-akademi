/* Uygulayıcı kademesinin kendine özgü denemeleri; e2e-dersler.cjs çağırır. */
const fs = require('fs');
module.exports = ({ L, p, out, name }) => ({
  async uclu(){
    for (const k of ['serum', 'dondurucu', 'sitometri', 'go']) await L(`[data-lab="${k}"]`).click();
    const bad = /4 tanesi kalıcı|4 permanent/.test(await L('[role=status]').textContent()); await L('[data-lab="again"]').click();
    for (const k of ['alarm', 'yedek', 'kod', 'go']) await L(`[data-lab="${k}"]`).click();
    return bad && /0 tanesi kalıcı|0 permanent/.test(await L('[role=status]').textContent());
  },
  async riskkaydi(){
    for (const [k, v] of Object.entries({ z: '=1+1', o: 'olay', v: 'varlık <b>', s: 'sonuç', w: 'görev', d: 'Mart' })) await L(`[data-cell="0,${k}"]`).fill(v);
    for (const k of ['p', 'e']) await L(`[data-cell="0,${k}"]`).selectOption('2');
    const [d] = await Promise.all([p.waitForEvent('download'), L('[data-lab="csv"]').click()]); await d.saveAs(`${out}/${name}-risk.csv`);
    return /"'=1\+1"/.test(fs.readFileSync(`${out}/${name}-risk.csv`, 'utf8')) && /varlık <b>/.test(await L('[data-foot="0"]').textContent()) && /Önce bunu|first/.test(await L('[data-foot="0"]').textContent());
  },
  async yzkayit(){
    await L('[data-cell="0,a"]').fill('araç'); await L('[data-cell="0,v"]').selectOption('3'); await L('[data-cell="0,y"]').selectOption('2');
    return /Durdurun|Stop/.test(await L('[data-foot="0"]').textContent());
  },
  async nhesap(){ const set = (k, v) => L(`[data-s="${k}"]`).evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    await set('a', 3); await set('m', 10); await set('r', 1); /* tam bağımlılıkta etkin n hayvan sayısına eşittir */
    const full = await L('.figures dd').nth(1).textContent(); await set('r', 0); const none = await L('.figures dd').allTextContents(); await set('r', .2);
    return full === '3' && none[1] === '30' && /^%?5%?$/.test(none[3]); },
  async yaygin(){ await L('[data-s="p"]').evaluate(e => { e.value = 1; e.dispatchEvent(new Event('input', { bubbles: true })); }); return /16[.,]1/.test(await L('.figures dd').first().textContent()); },
  async ozet(){ await L('[data-copy]').fill('CA3, run03, 14.3 Hz'); await p.waitForTimeout(200); await L('[data-file]').setInputFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('abc') }); await p.waitForTimeout(200);
    return await L('mark').count() > 40 && /ba7816bf/.test(await L('[data-fileres]').textContent()); }
});
