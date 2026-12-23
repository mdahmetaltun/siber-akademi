/* Derinleşme dersleri (2) ve senaryo soruları. */
add('isbirligi',
['Uygulama: ortak ön değerlendirmesi','Worked example: assessing a partner',
`> Kurgusal durum :: Yurt dışından bir şirket, biyosensör projenize fon vermek ve ham sinyal verisine erişmek istiyor.

| Soru | Nereden öğrenilir? | Uyarı işareti |
| Şirket kimin, kime bağlı? | Resmî kayıtlar, araştırma ofisi | Sahiplik belirsiz |
| Fon nereden geliyor? | Sözleşme, mali birim | Üçüncü ülke üzerinden aktarım |
| Çıktı ne için kullanılacak? | Yazılı amaç | Amaç söylenmiyor ya da değişiyor |
| Yayın hakkı ne olacak? | Taslak sözleşme | Süresiz yayın yasağı |
| Veriye kim erişecek? | Veri yönetim planı | Sınırsız ham veri talebi |

Sonuç “evet” ya da “hayır” olmak zorunda değildir: **koşullu evet** de mümkündür (yalnız işlenmiş veri, süreli erişim, yayın hakkı korunmuş).`,
`> Fictional case :: A foreign company offers to fund your biosensor project and wants access to raw signal data.

| Question | Where to find out | Warning sign |
| Who owns it and whom does it answer to? | Official registers, research office | Unclear ownership |
| Where does the money come from? | Contract, finance unit | Routed through a third country |
| What will outputs be used for? | Written purpose | Purpose unstated or shifting |
| What about publication? | Draft contract | Open-ended publication ban |
| Who will access data? | Data management plan | Demand for unlimited raw data |

The answer need not be yes or no: a **conditional yes** is possible (processed data only, time-limited access, publication rights kept).`],
['Veri yönetim planı ve anlaşmalar','Data plans and agreements',
`İşbirliğinin kuralları proje başlamadan yazılır.

| Belge | Neyi düzenler? |
| Veri yönetim planı | Ne üretilecek, nerede tutulacak, kim erişecek, ne zaman silinecek |
| Veri paylaşım anlaşması (DSA) | Amaç, kapsam, güvenlik önlemi, ihlal bildirimi, imha |
| Materyal transfer anlaşması (MTA) | Numunenin kullanımı, devri, iadesi ve yayını |
| Gizlilik anlaşması (NDA) | Paylaşılan bilginin korunması |

**Proje bitince** unutulmasın: erişimleri kapatın, ortak klasörleri arşivleyin, anlaşmanın istediği verileri iade ya da imha edip kaydedin.

Kişisel sağlık verisi yurt dışına aktarılacaksa veri koruma hukuku ayrı koşullar getirir; hukuk birimine danışmadan aktarmayın.`,
`The rules of a collaboration are written before it starts.

| Document | What it governs |
| Data management plan | What is produced, where kept, who accesses, when deleted |
| Data sharing agreement (DSA) | Purpose, scope, safeguards, breach notice, destruction |
| Material transfer agreement (MTA) | Use, onward transfer, return and publication of samples |
| Non-disclosure agreement (NDA) | Protection of shared information |

**When the project ends:** close access, archive shared folders, return or destroy data as agreed and record it.

Transferring health data abroad carries separate legal conditions; consult legal counsel first.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Araştırma güvenliği işbirliğini mümkün kılmak içindir.
- Ortak, fon, amaç ve erişim anlaşmadan önce netleşir.
- Kurallar yazılı anlaşmaya dönüşür.
- Durum değişirse yeniden değerlendirilir.

? Ortak, proje ortasında yeni bir alt yüklenicinin veriye erişmesini istiyor. Ne yaparsınız? :: Kapsam değiştiği için yeniden değerlendirir, anlaşmayı ve onamı kontrol ederim.

? Kimliği kodlanmış veri göndermek anonimleştirme midir? :: Hayır; anahtar varsa takma adlandırmadır.`,
`- Research security exists to enable collaboration.
- Partner, funding, purpose and access are clarified first.
- Rules become written agreements.
- Reassess when circumstances change.

? Mid-project the partner wants a new subcontractor to access data. What do you do? :: The scope changed, so reassess and check the agreement and consent.

? Is sending coded data anonymisation? :: No; if a key exists it is pseudonymisation.`]);

