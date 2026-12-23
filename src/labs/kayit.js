/* Kullanıcının doldurduğu kayıtlar: risk kaydı ve yapay zekâ kullanım kaydı. Yalnız tarayıcıda saklanır, CSV olarak iner. */
import { T, t, esc } from '../kit.js';
import { load, store, saveText } from './store.js';

const LVL = [['1 Düşük','1 Low'], ['2 Orta','2 Medium'], ['3 Yüksek','3 High']];
/* Alan: [anahtar, etiket, örnek ya da seçenek listesi] */
const RISK = { id: 'riskkaydi', rows: 3, title: ['Risk','Risk'], fields: [
  ['z', ['Zayıflık (… için)','Vulnerability (because …)'], ['dondurucu alarmı hafta sonu kimseye gitmediği','the freezer alarm reaches nobody at weekends']],
  ['o', ['Olay','Event'], ['bir elektrik kesintisi','a power cut']],
  ['v', ['Varlık (neyi?)','Asset'], ['serum koleksiyonunu','the serum collection']],
  ['s', ['Sonuç (neye yol açar?)','Consequence'], ['on yıllık verinin kaybına','loss of ten years of data']],
  ['p', ['Olasılık','Likelihood'], LVL], ['e', ['Etki','Impact'], LVL],
  ['k', ['Karar','Decision'], [['Azalt','Reduce'], ['Aktar','Transfer'], ['Kaçın','Avoid'], ['Kabul et','Accept']]],
  ['w', ['Sahip (görev)','Owner (role)'], ['laboratuvar sorumlusu','laboratory manager']], ['d', ['Tarih','Date'], ['31 Mart','31 March']]],
  say: r => (r.z && r.o && r.v && r.s ? T(`${r.z} için ${r.o} ${r.v} etkileyebilir ve ${r.s} yol açabilir.`, `Because ${r.z}, ${r.o} could affect ${r.v}, resulting in ${r.s}.`) : ''),
  hint: r => (r.p === '' || r.e === '' ? '' : (+r.p + 1) * (+r.e + 1) >= 6 ? T('Önce bunu ele alın.','Deal with this first.') : +r.e === 2 ? T('Seyrek ama etkisi yüksek: geri dönüşü var mı?','Rare but high impact: is it reversible?') : T('Sıradaki gözden geçirmede bakın.','Look at it in the next review.')) };
const YZ = { id: 'yzkayit', rows: 2, title: ['Araç','Tool'], fields: [
  ['a', ['Araç ve sürüm','Tool and version'], ['hücre sayım yazılımı, 4.2','cell counting software, 4.2']],
  ['i', ['Hangi iş?','Which task?'], ['koloni sayımı','colony counting']],
  ['v', ['Veri sınıfı','Data class'], [['Açık','Public'], ['Kurum içi','Internal'], ['Gizli','Confidential'], ['Kişisel ya da özel nitelikli','Personal or special category']]],
  ['y', ['Nerede çalışıyor?','Where does it run?'], [['Kendi bilgisayarımızda','On our own computer'], ['Kurumca onaylı hizmet','Service approved by the institution'], ['Herkese açık hizmet','Public service']]],
  ['h', ['Yanlışsa ne olur?','If it is wrong?'], [['Küçük düzeltme','A small correction'], ['Yanlış deney sonucu','A wrong experimental result'], ['Hasta ya da güvenlik zararı','Harm to patients or safety']]],
  ['d', ['Doğrulama','Verification'], ['her partide 20 plaka elle sayılır','20 plates per batch are counted by hand']],
  ['w', ['Sorumlu (görev)','Responsible (role)'], ['cihaz sorumlusu','instrument manager']], ['t', ['Gözden geçirme','Review date'], ['Haziran','June']]],
  say: () => '',
  hint: r => (+r.v >= 2 && r.v !== '' && r.y === '2' ? T('Durdurun: gizli ya da kişisel veri herkese açık bir hizmete gidiyor.','Stop: confidential or personal data are going to a public service.') : r.h === '2' ? T('Bağımsız uzman onayı ve yazılı durdurma ölçütü ekleyin.','Add independent expert approval and a written stopping rule.') : r.h && !r.d?.trim() ? T('Doğrulama yöntemi boş: çıktıyı kim, nasıl denetliyor?','Verification is empty: who checks the output, and how?') : r.a && r.d ? T('Kayıt kullanılabilir durumda.','The record is usable.') : '') };

