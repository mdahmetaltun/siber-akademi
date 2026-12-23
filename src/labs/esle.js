/* Olayları CSF kategorilerine bağlama. */
import { T, t, esc } from '../kit.js';
import { load, store, keepFocus } from './store.js';
import { CATS } from './helix.js';

const EVENTS = [
  { s: ['Cuma 18.30. “Dizileyici tedarikçisinden” gelen e-posta, Pazartesiden önce bir bağlantıdan acil güncelleme kurulmasını istiyor.','Friday 18:30. An email “from the sequencer vendor” asks for an urgent update to be installed from a link before Monday.'],
    ok: { 'GV.SC': ['Tedarikçinin sizinle hangi kanaldan iletişim kuracağı önceden kararlaştırılmamış.','No channel was agreed for how the vendor contacts you.'], 'PR.AT': ['Personel aciliyet ve sahte gönderen işaretini tanımalı.','Staff need to recognise urgency and a fake sender.'], 'PR.AA': ['Uzaktan erişim ve kurulum yetkisi kişiye bağlı ve denetimli olmalı.','Remote access and installation rights should be personal and controlled.'] } },
  { s: ['Geçen hafta. Dondurucu alarm SMS’leri üç gündür gelmiyor. Bir numune kontrolüne kadar kimse fark etmedi.','Last week. Freezer alarm texts had stopped for three days. Nobody noticed until a sample check.'],
    ok: { 'DE.CM': ['Alarmın çalıştığı varsayılıyordu; izlemenin kendisi izlenmiyordu.','The alarm was assumed to work; nobody monitored the monitoring.'], 'ID.AM': ['Alarm modülü bir varlık olarak listede ve sahipli değildi.','The alarm module was not listed as an asset with an owner.'], 'RS.MA': ['Alarm sustuğunda kimin ne yapacağı yazılı değildi.','It was not written down who does what when the alarm goes silent.'] } },
  { s: ['Dün. Bir öğrenci, proje kodları ve donör yaşları olan müşteri listesini düzenletmek için herkese açık bir YZ sohbet botuna yapıştırdı.','Yesterday. A student pasted a client list with project codes and donor ages into a public AI chatbot to have it formatted.'],
    ok: { 'PR.DS': ['Müşteri verisi kurumun denetimi dışına çıktı.','Client data left the institution’s control.'], 'GV.PO': ['Hangi verinin hangi araca girebileceğini söyleyen yazılı kural yoktu.','No written rule said which data may go into which tool.'], 'PR.AT': ['Öğrenci bunun sorun olduğunu bilmiyordu.','The student did not know this was a problem.'] } }
];

export function esle(el){
  let st = load('esle', { picks: [[], [], []], shown: [false, false, false] });
  const draw = () => {
    el.innerHTML = EVENTS.map((ev, i) => {
      const p = st.picks[i], shown = st.shown[i], good = p.filter(c => ev.ok[c]);
      return `<div class="lab-item"><p>${esc(t(ev.s))}</p><div class="seg cats-pick" role="group" aria-label="${T('Kategoriler','Categories')}">${CATS.map(c => `<button type="button" data-k="${i}-${c.id}" data-lab="${i},${c.id}" aria-pressed="${p.includes(c.id)}" class="${shown ? (ev.ok[c.id] ? 'good' : p.includes(c.id) ? 'bad' : '') : ''}"><b>${c.id}</b> ${esc(t(c.name))}</button>`).join('')}</div>
      ${shown ? `<div class="lab-why"><b>${good.length} / ${Object.keys(ev.ok).length} ${T('temel kategoriyi buldunuz.','of the main categories found.')}</b><ul>${Object.entries(ev.ok).map(([c, w]) => `<li><b>${c}</b>: ${esc(t(w))}</li>`).join('')}</ul>${p.some(c => !ev.ok[c]) ? `<p>${T('Kırmızı seçimleriniz yanlış olmayabilir; gerekçesini kurabiliyorsanız tartışmaya değer. Burada ilk bakılacak yerler yeşillerdir.','Your red choices may not be wrong; if you can give a reason they are worth discussing. The green ones are where to look first.')}</p>` : ''}</div>`
        : `<button type="button" class="btn small solid" data-k="${i}-check" data-lab="${i},check" ${p.length < 2 ? 'disabled' : ''}>${p.length < 2 ? T('En az iki kategori seçin','Choose at least two') : T('Karşılaştır','Compare')}</button>`}</div>`;
    }).join('') + (st.shown.some(Boolean) ? `<button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>` : '');
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    if (b.dataset.lab === 'again') st = { picks: [[], [], []], shown: [false, false, false] };
    else {
      const [n, c] = b.dataset.lab.split(','), i = +n;
      if (st.shown[i]) return;
      if (c === 'check') st.shown[i] = true;
      else st.picks[i] = st.picks[i].includes(c) ? st.picks[i].filter(x => x !== c) : [...st.picks[i], c];
    }
    store('esle', st); keepFocus(el, draw);
  };
  draw();
}
