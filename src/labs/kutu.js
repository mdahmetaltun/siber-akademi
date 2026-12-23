/* Gelen kutusu: karar ver, sonra mesajın içindeki kanıtı göster. Bütün gönderenler ve adresler kurgusaldır. */
import { T, t, esc } from '../kit.js';
import { load, store, keepFocus } from './store.js';

/* Parça: [türkçe, ingilizce, açıklama türkçe?, açıklama ingilizce?]; açıklaması olan parça uyarı işaretidir. */
const MAILS = [
  { bad: true, name: ['Bilgi İşlem Daire Başkanlığı','IT Department'], parts: [
    ['destek@posta-guvenlik.net','destek@posta-guvenlik.net','Görünen ad kurumun, adres değil. Kurumun alanı universite.edu.tr.','The display name is the institution’s, the address is not. The institution’s domain is universite.edu.tr.'],
    ['Hesabınız 24 saat içinde kapatılacak','Your account will be closed within 24 hours','Aciliyet ve tehdit: düşünmenizi engeller.','Urgency and threat: meant to stop you thinking.'],
    ['Sayın kullanıcı,','Dear user,','Kurumunuz adınızı bilir.','Your institution knows your name.'],
    ['Posta kutunuz kota sınırına ulaştı.','Your mailbox has reached its quota.'],
    ['Kapanmaması için parolanızla doğrulayın: universite.edu.tr.kota-yenile.net/giris','To keep it open, verify with your password: universite.edu.tr.kota-yenile.net/giris','Adresin sahibi kota-yenile.net. Parola da e-postayla istenmez.','The owner of the address is kota-yenile.net. And passwords are never requested by email.'] ] },
  { bad: false, name: ['Bilgi İşlem Daire Başkanlığı','IT Department'], parts: [
    ['duyuru@universite.edu.tr','duyuru@universite.edu.tr'],
    ['Cumartesi 02.00–06.00 LIMS bakım kesintisi','LIMS maintenance outage, Saturday 02:00–06:00'],
    ['Değerli birim sorumluları,','Dear unit leads,'],
    ['Bakım sırasında numune kaydı yapılamayacaktır. Kâğıt kayıt formlarını hazır bulundurunuz.','Samples cannot be registered during maintenance. Please have paper forms ready.'],
    ['Sizden herhangi bir işlem beklenmemektedir. Sorularınız için kurum içi yardım hattını arayabilirsiniz.','No action is required from you. For questions, call the internal help line.'] ] },
  { bad: true, name: ['HelixSeq Teknik Servis','HelixSeq Technical Service'], parts: [
    ['servis@helixseq-support.com','servis@helixseq-support.com','Firmanın sözleşmedeki adresi helixseq.com. Tireli benzer alan adı başkasınındır.','The address in the contract is helixseq.com. The similar name with a hyphen belongs to someone else.'],
    ['Dizileyiciniz için zorunlu güvenlik güncellemesi','Mandatory security update for your sequencer'],
    ['Geçen ay bakımını yaptığımız cihaz için yazıyoruz.','We are writing about the instrument we serviced last month.'],
    ['Pazartesiden önce ekteki aracı kurmazsanız garanti geçersiz olur.','If you do not install the attached tool before Monday the warranty will lapse.','Hafta sonuna sıkıştırılmış süre ve kayıp korkusu.','A deadline squeezed into the weekend and fear of loss.'],
    ['Ek: guncelleme_araci.zip','Attachment: update_tool.zip','Üretici yazılımı beklenmedik bir arşiv dosyasıyla gelmez. Bilinen numaradan geri arayın.','Vendor software does not arrive as an unexpected archive. Call back on the known number.'] ] },
  { bad: true, name: ['Prof. Dr. A. Yılmaz (Rektör Yrd.)','Prof. A. Yılmaz (Vice-Rector)'], parts: [
    ['rektoryrd.ofis@gmail.com','rektoryrd.ofis@gmail.com','Yönetici, kurum işi için kişisel posta hesabı kullanıyor.','A senior manager using a personal mail account for official business.'],
    ['Müsait misiniz?','Are you available?'],
    ['Şu an toplantıdayım, telefona bakamıyorum.','I am in a meeting and cannot answer the phone.','Doğrulama yolunu baştan kapatıyor.','It closes the verification route from the start.'],
    ['Projedeki yayımlanmamış sonuç dosyasını bana bu adrese iletir misiniz?','Could you send me the project’s unpublished results file at this address?','Asıl istek: hassas veri, kurum dışına.','The real request: sensitive data, outside the institution.'],
    ['Konu gizli, şimdilik kimseyle paylaşmayın.','This is confidential, please do not share it with anyone yet.','Aciliyetin yanında gizlilik: en güçlü uyarı.','Secrecy next to urgency: the strongest warning.'] ] },
  { bad: false, name: ['Dergi Editörlük Sistemi','Journal Editorial System'], parts: [
    ['noreply@dergi-ornek.org','noreply@dergi-ornek.org'],
    ['Makaleniz için hakem raporları hazır','Reviewer reports for your manuscript are ready'],
    ['Sayın Dr. Demir, 14 Mart’ta gönderdiğiniz “Biyosensör kararlılığı” başlıklı makalenin değerlendirmesi tamamlandı.','Dear Dr Demir, the review of your manuscript “Biosensor stability”, submitted on 14 March, is complete.'],
    ['Raporları görmek için her zamanki editör sistemine giriş yapabilirsiniz.','You can log in to the usual editorial system to see the reports.'],
    ['Düzeltme için süreniz 60 gündür.','You have 60 days for the revision.'] ] },
  { bad: true, name: ['Kargo Takip','Parcel Tracking'], parts: [
    ['bilgi@kargo-takip-tr.info','bilgi@kargo-takip-tr.info','Tanımadığınız, genel adlı bir alan. Hangi firma olduğu bile yazmıyor.','An unfamiliar, generic domain. It does not even say which company.'],
    ['Soğuk zincir gönderiniz bekletiliyor','Your cold chain shipment is on hold'],
    ['Kuru buz süresi dolmak üzere.','The dry ice is about to run out.','Laboratuvarı bilen bir aciliyet: numuneniz bozulacak korkusu.','Urgency that knows laboratories: the fear that your samples will spoil.'],
    ['Teslimat için karekodu okutup 19,90 TL ödeyiniz.','Scan the QR code and pay 19.90 TL for delivery.','Karekod gerçek adresi gizler; küçük tutar kart bilgisi içindir.','The QR code hides the real address; the small amount is there to get your card details.'],
    ['İyi günler dileriz.','Have a good day.'] ] }
];
const fresh = () => ({ at: 0, r: MAILS.map(() => ({ d: null, marks: [], shown: false })) });