add('yz',
['Uygulama: kaynak doğrulama','Worked example: checking a reference',
`Yapay zekâ size bir kaynak verdi. Dört adımda kontrol edin:

- **Var mı?** DOI’yi doi.org üzerinden açın; başlık ve yazar uyuyor mu?
- **Doğru mu aktarılmış?** Özeti değil, ilgili bölümü okuyun.
- **Destekliyor mu?** Çalışmanın türü iddiayı taşır mı? Hayvan deneyi insan etkinliğini göstermez.
- **Geçerli mi?** Geri çekilmiş ya da sonradan yanlışlanmış mı?

> Sık tuzak :: Gerçek bir dergi, gerçek bir yazar adı ve uydurma bir başlık bir arada gelebilir. Parçaların gerçek olması kaynağı gerçek yapmaz.

Aynı yöntem koda da uygulanır: üretilen analiz kodunu küçük, sonucu bilinen bir veriyle sınayın.`,
`An AI gave you a reference. Check it in four steps:

- **Does it exist?** Open the DOI at doi.org; do title and authors match?
- **Is it reported correctly?** Read the relevant section, not only the abstract.
- **Does it support the claim?** Can this study design carry it? Animal data does not show human efficacy.
- **Is it still valid?** Retracted or later contradicted?

> Common trap :: A real journal, a real author and an invented title can come together. Real parts do not make a real reference.

The same applies to code: test generated analysis code on small data with a known answer.`],
['Model değerlendirirken sorulacaklar','Questions to ask of a model',
`Bir makalede ya da üründe “%95 doğruluk” gördüğünüzde durun.

| Soru | Neden? |
| Hangi veride ölçüldü? | Eğitim verisinde ölçülen başarı yanıltır |
| Bağımsız dış doğrulama var mı? | Başka merkezde performans düşebilir |
| Sınıflar dengeli mi? | Nadir hastalıkta yüksek doğruluk anlamsız olabilir |
| Duyarlılık ve özgüllük nedir? | Tek sayı hataların türünü gizler |
| Veri sızıntısı dışlandı mı? | Aynı hastanın örneği iki kümede olabilir |

> Sayısal örnek :: Görülme sıklığı %1 olan bir durum için herkese “yok” diyen model %99 doğrudur ve hiçbir hastayı yakalamaz.`,
`When a paper or product says “95% accuracy”, pause.

| Question | Why |
| Measured on which data? | Performance on training data misleads |
| Is there independent external validation? | It may drop elsewhere |
| Are classes balanced? | High accuracy can be meaningless for rare disease |
| Sensitivity and specificity? | One number hides the kind of errors |
| Was leakage excluded? | One patient’s samples may be in both sets |

> Numerical example :: For a condition with 1% prevalence, a model that always says “no” is 99% accurate and finds no patient.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Tahmin hipotezdir; kanıt deneyle gelir.
- Her kaynak özgününden doğrulanır.
- Veri sınıfı bilinmeden dış araca yükleme yapılmaz.
- Süreç kaydedilir, son karar insanındır.

? Hakem olarak size gelen makaleyi bir yapay zekâ aracına yükleyebilir misiniz? :: Makale gizlidir; dergi politikası açıkça izin vermiyorsa hayır.

? Modeliniz kendi laboratuvarınızda çok iyi, başka yerde kötü. Olası neden? :: Model parti etkisi gibi yerel bir izi öğrenmiş olabilir.`,
`- A prediction is a hypothesis; evidence comes from experiments.
- Every reference is checked at source.
- Do not upload to external tools without knowing the data class.
- Record the process; humans decide.

? May you upload a manuscript you are reviewing to an AI tool? :: It is confidential; no, unless the journal explicitly allows it.

? Your model works well in your lab and poorly elsewhere. Why? :: It may have learned a local trace such as a batch effect.`]);

