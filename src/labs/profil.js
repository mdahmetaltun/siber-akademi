/* HelixLab profil oluşturucu: puanla, sırala, uzmanla karşılaştır, üç eylem yaz, CSV indir. */
import { S, T, t, esc } from '../kit.js';
import { load, store, keepFocus, saveText } from './store.js';
import { CATS, FNS } from './helix.js';

const FIELDS = [['act', ['Eylem','Action']], ['role', ['Sorumlu rol','Responsible role']], ['by', ['Ne zamana kadar','By when']], ['how', ['Bittiği nasıl anlaşılır','How you know it is done']]];
const fresh = () => ({ s: {}, plan: [{}, {}, {}], expert: false });

export function profil(el){
  let st = { ...fresh(), ...load('profil', {}) };
  const row = id => st.s[id] || {};
  const full = id => row(id).c && row(id).g && row(id).i;
  const count = () => CATS.filter(c => full(c.id)).length;
  const gaps = () => CATS.filter(c => full(c.id)).map(c => { const r = row(c.id), d = Math.max(0, r.g - r.c); return { c, d, p: d * r.i }; }).filter(x => x.p > 0).sort((a, b) => b.p - a.p || b.d - a.d);
  const avg = k => FNS.map(f => { const v = CATS.filter(c => c.id.startsWith(f)).map(c => row(c.id)[k]).filter(Boolean); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; });
  const seg = (id, k, max, label) => `<div class="score-pick" role="group" aria-label="${id} ${label}"><span>${label}</span>${Array.from({ length: max }, (_, n) => `<button type="button" data-k="${id}-${k}-${n + 1}" data-lab="s,${id},${k},${n + 1}" aria-pressed="${row(id)[k] === n + 1}">${n + 1}</button>`).join('')}</div>`;
  const range = r => r[0] === r[1] ? r[0] : `${r[0]}–${r[1]}`;
  const inside = (v, r) => v >= r[0] && v <= r[1];

  const draw = () => {
    const n = count(), done = n === CATS.length, list = gaps();
    el.innerHTML = `
    <p class="lab-key">${T('Mevcut ve hedef: 1 kısmi, 2 risk bilgili, 3 tekrarlanabilir, 4 uyarlanabilir. Etki: 1 düşük, 2 orta, 3 yüksek.','Current and target: 1 partial, 2 risk informed, 3 repeatable, 4 adaptive. Impact: 1 low, 2 medium, 3 high.')}</p>
    <div class="profile">${CATS.map(c => `<div class="lab-item"><p><b>${c.id} ${esc(t(c.name))}</b><br>${esc(t(c.ev))}</p>
      <div class="scores">${seg(c.id, 'c', 4, T('Mevcut','Current'))}${seg(c.id, 'g', 4, T('Hedef','Target'))}${seg(c.id, 'i', 3, T('Etki','Impact'))}</div>
      ${row(c.id).g < row(c.id).c ? `<p class="lab-why">${T('Hedef mevcuttan düşük. Korumayı azaltmak bilinçli bir karar olmalı.','The target is below the current score. Reducing protection should be a deliberate decision.')}</p>` : ''}
      ${st.expert && done ? `<p class="lab-why"><b>${inside(row(c.id).c, c.c) && inside(row(c.id).g, c.g) ? T('Uzman aralığında.','Within the expert range.') : T('Uzman aralığının dışında.','Outside the expert range.')}</b> ${T('Uzman','Expert')}: ${T('mevcut','current')} ${range(c.c)}, ${T('hedef','target')} ${range(c.g)}. ${esc(t(c.why))}</p>` : ''}</div>`).join('')}</div>
    <p class="lab-status" role="status">${n}/${CATS.length} ${T('kategori puanlandı','categories scored')}</p>
    ${n ? `<div class="profile-out"><figure>${S.radar([{ values: avg('c'), color: 'var(--lichen)', fill: 'color-mix(in srgb,var(--lichen) 25%,transparent)' }, { values: avg('g'), color: 'var(--cobalt)', dash: true }], FNS, { label: T('Fonksiyon ortalamaları: mevcut ve hedef','Function averages: current and target') })}<figcaption>${T('Yeşil mevcut, kesikli hedef. Ortalama yalnız genel görünüm içindir; karar satırlardan verilir.','Green is current, dashed is target. The average is only an overview; decide from the rows.')}</figcaption></figure>
      <div><h3>${T('Önceliğe göre açıklar','Gaps by priority')}</h3>${list.length ? `<ol class="gaps">${list.slice(0, 6).map(x => `<li><b>${x.c.id}</b> ${esc(t(x.c.name))} <span>${x.d} × ${row(x.c.id).i} = ${x.p}</span></li>`).join('')}</ol>` : `<p>${T('Puanladığınız satırlarda henüz açık yok.','No gaps yet in the rows you scored.')}</p>`}</div></div>` : ''}
    ${done && !st.expert ? `<button type="button" class="btn solid" data-k="expert" data-lab="expert">${T('Uzman yorumunu aç','Open the expert reading')}</button>` : ''}
    ${done ? `<h3>${T('Üç eylem','Three actions')}</h3><p>${T('En üstteki açıklardan üçünü seçin. En az biri bu ay bitebilsin.','Choose three of the top gaps. At least one should be possible this month.')}</p>
      ${st.plan.map((a, i) => `<fieldset class="plan"><legend>${i + 1}</legend><label>${T('Kategori','Category')}<select data-plan="${i},cat"><option value="">${T('Seçin','Choose')}</option>${CATS.map(c => `<option value="${c.id}" ${a.cat === c.id ? 'selected' : ''}>${c.id} ${esc(t(c.name))}</option>`).join('')}</select></label>${FIELDS.map(([k, l]) => `<label>${t(l)}<input type="text" maxlength="240" data-plan="${i},${k}" value="${esc(a[k] || '')}"></label>`).join('')}</fieldset>`).join('')}
      <p class="lab-status" data-check role="status">${check()}</p>
      <div class="row"><button type="button" class="btn solid" data-lab="csv">${T('Profili ve planı indir (CSV)','Download profile and plan (CSV)')}</button><button type="button" class="btn" data-k="again" data-lab="again">${T('Baştan başla','Start over')}</button></div>` : ''}`;
  };
  function check(){
    const cats = st.plan.map(a => a.cat).filter(Boolean);
    if (st.plan.some(a => !a.cat || FIELDS.some(([k]) => !a[k]?.trim()))) return T('Her satırda beş alan da dolu olmalı.','All five fields are needed in every row.');
    if (new Set(cats).size < 3) return T('Üç farklı açığı hedefleyin.','Target three different gaps.');
    const top = gaps().slice(0, 5).map(x => x.c.id);
    if (!cats.some(c => top.includes(c))) return T('Hiçbir eylem en öncelikli beş açığa değmiyor. Gerekçeniz var mı?','None of the actions touches the top five gaps. Do you have a reason?');
    return T('Plan tamam. Son sınama: başka biri bu ölçütlere bakıp işin bittiğini söyleyebilir mi?','The plan is complete. Last test: could someone else use these measures to say the work is done?');
  }
  function csv(){
    /* Formül olarak yorumlanabilecek hücreler metne çevrilir. */
    const q = v => { let s = String(v ?? ''); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
    const lines = [[T('Kategori','Category'), T('Ad','Name'), T('Mevcut','Current'), T('Hedef','Target'), T('Etki','Impact'), T('Açık','Gap'), T('Öncelik','Priority'), T('Kanıt','Evidence')],
      ...CATS.map(c => { const r = row(c.id), d = Math.max(0, r.g - r.c); return [c.id, t(c.name), r.c, r.g, r.i, d, d * r.i, t(c.ev)]; }), [],
      [T('Eylem','Action'), T('Kategori','Category'), ...FIELDS.slice(1).map(f => t(f[1]))], ...st.plan.map(a => [a.act, a.cat, a.role, a.by, a.how]), [],
      [T('HelixLab kurgusaldır. 1–4 ölçeği eğitim uyarlamasıdır, resmî NIST puanı değildir.','HelixLab is fictional. The 1–4 scale is a teaching adaptation, not an official NIST score.')]];
    saveText('helixlab-profil.csv', lines.map(l => l.map(q).join(';')).join('\r\n'), 'text/csv');
  }
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    const [k, id, f, v] = b.dataset.lab.split(',');
    if (k === 'csv') return csv();
    if (k === 's') st.s[id] = { ...row(id), [f]: +v };
    else if (k === 'expert') st.expert = true;
    else if (k === 'again') st = fresh();
    store('profil', st); keepFocus(el, draw);
  };
  el.oninput = e => {
    const p = e.target.dataset.plan; if (!p) return;
    const [i, k] = p.split(','); st.plan[i] = { ...st.plan[i], [k]: e.target.value };
    store('profil', st); el.querySelector('[data-check]').textContent = check();
  };
  draw();
}