const YOL = { id: 'yolharitasi', rows: 3, title: ['Öncelik','Priority'], fields: [
  ['i', ['İş (fiille başlayın)','Job (start with a verb)'], ['sürekli açık tedarikçi erişimlerini kapat','close permanently open vendor access']],
  ['a', ['Hangi açığı kapatır?','Which gap does it close?'], ['üçüncü taraf: 1 → 3','third party: 1 → 3']],
  ['w', ['Sahip (görev)','Owner (role)'], ['BT sorumlusu','IT lead']],
  ['d', ['Süre','Period'], [['30 gün','30 days'], ['60 gün','60 days'], ['90 gün','90 days']]],
  ['n', ['Bittiğini gösteren sayı','The number that shows it is done'], ['sürekli erişimi olan tedarikçi: 0','vendors with standing access: 0']],
  ['o', ['Ön koşul','Precondition'], ['tedarikçi listesi','list of vendors']],
  ['b', ['Biyogüvenlik etkisi','Biosafety effect'], ['uzaktan alarm bakımı, biyogüvenlikle konuşuldu','remote alarm service, discussed with biosafety']]],
  say: () => '',
  hint: r => (!r.i?.trim() ? '' : !r.w?.trim() ? T('Sahibi yok: bu iş kimsenin işi.','No owner: this is nobody’s job.') : !r.n?.trim() ? T('Sayı yok: bittiğini nasıl göstereceksiniz?','No number: how will you show that it is done?') : !r.b?.trim() ? T('Biyogüvenlik etkisi boş: bu iş neyi bozabilir?','Biosafety effect is empty: what might this job break?') : r.d === '' ? T('Süre seçin.','Choose a period.') : T('Satır tamam.','The row is complete.')) };

function kayit(el, cfg){
  const empty = () => Array.from({ length: cfg.rows }, () => Object.fromEntries(cfg.fields.map(f => [f[0], ''])));
  let rows = load(cfg.id, empty());
  const isSel = f => Array.isArray(f[2][0]);
  const foot = i => { const say = cfg.say(rows[i]), hint = cfg.hint(rows[i]); return `${say ? `<p class="lab-why">${esc(say.charAt(0).toLocaleUpperCase(T('tr','en')) + say.slice(1))}</p>` : ''}${hint ? `<p class="lab-why"><b>${esc(hint)}</b></p>` : ''}`; };
  const draw = () => {
    el.innerHTML = rows.map((r, i) => `<div class="lab-item"><p><b>${esc(t(cfg.title))} ${i + 1}</b></p><div class="perm">${cfg.fields.map(f => `<label><span>${esc(t(f[1]))}</span>${isSel(f) ? `<select data-cell="${i},${f[0]}"><option value="">${T('Seçin','Choose')}</option>${f[2].map((o, k) => `<option value="${k}" ${r[f[0]] === String(k) ? 'selected' : ''}>${esc(t(o))}</option>`).join('')}</select>` : `<input data-cell="${i},${f[0]}" value="${esc(r[f[0]])}" placeholder="${T('ör.','e.g.')} ${esc(t(f[2]))}">`}</label>`).join('')}</div><div data-foot="${i}" aria-live="polite">${foot(i)}</div></div>`).join('')
      + `<p class="lab-buttons"><button type="button" class="btn small solid" data-lab="csv">${T('Dosya olarak indir (CSV)','Download as a file (CSV)')}</button> <button type="button" class="btn small" data-lab="again">${T('Temizle','Clear')}</button></p>`;
  };
  el.oninput = e => { const c = e.target.dataset.cell; if (!c) return; const [i, k] = c.split(','); rows[i][k] = e.target.value; store(cfg.id, rows); el.querySelector(`[data-foot="${i}"]`).innerHTML = foot(i); };
  el.onclick = e => {
    const a = e.target.closest('[data-lab]')?.dataset.lab;
    if (a === 'again') { rows = empty(); store(cfg.id, rows); draw(); }
    if (a === 'csv') { /* Formül gibi başlayan hücreler tablo programında çalışmasın. */
      const q = v => `"${(/^\s*[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
      saveText(`${cfg.id}.csv`, [cfg.fields.map(f => q(t(f[1]))), ...rows.map(r => cfg.fields.map(f => q(isSel(f) && r[f[0]] !== '' ? t(f[2][r[f[0]]]) : r[f[0]])))].map(r => r.join(';')).join('\r\n'), 'text/csv'); }
  };
  draw();
}
export const riskkaydi = el => kayit(el, RISK);
export const yzkayit = el => kayit(el, YZ);
export const yolharitasi = el => kayit(el, YOL);
