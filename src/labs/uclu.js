/* Yalnız üç varlık: seçimin bağımlılıklar üzerinden ne kurtardığını gösterir. */
import { T, t, esc } from '../kit.js';
import { load, store, keepFocus } from './store.js';

const A = { serum: ['Serum koleksiyonu (10 yıl)','Serum collection (10 years)'], anahtar: ['Numune anahtarı dosyası','Sample key file'], dondurucu: ['−80 °C dondurucu','−80 °C freezer'], alarm: ['Sıcaklık alarmı ve nöbet zinciri','Temperature alarm and duty chain'], sitometri: ['Akım sitometrisi','Flow cytometer'], cihazpc: ['Cihaz bilgisayarı ve yöntem dosyaları','Instrument PC and method files'], ham: ['Ham veri sunucusu','Raw data server'], yedek: ['Ayrı, denenmiş yedek','Separate, tested backup'], kod: ['Analizi bilen tek kişi','The one person who knows the analysis'], kabin: ['Yeni biyogüvenlik kabini','New biosafety cabinet'] };
/* Her kart: hangi seçimler kurtarır, kurtulmazsa ne yitirilir. */
const CARDS = [
  { s: ['Cumartesi gecesi elektrik kesildi, dondurucu ısınıyor.','The power failed on Saturday night and the freezer is warming.'], by: ['alarm'], good: ['Alarm nöbetçiyi uyandırdı, numuneler taşındı.','The alarm woke the person on duty and the samples were moved.'], bad: ['Kimse duymadı. Koleksiyon çözüldü; “korunan” dondurucu ya da koleksiyon listesi bunu değiştirmedi.','Nobody heard. The collection thawed; having “protected” the freezer or the collection did not change that.'] },
  { s: ['Fidye yazılımı ortak sürücüyü ve ham veri sunucusunu şifreledi.','Ransomware encrypted the shared drive and the raw data server.'], by: ['yedek'], good: ['Ayrık yedekten iki günde dönüldü; numune anahtarı ve yöntem dosyaları da içindeydi.','Restored in two days from the separate backup, which also held the sample key and method files.'], bad: ['Veri ve numune anahtarı gitti: tüpler duruyor ama hangisi kimin, bilinmiyor.','The data and the sample key are gone: the tubes are there but nobody knows whose they are.'] },
  { s: ['Analizi yapan kişi üç ay izne ayrıldı; makale revizyonu geldi.','The person who runs the analysis is on leave for three months and a revision request arrives.'], by: ['kod'], good: ['Kod belgelenmiş ve ikinci kişi yetiştirilmişti; revizyon yetişti.','The code was documented and a second person trained; the revision was on time.'], bad: ['Kod kimsede çalışmadı. Bu varlık hiçbir listede yazmıyordu.','The code ran for nobody. This asset was on no list.'] },
  { s: ['Cihaz bilgisayarının diski bozuldu.','The disk of the instrument PC failed.'], by: ['cihazpc', 'yedek'], good: ['Yöntem dosyaları kopyadan yüklendi; cihaz ertesi gün çalıştı.','Method files were loaded from the copy; the instrument ran the next day.'], bad: ['Cihaz sağlam, ama yöntemler yok. Yeniden kurulum ve doğrulama altı hafta sürdü.','The instrument is fine but the methods are gone. Rebuilding and validation took six weeks.'] },
  { s: ['Akım sitometrisi arızalandı.','The flow cytometer broke down.'], by: ['sitometri'], good: ['Bakım sözleşmesi vardı, dört günde onarıldı.','There was a maintenance contract; repaired in four days.'], bad: ['On gün beklendi, komşu birimin cihazı kullanıldı. Can sıkıcı, ama telafi edilebilir.','Ten days of waiting, using the neighbouring unit’s instrument. Annoying but recoverable.'], soft: true }
];
export function uclu(el){
  let st = load('uclu', { pick: [], open: false });
  const draw = () => {
    const saved = CARDS.filter(c => c.by.some(x => st.pick.includes(x))), lost = CARDS.filter(c => !saved.includes(c) && !c.soft).length;
    el.innerHTML = `<p class="lab-status">${T('Seçilen','Chosen')}: ${st.pick.length} / 3</p><div class="seg" role="group" aria-label="${T('Varlıklar','Assets')}">${Object.entries(A).map(([k, n]) => `<button type="button" data-k="${k}" data-lab="${k}" aria-pressed="${st.pick.includes(k)}" ${st.open || (st.pick.length === 3 && !st.pick.includes(k)) ? 'aria-disabled="true"' : ''}>${esc(t(n))}</button>`).join('')}</div>
    ${st.open ? CARDS.map(c => { const ok = saved.includes(c); return `<div class="lab-item"><p><b>${ok ? T('Atlatıldı','Survived') : c.soft ? T('Gecikme','Delay') : T('Kayıp','Lost')}.</b> ${esc(t(c.s))}</p><p class="lab-why">${esc(t(ok ? c.good : c.bad))}</p></div>`; }).join('') + `<div class="lab-why" role="status"><b>${T(`Beş olaydan ${saved.length} tanesi atlatıldı, ${lost} tanesi kalıcı kayıp.`, `${saved.length} of five events survived, ${lost} permanent losses.`)}</b> ${lost ? T('Oklara yeniden bakın: birden çok işi tek başına ayakta tutan hangisi?','Look at the arrows again: which single asset keeps several tasks alive?') : T('Seçimleriniz pahalı şeyler değil, başkalarının dayandığı şeylerdi.','You chose not the expensive things but the things others rest on.')}</div><button type="button" class="btn small" data-lab="again">${T('Yeniden seç','Choose again')}</button>`
      : `<p><button type="button" class="btn small solid" data-k="go" data-lab="go" ${st.pick.length === 3 ? '' : 'disabled'}>${T('Olay kartlarını aç','Open the event cards')}</button></p>`}`;
  };
  el.onclick = e => {
    const k = e.target.closest('[data-lab]')?.dataset.lab; if (!k) return;
    if (k === 'again') st = { pick: [], open: false };
    else if (k === 'go') st.open = true;
    else if (st.open) return;
    else if (st.pick.includes(k)) st.pick = st.pick.filter(x => x !== k);
    else if (st.pick.length < 3) st.pick.push(k); else return;
    store('uclu', st); keepFocus(el, draw);
  };
  draw();
}
