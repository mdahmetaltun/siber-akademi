/* Yetki matrisi: her rol için yalnız gereken en düşük izin. */
import { T, t, esc } from '../kit.js';
import { load, store } from './store.js';

const LEVEL = [['Yok','None'], ['Oku','Read'], ['Yaz','Write'], ['Yönet','Manage']];
const RES = [['Ham cihaz verisi','Raw instrument data'], ['Proje analiz klasörü','Project analysis folder'], ['Müşteri sonuçları','Client results'], ['Cihaz ayarları','Instrument settings']];
/* ok: kabul edilen izinler */
const ROLES = [
  { n: ['Doktora öğrencisi','PhD student'], d: ['Kendi projesini analiz ediyor.','Analyses their own project.'], ok: [[1], [2], [0], [0, 1]],
    why: ['Ham veriyi okur, analizini kendi klasörüne yazar. Müşteri sonuçlarıyla işi yoktur.','Reads raw data and writes the analysis to their own folder. Has no business with client results.'] },
  { n: ['Cihaz sorumlusu','Instrument manager'], d: ['Cihazı ayarlar, bakımını yapar.','Sets up and maintains the instrument.'], ok: [[1], [0, 1], [0, 1], [3]],
    why: ['Ayarı yönetir, ama ham veriyi değiştiremez: cihazı ayarlayan kişinin sonucu da değiştirebilmesi görev ayrılığını bozar.','Manages the settings but cannot change raw data: if the person who sets up the instrument could also change results, duties would not be separated.'] },
  { n: ['Kalite sorumlusu','Quality manager'], d: ['Kayıtları denetler.','Audits the records.'], ok: [[1], [1], [1], [1]],
    why: ['Her şeyi görür, hiçbir şeyi değiştirmez. Denetleyenin yazma izni kanıtı zayıflatır.','Sees everything, changes nothing. Write access for an auditor weakens the evidence.'] },
  { n: ['Müşteri teknisyeni','Client technician'], d: ['Haftada bir gelip kendi numunesini çalıştırır.','Comes once a week to run their own samples.'], ok: [[0, 1], [0], [1], [0]],
    why: ['Yalnız kendi sonucunu okur; başka müşterilerin klasörünü adıyla bile görmemelidir. Yöntemi cihaz sorumlusu yükler.','Reads only their own results and should not even see the names of other clients’ folders. The instrument manager loads the method.'] },
  { n: ['Tedarikçi mühendisi','Vendor engineer'], d: ['Yılda iki kez uzaktan bakım yapar.','Does remote maintenance twice a year.'], ok: [[0], [0], [0], [2, 3]],
    why: ['Ayara erişir, veriye değil. İzin yalnız bakım süresince, kişiye özel hesapla ve kayıtlı oturumla açılır.','Reaches the settings, not the data. Access opens only during maintenance, with a personal account and a recorded session.'] }
];
const fresh = () => ({ v: ROLES.map(() => RES.map(() => '')), shown: false });

export function yetki(el){
  let st = load('yetki', fresh());
  const verdict = (i, j) => { const v = +st.v[i][j], ok = ROLES[i].ok[j]; return ok.includes(v) ? 'good' : v > Math.max(...ok) ? 'high' : 'low'; };
  const cells = () => ROLES.flatMap((_, i) => RES.map((_, j) => verdict(i, j)));
  const draw = () => {
    const full = st.v.flat().every(v => v !== ''), all = st.shown ? cells() : [];
    const n = k => all.filter(x => x === k).length;
    el.innerHTML = `${ROLES.map((r, i) => `<div class="lab-item"><p><b>${esc(t(r.n))}.</b> ${esc(t(r.d))}</p><div class="perm">${RES.map((x, j) => { const v = st.shown ? verdict(i, j) : ''; return `<label class="${v}"><span>${esc(t(x))}</span><select data-cell="${i},${j}" ${st.shown ? 'disabled' : ''}><option value="">${T('Seçin','Choose')}</option>${LEVEL.map((l, k) => `<option value="${k}" ${st.v[i][j] === String(k) ? 'selected' : ''}>${esc(t(l))}</option>`).join('')}</select>${st.shown ? `<em>${v === 'good' ? T('Uygun','Right') : `${v === 'high' ? T('Fazla','Too much') : T('Yetersiz','Too little')}: ${r.ok[j].map(k => esc(t(LEVEL[k]))).join(' / ')}`}</em>` : ''}</label>`; }).join('')}</div>${st.shown ? `<p class="lab-why">${esc(t(r.why))}</p>` : ''}</div>`).join('')}
      ${st.shown ? `<div class="lab-why" role="status"><b>${T(`20 hücreden ${n('good')} tanesi uygun.`, `${n('good')} of 20 cells are right.`)}</b> ${T(`${n('high')} fazla, ${n('low')} yetersiz izin verdiniz.`, `You gave ${n('high')} too much and ${n('low')} too little.`)} ${n('high') > n('low') ? T('Fazla izin sessizdir: kimse şikâyet etmez, olay günü ortaya çıkar.','Too much access is silent: nobody complains, and it surfaces on the day of the incident.') : n('low') ? T('Yetersiz izin hemen fark edilir ve düzeltilir; ama uzun sürerse insanlar parola paylaşmaya başlar.','Too little access is noticed and fixed quickly; but if it lasts, people start sharing passwords.') : T('Şimdi aynı tabloyu kendi laboratuvarınız için çizin.','Now draw the same table for your own laboratory.')}</div><button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>`
        : `<button type="button" class="btn small solid" data-lab="check" ${full ? '' : 'disabled'}>${T('Karşılaştır','Compare')}</button>`}`;
  };
  el.onchange = e => {
    const c = e.target.dataset.cell; if (!c) return;
    const [i, j] = c.split(',').map(Number); st.v[i][j] = e.target.value; store('yetki', st);
    const b = el.querySelector('[data-lab="check"]'); if (b) b.disabled = !st.v.flat().every(v => v !== '');
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    if (b.dataset.lab === 'again') st = fresh(); else st.shown = true;
    store('yetki', st); draw(); if (st.shown) el.querySelector('[role=status]').scrollIntoView({ block: 'center' });
  };
  draw();
}