export function kutu(el){
  let st = load('kutu', fresh());
  const draw = () => {
    const m = MAILS[st.at], r = st.r[st.at], shown = st.r.filter(x => x.shown).length;
    const right = st.r.filter((x, i) => x.shown && x.d === MAILS[i].bad).length;
    const clues = m.parts.filter(p => p[2]).length, found = r.marks.filter(i => m.parts[i][2]).length, extra = r.marks.length - found;
    const markable = r.d === true && !r.shown;
    el.innerHTML = `<p class="lab-status" role="status">${shown === MAILS.length ? T(`Altı mesajın ${right} tanesinde kararınız doğru.`, `Your decision was right for ${right} of six messages.`) : `${shown}/${MAILS.length}`}</p>
    <div class="inbox"><ul class="inbox-list">${MAILS.map((x, i) => `<li><button type="button" data-k="m${i}" data-lab="open,${i}" ${i === st.at ? 'aria-current="true"' : ''}><b>${esc(t(x.name))}</b><span>${esc(t(x.parts[1]))}</span>${st.r[i].shown ? `<em class="${st.r[i].d === x.bad ? 'yes' : 'no'}">${st.r[i].d === x.bad ? T('Doğru karar','Right decision') : T('Yanlış karar','Wrong decision')}</em>` : ''}</button></li>`).join('')}</ul>
    <div class="mail"><p class="mail-name">${T('Gönderen','From')}: <b>${esc(t(m.name))}</b></p>
      ${m.parts.map((p, i) => { const on = r.marks.includes(i), cls = r.shown && p[2] ? 'clue' : r.shown && on ? 'false-alarm' : on ? 'on' : '';
        const body = `<span>${esc(t(p))}</span>`;
        return `${markable ? `<button type="button" class="part ${cls}" data-k="p${i}" data-lab="mark,${i}" aria-pressed="${on}">${body}</button>` : `<p class="part ${cls}">${body}</p>`}${r.shown && p[2] ? `<p class="clue-why">${esc(t([p[2], p[3]]))}</p>` : ''}`; }).join('')}
      ${r.d === null ? `<div class="seg" role="group" aria-label="${T('Kararınız','Your decision')}"><button type="button" data-k="safe" data-lab="say,0">${T('Güvenli','Safe')}</button><button type="button" data-k="sus" data-lab="say,1">${T('Şüpheli','Suspicious')}</button></div>` : ''}
      ${markable ? `<p class="mail-help">${T('Sizi uyaran parçalara dokunun, sonra karşılaştırın.','Tap the parts that warn you, then compare.')}</p><button type="button" class="btn small solid" data-k="cmp" data-lab="check" ${r.marks.length ? '' : 'disabled'}>${T('Karşılaştır','Compare')}</button>` : ''}
      ${r.shown ? `<div class="lab-why"><b>${r.d === m.bad ? T('Kararınız doğru.','Your decision is right.') : m.bad ? T('Bu bir tuzaktı.','This was a trap.') : T('Bu gerçek bir mesajdı.','This message was genuine.')}</b> ${m.bad
        ? (r.d ? T(`${clues} işaretten ${found} tanesini buldunuz.${extra ? ` ${extra} parçayı gereksiz yere işaretlediniz.` : ''}`, `You found ${found} of ${clues} signs.${extra ? ` You marked ${extra} harmless part(s).` : ''}`) : T('İşaretler yukarıda renkle gösteriliyor.','The signs are highlighted above.'))
        : T('Adres tanıdık, istek yok ya da işi mesajı kullanmadan yapabiliyorsunuz. Emin değilseniz sormak yine doğrudur.','The address is familiar, nothing is demanded, or you can do the task without using the message. If unsure, asking is still right.')}</div>
        ${st.at < MAILS.length - 1 ? `<button type="button" class="btn small solid" data-k="next" data-lab="next">${T('Sonraki mesaj','Next message')}</button>` : ''}` : ''}
    </div></div>${shown ? `<button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>` : ''}`;
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    const [a, v] = b.dataset.lab.split(','), r = st.r[st.at];
    if (a === 'again') st = fresh();
    else if (a === 'open') st.at = +v;
    else if (a === 'next') st.at++;
    else if (a === 'say') { r.d = v === '1'; if (!r.d) r.shown = true; }
    else if (a === 'mark') r.marks = r.marks.includes(+v) ? r.marks.filter(x => x !== +v) : [...r.marks, +v];
    else if (a === 'check') r.shown = true;
    store('kutu', st); keepFocus(el, draw);
  };
  draw();
}
