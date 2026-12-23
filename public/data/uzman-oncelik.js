/* 17. modül: açıkları önceliklendirmek ve yol haritası. Kaynak: Prof. Dr. Ahmet Altun'un Ankara “Zafiyetler ve açıklar için öneriler” sunumu; vaka laboratuvara uyarlanmıştır. */
window.LESSONS.oncelik = [
['Açık bir kusur değil, bir mesafedir','A gap is a distance, not a failure',
`> Gerçek olay, 2018 :: Bir insansız hava aracının bakım belgeleri satışa çıktı. Kaynak, bir bakım subayının ev yönlendiricisiydi: fabrika parolası hiç değişmemişti. Kişi kısa süre önce **siber farkındalık eğitimini tamamlamıştı** (Recorded Future, 2018).

Eğitim eksik değildi. Varsayılan parola eksikti. Açıkların çoğu böyle sıradandır; bulmak için dâhi değil, **düzen** gerekir.

**Bugüne kadar topladıklarınız**

| Modül | Çıktı |
| 5 | Varlık haritası ve risk cümleleri |
| 10 | CSF profili: mevcut ve hedef |
| 12 | Yürüyüşte bulunan üç bulgu |
| 13–14 | Veri akışı, bölgeler, kayıtlar |
| 15 | “Bilmiyorum” denen yönetim soruları |

Şimdi elinizde kırk satırlık bir liste var ve bütçe üçüne yetiyor. Bu modül o listeyi **üç işe** indirir.

**Açık = Hedef − Mevcut.** Hedefi satıcının broşürü değil; riskiniz, sözleşmeniz ve kanun belirler. Düzey 1'de sıfır açık kabul edilebilir; hasta genomlarının durduğu sunucuda iki basamaklık açık edilemez.

**Dört düzey**

| Düzey | Anlamı |
| 0 Yok | Hiçbir şey yok ya da kimse bilmiyor |
| 1 Kişiye bağlı | Bazı sistemlerde var, bir kişiye bağlı |
| 2 Tanımlı | Yazılı, sahipli, değerli varlıklarda uygulanıyor |
| 3 Yönetilen | Ölçülüyor, deneniyor, yılda en az bir gözden geçiriliyor |

10. modülde 1–4 arası bir çalıştay ölçeği vardı; burada hızlı karar için 0–3 kullanılıyor. İkisi de resmî NIST puanı değildir. Raporda hangisini kullandığınızı yazın.

**Altın kural:** değerli varlığı tutan **en zayıf** sistemi puanlayın, ortalamayı değil. Saldırgan ortalama almaz.

? LIMS'te MFA var, ham veri sunucusunda yok. Kimlik alanının puanı kaç? :: 1. LIMS'in iyi olması ham veriyi korumaz; puan en zayıf kapıya verilir.`,
`> A real event, 2018 :: Maintenance documents of a military drone were offered for sale. The source was a maintenance officer's home router: the factory password had never been changed. The person had recently **completed cyber awareness training** (Recorded Future, 2018).

What was missing was not training but a changed default password. Most gaps are as ordinary as this; finding them takes not genius but **order.**

**What you have collected so far**

| Module | Output |
| 5 | Asset map and risk statements |
| 10 | CSF profile: current and target |
| 12 | Three findings from the walk |
| 13–14 | Data flow, zones, logs |
| 15 | Management questions answered “I do not know” |

You now hold a list of forty rows and the budget covers three. This module reduces the list to **three jobs.**

**Gap = Target − Current.** The target is set not by a vendor's brochure but by your risk, your contracts and the law. A gap of zero at level 1 may be acceptable; a gap of two on the server holding patient genomes is not.

**Four levels**

| Level | Meaning |
| 0 Absent | Nothing in place, or nobody knows |
| 1 Dependent on a person | Exists on some systems, relies on one person |
| 2 Defined | Written, owned, applied to valuable assets |
| 3 Managed | Measured, tested, reviewed at least yearly |

Module 10 used a workshop scale from 1 to 4; here 0 to 3 is used for quick decisions. Neither is an official NIST score. State in your report which one you used.

**The golden rule:** score the **weakest** system that holds a valuable asset, not the average. An attacker does not take averages.

? The LIMS has MFA, the raw data server does not. What is the score for identity? :: 1. A good LIMS does not protect raw data; the score goes to the weakest door.`],

['On iki ipucunu ayıklayın','Sort twelve clues',
`Bir değerlendirme ekibinin notları her zaman karışıktır. İlk iş, notları **altı alana** ayırmaktır; böylece aynı açığın üç ayrı belirtisi üç ayrı iş gibi görünmez.

| Alan | Sorusu | CSF bağı |
| Kimlik ve erişim | Kim girebiliyor? | PR.AA |
| Veri koruma | Hassas veri nerede, nasıl taşınıyor? | PR.DS |
| Üçüncü taraf | Dışarıdan kim ulaşıyor? | GV.SC |
| İzleme | Olsa fark eder miydik? | DE.CM |
| Yedek ve kurtarma | Geri dönebilir miyiz? | RC.RP |
| Olay hazırlığı | Kim, ne yapar? | RS.MA |

**Vaka: BiyoTek (kurgusal).** Bir üniversite laboratuvarından doğmuş, teknoparkta büyüyen bir tanı şirketi. 120 çalışan, üç yabancı araştırma ortağı, on dört tedarikçi. En değerli varlıkları: panel tasarımı, hasta kaynaklı diziler ve doğrulama verisi.

**Bir ipucu iki alana girebilir.** Önemli olan bir yere yazılması ve bir sahibi olmasıdır. Tartışma beş dakikayı geçerse “en çok hangi alandaki iş onu kapatır?” diye sorun.

Aşağıdaki on iki ipucunu alanlara yerleştirin.`,
`An assessment team's notes are always mixed. The first job is to sort them into **six areas**, so that three symptoms of one gap do not look like three separate jobs.

| Area | Its question | CSF link |
| Identity and access | Who can get in? | PR.AA |
| Data protection | Where are sensitive data, how do they travel? | PR.DS |
| Third parties | Who reaches us from outside? | GV.SC |
| Monitoring | Would we notice? | DE.CM |
| Backup and recovery | Can we come back? | RC.RP |
| Incident readiness | Who does what? | RS.MA |

**The case: BiyoTek (fictional).** A diagnostics company that grew out of a university laboratory in a technology park. 120 staff, three foreign research partners, fourteen vendors. Its most valuable assets: the panel design, sequences from patients and validation data.

**A clue may fit two areas.** What matters is that it is written somewhere and has an owner. If the debate lasts more than five minutes ask “work in which area would close it?”

Place the twelve clues below.`,'ipucu'],

['Sırala: açık × etki, sonra emek','Rank: gap × impact, then effort',
`Büyük açık her zaman ilk iş değildir. **Öncelik = Açık × Etki.** Etki (1–3), bu alandaki bir başarısızlığın insan, numune, hukuk ve sözleşme açısından bedelidir.

Sonra **emek** gelir ve listeyi dörde böler:

| | Az emek | Çok emek |
| **Yüksek öncelik** | Hızlı kazanım: bu ay | Büyük proje: bütçe ve sahip |
| **Düşük öncelik** | Ara iş: takvime koy | Sonra: bilerek ertele |

**Üç iş seçin, en az biri hızlı kazanım olsun.** Yalnız büyük projeler seçilirse altı ay hiçbir şey değişmez ve destek kaybolur. Yalnız hızlı kazanımlar seçilirse asıl açık kalır.

**“Sonra” kutusu cesaret ister.** En sık para harcanan hata, toplanacak kayıt yokken pahalı bir izleme sistemi almaktır. Ertelemenin gerekçesini ve yeniden bakılacak tarihi yazın.

**Üç tuzak**

- **Hepsi yüksek:** her satıra 3 verilmişse sıralama yapılmamıştır. En çok iki alana 3 verin.
- **Son olayın gölgesi:** geçen hafta oltalama yaşandı diye her şey eğitime dönmesin.
- **Kolay olanın çekimi:** emek düşük diye önemsiz işi öne almayın; önce önceliğe, sonra emeğe bakın.

**Bağımlılığı gözetin.** Merkezî kayıt olmadan uyarı kurulamaz, envanter olmadan bölütleme yapılamaz. Sıralamada üstte olan işin ön koşulu alttaysa, ön koşul öne geçer.

Aşağıdaki tahtada altı alanı puanlayın. BiyoTek değerleriyle başlayın ya da kendi laboratuvarınızı girin.`,
`The largest gap is not always the first job. **Priority = Gap × Impact.** Impact (1–3) is the cost of a failure in this area in terms of people, samples, law and contracts.

Then comes **effort**, which divides the list into four:

| | Low effort | High effort |
| **High priority** | Quick win: this month | Major project: budget and owner |
| **Low priority** | Fill-in: put it in the calendar | Later: postpone on purpose |

**Choose three jobs, at least one of them a quick win.** If you choose only major projects nothing changes for six months and support fades. If you choose only quick wins the main gap remains.

**The “later” box takes courage.** The most common way to waste money is to buy an expensive monitoring system before there are logs to collect. Write down why you postpone and when you will look again.

**Three traps**

- **Everything is high:** if every row gets a 3, nothing has been ranked. Give 3 to two areas at most.
- **The shadow of the last incident:** last week's phishing should not turn everything into training.
- **The pull of the easy:** do not promote a trivial job because it is easy; look at priority first, then effort.

**Mind dependencies.** Without central logs there are no alerts, without an inventory no segmentation. If the precondition of a high-ranked job is lower down, the precondition moves up.

Score the six areas on the board below. Start with BiyoTek's values or enter your own laboratory.`,'tahta'],

['İşi, sahibi ve sayıyı yazın','Write the job, the owner and the number',
`Öncelik listesinden çıkan her satır üç şeyle odadan ayrılır: **bir iş, bir sahip, bir sayı.** Sayı yoksa iş hiçbir zaman bitmez ya da ilk günden bitmiş görünür.

| Alan | Hızlı kazanım | Büyük proje | Bittiğini gösteren sayı |
| Kimlik | Yönetici ve uzaktan erişimde MFA | Bütün sistemlerde tek kimlik | MFA'lı uzaktan yol: %100; ayrılanın hesabı: 24 saat |
| Veri | Herkese açık bağlantıları kapatmak | Onaylı aktarım kapısı | Etiketli hassas veri oranı |
| Üçüncü taraf | Sürekli açık erişimleri kapatmak | Atlama sunucusu ve oturum kaydı | Sürekli erişimi olan tedarikçi: 0 |
| İzleme | Beş uyarı, beş sahip | Merkezî kayıt | Saklama: en az 90 gün |
| Yedek | Bugün bir dosya geri yüklemek | Ayrık, değiştirilemez kopya | Son başarılı deneme: en çok 90 gün önce |
| Olay | Kapı kartı ve üç telefon | İki tatbikat, kılavuzlar | Tatbikatta olay sorumlusunu adlandırma: 15 dakika |

Sayılar örnektir; kendi hedefinizi koyun.

**Kapanma, ilan edilmez; denenir.** “MFA projesi bitti” yerine: parola tek başına giriş yapabiliyor mu, deneyin.

**Yeni açık doğurmayın.** Her düzeltme bir yan etki taşır: ağ ayrılınca uzaktan alarm da kesilmiş olabilir; MFA gelince gece nöbetçisi giremeyebilir. Kapatmadan önce biyogüvenlik ve kullanıcıyla on dakikalık bir “neyi bozar?” sorusu sorun.

**Yönetime tek cümlelik istek**

> Kalıp :: [Alan] düzeyimiz [mevcut], [yükümlülük ya da risk] nedeniyle [hedef] olmalı. [İş] için [kaynak] istiyoruz; [tarih]te [sayı] ile göstereceğiz.

> Örnek :: Üçüncü taraf erişimimiz 1, müşteri sözleşmeleri nedeniyle 3 olmalı. Atlama sunucusu için bir ay BT desteği istiyoruz; 31 Mart'ta sürekli erişimi olan tedarikçi sayısını sıfır olarak göstereceğiz.`,
`Every row that comes out of the priority list leaves the room with three things: **a job, an owner, a number.** Without a number the job never ends, or looks finished on the first day.

| Area | Quick win | Major project | The number that shows it is done |
| Identity | MFA for administrators and remote access | One identity across all systems | Remote routes with MFA: 100%; leaver's account: 24 hours |
| Data | Closing public links | An approved transfer gateway | Share of sensitive data labelled |
| Third parties | Closing permanently open access | Jump server and session recording | Vendors with standing access: 0 |
| Monitoring | Five alerts, five owners | Central logging | Retention: at least 90 days |
| Backup | Restoring one file today | A separate, immutable copy | Last successful test: at most 90 days ago |
| Incidents | Door card and three phone numbers | Two exercises, playbooks | Naming the incident lead in an exercise: 15 minutes |

The numbers are examples; set your own targets.

**Closure is not announced; it is tested.** Instead of “the MFA project is finished”: can a password alone log in? Try it.

**Do not create a new gap.** Every fix has side effects: separating the network may cut the remote alarm; with MFA the night duty officer may not get in. Before closing a gap spend ten minutes with biosafety and users on “what does this break?”

**A one-sentence request to management**

> Pattern :: Our level in [area] is [current]; because of [obligation or risk] it should be [target]. We ask for [resource] to do [job] and will show [number] on [date].

> Example :: Our third-party access is at 1; because of client contracts it should be 3. We ask for one month of IT support for a jump server and on 31 March will show that the number of vendors with standing access is zero.`],

['Bitirme çalışması: 90 günlük yol haritası','Capstone: a 90-day roadmap',
`Bu eğitimin son işi bir sınav değil, **kurumunuza götüreceğiniz tek sayfadır.** Aşağıda üç satırlık bir yol haritası var: her satır bir öncelik.

**Yazarken**

- **İş:** bir fiille başlasın (“kapat”, “kur”, “dene”).
- **Hangi açığı kapatır?** Risk cümlenizden ya da profilden alın.
- **Sahip:** görev adı; onayını aldınız mı?
- **Sayı:** başkasının denetleyebileceği bir ölçüt.
- **Ön koşul:** bu iş neye bağlı?
- **Biyogüvenlik etkisi:** ne bozulabilir, kiminle konuşuldu?

**Kendinizi beş soruyla denetleyin**

| Soru | Evet ise |
| En az biri 30 günde biter mi? | Destek sürer |
| Üçü de aynı kişiye mi yüklü? | Dağıtın |
| Sayıları bir başkası ölçebilir mi? | Kapanış tartışılmaz |
| Biyogüvenlik sorumlusu gördü mü? | Yeni açık doğmaz |
| Neyi bilerek yapmıyorsunuz, yazılı mı? | Kabul edilmiş risk |

**90 gün sonra** bu sayfayı açın: ne bitti, sayı ne diyor, yeni en zayıf kapı hangisi? Döngü yeniden başlar; 5. modüldeki haritaya dönersiniz.

> Son söz :: Siber biyogüvenlik bir ürün, bir yazılım ya da bir uzmanın işi değildir. Numuneyi, veriyi ve insanı birlikte koruyan bir çalışma biçimidir. Bunu yapabilecek kişi çoğu zaman tezgâhın başındaki kişidir: sizsiniz.

**Kaynaklar**

- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- Joint Task Force. NIST SP 800-53r5; 2020. [doi:10.6028/NIST.SP.800-53r5](https://doi.org/10.6028/NIST.SP.800-53r5)
- Boyens J, ve ark. NIST SP 800-161r1; 2022. [doi:10.6028/NIST.SP.800-161r1](https://doi.org/10.6028/NIST.SP.800-161r1)
- Recorded Future, Insikt Group. Military Reaper drone documents leaked on the dark web; 10 Temmuz 2018.
- Yöntem Prof. Dr. Ahmet Altun'un Ankara 2026 oturumundan alınmış, vaka laboratuvara uyarlanmıştır. BiyoTek kurgusaldır.`,
`The last task of this course is not an exam but **a single page to take to your institution.** Below is a roadmap of three rows: each row is one priority.

**While writing**

- **Job:** start with a verb (“close”, “set up”, “test”).
- **Which gap does it close?** Take it from your risk statement or profile.
- **Owner:** a role; have they agreed?
- **Number:** a measure someone else can check.
- **Precondition:** what does this job depend on?
- **Biosafety effect:** what might break, and with whom was it discussed?

**Check yourself with five questions**

| Question | If yes |
| Will at least one finish in 30 days? | Support continues |
| Are all three on the same person? | Share them out |
| Can someone else measure the numbers? | Closure is not disputed |
| Has the biosafety officer seen it? | No new gap appears |
| Is what you deliberately leave undone in writing? | An accepted risk |

**After 90 days** open this page: what is finished, what does the number say, which is now the weakest door? The cycle begins again and you return to the map in module 5.

> A last word :: Cyberbiosecurity is not a product, a program or one expert's job. It is a way of working that protects samples, data and people together. The person who can do it is usually the one at the bench: you.

**Sources**

- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- Joint Task Force. NIST SP 800-53r5; 2020. [doi:10.6028/NIST.SP.800-53r5](https://doi.org/10.6028/NIST.SP.800-53r5)
- Boyens J, et al. NIST SP 800-161r1; 2022. [doi:10.6028/NIST.SP.800-161r1](https://doi.org/10.6028/NIST.SP.800-161r1)
- Recorded Future, Insikt Group. Military Reaper drone documents leaked on the dark web; 10 July 2018.
- The method comes from Prof. Dr. Ahmet Altun's Ankara 2026 session; the case was adapted to a laboratory. BiyoTek is fictional.`,'yolharitasi']
];
window.EXPERT.push({ id: 'oncelik', from: ['ankara-aciklar'], tool: 'csf', n: 8, pass: 6,
 title: ['Açıkları önceliklendirmek ve yol haritası','Prioritising gaps and the roadmap'],
 blurb: ['On iki ipucunu ayıklayın, altı alanı sıralayın, 90 günlük yol haritanızı indirin.','Sort twelve clues, rank six areas and download your 90-day roadmap.'],
 q: [
 ['LIMS düzeyi 3, hasta genomlarının sunucusu düzey 1. Kimlik alanı kaç puan alır?','The LIMS is at level 3, the patient genome server at level 1. What does identity score?','1','1','2','2','3','3','Değerli varlığı tutan en zayıf sistem puanlanır.','Score the weakest system that holds a valuable asset.'],
 ['Öncelik nasıl hesaplanır?','How is priority calculated?','Açık × Etki','Gap × Impact','Emek × Maliyet','Effort × Cost','Mevcut + Hedef','Current + Target','Emek, öncelik belli olduktan sonra sırayı düzenler.','Effort arranges the order after priority is known.'],
 ['Yüksek öncelik, az emek hangi kutudur?','High priority and low effort is which box?','Hızlı kazanım','Quick win','Büyük proje','Major project','Sonra','Later','Üç işten en az biri bu kutudan gelir.','At least one of the three jobs comes from this box.'],
 ['Merkezî kayıt yokken pahalı bir izleme sistemi almak?','Buying an expensive monitoring system when there are no central logs?','Ertelenmeli; önce ön koşul kurulmalı','Should be postponed; build the precondition first','İlk iş olmalı','Should be the first job','Hiçbir zaman gerekmez','Is never needed','Toplanacak veri yoksa uyarı da olmaz.','With no data to collect there are no alerts.'],
 ['Her alana etki 3 verilmişse?','What if every area gets an impact of 3?','Sıralama yapılmamıştır','Nothing has been ranked','En güvenli yöntemdir','It is the safest method','Bütçe artar','The budget rises','Seçim yapmak zorunda kalmadıkça öncelik doğmaz.','Without having to choose there is no priority.'],
 ['Bir açığın kapandığını en iyi ne gösterir?','What shows best that a gap has closed?','Başkasının denediği bir ölçüt','A measure tested by someone else','Projenin bitti ilanı','Announcing the project finished','Faturanın ödenmesi','Paying the invoice','“Parola tek başına giriyor mu?” diye deneyin.','Try whether a password alone still gets in.'],
 ['Ağ ayrıldıktan sonra dondurucu alarmı uzaktan gelmiyor. Bu neyi gösterir?','After the network was separated the freezer alarm no longer arrives remotely. What does this show?','Düzeltmenin yan etkisi önceden sorulmamış','The side effect of the fix was not considered beforehand','Bölütleme yanlıştır, geri alınmalı','Segmentation is wrong and must be undone','Alarm gereksizdir','The alarm is unnecessary','Alarm için denetimli tek yönlü yol açılır; bölütleme kalır.','Open a controlled one-way route for the alarm; the segmentation stays.'],
 ['Hedef düzeyi ne belirler?','What sets the target level?','Risk, sözleşme ve kanun','Risk, contracts and law','Satıcının broşürü','The vendor’s brochure','Komşu laboratuvar','The neighbouring laboratory','Her alanın en üst düzeyde olması gerekmez.','Not every area has to be at the highest level.'],
 ['Yalnız büyük projeler seçilirse ne olur?','What happens if you choose only major projects?','Aylarca görünür değişiklik olmaz, destek azalır','No visible change for months and support fades','İşler hızlanır','Work speeds up','Fark etmez','It makes no difference','Erken bir kazanım, büyük işin zamanını satın alır.','An early win buys time for the big job.'],
 ['Ertelediğiniz bir açık için ne yazarsınız?','What do you write for a gap you postpone?','Gerekçe, kabul eden rol ve yeniden bakılacak tarih','The reason, the role that accepted it and a date to look again','Hiçbir şey','Nothing','“Önemsiz”','“Unimportant”','Yazılmayan erteleme unutmaktır.','An unwritten postponement is forgetting.']
 ] });
