/* Gizlilik metni (girişsiz de açılır) ve istatistik onayı. */
import { S, T, $, esc, finalOk, TRACKS, state } from '../kit.js';
import { CONTACT } from '../site.js';
import { joinStats, leaveStats } from '../cloud.js';
import { setSync, syncOn, syncAsked } from '../sync.js';

/* Onay kullanıcı başına bu tarayıcıda tutulur: 'yes' | 'no' | null (henüz sorulmadı). */
export const statChoice = () => S.load('stat', null);
export async function setStat(on){
  if (on) await joinStats({ core: finalOk(TRACKS.core), expert: finalOk(TRACKS.expert), pair: state.pre && state.post ? [state.pre.score, state.post.score] : null }); else await leaveStats();
  S.save('stat', on ? 'yes' : 'no');
}
const fail = () => T('Kaydedilemedi; bağlantınızı kontrol edip yeniden deneyin.','Could not save; check your connection and try again.');

/* Henüz karar vermemiş kullanıcıya bir kez sorulur; yanıt vermeden de devam edilebilir. */
function askCard(id, title, text, thanks, yes, no){
  const el = document.createElement('section');
  el.className = 'consent'; el.dataset.ask = id; el.setAttribute('aria-labelledby', `ask-${id}`);
  el.innerHTML = `<div><h2 id="ask-${id}">${title}</h2><p>${text} <a href="#gizlilik">${T('Gizlilik metni','Privacy notice')}</a></p></div>
    <div class="consent-act"><button type="button" class="btn" data-yes>${T('Kabul ediyorum','I agree')}</button><button type="button" class="btn" data-no>${T('Hayır','No')}</button></div><p class="consent-msg" role="status"></p>`;
  const msg = $('.consent-msg', el), btns = el.querySelectorAll('button');
  $('[data-yes]', el).onclick = async () => {
    btns.forEach(b => (b.disabled = true));
    try { await yes(); el.innerHTML = `<p role="status">${thanks} ${T('Kararınızı gizlilik sayfasından değiştirebilirsiniz.','You can change this on the privacy page.')}</p>`; }
    catch(e) { btns.forEach(b => (b.disabled = false)); msg.textContent = fail(); }
  };
  $('[data-no]', el).onclick = () => { no(); el.remove(); };
  return el;
}
const statCard = () => (statChoice() ? null : askCard('stat', T('Toplu istatistiğe katılır mısınız?','May we count you in our totals?'),
  T('İzin verirseniz kaydınız, final sınavı deneme sayınız, geçip geçmediğiniz ve ön/son test puanınız toplu sayılara girer. Adınız, e-postanız, yanıtlarınız ve final puanınız gönderilmez. Eğitimi kullanmanız buna bağlı değildir.','If you agree, your registration, number of final exam attempts, whether you passed and your pre/post-test scores enter our totals. Your name, email, answers and final exam score are not sent. Using the course does not depend on this.'),
  T('Teşekkürler.','Thank you.'), () => setStat(true), () => S.save('stat', 'no')));
const syncCard = () => (syncAsked() ? null : askCard('sync', T('İlerlemeniz hesabınızda da saklansın mı?','Keep your progress in your account too?'),
  T('Kabul ederseniz okuduğunuz dersler, geçtiğiniz modüller, sınav sonuçlarınız ve seçtiğiniz yol Google’ın Frankfurt’taki sunucusunda saklanır; başka cihazda kaldığınız yerden devam edersiniz. Öz değerlendirme ve araç kayıtlarınız gönderilmez.','If you agree, the lessons you have read, modules passed, exam results and chosen path are stored on Google’s server in Frankfurt, so you can continue on another device. Your self-assessment and tool entries are not sent.'),
  T('İlerlemeniz artık hesabınızda saklanıyor.','Your progress is now kept in your account.'), () => setSync(true), () => S.save('sync', 'no')));
/* Aynı anda tek soru sorulur. */
export const consentCard = () => (S.user ? syncCard() || statCard() : null);

