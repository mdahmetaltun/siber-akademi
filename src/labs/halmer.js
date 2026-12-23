/* HALMER karar tatbikatı. Her seçenek göstergeleri (g: güvenlik, h: hizmet, d: delil, y: yükümlülük)
   ve bayrakları değiştirir; sonraki sahneler bayraklara göre yazılır. Senaryo kurgusaldır. */
import { T, t, esc } from '../kit.js';
import { load, store, saveText } from './store.js';

const METERS = [['g', ['Güvenlik','Safety']], ['h', ['Hizmet','Service']], ['d', ['Delil','Evidence']], ['y', ['Yükümlülük','Obligations']]];
const START = { g: 80, h: 70, d: 70, y: 70 };

const SCENES = [
  { at: ['Cuma 16.40','Friday 16:40'],
    text: () => ['LC-MS/MS bilgisayarında dosya adlarının sonuna yabancı bir uzantı eklenmiş, masaüstünde “dosyalarınız kilitlendi” yazan bir not var. Lisansüstü öğrenci bilgisayarı yeniden başlatmak üzere. Aynı odada iki −80 °C dondurucu bulunuyor.','On the LC-MS/MS computer a strange extension has been added to the file names, and a note on the desktop says “your files are locked”. A graduate student is about to restart the computer. Two −80 °C freezers are in the same room.'],
    opts: [
      { l: ['Ağ kablosunu çektirir, bilgisayarı açık bırakır, ekranın fotoğrafını aldırırım.','I have the network cable pulled, leave the computer on and have the screen photographed.'], e: { d: 12, h: 4 }, f: ['isolated', 'memory'], best: 1, r: ['Bilgisayar ağdan ayrıldı. Öğrenci saati ve ekranı kaydetti, hiçbir şeye tıklamadı.','The computer is off the network. The student recorded the time and the screen and clicked nothing.'] },
      { l: ['Yeniden başlatsın, belki düzelir.','Let the student restart it; it may fix itself.'], e: { d: -22, h: -6 }, f: ['spread'], r: ['Bilgisayar açıldı, not geri geldi. Bellekteki izler silindi, ağ bağlantısı da sürüyor.','The computer came back with the same note. Traces in memory are gone and it is still on the network.'] },
      { l: ['Odanın sigortasını attırırım; en hızlısı bu.','I have the room’s power cut; it is the fastest way.'], e: { g: -30, d: -15, h: -8 }, f: ['power', 'isolated'], r: ['Bilgisayar durdu. Dondurucular da durdu ve kimse kapaklarına uyarı asmadı.','The computer stopped. So did the freezers, and nobody put a warning on their doors.'] },
      { l: ['Dokunmam, BT’ye e-posta atıp yanıt beklerim.','I touch nothing, email IT and wait.'], e: { h: -10, y: -4 }, f: ['spread', 'memory'], r: ['Delil duruyor, ama bilgisayar hâlâ ağda. E-posta Cuma akşamı okunmadı.','The evidence is intact, but the computer is still on the network. Nobody read the email on Friday evening.'] }
    ] },
  { at: ['Cuma 16.55','Friday 16:55'],
    text: f => f.power ? ['Dondurucuların kapalı olduğu fark edildi ve enerji geri verildi; iç sıcaklıklar bilinmiyor. Şimdi kimleri haberdar ediyorsunuz ve bu duruma ne diyorsunuz?','Someone noticed the freezers were off and power was restored; their internal temperature is unknown. Whom do you tell now, and what do you call this?']
      : ['Bir teknisyen soruyor: “Bu bir olay mı, yoksa bilgisayar arızası mı?” Kimleri haberdar ediyorsunuz?','A technician asks: “Is this an incident or a computer fault?” Whom do you tell?'],
    opts: [
      { l: ['Olay ilan eder; BT, biyogüvenlik ve laboratuvar sorumlusunu telefonla arar, bir kişiyi kayıt tutmakla görevlendiririm.','I declare an incident, phone IT, biosafety and the laboratory manager, and assign one person to take notes.'], e: { g: 8, y: 8, d: 6 }, f: ['team'], best: 1, r: ['Dört kişi hatta. Kayıt tutan ilk satırı yazdı: 16.55, olay ilan edildi.','Four people are on the line. The note-taker wrote the first line: 16:55, incident declared.'] },
      { l: ['Yalnız BT’yi ararım, teknik bir konu.','I call only IT; it is a technical matter.'], e: { g: -8, y: -4 }, f: [], r: ['BT yolda. Biyogüvenlik sorumlusu olaydan habersiz evine gitti.','IT is on the way. The biosafety officer went home without knowing.'] },
      { l: ['Ekran fotoğrafını laboratuvarın mesaj grubuna atıp herkesi uyarırım.','I post the photo of the screen to the lab’s chat group to warn everyone.'], e: { y: -14, d: -4 }, f: ['leakphoto'], r: ['Grupta iki müşteri teknisyeni de var. Fotoğrafta dosya adları, dosya adlarında firma adları okunuyor.','Two client technicians are in the group. File names are readable in the photo, and company names are in the file names.'] },
      { l: ['Hafta sonu geliyor, Pazartesi toplantısında konuşuruz.','The weekend is coming; we will discuss it at Monday’s meeting.'], e: { h: -14, y: -14 }, f: ['spread'], r: ['Yarım saat geçmeden ikinci bir bilgisayarda aynı not çıktı; Pazartesiyi bekleyemediniz.','Within half an hour the same note appeared on a second computer; Monday could not wait.'] }
    ] },
  { at: ['Cuma 17.20','Friday 17:20'],
    text: f => f.spread ? ['Not artık dizileme bilgisayarında da var ve ağ depolama birimindeki (NAS) dosyalar kilitleniyor. BT bütün binanın ağını kapatmayı öneriyor. Dondurucuların uzaktan alarmı da aynı ağı kullanıyor.','The note is now on the sequencing computer too, and files on the network storage (NAS) are being locked. IT suggests shutting down the network of the whole building. The freezers’ remote alarms use the same network.']
      : ['Şimdilik tek bilgisayar etkilenmiş görünüyor, ama son bir saatte NAS’a bağlanmış. BT bütün binanın ağını kapatmayı öneriyor. Dondurucuların uzaktan alarmı da aynı ağı kullanıyor.','So far only one computer seems affected, but it connected to the NAS within the last hour. IT suggests shutting down the network of the whole building. The freezers’ remote alarms use the same network.'],
    opts: [
      { l: ['Cihaz bölümünü ve NAS’ı ayırır, dondurucular için iki saatte bir elle ölçüm çizelgesi başlatırım.','I isolate the instrument segment and the NAS, and start a manual temperature log every two hours for the freezers.'], e: { g: 12, h: 4, d: 6 }, f: ['contained', 'manual'], best: 1, r: ['Yayılma durdu. İlk ölçüm çizelgeye yazıldı, nöbet listesi kapıya asıldı.','The spread stopped. The first reading is on the log and the duty list is on the door.'] },
      { l: ['Tamamını kapatın, güvende olalım.','Shut everything down, let us be safe.'], e: { g: -16, h: -14 }, f: ['contained'], r: ['Yayılma durdu, uzaktan alarmlar da sustu. Kimse elle ölçüm yapmayı düşünmedi.','The spread stopped, and so did the remote alarms. Nobody thought of measuring by hand.'] },
      { l: ['Açık kalsın, saldırganı izleyip kim olduğunu bulalım.','Leave it open; let us watch the attacker and find out who it is.'], e: { h: -18, y: -12, d: 2 }, f: ['spread', 'naslost'], r: ['İzleyecek araç ve ekip yoktu. Yirmi dakika içinde NAS tamamen kilitlendi.','There was neither a tool nor a team to watch with. Within twenty minutes the NAS was fully locked.'] }
    ] },
  { at: ['Cuma 18.10','Friday 18:10'],
    text: f => f.leakphoto ? ['Telefon çalıyor. “Ben cihaz firmasından servis mühendisiyim, gruptaki fotoğrafı gördüm. Uzaktan bağlanıp beş dakikada temizlerim, şu programı kurun.” Numarayı tanımıyorsunuz.','The phone rings. “I am the service engineer from the instrument company, I saw the photo in the group. I can connect remotely and clean it in five minutes, just install this program.” You do not recognise the number.']
      : ['Telefon çalıyor. “Ben cihaz firmasından servis mühendisiyim. Sisteminizde sorun görünüyor. Uzaktan bağlanıp beş dakikada temizlerim, şu programı kurun.” Numarayı tanımıyorsunuz.','The phone rings. “I am the service engineer from the instrument company. We see a problem on your system. I can connect remotely and clean it in five minutes, just install this program.” You do not recognise the number.'],
    opts: [
      { l: ['Teşekkür edip kapatır, sözleşmedeki numaradan firmayı ararım. Delil alınmadan kimse bağlanmaz.','I thank them, hang up and call the company on the number in the contract. Nobody connects before evidence is taken.'], e: { d: 8, y: 6 }, f: ['vendorok'], best: 1, r: ['Firma böyle bir arama yapmadığını söyledi ve temiz kurulum dosyasını doğrulanmış kanaldan göndermeyi önerdi.','The company said it had made no such call and offered to send clean installation files through a verified channel.'] },
      { l: ['Zaman kazandırır, programı kurdururum.','It saves time; I have the program installed.'], e: { d: -20, h: -10, y: -10 }, f: ['vendorbad', 'spread'], r: ['Arayan firmadan değildi. Ayrılmış bilgisayara yeni bir erişim kapısı açıldı.','The caller was not from the company. A new door was opened into the isolated computer.'] },
      { l: ['Kapatırım ve kimseye söylemem, dolandırıcıdır.','I hang up and tell nobody; it must be a scammer.'], e: { y: -4 }, f: [], r: ['Doğru sezdiniz, ama arama kayda geçmedi. Aynı kişi on dakika sonra öğrenciyi aradı.','Your instinct was right, but the call was not recorded. Ten minutes later the same person called the student.'] }
    ] },
  { at: ['Cuma 19.00','Friday 19:00'],
    text: f => f.memory ? ['BT, bellek kopyasında ve güvenlik duvarı kaydında üç gün önce NAS’tan dışarıya 14 GB aktarım buldu. Klasörde müşteri sonuçları ve kodlanmış hasta örneklerinin listesi var. Kod anahtarı başka bir sunucuda.','In the memory image and the firewall log, IT found a 14 GB outbound transfer from the NAS three days ago. The folder holds client results and a list of coded patient samples. The code key is on another server.']
      : ['Bellek izleri yok, ama güvenlik duvarı kaydı üç gün önce NAS’tan dışarıya 14 GB aktarım gösteriyor. Hangi dosyalar olduğu kesin değil. Klasörde müşteri sonuçları ve kodlanmış hasta örneklerinin listesi var.','There are no traces from memory, but the firewall log shows a 14 GB outbound transfer from the NAS three days ago. It is not certain which files. The folder holds client results and a list of coded patient samples.'],
    opts: [
      { l: ['Düzeyi ihlale yükseltir, öğrenme saatini yazar, hukuk ve veri koruma sorumlusunu bu akşam ararım.','I raise the level to breach, write down the time we learned of it, and call legal and the data protection officer tonight.'], e: { y: 16 }, f: ['clock'], best: 1, r: ['Kayıt: 19.00, olası kişisel veri ihlali öğrenildi. En geç bildirim: Pazartesi 19.00.','Record: 19:00, possible personal data breach learned. Latest notification: Monday 19:00.'] },
      { l: ['Kesinleşmeden kimseyi telaşlandırmam, Pazartesi yeniden bakarız.','I do not alarm anyone until it is certain; we look again on Monday.'], e: { y: -20 }, f: [], r: ['Saat yine de işliyor. Pazartesi sabahı 72 saatin 62’den fazlası geçmiş olacak.','The clock is running anyway. By Monday morning more than 62 of the 72 hours will be gone.'] },
      { l: ['Dürüst olmak için bütün müşterilere hemen kendim ayrıntılı e-posta yazarım.','To be honest with them, I email every client myself with full details right away.'], e: { y: -8, d: -6 }, f: ['clientmail'], r: ['Niyet doğru, yol yanlış: doğrulanmamış bilgi, onaysız metin ve belki saldırganın okuduğu bir e-posta hesabı.','Right intention, wrong route: unverified facts, an unapproved text and perhaps an email account the attacker is reading.'] },
      { l: ['Liste kodluydu, kişisel veri sayılmaz; geçerim.','The list was coded, so it is not personal data; I move on.'], e: { y: -18 }, f: [], r: ['Anahtar kurumda olduğu için kodlanmış veri anonim değildir. Bunu değerlendirecek kişiye sorulmadı.','The institution holds the key, so coded data are not anonymous. The person who should assess this was not asked.'] }
    ] },
  { at: ['Cumartesi 09.00','Saturday 09:00'],
    text: f => f.manual ? ['Gece ölçümleri düzenli: dondurucular −79 ve −78 °C. Fidye notundaki adresten “48 saat” yazan yeni bir ileti geldi. Bir proje yürütücüsü “kendi bütçemden öderim, tezler yanacak” diyor.','The night readings are steady: the freezers are at −79 and −78 °C. A new message came from the address in the ransom note saying “48 hours”. A project leader says “I will pay from my own budget, the theses will be lost”.']
      : ['Sabah kapıyı açan teknisyen 2 numaralı dondurucuyu −61 °C’de buldu; ne zamandır böyle olduğu bilinmiyor. Aynı anda fidye notundaki adresten “48 saat” yazan yeni bir ileti geldi. Bir proje yürütücüsü “kendi bütçemden öderim” diyor.','The technician who opened up in the morning found freezer 2 at −61 °C; nobody knows for how long. At the same time a new message came from the address in the ransom note saying “48 hours”. A project leader says “I will pay from my own budget”.'],
    opts: [
      { l: ['Kimse yanıt vermez ve ödemez; ileti delil olarak saklanır, karar üst yönetim, hukuk ve kollukla alınır. Numuneleri biyogüvenlik değerlendirir.','Nobody replies or pays; the message is kept as evidence, and the decision is taken with senior management, legal and the police. Biosafety assesses the samples.'], e: { y: 12, d: 6, g: 6 }, f: ['police'], best: 1, r: ['Hukuk birimi suç duyurusu hazırlığına başladı. Numune durumu biyogüvenlik tutanağına geçti.','The legal office began preparing a criminal complaint. The state of the samples was entered in the biosafety record.'] },
      { l: ['Zaman kazanmak için pazarlık eder gibi yanıt yazarım.','I reply as if bargaining, to gain time.'], e: { y: -10, d: -4 }, f: [], r: ['Yanıt, hesabın izlendiğini ve kurumun hazırlıksız olduğunu gösterdi. Fiyat arttı.','The reply showed that the account was being read and that the institution was unprepared. The price went up.'] },
      { l: ['Yürütücü ödesin, tezler daha önemli.','Let the project leader pay; the theses matter more.'], e: { y: -22, h: -4 }, f: [], r: ['Ödeme, anahtarın çalışacağını da verinin silineceğini de garanti etmez. Kurum adına yetkisiz bir işlem oldu.','Payment guarantees neither that the key works nor that the data are deleted. It was also an unauthorised act on behalf of the institution.'] }
    ] },
  { at: ['Cumartesi 11.00','Saturday 11:00'],
    text: f => (f.spread || f.naslost) ? ['NAS ve ona bağlı gece yedeği kilitli. Elde üç hafta önce dolaba kaldırılmış çevrim dışı bir disk var. Saldırganın en az üç gündür içeride olduğu biliniyor. Pazartesi iki müşteriye sonuç sözü verilmiş.','The NAS and the nightly backup connected to it are locked. There is an offline disk put away in a cupboard three weeks ago. The attacker is known to have been inside for at least three days. Results are promised to two clients on Monday.']
      : ['NAS sağlam görünüyor, dün geceki yedek de duruyor. Saldırganın en az üç gündür içeride olduğu biliniyor. Pazartesi iki müşteriye sonuç sözü verilmiş.','The NAS looks intact and last night’s backup is there. The attacker is known to have been inside for at least three days. Results are promised to two clients on Monday.'],
    opts: [
      { l: ['Temiz kurulum yaptırır; yedeği denetler, yöntem dosyasını onaylı sürümle karşılaştırır, kontrol numunesi çalıştırırım. Gecikmeyi kabul ederim.','I have a clean build made, check the backup, compare the method file with the approved version and run a control sample. I accept the delay.'], e: { h: 14, d: 6, y: 6 }, f: ['clean'], best: 1, r: ['Karşılaştırmada bir yöntem dosyasının üç gün önce değiştiği görüldü. Onaylı sürüm geri yüklendi, kontrol numunesi sınırlar içinde çıktı.','The comparison showed that one method file had changed three days ago. The approved version was restored and the control sample was within limits.'] },
      { l: ['En yeni yedeği aynı makineye yükler, Pazartesiye yetiştiririm.','I restore the newest backup to the same machine and make Monday.'], e: { h: -12, d: -12, y: -8 }, f: ['dirty'], r: ['Sistem açıldı. Pazar gecesi aynı not geri geldi: giriş yolu kapatılmamıştı.','The system started. On Sunday night the same note came back: the entry route had not been closed.'] },
      { l: ['Bilgisayarları silip sıfırdan kurdurur, eski veriden vazgeçerim.','I have the computers wiped and rebuilt and give up the old data.'], e: { h: -4, d: -24 }, f: [], r: ['Temiz bir başlangıç, ama inceleme için hiçbir şey kalmadı. Üretilemeyecek ham veri de gitti.','A clean start, but nothing was left to investigate. Raw data that cannot be produced again are gone too.'] }
    ] },
  { at: ['Pazartesi 10.00','Monday 10:00'],
    text: f => f.clientmail ? ['Cuma gecesi e-postanızı alan bir müşterinin kalite müdürü arıyor: “Geçen hafta verdiğiniz sonuçlara güvenebilir miyiz? Yazınızda her şeyin sızdığı söyleniyor.”','The quality manager of a client who received your email on Friday night calls: “Can we trust the results you gave us last week? Your message says everything leaked.”']
      : ['Bir müşterinin kalite müdürü arıyor: “Bir sorun yaşadığınızı duyduk. Geçen hafta verdiğiniz sonuçlara güvenebilir miyiz?”','The quality manager of a client calls: “We heard you had a problem. Can we trust the results you gave us last week?”'],
    opts: [
      { l: ['Bildiklerimizi, bilmediklerimizi ve şu tarihten sonraki sonuçları doğrulayana kadar beklettiğimizi iletişim ve hukukla hazırlanan metinle bildiririm.','With a text prepared by communications and legal, I say what we know, what we do not, and that results after a given date are on hold until verified.'], e: { y: 14, h: 4 }, f: ['honest'], best: 1, r: ['Müşteri memnun değil ama işbirliği yapıyor. Beklemedeki sonuçlar için bir yeniden ölçüm takvimi istendi.','The client is not happy but cooperates. They asked for a schedule of repeat measurements for the results on hold.'] },
      { l: ['“Her şey yolunda, endişe etmeyin” derim.','I say “everything is fine, do not worry”.'], e: { y: -20 }, f: [], r: ['İki gün sonra bir yöntem dosyasının değiştiği duyuldu. Müşteri artık hiçbir açıklamaya inanmıyor.','Two days later it became known that a method file had changed. The client no longer believes any explanation.'] },
      { l: ['Hukuki süreç var diyerek hiçbir bilgi vermem.','I give no information, saying there is a legal process.'], e: { y: -8 }, f: [], r: ['Müşteri, sözleşmedeki bildirim maddesini hatırlattı ve yazılı açıklama istedi.','The client pointed to the notification clause in the contract and asked for a written statement.'] }
    ] }
];

