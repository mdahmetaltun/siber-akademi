/* Uzman kademesi, 11. modül: NIST CSF 2.0 ve profil.
   Kaynak: Prof. Dr. Ahmet Altun'un Çorum 2026 oturumları ve NIST belgeleri. HelixLab kurgusaldır.
   Ders: [başlık tr, başlık en, metin tr, metin en, uygulama kimliği?]  Biçim: src/text.js */
window.LESSONS.csf = [
['Ortak dil neden gerekir?','Why a common language?',
`Şubat 2021'de Oxford Üniversitesi Yapısal Biyoloji bölümünde saldırganlar, biyokimyasal numune hazırlayan cihazların kontrol arayüzlerine ulaştı. Basına yansıyan ekran görüntülerinde pompa ve basınç kontrolleri görünüyordu. Üniversite olayı sınırladı, ulusal siber güvenlik merkezine bildirdi ve klinik araştırmanın etkilenmediğini açıkladı.

Bu vakanın sorusu “güvenlik duvarı neredeydi?” değildir. Asıl soru şudur: **Bu cihazların riski kimin sorumluluğundaydı?** Biyogüvenlik sorumlusu cihazı biyolojik süreç olarak, BT ekibi “laboratuvarın malı” olarak, yönetim ise demirbaş olarak görür. Üçü de haklıdır ve cihaz sahipsiz kalır.

NIST Siber Güvenlik Çerçevesi (CSF) 2.0 bu üç kişiye aynı cümleyi kurdurur. Üç özelliğini baştan bilin:

- **Çıktı tanımlar, ürün önermez.** “Ağlar yetkisiz erişime karşı korunur” der; hangi cihazı alacağınızı söylemez.
- **Her kuruluş içindir.** 2014'teki ilk sürüm kritik altyapıyı hedefliyordu; Şubat 2024'teki 2.0 sürümü her ölçekteki kuruluş için yazıldı.
- **Gönüllüdür.** 7545 sayılı Kanun'un ya da KVKK'nın yerine geçmez; onlara nasıl uyduğunuzu düzenli göstermenizi sağlar.

> Bu modülün sonunda :: Bir laboratuvar için kapsam çizebilecek, 12 kategoride kanıta dayalı Mevcut ve Hedef Profil çıkarabilecek, açıkları sıralayabilecek ve yönetime sunulabilir üç eylem yazabileceksiniz.

? Kendi laboratuvarınızda ağa bağlı −80 °C dondurucunun siber riskinin sahibi kim? Adını yazabiliyor musunuz? :: Yanıt “BT'dir herhalde” ise sahibi yoktur. CSF'de bu sorunun yeri GV.RR'dir: roller, sorumluluklar ve yetkiler belirlenmiş, iletilmiş ve uygulanıyor olmalıdır.`,
`In February 2021, attackers reached the control interfaces of devices that prepare biochemical samples in the Division of Structural Biology at the University of Oxford. Screenshots seen by the press showed pump and pressure controls. The university contained the incident, reported it to the national cyber security centre and stated that clinical research was not affected.

The question in this case is not “where was the firewall?” It is: **who owned the risk of these devices?** The biosafety officer sees a biological process, IT sees “the lab's equipment”, management sees an inventory number. All three are right, and the device ends up with no owner.

The NIST Cybersecurity Framework (CSF) 2.0 lets these three people say the same sentence. Know three things about it from the start:

- **It states outcomes, not products.** It says “networks are protected from unauthorised access”; it does not tell you which box to buy.
- **It is for every organisation.** The first version (2014) targeted critical infrastructure; version 2.0 (February 2024) was written for organisations of any size.
- **It is voluntary.** It does not replace Türkiye's Cybersecurity Law No. 7545 or the data protection law (KVKK); it helps you show in an orderly way how you meet them.

> By the end of this module :: You will be able to set the scope for a laboratory, build an evidence-based Current and Target Profile in 12 categories, rank the gaps and write three actions fit to present to management.

? Who owns the cyber risk of the networked −80 °C freezer in your laboratory? Can you write down a name? :: If the answer is “IT, I suppose”, it has no owner. In the CSF this question lives in GV.RR: roles, responsibilities and authorities must be established, communicated and enforced.`],

['Altı fonksiyon, tek sistem','Six functions, one system',
`CSF 2.0'ın Çekirdeği altı fonksiyondan oluşur. Beşi eskiden beri vardı; **Yönetişim** 2.0 ile geldi ve çarkın merkezine yerleşti. Çünkü diğer beşinin kime, neye göre ve ne kadar yapılacağını o belirler.

| Fonksiyon | Yanıtladığı soru | Laboratuvarda kanıtı |
| Yönetişim (GV) | Kim karar verir, ne kadar riski kabul ederiz? | Yazılı görev, politika, tedarikçi sözleşmesi |
| Tanımlama (ID) | Neyimiz var, ne ters gidebilir? | Cihaz bilgisayarlarını da içeren envanter, risk kaydı |
| Koruma (PR) | Hangi önlemler çalışıyor? | Kişisel hesap, MFA, ayrı cihaz ağı, eğitim kaydı |
| Tespit (DE) | Kötü bir şey olduğunu nasıl anlarız? | Merkezi kayıt, alarmın birine ulaştığını gösteren deneme |
| Müdahale (RS) | O anda ne yaparız? | Görev dağılımı, prova edilmiş plan |
| Kurtarma (RC) | Hizmete nasıl döneriz? | Tarihli geri yükleme denemesi |

Fonksiyonlar bir sıra değildir; **aynı anda** çalışır. “Önce envanteri bitirelim, tespite seneye bakarız” yaklaşımı çerçevenin mantığına aykırıdır.

**Laboratuvara özgü üç incelik**

- **Tespit, analiz edilmezse kayıt satırıdır.** 2021'de İrlanda sağlık hizmetinde antivirüs saldırganı 31 Mart'ta gördü ama yalnız izleme modundaydı. Fidye yazılımı 14 Mayıs'ta çalıştı.
- **Müdahale biyolojik zarar verebilir.** Odanın elektriğini kesmek bilgisayarı durdurur, dondurucuyu da durdurur. Cihaz ağını ayırın, dondurucuyu değil.
- **Kurtarma sunucuyu açmak değildir.** Laboratuvarın sunduğu hizmetin güvenilir biçimde geri gelmesidir: yöntem dosyası doğru mu, kalibrasyon geçerli mi, eski sonuçlar savunulabilir mi?

? Dondurucu alarmı üç gündür SMS atmıyor ve kimse fark etmemiş. Bu hangi fonksiyonun açığı? :: En az üçünün. Alarm izleniyor sanılıyordu (DE.CM), alarm modülü envanterde yoktu (ID.AM), alarm susunca kimin ne yapacağı belli değildi (RS.MA). Gerçek açıklar tek bir kutuya sığmaz.`,
`The CSF 2.0 Core has six functions. Five existed before; **Govern** arrived with 2.0 and sits at the centre of the wheel, because it decides who does the other five, by what criteria and how far.

| Function | The question it answers | Evidence in a laboratory |
| Govern (GV) | Who decides, and how much risk do we accept? | Written role, policy, supplier contract |
| Identify (ID) | What do we have and what can go wrong? | Inventory that includes instrument PCs, risk register |
| Protect (PR) | Which safeguards are working? | Personal accounts, MFA, separate instrument network, training record |
| Detect (DE) | How would we know something bad happened? | Central logs, a test showing the alarm reached someone |
| Respond (RS) | What do we do at that moment? | Assigned roles, a rehearsed plan |
| Recover (RC) | How do we return to service? | A dated restore test |

The functions are not a sequence; they run **at the same time**. “Let us finish the inventory first and look at detection next year” goes against the logic of the framework.

**Three points specific to laboratories**

- **Detection that nobody analyses is a line in a log.** In the Irish health service in 2021, antivirus saw the attacker on 31 March but was only in monitoring mode. The ransomware ran on 14 May.
- **Response can cause biological harm.** Cutting power to the room stops the computer and also the freezer. Isolate the instrument network, not the freezer.
- **Recovery is not switching a server on.** It is the trustworthy return of the service the laboratory provides: is the method file right, is the calibration valid, can earlier results be defended?

? The freezer alarm has sent no SMS for three days and nobody noticed. Which function has the gap? :: At least three. People assumed it was monitored (DE.CM), the alarm module was not in the inventory (ID.AM), and nobody knew what to do when it went silent (RS.MA). Real gaps do not fit in one box.`],

['Çekirdeğin anatomisi: 6, 22, 106','Anatomy of the Core: 6, 22, 106',
`Çekirdek üç katlıdır: **6 fonksiyon**, **22 kategori**, **106 alt kategori**. Çalışırken en çok kategori düzeyini, kanıt ararken alt kategori düzeyini kullanırsınız.

Tek bir hattı baştan sona izleyelim:

| Düzey | Örnek |
| Fonksiyon | Tanımlama (ID) |
| Kategori | ID.AM, Varlık Yönetimi |
| Alt kategori | ID.AM-01: Kurumun yönettiği donanımların envanteri güncel tutulur |
| Tezgâhta anlamı | Cihaz bilgisayarları ve işletim sistemi sürümleri; dondurucu, inkübatör ve kabin kontrolcüleri; veri kaydediciler, tabletler, USB bellekler |
| Kanıt | Sahibi ve son güncelleme tarihi yazılı liste; rastgele seçilen beş cihazın listede bulunması |

**Uygulama Örnekleri** ve **Bilgilendirici Referanslar** alt kategorilere bağlıdır. İlki “buna nasıl ulaşılır” sorusuna örnek verir; ikincisi aynı çıktının ISO/IEC 27001 ya da NIST SP 800-53 gibi belgelerdeki karşılığını gösterir. İkisi de çevrim içi tutulur ve çerçeve yeniden yayımlanmadan güncellenir.

**Kodu doğru yere koymak: üç sık hata**

| Durum | Sık yazılan | Daha doğrusu |
| Yedek var, hiç denenmemiş | Yalnız RC.RP | PR.DS-11 yedeğin alınması, korunması ve **test edilmesi**dir. RC.RP-03 geri yüklemeden önce bütünlüğün doğrulanmasıdır |
| Tedarikçi uzaktan bağlanıyor | Yalnız PR.AA | Bağlantı yöntemi PR.AA; ilişkinin koşulları ve sözleşmesi GV.SC |
| Tatbikatta plan aksadı | RS.MA | Bulgudan iyileştirme çıkarmak ID.IM-02 |

Şimdi sıra sizde. HelixLab adlı kurgusal laboratuvarda bu ay üç şey oldu. Her birinin işaret ettiği kategorileri seçin; her olay **en az iki** kategoriyi gösterir.`,
`The Core has three levels: **6 functions**, **22 categories**, **106 subcategories**. In daily work you mostly use the category level; when you look for evidence you go down to subcategories.

Follow one line from top to bottom:

| Level | Example |
| Function | Identify (ID) |
| Category | ID.AM, Asset Management |
| Subcategory | ID.AM-01: Inventories of hardware managed by the organization are maintained |
| At the bench | Instrument PCs and their operating system versions; freezer, incubator and cabinet controllers; data loggers, tablets, USB sticks |
| Evidence | A list with owners and last-updated dates; five randomly chosen devices are found on it |

**Implementation Examples** and **Informative References** are attached to subcategories. The first give examples of how to reach the outcome; the second show where the same outcome appears in documents such as ISO/IEC 27001 or NIST SP 800-53. Both are kept online and can be updated without reissuing the framework.

**Putting the code in the right place: three common errors**

| Situation | Often written as | More accurate |
| Backups exist, never tried | RC.RP only | PR.DS-11 covers creating, protecting and **testing** backups. RC.RP-03 is verifying integrity before restoring |
| Vendor connects remotely | PR.AA only | How the connection is made is PR.AA; the terms of the relationship and the contract are GV.SC |
| The plan failed in an exercise | RS.MA | Turning the finding into an improvement is ID.IM-02 |

Now it is your turn. Three things happened this month at HelixLab, a fictional laboratory. Choose the categories each one points to; every event points to **at least two**.`,'esle'],

['Kademe bir not değildir','A Tier is not a grade',
`CSF'de dört Kademe vardır. Kademeler, risk **yönetişimi ve yönetiminizin** ne kadar titiz olduğunu anlatır:

| Kademe | Kısaca |
| 1 Kısmi | Duruma göre yönetilir; kuruluş genelinde farkındalık sınırlıdır |
| 2 Risk Bilgili | Yönetim onaylamıştır ama kuruluş geneli politika hâline gelmemiştir |
| 3 Tekrarlanabilir | Politika olarak yazılıdır, düzenli güncellenir |
| 4 Uyarlanabilir | Alınan derslere ve öngörücü göstergelere göre uyum sağlar |

**Üç yanlış okuma**

- **“Hedefimiz Kademe 4.”** Daha yüksek her zaman daha iyi değildir. Kademe, riskinize ve kaynağınıza göre seçilir. Bir eğitim laboratuvarı ile yüksek düzeyli biyogüvenlik laboratuvarının hedefi aynı olamaz.
- **“Kademe ortalamamız 2,4.”** Kademeler ortalama almak için tasarlanmış bir ölçek değildir. Ortalama, en değerli varlığı tutan en zayıf sistemi gizler.
- **“Kademe olgunluk modelidir.”** NIST Kademeleri olgunluk modeli olarak sunmaz. Olgunluk ölçmek isterseniz bunu ayrı bir ölçekle, ölçeğin adını vererek yapın.

> Bu eğitimdeki 1–4 puanları :: Profil uygulamasında her **kategoriye** 1–4 veriyoruz. Bu, Kademe dilinden uyarlanmış bir çalıştay ölçeğidir; NIST'in resmî puanlaması değildir. NIST profil için tek bir ölçek dayatmaz. Raporunuzda hangi ölçeği kullandığınızı mutlaka yazın.

**Puan verirken en zayıf halkayı yazın.** LIMS'te MFA varken dizileyici bilgisayarında herkes aynı parolayı kullanıyorsa PR.AA puanınız 1'dir. Saldırgan ortalama almaz.

? Yönetim “bize tek bir puan söyleyin” diyor. Ne yaparsınız? :: Tek puan yerine üç cümle verin: en değerli varlığımız şu, onu en çok açıkta bırakan kategori bu, kapatmak için şu tarihe kadar şu kişi şunu yapacak. Karar verdiren bilgi budur.`,
`The CSF has four Tiers. They describe how rigorous your risk **governance and management** are:

| Tier | In short |
| 1 Partial | Managed ad hoc; limited awareness across the organisation |
| 2 Risk Informed | Approved by management but not established as organisation-wide policy |
| 3 Repeatable | Written as policy and regularly updated |
| 4 Adaptive | Adapts from lessons learned and predictive indicators |

**Three misreadings**

- **“Our goal is Tier 4.”** Higher is not always better. You choose a Tier according to your risk and resources. A teaching laboratory and a high-containment laboratory cannot have the same target.
- **“Our average Tier is 2.4.”** Tiers were not designed to be averaged. An average hides the weakest system that holds your most valuable asset.
- **“Tiers are a maturity model.”** NIST does not present them as one. If you want to measure maturity, use a separate scale and name it.

> The 1–4 scores in this course :: In the profile exercise we give each **category** a score from 1 to 4. This is a workshop scale adapted from the wording of the Tiers; it is not an official NIST score. NIST does not impose a single scale for profiles. Always state in your report which scale you used.

**Score the weakest link.** If the LIMS has MFA but everyone uses the same password on the sequencer PC, your PR.AA score is 1. Attackers do not take averages.

? Management says “just give us one number”. What do you do? :: Offer three sentences instead: this is our most valuable asset, this category exposes it most, and this person will do this by this date to close the gap. That is the information that leads to a decision.`],

['Profil çıkarmak: beş adım ve kanıt kuralı','Building a profile: five steps and the evidence rule',
`Profil, Çekirdeğin sizin laboratuvarınıza uygulanmış hâlidir. **Mevcut Profil** bugün ulaştığınız çıktıları, **Hedef Profil** riskinize ve yükümlülüklerinize göre ulaşmanız gerekenleri gösterir. Aradaki fark açığınızdır. Açık bir ayıp değil, bir mesafedir.

NIST'in Kurumsal Profil kılavuzu (SP 1301) beş adım önerir:

| Adım | Ne yapılır? | Laboratuvarda dikkat |
| 1 Kapsam | Hangi birim, sistem ve veri? | Kapsamı dar tutun: “numune kabulden rapora dizileme hizmeti” iyi bir kapsamdır, “üniversite” değildir |
| 2 Bilgi topla | Politika, envanter, sözleşme, yasal yükümlülük, önceki olaylar | Yalnız BT ile değil, cihaz kullanıcısı ve biyogüvenlik sorumlusuyla konuşun |
| 3 Profili oluştur | Her çıktı için mevcut ve hedef durum | Puanın yanına kanıtı yazın |
| 4 Açığı çözümle | Fark, öncelik, eylem planı | Önceliği etki belirler, farkın büyüklüğü tek başına değil |
| 5 Uygula ve güncelle | Eylemi yap, profili yenile | Yeni cihaz, yeni müşteri, yeni YZ aracı profili eskitir |

**Kanıt kuralı.** Bir puan ancak kanıtı kadar güçlüdür:

- **Gördüm:** Belge, ayar ekranı, kayıt, deneme sonucu. En güçlüsü.
- **Söylendi:** Görüşmede anlatıldı, doğrulanmadı. Puanı verin ama “doğrulanacak” yazın.
- **Varsayıldı:** “Mutlaka vardır.” Puan 1'dir. Kanıt yokluğu iyi haber sayılmaz.

**Hedefi ne belirler?** Tedarikçi broşürü değil, dört şey: en değerli varlıklarınız, kanun, müşteri sözleşmeleri ve bir yıl içinde gerçekten yapabilecekleriniz. Her yere 4 yazılmış bir hedef profil, önceliği olmayan bir profildir.

> Kapsamı nasıl çizersiniz? :: Üç soru yeter. Asla ne **kaybolmamalı** (erişilebilirlik)? Asla ne **sızmamalı** (gizlilik)? Kimse fark etmeden asla ne **değişmemeli** (bütünlük)? Üç yanıtın geçtiği bütün sistemler kapsamdadır.

? “Yedekler gece alınıyor” bilgisi hangi kanıt düzeyidir ve PR.DS için yeterli mi? :: Yalnız söylendiyse ikinci düzeydir. PR.DS-11 yedeğin alınmasını, korunmasını ve denenmesini ister. Son geri yükleme tarihini soran tek bir soru gerçek durumu gösterir.`,
`A profile is the Core applied to your laboratory. The **Current Profile** shows the outcomes you achieve today; the **Target Profile** shows those you need, given your risk and obligations. The difference is your gap. A gap is a distance, not a failure.

NIST's guide to Organizational Profiles (SP 1301) suggests five steps:

| Step | What you do | In a laboratory |
| 1 Scope | Which unit, systems and data? | Keep it narrow: “the sequencing service from sample intake to report” is a good scope, “the university” is not |
| 2 Gather | Policies, inventories, contracts, legal duties, past incidents | Talk to instrument users and the biosafety officer, not only IT |
| 3 Create | Current and target state for each outcome | Write the evidence next to the score |
| 4 Analyse | Gap, priority, action plan | Impact sets the priority, not the size of the gap alone |
| 5 Implement and update | Act, then refresh the profile | A new instrument, client or AI tool makes the profile out of date |

**The evidence rule.** A score is only as strong as its evidence:

- **Seen:** a document, a settings screen, a log, a test result. The strongest.
- **Told:** described in an interview, not verified. Give the score but mark it “to be verified”.
- **Assumed:** “there must be one.” The score is 1. Missing evidence is not good news.

**What sets the target?** Not a vendor brochure but four things: your most valuable assets, the law, client contracts and what you can really do within a year. A target profile with 4 everywhere is a profile without priorities.

> How do you draw the scope? :: Three questions are enough. What must never be **lost** (availability)? What must never **leak** (confidentiality)? What must never **change unnoticed** (integrity)? Every system that appears in the three answers is in scope.

? “Backups run every night.” What level of evidence is that, and is it enough for PR.DS? :: If you were only told, it is the second level. PR.DS-11 asks for backups to be created, protected and tested. One question about the date of the last restore shows the real state.`],

['Uygulama: HelixLab profilini çıkarın','Exercise: build the HelixLab profile',
`Siz HelixLab'in yeni siber biyogüvenlik çalışma grubusunuz. HelixLab, BSL-2 düzeyinde kurgusal bir üniversite laboratuvarıdır.

| Konu | Dosyadaki bilgi |
| İnsanlar | 6 personel, 18 lisansüstü öğrenci, kartlı girişi olan 2 müşteri teknisyeni |
| Müşteriler | 3 biyoteknoloji şirketi numune gönderiyor, dizileme verisi alıyor |
| Ağ | Her şey tek kampüs ağında; Wi-Fi parolası kapıda asılı |
| Dizileyici | Windows 10 kontrol bilgisayarı, tedarikçi bulutu, sürekli kurulu uzaktan destek aracı |
| qPCR | 2 cihaz; sonuçlar USB bellekle taşınıyor |
| Dondurucu | 4 adet −80 °C; Wi-Fi alarm modülü yalnız laboratuvar sorumlusuna SMS atıyor |
| LIMS | Bulut hizmeti; tek ortak yönetici hesabı |
| Analiz sunucusu | Linux; 18 kişisel öğrenci hesabı; merkezi kayıt yok |
| YZ araçları | SOP taslağı için sohbet asistanı, hücre sayımı için görüntü sınıflandırıcı |

**Göreviniz.** Aşağıda 12 kategori ve her birinin kanıtı var. Mevcut durumu kanıta göre, hedefi bir yıl içinde yapılabilir olana göre puanlayın. Etki sütunu, bu kategorideki bir başarısızlığın HelixLab'e ne kadar zarar vereceğini sorar. Hepsini puanlayınca açıklarınız **açık × etki** ile sıralanır ve uzman yorumu açılır.

Tek doğru yanıt yoktur. Uzman aralığının dışına çıktığınız her satırda kendinize şunu sorun: Hangi kanıtı farklı okudum?`,
`You are HelixLab's new cyberbiosecurity working group. HelixLab is a fictional university laboratory at BSL-2.

| Topic | What the file says |
| People | 6 staff, 18 graduate students, 2 client technicians with card access |
| Clients | 3 biotechnology companies send samples and receive sequencing data |
| Network | Everything on one campus network; the Wi-Fi password is posted on the door |
| Sequencer | Windows 10 control PC, vendor cloud, remote support tool permanently installed |
| qPCR | 2 instruments; results are carried by USB stick |
| Freezers | 4 at −80 °C; the Wi-Fi alarm module texts only the laboratory manager |
| LIMS | Cloud service; one shared administrator account |
| Analysis server | Linux; 18 personal student accounts; no central logging |
| AI tools | Chat assistant for SOP drafts, image classifier for cell counting |

**Your task.** Below are 12 categories with evidence for each. Score the current state from the evidence and the target from what is achievable within a year. The impact column asks how much harm a failure in this category would do to HelixLab. Once all are scored, your gaps are ranked by **gap × impact** and the expert reading opens.

There is no single right answer. In every row where you leave the expert range, ask yourself: which piece of evidence did I read differently?`,'profil'],

['Açıktan eyleme: iyi yazılmış üç satır','From gap to action: three well-written lines',
`Profil yönetimin masasına puan olarak değil, eylem olarak gider. İyi bir eylem, başka birinin yapılıp yapılmadığını denetleyebileceği kadar somuttur.

**Beş alan.** Ne yapılacak, hangi CSF kategorisini kapatıyor, hangi **rol** sorumlu, ne zamana kadar, bittiği nasıl anlaşılacak.

| Zayıf | Neden zayıf? | Güçlü |
| Farkındalık artırılacak | Kim, neyi, ne zamana kadar? | Biyogüvenlik sorumlusu, 24 cihaz kullanıcısına sahte tedarikçi araması ve YZ'ye veri yapıştırma konulu 30 dakikalık eğitimi 6 hafta içinde verir; ölçüt: katılım kaydı ve bildirilen şüpheli mesaj sayısı |
| Ağ güvenliği iyileştirilecek | Denetlenemez | BT, dizileyici ve qPCR bilgisayarlarını 8 hafta içinde ayrı ağ bölümüne taşır; ölçüt: ofis ağından bu bilgisayarlara erişim denemesi başarısız olur |
| Yeni bir izleme yazılımı alınacak | Kayıt yokken alınan araç açığı kapatmaz | Önce sunucu, LIMS ve alarm kayıtları tek yerde toplanır; araç ihtiyacı üç ay sonra değerlendirilir |

**Sıralama.** Açık × etki önceliği verir; emek, sırayı belirler. Üç eylemin en az biri **hızlı kazanım** olsun: bu ay biten bir iş, planın geri kalanına güven kazandırır. Kapıdaki Wi-Fi parolasını kaldırmak ve tedarikçi aracını kapalı tutmak para istemez.

**Risk kabulü de bir karardır.** Kapatmadığınız açığı silmeyin. “Şu gerekçeyle, şu tarihe kadar, şu rol tarafından kabul edildi” diye yazın. İmzasız kabul, kabul değildir.

Aşağıda beş eylem taslağı var. Her birinde eksik olan **en önemli** şeyi bulun.`,
`A profile reaches management as actions, not as scores. A good action is concrete enough for someone else to check whether it was done.

**Five fields.** What will be done, which CSF category it closes, which **role** is responsible, by when, and how you will know it is finished.

| Weak | Why? | Strong |
| Raise awareness | Who, about what, by when? | The biosafety officer trains 24 instrument users for 30 minutes on fake vendor calls and pasting data into AI tools within 6 weeks; measure: attendance record and number of suspicious messages reported |
| Improve network security | Cannot be checked | IT moves the sequencer and qPCR computers to a separate network segment within 8 weeks; measure: an attempt to reach them from the office network fails |
| Buy new monitoring software | A tool bought before there are logs closes no gap | First collect server, LIMS and alarm logs in one place; review the need for a tool after three months |

**Ranking.** Gap × impact gives the priority; effort sets the order. At least one of the three should be a **quick win**: something finished this month earns trust for the rest of the plan. Removing the Wi-Fi password from the door and keeping the vendor tool switched off cost nothing.

**Accepting risk is also a decision.** Do not delete a gap you are not closing. Write “accepted for this reason, until this date, by this role”. An unsigned acceptance is not an acceptance.

Below are five draft actions. Find the **most important** thing missing from each.`,'eylem'],

['Profili yaşatmak','Keeping the profile alive',
`Bir kez çıkarılıp klasöre konan profil, bir yıl sonra yanlış bilgi verir. Üç alışkanlık onu canlı tutar.

**1. Tetikleyici tanımlayın.** Takvim yılda bir gözden geçirme der; hayat daha sık değişir. Yeni ağ bağlantılı cihaz, yeni dış müşteri, yeni YZ aracı, sorumlu değişikliği ve her olay ya da tatbikat ilgili satırları yeniden puanlatmalıdır.

**2. Az sayıda ölçüt izleyin.**

| Ölçüt | Neyi gösterir? | Kategori |
| Envanterde bulunan cihaz oranı (rastgele 10 cihazla) | Liste gerçeği yansıtıyor mu? | ID.AM |
| MFA'lı uzak erişim yolu oranı | Kapılar kapalı mı? | PR.AA |
| Ayrılan kişinin hesabının kapanma süresi | Süreç işliyor mu? | PR.AA |
| Son başarılı geri yükleme tarihi | Yedek kanıt mı, varsayım mı? | PR.DS, RC.RP |
| Tespitten sınırlamaya geçen süre | Plan prova edilmiş mi? | DE, RS |
| Personelin bildirdiği şüpheli mesaj sayısı | Bildirim kültürü var mı? | PR.AT |

Son ölçütün artması iyi haberdir: insanlar fark ediyor ve çekinmeden söylüyor demektir.

**3. Topluluk profillerinden yararlanın.** Aynı konuda herkesin kullanabileceği hazır profiller vardır. NIST SP 800-61 Rev. 3 olay müdahalesini, taslak hâlindeki NIST IR 8596 yapay zekâyı CSF 2.0 diliyle ele alır. Taslak belgeye atıf yaparken taslak olduğunu belirtin.

**Çerçevenin sınırları.** CSF laboratuvara özgü değildir: biyolojik materyal envanteri, muhafaza ya da çift kullanım değerlendirmesi içinde yoktur. Bunlar için WHO biyogüvenlik el kitabı ve ISO 35001 gibi biyorisk belgelerini birlikte kullanın. Profil bir uyum belgesi de değildir; 7545 ve KVKK yükümlülüklerinizi ayrıca izleyin.

> Pazartesi sabahı :: Bir kapsam cümlesi yazın. Beş cihaz bilgisayarını sahibiyle listeleyin. GV.RR, ID.AM ve PR.AA satırlarını kanıtla puanlayın. Yarım günde bitmiş üç satır, hiç başlanmamış yüz altı satırdan değerlidir.

**Kaynaklar**

- NIST. The NIST Cybersecurity Framework (CSF) 2.0. NIST CSWP 29; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- NIST. CSF 2.0: Creating and Using Organizational Profiles. NIST SP 1301; 2024. [doi:10.6028/NIST.SP.1301](https://doi.org/10.6028/NIST.SP.1301)
- Nelson A, Rekhi S, Souppaya M, Scarfone K. Incident Response Recommendations and Considerations for Cybersecurity Risk Management. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- PwC. Conti cyber attack on the HSE: independent post incident review; 2021.
- ESET WeLiveSecurity. Oxford Üniversitesi laboratuvar olayı haberi; 26 Şubat 2021.
- HelixLab senaryosu Çorum 2026 çalıştayı için yazılmıştır ve kurgusaldır.`,
`A profile made once and filed away gives wrong information a year later. Three habits keep it alive.

**1. Define triggers.** The calendar says review once a year; life changes more often. A new networked instrument, a new external client, a new AI tool, a change of responsible person and every incident or exercise should cause the related rows to be rescored.

**2. Track a few measures.**

| Measure | What does it show? | Category |
| Share of devices found in the inventory (sample 10 at random) | Does the list match reality? | ID.AM |
| Share of remote access paths with MFA | Are the doors closed? | PR.AA |
| Time to close a leaver's account | Does the process work? | PR.AA |
| Date of the last successful restore | Is the backup evidence or an assumption? | PR.DS, RC.RP |
| Time from detection to containment | Has the plan been rehearsed? | DE, RS |
| Suspicious messages reported by staff | Is there a reporting culture? | PR.AT |

A rise in the last one is good news: people notice and speak up without fear.

**3. Use community profiles.** Ready-made profiles exist that anyone can use for a shared topic. NIST SP 800-61 Rev. 3 covers incident response and the draft NIST IR 8596 covers AI, both in CSF 2.0 terms. When you cite a draft, say it is a draft.

**Limits of the framework.** The CSF is not specific to laboratories: it has no biological material inventory, containment or dual-use assessment. Use it together with biorisk documents such as the WHO biosafety manual and ISO 35001. A profile is not a compliance certificate either; track your legal duties separately.

> Monday morning :: Write one scope sentence. List five instrument computers with their owners. Score the GV.RR, ID.AM and PR.AA rows with evidence. Three rows finished in half a day are worth more than one hundred and six never started.

**Sources**

- NIST. The NIST Cybersecurity Framework (CSF) 2.0. NIST CSWP 29; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- NIST. CSF 2.0: Creating and Using Organizational Profiles. NIST SP 1301; 2024. [doi:10.6028/NIST.SP.1301](https://doi.org/10.6028/NIST.SP.1301)
- Nelson A, Rekhi S, Souppaya M, Scarfone K. Incident Response Recommendations and Considerations for Cybersecurity Risk Management. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- PwC. Conti cyber attack on the HSE: independent post incident review; 2021.
- ESET WeLiveSecurity. Report on the University of Oxford laboratory incident; 26 February 2021.
- The HelixLab scenario was written for the Çorum 2026 workshop and is fictional.`]
];
