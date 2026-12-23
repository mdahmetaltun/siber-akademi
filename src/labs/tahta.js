/* Öncelik tahtası: altı alan, açık × etki, emek. */
import { T, t, esc } from '../kit.js';
import { load, store } from './store.js';

const AREAS = [['Kimlik ve erişim','Identity and access'], ['Veri koruma','Data protection'], ['Üçüncü taraf','Third parties'], ['İzleme','Monitoring'], ['Yedek ve kurtarma','Backup and recovery'], ['Olay hazırlığı','Incident readiness']];
const COLS = [['c', ['Mevcut','Current'], [0, 1, 2, 3]], ['g', ['Hedef','Target'], [0, 1, 2, 3]], ['i', ['Etki','Impact'], [1, 2, 3]], ['e', ['Emek','Effort'], [1, 2]]];
const EFFORT = { 1: ['Az','Low'], 2: ['Çok','High'] };
/* BiyoTek için örnek puanlar */
const DEMO = [[1, 3, 2, 1], [1, 3, 3, 2], [1, 3, 3, 1], [1, 3, 2, 2], [2, 3, 2, 1], [1, 2, 2, 1]].map(([c, g, i, e]) => ({ c, g, i, e }));
const EMPTY = AREAS.map(() => ({ c: 0, g: 0, i: 1, e: 1 }));

export function tahta(el){
  let v = load('tahta', DEMO.map(x => ({ ...x })));
  const result = () => {
    const list = v.map((x, n) => ({ ...x, n, p: Math.max(0, x.g - x.c) * x.i })).sort((a, b) => b.p - a.p || a.e - b.e), top = list.filter(x => x.p).slice(0, 3);
    const box = x => (!x.p ? T('Açık yok','No gap') : x.p >= 4 ? (x.e === 1 ? T('Hızlı kazanım','Quick win') : T('Büyük proje','Major project')) : x.e === 1 ? T('Ara iş','Fill-in') : T('Sonra','Later'));
    const quick = top.some(x => x.p >= 4 && x.e === 1), all3 = v.filter(x => x.i === 3).length;
    return `<ol class="rank">${list.map((x, k) => `<li class="${top.includes(x) ? 'top' : ''}"><b>${k + 1}. ${esc(t(AREAS[x.n]))}</b><span>${box(x)}</span><i style="--w:${x.p / 9}"></i><em>${Math.max(0, x.g - x.c)} × ${x.i} = ${x.p}</em></li>`).join('')}</ol>
      <p class="lab-why">${!top.length ? T('Henüz açık yok: hedef, mevcuttan yüksek olmalı.','No gaps yet: the target must be above the current level.') : `<b>${T('İlk üç işiniz','Your first three')}: ${top.map(x => esc(t(AREAS[x.n]))).join(', ')}.</b> ${quick ? T('İçinde en az bir hızlı kazanım var.','At least one is a quick win.') : T('İçinde hızlı kazanım yok: 30 günde görünür bir değişiklik olmayacak. Büyük işlerden birini küçük bir ilk adıma bölün.','There is no quick win: nothing visible will change in 30 days. Split one of the large jobs into a small first step.')}`}${all3 > 2 ? ` ${T(`${all3} alana etki 3 verdiniz; sıralama zayıflıyor. En çok iki alana 3 verin.`, `You gave an impact of 3 to ${all3} areas; the ranking weakens. Give 3 to two areas at most.`)}` : ''}</p>`;
  };
  const draw = () => {
    el.innerHTML = AREAS.map((a, n) => `<fieldset class="score"><legend>${esc(t(a))}</legend>${COLS.map(([k, l, o]) => `<label><span>${esc(t(l))}</span><select data-cell="${n},${k}">${o.map(x => `<option value="${x}" ${v[n][k] === x ? 'selected' : ''}>${k === 'e' ? esc(t(EFFORT[x])) : x}</option>`).join('')}</select></label>`).join('')}</fieldset>`).join('')
      + `<div data-res aria-live="polite">${result()}</div><p class="lab-buttons"><button type="button" class="btn small" data-lab="demo">${T('BiyoTek örneği','BiyoTek example')}</button> <button type="button" class="btn small" data-lab="empty">${T('Kendi laboratuvarım için boşalt','Clear for my own laboratory')}</button></p>`;
  };
  el.onchange = e => { const c = e.target.dataset.cell; if (!c) return; const [n, k] = c.split(','); v[n][k] = +e.target.value; store('tahta', v); el.querySelector('[data-res]').innerHTML = result(); };
  el.onclick = e => { const a = e.target.closest('[data-lab]')?.dataset.lab; if (!a) return; v = (a === 'demo' ? DEMO : EMPTY).map(x => ({ ...x })); store('tahta', v); draw(); };
  draw();
}
