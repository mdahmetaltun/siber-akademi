/* Laboratuvar planında zayıf noktaları işaretleme. Plan kurgusaldır. */
import { T, t, esc } from '../kit.js';
import { load, store, keepFocus } from './store.js';

const ROOMS = [[10,10,200,120,['Makine dairesi','Plant room']], [220,10,250,120,['Muhafaza odası','Containment room']], [480,10,210,120,['Cihaz odası','Instrument room']], [10,140,680,56,['Koridor','Corridor']], [10,206,220,120,['Dondurucular','Freezers']], [240,206,210,120,['Toplantı odası','Meeting room']], [460,206,230,120,['Yıkama ve atık','Washing and waste']]];
const P = [
  { x: 60, y: 90, bad: 1, s: ['Havalandırma denetleyicisi: yüklenici, “kolay bağlanmak için” SIM kartlı bir modem takmış.','Ventilation controller: the contractor fitted a modem with a SIM card “to connect easily”.'], w: ['Kurum ağını tümüyle dolanan, kimsenin görmediği bir kapı.','A door nobody sees that bypasses the institution’s network entirely.'] },
  { x: 290, y: 90, bad: 0, s: ['Basınç ekranı: yanında ağa bağlı olmayan, kalibre edilmiş ikinci bir gösterge var.','Pressure display: next to it there is a second, calibrated gauge that is not on the network.'], w: ['Ekrandaki iddiayı bağımsız olarak doğrulayabiliyorsunuz.','You can verify the claim on the screen independently.'] },
  { x: 60, y: 285, bad: 1, s: ['Dondurucu alarmı: tek kişiye SMS gidiyor, son deneme tarihi bilinmiyor.','Freezer alarm: texts go to one person; nobody knows when it was last tested.'], w: ['Tek nokta arızası ve denenmemiş zincir. Üç kişi ve aylık uçtan uca deneme gerekir.','A single point of failure and an untested chain. It needs three people and a monthly end-to-end test.'] },
  { x: 550, y: 90, bad: 0, s: ['Cihaz bilgisayarı: eski sistem, ayrı ağda, internetsiz, USB denetimli.','Instrument PC: old system, on a separate network, no internet, USB controlled.'], w: ['Yamalanamıyor ama telafi edici kontroller yerinde.','It cannot be patched, but compensating controls are in place.'] },
  { x: 345, y: 285, bad: 1, s: ['Gizli projelerin konuşulduğu toplantı odasında sesli asistan açık duruyor.','A voice assistant is on in the meeting room where confidential projects are discussed.'], w: ['Odadaki konuşmayı işleyen bir mikrofon. Bu odadan çıkarılır.','A microphone that processes speech in the room. Remove it from here.'] },
  { x: 250, y: 172, bad: 1, s: ['Koridor panosunda acil durum planı, kat planı ve alarm kapatma kodu asılı.','The corridor board shows the emergency plan, the floor plan and the code that turns off the alarm.'], w: ['Tahliye krokisi asılmalı; alarm kodu ve ayrıntılı plan asılmamalı.','The evacuation sketch belongs there; the alarm code and detailed plan do not.'] },
  { x: 460, y: 172, bad: 1, s: ['Koridor kamerası fabrika parolasıyla, misafir ağında çalışıyor.','The corridor camera runs with its factory password on the guest network.'], w: ['Ziyaretçi, kimin ne zaman girdiğini izleyebilir. Görüntü aynı zamanda kişisel veridir.','A visitor could watch who comes and goes. The images are also personal data.'] },
  { x: 520, y: 285, bad: 0, s: ['Otoklav: döngü kaydı imzalı, düzenli biyolojik indikatör deneniyor.','Autoclave: cycle records are signed and biological indicators are tested regularly.'], w: ['Ekrana değil biyolojik kanıta dayanıyor.','It relies on biological evidence, not on the screen.'] },
  { x: 410, y: 90, bad: 0, s: ['Kartlı giriş: ayrılanların kartı aynı gün kapanıyor, kayıt süresi yazılı.','Card entry: leavers’ cards are closed the same day and the retention period is written down.'], w: ['Hem güvenlik hem kişisel veri kuralı karşılanmış.','Both the security and the personal data rule are met.'] },
  { x: 160, y: 90, bad: 1, s: ['Jeneratörün web ekranı ofis ağındaki herkesin tarayıcısından açılıyor.','The generator’s web page opens in the browser of anyone on the office network.'], w: ['Komut verebilen bir ekran, herkesin erişiminde. Ara bölgeden salt okunur kopya yeter.','A screen that can give commands is within everyone’s reach. A read-only copy in the intermediate zone is enough.'] }
];
export function plan(el){
  let st = load('plan', { marks: [], shown: false });
  const draw = () => {
    const hit = st.marks.filter(i => P[i].bad).length, extra = st.marks.length - hit;
    const cls = i => (st.shown ? (P[i].bad ? 'weak' : st.marks.includes(i) ? 'extra' : 'fine') : st.marks.includes(i) ? 'on' : '');
    el.innerHTML = `<p class="lab-status" role="status">${st.shown ? T(`Altı zayıf noktadan ${hit} tanesini buldunuz${extra ? `, ${extra} sağlam noktayı da işaretlediniz` : ''}.`, `You found ${hit} of six weak points${extra ? ` and also marked ${extra} sound ones` : ''}.`) : T(`${st.marks.length} nokta işaretlendi`, `${st.marks.length} points marked`)}</p>
      <svg class="floor" viewBox="0 0 700 336" role="img" aria-label="${T('Laboratuvar planı, on numaralı nokta','Laboratory plan with ten numbered points')}">${ROOMS.map(([x, y, w, h, n]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text x="${x + 12}" y="${y + 26}">${esc(t(n))}</text>`).join('')}${P.map((p, i) => `<g data-lab="m,${i}" class="${cls(i)}"><circle cx="${p.x}" cy="${p.y}" r="19"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle">${i + 1}</text></g>`).join('')}</svg>
      <ol class="points-list">${P.map((p, i) => `<li>${st.shown ? `<div class="pt ${cls(i)}"><b>${i + 1}. ${p.bad ? T('Zayıf nokta','Weak point') : T('Sağlam','Sound')}</b> ${esc(t(p.s))}<p>${esc(t(p.w))}</p></div>` : `<button type="button" class="pt ${cls(i)}" data-k="m${i}" data-lab="m,${i}" aria-pressed="${st.marks.includes(i)}"><b>${i + 1}.</b> ${esc(t(p.s))}</button>`}</li>`).join('')}</ol>
      ${st.shown ? `<button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>` : `<button type="button" class="btn small solid" data-k="go" data-lab="go" ${st.marks.length ? '' : 'disabled'}>${T('Karşılaştır','Compare')}</button>`}`;
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    const [a, v] = b.dataset.lab.split(',');
    if (a === 'again') st = { marks: [], shown: false };
    else if (a === 'go') st.shown = true;
    else if (!st.shown) st.marks = st.marks.includes(+v) ? st.marks.filter(x => x !== +v) : [...st.marks, +v];
    store('plan', st); keepFocus(el, draw);
  };
  draw();
}