const DOC = () => {
  const mail = CONTACT ? `<a href="mailto:${esc(CONTACT)}">${esc(CONTACT)}</a>` : `<strong>${T('[iletişim adresi eklenecek]','[contact address to be added]')}</strong>`;
  const rows = T([[
    ['Veri','Neden','Nerede','Ne kadar süre'],
    ['Ad, e-posta, parola (şifrelenmiş özet olarak) ya da Google hesabı kimliği; giriş zamanı, IP adresi ve tarayıcı bilgisi','Hesabınızı açmak, girişi sağlamak ve kötüye kullanımı önlemek','Google Firebase Authentication (ABD)','Hesabınız silinene kadar. Google, silinen hesabın verisini en geç 180 günde yedeklerinden de kaldırır; IP kayıtlarını birkaç hafta tutar.'],
    ['Okunan dersler, geçilen modüller, sınav ile ön/son test puanları ve tarihleri, seçilen yol','Kaldığınız yerden devam etmeniz','Kendi tarayıcınızda; onay verirseniz Google Cloud Firestore’da da (Frankfurt)','Tarayıcıda siz silene kadar; hesaptaki kayıt onayınızı geri çekene kadar'],
    ['Öz değerlendirme yanıtları, araç ve uygulama kayıtları, modül geri bildirimi','Çalışmanızı sürdürmeniz','Yalnız kendi tarayıcınızda; bize gönderilmez','Siz silene ya da tarayıcı verisini temizleyene kadar'],
    ['Belge kaydı: ad, tarih, seviye ve belge kodu (yalnız onayınızla)','Belgenizin üçüncü kişilerce doğrulanabilmesi. Kodu bilen herkes bu bilgileri görür.','Google Cloud Firestore (Frankfurt)','Siz kaldırana kadar; belge sayfasından istediğiniz an kaldırabilirsiniz'],
    ['İstatistik: katılım tarihi, final sınavı deneme sayısı, geçti/geçmedi, ön ve son test puanı (yalnız onayınızla)','Kayıt, tamamlama, geçme oranı ve öğrenme kazanımını toplu sayı olarak raporlamak. Kayıtta ad ve e-posta yoktur; hesap numaranızla eşlenir, yayımlanan yalnız toplamlardır.','Google Cloud Firestore (Frankfurt)','Onayınızı geri çekene kadar; geri çektiğinizde kayıt silinir']
  ], [
    ['Data','Why','Where','How long'],
    ['Name, email, password (as a scrambled hash) or Google account ID; sign-in time, IP address and browser details','To open your account, sign you in and prevent abuse','Google Firebase Authentication (USA)','Until your account is deleted. Google removes a deleted account from its backups within 180 days and keeps IP logs for a few weeks.'],
    ['Lessons read, modules passed, exam and pre/post-test scores with dates, chosen path','So you can continue where you left off','In your own browser and, if you consent, in Google Cloud Firestore (Frankfurt)','In the browser until you erase it; in your account until you withdraw consent'],
    ['Self-assessment answers, tool and exercise entries, module feedback','So you can continue your work','Only in your own browser; not sent to us','Until you erase them or clear your browser data'],
    ['Certificate record: name, date, level and certificate code (only with your consent)','So that others can check your certificate. Anyone who has the code can see these details.','Google Cloud Firestore (Frankfurt)','Until you remove it; you can do so at any time on the certificate page'],
    ['Statistics: joining date, number of final exam attempts, passed or not, pre-test and post-test scores (only with your consent)','To report registrations, completions, pass rates and learning gain as totals. The record holds no name or email; it is linked to your account number, and only totals are published.','Google Cloud Firestore (Frankfurt)','Until you withdraw consent; the record is then deleted']
  ]]);
  const [head, ...body] = rows;
  return `
    <p>${T('Son güncelleme: 24 Aralık 2026. İçerik sorumlusu: Prof. Dr. Ahmet Altun.','Last updated: 24 December 2026. Content lead: Prof. Dr. Ahmet Altun.')}</p>
    <h2>${T('Hangi veriyi, neden ve nerede tutuyoruz?','What we hold, why and where')}</h2>
    <div class="table wide"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<td data-h="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h2>${T('Google ve yurt dışına aktarım','Google and transfer abroad')}</h2>
    <p>${T('Site, Google’ın Firebase hizmetinde çalışır. Hesap bilgileri ABD’deki, belge, ilerleme ve istatistik kayıtları Almanya’daki Google sunucularında işlenir; yani verileriniz Türkiye dışına aktarılır. Google bu verileri bizim adımıza işler. Site açılırken barındırma hizmeti, bazı sunumlar açılırken Google Fonts IP adresinizi görür. Google, barındırma hizmetinin IP kayıtlarını birkaç ay tutar.','The site runs on Google’s Firebase service. Account data is processed on Google servers in the USA, and certificate, progress and statistics records in Germany, so your data leaves Türkiye. Google processes it on our behalf. The hosting service sees your IP address when the site opens, and Google Fonts sees it when some talks open. Google keeps the hosting service’s IP logs for a few months.')}</p>
    <h2>${T('Çerezler ve izleme','Cookies and tracking')}</h2>
    <p>${T('Google Analytics ya da reklam çerezi kullanılmaz. Oturumunuzu, dil ve tema seçiminizi hatırlamak için tarayıcınızın yerel deposu kullanılır.','We use no Google Analytics and no advertising cookies. Your browser’s local storage is used to remember your session, language and theme.')}</p>
    <h2>${T('Haklarınız','Your rights')}</h2>
    <p>${T('6698 sayılı Kanun’un (KVKK) 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi isteme, düzeltilmesini ya da silinmesini isteme ve işlenmesine itiraz etme hakkınız vardır. Onayınızı dilediğiniz an geri çekebilirsiniz. Hesabınızın silinmesi, itiraz ve diğer başvurular için:','Under Article 11 of the Turkish Personal Data Protection Law (KVKK, No. 6698) you may ask whether your data is processed, request information, have it corrected or deleted, and object to its processing. You can withdraw consent at any time. To have your account deleted, to object or to make any other request:')} ${mail}. ${T('Başvurunuzu kayıtlı e-posta adresinizden gönderin. Yanıttan memnun kalmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette bulunabilirsiniz.','Please write from your registered email address. If you are not satisfied with the reply, you may complain to the Turkish Personal Data Protection Board.')}</p>`;
};