/* Bitişte bayraklardan çıkan dersler */
const LESSONS = [
  [f => f.power, ['Elektriği kesmek bilgisayarla birlikte soğuk zinciri de durdurdu. Plana “önce ağ, asla dondurucu” yazın.','Cutting power stopped the cold chain with the computer. Write “network first, never the freezer” in the plan.']],
  [f => !f.isolated, ['İlk 15 dakikada ağdan ayırma yapılmadı. Cihaz bilgisayarlarının kablosuna görünür bir etiket ve yanına telefon numarası koyun.','The computer was not isolated in the first 15 minutes. Put a visible tag on the network cable of instrument PCs, with a phone number.']],
  [f => !f.team, ['Biyogüvenlik ilk çağrıda yoktu. Telefon zincirine ekleyin.','Biosafety was not in the first call. Add them to the phone chain.']],
  [f => !f.manual, ['Uzaktan alarm susunca elle ölçüm başlamadı. Boş çizelgeyi şimdiden dondurucuya asın.','Manual readings did not start when the remote alarm went silent. Hang a blank log on the freezer now.']],
  [f => !f.clock, ['Öğrenme saati yazılmadı ya da geç yazıldı. 72 saatin sahibi önceden belli olmalı.','The time of learning was not recorded, or was recorded late. The owner of the 72 hours must be known in advance.']],
  [f => !f.clean, ['Bilimsel doğrulama yapılmadan geri dönüldü. Kurtarma listesine yöntem dosyası ve kontrol numunesini ekleyin.','You returned without scientific validation. Add the method file and the control sample to the recovery list.']],
  [f => f.vendorbad, ['Doğrulanmamış bir arama yeni bir kapı açtı. Tedarikçi numaralarını sözleşmeden alıp karta yazın.','An unverified call opened a new door. Copy vendor numbers from the contract onto the card.']]
];

