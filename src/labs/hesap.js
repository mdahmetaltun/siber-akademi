/* Hesaplayıcılar: tasarım etkisi, yaygınlık ve özet değeri. */
import { T, esc, lang } from '../kit.js';
import { load, store } from './store.js';

const num = (x, d = 1) => x.toLocaleString(lang() ? 'en' : 'tr', { maximumFractionDigits: d });
const pct = (x, d = 1) => (lang() ? `${num(x * 100, d)}%` : `%${num(x * 100, d)}`);
/* Standart normal dağılımın kuyruk olasılığı (Abramowitz ve Stegun 26.2.17). */
const tail = z => { const k = 1 / (1 + .2316419 * z); return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * k * (.31938153 + k * (-.356563782 + k * (1.781477937 + k * (-1.821255978 + k * 1.330274429)))); };

function sliders(el, id, defs, result){
  const v = load(id, Object.fromEntries(defs.map(d => [d.k, d.v])));
  const show = d => (d.fmt || num)(v[d.k], 2);
  el.innerHTML = `<div class="sliders">${defs.map(d => `<label><span>${T(...d.l)} <output data-out="${d.k}">${show(d)}</output></span><input type="range" data-s="${d.k}" min="${d.min}" max="${d.max}" step="${d.step}" value="${v[d.k]}"></label>`).join('')}</div><div data-res aria-live="polite">${result(v)}</div>`;
  el.oninput = e => { const k = e.target.dataset.s; if (!k) return; v[k] = +e.target.value; store(id, v); el.querySelector(`[data-out="${k}"]`).textContent = show(defs.find(d => d.k === k)); el.querySelector('[data-res]').innerHTML = result(v); };
}
const figures = list => `<dl class="figures">${list.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl>`;

export const nhesap = el => sliders(el, 'nhesap', [
  { k: 'a', l: ['Grup başına hayvan','Animals per group'], min: 2, max: 30, step: 1, v: 3 },
  { k: 'm', l: ['Hayvan başına hücre','Cells per animal'], min: 1, max: 60, step: 1, v: 10 },
  { k: 'r', l: ['Benzerlik (ICC)','Similarity (ICC)'], min: 0, max: 1, step: .05, v: .3 }
], v => {
  const deff = 1 + (v.m - 1) * v.r, eff = v.a * v.m / deff, fp = Math.min(1, 2 * tail(1.96 / Math.sqrt(deff)));
  return figures([[num(v.a * v.m, 0), T('Gözlem sayısı','Observations')], [num(eff), T('Etkin n','Effective n')], [num(deff), T('Tasarım etkisi','Design effect')], [pct(fp, 0), T('Bağımlılık yok sayılırsa yanlış pozitif','False positives if dependency is ignored')]])
    + `<p class="lab-why">${fp > .1 ? T(`%5 sandığınız yanlış pozitif oranı yaklaşık ${pct(fp, 0)}. Hücre eklemek yerine hayvan ekleyin ve farkı izleyin.`, `The false positive rate you believe is 5% is about ${pct(fp, 0)}. Add animals instead of cells and watch the difference.`) : T('Bağımlılığın etkisi küçük. Hayvan sayısı yine de tek başına genellemeyi belirler.','The effect of dependency is small. The number of animals still decides how far you can generalise.')} ${T('Hesap, hücre düzeyinde yapılan büyük örneklem testi için bir yaklaşıklıktır; hayvan sayısı azken gerçek durum daha belirsizdir.','The calculation approximates a large-sample test at cell level; with few animals the true picture is less certain.')}</p>`;
});

