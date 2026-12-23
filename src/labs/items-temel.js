/* Temel kademenin seçimli uygulamaları. ok: doğru seçeneğin sırası. HelixLab ve olaylar kurgusaldır. */
export const ALAN = {
  options: [['Biyogüvenlik','Biosafety'], ['Biyoemniyet','Biosecurity'], ['Sibergüvenlik','Cybersecurity'], ['Siberbiyogüvenlik','Cyberbiosecurity']],
  items: [
    { s: ['Santrifüjde tüp kırıldı; kapak açılırken aerosol oluşmuş olabilir.','A tube broke in the centrifuge; aerosol may have formed when the lid was opened.'], ok: 0,
      why: ['Kazayla maruziyet riski. Oda boşaltılır, prosedür uygulanır, bildirilir.','Risk of accidental exposure. The room is cleared, the procedure followed and the event reported.'] },
    { s: ['Dondurucu envanterinde iki kriyotüp eksik; kapı kayıtlarında açıklanamayan bir giriş yok.','Two cryotubes are missing from the freezer inventory; the door log shows no unexplained entry.'], ok: 1,
      why: ['Materyal kaybı. Önce sayım hatası mı, yetkisiz alım mı araştırılır; “giriş yok” tek başına aklamaz, içeriden biri de almış olabilir.','Loss of material. First establish whether it is a counting error or unauthorised removal; “no entry” proves nothing on its own, an insider may have taken them.'] },
    { s: ['Muhasebe biriminin e-posta hesabı ele geçirilmiş; laboratuvar sistemleri etkilenmemiş.','The accounting unit’s email account was taken over; laboratory systems are unaffected.'], ok: 2,
      why: ['Klasik bir hesap olayı. Yine de laboratuvara fatura kılıfıyla sahte mesaj gelebilir; haberdar olun.','A classic account incident. Still, fake invoices may now reach the laboratory; be aware.'] },
    { s: ['Pipetleme robotunun yöntem dosyasında seyreltme oranı değişmiş; kimin değiştirdiği bilinmiyor.','The dilution ratio in the liquid handling robot’s method file has changed; nobody knows who did it.'], ok: 3,
      why: ['Dijital bir değişiklik deneyin sonucunu bozuyor. Etkilenen tarih aralığı bulunur, sonuçlar askıya alınır.','A digital change corrupts the experiment. Find the affected dates and put the results on hold.'] },
    { s: ['Muhafaza odasında bina otomasyonu arızalanmış, basınç değeri ekranda donmuş.','Building automation has failed in the containment room and the pressure reading is frozen on the screen.'], ok: 3,
      why: ['Dijital gösterge yanlışsa muhafaza doğrulanamaz. Biyogüvenlik kararı da hemen devreye girer: doğrulanamayan oda güvende sayılmaz.','If the digital display is wrong, containment cannot be verified. The biosafety decision follows at once: a room that cannot be verified is not considered safe.'] },
    { s: ['Ziyaretçi, eşlik eden olmadan arşiv odasında bulunmuş.','A visitor was found in the archive room without an escort.'], ok: 1,
      why: ['Yetkisiz fiziksel erişim. Bir bilgisayar açıksa siberbiyogüvenlik boyutu da doğar.','Unauthorised physical access. If a computer was open, there is a cyberbiosecurity side as well.'] },
    { s: ['Sentez siparişi gönderilen dizi, müşterinin onayladığından üç baz farklı çıkmış.','The sequence sent for synthesis turned out to differ by three bases from the one the client approved.'], ok: 3,
      why: ['Dijital dizi fiziksel DNA’ya dönüşür. Bağımsız doğrulama olmasaydı fark edilmezdi.','A digital sequence becomes physical DNA. Without independent verification it would not have been noticed.'] },
    { s: ['Teknisyen, biyogüvenlik kabini sertifikası dolmuşken çalışmaya devam etmiş.','A technician kept working although the biosafety cabinet’s certification had expired.'], ok: 0,
      why: ['Koruma doğrulanmamış. Kök neden sorulur: hatırlatma neden gelmedi?','Protection has not been verified. Ask for the root cause: why did no reminder arrive?'] }
  ]
};
export const KONTROL = {
  items: [
    { s: ['Dizileyicide üç yıldır kimsenin kullanmadığı bir uzaktan destek aracı açık duruyor.','A remote support tool nobody has used for three years is still active on the sequencer.'],
      options: [['Kullanıcılara uyarı göndermek','Send users a warning'], ['Aracı kaldırmak','Remove the tool'], ['Araca daha uzun parola koymak','Give the tool a longer password']], ok: 1,
      why: ['Ortadan kaldırma en güçlü basamaktır ve burada hiçbir işi aksatmaz.','Elimination is the strongest step, and here it disrupts no work.'] },
    { s: ['Sonuçlar cihazdan ofise USB bellekle taşınıyor.','Results travel from the instrument to the office on a USB stick.'],
      options: [['“USB’ye dikkat” afişi','A “mind the USB” poster'], ['USB kullanan kişiyi uyarmak','Warning the person who uses it'], ['Denetimli ağ aktarımına geçmek','Moving to a controlled network transfer']], ok: 2,
      why: ['İkame: aynı iş daha güvenli bir yolla yapılır. Afiş, ihtiyacı ortadan kaldırmaz.','Substitution: the same work is done a safer way. A poster does not remove the need.'] },
    { s: ['Öğrenciler ham veri klasöründe yanlışlıkla dosya silebiliyor.','Students can delete files in the raw data folder by accident.'],
      options: [['Klasörü onlara salt okunur yapmak','Make the folder read-only for them'], ['Silmeyin diye e-posta atmak','Email them not to delete'], ['Haftalık kontrol listesi','A weekly checklist']], ok: 0,
      why: ['Mühendislik kontrolü hatayı imkânsız kılar; e-posta yalnız hatırlatır.','An engineering control makes the mistake impossible; an email only reminds.'] },
    { s: ['Muhafaza odasındaki cihaz ortak hesapla çalışıyor ve üretici başka hesaba izin vermiyor.','The instrument in the containment room runs on a shared account and the vendor allows no other.'],
      options: [['Riski yok saymak','Ignore the risk'], ['Cihazı kullanımdan kaldırmak','Retire the instrument'], ['Kullanım kaydı, kilitli oda ve ayrı ağ','Usage log, locked room and separate network']], ok: 2,
      why: ['Ortadan kaldırmak mümkün değilse telafi edici kontrol kurulur ve kalan risk yazılı kabul edilir.','When elimination is not possible, use compensating controls and accept the remaining risk in writing.'] },
    { s: ['Sahte e-posta denemesinde ekibin üçte biri parolasını yazdı.','In a phishing test one third of the team typed their password.'],
      options: [['Oltalamaya dayanıklı MFA ve eğitim','Phishing-resistant MFA plus training'], ['Yalnız yıllık eğitim','Annual training only'], ['Tıklayanların listesini asmak','Posting a list of those who clicked']], ok: 0,
      why: ['Teknik kontrol, insan yanıldığında da çalışır. Eğitim onu tamamlar; utandırma bildirimi öldürür.','A technical control works even when people err. Training completes it; shaming kills reporting.'] },
    { s: ['Dondurucu alarmı yalnız bir kişinin telefonuna gidiyor.','The freezer alarm goes to one person’s phone only.'],
      options: [['O kişiden telefonu hep açık tutmasını istemek','Ask that person to keep the phone on'], ['Yanıtlanmayan alarmın ikinci ve üçüncü kişiye geçmesi','Unanswered alarms pass to a second and third person'], ['Alarm sesini yükseltmek','Turn up the alarm volume']], ok: 1,
      why: ['Tek nokta arızası kaldırılır. İyi tasarım kimsenin hep uyanık olmasını gerektirmez.','This removes a single point of failure. Good design does not need anyone to be always awake.'] }
  ]
};
export const CIHAZ = {
  options: [['Güncelle','Update it'], ['Ayır ve sınırla','Separate and restrict'], ['Kaldır ya da kapat','Remove or switch off'], ['Önce üreticiye sor','Ask the vendor first']],
  items: [
    { s: ['Ofis dizüstü bilgisayarında bekleyen işletim sistemi güncellemesi var.','An office laptop has a pending operating system update.'], ok: 0,
      why: ['Olağan BT varlığı: geciktirmeyin.','An ordinary IT asset: do not delay.'] },
    { s: ['HPLC yazılımı yalnız desteği bitmiş bir işletim sisteminde çalışıyor; cihaz her gün gerekli.','The HPLC software runs only on an unsupported operating system; the instrument is needed every day.'], ok: 1,
      why: ['Güncellenemez, vazgeçilemez. Ayrı ağ bölümü, internetsiz çalışma, tek yönlü aktarım.','It can be neither updated nor given up. Separate segment, no internet, one-way transfer.'] },
    { s: ['Dizileyici için üreticinin duyurduğu kritik bir güvenlik yaması var; cihaz tanı amaçlı doğrulanmış.','The vendor has announced a critical security patch for the sequencer; the instrument is validated for diagnostics.'], ok: 3,
      why: ['Yama gerekli, ama önce doğrulama etkisi ve yöntem üreticiyle netleşir. O arada bağlantı sınırlandırılır. Beklemek ile hemen kurmak arasındaki doğru yol budur.','The patch is needed, but first settle its effect on validation and the method with the vendor. Restrict the connection meanwhile. This is the right way between waiting and installing at once.'] },
    { s: ['Koridorda, iki yıl önceki bir projeden kalma ağa bağlı bir kamera var; kimse kullanmıyor.','There is a networked camera in the corridor from a project two years ago; nobody uses it.'], ok: 2,
      why: ['Kullanılmayan cihaz yalnız risk üretir. Ayarları sıfırlanıp kaldırılır, envanterden düşülür.','An unused device produces only risk. Reset it, remove it and take it off the inventory.'] },
    { s: ['Wi-Fi’lı sıcaklık kaydediciler çalışıyor, soğuk zincir için gerekli; misafir ağına bağlanmışlar.','Wi-Fi temperature loggers work and are needed for the cold chain; they are connected to the guest network.'], ok: 1,
      why: ['İzleme ağına alınır, fabrika parolası değiştirilir. Kapatmak numuneleri izlemesiz bırakırdı.','Move them to the monitoring network and change the factory password. Switching them off would leave samples unmonitored.'] },
    { s: ['Eski bir sunucuda 2015’ten kalma sonuç dosyaları duruyor; saklama süresi dolmamış, sunucu yama almıyor.','An old server holds result files from 2015; the retention period has not ended and the server gets no patches.'], ok: 2,
      why: ['Veri korunur, sunucu kapatılır: dosyalar doğrulanarak güvenli arşive taşınır, sonra sunucu hizmetten çıkarılır ve diski silinir.','Keep the data, switch off the server: move the files to a secure archive and verify them, then retire the server and wipe its disk.'] }
  ]
};
export const ZINCIR = {
  items: [
    { s: ['Saldırgan web sitenizden cihaz modelini ve sorumlunun adını öğrendi.','The attacker learned the instrument model and the name of its manager from your website.'],
      options: [['Web sitesini kapatmak','Close the website'], ['Bilinen numaradan geri arama kuralı','A rule to call back on a known number'], ['Cihazı değiştirmek','Replace the instrument']], ok: 1,
      why: ['Açık bilgi saklanamaz; onu kullanan aramayı geçersiz kılarsınız.','Open information cannot be hidden; you disarm the call that uses it.'] },
    { s: ['Sorumluya “servis portalı” görünümlü sahte bir giriş sayfası gönderildi. Kişi parolasını yazdı.','The manager was sent a fake login page that looks like a “service portal”. They typed their password.'],
      options: [['Güvenlik ya da geçiş anahtarı','A security key or passkey'], ['Daha karmaşık parola','A more complicated password'], ['Yedekleme','Backup']], ok: 0,
      why: ['Parola ne kadar karmaşık olursa olsun yazıldıysa gitmiştir. Anahtar sahte alan adına imza atmaz.','However complicated, a typed password is gone. A key does not sign for a fake domain.'] },
    { s: ['Saldırgan sorumlunun hesabıyla girdi. Bu hesap bütün ortak klasörlere yazabiliyor.','The attacker logged in with the manager’s account, which can write to every shared folder.'],
      options: [['Antivirüsü yenilemek','Renewing the antivirus'], ['Ofis kapısını kilitlemek','Locking the office door'], ['En az yetki','Least privilege']], ok: 2,
      why: ['Hesap ele geçse bile zarar, o hesabın yetkisi kadar olur.','Even if an account is taken, the damage is limited to that account’s rights.'] },
    { s: ['Ofis bilgisayarından dizileyici bilgisayarına geçmeye çalışıyor.','They try to move from the office computer to the sequencer PC.'],
      options: [['Farkındalık eğitimi','Awareness training'], ['Ağ bölütleme','Network segmentation'], ['Şifreli e-posta','Encrypted email']], ok: 1,
      why: ['Ofis ağından cihaza yol yoksa yayılma burada biter.','If there is no path from the office network to the instrument, the spread ends here.'] },
    { s: ['Gece 03.00’te tanınmayan bir bulut hesabına 40 GB yükleniyor.','At 03:00, 40 GB is being uploaded to an unknown cloud account.'],
      options: [['İzleme ve gece aranacak bir numara','Monitoring and a number to call at night'], ['Yıllık denetim','An annual audit'], ['Yeni politika yazmak','Writing a new policy']], ok: 0,
      why: ['Bu noktada yalnız görmek ve o anda durdurmak işe yarar. Uyarı sabaha kalırsa veri gitmiştir.','At this point only seeing it and stopping it now helps. If the alert waits until morning, the data are gone.'] },
    { s: ['Sabah bütün ortak klasörler şifrelenmiş.','In the morning all shared folders are encrypted.'],
      options: [['Bulutla eşitlenen klasör','A folder kept in sync with the cloud'], ['Saldırganla pazarlık','Negotiating with the attacker'], ['Denenmiş çevrim dışı yedek','A tested offline backup']], ok: 2,
      why: ['Son katman. Eşitleme şifreli dosyayı da eşitler. Çalınan verinin yayımlanması tehdidini ise yedek çözmez; bu yüzden erken halkalar daha değerlidir.','The last layer. Synchronisation also syncs the encrypted file. Backup does not solve the threat to publish stolen data, which is why the early links are worth more.'] }
  ]
};
export const YEDEKPLAN = {
  options: [['Yedek sayılır','Counts as a backup'], ['Eksik','Incomplete'], ['Yedek değil','Not a backup']],
  items: [
    { s: ['Klasör bulutla sürekli eşitleniyor; sürüm geçmişi kapalı.','A folder is kept in sync with the cloud; version history is off.'], ok: 2,
      why: ['Silinen ya da şifrelenen dosya dakikalar içinde bulutta da öyle olur.','A deleted or encrypted file becomes so in the cloud within minutes.'] },
    { s: ['Her gece ayrı sunucuya, haftada bir çıkarılıp kilitlenen diske kopya; geçen ay bir dosya geri yüklendi.','A copy goes to a separate server every night and to a disk that is unplugged and locked away weekly; a file was restored last month.'], ok: 0,
      why: ['Üç kopya, iki ortam, biri çevrim dışı ve denenmiş. Kopyalardan birinin bina dışında olması planı tamamlar.','Three copies, two media, one offline and tested. Keeping one copy off site completes the plan.'] },
    { s: ['Her gece otomatik yedek alınıyor. Kimse geri yükleme denemedi.','An automatic backup runs every night. Nobody has tried a restore.'], ok: 1,
      why: ['Kopya var, kanıt yok. Bugün tek bir dosya açın.','There is a copy but no proof. Open one file today.'] },
    { s: ['Ham veri yalnız cihazın kendi diskinde ve o disk RAID yapısında.','Raw data are only on the instrument’s own disk, which is a RAID array.'], ok: 2,
      why: ['RAID disk arızasına karşı çalışma sürekliliği sağlar; silinme, şifrelenme ve yangına karşı kopya değildir.','RAID keeps you running through a disk failure; it is not a copy against deletion, encryption or fire.'] },
    { s: ['Sonuçlar üç yerde yedekli; cihaz yöntem dosyaları hiçbir yerde yok.','Results are backed up in three places; instrument method files nowhere.'], ok: 1,
      why: ['Veri geri gelir, deney başlayamaz. Yöntem ve ayar dışa aktarımını plana ekleyin.','The data return but the experiment cannot start. Add exported methods and settings to the plan.'] }
  ]
};
export const FAKTOR = {
  options: [['Güvenlik anahtarı','Security key'], ['Geçiş anahtarı (telefon)','Passkey (phone)'], ['Uygulama kodu','App code'], ['MFA uygun değil, başka kontrol','MFA does not fit, use another control']],
  items: [
    { s: ['Bütün sunuculara erişen BT yöneticisi hesabı.','The IT administrator account that reaches every server.'], ok: 0,
      why: ['En yüksek yetki, en güçlü yöntem. Yedek ikinci anahtar da kaydedilir.','The highest rights need the strongest method. Register a spare second key too.'] },
    { s: ['Araştırmacının kurumsal e-postası; telefonu her zaman yanında ve ekran kilitli.','A researcher’s institutional email; the phone is always at hand with a screen lock.'], ok: 1,
      why: ['Oltalamaya dayanıklı ve ek donanım istemez. Güvenlik anahtarı da doğru olurdu; yaygın kullanımda geçiş anahtarı daha kolay benimsenir.','Phishing-resistant and needs no extra hardware. A security key would also be right; for wide use a passkey is adopted more easily.'] },
    { s: ['Telefonun giremediği muhafaza odasındaki LIMS terminali; kişisel hesapla açılıyor.','A LIMS terminal in a containment room where phones are not allowed; it opens with personal accounts.'], ok: 0,
      why: ['Odada kalan, dekontamine edilebilir anahtar. Anahtar kişiye özeldir; malzeme uyumu biyogüvenlik sorumlusuyla konuşulur.','A key that stays in the room and can be decontaminated. It belongs to one person; check material compatibility with the biosafety officer.'] },
    { s: ['Tedarikçi portalı yalnız doğrulayıcı uygulama kodunu destekliyor.','The vendor portal supports only authenticator app codes.'], ok: 2,
      why: ['Sunulan en güçlü yöntem kullanılır. Anahtar desteğini yazılı isteyin.','Use the strongest method offered. Ask for key support in writing.'] },
    { s: ['Eski kromatografi bilgisayarı: tek yerel hesap, ağdan ayrık, yazılım ek doğrulamayı desteklemiyor.','An old chromatography PC: one local account, off the network, software supports no extra login step.'], ok: 3,
      why: ['Kilitli oda, kullanım kaydı ve tek yönlü aktarım. Olmayan özelliği beklemek yerine önündeki kapıyı güçlendirin.','Locked room, usage log and one-way transfer. Strengthen the door in front rather than waiting for a missing feature.'] },
    { s: ['Gece çalışan otomatik yedekleme işinin kullandığı hizmet hesabı.','The service account used by the automatic nightly backup.'], ok: 3,
      why: ['Makine onay veremez. Hesap etkileşimli girişe kapatılır, yalnız gereken yere yetkilendirilir, gizli bilgisi kasada tutulup yenilenir.','A machine cannot approve a prompt. Block interactive login, authorise it only where needed, keep its secret in a vault and rotate it.'] }
  ]
};
