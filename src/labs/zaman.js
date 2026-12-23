/* Saatler: bozuk saatlerle olay sırası ve bildirim sürelerinin hesabı. */
import { T, t, esc, lang } from '../kit.js';
import { load, store, keepFocus } from './store.js';

/* off: saatin gerçeğe göre dakika farkı (eksi: geri kalmış). Gerçek saat = görünen − off. */
const LOGS = [
  { at: 129, off: -12, src: ['Cihaz bilgisayarı','Instrument PC'], s: ['Bilinmeyen bir program çalıştı','An unknown program ran'] },
  { at: 134, off: 0, src: ['Kimlik hizmeti','Identity service'], s: ['Yeni bir ülkeden, sorumlunun hesabıyla giriş','Login with the manager’s account from a new country'] },
  { at: 136, off: -25, src: ['Dondurucu alarm modülü','Freezer alarm module'], s: ['Modül sustu','The module went silent'] },
  { at: 146, off: 0, src: ['Güvenlik duvarı','Firewall'], s: ['Dışarıya 18 GB aktarım başladı','An 18 GB outbound transfer began'] },
  { at: 157, off: 7, src: ['LIMS','LIMS'], s: ['Bir sonuç değiştirildi','A result was changed'] }
];
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const real = l => l.at - l.off;
const TRUE = LOGS.map((_, i) => i).sort((a, b) => real(LOGS[a]) - real(LOGS[b]));

export function saat(el){
  let st = load('saat', { pick: [] });
  const draw = () => {
    const done = st.pick.length === LOGS.length, right = done && st.pick.every((x, i) => x === TRUE[i]);
    el.innerHTML = `<p>${T('Kayıtlara, gerçekleştikleri sırayla dokunun. Merkezî saat doğru kabul edilir.','Tap the entries in the order they really happened. The central clock is taken as correct.')}</p>
      <ol class="points-list">${LOGS.map((l, i) => { const n = st.pick.indexOf(i); return `<li><button type="button" class="pt ${done ? (st.pick[n] === TRUE[n] ? 'fine' : 'weak') : n >= 0 ? 'on' : ''}" data-k="l${i}" data-lab="${i}" ${n >= 0 ? 'aria-disabled="true"' : ''}><b>${n >= 0 ? `${n + 1}. ` : ''}${hm(l.at)} · ${esc(t(l.src))}</b> ${esc(t(l.s))}<br>${l.off ? T(`Bu saat ${Math.abs(l.off)} dakika ${l.off < 0 ? 'geri' : 'ileri'}.`, `This clock is ${Math.abs(l.off)} minutes ${l.off < 0 ? 'slow' : 'fast'}.`) : T('Merkezî saatle eşit.','Matched to the central clock.')}</button></li>`; }).join('')}</ol>
      ${done ? `<div class="lab-why" role="status"><b>${right ? T('Doğru sıra.','The right order.') : T('Gerçek sıra farklı.','The true order is different.')}</b><ol>${TRUE.map(i => `<li><b>${hm(real(LOGS[i]))}</b> ${esc(t(LOGS[i].s))}</li>`).join('')}</ol><p>${T('Düzeltilmemiş saatlere bakan biri, programın girişten önce çalıştığını görür ve içeriden birini suçlardı. Gerçekte önce hesap ele geçirildi. Alarm modülünün en son susması da biyogüvenlik sorumlusunu en baştan aramak gerektiğini gösterir.','Someone reading the uncorrected clocks would see the program run before the login and blame an insider. In truth the account was taken first. That the alarm module went silent last also shows why the biosafety officer must be called from the start.')}</p></div>` : ''}
      ${st.pick.length ? `<button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>` : ''}`;
  };
  el.onclick = e => {
    const v = e.target.closest('[data-lab]')?.dataset.lab; if (!v) return;
    if (v === 'again') st = { pick: [] };
    else if (!st.pick.includes(+v)) st.pick.push(+v); else return;
    store('saat', st); keepFocus(el, draw);
  };
  draw();
}

const pad = n => String(n).padStart(2, '0');
const local = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
export function sure(el){
  const st = load('sure', { at: '', data: true, cyber: true, con: '24' });
  const show = d => d.toLocaleString(lang() ? 'en-GB' : 'tr-TR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const result = () => {
    const d = new Date(st.at); if (!st.at || isNaN(d)) return `<p class="lab-why">${T('Olayı öğrendiğiniz tarih ve saati girin.','Enter the date and time you learned of the incident.')}</p>`;
    const plus = h => show(new Date(d.getTime() + h * 36e5)), con = Math.min(720, Math.max(0, +st.con || 0));
    const rows = [
      st.cyber && [T('Hemen','Now'), T('Siber Güvenlik Başkanlığı','Cyber Security Presidency'), T('Gecikmeksizin (7545, m. 7). Yürürlükte.','Without delay (7545, Art. 7). In force.')],
      st.cyber && [plus(12), T('İlk bildirim, 12 saat','First notice, 12 hours'), T('TASLAK yönetmelik; kesinleşmemiştir. Kendi hedefiniz olarak kullanın.','DRAFT regulation, not final. Use it as your own target.')],
      con && [plus(con), T(`Müşteri ya da ortak, ${con} saat`, `Client or partner, ${con} hours`), T('Sözleşmenizdeki süre.','The period in your contract.')],
      st.data && [plus(72), T('KVK Kurulu, 72 saat','Data Protection Board, 72 hours'), T('En geç an; hafta sonu süreyi durdurmaz. Yürürlükte.','The latest moment; weekends do not stop the clock. In force.')],
      st.data && [T('Makul en kısa süre','As soon as possible'), T('Etkilenen kişiler','People affected'), T('Kimlerin etkilendiği belli olunca. Yürürlükte.','Once it is clear who is affected. In force.')]
    ].filter(Boolean);
    return `<ol class="deadlines">${rows.map(([a, b, c]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span><p>${esc(c)}</p></li>`).join('')}</ol><p class="lab-why">${T('Hesap bilgisayarınızın saat dilimine göredir ve hukuki görüş değildir.','The calculation uses your computer’s time zone and is not legal advice.')}</p>`;
  };
  el.innerHTML = `<div class="perm"><label><span>${T('Öğrenme anı','Moment of learning')}</span><input type="datetime-local" data-f="at" value="${esc(st.at)}"></label><label><span>${T('Sözleşmedeki süre (saat)','Period in the contract (hours)')}</span><input type="number" min="0" max="720" data-f="con" value="${esc(st.con)}"></label></div>
    <p class="checks"><label><input type="checkbox" data-f="data" ${st.data ? 'checked' : ''}> ${T('Kişisel veri etkilendi','Personal data are affected')}</label><label><input type="checkbox" data-f="cyber" ${st.cyber ? 'checked' : ''}> ${T('Siber olay','It is a cyber incident')}</label></p>
    <p><button type="button" class="btn small" data-lab="now">${T('Şimdi öğrendim','I have just learned of it')}</button></p><div data-res aria-live="polite">${result()}</div>`;
  const update = () => { store('sure', st); el.querySelector('[data-res]').innerHTML = result(); };
  el.oninput = e => { const k = e.target.dataset.f; if (!k) return; st[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; update(); };
  el.onclick = e => { if (e.target.closest('[data-lab]')) { st.at = local(new Date()); el.querySelector('[data-f="at"]').value = st.at; update(); } };
}