add('butunluk',
['Neden bu kadar önemli?','Why it matters so much',
`> Anket :: Nature’ın 2016’da 1.576 araştırmacıyla yaptığı ankette katılımcıların %70’inden fazlası başka bir araştırmacının deneyini tekrarlamayı denediğinde başaramadığını, yarıdan fazlası kendi deneyini tekrarlayamadığını bildirdi (Baker, Nature, doi:10.1038/533452a).

Bunun çoğu sahtecilik değildir; eksik yöntem, zayıf istatistik, seçici raporlama ve kayıp dosyalardır. Yani büyük kısmı **alışkanlıkla** önlenebilir.

Bütünlük aynı zamanda bir siber güvenlik konusudur: kimin neyi ne zaman değiştirdiğini gösteremiyorsanız, verinizin kurcalanmadığını da gösteremezsiniz.`,
`> Survey :: In Nature’s 2016 survey of 1,576 researchers, over 70% said they had failed to reproduce another researcher’s experiment and more than half had failed to reproduce their own (Baker, Nature, doi:10.1038/533452a).

Most of this is not fraud but missing methods, weak statistics, selective reporting and lost files. Much of it can be prevented by **habit**.

Integrity is also a security matter: if you cannot show who changed what and when, you cannot show your data was not tampered with.`],
['Teknik araçlar: özet değeri ve denetim izi','Tools: hashes and audit trails',
`**Özet değeri (hash)** bir dosyanın parmak izidir. Tek bir bit değişse değer bütünüyle değişir. Ham dosyayı kaydettiğiniz gün özetini alıp ayrı yerde saklarsanız, sonradan değişip değişmediğini gösterebilirsiniz.

macOS ya da Linux’ta:

> Komut :: shasum -a 256 veri_dosyasi.dat

Windows PowerShell’de:

> Komut :: Get-FileHash veri_dosyasi.dat -Algorithm SHA256

Diğer araçlar: sürüm denetimi (analiz kodu için), değiştirilemez yedek, elektronik laboratuvar defterinde denetim izi, cihaz saatlerinin eşitlenmesi.

Paylaşırken **FAIR** ilkelerini gözetin: bulunabilir, erişilebilir, birlikte çalışabilir, yeniden kullanılabilir (Wilkinson ve ark., Scientific Data 2016, doi:10.1038/sdata.2016.18). Erişilebilir, herkese açık demek değildir.`,
`A **hash** is a file’s fingerprint. Change one bit and the value changes completely. Take it the day you record a raw file, store it elsewhere, and you can later show whether the file changed.

On macOS or Linux:

> Command :: shasum -a 256 data_file.dat

In Windows PowerShell:

> Command :: Get-FileHash data_file.dat -Algorithm SHA256

Other tools: version control for analysis code, immutable backups, audit trails in electronic notebooks, synchronised instrument clocks.

When sharing, follow **FAIR**: findable, accessible, interoperable, reusable (Wilkinson et al., Scientific Data 2016, doi:10.1038/sdata.2016.18). Accessible does not mean open to all.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Köken bilinmeden veri güvenilir sayılamaz.
- Yanlılık deneyden önce önlenir.
- Ham dosya salt okunur, işlem belgelidir.
- Hayvan araştırmasında ARRIVE 2.0 izlenir (doi:10.1371/journal.pbio.3000410).

? Üç hayvandan onar hücre kaydettiniz. n kaçtır? :: Soru hayvan düzeyindeyse n = 3; hücreler bağımlı gözlemlerdir ya da model buna göre kurulmalıdır.

? Dosyanın değişmediğini iki yıl sonra nasıl gösterirsiniz? :: Kayıt günü alınıp ayrı saklanan özet değeriyle.`,
`- Data without provenance cannot be trusted.
- Bias is prevented before the experiment.
- Raw files are read-only and processing is documented.
- Animal research follows ARRIVE 2.0 (doi:10.1371/journal.pbio.3000410).

? You recorded ten cells from each of three animals. What is n? :: If the question is at animal level, n = 3; cells are dependent observations, or the model must account for it.

? How do you show two years later that a file is unchanged? :: With the hash taken on the recording day and stored separately.`]);

