/* 13. modül: LIMS, elektronik defter, bulut ve kişisel cihazlar. */
window.LESSONS.veri = [
['Bir sonucun yolculuğu','The journey of a result',
`Bir hasta örneğinin sonucu ekranda tek bir sayıdır. Arkasında ise en az on durak vardır. Her durak iki soru taşır: **burada kim görebilir, kim değiştirebilir?**

| Durak | Sessiz risk |
| Kabul ve barkod | Yanlış eşleşen kimlik bütün zinciri doğru biçimde yanlış yapar |
| Cihaz bilgisayarı | Ham veri yerel diskte, yedeksiz |
| Aktarım | USB, ortak klasör ya da şifresiz bağlantı |
| LIMS / LIS | Fazla yetki, kapalı denetim izi |
| Analiz | Dizüstüne indirilen kopya |
| Rapor | Yanlış alıcıya giden e-posta |
| Paylaşım | Süresiz herkese açık bağlantı |
| Arşiv | Kimsenin okuyamadığı eski biçim |
| İmha | Hurdaya giden disk |

**LIMS güçlü bir kasadır, ama anahtarı yaygındır.** Saldırgan kasayı kırmaz; dışa aktarılmış Excel dosyasını bulur. Bu yüzden asıl soru “LIMS güvenli mi?” değil, **“LIMS'ten çıkan kopyalar nerede?”**dir.

**Akışı çizin.** Bir kâğıda tek bir sonucun yolunu, oklarla ve her okun üstüne taşıma yolunu yazarak çizin. Otuz dakika sürer ve genellikle kimsenin bilmediği iki kopya ortaya çıkar.

Aşağıda HelixLab'ın akışındaki sekiz durum var. Her biri için ne yapardınız?`,
`The result of a patient sample is a single number on the screen. Behind it are at least ten stops. Each stop carries two questions: **who can see it here, and who can change it?**

| Stop | Silent risk |
| Reception and barcode | A mismatched identity makes the whole chain correctly wrong |
| Instrument PC | Raw data on a local disk with no backup |
| Transfer | USB, shared folder or unencrypted link |
| LIMS / LIS | Too many rights, audit trail switched off |
| Analysis | A copy downloaded to a laptop |
| Report | An email to the wrong recipient |
| Sharing | A public link that never expires |
| Archive | An old format nobody can read |
| Disposal | A disk that goes to scrap |

**The LIMS is a strong safe, but its key is widespread.** The attacker does not break the safe; they find the exported Excel file. So the real question is not “is the LIMS secure?” but **“where are the copies that left the LIMS?”**

**Draw the flow.** On paper, draw the path of a single result with arrows and write the means of transport on each arrow. It takes thirty minutes and usually reveals two copies nobody knew about.

Below are eight situations in HelixLab's flow. What would you do with each?`,'akis'],

['LIMS ve elektronik defter: ayar, ürün kadar önemlidir','LIMS and electronic notebook: settings matter as much as the product',
`Aynı LIMS bir laboratuvarda kanıt üretir, diğerinde tablo programı gibi kullanılır. Farkı yapan sekiz ayardır.

| Ayar | Olması gereken | Sınama |
| Hesap | Kişisel, MFA'lı | “lab1” adlı kullanıcı var mı? |
| Rol | İşe göre, en az yetki | Kaç kişi sonuç silebiliyor? |
| Onay | Giren ile onaylayan ayrı | Aynı kişi ikisini de yapabiliyor mu? |
| Denetim izi | Açık, yönetici de kapatamıyor | Dün değişen bir kaydın eski hâlini gösterin |
| Değişiklik nedeni | Zorunlu alan | “düzeltme” yazıp geçilebiliyor mu? |
| Saat | Merkezî saatle eşit | Cihazla fark kaç saniye? |
| Dışa aktarma | Sınırlı ve kayıtlı | Bütün listeyi kim indirebilir? |
| Arayüz | Cihazdan doğrudan, doğrulanmış | Elle giriş kaldı mı? |

**Denetim izine bakılmıyorsa yoktur.** Ayda bir, yirmi dakika: silinen kayıtlar, mesai dışı değişiklikler, onaydan sonra düzeltilen sonuçlar. Kötü niyet aramayın; en sık bulunan şey anlaşılmayan bir iş akışıdır.

**Elektronik laboratuvar defteri (ELN)** ek üç soru ister:

- Kapatılan bir deney sayfası sonradan değişirse iz kalıyor mu?
- Öğrenci ayrılınca sayfalar kurumda mı kalır, onunla mı gider?
- Firma kapanırsa defterinizi hangi açık biçimde alırsınız?

**Doğrulama biter, geçerlilik sürer.** Güncelleme sonrası bilinen bir örnekle uçtan uca deneyin: barkoddan rapora aynı sonuç çıkıyor mu?

? Tedarikçi destek için LIMS'te yönetici hesabı istiyor. :: Süreli, kişiye özel ve kayıtlı bir hesap; müşteri verisini görmesi gerekmiyorsa göremesin. İş bitince kapanır, yaptığı değişiklikler gözden geçirilir.`,
`The same LIMS produces evidence in one laboratory and is used like a spreadsheet in another. Eight settings make the difference.

| Setting | What it should be | Test |
| Account | Personal, with MFA | Is there a user called “lab1”? |
| Role | By task, least privilege | How many people can delete a result? |
| Approval | Entering and approving separated | Can one person do both? |
| Audit trail | On, and even an administrator cannot turn it off | Show the earlier version of a record changed yesterday |
| Reason for change | Mandatory field | Can you type “correction” and move on? |
| Clock | Matched to the central time | How many seconds off is the instrument? |
| Export | Limited and logged | Who can download the whole list? |
| Interface | Direct from the instrument, validated | Is there still manual entry? |

**An audit trail nobody reads does not exist.** Once a month, twenty minutes: deleted records, changes outside working hours, results corrected after approval. Do not look for bad intent; what you find most often is a workflow nobody understood.

An **electronic laboratory notebook (ELN)** needs three more questions:

- If a closed experiment page is changed later, does it leave a trace?
- When a student leaves, do the pages stay with the institution or go with them?
- If the company closes, in which open format do you get your notebook?

**Validation ends, validity continues.** After an update test end to end with a known sample: does the same result come out, from barcode to report?

? The vendor wants an administrator account on the LIMS for support. :: A time-limited, personal and logged account; if they need not see client data, they should not. It closes when the work is done and the changes made are reviewed.`],

['Bulut: başkasının bilgisayarı, sizin sorumluluğunuz','The cloud: someone else’s computer, your responsibility',
`Bulut çoğu laboratuvarın kendi sunucusundan daha iyi yönetilir. Yine de sızıntıların büyük bölümü sağlayıcının açığından değil, **müşterinin ayarından** doğar: herkese açık bırakılan klasör, MFA'sız yönetici, unutulan erişim anahtarı.

**Paylaşılan sorumluluk**

| İş | Hazır yazılım (bulut LIMS) | Kiralık sunucu |
| Bina, elektrik, donanım | Sağlayıcı | Sağlayıcı |
| İşletim sistemi ve yama | Sağlayıcı | **Siz** |
| Uygulama güvenliği | Sağlayıcı | **Siz** |
| Hesaplar, roller, MFA | **Siz** | **Siz** |
| Verinin sınıfı ve paylaşımı | **Siz** | **Siz** |
| Yedekten dönebilmek | **Sorun:** sözleşmede ne yazıyor? | **Siz** |

Son satır en çok yanılınan yerdir. “Bulutta, yedeklidir” cümlesi çoğu zaman sağlayıcının **kendi** arızasına karşıdır; sizin sildiğiniz dosyaya karşı değil.

**Sağlayıcıya sorulacak yedi soru**

- Veri hangi ülkede, kim erişebilir? (kişisel veri için KVKK m. 9)
- İhlali kaç saatte bildirirsiniz?
- Denetim izini biz görebilir, dışa alabilir miyiz?
- Verimiz ürün geliştirmede ya da yapay zekâ eğitiminde kullanılıyor mu?
- Kesintide ne kadar sürede, hangi noktaya dönersiniz?
- Bağımsız denetim raporunuz var mı, kapsamı hangi hizmet?
- Ayrılırsak veriyi hangi biçimde, kaç günde alırız ve ne zaman silersiniz?

**Çıkış planı girişte yazılır.** Yılda bir, verinizin tam dökümünü alıp başka bir programda açmayı deneyin. Açılmıyorsa veri sizin değil, ürünündür.

Aşağıda altı sağlayıcı yanıtı var. Hangisi yeterli?`,
`The cloud is run better than most laboratories run their own server. Yet most leaks come not from a flaw at the provider but from **the customer's settings**: a folder left public, an administrator without MFA, a forgotten access key.

**Shared responsibility**

| Task | Ready software (cloud LIMS) | Rented server |
| Building, power, hardware | Provider | Provider |
| Operating system and patches | Provider | **You** |
| Application security | Provider | **You** |
| Accounts, roles, MFA | **You** | **You** |
| Data class and sharing | **You** | **You** |
| Being able to restore | **Ask:** what does the contract say? | **You** |

The last row is where people are wrong most often. “It is in the cloud, so it is backed up” usually covers the provider's **own** failure, not a file you deleted.

**Seven questions for the provider**

- In which country are the data, and who can access them? (KVKK Art. 9 for personal data)
- Within how many hours do you report a breach?
- Can we see and export the audit trail?
- Are our data used for product development or AI training?
- After an outage, how fast do you recover and to which point?
- Do you have an independent audit report, and which service does it cover?
- If we leave, in what format and in how many days do we get the data, and when do you delete them?

**Write the exit plan on entry.** Once a year take a full export of your data and try to open it in another program. If it does not open, the data belong not to you but to the product.

Six provider answers follow. Which are sufficient?`,'saglayici'],

['Kişisel cihaz, evden çalışma ve seyahat','Personal devices, working from home and travel',
`Yasak kâğıtta kalır: insanlar telefonlarıyla e-postaya bakar, jel fotoğrafı çeker, evden analiz yapar. İşe yarayan yaklaşım, **neyin nereye gelebileceğini** ayırmaktır.

| Veri sınıfı | Kişisel telefon | Kişisel bilgisayar | Kurum cihazı |
| Açık | Evet | Evet | Evet |
| Kurum içi | Yönetilen uygulamada | Tarayıcıdan, indirmeden | Evet |
| Gizli | Hayır | Yalnız uzak masaüstü | Evet, şifreli disk |
| Kişisel ya da özel nitelikli | Hayır | Hayır | Yalnız onaylı ortamda |

**Telefon fotoğrafı ayrı bir konudur.** Ekrandaki sonuç, etiketteki ad, beyaz tahtadaki plan; hepsi kişisel albüme, oradan kişisel buluta gider. Çözüm yasak levhası değil, laboratuvarda duran **kurumsal bir tablet** ya da doğrudan deftere yükleyen bir uygulamadır.

**Kişisel cihaz için beş asgari koşul:** ekran kilidi, güncel sistem, disk şifreleme, kurumsal uygulamanın ayrı alanı, kaybolursa aynı gün bildirim. Kurum uzaktan silme kuracaksa **yalnız iş alanını** sileceği yazılı olmalı; yoksa kimse kaydolmaz.

**Evden çalışma:** kurumsal cihaz, MFA'lı bağlantı, yazdırmama, aile bireyiyle paylaşmama. Ev modeminin fabrika parolasını değiştirmek beş dakika sürer.

**Mesajlaşma grubu.** “Numune hazır mı?” sorun değildir. Hasta adı, sonuç ekranı ve parola sorundur. Gruptan ayrılan kişi eski mesajları görmeye devam eder.

? Gece nöbetindeki teknisyen, anlamadığı bir sonucu uzmana WhatsApp'tan fotoğrafla soruyor. Amaç hastanın iyiliği. Ne yaparsınız? :: Kişiyi değil yolu düzeltin: kurumun onayladığı güvenli danışma kanalı açılır, kimlik kapatılarak gönderme öğretilir. Mevcut fotoğraflar silinir ve olay ramak kala olarak yazılır.`,
`Bans stay on paper: people read email on their phones, photograph gels and analyse at home. What works is to separate **what may go where.**

| Data class | Personal phone | Personal computer | Institutional device |
| Public | Yes | Yes | Yes |
| Internal | In a managed app | In the browser, no download | Yes |
| Confidential | No | Remote desktop only | Yes, encrypted disk |
| Personal or special category | No | No | Only in an approved environment |

**Phone photos are a subject of their own.** The result on the screen, the name on the label, the plan on the whiteboard all go to a personal album and from there to a personal cloud. The solution is not a ban sign but an **institutional tablet** kept in the laboratory or an app that uploads straight to the notebook.

**Five minimum conditions for a personal device:** screen lock, up-to-date system, disk encryption, a separate space for institutional apps, same-day reporting if lost. If the institution sets up remote wipe, it must state in writing that it wipes **only the work space**; otherwise nobody will enrol.

**Working from home:** institutional device, connection with MFA, no printing, no sharing with family. Changing the factory password of the home router takes five minutes.

**The messaging group.** “Is the sample ready?” is no problem. Patient names, result screens and passwords are. Someone who leaves the group goes on seeing old messages.

? A technician on night duty sends a photo by WhatsApp to ask an expert about a result they do not understand. The aim is the patient's good. What do you do? :: Fix the route, not the person: open a secure consultation channel approved by the institution and teach people to hide identity. Existing photos are deleted and the event is recorded as a near miss.`],

['Saklama, taşınma ve imha','Retention, migration and disposal',
`Verinin son günü de planlanır. Üç ayrı karar vardır: ne kadar saklarız, okunabilir mi, nasıl yok ederiz?

**Saklama süresini** mevzuat, fon sağlayıcı, dergi ve sözleşme belirler; en uzun olan kazanır. Kişisel veride “ne olur ne olmaz” bir gerekçe değildir: amaç bittiyse silmek yükümlülüktür.

**Okunabilirlik.** On beş yıllık bir dosya sağlam duruyor olabilir ama açan program yoktur. Kritik ham veriyi üretici biçimiyle birlikte **açık bir biçimde** de saklayın ve beş yılda bir rastgele bir dosyayı açın.

**İmha: silmek yetmez**

| Ortam | Yetersiz | Uygun yöntem |
| Manyetik disk | Dosyayı silmek, hızlı biçimlendirme | Üzerine yazma ya da fiziksel imha |
| SSD, USB bellek | Üzerine yazma (bütün hücrelere ulaşmaz) | Üreticinin güvenli silmesi, şifreleme anahtarını yok etme, parçalama |
| Cihaz içindeki disk | “Servise gidiyor, alırlar” | Diski sökmek ya da silme belgesi istemek |
| Bulut | Uygulamadan silmek | Sözleşmedeki silme süresi ve yazılı teyit |
| Kâğıt, etiket | Çöp | Çapraz kesim, tıbbi atık kuralıyla |

NIST'in 2025 rehberi (SP 800-88r2) bu işi bir **program** olarak ele alır: kim karar verir, hangi yöntem, kim doğrular, kayıt nerede?

**Satılan ya da iade edilen cihaz** en sık unutulan kapıdır. Kontrol listesi: disk, yöntem dosyalarındaki müşteri adı, ağ ayarı, kayıtlı parola, lisans hesabı.

**İki haftalık plan**

- **1. hafta:** bir sonucun akışını çizin; herkese açık bağlantıları ve “lab1” gibi hesapları listeleyin.
- **2. hafta:** denetim izini ilk kez okuyun; depodaki eski diskleri sayın ve sahibini yazın.

**Kaynaklar**

- Chandramouli R, Hibbard E. Guidelines for Media Sanitization, NIST SP 800-88r2; 2025. [doi:10.6028/NIST.SP.800-88r2](https://doi.org/10.6028/NIST.SP.800-88r2)
- Howell G, Franklin JM, Sritapan V, Souppaya M, Scarfone K. NIST SP 800-124r2, mobil cihaz güvenliği; 2023. [doi:10.6028/NIST.SP.800-124r2](https://doi.org/10.6028/NIST.SP.800-124r2)
- Reed JC, Dunaway N. Front Bioeng Biotechnol. 2019;7:182. [doi:10.3389/fbioe.2019.00182](https://doi.org/10.3389/fbioe.2019.00182)
- 6698 sayılı KVKK, madde 7, 9 ve 12. ISO 15189:2022.`,
`The last day of data is planned too. There are three separate decisions: how long do we keep them, can they be read, how do we destroy them?

The **retention period** is set by law, funder, journal and contract; the longest wins. For personal data “just in case” is not a reason: when the purpose ends, deleting is a duty.

**Readability.** A fifteen-year-old file may be intact but no program opens it. Keep critical raw data in the vendor's format **and in an open one**, and every five years open a random file.

**Disposal: deleting is not enough**

| Medium | Not sufficient | Suitable method |
| Magnetic disk | Deleting files, quick format | Overwriting or physical destruction |
| SSD, USB stick | Overwriting (does not reach every cell) | The maker's secure erase, destroying the encryption key, shredding |
| Disk inside an instrument | “It is going to service, they will handle it” | Removing the disk or asking for a wipe certificate |
| Cloud | Deleting in the app | Deletion period in the contract and written confirmation |
| Paper, labels | The bin | Cross-cut shredding, following medical waste rules |

NIST's 2025 guide (SP 800-88r2) treats this as a **programme**: who decides, which method, who verifies, where is the record?

**An instrument that is sold or returned** is the door forgotten most. Checklist: disk, client names in method files, network settings, stored passwords, licence account.

**A two-week plan**

- **Week 1:** draw the flow of one result; list public links and accounts like “lab1”.
- **Week 2:** read the audit trail for the first time; count the old disks in storage and write down their owners.

**Sources**

- Chandramouli R, Hibbard E. Guidelines for Media Sanitization, NIST SP 800-88r2; 2025. [doi:10.6028/NIST.SP.800-88r2](https://doi.org/10.6028/NIST.SP.800-88r2)
- Howell G, Franklin JM, Sritapan V, Souppaya M, Scarfone K. NIST SP 800-124r2, mobile device security; 2023. [doi:10.6028/NIST.SP.800-124r2](https://doi.org/10.6028/NIST.SP.800-124r2)
- Reed JC, Dunaway N. Front Bioeng Biotechnol. 2019;7:182. [doi:10.3389/fbioe.2019.00182](https://doi.org/10.3389/fbioe.2019.00182)
- Turkish Law No. 6698 (KVKK), Articles 7, 9 and 12. ISO 15189:2022.`]
];
window.EXPERT.push({ id: 'veri', from: ['bilgi'], tool: 'yedek', n: 8, pass: 6,
 title: ['LIMS, bulut ve kişisel cihazlar','LIMS, cloud and personal devices'],
 blurb: ['Bir sonucun yolunu izleyin, sızan kopyayı bulun, sağlayıcının yanıtını tartın.','Follow a result, find the leaking copy and weigh the provider’s answers.'],
 q: [
 ['LIMS verisi en sık nereden sızar?','Where do LIMS data leak most easily?','Dışa aktarılmış kopyalardan','From exported copies','Şifreli veritabanının kırılmasından','From cracking the encrypted database','Barkod okuyucudan','From the barcode reader','Kasayı kırmak zordur, kasadan çıkan dosyayı bulmak kolaydır.','Breaking the safe is hard; finding a file that left it is easy.'],
 ['Hangi yetki çifti aynı kişide olmamalı?','Which pair of rights should not be with one person?','Sonuç girmek ve onaylamak','Entering and approving a result','Okumak ve yazdırmak','Reading and printing','Oturum açmak ve kapatmak','Logging in and out','Görev ayrılığı hem hatayı hem kötüye kullanımı yakalar.','Separation of duties catches both error and misuse.'],
 ['Bulut LIMS’te hesaplar ve roller kimin sorumluluğundadır?','In a cloud LIMS, who is responsible for accounts and roles?','Sizin','You','Sağlayıcının','The provider','Kimsenin, otomatiktir','Nobody, it is automatic','Paylaşılan sorumlulukta kimlik ve paylaşım her zaman müşteridedir.','In shared responsibility, identity and sharing always stay with the customer.'],
 ['“Bulutta olduğu için yedekli” cümlesinin zayıflığı?','What is weak about “it is backed up because it is in the cloud”?','Sizin sildiğiniz dosyayı kapsamayabilir','It may not cover a file you deleted','Bulut hiç yedek almaz','The cloud never makes backups','Yedek yalnız kâğıtta olur','Backups are only on paper','Sözleşmede neyin, ne kadar geriye dönebildiği yazmalıdır.','The contract must state what can be restored and how far back.'],
 ['SSD’yi güvenle elden çıkarmak için hangisi yetersizdir?','Which is not sufficient to dispose of an SSD safely?','Hızlı biçimlendirme','A quick format','Üreticinin güvenli silmesi','The maker’s secure erase','Fiziksel parçalama','Physical shredding','Biçimlendirme veriyi değil, dizini siler.','Formatting removes the index, not the data.'],
 ['Denetim izi açık ama kimse okumuyor. Sonuç?','The audit trail is on but nobody reads it. The result?','Olay ancak zarar görüldükten sonra anlaşılır','The event is understood only after harm is seen','Tam koruma','Full protection','Sistem kendini düzeltir','The system corrects itself','Ayda yirmi dakikalık gözden geçirme onu işe yarar kılar.','Twenty minutes of review a month makes it useful.'],
 ['Gizli sınıftaki veri kişisel bilgisayarda nasıl kullanılabilir?','How may confidential data be used on a personal computer?','Yalnız uzak masaüstünde, indirmeden','Only by remote desktop, without downloading','Masaüstüne kopyalayarak','Copied to the desktop','Kişisel bulut üzerinden','Through a personal cloud','Veri yerinde kalır, ekran görüntüsü taşınır.','The data stay in place; only the picture on screen travels.'],
 ['Personelin kişisel telefonunu kaydettirmesini en çok ne sağlar?','What most encourages staff to enrol personal phones?','Yalnız iş alanının silineceğinin yazılı olması','A written promise that only the work space will be wiped','Ceza tehdidi','The threat of punishment','Zorla parola istemek','Demanding their password','Güven olmadan kayıt olmaz, kullanım gizlenir.','Without trust nobody enrols and use is hidden.'],
 ['Güncelleme sonrası LIMS nasıl doğrulanır?','How is a LIMS verified after an update?','Bilinen bir örnekle barkoddan rapora uçtan uca','End to end with a known sample, from barcode to report','Açıldığını görmek yeter','Seeing it open is enough','Satıcının e-postasıyla','By the vendor’s email','Açılan sistem ile doğru çalışan sistem aynı değildir.','A system that opens is not the same as one that works correctly.'],
 ['Bulut sözleşmesinde çıkış planı ne zaman yazılır?','When is the exit plan of a cloud contract written?','Başlarken','At the start','Firma iflas edince','When the company goes bankrupt','Hiç gerekmez','It is never needed','Ayrılırken pazarlık gücünüz kalmaz.','When leaving you have no bargaining power.']
 ] });
