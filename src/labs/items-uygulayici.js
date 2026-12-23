/* Uygulayıcı kademenin seçimli uygulamaları. ok: doğru seçeneğin sırası. Olaylar kurgusaldır. */
export const SINYAL = {
  options: [['Olağan','Ordinary'], ['Sor, açıklığa kavuştur','Ask and clarify'], ['Hemen bildir','Report at once']],
  items: [
    { s: ['Doktora öğrencisi gece 01.00’de laboratuvarda; zaman serisi deneyi var, rezervasyon kayıtlı.','A PhD student is in the laboratory at 01:00; there is a time-course experiment and the booking is on record.'], ok: 0,
      why: ['Kayıtla açıklanıyor. Gece çalışmak işaret değil, araştırmanın kendisidir. Yalnız çalışma güvenliğine dikkat edin.','The record explains it. Working at night is not a sign but research itself. Mind the safety of working alone.'] },
    { s: ['Ayrılacağını bildiren araştırmacı, projesiyle ilgisi olmayan üç klasörü bu hafta ilk kez açmış.','A researcher who announced their departure opened three folders unrelated to their project for the first time this week.'], ok: 1,
      why: ['Alışkanlık değişti ve iki işaret birleşti, ama masum bir açıklaması olabilir: devir listesi hazırlıyor olabilir. Sorumlu kişi, ayrılış görüşmesinde sorar.','A habit changed and two signs came together, but there may be an innocent reason: perhaps they are preparing the handover. The person in charge asks at the leaving interview.'] },
    { s: ['Sizin hesabınızla dün gece başka bir ülkeden giriş yapılmış; siz uyuyordunuz.','Your account was logged into from another country last night; you were asleep.'], ok: 2,
      why: ['Hesap ele geçmiştir. Parola değişir, oturumlar kapanır, BT o hesapla neye erişildiğine bakar.','The account has been compromised. Change the password, end sessions, and IT checks what was reached with it.'] },
    { s: ['Cihaz servisinin mühendisi bakımdan sonra kendi USB belleğine “hata kaydı” kopyalamak istiyor.','After maintenance the service engineer wants to copy an “error log” to their own USB stick.'], ok: 1,
      why: ['İstek olağan olabilir; ama kayıtta numune adları bulunabilir. İçeriğe birlikte bakın, kurumun kanalından gönderin.','The request may be ordinary, but the log may contain sample names. Look at it together and send it through the institution’s channel.'] },
    { s: ['Gece 03.00’te cihaz bilgisayarından bilinmeyen bir adrese 60 GB aktarım sürüyor.','At 03:00 a 60 GB transfer from an instrument PC to an unknown address is under way.'], ok: 2,
      why: ['Sürüyor olması belirleyicidir. Nöbetçiyi arayın, ağdan ayırma kararını olay sorumlusuyla verin.','What decides is that it is still running. Call the person on duty and decide with the incident lead whether to disconnect.'] },
    { s: ['Ortak klasörde kimsenin tanımadığı “yedek_eski2” adlı bir klasör var; tarihi üç yıl önce.','There is a folder “backup_old2” on the shared drive that nobody recognises; it is dated three years ago.'], ok: 1,
      why: ['Büyük olasılıkla unutulmuş bir kopya. Yine de içinde ne olduğu ve kimin gördüğü bilinmeli; sahibi yoksa arşivlenir ya da silinir.','Probably a forgotten copy. Still, find out what is in it and who can see it; if nobody owns it, archive or delete it.'] },
    { s: ['Tuzak olarak konan “parolalar.xlsx” dosyası açılmış.','The decoy file “passwords.xlsx” has been opened.'], ok: 2,
      why: ['Bu dosyanın hiçbir meşru kullanımı yok; bu yüzden tek işaret burada yeterlidir. Meraklı bir çalışan da olabilir; kararı kayıtlar verir.','This file has no legitimate use, so here one sign is enough. It may be a curious colleague; the logs will tell.'] },
    { s: ['Yeni gelen teknisyen ilk hafta çok sayıda SOP ve eğitim dosyası indirmiş.','A new technician downloaded many SOPs and training files in the first week.'], ok: 0,
      why: ['Yeni başlayandan beklenen davranıştır. “Çok indirme” kuralı bağlam olmadan yanlış alarm üretir.','This is what a newcomer is expected to do. A “many downloads” rule without context gives false alarms.'] }
  ]
};
export const TEDARIK = {
  options: [['Ver','Grant'], ['Koşulla ver','Grant with conditions'], ['Verme','Refuse']],
  items: [
    { s: ['Dizileyici üreticisi, planlı bakım için yarın 14.00–16.00 arası uzaktan bağlanmak istiyor.','The sequencer vendor asks to connect remotely for planned maintenance tomorrow, 14:00–16:00.'], ok: 1,
      why: ['Atlama sunucusu, kişiye özel hesap, MFA, kayıtlı oturum; 16.00’da kendiliğinden kapanır.','Jump server, personal account, MFA, recorded session; it closes by itself at 16:00.'] },
    { s: ['Aynı firma, “her seferinde uğraşmayalım” diye sürekli açık bir bağlantı istiyor.','The same company wants a permanently open connection “to save the trouble each time”.'], ok: 2,
      why: ['Kolaylık için sürekli kapı açılmaz. Karşılık olarak on dakikada açılan bir acil usul önerin.','A permanent door is not opened for convenience. Offer an emergency procedure that opens access in ten minutes instead.'] },
    { s: ['Kalibrasyon firması yıllık sertifikayı kurumsal portala yüklemek için okuma izni olmayan bir yükleme bağlantısı istiyor.','The calibration company asks for an upload-only link to deliver the annual certificate to the institutional portal.'], ok: 0,
      why: ['Yalnız yükleme, hiçbir şeyi göremez. En az yetkinin güzel bir örneği.','Upload only, nothing can be seen. A fine example of least privilege.'] },
    { s: ['Bulut LIMS firması, hata ayıklamak için gerçek müşteri kayıtlarının tam kopyasını istiyor.','The cloud LIMS company asks for a full copy of real client records for debugging.'], ok: 2,
      why: ['Amaç gerçek veriyi gerektirmez. Hatayı üreten üç uydurma kayıt hazırlayın ya da kendi ekranınızda birlikte inceleyin.','The purpose does not need real data. Prepare three made-up records that reproduce the error, or look at it together on your screen.'] },
    { s: ['Sentez firması, siparişteki diziyi biyogüvenlik taramasından geçirmek için alıcı bilgisi ve kullanım amacı soruyor.','The synthesis company asks for customer details and intended use to screen the ordered sequence for biosecurity.'], ok: 0,
      why: ['Sorumlu firmaların yaptığı budur; tarama yapmayan firma daha büyük sorundur. Bilgiyi kurumsal kanaldan verin.','This is what responsible companies do; one that does not screen is the bigger problem. Provide the details through the institutional channel.'] },
    { s: ['Üniversitenin başka bir bölümü, cihazınızı haftada iki gün kullanmak istiyor.','Another department of the university wants to use your instrument two days a week.'], ok: 1,
      why: ['İç birim de olsa kişisel hesap, eğitim, kullanım kaydı ve kendi klasörü gerekir; diğer müşterilerin sonuçlarını görmez.','Even an internal unit needs personal accounts, training, a usage log and its own folder; it does not see other clients’ results.'] }
  ]
};
export const ORTAK = {
  options: [['İlerle','Go ahead'], ['Koşullu evet','Yes, with conditions'], ['Dur, danış','Stop and consult']],
  items: [
    { s: ['Tanınmış bir üniversite, yayımlanmış veri setinizi yeniden analiz etmek ve sizi ortak yazar yapmak istiyor.','A well-known university wants to reanalyse your published dataset and make you a co-author.'], ok: 0,
      why: ['Veri zaten açık. Yazarlık katkı ölçütünü konuşmak yeter; gereksiz engel çıkarmak da güvenlik hatasıdır.','The data are already open. Agreeing on authorship criteria is enough; creating needless obstacles is also a security error.'] },
    { s: ['Yurt dışından bir şirket, biyosensör projenize fon vermek ve bütün ham sinyal verisine süresiz erişmek istiyor.','A foreign company wants to fund your biosensor project and have unlimited access to all raw signal data.'], ok: 1,
      why: ['Fon iyi haber. Koşul: işlenmiş veri ya da süreli erişim, yayın hakkı korunmuş, arka plan fikri mülkiyet listelenmiş.','Funding is good news. Conditions: processed data or time-limited access, publication rights protected, background intellectual property listed.'] },
    { s: ['Ortak, fonun asıl kaynağını sorduğunuzda “önemli değil, bizim aracılığımızla geliyor” diyor.','When you ask about the real source of the funds, the partner says “not important, it comes through us”.'], ok: 2,
      why: ['Belirsiz fon kendi başına suç değildir, ama siz çözemezsiniz. Araştırma ofisi yazılı bilgi ister.','An unclear source is not an offence in itself, but you cannot resolve it. The research office asks for written information.'] },
    { s: ['İki yıldır birlikte çalıştığınız grup, yeni bir doktora öğrencisine ortak klasörde okuma izni istiyor.','A group you have worked with for two years asks for read access to the shared folder for a new PhD student.'], ok: 1,
      why: ['Olağan. Kişiye özel hesap, bitiş tarihi, onam kapsamı ve gizlilik taahhüdü kontrol edilir.','Ordinary. Check for a personal account, an end date, the scope of consent and a confidentiality undertaking.'] },
    { s: ['Ortak, yayın öncesinde patent için 60 gün inceleme hakkı istiyor.','The partner asks for 60 days to review for patents before publication.'], ok: 0,
      why: ['Süreli ve gerekçeli; yaygın bir madde. Süresiz yasak olsaydı başka olurdu.','Limited in time and justified; a common clause. An unlimited ban would be different.'] },
    { s: ['Proje ortasında ortak, yönteminizi “savunma alanında da” kullanmak istediğini söylüyor.','Mid-project the partner says they also want to use your method “in the defence field”.'], ok: 2,
      why: ['Kullanım amacı değişti. Etik, ihracat kontrolü ve sözleşme yeniden değerlendirilir. Sonuç yine evet olabilir; karar yalnız sizin değildir.','The end use has changed. Ethics, export control and the contract are reassessed. The answer may still be yes, but the decision is not yours alone.'] },
    { s: ['Kongrede tanıştığınız biri, hücre hattınızdan bir tüpü valizinde götürmek istiyor.','Someone you met at a congress wants to take a vial of your cell line home in their suitcase.'], ok: 2,
      why: ['Taşıma güvenliği, izin, gümrük ve materyal transfer anlaşması var. Nazik yanıt: “Seve seve, MTA ve uygun kargoyla.”','There are transport safety, permits, customs and a material transfer agreement to consider. A kind answer: “Gladly, with an MTA and proper shipping.”'] },
    { s: ['Ortak üniversite, hasta verisinin kendi sunucusunda değil sizin güvenli ortamınızda analiz edilmesini öneriyor.','The partner university proposes analysing patient data in your secure environment rather than on their server.'], ok: 1,
      why: ['En iyi modellerden biri: veri yerinden oynamaz. Yine de etik onay, kişisel hesap ve çıktı denetimi gerekir.','One of the best models: the data do not move. Ethics approval, personal accounts and output checks are still needed.'] }
  ]
};
export const KIMLIK = {
  options: [['Doğrudan kimlikli','Directly identified'], ['Takma adlı: kişisel veri','Pseudonymised: personal data'], ['Anonim sayılabilir','Can count as anonymous']],
  items: [
    { s: ['Sonuç tablosu: protokol numarası, yaş, tanı, ölçüm.','A results table: hospital record number, age, diagnosis, measurement.'], ok: 0,
      why: ['Protokol numarası hastaneye kişiyi doğrudan gösterir.','The record number points the hospital straight to the person.'] },
    { s: ['Tablo: H-001…H-240 kodları, ölçümler; kod anahtarı sorumlu araştırmacının kilitli dolabında.','A table: codes H-001…H-240 and measurements; the code key is in the lead researcher’s locked cabinet.'], ok: 1,
      why: ['Anahtar var oldukça kişisel veridir. İyi bir uygulama, ama kural dışı değil.','As long as the key exists it is personal data. Good practice, but not exempt from the rules.'] },
    { s: ['Yayındaki özet: 240 hastada ortalama yaş 54, grup ortalamaları ve standart sapmalar.','A summary in a paper: mean age 54 in 240 patients, group means and standard deviations.'], ok: 2,
      why: ['Toplu değerlerden kişiye makul bir yolla ulaşılamaz. Çok küçük alt gruplarda yeniden düşünün.','Individuals cannot reasonably be reached from aggregates. Think again for very small subgroups.'] },
    { s: ['Kodsuz, anahtarı imha edilmiş tam genom dizileri.','Whole genome sequences without codes; the key has been destroyed.'], ok: 1,
      why: ['Dizinin kendisi ayırt edicidir ve akrabalara da ulaşır. Uygulamada anonim saymayın.','The sequence itself is distinctive and also leads to relatives. In practice do not treat it as anonymous.'] },
    { s: ['Tablo: nadir hastalık adı, ilçe, doğum tarihi, cinsiyet; ad ve kod yok.','A table: name of a rare disease, district, date of birth, sex; no name or code.'], ok: 1,
      why: ['Ad olmaması yetmez: bu dört bilgi küçük bir ilçede tek kişiyi gösterebilir. Tarihi yaşa, ilçeyi bölgeye genelleştirin.','Having no name is not enough: in a small district these four facts can single out one person. Generalise the date to age and the district to region.'] },
    { s: ['Mikroskop görüntüsü; dosya adı “YILMAZ_AYSE_kesit3.tif”.','A microscope image; the file name is “YILMAZ_AYSE_section3.tif”.'], ok: 0,
      why: ['İçerik kimliksiz, ad kimlikli. Dosya adı ve üst bilgi her zaman kontrol edilir.','The content has no identity, the name does. Always check the file name and metadata.'] }
  ]
};
export const SEKIL = {
  options: [['Kabul edilir','Acceptable'], ['Açıklama ister','Needs disclosure'], ['Kabul edilemez','Not acceptable']],
  items: [
    { s: ['Bütün gruplardaki bütün görüntülere aynı parlaklık aralığı uygulanmış, özgünler saklanmış.','The same brightness range was applied to all images in all groups and the originals were kept.'], ok: 0,
      why: ['Eşit, geri alınabilir ve izlenebilir. Yöntemde bir cümleyle belirtmek iyi olur.','Equal, reversible and traceable. A sentence in the methods is good practice.'] },
    { s: ['Blotta iki ayrı jelden alınan şeritler araya çizgi konup yan yana dizilmiş, şekil altında yazılmış.','Lanes from two gels are placed side by side with a dividing line, stated in the legend.'], ok: 1,
      why: ['Çizgi ve açıklama olduğu için olabilir. Yine de farklı jeller nicel olarak karşılaştırılamaz; derginin kuralına bakın.','Possible because of the line and the statement. Still, different gels cannot be compared quantitatively; check the journal’s rules.'] },
    { s: ['Arka plandaki leke, komşu bölgeden kopyalanan bir parçayla kapatılmış.','A stain in the background was covered with a piece copied from next to it.'], ok: 2,
      why: ['Öğe silmek ve kopyalamak veriyi değiştirir; “yalnız arka plandı” savunma değildir.','Removing and cloning features alters data; “it was only background” is no defence.'] },
    { s: ['Floresan görüntüye gama düzeltmesi yapılmış, bütün gruplara eşit.','Gamma correction was applied to fluorescence images, equally in all groups.'], ok: 1,
      why: ['Doğrusal olmayan işlem yoğunluk oranlarını değiştirir. Belirtilir; nicel ölçüm özgün veriden yapılır.','A nonlinear operation changes intensity ratios. Disclose it, and measure on the original data.'] },
    { s: ['Kontrol grubu için “daha güzel” olduğu gerekçesiyle başka bir deneyin görüntüsü kullanılmış.','For the control group an image from another experiment was used because it “looked nicer”.'], ok: 2,
      why: ['Görüntü iddia edilen numuneye ait değil. Niyet iyi olsa bile yanlış temsildir.','The image is not of the claimed sample. Even with good intentions it is misrepresentation.'] },
    { s: ['Görüntü ilgili alana kırpılmış, kırpılmamış hâli ek dosyada verilmiş.','The image was cropped to the relevant area and the uncropped version is in the supplement.'], ok: 0,
      why: ['Kırpma bağlamı gizlemiyor ve tamamı görülebiliyor.','The crop hides no context and the whole can be seen.'] }
  ]
};
export const YZVERI = {
  options: [['Yapabilirsiniz','You can'], ['Önce izin ve onaylı araç','Permission and an approved tool first'], ['Yüklemeyin','Do not upload']],
  items: [
    { s: ['Yayımlanmış, açık erişimli makalenizin özetini sadeleştirtmek.','Having the abstract of your published open-access paper simplified.'], ok: 0,
      why: ['Veri açık. Çıktıyı yine siz okuyun: anlam kaymış olabilir.','The data are public. Still read the output yourself: the meaning may have shifted.'] },
    { s: ['Hakem olarak size gelen makaleyi değerlendirme taslağı için yüklemek.','Uploading a manuscript you received as a reviewer to draft your report.'], ok: 2,
      why: ['Makale gizlidir. Dergi açıkça izin vermedikçe yapılmaz.','The manuscript is confidential. Do not, unless the journal explicitly allows it.'] },
    { s: ['Yayımlanmamış RNA dizileme sayım matrisini analiz ettirmek; numuneler hücre hattı.','Having an unpublished RNA sequencing count matrix analysed; samples are a cell line.'], ok: 1,
      why: ['Kişisel veri yok ama yayımlanmamış ve belki ortağa ait. Kurumun onayladığı araç ve ortağın onayı.','No personal data, but unpublished and perhaps partly your partner’s. Use an approved tool with the partner’s consent.'] },
    { s: ['Hata veren betiği içindeki veritabanı parolasıyla birlikte yapıştırmak.','Pasting a failing script together with the database password in it.'], ok: 2,
      why: ['Parolayı çıkarın, sonra sorun. Yapıştırdıysanız parolayı hemen değiştirin.','Remove the password, then ask. If you already pasted it, change the password now.'] },
    { s: ['Sütun adları ve üç uydurma satırla istatistik kodu yazdırmak.','Having statistics code written from column names and three made-up rows.'], ok: 0,
      why: ['En iyi alışkanlık. Kodu sonucu bilinen küçük bir veriyle sınayın.','The best habit. Test the code on small data with a known result.'] },
    { s: ['Kimliksizleştirilmiş hasta genomlarını dış bir varyant yorumlama hizmetine göndermek.','Sending de-identified patient genomes to an external variant interpretation service.'], ok: 1,
      why: ['Genom verisi anonim sayılmaz. Hukuki dayanak, sözleşme, etik onay ve aktarım koşulu tamamlanırsa mümkün.','Genomic data do not count as anonymous. Possible only with a legal basis, contract, ethics approval and transfer conditions.'] },
    { s: ['Toplantı ses kaydını özetletmek; katılımcılar kayıttan habersiz.','Having a meeting recording summarised; the participants did not know they were recorded.'], ok: 2,
      why: ['Önce kaydın kendisi sorun. Ses kişisel veridir; katılımcılar önceden bilgilendirilir.','The recording itself is the first problem. Voices are personal data; inform participants beforehand.'] },
    { s: ['Genel bir PCR sorun giderme sorusu: “Bantlar neden soluk çıkar?”','A general PCR troubleshooting question: “why are my bands faint?”'], ok: 0,
      why: ['Gizli bilgi yok. Yanıtı kitin kılavuzuyla karşılaştırın.','No confidential information. Compare the answer with the kit manual.'] }
  ]
};