add('korunma',
['Uygulama: yedekleme planı','Worked example: a backup plan',
`İki soruyla başlayın:

- **RPO:** en fazla ne kadarlık veriyi kaybetmeyi göze alabilirim? (yedek sıklığını belirler)
- **RTO:** en geç ne kadar sürede yeniden çalışmalıyım? (geri yükleme yöntemini belirler)

| Veri | RPO | RTO | Plan |
| Numune envanteri | 1 gün | 4 saat | Günlük yedek, haftalık çevrim dışı kopya |
| Ham cihaz verisi | Her ölçüm | 3 gün | Otomatik aktarım, değiştirilemez depo |
| Analiz kodu | 1 gün | 1 gün | Sürüm denetimi ve uzak kopya |
| Cihaz yapılandırması | Her değişiklik | 2 gün | Kurulum dosyaları ve ayar yedeği |

Eşitleme (senkronizasyon) yedek değildir: silinen ya da şifrelenen dosya her yere eşitlenir.`,
`Start with two questions:

- **RPO:** how much data can I afford to lose? (sets backup frequency)
- **RTO:** how soon must I be working again? (sets restore method)

| Data | RPO | RTO | Plan |
| Sample inventory | 1 day | 4 hours | Daily backup, weekly offline copy |
| Raw instrument data | Every run | 3 days | Automatic transfer, immutable store |
| Analysis code | 1 day | 1 day | Version control and remote copy |
| Instrument configuration | Every change | 2 days | Installers and settings backup |

Synchronisation is not backup: a deleted or encrypted file syncs everywhere.`],
['Alan adı okuma atölyesi','Reading domains',
`Bir adresin kime ait olduğunu **sondan** okuyun: ilk eğik çizgiden hemen önceki iki ya da üç parça belirleyicidir. Aşağıdakiler kurgusaldır; kurum alanı **universite.edu.tr** olsun.

| Adres | Gerçek sahibi |
| posta.universite.edu.tr | Kurum |
| universite.edu.tr.giris-dogrula.com | giris-dogrula.com |
| universite-edu.com | Başka bir alan |
| unıversite.edu.tr (noktasız ı) | Benzer harfli tuzak |

Kısaltılmış bağlantı ve karekod gerçek adresi gizler; açmadan önce görüntüleyin. Emin değilseniz adresi kendiniz yazın.

? rektorluk.universite.edu.tr.dosya-paylas.net kime ait? :: dosya-paylas.net alanının sahibine; baştaki kurum adı yalnızca süstür.`,
`Read an address **from the end**: the two or three parts before the first slash decide ownership. These are fictional; the institution’s domain is **university.edu**.

| Address | Real owner |
| mail.university.edu | The institution |
| university.edu.login-check.com | login-check.com |
| university-edu.com | Another domain |
| unıversity.edu (dotless ı) | Look-alike trap |

Short links and QR codes hide the address; preview before opening. If unsure, type it yourself.

? Who owns rector.university.edu.share-files.net? :: The owner of share-files.net; the institution name in front is decoration.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Acele ettiren mesaj yavaşlama işaretidir.
- Başka kanaldan doğrulanır.
- Bildiren suçlanmaz.
- Yedek, geri yüklenebildiği kadar vardır.

? Bölüm başkanınızdan hediye kartı isteyen mesaj geldi. :: Bildiğim numaradan ararım; mesajdaki numarayı kullanmam ve bildiririm.

? Bulut klasörünüz eşitleniyor. Yedeğiniz var mı? :: Sürüm geçmişi ve ayrı bir kopya yoksa hayır.`,
`- A rushing message means slow down.
- Verify through another channel.
- Whoever reports is not blamed.
- A backup exists only as far as it can be restored.

? A message from your head of department asks for gift cards. :: Call the number I know, not the one in the message, and report it.

? Your cloud folder syncs. Do you have a backup? :: Not without version history and a separate copy.`]);

