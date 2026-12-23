/* 6. modül. Kaynak: Prof. Dr. Ahmet Altun'un Sivas 2026 “Biyoteknolojiyi siber hırsızlıktan korumak” sunumu ve belirtilen yayınlar. */
window.LESSONS.hirsizlik = [
['Çalınan şey bir dosya değildir','What is stolen is not a file',
`> Temmuz 2020 :: İngiltere NCSC ve Kanada CSE, APT29 grubunun Kanada, ABD ve İngiltere'de COVID-19 aşısı geliştiren kuruluşları hedef aldığını duyurdu. ABD NSA da değerlendirmeye katıldı. Grup WellMess ve WellMail adlı özel zararlı yazılımlar kullandı.

Fiziksel hırsızlıkta eşya eksilir ve fark edersiniz. Dijital hırsızlıkta dosya **yerinde durur**. Çoğu kurum kaybı aylar sonra, dışarıdan gelen bir haberle öğrenir. Bu yüzden siber hırsızlığa karşı ilk soru “nasıl engellerim?” kadar **“olsaydı nasıl fark ederdim?”** sorusudur.

**Üniversiteyi hedef yapan dört özellik**

| Özellik | Görünümü | Kötüye kullanımı |
| Açıklık | Misafir ağı, kısa süreli hesaplar | İçeri girmek kolay |
| Değer | Yayımlanmamış veri, dizi, patent öncesi fikir | Çalmaya değer |
| Dağınıklık | Her laboratuvar kendi BT'sini yürütür | Görülmesi zor |
| Güven | Paylaşmak varsayılandır | İstemek yeter |

Bunların hiçbiri kusur değil, bilimin çalışma biçimidir. Amaç açıklığı kapatmak değil, **neyin açık olduğunu bilmektir.**

**Kim ister?**

| Aktör | Davranışı | Ne ele verir? |
| Devlet destekli grup | Sabırlı, sessiz, hedefli | Uzun süreli, düşük hacimli erişim |
| Fidye çetesi | Önce kopyalar, sonra şifreler | Büyük aktarım, ardından kilit ekranı |
| İçeriden kişi | Zaten yetkilidir, kapı kırmaz | Alışkanlığın değişmesi |
| Fırsatçı | Otomatik tarama | Çok sayıda başarısız deneme |

Amaç farklı, kapı ortaktır. Savunma aktöre göre değil **kapıya göre** kurulur.

? Yayımlanacak veri neden çalınmaya değer? :: Üç ay erken bilmek patent başvurusu, rakip yayın ya da hisse değeri demek olabilir. Ayrıca çoğu veri hiç yayımlanmaz: başarısız denemeler rakibe yıllar kazandırır.`,
`> July 2020 :: The UK NCSC and Canada's CSE announced that the group APT29 was targeting organisations developing COVID-19 vaccines in Canada, the US and the UK. The US NSA agreed with the assessment. The group used custom malware called WellMess and WellMail.

In physical theft something goes missing and you notice. In digital theft the file **stays where it is**. Many institutions learn of the loss months later from outside. So the first question against cybertheft is not only “how do I prevent it?” but **“if it had happened, how would I know?”**

**Four features that make a university a target**

| Feature | What it looks like | How it is abused |
| Openness | Guest network, short-term accounts | Getting in is easy |
| Value | Unpublished data, sequences, pre-patent ideas | Worth stealing |
| Dispersion | Every laboratory runs its own IT | Hard to see |
| Trust | Sharing is the default | Asking is enough |

None of these is a fault; they are how science works. The aim is not to close what is open but **to know what is open.**

**Who wants it?**

| Actor | Behaviour | What gives them away? |
| State-backed group | Patient, silent, targeted | Long, low-volume access |
| Ransomware gang | Copies first, then encrypts | A large transfer, then a lock screen |
| Insider | Already authorised, breaks no door | A change of habit |
| Opportunist | Automatic scanning | Many failed attempts |

The aims differ, the doors are shared. Defence is built around **the door**, not the actor.

? Why steal data that will be published anyway? :: Knowing three months early may mean a patent application, a rival paper or a share price. And most data are never published: failed attempts can save a rival years.`],

['Beş vaka, tek soru: hangi halka kırılabilirdi?','Five cases, one question: which link could have been broken?',
`Saldırı beş halkada ilerler: **keşif → ilk erişim → yerleşme → yayılma → sızma ve etki.** Hepsini korumak gerekmez; erken bir halkayı kırmak gerisini durdurur.

| Vaka | Ne oldu? | Vurulan hedef | Kırılabilecek halka |
| UCSF, 2020 | Tıp fakültesi sunucuları şifrelendi; yaklaşık 1,14 milyon dolar ödendi | Erişilebilirlik | Etki: ayrık ve denenmiş yedek |
| Avrupa İlaç Ajansı, 2020 | Aşı belgeleri çalındı; bazı yazışmalar değiştirilip yayımlandı | Gizlilik, bütünlük | Etki: özgün sürümü kanıtlayan imzalı kayıt |
| Ohio, araştırma enstitüsü | Çalışan, ekzozom araştırmasının ticari sırlarını çaldı; 30 ay hapis | Gizlilik | Yerleşme: çıkar çatışması bildirimi, erişim gözden geçirme |
| Illumina, 2023 | Cihaz yazılımında en yüksek önem puanlı açık (CVSS 10,0) duyuruldu | Üçü birden | İlk erişim: envanter ve yama |
| Oxford laboratuvarı, 2021 | COVID-19 üzerinde çalışan bir laboratuvarın cihaz sistemlerine erişim bildirildi | Bütünlük, erişilebilirlik | İlk erişim ve yayılma: cihaz ağını ayırma |

Illumina satırına dikkat: bu bir **açık duyurusu**dur, gerçekleşmiş bir saldırı değil. Bir uyarıyı vaka gibi anlatmak, sonraki uyarının ciddiyetini azaltır.

**Vakaları okumanın yolu.** Haberler son halkayı anlatır: şifrelenen ekran, ödenen fidye. Siz geriye doğru okuyun: son halkadan önce ne görülebilirdi? Çoğu olayda haftalar öncesinden bir iz vardır.

!video 61142abbfbadb603|Saldırı yüzeyine yakınlaşma: bölge ağından tek bir dosyaya, çalıştay sunumundan

> İzlerken :: Her yakınlaşmada iki şey sorun: burada kapı ne, o kapıyı kim tutuyor?

? EMA vakasında yedek işe yarar mıydı? :: Belgeyi geri getirirdi, ama sorun kayıp değildi. Değiştirilmiş kopyanın sahte olduğunu gösterebilmek gerekiyordu. Bunu sağlayan sürüm kaydı, elektronik imza ve hızlı açıklamadır.`,
`An attack moves through five links: **reconnaissance → initial access → foothold → spread → exfiltration and impact.** You need not protect all of them; breaking an early one stops the rest.

| Case | What happened? | Goal hit | Link that could be broken |
| UCSF, 2020 | Medical school servers encrypted; about 1.14 million dollars paid | Availability | Impact: separate, tested backup |
| European Medicines Agency, 2020 | Vaccine documents stolen; some correspondence altered and published | Confidentiality, integrity | Impact: signed records that prove the original |
| Ohio, research institute | An employee stole trade secrets of exosome research; 30 months in prison | Confidentiality | Foothold: conflict of interest disclosure, access review |
| Illumina, 2023 | A flaw with the highest severity score (CVSS 10.0) announced in instrument software | All three | Initial access: inventory and patching |
| Oxford laboratory, 2021 | Access to instrument systems of a laboratory working on COVID-19 was reported | Integrity, availability | Initial access and spread: separating the instrument network |

Note the Illumina row: this is a **vulnerability announcement**, not an attack that took place. Telling a warning as if it were a case weakens the next warning.

**How to read cases.** News tells the last link: the encrypted screen, the ransom. Read backwards: what could have been seen before the last link? In most incidents there is a trace from weeks earlier.

!video 61142abbfbadb603|Zooming into the attack surface: from the regional network to a single file, from the workshop talk

> While watching :: At each zoom ask two things: what is the door here, and who holds it?

? Would a backup have helped in the EMA case? :: It would have restored the document, but loss was not the problem. What was needed was the ability to show that the altered copy was false. Version records, electronic signatures and a fast statement provide that.`],

['İçeriden gelen risk: şüphe değil, süreç','Insider risk: process, not suspicion',
`İçeriden risk üç ayrı şeydir ve üçü ayrı yanıt ister:

| Tür | Örnek | Yanıt |
| Dikkatsizlik | Sonuçları yanlış kişiye göndermek | Tasarım: alıcı doğrulama, varsayılan kısıt |
| Ele geçirilmiş hesap | Çalışanın hesabını saldırgan kullanıyor | MFA, olağan dışı giriş uyarısı |
| Bilerek yapma | Ayrılmadan önce koleksiyon verisini kopyalamak | Erişim sınırı, ayrılış süreci, kayıt |

Dizileme iş akışlarındaki içeriden tehditleri inceleyen 2025 tarihli bir çalışma da (Anjum ve arkadaşları) konuyu yalnız teknik değil, **örgütsel davranışla** birlikte ele alır.

**İşaret ile kanıt farklıdır.** Gece çalışan herkes hırsız değildir; doktora öğrencileri gece çalışır. Tek işaret yalnız bir sorudur. Anlam, **alışkanlığın değişmesinde** ve birden çok işaretin birleşmesindedir.

**Ayrılış günü listesi.** Herkese aynı uygulanırsa kimse suçlanmış hissetmez:

- Hangi veri kurumundur, hangisini götürebilir? Yazılı ve imzalı.
- Hesaplar aynı gün: e-posta, VPN, LIMS, bulut, cihazdaki yerel hesap.
- Kart, anahtar, güvenlik anahtarı, dizüstü, numune ve defter iadesi.
- Paylaşım bağlantıları ve otomatik yönlendirmeler.
- Devir görüşmesi: yarım kalan işler, tek onun bildiği ayarlar.

**İki hukuki sınır.** Çalışan kayıtlarına bakmak kişisel veri işlemektir; önceden duyurulmuş bir politika ve yetkili bir usul gerekir. Kendi başınıza meslektaşınızın bilgisayarını incelemeyin: hem delili bozar hem suç oluşturabilirsiniz.

Aşağıdaki sekiz durumda ne yapardınız?`,
`Insider risk is three different things, and each needs a different answer:

| Type | Example | Answer |
| Carelessness | Sending results to the wrong person | Design: recipient check, restricted by default |
| Compromised account | An attacker is using an employee's account | MFA, alerts on unusual logins |
| Deliberate act | Copying collection data before leaving | Access limits, leaving process, logs |

A 2025 study of insider threats in sequencing workflows (Anjum and colleagues) likewise treats the subject not only technically but together with **organisational behaviour**.

**A sign is not evidence.** Not everyone who works at night is a thief; PhD students work at night. A single sign is only a question. Meaning lies in **a change of habit** and in several signs coming together.

**The leaving-day list.** If it applies to everyone equally, nobody feels accused:

- Which data belong to the institution, and what may they take? In writing and signed.
- Accounts the same day: email, VPN, LIMS, cloud, the local account on the instrument.
- Return of card, keys, security key, laptop, samples and notebooks.
- Sharing links and automatic forwarding.
- A handover talk: unfinished work, settings only they know.

**Two legal limits.** Looking at an employee's logs is processing personal data; it needs a policy announced in advance and an authorised procedure. Do not examine a colleague's computer yourself: you may spoil the evidence and commit an offence.

What would you do in the eight situations below?`,'sinyal'],

['Tedarik zinciri: başkasının kapısından girmek','Supply chain: entering by someone else’s door',
`Bir laboratuvar yüzlerce dış ele güvenir: cihaz üreticisi, bulut LIMS, dizi sentezleyen firma, kargo, kalibrasyon, açık kaynak kod. Her biri sizin adınıza bir kapı tutar.

**Üç tür bağımlılık**

| Tür | Örnek | Ne ters gidebilir? |
| Erişen | Uzaktan bakım yapan servis | Onların çalınan hesabı sizin cihazınıza girer |
| Tutan | Bulut LIMS, sekans analiz hizmeti | Veriniz onların ihlalinde sızar |
| Sağlayan | Yazılım güncellemesi, reaktif, sentez | Bozulmuş ürün size güvenilir yoldan gelir |

**Uzaktan bakımın beş koşulu:** talep üzerine açılır, süresi vardır, kişiye özel hesap ve MFA ister, oturum kaydedilir, iş bitince kapanır. “Sürekli açık kalsın, acil olur” isteğinin yanıtı, gece aranabilecek bir numara ve on dakikada açılan bir usuldür.

**Sözleşmeye girecek altı madde**

- İhlal olursa bize **kaç saat içinde** haber verirsiniz? (72 saatlik yasal süreye yetişecek kadar kısa olmalı)
- Verimiz hangi ülkede, kimler erişir?
- Alt yükleniciniz var mı, değişirse haber verir misiniz?
- Ürününüzde hangi yazılım bileşenleri var, güvenlik desteği ne zaman biter?
- Sözleşme bitince veriyi hangi biçimde geri alırız, ne zaman silersiniz?
- Bağımsız denetim raporunuzu görebilir miyiz?

**Tersini de düşünün.** Akım sitometrisi hizmeti veriyorsanız siz de bir başkasının tedarik zincirisiniz. Aynı altı soru size sorulduğunda yanıtınız hazır mı?

Aşağıdaki erişim isteklerine karar verin.`,
`A laboratory relies on hundreds of outside hands: instrument vendor, cloud LIMS, synthesis company, courier, calibration, open-source code. Each holds a door on your behalf.

**Three kinds of dependency**

| Kind | Example | What can go wrong? |
| They access | A service doing remote maintenance | Their stolen account enters your instrument |
| They hold | Cloud LIMS, sequence analysis service | Your data leak in their breach |
| They supply | Software update, reagent, synthesis | A corrupted product reaches you by a trusted route |

**Five conditions for remote maintenance:** opened on request, time-limited, personal account with MFA, session recorded, closed when the work is done. The answer to “leave it open, it may be urgent” is a number that can be called at night and a procedure that opens access in ten minutes.

**Six items for the contract**

- **Within how many hours** will you tell us of a breach? (Short enough to meet the 72-hour legal deadline)
- In which country are our data, and who can access them?
- Do you use subcontractors, and will you tell us if they change?
- Which software components are in your product, and when does security support end?
- When the contract ends, in what format do we get the data back and when do you delete them?
- May we see your independent audit report?

**Think the other way round too.** If you offer a flow cytometry service, you are someone else's supply chain. When you are asked the same six questions, are your answers ready?

Decide on the access requests below.`,'tedarik'],

['Sızıntıyı fark etmek','Noticing a leak',
`İlk fark eden çoğu zaman bir yazılım değil, laboratuvar çalışanıdır: “Bu cihaz bugün yavaş”, “Bu klasörü ben açmadım.”

**Beş ucuz algılayıcı**

| Algılayıcı | Nasıl kurulur? | Neyi yakalar? |
| Olağanın bilgisi | “Bizde gece aktarım olur mu?” sorusunun yanıtı | Olağan dışını |
| Giriş uyarısı | Yeni cihaz ya da ülkeden girişte e-posta | Ele geçirilmiş hesabı |
| Hacim eşiği | Bir günde olağanın on katı indirme | Toplu kopyalamayı |
| Tuzak dosya | Kimsenin açmaması gereken “parolalar.xlsx” | İçeride gezinen birini |
| Paylaşım taraması | Ayda bir “herkese açık” bağlantı listesi | Unutulmuş kapıyı |

Tuzak dosyayı BT ile kurun ve ekibe bir politika olarak duyurun; amaç meslektaşı sınamak değil, yabancıyı fark etmektir.

**Gördüğünüzde.** Saati, cihazı, hedefi ve ekranı kaydedin; BT'yi arayın. Kendi başınıza oturum kapatmak bazen doğru, bazen saldırgana “fark edildim” demektir. Bu kararı olay sorumlusu verir.

**Türkiye'de saat işler**

| Dayanak | Ne ister? |
| KVK Kurulu 2019/10 | Kişisel veri ihlali Kurul'a öğrenildiği andan itibaren en geç **72 saat** içinde bildirilir; ilgili kişilere de makul en kısa sürede |
| KVKK m. 6 ve 12 | Sağlık ve genetik veri özel niteliklidir; uygun teknik ve idari önlem zorunludur |
| 7545 sayılı Kanun (19 Mart 2025) | Siber güvenlik yükümlülükleri ve olay bildirimi; kapsamınızı hukuk birimiyle netleştirin |
| TCK 243–245 | Yetkisiz sisteme girme, veri bozma ve değiştirme suçtur |

Bu tablo genel bilgidir, hukuki görüş değildir.

? Cuma 18.00'de ihlali öğrendiniz. Süre ne zaman biter? :: Pazartesi 18.00'de. Hafta sonu süreyi durdurmaz. Bilgi eksikse bildirimi geciktirmeyin; eldekiyle yapın, sonra tamamlayın.`,
`The first to notice is often not software but someone in the laboratory: “this instrument is slow today”, “I did not open this folder.”

**Five cheap sensors**

| Sensor | How to set it up? | What does it catch? |
| Knowing what is normal | The answer to “do we have transfers at night?” | The unusual |
| Login alert | An email on login from a new device or country | A compromised account |
| Volume threshold | Ten times the usual download in a day | Bulk copying |
| Decoy file | A “passwords.xlsx” nobody should open | Someone moving around inside |
| Sharing scan | A monthly list of “public” links | A forgotten door |

Set up the decoy file with IT and announce it to the team as a policy; the aim is not to test colleagues but to notice a stranger.

**When you see something.** Record the time, device, destination and screen; call IT. Closing the session yourself is sometimes right and sometimes tells the attacker they have been noticed. The incident lead decides.

**In Türkiye the clock is running**

| Basis | What does it require? |
| Data Protection Board 2019/10 | A personal data breach is reported to the Board within **72 hours** of learning of it, and to the people affected as soon as reasonably possible |
| KVKK Arts. 6 and 12 | Health and genetic data are special category; suitable technical and administrative measures are mandatory |
| Law No. 7545 (19 March 2025) | Cybersecurity duties and incident reporting; clarify your scope with the legal office |
| Criminal Code 243–245 | Unauthorised entry to a system and corrupting or altering data are offences |

This table is general information, not legal advice.

? You learn of a breach on Friday at 18:00. When does the time run out? :: Monday at 18:00. The weekend does not stop the clock. If information is missing do not delay; report what you have and complete it later.`],

['Pazartesi sabahı','Monday morning',
`Hiçbiri bütçe istemeyen beş adım:

| Adım | Kaç dakika? | Hangi halkayı kırar? |
| E-posta hesabınızda MFA'yı açın | 10 | İlk erişim |
| Cihaz bilgisayarlarının listesini çıkarın | 60 | İlk erişim, yayılma |
| Ayrılanların hesaplarını kapattırın | 30 | Yerleşme |
| En kritik verinin çevrim dışı kopyasını alın | 45 | Etki |
| Kimi arayacağınızı yazıp kapıya asın | 5 | Hepsi: zaman kazandırır |

**Üç ay içinde:** cihaz ağının ayrılması, tedarikçi erişiminin talep üzerine açılması, “herkese açık” bağlantıların taranması, ayrılış listesinin insan kaynakları sürecine girmesi.

**Ekibinizle tartışın**

> Kurgusal durum :: Doktora sonrası araştırmacı başka bir kuruma geçeceğini bildiriyor. Son iki haftada geceleri büyük aktarımlar var. Ortak sürücüde tam yetkisi var. Çok sevilen, dürüst bilinen biri.

- Önce süreç: ayrılış listesi herkese uygulandığı gibi uygulanır.
- Görüşme: “Hangi verileri götürmek istiyorsun, birlikte belgeleyelim.” Çoğu durumda açıklama budur.
- Kayıt incelemesi gerekiyorsa BT ve insan kaynaklarıyla, yetkili usulle.
- Kurumlar arası aktarım gerekiyorsa veri ve materyal anlaşması.

Dürüst biri bu süreçten rahatsız olmaz; dürüst olmayan için de aynı süreç işler. Güven ile denetim birbirinin karşıtı değildir.

> Üç çıkarım :: Değer hedef çeker; açıklık yönetilmesi gereken bir risktir. Kapı çoğu zaman insandır. Erken halkayı kırın.

**Kaynaklar**

- NCSC, CSE, NSA. Advisory: APT29 targets COVID-19 vaccine development; 16 Temmuz 2020.
- UCSF kamu açıklaması; 26 Haziran 2020. EMA açıklamaları; 9 Aralık 2020 ve 15 Ocak 2021.
- ABD Ohio Güney Bölgesi Savcılığı; 1 Şubat 2021. CISA ICSMA-23-117-01; 27 Nisan 2023.
- Anjum N, Alshahrani H, Syed D, Shaikh A, Ul Hassan M. Next generation sequencing under attack. PeerJ Comput Sci. 2025;11:e3008. [doi:10.7717/peerj-cs.3008](https://doi.org/10.7717/peerj-cs.3008)
- KVK Kurulu Kararı 2019/10. 7545 sayılı Siber Güvenlik Kanunu, Resmî Gazete 32846.
- Bu modül Prof. Dr. Ahmet Altun'un Sivas 2026 sunumundan geliştirilmiştir.`,
`Five steps, none of which needs a budget:

| Step | How many minutes? | Which link does it break? |
| Turn on MFA for your email | 10 | Initial access |
| List the instrument computers | 60 | Initial access, spread |
| Have leavers' accounts closed | 30 | Foothold |
| Make an offline copy of your most critical data | 45 | Impact |
| Write down whom to call and post it on the door | 5 | All: it buys time |

**Within three months:** separate the instrument network, open vendor access only on request, scan for “public” links, build the leaving list into the HR process.

**Discuss with your team**

> Fictional situation :: A postdoctoral researcher says they are moving to another institution. There have been large transfers at night for two weeks. They have full rights on the shared drive. They are well liked and known to be honest.

- Process first: the leaving list is applied as it is to everyone.
- A talk: “Which data would you like to take? Let us document it together.” In most cases that is the explanation.
- If logs must be examined, with IT and HR, through an authorised procedure.
- If data must move between institutions, a data and material agreement.

An honest person is not troubled by this process; for a dishonest one the same process applies. Trust and control are not opposites.

> Three conclusions :: Value attracts targets; openness is a risk to be managed. The door is usually a person. Break an early link.

**Sources**

- NCSC, CSE, NSA. Advisory: APT29 targets COVID-19 vaccine development; 16 July 2020.
- UCSF public statement; 26 June 2020. EMA statements; 9 December 2020 and 15 January 2021.
- US Attorney, Southern District of Ohio; 1 February 2021. CISA ICSMA-23-117-01; 27 April 2023.
- Anjum N, Alshahrani H, Syed D, Shaikh A, Ul Hassan M. Next generation sequencing under attack. PeerJ Comput Sci. 2025;11:e3008. [doi:10.7717/peerj-cs.3008](https://doi.org/10.7717/peerj-cs.3008)
- Turkish Data Protection Board Decision 2019/10. Cybersecurity Law No. 7545, Official Gazette 32846.
- This module was developed from Prof. Dr. Ahmet Altun's Sivas 2026 talk.`]
];
window.QUIZ.hirsizlik = [
 ['Dijital hırsızlığı fark etmek neden zordur?','Why is digital theft hard to notice?','Dosya yerinde durur, hiçbir şey eksilmez','The file stays in place and nothing is missing','Bilgisayar her zaman kapanır','The computer always shuts down','Yalnız gece olur','It happens only at night','Bu yüzden “olsaydı nasıl fark ederdim?” sorusu önceden yanıtlanır.','So “how would I know?” must be answered in advance.'],
 ['EMA vakasında çalınan belgelerin değiştirilip yayımlanması hangi hedefi vurdu?','In the EMA case stolen documents were altered and published. Which goal was hit?','Bütünlük','Integrity','Yalnız erişilebilirlik','Availability only','Hiçbiri','None','Çalınma gizliliği, değiştirme bütünlüğü bozar; hangi sürümün gerçek olduğunu kanıtlamak gerekir.','Theft breaks confidentiality, alteration breaks integrity; you must be able to prove the original.'],
 ['Fidye çeteleri neden önce kopyalar, sonra şifreler?','Why do ransomware gangs copy first and encrypt later?','Yedeği olan kurumu da yayımlamakla tehdit edebilmek için','So they can threaten to publish even if you have a backup','Dosyaları korumak için','To protect the files','Disk yeri açmak için','To free disk space','Bu yüzden yedek gereklidir ama yetmez.','That is why backup is necessary but not enough.'],
 ['Gece çalışan bir doktora öğrencisi için doğru yaklaşım?','A PhD student works at night. The right approach?','Tek işaret kanıt değildir; alışkanlığın değişmesine bakılır','One sign is not evidence; look for a change of habit','Hesabını hemen kapatmak','Close the account at once','Bilgisayarını gizlice incelemek','Secretly examine the computer','Gizli inceleme hem delili hem hukuku bozar.','Secret examination harms both the evidence and the law.'],
 ['Ayrılış süreci neden herkese aynı uygulanır?','Why does the leaving process apply equally to everyone?','Kimse suçlanmış hissetmez ve hiçbir adım atlanmaz','Nobody feels accused and no step is skipped','Kâğıt tüketmek için','To use up paper','Yalnız şüphelileri belirlemek için','To identify suspects only','İçeriden riskin en iyi önlemi şüphe değil süreçtir.','The best measure against insider risk is process, not suspicion.'],
 ['Tedarikçi “uzaktan erişim sürekli açık kalsın” diyor. Uygun yanıt?','The vendor says “keep remote access always open”. The right answer?','Talep üzerine, süreli ve kayıtlı erişim','Access on request, time-limited and recorded','Olur, işimiz hızlanır','Fine, it speeds things up','Hiç bakım yaptırmamak','Have no maintenance at all','Acil durum için on dakikada açılan bir usul kurulur.','Set up a procedure that opens access in ten minutes for emergencies.'],
 ['Tedarikçinin ihlal bildirimi için sözleşmedeki süre neden kısa olmalı?','Why must the contract give a short time for the vendor to report a breach?','Sizin 72 saatlik yasal süreniz işleyebileceği için','Because your own 72-hour legal clock may be running','Ceza kesmek için','To charge a penalty','Rekabet için','For competition','Geç haber, sizin yükümlülüğünüzü de geciktirir.','Late notice delays your own obligation too.'],
 ['Illumina 2023 duyurusu neydi?','What was the 2023 Illumina announcement?','Cihaz yazılımında kritik bir açığın bildirilmesi','A report of a critical flaw in instrument software','Bir üniversitenin fidye ödemesi','A university paying a ransom','Bir çalışanın hırsızlığı','Theft by an employee','Açık duyurusu ile gerçekleşmiş saldırı ayrı şeylerdir.','A vulnerability announcement and an actual attack are different things.'],
 ['Kişisel veri ihlalini Cuma 18.00’de öğrendiniz. KVK Kurulu’na en geç ne zaman bildirilir?','You learn of a personal data breach on Friday at 18:00. The latest time to notify the Board?','Pazartesi 18.00','Monday 18:00','Çarşamba 18.00','Wednesday 18:00','Bir ay içinde','Within a month','72 saat hafta sonunda durmaz; eksik bilgi sonradan tamamlanır.','The 72 hours do not stop at weekends; missing details can follow.'],
 ['Hangi adım en erken halkayı kırar?','Which step breaks the earliest link?','Hesaplarda MFA’yı açmak','Turning on MFA','Fidye pazarlığı eğitimi','Ransom negotiation training','Basın açıklaması hazırlamak','Preparing a press release','İlk erişim durursa yerleşme, yayılma ve etki yaşanmaz.','If initial access is stopped there is no foothold, spread or impact.']
];