export const yaygin = el => sliders(el, 'yaygin', [
  { k: 'p', l: ['Yaygınlık','Prevalence'], min: .5, max: 50, step: .5, v: 10, fmt: x => pct(x / 100) },
  { k: 'se', l: ['Duyarlılık: hastayı yakalama','Sensitivity: catching the ill'], min: 50, max: 100, step: 1, v: 95, fmt: x => pct(x / 100) },
  { k: 'sp', l: ['Özgüllük: sağlamı ayırma','Specificity: clearing the healthy'], min: 50, max: 100, step: 1, v: 95, fmt: x => pct(x / 100) }
], v => {
  const N = 10000, ill = N * v.p / 100, tp = ill * v.se / 100, fn = ill - tp, tn = (N - ill) * v.sp / 100, fp = N - ill - tn, ppv = tp + fp ? tp / (tp + fp) : 0, acc = (tp + tn) / N, lazy = 1 - v.p / 100;
  return figures([[pct(ppv), T('Pozitif çıkan gerçekten hasta mı?','Is a positive really ill?')], [pct(acc), T('Doğruluk','Accuracy')], [num(fp, 0), T('10.000 kişide boşuna alarm','False alarms in 10,000')], [num(fn, 0), T('10.000 kişide kaçan hasta','Patients missed in 10,000')]])
    + `<p class="lab-why">${T(`Herkese “hasta değil” diyen bir modelin doğruluğu bu yaygınlıkta ${pct(lazy)} olurdu.`, `At this prevalence a model that tells everyone “not ill” would have an accuracy of ${pct(lazy)}.`)} ${acc < lazy ? T('Bu ayarda tembel model daha “doğru” görünüyor; doğruluk tek başına bu yüzden yetmez.','With these settings the lazy model looks more “accurate”; that is why accuracy alone is not enough.') : ''}</p>`;
});

export function ozet(el){
  const start = T('CA3, run03, 14.2 Hz','CA3, run03, 14.2 Hz'); let seq = 0;
  const hex = async data => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), b => b.toString(16).padStart(2, '0')).join('');
  if (!globalThis.crypto?.subtle) { el.innerHTML = `<p class="lab-why">${T('Tarayıcı bu hesabı yalnız güvenli bağlantıda yapar. Sayfayı localhost ya da https ile açın.','The browser does this calculation only on a secure connection. Open the page on localhost or https.')}</p>`; return; }
  el.innerHTML = `<div class="perm hash"><label><span>${T('Özgün kayıt','Original record')}</span><input value="${esc(start)}" readonly data-orig></label><label><span>${T('Sizin kopyanız: bir karakter değiştirin','Your copy: change one character')}</span><input value="${esc(start)}" data-copy></label></div><div data-res aria-live="polite"></div>
    <p><label class="file"><b>${T('Kendi dosyanızın özet değeri','The hash of your own file')}</b> <input type="file" data-file></label></p><div data-fileres aria-live="polite"></div>`;
  const run = async () => {
    const me = ++seq, enc = new TextEncoder(), copy = el.querySelector('[data-copy]').value;
    const [a, b] = await Promise.all([hex(enc.encode(start)), hex(enc.encode(copy))]); if (me !== seq) return;
    const same = a === b, diff = [...a].filter((c, i) => c !== b[i]).length;
    el.querySelector('[data-res]').innerHTML = `<p class="hash-val">${a}</p><p class="hash-val">${[...b].map((c, i) => (c === a[i] ? c : `<mark>${c}</mark>`)).join('')}</p><p class="lab-why"><b>${same ? T('Aynı. Kayıt değişmemiş.','Identical. The record has not changed.') : T(`Farklı: 64 karakterin ${diff} tanesi değişti.`, `Different: ${diff} of 64 characters changed.`)}</b> ${same ? '' : T('Değişikliğin küçük ya da büyük olması fark etmez.','It makes no difference whether the change is small or large.')}</p>`;
  };
  el.oninput = e => { if (e.target.dataset.copy !== undefined) run(); };
  el.onchange = async e => {
    const f = e.target.dataset.file !== undefined && e.target.files[0]; if (!f) return;
    const out = el.querySelector('[data-fileres]');
    if (f.size > 5e8) { out.innerHTML = `<p class="lab-why">${T('Bu dosya tarayıcı için çok büyük; yukarıdaki komutu kullanın.','This file is too large for the browser; use the command above.')}</p>`; return; }
    out.innerHTML = `<p class="hash-val">${await hex(await f.arrayBuffer())}</p><p class="lab-why">${T('Bu değeri tarihle birlikte defterinize yazın. Dosya bilgisayarınızdan çıkmadı.','Write this value in your notebook with the date. The file did not leave your computer.')}</p>`;
  };
  run();
}
