/* 14. modül: kurumsal mimari ve kayıtlar. Kaynak: Prof. Dr. Ahmet Altun'un Çorum altyapı sunumu. */
window.LESSONS.mimari = [
['Altyapı kutulardan ibaret değildir','Infrastructure is not only boxes',
`> HSE İrlanda, 2021 :: Kötü amaçlı e-posta 16 Mart'ta geldi, 18 Mart'ta açıldı. Antivirüs 31 Mart'ta gördü ama yalnız izleme modundaydı. Fidye yazılımı 14 Mayıs'ta çalıştı. Yaklaşık sekiz hafta. PwC'nin bağımsız incelemesindeki kök bulgu teknik değildi: parçalı bir altyapı ve siber riskin tek bir sahibinin olmaması.

**Sinyaller oradaydı. Onlara göre harekete geçecek yapı yoktu.** Mimari bu yüzden hem kablodur hem karar yetkisidir.

**Üç katman birlikte çizilir**

| Katman | İçinde | Birinin açığı diğerini açar |
| Teknik | Ağ, cihaz bilgisayarı, hesap, kayıt, yedek | Açık kalan hesap, dondurucu ayarına ulaşır |
| İnsan | Personel, öğrenci, müşteri teknisyeni, tedarikçi | İkna edilen kişi, kapıyı açar |
| Fiziksel | Kapı, dondurucu, kabin, USB girişi | Kilitsiz oda, oturumu açık bilgisayara götürür |

**On haftalık sıra**

| Aşama | Hafta | Çıktı |
| Değerlendir | 1–4 | Envanter, ağ haritası, görüşmeler, mevcut profil |
| Kur ve eğit | 5–10 | Bölümler, kimlik, kayıt, yedek, plan, tatbikat |

En yaygın ve en pahalı hata sırayı tersine çevirmektir: envanterden önce araç almak. Ne koruduğunu bilmeyen ürün, uyarı üretir; uyarının sahibi yoksa HSE'deki gibi bekler.

**Örnek kurum.** Bu modülde kırktan fazla cihazı, altmış kullanıcısı, on iki dış müşterisi ve uzaktan erişimi olan sekiz tedarikçisi bulunan **kurgusal** bir merkez laboratuvarı kullanıyoruz.

? Küçük bir laboratuvar için bu fazla değil mi? :: Kutular azalır, sorular aynı kalır. İki bilgisayarlı bir laboratuvarda da “cihaz internete çıkmalı mı, uyarı kime gider?” yanıtlanmalıdır.`,
`> HSE Ireland, 2021 :: The malicious email arrived on 16 March and was opened on 18 March. Antivirus saw it on 31 March but was in monitoring mode only. The ransomware ran on 14 May. About eight weeks. The root finding of PwC's independent review was not technical: a fragmented infrastructure and no single owner of cyber risk.

**The signals were there. The structure to act on them was not.** That is why architecture is both cables and the authority to decide.

**Three layers are drawn together**

| Layer | Contains | A gap in one opens another |
| Technical | Network, instrument PCs, accounts, logs, backup | An open account reaches the freezer settings |
| Human | Staff, students, client technicians, vendors | A persuaded person opens the door |
| Physical | Doors, freezers, cabinets, USB ports | An unlocked room leads to a logged-in computer |

**A ten-week sequence**

| Phase | Weeks | Output |
| Assess | 1–4 | Inventory, network map, interviews, current profile |
| Build and train | 5–10 | Zones, identity, logging, backup, plan, exercise |

The most common and most expensive mistake is to reverse the order and buy tools before the inventory. A product that does not know what it protects produces alerts; if nobody owns the alert it waits, as at HSE.

**The example.** This module uses a **fictional** core laboratory with more than forty instruments, sixty users, twelve external clients and eight vendors with remote access.

? Isn't this too much for a small laboratory? :: There are fewer boxes, but the questions are the same. With two computers you must still answer “should the instrument reach the internet, and who receives the alert?”`],

['Bölümle: her şeyin bir yeri var','Segment: everything has a place',
`Bölütleme bir güvenlik duvarı almak değil, **kimin kiminle konuşacağına karar vermektir.** Kural “hepsi yasak, gerekeni aç” diye başlar.

| Bölge | İçinde | İnternet |
| Kampüs BT | E-posta, ofis bilgisayarları | Denetimli |
| Laboratuvar cihazları | Cihaz bilgisayarları, robotlar | Varsayılan yok |
| Bina ve izleme | Dondurucu, basınç, kartlı geçiş | Yok; alarm için tek yön |
| Müşteri verisi | Sonuçlar, müşteriye göre ayrık | Yok; paylaşım kapısı üzerinden |
| Misafir | Ziyaretçi, kişisel telefon | Yalnız internet |
| Yönetim | Atlama sunucusu, yedek, kayıt | Yok |

**Küçük bütçeyle bölütleme.** Ayrı kablo gerekmez; ağ anahtarında sanal ağ (VLAN) ve aralarında kural yeter. Ama kuralı olmayan VLAN yalnız bir etikettir: aralarındaki trafik kapalı değilse bölütleme yapılmamıştır.

**Üç sınama**

- Misafir ağından cihaz bilgisayarının adresini açmayı deneyin: **açılmamalı.**
- Ofis bilgisayarından müşteri klasörüne yetkisiz girin: **reddedilmeli ve kaydedilmeli.**
- Cihaz bilgisayarından bir web sitesi açın: **açılmamalı.**

**“Sıfır güven” ne demek?** NIST SP 800-207'nin özü: içeride olmak güvenilir olmak değildir. Her erişim kimlik, cihaz ve gerekçeyle ayrı ayrı değerlendirilir. Laboratuvar için ilk adımı ürün değil, ortak hesabı kaldırmaktır.

Aşağıda on varlık var. Her birini doğru bölgeye yerleştirin.`,
`Segmentation is not buying a firewall but **deciding who may talk to whom.** The rule starts as “deny everything, open what is needed”.

| Zone | Contains | Internet |
| Campus IT | Email, office computers | Controlled |
| Laboratory instruments | Instrument PCs, robots | None by default |
| Building and monitoring | Freezers, pressure, card access | None; one way for alarms |
| Client data | Results, separated by client | None; through a sharing gateway |
| Guest | Visitors, personal phones | Internet only |
| Management | Jump server, backup, logs | None |

**Segmentation on a small budget.** Separate cables are not needed; virtual networks (VLANs) on the switch with rules between them are enough. But a VLAN without rules is only a label: if traffic between them is not closed, nothing has been segmented.

**Three tests**

- From the guest network, try to open the address of an instrument PC: **it should not open.**
- From an office computer, enter a client folder without permission: **it should be refused and logged.**
- From an instrument PC, open a website: **it should not open.**

**What does “zero trust” mean?** The essence of NIST SP 800-207: being inside does not mean being trusted. Each access is judged separately by identity, device and reason. For a laboratory the first step is not a product but removing the shared account.

Ten assets follow. Put each in the right zone.`,'bolge'],

['Kapıla: tek giriş, süreli geçiş','Gate: one entrance, timed passage',
`Sekiz tedarikçinin sekiz ayrı uzaktan destek aracı varsa sekiz kapınız vardır ve hiçbirinde bekçi yoktur. Çözüm **atlama sunucusu**dur: dışarıdan gelen herkesin geçtiği tek, gözlenen kapı.

**Bir bakım bağlantısının yolu**

- Tedarikçi talep açar: kim, hangi cihaz, ne zaman, ne için?
- Laboratuvar sorumlusu numune durumuna bakıp onaylar.
- BT erişimi **süreli** açar; kişiye özel hesap ve MFA ister.
- Oturum kaydedilir, dosya aktarımı ayrıca izne bağlıdır.
- Süre dolunca kapı kendiliğinden kapanır; yapılan değişiklik yazılır.
- Laboratuvar bir kontrol numunesi çalıştırır.

**Müşteri verisi bölmesi** aynı mantığın öbür yüzüdür. On iki müşteri tek klasördeyse bir müşterinin çalınan parolası on birini daha açar. Her müşteriye ayrı alan, ayrı hesap, indirme kaydı ve bitiş tarihi.

> Synnovis, 2024 :: Londra'da iki hastane grubuna hizmet veren bir patoloji laboratuvarı fidye yazılımına uğradı. NHS England'ın rakamlarına göre 10.146 poliklinik randevusu ve 1.705 planlı işlem ertelendi. Laboratuvar bir tedarikçiydi; saldırı onun değil, hastaların yaşamını aksattı.

**Tersinden bakın:** siz kimin Synnovis'isiniz? Müşterileriniz sizden haber almadan kaç saat bekleyebilir?

**Acil erişim hesabı.** Kimlik sistemi çökerse kullanılacak iki hesap; uzun parolası mühürlü zarfta, kullanımı anında uyarı üretir, üç ayda bir denenir.

Şimdi güvenlik duvarı kurallarını siz yazın: hangi istek geçsin?`,
`If eight vendors have eight different remote support tools, you have eight doors and no guard on any. The answer is a **jump server**: one observed door for everyone who comes from outside.

**The path of a maintenance connection**

- The vendor opens a request: who, which instrument, when, for what?
- The laboratory manager checks the state of samples and approves.
- IT opens **time-limited** access, with a personal account and MFA.
- The session is recorded; file transfer needs separate permission.
- When time is up the door closes by itself; the change made is written down.
- The laboratory runs a control sample.

The **client data compartment** is the other side of the same logic. If twelve clients share one folder, one client's stolen password opens eleven others. A separate space, a separate account, a download log and an end date for each client.

> Synnovis, 2024 :: A pathology laboratory serving two hospital groups in London was hit by ransomware. According to NHS England 10,146 outpatient appointments and 1,705 elective procedures were postponed. The laboratory was a supplier; the attack disrupted not only its life but that of patients.

**Turn it round:** whose Synnovis are you? How many hours can your clients wait without hearing from you?

**Emergency access account.** Two accounts for when the identity system fails; long passwords in a sealed envelope, use raises an alert at once, tested every three months.

Now write the firewall rules yourself: which requests should pass?`,'kural'],

['İzle: altı kayıt, tek saat','Watch: six logs, one clock',
`Kayıt tutmanın amacı arşiv değil, **soruya yanıt vermektir:** kim, ne zaman, nereden, neye?

| Kaynak | Yanıtladığı soru |
| Güvenlik duvarı | Hangi cihaz dışarıyla konuştu? |
| Kimlik hizmeti | Kim, nereden giriş yaptı? |
| Atlama sunucusu | Tedarikçi ne yaptı? |
| Cihaz bilgisayarı | Hangi program çalıştı, hangi USB takıldı? |
| LIMS denetim izi | Hangi sonuç değişti? |
| Dondurucu ve oda alarmları | Fiziksel etki ne zaman başladı? |

**Üç kural**

- **Saatler eşit olsun.** Cihaz saatleri dakikalarca kayar. Merkezî saat (NTP) yoksa olayların sırası yanlış çıkar ve yanlış kişiyi suçlarsınız.
- **Kayıt cihazda kalmasın.** Saldırgan ilk olarak yerel kaydı siler. Kayıt anında başka yere gitsin.
- **Süreye önceden karar verin.** HSE'de saldırgan yaklaşık sekiz hafta içerideydi. On dört günlük kayıt bu olayı hiç göstermezdi. En az 90 gün iyi bir başlangıçtır; mevzuat ve sözleşme daha uzununu isteyebilir.

**Az uyarı, gerçek sahip.** Beş uyarıyla başlayın: yeni ülkeden giriş, toplu indirme, atlama sunucusu dışından uzaktan bağlantı denemesi, denetim izinin kapatılması, alarm modülünün susması. Her birinin yanında **bir ad ve gece aranacak bir numara** olsun.

**Kayıt da veridir.** Personelin davranışını gösterir; amaç, erişim ve süre personele önceden duyurulur.

Aşağıda beş kayıt var ve üç saatin ayarı bozuk. Gerçek sırayı bulun.`,
`The purpose of logging is not an archive but **answering a question:** who, when, from where, to what?

| Source | The question it answers |
| Firewall | Which device talked to the outside? |
| Identity service | Who logged in, and from where? |
| Jump server | What did the vendor do? |
| Instrument PC | Which program ran, which USB was plugged in? |
| LIMS audit trail | Which result changed? |
| Freezer and room alarms | When did the physical effect begin? |

**Three rules**

- **Match the clocks.** Instrument clocks drift by minutes. Without central time (NTP) the order of events comes out wrong and you blame the wrong person.
- **Logs should not stay on the device.** The first thing an attacker deletes is the local log. Send it elsewhere at once.
- **Decide on retention in advance.** At HSE the attacker was inside for about eight weeks. Fourteen days of logs would not have shown this at all. At least 90 days is a good start; law and contracts may ask for longer.

**Few alerts, a real owner.** Start with five: login from a new country, bulk download, a remote connection attempt that bypasses the jump server, the audit trail being switched off, an alarm module going silent. Next to each, **a name and a number to call at night.**

**Logs are data too.** They show staff behaviour; purpose, access and retention are announced to staff in advance.

Below are five log entries, and three clocks are wrong. Find the true order.`,'saat'],

['Kopya tut, ölç ve yönetime anlat','Keep copies, measure, and tell management',
`**Mimari dört fiildir:** bölümle, kapıla, izle, kopya tut. Dördüncüsü diğer üçü başarısız olduğunda sizi kurtarır; ayrıntısı 3. ve 11. modüldedir. Mimari açısından tek ek kural: **yedek, korunan sistemle aynı kimlikle yönetilmez.** Saldırgan yönetici hesabını alırsa yedeği de silebilmemelidir.

**Olgunluk merdiveni.** Bir cihaz bilgisayarında dışarıya bağlanan şüpheli bir komut görüldü:

| Düzey | Ne olur? | Sonuç |
| 1 Temel | Antivirüs uyarır, biri koşup kabloyu çeker, kayıt yok | Panik ve gecikme |
| 2 Orta | Uç nokta yazılımı uyarır, merkezî kayıtta diğer cihazlar taranır | Denetimli sınırlama |
| 3 İleri | Bölge kendiliğinden ayrılır, ekip iz sürer | Dakikalar içinde biter |

Çoğu laboratuvar için **Düzey 2, gerçekçi bir yıllık hedeftir.** Büyük ekip değil, merkezî kayıt ve prova edilmiş bir kılavuz ister.

**Yönetime altı sayı**

| Ölçüt | Neyi gösterir? |
| Ortalama fark etme süresi | Kör noktalar |
| Ortalama sınırlama süresi | Yetki ve prova |
| MFA'lı uzaktan erişim oranı | En sık kullanılan kapı |
| Envanterdeki cihaz oranı | Bilmediklerimiz |
| Son başarılı geri yüklemenin tarihi | Gerçek kurtarma gücü |
| Personelin bildirdiği şüpheli ileti | Kültür |

Sayıları üç ayda bir, tek sayfada, **bir karar isteğiyle** sunun: “Cihazların %40'ı envanterde değil; iki hafta için bir kişi istiyoruz.”

> Üç cümle :: Yatırımdan önce envanter. Her uzaktan erişim yolunda MFA. Biyogüvenlikle birlikte prova.

**Kaynaklar**

- PwC. Conti cyber attack on the HSE: independent post incident review; Aralık 2021.
- NHS England (Londra). Synnovis klinik etki güncellemesi; 19 Eylül 2024.
- Rose S, Borchert O, Mitchell S, Connelly S. Zero Trust Architecture, NIST SP 800-207; 2020. [doi:10.6028/NIST.SP.800-207](https://doi.org/10.6028/NIST.SP.800-207)
- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- Bu modül Prof. Dr. Ahmet Altun'un Çorum 2026 “Kurumsal siber güvenlik altyapısı” sunumundan geliştirilmiştir.`,
`**Architecture is four verbs:** segment, gate, watch, keep copies. The fourth saves you when the other three fail; details are in modules 3 and 11. The one architectural rule to add: **backup is not managed with the same identity as the system it protects.** An attacker who takes the administrator account should not be able to delete the backup.

**The maturity ladder.** A suspicious command connecting outward is seen on an instrument PC:

| Level | What happens? | Result |
| 1 Basic | Antivirus alerts, someone runs to pull the cable, no logs | Panic and delay |
| 2 Medium | Endpoint software alerts, other devices are checked in central logs | Controlled containment |
| 3 Advanced | The zone isolates itself and the team hunts for traces | Over within minutes |

For most laboratories **Level 2 is a realistic one-year target.** It needs not a large team but central logs and a rehearsed playbook.

**Six numbers for management**

| Measure | What does it show? |
| Mean time to notice | Blind spots |
| Mean time to contain | Authority and rehearsal |
| Share of remote access with MFA | The door used most |
| Share of devices in the inventory | What we do not know |
| Date of the last successful restore | Real ability to recover |
| Suspicious messages reported by staff | Culture |

Present the numbers every three months, on one page, **with a request for a decision:** “40% of devices are not in the inventory; we ask for one person for two weeks.”

> Three sentences :: Inventory before investment. MFA on every remote route. Rehearse together with biosafety.

**Sources**

- PwC. Conti cyber attack on the HSE: independent post incident review; December 2021.
- NHS England (London). Synnovis clinical impact update; 19 September 2024.
- Rose S, Borchert O, Mitchell S, Connelly S. Zero Trust Architecture, NIST SP 800-207; 2020. [doi:10.6028/NIST.SP.800-207](https://doi.org/10.6028/NIST.SP.800-207)
- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- This module was developed from Prof. Dr. Ahmet Altun's Çorum 2026 talk on institutional cybersecurity infrastructure.`]
];
window.EXPERT.push({ id: 'mimari', from: ['corum-altyapi'], tool: 'varlik', n: 8, pass: 6,
 title: ['Kurumsal mimari ve kayıtlar','Institutional architecture and logs'],
 blurb: ['Varlıkları bölgelere yerleştirin, kuralları yazın, bozuk saatlerle gerçek sırayı bulun.','Place assets in zones, write the rules and find the true order with wrong clocks.'],
 q: [
 ['HSE incelemesinin kök bulgusu neydi?','What was the root finding of the HSE review?','Parçalı altyapı ve siber riskin tek sahibinin olmaması','Fragmented infrastructure and no single owner of cyber risk','Antivirüsün hiçbir şey görmemesi','Antivirus saw nothing','İnternet hızının düşüklüğü','Slow internet','Sinyaller vardı; harekete geçecek yapı yoktu.','The signals were there; the structure to act was not.'],
 ['VLAN kuruldu ama aralarında kural yok. Sonuç?','VLANs exist but there are no rules between them. The result?','Bölütleme yapılmamıştır','Nothing has been segmented','Tam koruma','Full protection','Ağ daha hızlıdır, yeterlidir','The network is faster, which is enough','Etiket koymak trafiği durdurmaz.','A label does not stop traffic.'],
 ['Tedarikçi erişimi için en uygun yapı?','The best structure for vendor access?','Tek atlama sunucusu; süreli, kişisel ve kayıtlı oturum','One jump server; time-limited, personal, recorded sessions','Her cihazda ayrı uzaktan destek aracı','A separate remote support tool on every instrument','Ortak tedarikçi parolası','A shared vendor password','Tek kapı gözlenebilir; sekiz kapı gözlenemez.','One door can be watched; eight cannot.'],
 ['Saatler eşit değilse ne bozulur?','What breaks if the clocks do not match?','Olayların sırası','The order of events','Dosya boyutu','File size','Ekran parlaklığı','Screen brightness','Yanlış sıra yanlış nedene ve yanlış kişiye götürür.','A wrong order leads to the wrong cause and the wrong person.'],
 ['Kayıtlar neden cihazda bırakılmaz?','Why are logs not left on the device?','Saldırgan ilk olarak onları siler','They are the first thing an attacker deletes','Cihazı yavaşlatır','They slow the device','Okunamaz','They cannot be read','Kayıt oluştuğu anda başka yere gönderilir.','Send the log elsewhere the moment it is created.'],
 ['Saldırgan sekiz hafta içeride kaldı, kayıtlar 14 gün tutuluyor. Ne kaybedilir?','The attacker was inside for eight weeks and logs are kept for 14 days. What is lost?','İlk giriş ve yayılma izleri','Traces of first entry and spread','Hiçbir şey','Nothing','Yalnız e-postalar','Only emails','Kök neden bulunamazsa aynı kapı açık kalır.','If the root cause is not found the same door stays open.'],
 ['On iki müşterinin verisi tek klasörde. Temel risk?','Data of twelve clients are in one folder. The main risk?','Bir hesabın çalınması hepsini açar','One stolen account opens all of them','Klasör yavaş açılır','The folder opens slowly','Risk yoktur','There is no risk','Her müşteriye ayrı alan, hesap ve bitiş tarihi gerekir.','Each client needs a separate space, account and end date.'],
 ['Yedek sisteminin yönetimi için doğru kural?','The right rule for managing the backup system?','Korunan sistemden ayrı kimlikle yönetilir','It is managed with an identity separate from the protected system','Aynı yönetici hesabı kullanılır','The same administrator account is used','Parolası herkesçe bilinir','Everyone knows its password','Tek çalınan hesap hem veriyi hem yedeği silememeli.','One stolen account must not be able to delete both data and backup.'],
 ['Yeni bir izleme ürünü almadan önce ne gerekir?','What is needed before buying a new monitoring product?','Envanter ve uyarının sahibi','An inventory and an owner for the alerts','Daha büyük ekran','A bigger screen','Basın duyurusu','A press release','Sahipsiz uyarı, HSE’deki gibi bekler.','An alert without an owner waits, as at HSE.'],
 ['Yönetime ölçüt sunmanın en etkili yolu?','The most effective way to present measures to management?','Tek sayfa, bir karar isteğiyle','One page, with a request for a decision','Bütün kayıtları göndermek','Sending all the logs','Yalnız olay olunca konuşmak','Speaking only after an incident','Sayı, karar istenmezse süs olarak kalır.','Without a decision to make, a number is decoration.']
 ] });