S.view('gizlilik', main => {
  main.innerHTML = `<header class="dash"><div><h1 data-split>${T('Gizlilik','Privacy')}</h1>${S.user ? '' : `<a class="btn small" href="#giris">${T('Girişe dön','Back to sign-in')}</a>`}</div></header>
    <section class="prose privacy">${DOC()}
    ${S.user ? `<h2>${T('Onaylarınız','Your consents')}</h2>
      <label class="agree"><input type="checkbox" id="sync" ${syncOn() ? 'checked' : ''}><span>${T('Ders ilerlemem ve sınav sonuçlarım hesabımda saklansın.','Keep my course progress and exam results in my account.')}</span></label><p id="sync-msg" role="status"></p>
      <label class="agree"><input type="checkbox" id="stat" ${statChoice() === 'yes' ? 'checked' : ''}><span>${T('Kaydımın, final sınavı deneme sayımın, geçip geçmediğimin ve ön/son test puanımın toplu sayılarda kullanılmasına izin veriyorum.','I agree that my registration, number of final exam attempts, whether I passed and my pre/post-test scores are used in totals.')}</span></label><p id="stat-msg" role="status"></p>` : ''}</section>`;
  const wire = (id, set, yes, no) => {
    const box = $('#' + id, main), msg = $(`#${id}-msg`, main);
    if (box) box.onchange = async () => {
      const on = box.checked;
      box.disabled = true; msg.textContent = '';
      try { await set(on); msg.textContent = on ? yes : no; }
      catch(e) { box.checked = !on; msg.textContent = fail(); }
      box.disabled = false;
    };
  };
  wire('sync', setSync, T('İlerlemeniz artık hesabınızda saklanıyor.','Your progress is now kept in your account.'), T('Hesabınızdaki ilerleme kaydı silindi. Bu tarayıcıdaki ilerlemeniz duruyor.','The progress record in your account is deleted. Your progress in this browser is unchanged.'));
  wire('stat', setStat, T('Onayınız kaydedildi.','Your consent is saved.'), T('Onayınız geri çekildi, kaydınız silindi.','Consent withdrawn and your record deleted.'));
});