/* Seçenekler sahneden sahneye farklı sırada gösterilir; uzman seçimi hep aynı yerde durmaz. */
const order = at => { const n = SCENES[at].opts.length, k = (at * 2 + 1) % n; return SCENES[at].opts.map((_, i) => (i + k) % n); };

export function halmer(el){
  let picks = load('halmer', []);
  const run = () => {
    const m = { ...START }, f = {};
    picks.forEach((p, i) => { const o = SCENES[i].opts[p]; Object.entries(o.e).forEach(([k, v]) => (m[k] = Math.max(0, Math.min(100, m[k] + v)))); o.f.forEach(x => (f[x] = true)); });
    return { m, f };
  };
  /* Bir sahnenin metni, o ana kadarki bayraklarla yazılır. */
  const sceneText = i => { const f = {}; picks.slice(0, i).forEach((p, n) => SCENES[n].opts[p].f.forEach(x => (f[x] = true))); return t(SCENES[i].text(f)); };
  const meters = m => `<div class="meters">${METERS.map(([k, l]) => `<div><span>${esc(t(l))}</span><b>${m[k]}</b><i><em class="${m[k] < 40 ? 'low' : ''}" style="width:${m[k]}%"></em></i></div>`).join('')}</div>`;
  const report = () => {
    const { m, f } = run();
    return [T('HALMER karar tatbikatı','HALMER decision exercise'), T('Senaryo kurgusaldır; eğitim amaçlıdır.','The scenario is fictional and for training.'), '', ...METERS.map(([k, l]) => `${t(l)}: ${m[k]}/100`), '',
      ...SCENES.flatMap((s, i) => { const o = s.opts[picks[i]], b = s.opts.find(x => x.best); return [t(s.at), sceneText(i), `${T('Karar','Decision')}: ${t(o.l)}`, `${T('Sonuç','Result')}: ${t(o.r)}`, ...(o.best ? [] : [`${T('Uzman seçimi','Expert choice')}: ${t(b.l)}`]), '']; }),
      T('Plana eklenecekler','To add to the plan'), ...LESSONS.filter(([w]) => w(f)).map(([, l]) => '- ' + t(l))].join('\r\n');
  };
  const draw = () => {
    const at = picks.length, { m, f } = run(), last = at ? SCENES[at - 1].opts[picks[at - 1]] : null;
    if (at < SCENES.length) {
      const s = SCENES[at];
      el.innerHTML = `${meters(m)}${last ? `<p class="lab-why" role="status"><b>${esc(t(SCENES[at - 1].at))}</b> ${esc(t(last.r))}</p>` : ''}
        <div class="scene"><p class="scene-at" tabindex="-1">${esc(t(s.at))} <small>${at + 1}/${SCENES.length}</small></p><p>${esc(sceneText(at))}</p>
        <div class="scene-opts">${order(at).map(i => `<button type="button" data-lab="${i}">${esc(t(s.opts[i].l))}</button>`).join('')}</div></div>
        ${at ? `<button type="button" class="btn small" data-lab="undo">${T('Son kararı geri al','Undo last decision')}</button>` : ''}`;
      return;
    }
    const best = picks.filter((p, i) => SCENES[i].opts[p].best).length, less = LESSONS.filter(([w]) => w(f));
    el.innerHTML = `${meters(m)}<p class="lab-why" role="status"><b>${esc(t(SCENES[at - 1].at))}</b> ${esc(t(last.r))}</p>
      <h3 class="scene-at" tabindex="-1">${T(`Değerlendirme: ${SCENES.length} karardan ${best} tanesi uzman seçimiyle aynı`, `Review: ${best} of ${SCENES.length} decisions match the expert choice`)}</h3>
      ${less.length ? `<p>${T('Bu kararların gösterdiği, plana eklenecek işler:','What these decisions show should be added to the plan:')}</p><ul>${less.map(([, l]) => `<li>${esc(t(l))}</li>`).join('')}</ul>` : `<p>${T('Temel adımların hepsini korudunuz. Şimdi bilerek kötü bir yol deneyin ve sonraki sahnelerin nasıl değiştiğine bakın.','You kept all the basic steps. Now try a bad route on purpose and see how the later scenes change.')}</p>`}
      ${SCENES.map((s, i) => { const o = s.opts[picks[i]]; return `<details class="check-q"><summary>${o.best ? '✓' : '•'} ${esc(t(s.at))}: ${esc(t(o.l))}</summary><p>${esc(t(o.r))}</p>${o.best ? '' : `<p><b>${T('Uzman seçimi','Expert choice')}:</b> ${esc(t(s.opts.find(x => x.best).l))}</p>`}</details>`; }).join('')}
      <div class="row"><button type="button" class="btn solid" data-lab="save">${T('Dökümü indir','Download the log')}</button><button type="button" class="btn" data-lab="again">${T('Yeniden başlat','Restart')}</button></div>`;
  };
  el.onclick = e => {
    const k = e.target.closest('[data-lab]')?.dataset.lab; if (k === undefined) return;
    if (k === 'save') return saveText('halmer-tatbikat.txt', report());
    if (k === 'again') picks = []; else if (k === 'undo') picks = picks.slice(0, -1); else picks = [...picks, +k];
    store('halmer', picks); draw();
    el.querySelector('.scene-at')?.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'start' });
  };
  draw();
}
