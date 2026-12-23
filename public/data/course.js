/* Eğitim portalı: modüller, ek ders kartları ve sınav soruları. Her metin [tr, en] sırasıyladır.
   Ders kartı: [başlık tr, başlık en, metin tr, metin en]
   Soru: [soru tr, soru en, doğru tr, doğru en, yanlış1 tr, en, yanlış2 tr, en] (seçenekler ekranda karıştırılır) */
window.COURSE = [
{id:'temeller', from:['temeller'], tool:'sozluk',
 title:['Siber biyogüvenliğin temelleri','Fundamentals of cyberbiosecurity'],
 cards:[
  ['Üç güvenlik hedefi','Three security goals','Gizlilik: yalnız yetkili erişir. Bütünlük: kayıtlar izinsiz değişmez. Erişilebilirlik: sistemler gerektiğinde çalışır.','Confidentiality: only the authorised get access. Integrity: records cannot be changed without permission. Availability: systems work when needed.'],
  ['Ramak kala bildirimi','Reporting near misses','Cezalandırıcı olmayan bildirim, aynı hatanın tekrarlanmasını önler. Olayı erken bildirmek riskin büyümesini engeller.','Non-punitive reporting stops the same mistake recurring. Reporting early keeps a risk from growing.']],
 q:[
  ['Biyoemniyet neyi amaçlar?','What is the aim of biosecurity?','Materyali kayıp, hırsızlık ve kötüye kullanımdan korumak','Protecting material from loss, theft and misuse','Kazayla maruziyeti önlemek','Preventing accidental exposure','Atık maliyetini azaltmak','Cutting waste costs'],
  ['Risk değerlendirmesinin ilk adımı hangisidir?','What is the first step of risk assessment?','Tehlikeyi tanımlamak','Identify the hazard','Kontrolü seçmek','Choose the control','Bütçe ayırmak','Set a budget'],
  ['Bir sonucun izinsiz değiştirilmesi hangi hedefi bozar?','Unauthorised change to a result breaks which goal?','Bütünlük','Integrity','Erişilebilirlik','Availability','Gizlilik','Confidentiality'],
  ['Siberbiyogüvenlik neyi birlikte ele alır?','What does cyberbiosecurity bring together?','Siber olayların biyolojik güvenlik, araştırma bütünlüğü ve halk sağlığına etkisini','Effects of cyber incidents on biological security, research integrity and public health','Yalnız ağ donanımını','Network hardware only','Yalnız laboratuvar atığını','Laboratory waste only'],
  ['Ramak kala bir olayda doğru davranış nedir?','What is right after a near miss?','Bildirmek ve kök nedeni incelemek','Report it and examine the root cause','Kimseye söylememek','Tell no one','Sorumluyu cezalandırmak','Punish the person'],
  ['“Tek önlem yetmez” ne demektir?','What does “one control is not enough” mean?','Yönetişim, kimlik, ağ, veri ve kurtarma katmanları birlikte çalışmalı','Governance, identity, network, data and recovery layers must work together','Her cihaza iki parola konmalı','Every device needs two passwords','Yalnız yedek almak yeterli','Backups alone are enough']]},
{id:'bilgi', from:['bilgi'], tool:'yedek',
 title:['Laboratuvarda bilgi güvenliği','Information security in the laboratory'],
 cards:[
  ['BT ve işletim teknolojisi','IT and operational technology','BT: bilgisayar, sunucu, e-posta. OT: dizileyici, biyoreaktör, dondurucu izleme. OT’deki olay fiziksel deneyi durdurabilir.','IT: computers, servers, email. OT: sequencers, bioreactors, freezer monitoring. An OT incident can stop the physical experiment.'],
  ['Ağ bölütleme','Network segmentation','Her cihazın her cihazla konuşması gerekmez. Ağı ayırmak yayılmayı sınırlar.','Not every device needs to talk to every other. Separating the network limits spread.']],
 q:[
  ['Hangisi işletim teknolojisine (OT) örnektir?','Which is an example of operational technology?','Biyoreaktör','Bioreactor','E-posta sunucusu','Email server','Ofis bilgisayarı','Office PC'],
  ['Ağ bölütlemenin amacı nedir?','What is the aim of network segmentation?','Saldırının yayılmasını sınırlamak','Limiting how far an attack spreads','İnterneti hızlandırmak','Speeding up the internet','Parolaları kaldırmak','Removing passwords'],
  ['En az yetki ilkesi nedir?','What is least privilege?','Yalnız gereken erişim, yalnız gereken süre','Only the access needed, only as long as needed','Herkese yönetici yetkisi','Admin rights for everyone','Ekip için tek ortak hesap','One shared team account'],
  ['3-2-1 kuralındaki “1” neyi anlatır?','What is the “1” in 3-2-1?','Bir kopya ayrı ya da çevrimdışı','One copy kept separate or offline','Yılda bir yedek','One backup a year','Tek bir disk','A single disk'],
  ['Denenmemiş bir yedek nedir?','What is an untested backup?','Yalnızca bir varsayım','Only an assumption','Tam güvence','Full assurance','Arşiv kopyası','An archive copy'],
  ['Ortak veriye erişilemiyorsa ilk yapılacak iş hangisi?','Shared data is unreachable. What comes first?','Etkilenen bilgisayarı ayırıp BT’ye bildirmek','Isolate affected computers and tell IT','Şüpheli eki yeniden açmak','Reopen the suspicious attachment','Kendi başına dosyaları silmek','Delete files on your own']]},
{id:'varlik', from:['varlik'], tool:'varlik',
 title:['Varlık haritalama ve risk','Asset mapping and risk'],
 cards:[
  ['Kritikliği ne belirler?','What makes an asset critical?','Araştırmaya etkisi, yerine konabilirliği, bağımlılıklar ve hassasiyeti. Eşsiz bir numune koleksiyonu yeniden üretilemeyebilir.','Its research impact, replaceability, dependencies and sensitivity. A unique sample collection may be impossible to recreate.'],
  ['Varlık, olay, zayıflık','Asset, event, vulnerability','Numune koleksiyonu varlıktır, dondurucu arızası olaydır, izlenmeyen alarm zayıflıktır.','A sample collection is an asset, a freezer failure is an event, an unmonitored alarm is a vulnerability.']],
 q:[
  ['Hangisi görünmeyen bir varlıktır?','Which is a hidden asset?','Örnek metadata’sı','Sample metadata','Santrifüj','Centrifuge','Tezgâh','Bench'],
  ['“İzlenmeyen dondurucu alarmı” nedir?','What is an “unmonitored freezer alarm”?','Zayıflık','A vulnerability','Varlık','An asset','Sonuç','A consequence'],
  ['İyi bir risk cümlesinde ne bulunur?','What belongs in a good risk statement?','Zayıflık, olay, varlık ve sonuç','Vulnerability, event, asset and consequence','Yalnız tehdidin adı','Only the threat name','Yalnız maliyet','Only the cost'],
  ['Kritiklik için hangisi tek başına yeterli değildir?','Which alone does not decide criticality?','Satın alma fiyatı','Purchase price','Yerine konabilirlik ve etki','Replaceability and impact','Bağımlılıklar ve hassasiyet','Dependencies and sensitivity'],
  ['Risk haritalamada ilk adım nedir?','What comes first in mapping risk?','Neyin korunacağını belirlemek','Identify what needs protecting','Yazılım satın almak','Buy software','Olasılığı puanlamak','Score the likelihood'],
  ['Yalnız üç varlık korunabiliyorsa seçim neye dayanmalı?','If only three assets can be protected, what guides the choice?','Bağımlılıklar ve etki','Dependencies and impact','Alfabetik sıra','Alphabetical order','En yeni cihazlar','The newest devices']]},
{id:'hirsizlik', from:['hirsizlik'], tool:'tatbikat',
 title:['Siber hırsızlıktan korunma','Protection against cyber theft'],
 cards:[
  ['Her halkanın savunması','A defence for every link','Keşif: farkındalık. İlk erişim: çok faktörlü doğrulama ve yama. Yerleşme: en az yetki. Yayılma: ağ bölütleme. Sızma: izleme ve yedek.','Reconnaissance: awareness. Initial access: MFA and patching. Persistence: least privilege. Spread: segmentation. Exfiltration: monitoring and backup.']],
 q:[
  ['Saldırı zincirinde hangisi doğrudur?','Which is true of the attack chain?','Erken bir halkayı kırmak gerisini durdurur','Breaking an early link stops the rest','Her halka korunmadıkça savunma boşunadır','Defence is useless unless every link is covered','Yalnız son halka önemlidir','Only the last link matters'],
  ['Zincirin ilk halkası hangisidir?','Which is the first link?','Keşif','Reconnaissance','Sızma','Exfiltration','Yayılma','Spread'],
  ['İlk erişime karşı en uygun önlem hangisi?','Best control against initial access?','Çok faktörlü doğrulama ve yama','Multi-factor authentication and patching','Yazıcıyı değiştirmek','Replacing the printer','Dosya adlarını kısaltmak','Shortening file names'],
  ['Cihaz bilgisayarları neden uzun süre yamasız kalabilir?','Why can instrument computers stay unpatched for long?','Üretici yazılımı yalnız eski sürümde çalıştığı için','Vendor software runs only on the old version','Elektriği az kullandıkları için','They use little power','Hiç açılmadıkları için','They are never switched on'],
  ['Üniversite laboratuvarlarını hedef yapan nedir?','What makes university labs targets?','Açıklık, değerli veri, dağınık yönetim ve güven kültürü','Openness, valuable data, scattered management and trust','Yalnız büyük bina olmaları','Only their large buildings','Hiç veri üretmemeleri','Producing no data'],
  ['İçeriden tehdit neden farklıdır?','Why is the insider threat different?','Kişinin zaten yetkili erişimi vardır','The person already has authorised access','Her zaman bot kullanır','It always uses bots','Yalnız dışarıdan gelir','It only comes from outside']]},
{id:'mfa', from:['mfa'], tool:'oltalama',
 title:['Çok faktörlü doğrulama','Multi-factor authentication'],
 cards:[],
 q:[
  ['Hangisi iki ayrı faktör sayılır?','Which counts as two different factors?','Parola ve güvenlik anahtarı','Password and security key','Parola ve güvenlik sorusu','Password and security question','İki farklı parola','Two different passwords'],
  ['Oltalamaya dayanıklı yöntem hangisi?','Which method is phishing-resistant?','Geçiş anahtarı','Passkey','SMS kodu','SMS code','Uygulamadaki 6 haneli kod','6-digit app code'],
  ['Güvenlik anahtarı sahte sitede neden çalışmaz?','Why does a security key fail on a fake site?','Yalnız kayıtlı alan adına imza attığı için','It signs only for the registered domain','İnternete bağlı olmadığı için','It is not online','Parolayı ezberlediği için','It memorises the password'],
  ['Gece beklemediğiniz bir onay bildirimi geldi. Ne yaparsınız?','An unexpected approval prompt arrives at night. You…','Reddeder, parolayı değiştirir, bildiririm','Reject, change the password, report','Durması için onaylarım','Approve to make it stop','Görmezden gelirim','Ignore it'],
  ['Kurtarma kodları nerede saklanmalı?','Where should recovery codes be kept?','Kâğıtta, kilitli bir yerde','On paper, locked away','E-posta kutusunda','In your email','Masaüstünde bir dosyada','In a file on the desktop'],
  ['MFA’nın kurulduğu nasıl doğrulanır?','How do you confirm MFA works?','Çıkış yapıp girince ikinci faktör istenir','Sign out and in: a second factor is asked','Uygulamanın simgesine bakılır','Look at the app icon','Parola değiştirilir','Change the password']]},
{id:'isbirligi', from:['isbirligi'], tool:'isbirligi',
 title:['Araştırma güvenliği ve işbirliği','Research security and collaboration'],
 cards:[
  ['Çift kullanım','Dual use','Aynı bilgi yararlı ya da zararlı amaçla kullanılabilir. Bu, araştırmayı yasaklamaz; değerlendirme gerektirir.','The same knowledge can serve good or harm. That does not ban the research; it calls for assessment.'],
  ['Takma ad anonimlik değildir','Pseudonymous is not anonymous','Kimlik yeniden bağlanabiliyorsa veri kişisel veri olmayı sürdürebilir.','If identity can be re-linked, data may remain personal data.']],
 q:[
  ['Takma adlandırılmış hasta verisi anonim midir?','Is pseudonymised patient data anonymous?','Hayır, yeniden bağlanabilir','No, it can be re-linked','Evet, her zaman','Yes, always','Yalnız yurt içinde','Only domestically'],
  ['Çift kullanım potansiyeli ne gerektirir?','What does dual-use potential call for?','Değerlendirme','Assessment','Otomatik yasak','An automatic ban','Hiçbir şey','Nothing'],
  ['Ortaklığa başlamadan önce hangisi sorulmalı?','What should be asked before a partnership?','Fonu kim veriyor ve veriye kim erişecek?','Who funds it and who will access the data?','Ortağın logosu ne renk?','What colour is the partner logo?','Toplantı kaç dakika?','How long are meetings?'],
  ['Acele isteyen bir ortak ham hasta verisi isterse?','A partner urgently wants raw patient data. You…','Durur; yetki, onam ve anlaşmayı kontrol ederim','Pause and check authority, consent and agreement','Hemen e-postayla yollarım','Email it at once','İsimleri silip yollarım','Remove names and send'],
  ['Güvenli veri paylaşımının sırası hangisine uyar?','Which fits safe data sharing?','Sınıflandır, onay al, en aza indir, güvenli aktar, kaydet','Classify, approve, minimise, transfer securely, record','Gönder, sonra sor','Send first, ask later','Tümünü kişisel buluta koy','Put everything in a personal cloud'],
  ['Araştırma güvenliğinin amacı nedir?','What is research security for?','İşbirliğini sürdürülebilir ve sorumlu kılmak','Keeping collaboration sustainable and responsible','Uluslararası işbirliğini bitirmek','Ending international collaboration','Yayın yapmayı engellemek','Preventing publication']]},
{id:'yz', from:['yz','corum-ai-rmf'], tool:'yz',
 title:['Yapay zekâyı sorumlu kullanmak','Using AI responsibly'],
 cards:[
  ['İlişki nedensellik değildir','Correlation is not causation','İki şey birlikte değişiyorsa gizli bir etken olabilir. Mekanizma iddiası deney ister.','If two things move together a hidden factor may be at work. Mechanistic claims need experiments.'],
  ['Süreci kaydedin','Record the process','Model ve sürüm, girdi ve istem, tarih ve çıktı, insan düzeltmeleri.','Model and version, input and prompt, date and output, human changes.']],
 q:[
  ['YZ tahmini tek başına kanıt mıdır?','Is an AI prediction evidence by itself?','Hayır, deneyle doğrulanmalı','No, experiments must confirm it','Evet','Yes','Yalnız yayımlanmışsa evet','Yes if published'],
  ['YZ’nin verdiği kaynakla ne yapılır?','What to do with a reference from AI?','Var olduğu ve iddiayı desteklediği özgün metinden doğrulanır','Verify it exists and supports the claim','Doğrudan atıf verilir','Cite it directly','Yazar adına bakmak yeter','Checking the author name is enough'],
  ['Yayımlanmamış genom verisini dış araca yüklemeden önce?','Before uploading unpublished genomic data?','Yetki ve kurum politikası kontrol edilir','Check authorisation and policy','Dosya adı değiştirilir','Rename the file','Hiçbir şey gerekmez','Nothing is needed'],
  ['Beş soru hangileridir?','What are the five questions?','Görev, veri, risk, doğrulama, kayıt','Task, data, risk, verify, record','Kim, ne, nerede, ne zaman, kaça','Who, what, where, when, how much','Hız, maliyet, boyut, renk, marka','Speed, cost, size, colour, brand'],
  ['İki değişken birlikte artıyorsa ne söylenebilir?','Two variables rise together. What follows?','Nedensellik için ayrıca deney gerekir','Causation needs separate experiments','Biri kesin ötekine yol açar','One surely causes the other','İlişki her zaman tesadüftür','The link is always chance'],
  ['YZ destekli analizin izlenebilirliği için ne kaydedilir?','What makes AI-assisted analysis traceable?','Model, sürüm, girdi, tarih, çıktı ve insan düzeltmeleri','Model, version, input, date, output and human edits','Yalnız sonuç grafiği','Only the final chart','Bilgisayarın markası','The computer brand']]},
{id:'butunluk', from:['butunluk'], tool:'butunluk',
 title:['Araştırma verisi bütünlüğü','Research data integrity'],
 cards:[
  ['Görüntü işlemleri','Image operations','Tüm görüntüye eşit parlaklık ayarı çoğunlukla kabul edilir. Öğe silmek ya da kopyalamak kabul edilemez.','Uniform brightness changes are usually acceptable. Cloning or removing features is not.']],
 q:[
  ['Ham veri dosyası nasıl saklanır?','How are raw data files kept?','Salt okunur; kopya üzerinde çalışılır','Read-only; work on copies','Doğrudan düzeltilir','Edited directly','Analizden sonra silinir','Deleted after analysis'],
  ['Psödoreplikasyon nedir?','What is pseudoreplication?','Bağımlı gözlemleri bağımsız n saymak','Counting dependent observations as independent n','Deneyi yinelemek','Repeating an experiment','Körleme yapmak','Blinding'],
  ['Dışlama ölçütü ne zaman belirlenir?','When are exclusion criteria set?','Deneyden önce','Before the experiment','p değeri görüldükten sonra','After seeing the p value','Hakem isterse','When a reviewer asks'],
  ['Hangisi kabul edilemez?','Which is not acceptable?','Görüntüden bir öğeyi silmek','Removing a feature from an image','Tüm görüntüye eşit kontrast ayarı','Uniform contrast adjustment','Belirtilmiş kırpma','Disclosed cropping'],
  ['Dışlanan örnek için ne yapılır?','What about an excluded sample?','Kaydı ve nedeni saklanır','Keep the record and reason','Tamamen silinir','Delete it entirely','Gizlenir','Hide it'],
  ['İyi bir bütünlük sorusu hangisi?','Which is a good integrity question?','Her şeklin ham dosyasını bulabiliyor muyum?','Can I find the raw file for every figure?','Şekil yeterince güzel mi?','Is the figure pretty enough?','p değeri küçültülebilir mi?','Can the p value be made smaller?']]},
{id:'korunma', from:['oltalama','yedekleme'], tool:'oltalama',
 title:['Günlük korunma: oltalama ve yedek','Daily protection: phishing and backup'],
 cards:[],
 q:[
  ['Oltalamada sık görülen baskı hangisi?','A common pressure in phishing?','Acele ettirmek','Urgency','Uzun süre tanımak','Plenty of time','Hiçbir şey istememek','Asking nothing'],
  ['Şüpheli talebi nasıl doğrularsınız?','How do you verify a suspicious request?','Elimdeki kayıtlı numara ya da adresten','Through the number or address I already hold','Mesajdaki numarayı arayarak','Calling the number in the message','Bağlantıya tıklayarak','Clicking the link'],
  ['Sahte alan adına karşı en dayanıklı doğrulama?','Most resistant to fake domains?','Donanım güvenlik anahtarı','Hardware security key','SMS kodu','SMS code','Güvenlik sorusu','Security question'],
  ['3-2-1-1-0’daki “0” ne demek?','What is the “0” in 3-2-1-1-0?','Geri yükleme denemesinde sıfır hata','Zero errors in restore tests','Sıfır maliyet','Zero cost','Hiç yedek almamak','No backups'],
  ['Fidye yazılımının ulaşması en zor kopya hangisi?','Which copy is hardest for ransomware to reach?','Çevrimdışı ya da değiştirilemez kopya','An offline or immutable copy','Aynı bilgisayardaki kopya','A copy on the same computer','Sürekli bağlı ortak sürücü','An always-connected shared drive'],
  ['Biri oltalama bağlantısına tıkladıysa?','Someone clicked a phishing link. Now?','Hemen bildirmesi desteklenir','Support them to report at once','Suçlanır','Blame them','Sessiz kalınır','Stay quiet']]}
];
/* Yeniden yazılan modüllerin gerekçeli soruları (ders-*.js) buraya eklenir. */
window.LESSONS = {};
window.QUIZ = {};
