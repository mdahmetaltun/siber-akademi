/* 2. modül. Kaynak: Prof. Dr. Gökçe Merey'in Sivas 2026 sunumu, çalıştay el kitabı ve belirtilen yayınlar. */
window.LESSONS.bilgi = [
['Saldırgan laboratuvarınıza nasıl bakar?','How does an attacker see your laboratory?',
`Siz cihazları ve numuneleri görürsünüz. Dışarıdan bakan biri **bağlantıları** görür: internete açık servisler, web sitesindeki personel listesi, makalelerin yöntem bölümünde yazan cihaz modelleri, ihale ilanındaki tedarikçi adı. Bunların hiçbiri gizli değildir; birleşince bir hedef profili olur.

**Ne isterler?**

| Amaç | Laboratuvarda karşılığı |
| Para | Fidye, veriyi yayımlama tehdidi, satılabilir hasta verisi |
| Bilgi | Yayımlanmamış sonuç, dizi, yapı, patent öncesi fikir |
| Aksatma | Üretimi, tanıyı ya da araştırmayı durdurmak |

**Saldırı yüzeyi**, içeri girilebilecek bütün noktaların toplamıdır. Laboratuvarda dört halka çizin:

- **Çevre:** e-posta, uzaktan erişim, bulut LIMS, web sitesi.
- **Uç noktalar:** ofis bilgisayarları, dizüstüler, telefonlar, ortak oturumlar.
- **Cihazlar ve işletim teknolojisi:** cihaz bilgisayarları, dondurucu ve oda izleme, bina otomasyonu.
- **İnsan ve kâğıt:** personel, ziyaretçi, servis elemanı; duvardaki parola, atılan etiket.

**Yüzey her yeni bağlantıyla büyür** ve kimse küçülttüğünü hatırlamaz. Yılda bir kez tersini sorun: neyi **kapatabiliriz**? Kullanılmayan uzaktan erişim, eski bir sunucu, iki yıldır oturum açılmamış hesaplar.

> Kendiniz deneyin :: Kurum dışından biriymiş gibi on dakika arama yapın: laboratuvarınızın adı, cihaz modeli, tedarikçi, e-posta düzeni. Bulduklarınızı yazın. Bir sosyal mühendis de tam bunlarla başlar.

? Yöntem bölümünde cihaz modelini yazmayalım mı? :: Yazın; tekrarlanabilirlik için gereklidir. Önlem bilgiyi saklamak değil, o bilgiyle arayan “servis mühendisini” bilinen numaradan geri aramaktır.`,
`You see instruments and samples. Someone looking from outside sees **connections**: services open to the internet, the staff list on the website, the instrument models in your methods sections, the vendor's name in a tender notice. None of this is secret; put together it becomes a target profile.

**What do they want?**

| Aim | In a laboratory |
| Money | Ransom, threats to publish, patient data that can be sold |
| Information | Unpublished results, sequences, structures, pre-patent ideas |
| Disruption | Stopping production, diagnosis or research |

The **attack surface** is the sum of all points where someone could get in. Draw four rings in the laboratory:

- **Perimeter:** email, remote access, cloud LIMS, website.
- **Endpoints:** office computers, laptops, phones, shared sessions.
- **Instruments and operational technology:** instrument PCs, freezer and room monitoring, building automation.
- **People and paper:** staff, visitors, service engineers; the password on the wall, the discarded label.

**The surface grows with every new connection** and nobody remembers making it smaller. Once a year ask the opposite question: what can we **close**? Unused remote access, an old server, accounts nobody has used for two years.

> Try it :: Search for ten minutes as if you were an outsider: your laboratory's name, instrument model, vendor, email pattern. Write down what you find. A social engineer starts with exactly this.

? Should we stop naming the instrument model in the methods section? :: No; reproducibility needs it. The measure is not hiding the information but calling back, on a known number, the “service engineer” who uses it.`],

['Bilimsel cihaz bir bilgisayardır, ama sıradan değil','A scientific instrument is a computer, but not an ordinary one',
`Dizileyici, HPLC, akım sitometrisi, biyoreaktör, otomatik pipetleme robotu: hepsinin içinde bir işletim sistemi vardır. Yine de ofis bilgisayarı gibi yönetilemezler.

| | Bilgi teknolojisi (BT) | İşletim teknolojisi (OT) |
| Örnek | E-posta, sunucu, dizüstü, veri tabanı | Biyoreaktör, dondurucu izleme, havalandırma denetimi, dizileyici |
| Ömür | 3–5 yıl | Çoğu zaman 10 yıl ve üstü |
| Güncelleme | Sık, çoğunlukla otomatik | Seyrek; üretici onayı ve yeniden doğrulama ister |
| Durursa | İş gecikir | Deney, numune ya da muhafaza etkilenir |
| Öncelik | Çoğunlukla gizlilik | Çoğunlukla güvenlik ve süreklilik |

Üçüncü bir grup daha var: **nesnelerin interneti (IoT)**. Wi-Fi'lı sıcaklık kaydedici, akıllı priz, kamera. Ucuzdur, kolay kurulur, çoğu zaman kimse envantere yazmaz ve fabrika parolasıyla çalışır.

**Yamalanamayan cihaz için telafi edici kontroller.** Üretici yazılımı yalnız eski bir işletim sisteminde çalışıyorsa “güncelle” demek yetmez:

- **Ayır:** ayrı ağ bölümü, yalnız gereken hedefe izin.
- **Kapat:** internet, e-posta ve web gezintisi yok.
- **Tek yönlü aktar:** sonuçlar cihazdan güvenli sunucuya gider, geri yazılmaz.
- **Denetle:** USB yalnız kurumun belleğiyle, taramadan geçerek.
- **Yedekle:** ayar, yöntem ve kurulum dosyaları; cihaz bozulursa aylarca bekleyebilirsiniz.
- **Yazılı iste:** üreticiden destek bitiş tarihi ve güncelleme planı.

> Satın alırken :: En ucuz güvenlik önlemi şartnamedir. Beş soru ekleyin: Kaç yıl güvenlik güncellemesi verilecek? Uzaktan erişim nasıl açılıp kapanır ve kaydedilir? Varsayılan parola değiştirilebilir mi? Açık bulunduğunda nasıl haber verilecek? Yazılım bileşenleri listesi verilecek mi?

? Cihaz bilgisayarını tamamen ağdan çıkarmak en güvenli çözüm değil mi? :: Ağdan gelen saldırıyı keser, ama veri USB ile taşınmaya başlar ve yedek alınmaz. Çoğu zaman denetimli, dar bir bağlantı tam yalıtımdan daha güvenlidir.`,
`Sequencer, HPLC, flow cytometer, bioreactor, liquid handling robot: each has an operating system inside. Yet they cannot be managed like office computers.

| | Information technology (IT) | Operational technology (OT) |
| Examples | Email, server, laptop, database | Bioreactor, freezer monitoring, ventilation control, sequencer |
| Lifetime | 3–5 years | Often 10 years or more |
| Updates | Frequent, mostly automatic | Rare; need vendor approval and revalidation |
| If it stops | Work is delayed | Experiment, sample or containment is affected |
| Priority | Mostly confidentiality | Mostly safety and continuity |

There is a third group: the **Internet of Things (IoT)**. A Wi-Fi temperature logger, a smart plug, a camera. They are cheap and easy to install, usually nobody enters them in the inventory, and they run on the factory password.

**Compensating controls for a device that cannot be patched.** If the vendor software runs only on an old operating system, saying “update it” is not enough:

- **Separate:** its own network segment, allowed to reach only what it needs.
- **Close:** no internet, email or web browsing.
- **Transfer one way:** results go from the instrument to a secure server, nothing is written back.
- **Check:** USB only with the institution's own stick, after scanning.
- **Back up:** settings, methods and installation files; if the device fails you may wait for months.
- **Ask in writing:** the vendor's end-of-support date and update plan.

> When buying :: The cheapest security measure is the specification. Add five questions: How many years of security updates? How is remote access opened, closed and logged? Can the default password be changed? How will we be told about a flaw? Will we get a list of software components?

? Isn't taking the instrument PC off the network completely the safest solution? :: It stops attacks from the network, but data start travelling by USB and backups stop. A controlled, narrow connection is often safer than full isolation.`,'cihaz'],

['Beş yol ve onları kesen yer','Five routes, and where to cut them',
`Saldırılar sonsuz çeşitlilikte görünür, ama laboratuvara giren yolların sayısı azdır.

| Yol | Nasıl işler? | En erken nerede kesilir? |
| Kimlik avı | Sahte sayfa parolayı alır | Oltalamaya dayanıklı ikinci faktör |
| Çalınmış ya da açık kalmış hesap | Başka siteden sızan parola, ayrılanın hesabı | Benzersiz parola, aynı gün kapatma |
| Yamasız servis ya da cihaz | Bilinen açıktan otomatik giriş | Envanter, yama, bölütleme |
| Tedarikçi erişimi | Bakım aracı ya da servis dizüstü | Talep üzerine, süreli, kayıtlı erişim |
| Taşınabilir bellek | Zararlı yazılım elle taşınır | Denetimli aktarım yolu |

Yolun adı değil **ortak özelliği** önemlidir: her biri bir kimlik, bir bağlantı ya da bir alışkanlık kullanır. Bu yüzden saldırgana göre değil, kapıya göre savunma kurulur.

> NotPetya, 2017 :: Zararlı yazılım ilk olarak yaygın kullanılan bir muhasebe yazılımının güncellemesi üzerinden yayıldı ve kurum ağlarında hızla ilerledi. İlaç şirketi Merck'in üretim ve araştırma faaliyetleri de aksadı. Yani kapı Merck'in kendi hatası değil, güvenilen bir tedarikçiydi; yayılmayı büyüten ise ağların içeride birbirine açık olmasıydı.

**Vakanın üç dersi**

- **Güvenilen yol da yoldur.** Resmî güncelleme bile taşıyıcı olabilir; kritik sistemlerde önce deneme bilgisayarında kurun.
- **İçerisi düz olmamalı.** Tek bilgisayardan her yere ulaşılabiliyorsa bir hata herkesin hatası olur.
- **Hedef siz olmayabilirsiniz.** Size yönelik olmayan bir saldırı da sizi durdurabilir.

Aşağıda bir saldırı adım adım ilerliyor. Her adımda, **o noktada en çok işe yarayacak** kontrolü seçin.`,
`Attacks look endlessly varied, but the number of routes into a laboratory is small.

| Route | How does it work? | Where can it be cut earliest? |
| Phishing | A fake page takes the password | A phishing-resistant second factor |
| Stolen or forgotten account | A password leaked from another site, a leaver's account | Unique passwords, closing the same day |
| Unpatched service or device | Automatic entry through a known flaw | Inventory, patching, segmentation |
| Vendor access | Maintenance tool or service laptop | Access on request, time-limited and logged |
| Removable media | Malware is carried by hand | A controlled transfer route |

What matters is not the name of the route but **what they share**: each uses an identity, a connection or a habit. So you build defence around the door, not around the attacker.

> NotPetya, 2017 :: The malware first spread through an update of a widely used accounting program and moved fast inside corporate networks. Production and research at the drug company Merck were also disrupted. The door was not Merck's own mistake but a trusted supplier; what made the spread so large was that internal networks were open to one another.

**Three lessons from the case**

- **A trusted route is still a route.** Even an official update can be a carrier; on critical systems, install it on a test computer first.
- **The inside should not be flat.** If one computer can reach everything, one mistake becomes everyone's mistake.
- **You may not be the target.** An attack not aimed at you can still stop you.

Below, an attack unfolds step by step. At each step choose the control that would **help most at that point**.`,'zincir'],

['Veri nerede, hangi sınıfta?','Where are the data, and in which class?',
`Korunacak veri tek bir sunucuda durmaz. Bir dizileme sonucunun yolu: cihaz diski → USB ya da ağ → analiz sunucusu → ortak klasör → e-posta eki → bulut paylaşımı → telefondaki ekran fotoğrafı. Her kopya ayrı bir varlıktır ve çoğu zaman **en zayıf kopya** sızar.

**Dört sınıf yeter.** Daha fazlası kullanılmaz.

| Sınıf | Laboratuvar örneği | Kural |
| Açık | Yayımlanmış makale, genel protokol | Serbest |
| Kurum içi | İç SOP, cihaz rezervasyonu | Kurumsal hesapta kalır |
| Gizli | Yayımlanmamış veri, müşteri sonucu | Rol temelli erişim, şifreli aktarım |
| Kişisel ya da özel nitelikli | Hasta örneğine bağlı veri, genetik veri | KVKK m. 6; ek önlem, sıkı erişim, kayıt |

**Metadata unutulur.** Sonuç dosyası kodlanmış olabilir, ama dosya adında hasta soyadı, görüntü bilgisinde tarih ve cihaz seri numarası kalır. Paylaşmadan önce ada, üst bilgiye ve gizli sayfalara bakın.

**Belgeler de yol gösterir.** IFBA kılavuzu acil durum planı, kat planı, bütçe ve sözleşme gibi belgelerin zayıf noktaları açığa vurabileceğini ayrıca vurgular. Oda planı ve alarm düzeni “kurum içi” değil, **gizli** sınıfındadır.

**Kişisel cihazlar.** Telefonla kurumsal e-postaya bakmak yaygındır; yasaklamak çoğu zaman gizler. Dört asgari koşul: ekran kilidi, güncel sistem, uzaktan silme ve sonuç fotoğraflarının kişisel albümde tutulmaması.

**İmha da yaşam döngüsündedir.** Silinen dosya geri gelebilir. Hizmetten çıkan cihazın diski kurumun yöntemine göre güvenle silinir ya da imha edilir ve kaydı tutulur. Satışa ya da servise giden cihazda geçmiş müşteri sonuçları kalmamalıdır.

? Bir öğrenci yalnız “numune 1–40” yazan bir tabloyu kendi bulutuna yükledi. Sorun var mı? :: Kod anahtarı başka yerde duruyorsa bile veri kişisel olabilir ve müşteri verisi yetkisiz ortama çıkmıştır. Sınıfı bilmeyen kişi doğru karar veremez; tablonun üstünde sınıfı yazmalıydı.`,
`The data you protect do not sit on one server. The path of a sequencing result: instrument disk → USB or network → analysis server → shared folder → email attachment → cloud share → a photo of the screen on a phone. Each copy is a separate asset, and usually the **weakest copy** leaks.

**Four classes are enough.** More will not be used.

| Class | Laboratory example | Rule |
| Public | Published paper, general protocol | Free |
| Internal | Internal SOP, instrument booking | Stays in institutional accounts |
| Confidential | Unpublished data, client results | Role-based access, encrypted transfer |
| Personal or special category | Data linked to patient samples, genetic data | KVKK Art. 6; extra safeguards, strict access, logging |

**Metadata is forgotten.** The result file may be coded, but the patient's surname stays in the file name, and the date and instrument serial number in the image information. Before sharing, check the name, the header and hidden sheets.

**Documents also show the way.** The IFBA guide points out that emergency plans, floor plans, budgets and contracts can reveal weak points. The room plan and alarm layout are not “internal” but **confidential**.

**Personal devices.** Reading institutional email on a phone is common; banning it usually hides it. Four minimum conditions: screen lock, up-to-date system, remote wipe, and no photos of results in a personal album.

**Disposal is part of the life cycle.** A deleted file can come back. The disk of a retired device is securely wiped or destroyed according to the institution's method, and this is recorded. A device that is sold or sent for service must not carry past client results.

? A student uploaded a table that says only “sample 1–40” to their own cloud. Is there a problem? :: Even if the code key is elsewhere the data may be personal, and client data have left for an unauthorised place. Someone who does not know the class cannot decide correctly; it should have been written at the top of the table.`],

['Bölütleme, en az yetki ve yedek: üç temel duvar','Segmentation, least privilege and backup: three basic walls',
`Bütçeniz üç şeye yetiyorsa bunları seçin.

**1. Bölütleme.** Biyolojik muhafazanın dijital karşılığıdır: bulaşma olabilir, ama odadan çıkmasın.

| Bölge | İçinde | Kiminle konuşur? |
| Ofis | E-posta, belgeler | İnternet (denetimli) |
| Cihazlar | Cihaz bilgisayarları, izleme | Yalnız veri sunucusu |
| Müşteri verisi | Sonuçlar, sözleşmeler | Yetkili kullanıcı |
| Misafir | Ziyaretçi ve kişisel telefon | Yalnız internet |
| Atlama sunucusu | Tedarikçinin tek kapısı | Kayıtlı ve süreli oturumla cihaz |

Kendinize sorun: misafir ağındaki bir telefon dizileyicinin ekranına ulaşabiliyor mu? Bilmiyorsanız BT'yle birlikte deneyin.

**2. En az yetki.** Yalnız gereken erişim, yalnız gereken süre. Uygulamada en çok üç yer unutulur: proje bitince kapanmayan klasör izni, “geçici” verilen yönetici yetkisi, ayrılan öğrencinin bulut paylaşımı.

**3. Yedek.** 3-2-1: üç kopya, iki farklı ortam, biri çevrim dışı ya da değiştirilemez. İki yanılgıya dikkat:

- **Eşitleme yedek değildir.** Şifrelenen dosya bulutta da şifrelenir.
- **Denenmemiş yedek varsayımdır.** Ayda bir rastgele dosya geri yükleyin.

**Duvarların zayıf yeri istisnalardır.** “Şu cihaz için geçici izin” satırlarının listesini tutun; her birinin sahibi ve bitiş tarihi olsun. Tarihi geçen istisna, açık bir kapıdır.

? BT “cihazınızı ayrı ağa alalım” diyor, siz uzaktan sonuç göremeyeceğinizden korkuyorsunuz. Orta yol? :: Cihaz ayrı ağda kalır, sonuç otomatik olarak veri sunucusuna kopyalanır, siz sunucuya bakarsınız. Cihaza kimse dışarıdan bağlanmaz.`,
`If your budget covers three things, choose these.

**1. Segmentation.** It is the digital counterpart of biological containment: contamination may happen, but it should not leave the room.

| Zone | Contains | Talks to |
| Office | Email, documents | Internet (controlled) |
| Instruments | Instrument PCs, monitoring | Data server only |
| Client data | Results, contracts | Authorised users |
| Guest | Visitors and personal phones | Internet only |
| Jump server | The vendor's single door | Instruments, in logged and time-limited sessions |

Ask yourself: can a phone on the guest network reach the sequencer's screen? If you do not know, try it together with IT.

**2. Least privilege.** Only the access needed, only as long as needed. In practice three places are forgotten most: folder rights that outlive the project, administrator rights given “temporarily”, and a former student's cloud share.

**3. Backup.** 3-2-1: three copies, two different media, one offline or immutable. Beware of two illusions:

- **Synchronisation is not backup.** A file encrypted here is encrypted in the cloud too.
- **An untested backup is an assumption.** Restore a random file every month.

**The weak spot of walls is the exception.** Keep a list of “temporary permission for this device” entries; each needs an owner and an end date. An expired exception is an open door.

? IT says “let us move your instrument to a separate network” and you fear losing remote access to results. The middle way? :: The instrument stays on the separate network, results are copied automatically to the data server, and you look at the server. Nobody connects to the instrument from outside.`],

['Sabah senaryosu ve temel hijyen','The morning scenario and basic hygiene',
`> Senaryo :: Sabah geldiniz. Birkaç bilgisayar ortak araştırma verisine erişemiyor. Bir cihaz alışılmadık bir hata veriyor. Arkadaşınız dün akşam e-postayla gelen bir dosyayı açtığını söylüyor.

**İlk 15 dakika**

- Süren deney, numune ya da muhafaza tehlikede mi? Önce ona bakın.
- Etkilenen bilgisayarı **ağdan ayırın, kapatmayın.** Bellekteki iz korunur.
- Olay sorumlusunu ve BT'yi telefonla arayın; e-posta ele geçirilmiş olabilir.
- Saati, ekranı ve gördüğünüzü kaydedin.

**Yapmayın:** dosyayı yeniden açmak, dosya silmek, bilgisayarı yeniden kurmak, saldırganla yazışmak, arkadaşınızı suçlamak. Ayrıntılı müdahale 11. modüldedir.

**Hijyen listesi: önem sırasıyla**

| Önce bunlar | Sonra bunlar |
| Çok faktörlü doğrulama | Uç nokta koruması |
| Benzersiz parola ve parola yöneticisi | Onaylı bulut hizmetleri |
| Güncel sistemler; olmuyorsa ayırma | Denetimli yönetici yetkisi |
| Denenmiş yedek | Güvenli kablosuz ağ |
| Ayrılanın hesabını aynı gün kapatma | Boştayken ekran kilidi |

Liste uzun görünüyor; ama soldaki beş madde, bu modülde gördüğünüz beş yolun her birini en erken yerinden keser.

**Zafiyet taraması ve sızma testi** yaptıracaksanız iki laboratuvar kuralı ekleyin: çalışan cihaz bilgisayarında üretici onayı olmadan tarama yapılmaz, muhafaza ve soğuk zincir sistemleri kapsam dışında ya da denetimli bir zamanda denenir.

> Kapıya asın :: Şüphede: **Dur. Ayır. Ara. Yaz.** Altına iki telefon numarası.

**Kaynaklar**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Reed JC, Dunaway N. Cyberbiosecurity implications for the laboratory of the future. Front Bioeng Biotechnol. 2019;7:182. [doi:10.3389/fbioe.2019.00182](https://doi.org/10.3389/fbioe.2019.00182)
- IFBA. Professional Certification in Cyberbiosecurity, sınav içeriği; 2023.
- 6698 sayılı KVKK, madde 6.
- Bu modül Prof. Dr. Gökçe Merey'in Sivas 2026 sunumundan ve çalıştay el kitabından geliştirilmiştir.`,
`> Scenario :: You arrive in the morning. Several computers cannot reach the shared research data. An instrument shows an unusual error. A colleague says they opened a file that came by email last night.

**The first 15 minutes**

- Is a running experiment, a sample or containment in danger? Look at that first.
- **Disconnect the affected computer from the network; do not switch it off.** Traces in memory are kept.
- Phone the incident lead and IT; email may be compromised.
- Record the time, the screen and what you saw.

**Do not** open the file again, delete files, reinstall the computer, write to the attacker or blame your colleague. Detailed response is in module 11.

**The hygiene list, in order of importance**

| These first | Then these |
| Multi-factor authentication | Endpoint protection |
| Unique passwords and a password manager | Approved cloud services |
| Up-to-date systems; if not possible, separation | Controlled administrator rights |
| Tested backup | Secure wireless network |
| Closing leavers' accounts the same day | Screen lock when idle |

The list looks long, but the five items on the left cut each of the five routes in this module at its earliest point.

If you commission a **vulnerability scan or penetration test**, add two laboratory rules: no scanning of a running instrument PC without the vendor's approval, and containment and cold chain systems are out of scope or tested at a controlled time.

> Post it on the door :: When in doubt: **Stop. Disconnect. Call. Write.** With two phone numbers underneath.

**Sources**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Reed JC, Dunaway N. Cyberbiosecurity implications for the laboratory of the future. Front Bioeng Biotechnol. 2019;7:182. [doi:10.3389/fbioe.2019.00182](https://doi.org/10.3389/fbioe.2019.00182)
- IFBA. Professional Certification in Cyberbiosecurity, exam content; 2023.
- Turkish Personal Data Protection Law No. 6698 (KVKK), Article 6.
- This module was developed from Prof. Dr. Gökçe Merey's Sivas 2026 talk and the workshop handbook.`]
];
window.QUIZ.bilgi = [
 ['Hangisi işletim teknolojisine (OT) örnektir?','Which is an example of operational technology (OT)?','Biyoreaktör denetim sistemi','A bioreactor control system','E-posta sunucusu','An email server','Ofis dizüstü bilgisayarı','An office laptop','OT fiziksel bir süreci yürütür; durması deneyi ya da numuneyi etkiler.','OT runs a physical process; if it stops, the experiment or sample is affected.'],
 ['Yamalanamayan bir cihaz bilgisayarı için en uygun yaklaşım?','The best approach for an instrument PC that cannot be patched?','Ayrı ağ bölümü, internetsiz çalışma ve tek yönlü veri aktarımı','A separate network segment, no internet and one-way data transfer','Hiçbir şey yapmamak, cihaz çalışıyor','Do nothing, the device works','E-postayı yalnız bu bilgisayardan okumak','Read email only on this computer','Bunlar telafi edici kontrollerdir: açığı kapatmaz, ulaşılmasını zorlaştırır.','These are compensating controls: they do not close the flaw but make it hard to reach.'],
 ['NotPetya vakasında ilk kapı neydi?','What was the first door in the NotPetya case?','Güvenilen bir yazılımın güncellemesi','An update of a trusted program','Laboratuvarda unutulan bir USB','A USB stick left in a laboratory','Bir araştırmacının parolası','A researcher’s password','Güvenilen tedarik yolu da taşıyıcı olabilir; bu yüzden içeride bölütleme gerekir.','A trusted supply route can also carry malware, so segmentation inside is needed.'],
 ['Bulutla sürekli eşitlenen klasör neden yedek sayılmaz?','Why is a folder kept in sync with the cloud not a backup?','Silinen ya da şifrelenen dosya her yere aynı şekilde yansır','A deleted or encrypted file is reflected everywhere','Bulut her zaman yavaştır','The cloud is always slow','Yalnız fotoğraf saklar','It stores only photos','Sürüm geçmişi ve ayrı, erişilemez bir kopya gerekir.','You need version history and a separate copy that cannot be reached.'],
 ['Laboratuvarın kat planı ve alarm düzeni hangi sınıfta olmalı?','In which class should the laboratory’s floor plan and alarm layout be?','Gizli','Confidential','Açık','Public','Sınıfa gerek yok','No class needed','Bu belgeler zayıf noktaları açığa vurabilir; IFBA kılavuzu ayrıca vurgular.','These documents can reveal weak points; the IFBA guide stresses this.'],
 ['Kodlanmış bir sonuç dosyasını dışarı göndermeden önce ne denetlenmeli?','What should be checked before sending out a coded result file?','Dosya adı, üst bilgi ve gizli sayfalar','File name, metadata and hidden sheets','Yalnız dosya boyutu','Only the file size','Yazı tipi','The font','Kimlik çoğu zaman içerikte değil, dosyanın çevresindeki bilgide kalır.','Identity often remains not in the content but in the information around the file.'],
 ['Sabah fidye notu gördünüz. İlk teknik adım?','You see a ransom note in the morning. The first technical step?','Bilgisayarı ağdan ayırıp açık bırakmak','Take the computer off the network and leave it on','Hemen kapatıp açmak','Switch it off and on','Notu silmek','Delete the note','Yayılma durur, bellekteki delil kalır. Önce biyolojik güvenliğe bakıldığını da unutmayın.','The spread stops and the evidence in memory stays. Remember to check biological safety first.'],
 ['Wi-Fi’lı bir sıcaklık kaydedici aldınız. İlk yapılacak iş?','You bought a Wi-Fi temperature logger. What comes first?','Envantere yazmak ve fabrika parolasını değiştirmek','Enter it in the inventory and change the factory password','Misafir ağından cihaz ağına bağlamak','Connect it from the guest network to the instrument network','Hiçbiri, küçük bir cihaz','Nothing, it is a small device','Küçük cihazlar en kolay unutulan kapılardır.','Small devices are the doors most easily forgotten.'],
 ['Cihaz ağında zafiyet taraması yapılacak. Hangi koşul doğru?','A vulnerability scan is planned on the instrument network. Which condition is right?','Çalışan cihazda üretici onayı ve uygun zaman olmadan yapılmaz','Not on a running instrument without vendor approval and a suitable time','Haber vermeden gündüz yapılır','Done during the day without notice','Dondurucu denetiminde özellikle denenir','Tried especially on freezer control','Tarama bazı cihazları durdurabilir; biyolojik süreç önce korunur.','Scanning can stop some devices; the biological process is protected first.'],
 ['“Geçici izin” istisnaları nasıl yönetilir?','How are “temporary permission” exceptions managed?','Sahibi ve bitiş tarihi olan bir listede tutulur','Kept on a list with an owner and an end date','Bir kez verilir ve unutulur','Given once and forgotten','Herkese verilir','Given to everyone','Tarihi geçmiş istisna, duvardaki açık kapıdır.','An expired exception is an open door in the wall.']
];