/* Senaryo soruları: modül sınavı ve final havuzuna eklenir. */
(function(){
  const q = (id, ...items) => COURSE.find(m => m.id === id).q.push(...items);
  q('temeller',
    ['Ortak hesapla yazılan sonuç klasöründe en güçlü kontrol hangisi?','Strongest control for a results folder with a shared account?','Ortak hesabı kaldırıp kişisel hesap açmak','Replace the shared account with personal ones','Kapıya uyarı yazmak','Put a warning on the door','Parolayı ekrana yapıştırmamak','Do not stick the password on the screen'],
    ['Kalan risk için doğru olan hangisi?','What is true of residual risk?','Kimin, neden kabul ettiği yazılır','Who accepts it and why is written down','Kontrol varsa risk sıfırdır','With a control the risk is zero','Konuşulmasına gerek yoktur','It need not be discussed']);
  q('bilgi',
    ['Yamalanamayan bir cihaz bilgisayarı için hangisi uygundur?','What suits an instrument computer that cannot be patched?','Ayrı ağ bölümü ve internet erişimini kapatmak','Own network segment and no internet','E-posta için de kullanmak','Also use it for email','Hiçbir şey yapmamak','Do nothing'],
    ['Olay anında etkilenen bilgisayara ne yapılır?','What to do with an affected computer in an incident?','Kapatmadan ağdan ayrılır','Disconnect without powering off','Hemen biçimlendirilir','Format it at once','Deney bitene kadar beklenir','Wait until the experiment ends']);
  q('varlik',
    ['“Bakım sözleşmesi yapmak” hangi ele alma seçeneğine en yakındır?','A service contract is closest to which treatment?','Aktarma','Transfer','Kabul','Accept','Yok sayma','Ignore'],
    ['Varlık kaydında her satırda mutlaka ne olmalı?','What must every row of an asset register have?','Bir sahip','An owner','Bir fiyat','A price','Bir fotoğraf','A photo']);
  q('hirsizlik',
    ['İçeriden risk için en sağlam yaklaşım hangisi?','Soundest approach to insider risk?','Herkese eşit uygulanan açık bir ayrılış ve erişim süreci','A clear offboarding and access process for everyone','Yabancı uyrukluları izlemek','Watching foreign nationals','Kimseye yetki vermemek','Giving nobody access'],
    ['Herkese açık bir paylaşım bağlantısı hangi katmandaki kapıdır?','A public sharing link is a door at which layer?','Dosya','File','Bina','Building','Elektrik','Power']);
  q('mfa',
    ['Uzun parola konusunda hangisi doğru?','Which is true about long passwords?','Her hesapta benzersiz olmalı; parola yöneticisi yardımcı olur','Unique per account; a password manager helps','Aynı uzun parola her yerde kullanılabilir','One long password can be reused','Parola uzunluğu önemsizdir','Length does not matter'],
    ['Telefonun yasak olduğu muhafaza alanında uygun yöntem?','Suitable method where phones are banned in containment?','Güvenlik anahtarı','Security key','SMS kodu','SMS code','MFA’yı kapatmak','Turn MFA off']);
  q('isbirligi',
    ['Proje bitince ne yapılır?','What happens when a project ends?','Erişimler kapatılır, veri anlaşmaya göre iade ya da imha edilir','Close access; return or destroy data as agreed','Erişimler açık bırakılır','Leave access open','Anlaşma silinir','Delete the agreement'],
    ['“Koşullu evet” ne demektir?','What is a “conditional yes”?','Sınırlı veri ve süreli erişim gibi güvencelerle işbirliği','Collaborate with safeguards such as limited data and time','Sormadan kabul','Accept without asking','Her koşulda ret','Always refuse']);
  q('yz',
    ['Sıklığı %1 olan durumda %99 doğruluk neden yetmeyebilir?','Why may 99% accuracy not suffice at 1% prevalence?','Model herkese “yok” deyip hiçbir hastayı bulmayabilir','A model may say “no” to all and find no patient','Sayı çok küçüktür','The number is too small','Doğruluk ölçülemez','Accuracy cannot be measured'],
    ['Hakemlik için gelen gizli makale dış araca yüklenir mi?','Upload a confidential manuscript under review to an external tool?','Politika açıkça izin vermiyorsa hayır','No, unless policy clearly allows','Her zaman evet','Always','Yalnız özeti kısaysa','Only if the abstract is short']);
  q('butunluk',
    ['Özet (hash) değeri ne işe yarar?','What is a hash for?','Dosyanın değişmediğini göstermeye','Showing a file is unchanged','Dosyayı küçültmeye','Compressing a file','Dosyayı yedeklemeye','Backing up a file'],
    ['Üç hayvandan onar hücre; soru hayvan düzeyinde. n?','Ten cells from each of three animals; animal-level question. n?','3','3','30','30','10','10']);
  q('korunma',
    ['RPO neyi belirtir?','What does RPO state?','Kaybı göze alınabilecek en fazla veri miktarını','The most data you can afford to lose','Geri dönüş süresini','The recovery time','Yedeğin fiyatını','The backup price'],
    ['university.edu.login-check.com adresinin sahibi?','Who owns university.edu.login-check.com?','login-check.com','login-check.com','university.edu','university.edu','İkisi birden','Both']);
})();
