/* Uzman kademesi, 16. modül: olay müdahalesi ve kurtarma.
   Kaynak: Prof. Dr. Ahmet Altun'un Çorum ve Ankara 2026 oturumları, çalıştay el kitabı ve NIST belgeleri. HALMER kurgusaldır. */
window.LESSONS.olay = [
['Sinyal vardı, yapı yoktu','The signal was there, the structure was not',
`İrlanda'nın ulusal sağlık hizmeti HSE, 2021'de ülke çapında BT sistemlerini kapatmak zorunda kaldı. Bağımsız inceleme raporu sekiz haftalık bir süreç anlattı:

| Tarih | Ne oldu? | Kaçan karar |
| 16 Mart | Kötü amaçlı e-posta bir iş istasyonuna ulaştı | |
| 18 Mart | Ek açıldı, saldırgan yerleşti | Kullanıcı bildirebilir miydi? |
| 31 Mart | Antivirüs etkinliği gördü, izleme modunda olduğu için engellemedi | Uyarıya kim bakıyordu? |
| 7–13 Mayıs | Güvenlik sağlayıcısı 16'dan fazla sistemde ele alınmamış tehdit bildirdi | Olay ilan edecek kişi kimdi? |
| 14 Mayıs, 04.00 | Conti fidye yazılımı çalıştı | |

İlk müdahale için bildirilen maliyet yaklaşık 53 milyon avroydu. Raporun kök bulgusu teknik değildi: parçalı, eski bir altyapı ve **siber riskin tek bir sahibinin olmaması**.

Teknoloji işini yapmıştı. Eksik olan, sinyali karara çeviren yapıydı. Bu modül o yapıyı kurar: düzeyi adlandırmak, kimin karar vereceğini bilmek, sınırlarken biyolojik zarar vermemek, delili korumak, doğru yere zamanında bildirmek ve güvenilir biçimde geri dönmek.

**Öncelikler çatıştığında sıra bellidir:**

- **1. İnsan güvenliği.** Laboratuvarda biyogüvenlik ve muhafaza bunun içindedir.
- **2. Hizmet sürekliliği.** Dondurucular, tanı hizmeti, geri getirilemez numuneler.
- **3. Veri bütünlüğü.** Sonuçların doğruluğu ve delil.
- **4. İtibar.** Önemlidir ama sonuncudur.

> Modülün sonunda :: Olay düzeyini gerekçesiyle adlandırabilecek, görev dağılımı yapabilecek, ilk bir saati yönetebilecek ve kendi laboratuvarınız için bir masa başı tatbikat kurabileceksiniz. Sekizinci derste her kararınızın sonrakini değiştirdiği bir tatbikat var.

? 31 Mart'taki antivirüs uyarısı sizin laboratuvarınızda üretilseydi, bugün kimin ekranına düşerdi? :: Bir ad söyleyemiyorsanız HSE ile aynı durumdasınız. Çözüm yeni yazılım değil: uyarıların gittiği bir adres, onu okuyan bir rol ve o rolün arayacağı bir numara.`,
`In 2021 Ireland's national health service, the HSE, had to shut down its IT systems across the country. The independent review described an eight-week process:

| Date | What happened? | The decision that was missed |
| 16 March | A malicious email reached a workstation | |
| 18 March | The attachment was opened, the attacker settled in | Could the user have reported it? |
| 31 March | Antivirus saw the activity but, in monitoring mode, did not block it | Who was looking at the alert? |
| 7–13 May | The security provider reported unhandled threats on more than 16 systems | Who could declare an incident? |
| 14 May, 04:00 | Conti ransomware ran | |

The reported cost of the initial response was about 53 million euros. The root finding was not technical: a fragmented, ageing infrastructure and **no single owner of cyber risk**.

The technology had done its job. What was missing was the structure that turns a signal into a decision. This module builds that structure: naming the level, knowing who decides, containing without causing biological harm, preserving evidence, notifying the right body in time and returning in a trustworthy way.

**When priorities collide, the order is fixed:**

- **1. Human safety.** In a laboratory this includes biosafety and containment.
- **2. Continuity of service.** Freezers, diagnostic service, irreplaceable samples.
- **3. Data integrity.** Correctness of results, and evidence.
- **4. Reputation.** It matters, but it comes last.

> By the end of the module :: You will be able to name the level of an incident and justify it, assign roles, run the first hour and set up a tabletop exercise for your own laboratory. Lesson eight is an exercise in which each decision changes the next.

? If the antivirus alert of 31 March were raised in your laboratory, whose screen would it reach today? :: If you cannot name someone, you are where the HSE was. The answer is not new software: it is an address that alerts go to, a role that reads them and a number that role calls.`],

['Müdahalenin güncel modeli','The current model of response',
`Uzun yıllar olay müdahalesi dört aşamalı bir döngü olarak öğretildi: hazırlık; tespit ve analiz; sınırlama, temizleme ve kurtarma; olay sonrası. NIST Nisan 2025'te yayımladığı SP 800-61 Rev. 3 ile bu rehberi yeniledi ve müdahaleyi CSF 2.0'ın fonksiyonlarına yerleştirdi.

| Bölüm | CSF 2.0 | Laboratuvarda karşılığı |
| Hazırlık | Yönetişim, Tanımlama, Koruma | Yazılı görevler, cihaz envanteri, yedek, eğitim, tedarikçi sözleşmesi |
| Müdahale | Tespit, Müdahale, Kurtarma | Uyarıyı okuma, olay ilanı, sınırlama, bildirim, geri dönüş |
| Sürekli iyileştirme | ID.IM | Her olay ve tatbikattan çıkan düzeltme, hemen hazırlığa işlenir |

**Ne değişti, neden önemli?**

- **Müdahale artık risk yönetiminin parçasıdır.** Ayrı bir ekibin raftaki planı değil, yönetimin sahiplendiği bir iştir.
- **Öğrenme en sona bırakılmaz.** Haftalar süren bir olayda ders ikinci günde de çıkarılır ve uygulanır.
- **Üçüncü taraflar işin içindedir.** Dizileyici tedarikçisi, bulut LIMS sağlayıcısı, müşteri: kimin ne yapacağı sözleşmede yazar.

**Olgunluk merdiveni.** Aynı olay, bir cihaz bilgisayarında dışarıya bağlanan şüpheli komut, üç farklı yerde üç farklı biter:

| Düzey | Elde ne var? | Sonuç |
| 1 Temel | Antivirüs uyarısı, elle ayırma, dağınık yerel kayıt | Panik ve gecikme |
| 2 Orta | Uç nokta tespiti, merkezi kayıt, prova edilmiş kılavuz | Kontrollü sınırlama |
| 3 İleri | Otomatik sınırlama, bölümlenmiş ağ, tehdit avcılığı | Dakikalar içinde etkisiz |

Çoğu laboratuvar için bir yıllık gerçekçi hedef ikinci düzeydir. Büyük bir güvenlik ekibi istemez; toplanan kayıt ve prova edilmiş kısa bir kılavuz ister.

? Kurumunuzun planı eski dört aşamalı döngüyü kullanıyor. Çöpe mi atmalı? :: Hayır. Adımlar hâlâ geçerlidir. Kategori kodlarını ekleyin, tedarikçiyi ve biyogüvenlik sorumlusunu dahil edin, iyileştirmeyi olay kapanmadan başlatın.`,
`For many years incident response was taught as a four-phase cycle: preparation; detection and analysis; containment, eradication and recovery; post-incident activity. In April 2025 NIST replaced that guide with SP 800-61 Rev. 3, which places response inside the functions of CSF 2.0.

| Part | CSF 2.0 | In a laboratory |
| Preparation | Govern, Identify, Protect | Written roles, instrument inventory, backups, training, supplier contracts |
| Response | Detect, Respond, Recover | Reading the alert, declaring, containing, notifying, returning |
| Continuous improvement | ID.IM | Corrections from every incident and exercise go straight back into preparation |

**What changed, and why does it matter?**

- **Response is now part of risk management.** It is something management owns, not a plan on a separate team's shelf.
- **Learning is not left to the end.** In an incident that lasts weeks, a lesson can be drawn and applied on day two.
- **Third parties are inside the process.** The sequencer vendor, the cloud LIMS provider, the client: the contract says who does what.

**The maturity ladder.** The same event, a suspicious command connecting out from an instrument PC, ends in three ways in three places:

| Level | What is available? | Result |
| 1 Basic | Antivirus alert, manual isolation, scattered local logs | Panic and delay |
| 2 Intermediate | Endpoint detection, central logs, a rehearsed playbook | Controlled containment |
| 3 Advanced | Automatic containment, segmented network, threat hunting | Neutralised within minutes |

For most laboratories level two is a realistic one-year goal. It does not need a large security team; it needs collected logs and a short, rehearsed playbook.

? Your institution's plan uses the old four-phase cycle. Should you throw it away? :: No. The steps are still valid. Add the category codes, bring in suppliers and the biosafety officer, and start improving before the incident is closed.`],

['Önce düzeyi adlandırın','Name the level first',
`Uyarıların çoğu olay değildir. Her uyarıya kriz derseniz ekip tükenir; krize uyarı derseniz geç kalırsınız. Dört düzeyi **ihtiyaç duymadan önce** yazın.

| Düzey | Tanım | Laboratuvar örneği | Kim bilir? |
| Olgu | Gözlemlenebilir herhangi bir oluş | LIMS'te üç hatalı oturum açma | Nöbetçi, kayıt düşer |
| Olay | Politikayı ihlal eden ya da işi tehdit eden durum | Cihaz bilgisayarında zararlı yazılım | Olay sorumlusu, BT, laboratuvar sorumlusu |
| İhlal | Verinin yetkisiz kişinin eline geçtiğinin anlaşılması | Müşteri sonuçları dışarı kopyalanmış | Ayrıca hukuk ve veri koruma |
| Kriz | İnsan güvenliğini ya da kurumun işleyişini tehdit eden durum | Muhafaza ya da soğuk zincir etkilenmiş | Ayrıca üst yönetim |

**Laboratuvara özgü yükseltme kuralı.** Muhafazaya, insan sağlığına ya da geri getirilemez numunelerin canlılığına dokunan her durum, teknik boyutu ne kadar küçük olursa olsun doğrudan en üst düzeye çıkar. Tek bir dondurucu alarm modülünün durması, on ofis bilgisayarının kilitlenmesinden önemli olabilir.

**Üç soruyla karar verin:**

- Hangi varlık etkilendi ve o varlık en değerli üç varlığımızdan biri mi?
- Yayılıyor mu, yoksa durdu mu?
- Kişisel veri, müşteri verisi ya da biyolojik materyal işin içinde mi?

**Düzey değişebilir.** Cuma öğleden sonra “olay” dediğiniz şey, akşam dışarıya veri aktarımı görülünce “ihlal” olur. Her değişikliği **saatiyle** yazın; bildirim süreleri bu saatlerden hesaplanır.

? Olay ilan etmek için kesin kanıt beklenmeli mi? :: Hayır. CSF bunu DE.AE-08'de ölçütlere bağlar: durum önceden tanımlı ölçütleri karşılıyorsa ilan edilir. Yanlış alarmı geri almak kolaydır, geç ilanı telafi etmek zordur.

Aşağıdaki sekiz durumun düzeyini seçin.`,
`Most alerts are not incidents. Call every alert a crisis and you exhaust the team; call a crisis an alert and you are late. Write down four levels **before** you need them.

| Level | Definition | Laboratory example | Who is told? |
| Event | Any observable occurrence | Three failed logins to the LIMS | Person on duty; logged |
| Incident | Violates policy or threatens operations | Malware on an instrument PC | Incident lead, IT, laboratory manager |
| Breach | It is established that data reached an unauthorised person | Client results copied out | Also legal and data protection |
| Crisis | Threatens human safety or the functioning of the institution | Containment or cold chain affected | Also senior management |

**An escalation rule specific to laboratories.** Anything that touches containment, human health or the viability of irreplaceable samples goes straight to the top level, however small it looks technically. One freezer alarm module going silent can matter more than ten locked office computers.

**Decide with three questions:**

- Which asset is affected, and is it one of our three most valuable?
- Is it spreading or has it stopped?
- Are personal data, client data or biological material involved?

**The level can change.** What you called an “incident” on Friday afternoon becomes a “breach” in the evening when an outbound data transfer is found. Write down every change **with its time**; notification periods are counted from these times.

? Should you wait for certain proof before declaring an incident? :: No. The CSF ties this to criteria in DE.AE-08: if the situation meets the criteria defined in advance, it is declared. A false alarm is easy to withdraw; a late declaration is hard to repair.

Choose the level for each of the eight situations below.`,'triyaj'],

['Kim karar verir, kim yapar?','Who decides, who acts?',
`Olay anında en pahalı cümle “ben onu sen yapıyorsun sanıyordum” cümlesidir. RACI tablosu bunu önler. Harfler: **R** uygulayan, **A** hesap veren, **C** danışılan, **I** bilgilendirilen. Tek kural: **her satırda yalnız bir A.**

| İş | Olay sorumlusu | BT | Biyogüvenlik sorumlusu | Laboratuvar sorumlusu | Hukuk ve veri koruma | İletişim |
| Olayı ilan et | A | R | C | C | I | I |
| Laboratuvar ağını ayır | A | R | C | C | I | I |
| Numune ve muhafaza kararı | C | C | A | R | I | I |
| Kanuni bildirimleri yap | A | C | I | I | R | C |
| Müşteriyi ve kamuoyunu bilgilendir | A | I | C | C | C | R |

Üçüncü satır bu tabloyu bir laboratuvar tablosu yapar: numune ve muhafaza kararında hesap veren **biyogüvenlik sorumlusudur**. BT, dondurucu odasının elektriğini ya da havalandırma denetimini kendi yetkisiyle kesemez.

**Tabloyu çalıştıran dört ayrıntı**

- **Yedek kişi.** Her A için bir vekil yazın. Olaylar izin dönemini ve hafta sonunu sever.
- **Bant dışı iletişim.** E-posta ele geçirilmiş olabilir. Basılı telefon listesi ve önceden kararlaştırılmış ayrı bir kanal gerekir.
- **Tek ses.** Dışarıya yalnız iletişim sorumlusu konuşur. Sosyal medyaya konan bir ekran fotoğrafı hem delili hem müşteriyi etkiler.
- **Kayıt tutan kişi.** Müdahale etmeyen biri, her kararı saatiyle yazar. Bu kâğıt sonra hem hukuki dayanak hem ders olur.

**Suçlamasız bildirim.** Yanlış bağlantıya tıkladığını beş dakika içinde söyleyen kişi, en değerli algılayıcınızdır. Onu cezalandırırsanız bir sonraki sessiz kalır.

Şimdi altı durumda rolü seçin. Parantezde “uygulayan” yazmıyorsa **hesap veren** aranıyor.`,
`The most expensive sentence during an incident is “I thought you were doing it”. A RACI table prevents it. The letters: **R** responsible (does it), **A** accountable, **C** consulted, **I** informed. One rule: **only one A in each row.**

| Task | Incident lead | IT | Biosafety officer | Laboratory manager | Legal and data protection | Communications |
| Declare the incident | A | R | C | C | I | I |
| Isolate the laboratory network | A | R | C | C | I | I |
| Decide on samples and containment | C | C | A | R | I | I |
| Make legal notifications | A | C | I | I | R | C |
| Inform clients and the public | A | I | C | C | C | R |

The third row makes this a laboratory table: for samples and containment the **biosafety officer** is accountable. IT cannot cut power to the freezer room or change ventilation control on its own authority.

**Four details that make the table work**

- **A deputy.** Name one for every A. Incidents like holidays and weekends.
- **Out-of-band communication.** Email may be compromised. You need a printed phone list and a separate channel agreed in advance.
- **One voice.** Only the communications lead speaks to the outside. A photo of the screen on social media affects both the evidence and the client.
- **A note-taker.** Someone who is not responding writes down every decision with its time. That sheet later serves as legal support and as a lesson.

**Blame-free reporting.** The person who tells you within five minutes that they clicked a bad link is your most valuable sensor. Punish them and the next one stays silent.

Now choose the role in six situations. Unless the brackets say “the role that acts”, look for the **accountable** one.`,'raci'],

['İlk bir saat: sınırla, zarar verme, delili koru','The first hour: contain, do no harm, keep the evidence',
`İlk saatte üç hedef birbirini çeker: yayılmayı durdurmak, biyolojik zarar vermemek, delili korumak. Doğru hamle genellikle üçünü de gözetendir.

| Hamle | Yayılma | Biyolojik risk | Delil |
| Ağ kablosunu çek, bilgisayarı açık bırak | Durur | Yok | Bellek korunur |
| Bilgisayarı yeniden başlat | Durmayabilir | Yok | Bellekteki iz silinir |
| Odanın elektriğini kes | Durur | **Dondurucu, kabin ve inkübatör durur** | Bellek silinir |
| Cihaz ağ bölümünü ayır | Durur | Uzaktan alarm da kesilir, elle ölçüm gerekir | Korunur |
| Dosyaları temizle, yeniden kur | Belirsiz | Yok | Yok olur |

> İstisna :: Fidye yazılımı dosyaları gözünüzün önünde şifrelemeye devam ediyorsa ve ağdan ayırmak yetmiyorsa, bilgisayarı kapatmak veri kaybını azaltabilir. Bu karar BT ile, biyolojik süreçlerin güvende olduğu doğrulanarak ve gerekçesi yazılarak verilir.

**Uçucudan kalıcıya.** Delil, kaybolma hızına göre toplanır (RFC 3227): önce bellek ve açık ağ bağlantıları, sonra çalışan süreçler, disk, uzak kayıtlar ve yedekler. Bunu eğitimli kişi yapar. Sizin işiniz ona dokunulmamış bir sahne bırakmaktır.

**Delil zinciri beş soruya yanıt verir:** Ne alındı? Kim aldı? Ne zaman? Nerede saklandı? Kim teslim aldı? Kopyanın özet değeri (hash) alındığında kaydedilirse sonradan değişmediği gösterilebilir. CSF'de karşılığı RS.AN-06 ve RS.AN-07'dir.

**Laboratuvar kontrol listesi**

- Ekranın ve saatin fotoğrafını çekin; hiçbir şeye tıklamayın.
- Cihaz bir deney ya da dekontaminasyon döngüsündeyse önce biyogüvenlik sorumlusuna sorun.
- Uzaktan izleme kesildiyse dondurucu sıcaklıklarını **elle ölçme çizelgesi** başlatın.
- Son bilinen doğru sonucun tarihini not edin; bu tarihten sonraki sonuçları beklemeye alın.
- Cihaz bilgisayarının saatini gerçek saatle karşılaştırıp farkı yazın.

? Cihaz bilgisayarının saati gerçek saatten 14 dakika geri. Düzeltmeli misiniz? :: Olay sırasında hayır. Farkı fotoğrafla ve notla belgeleyin. Saati değiştirmek kayıtların sırasını bozar. Kalıcı çözüm, olaydan önce bütün sistemleri aynı zaman kaynağına bağlamaktır.`,
`In the first hour three goals pull against one another: stop the spread, do no biological harm, preserve evidence. The right move usually respects all three.

| Move | Spread | Biological risk | Evidence |
| Pull the network cable, leave the PC on | Stops | None | Memory is kept |
| Restart the computer | May not stop | None | Traces in memory are lost |
| Cut power to the room | Stops | **Freezer, cabinet and incubator stop** | Memory is lost |
| Isolate the instrument network segment | Stops | Remote alarms stop too; manual checks needed | Kept |
| Clean the files, reinstall | Uncertain | None | Destroyed |

> The exception :: If ransomware is still encrypting files in front of you and disconnecting the network is not enough, switching the computer off may reduce data loss. That decision is taken with IT, after confirming that biological processes are safe, and the reason is written down.

**From volatile to permanent.** Evidence is collected in the order in which it disappears (RFC 3227): memory and open network connections first, then running processes, disk, remote logs and backups. A trained person does this. Your job is to leave them an untouched scene.

**The chain of custody answers five questions:** What was taken? By whom? When? Where was it kept? Who received it? If the hash of a copy is recorded when it is taken, you can later show that it has not changed. In the CSF this is RS.AN-06 and RS.AN-07.

**Laboratory checklist**

- Photograph the screen and the clock; click nothing.
- If the instrument is in the middle of an experiment or a decontamination cycle, ask the biosafety officer first.
- If remote monitoring is cut, start a **manual temperature log** for the freezers.
- Note the date of the last result known to be correct; hold results produced after it.
- Compare the instrument PC's clock with real time and write down the difference.

? The clock on the instrument PC is 14 minutes slow. Should you correct it? :: Not during the incident. Document the difference with a photo and a note. Changing the clock disturbs the order of the records. The lasting fix, before any incident, is to connect all systems to the same time source.`],

['Kime, ne zaman bildirilir?','Whom to notify, and when?',
`Tek bir olay birden çok saati aynı anda başlatabilir. Türkiye'deki bir üniversite laboratuvarı için başlıca muhataplar:

| Muhatap | Ne zaman? | Dayanak |
| Kurum içi: olay sorumlusu, BT, SOME varsa SOME | Hemen | Kurum prosedürü |
| Siber Güvenlik Başkanlığı | Kanun kapsamındaki kuruluş için **gecikmeksizin** | 7545 sayılı Kanun, m. 7 |
| Kişisel Verileri Koruma Kurulu | Kişisel veri ihlalinde gecikmeksizin, **en geç 72 saat** | KVKK m. 12; Kurul kararı 2019/10 |
| Etkilenen kişiler | Belirlendikten sonra makul olan en kısa sürede | Aynı karar |
| Dış müşteri ve ortak | Sözleşmede yazan süre | Hizmet ya da veri paylaşım sözleşmesi |
| Kolluk ve savcılık | Suç şüphesinde, hukuk birimiyle | TCK m. 243–245 |

**72 saat ne zaman başlar?** Veri sorumlusu ihlali öğrendiğinde. Olayın gerçekleştiği an değil, tatil sonrası ilk iş günü de değil. Öğrenme anını saatiyle yazmanız bu yüzden önemlidir. Bildirimi siz değil, kurumun yetkili birimi yapar; sizin işiniz onlara vakit bırakmaktır.

**Eksik bilgiyle bildirim yapılır.** Bütün yanıtları beklemek süreyi kaçırtır. Bilinenleri, bilinmeyenleri ve ne zaman tamamlanacağını yazın; kalanı sonra gönderilir.

**İlk bildirimde altı bilgi:** ne oldu, ne zaman öğrenildi, hangi sistem, hangi veri ve yaklaşık kaç kişi, şu ana kadar ne yapıldı, kimle iletişim kurulacak.

**Müşteriye yazarken** üç şeyi ayırın: bildiklerimiz, henüz bilmediklerimiz, sizin yapmanızı istediğimiz şey. “Verileriniz güvende” cümlesini ancak kanıtlayabiliyorsanız kurun.

> Dikkat :: Bu ders hukuki görüş değildir. 7545 sayılı Kanun'un uygulama düzenlemeleri yayımlandıkça usul ve süreler ayrıntılanabilir; 18 Kasım 2026'da görüşe açılan taslakta ilk bildirim için 12 saat öngörülüyor (15. modül). Plan yazarken güncel metni ve kurumunuzun hukuk birimini esas alın.

? Kodlanmış hasta verisi sızdı ama kod anahtarı başka bir sunucuda ve etkilenmedi. Kişisel veri ihlali var mı? :: Anahtar kurumda durduğu sürece kodlanmış veri anonim değildir; kişisel veri sayılmaya devam eder. Kararı veri koruma sorumlusu verir, siz “kodluydu” diyerek bildirimi atlamayın.`,
`One incident can start several clocks at once. The main addressees for a university laboratory in Türkiye:

| Addressee | When? | Basis |
| Internal: incident lead, IT, the SOME (incident response team) if there is one | Immediately | Institutional procedure |
| Cyber Security Presidency | **Without delay**, for organisations covered by the law | Law No. 7545, Art. 7 |
| Personal Data Protection Board | For a personal data breach without delay, **within 72 hours at the latest** | KVKK Art. 12; Board decision 2019/10 |
| Affected persons | As soon as reasonably possible once identified | Same decision |
| External client and partner | The period written in the contract | Service or data sharing agreement |
| Police and prosecutor | On suspicion of a crime, with the legal office | Turkish Penal Code Arts. 243–245 |

**When do the 72 hours start?** When the data controller learns of the breach. Not when it happened, and not on the first working day after the holiday. That is why you write down the time you learned of it. The notification is made by the institution's authorised unit, not by you; your job is to leave them time.

**You notify with incomplete information.** Waiting for every answer makes you miss the deadline. State what is known, what is not, and when the rest will follow.

**Six items for the first notification:** what happened, when it was learned, which system, which data and roughly how many people, what has been done so far, whom to contact.

**When writing to a client** separate three things: what we know, what we do not know yet, what we ask you to do. Write “your data are safe” only if you can prove it.

> Note :: This lesson is not legal advice. As the implementing regulations of Law No. 7545 are issued, procedures and periods may be specified further; the draft opened for comment on 18 November 2026 foresees 12 hours for the first notice (module 15). When you write your plan, rely on the current text and your institution's legal office.

? Coded patient data leaked, but the code key is on another server that was not affected. Is this a personal data breach? :: As long as the institution holds the key, coded data are not anonymous and are still personal data. The data protection officer decides; do not skip the report by saying “it was coded”.`],

['Geri dönüş: hizmet mi, sunucu mu?','Recovery: the service or the server?',
`Londra'da iki hastane grubuna patoloji hizmeti veren Synnovis, Haziran 2024'te fidye yazılımına uğradı. NHS England'ın Eylül ortası rakamlarına göre 10.146 poliklinik randevusu ve 1.705 planlı işlem ertelendi. Haziran 2025'te hastane, saldırının bir hastanın ölümüne katkıda bulunan etkenlerden biri olduğunu doğruladı. Bir laboratuvarın kurtarma süresi, başkasının tedavi süresidir.

**İki sayı belirleyin**

| Kavram | Soru | Laboratuvar örneği |
| RTO (kurtarma süresi hedefi) | Bu hizmet en çok ne kadar durabilir? | Tanı raporu 4 saat, arşiv erişimi 1 hafta |
| RPO (kurtarma noktası hedefi) | En çok ne kadar veriyi yeniden üretebiliriz? | Dizileme ham verisi 0, randevu çizelgesi 1 gün |

RPO laboratuvarda biyolojik bir sorudur: numune bittiyse veri yeniden üretilemez ve hedef sıfıra yaklaşır.

**Yedek bir hipotezdir, denenmiş geri yükleme kanıttır.** 3-2-1 kuralı üç kopya, iki farklı ortam, bir çevrim dışı ya da değiştirilemez kopya ister. Sonuncusu belirleyicidir, çünkü saldırgan önce erişebildiği yedeği bozar. Ayda bir rastgele tek dosya, yılda bir tam hizmet geri yükleyin.

**Güvenli geri dönüş sırası**

- **1. Giriş yolunu kapatın.** Nasıl girildiği bilinmeden geri yüklenen sistem yeniden düşer.
- **2. Temiz kurun.** Etkilenen makinenin üzerine değil, temiz kuruluma yükleyin.
- **3. Yedeği doğrulayın.** Bütünlüğünü ve saldırıdan önceki tarihe ait olduğunu denetleyin (RC.RP-03).
- **4. Bilimsel doğrulama yapın.** Yöntem dosyasını onaylı sürümle karşılaştırın, kalibrasyonu yenileyin, bilinen kontrol numunesini çalıştırın.
- **5. Kademeli açın ve izleyin.** Önce en kritik hizmet; ilk haftalarda izlemeyi sıklaştırın.
- **6. Bittiğini ilan edin.** “Normale döndük” kararının ölçütü ve sahibi yazılı olsun.

Dördüncü adım BT planlarında bulunmaz ve laboratuvarın en çok zarar göreceği yerdir. Sunucu açılmıştır ama değişmiş bir yöntem dosyası haftalarca yanlış sonuç üretebilir.

? Yedek var, ama saldırganın üç haftadır içeride olduğu anlaşıldı. Dünkü yedeği yükler misiniz? :: Doğrudan hayır. Dünkü yedek saldırganın bıraktığı erişimi de taşıyabilir. Sistemi temiz kurun; veriyi yedekten alıp denetleyin; ayar ve programları saldırı öncesine ait, doğrulanmış kaynaktan getirin.`,
`Synnovis, which provides pathology services to two hospital groups in London, was hit by ransomware in June 2024. According to NHS England figures up to mid-September, 10,146 outpatient appointments and 1,705 elective procedures were postponed. In June 2025 the hospital confirmed that the attack was one of the factors contributing to a patient's death. A laboratory's recovery time is someone else's treatment time.

**Set two numbers**

| Concept | Question | Laboratory example |
| RTO (recovery time objective) | How long can this service be down at most? | Diagnostic reports 4 hours, archive access 1 week |
| RPO (recovery point objective) | How much data can we afford to produce again? | Raw sequencing data 0, booking schedule 1 day |

In a laboratory the RPO is a biological question: if the sample is used up, the data cannot be produced again and the objective approaches zero.

**A backup is a hypothesis; a tested restore is evidence.** The 3-2-1 rule asks for three copies, two different media and one copy that is offline or immutable. The last one decides, because attackers first damage the backups they can reach. Restore one random file every month and one full service every year.

**A safe order of return**

- **1. Close the entry route.** A system restored before you know how they got in will fall again.
- **2. Build clean.** Restore to a clean installation, not on top of the affected machine.
- **3. Verify the backup.** Check its integrity and that it dates from before the attack (RC.RP-03).
- **4. Validate scientifically.** Compare the method file with the approved version, recalibrate, run a known control sample.
- **5. Reopen in stages and watch.** The most critical service first; monitor more closely in the first weeks.
- **6. Declare the end.** The criterion and the owner of “we are back to normal” should be written down.

Step four is missing from IT plans and is where a laboratory can be hurt most. The server is up, but an altered method file can produce wrong results for weeks.

? You have a backup, but it turns out the attacker had been inside for three weeks. Do you restore yesterday's copy? :: Not directly. Yesterday's backup may also carry the access the attacker left behind. Build the system clean, take the data from the backup and check them, and bring settings and programs from a verified source that predates the attack.`],

['Tatbikat: HALMER, Cuma 16.40','Exercise: HALMER, Friday 16:40',
`HALMER, Halys Üniversitesi Merkezi Araştırma Laboratuvarı, tamamen kurgusaldır. 14 personel, 9 lisansüstü öğrenci çalışır; yılda yaklaşık 4.200 numunenin üçte biri dış müşterilerdendir. İki servis firması cihazlara uzaktan bağlanır.

Siz **olay sorumlususunuz**. Sekiz karar vereceksiniz. Kararlarınız dört göstergeyi değiştirir ve **sonraki sahneleri de değiştirir**: erken bıraktığınız bir kapı akşam karşınıza çıkar.

| Gösterge | Ne ölçer? |
| Güvenlik | İnsan, muhafaza ve soğuk zincir |
| Hizmet | Laboratuvarın çalışabilirliği |
| Delil | Olayın sonradan anlaşılabilmesi |
| Yükümlülük | Kanun, sözleşme ve müşteri güveni |

İdeal yol tek değildir. Bitince kararlarınızın dökümünü ve gerekçelerini görecek, metin olarak indirebileceksiniz. Farklı bir yolu denemek için yeniden başlatın.

**Ekiple oynamak için:** Ekranı yansıtın, rolleri dağıtın (olay sorumlusu, BT, biyogüvenlik, hukuk, iletişim, kayıt tutan). Her sahnede iki dakika tartışın, sonra karar verin.`,
`HALMER, the Halys University Central Research Laboratory, is entirely fictional. It has 14 staff and 9 graduate students; about a third of its roughly 4,200 samples a year come from external clients. Two service companies connect to the instruments remotely.

You are the **incident lead**. You will take eight decisions. They change four indicators and **they change later scenes too**: a door you leave open early meets you again in the evening.

| Indicator | What does it measure? |
| Safety | People, containment and cold chain |
| Service | The laboratory's ability to work |
| Evidence | Whether the incident can be understood later |
| Obligations | Law, contracts and client trust |

There is more than one good path. At the end you see your decisions with the reasoning and can download them as text. Restart to try another route.

**To play as a team:** project the screen and share out the roles (incident lead, IT, biosafety, legal, communications, note-taker). Discuss each scene for two minutes, then decide.`,'halmer'],

['Öğrenmek ve kendi tatbikatınızı kurmak','Learning, and building your own exercise',
`Olay kapandığında iş yarıdır. Bir hafta içinde **suçlamasız** bir değerlendirme yapın. Dört soru yeter:

- Ne olmasını bekliyorduk, ne oldu?
- İlk sinyal ne zaman vardı, ne zaman fark ettik, ne zaman sınırladık?
- Hangi karar işe yaradı, hangisi yalnız şans eseri zarar vermedi?
- Hangi üç şeyi, kim, ne zamana kadar değiştirecek?

“Kim hata yaptı?” listede yoktur. “Bu hatayı yapmak neden bu kadar kolaydı?” sorusu vardır.

**Ölçün.** Tespit süresi (ilk sinyalden fark etmeye), sınırlama süresi (fark etmeden durdurmaya), kurtarma süresi (durdurmadan hizmete). Bir sonraki tatbikatta aynı süreleri karşılaştırın.

**60 dakikalık masa başı tatbikat tarifi**

| Dakika | İş |
| 0–5 | Amaç ve kural: sistemi deniyoruz, kişileri değil |
| 5–15 | Senaryo ve ilk durum bilgisi |
| 15–45 | Üç yeni bilgi (enjekte), her birinden sonra karar |
| 45–55 | Ne eksikti? Planda olmayan telefon, belirsiz yetki, bulunamayan yedek |
| 55–60 | En çok üç düzeltme, sorumlu ve tarih |

**İyi bir enjekte üç şey yapar:** bir yetkiyi sınar (“müdür yardımcısı izinde”), bir varsayımı kırar (“yedek diski aynı odadaymış”) ve biyolojik bir sonuç getirir (“3 numaralı dondurucu −62 °C'de”).

**Kimler masada?** BT, biyogüvenlik, laboratuvar sorumlusu, hukuk ya da veri koruma, iletişim ve mümkünse bir cihaz kullanan öğrenci. Çoğu zaman en önemli bilgiyi o verir.

> Başlangıç seti :: Tek sayfalık olay kartı, basılı telefon listesi, üç kısa kılavuz (fidye yazılımı, tedarikçi ihlali, veri sızıntısı), elle sıcaklık çizelgesi. Dört haftada kurulur, yılda iki kez prova edilir.

**Kaynaklar**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. Incident Response Recommendations and Considerations for Cybersecurity Risk Management. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Kent K, Chevalier S, Grance T, Dang H. Guide to Integrating Forensic Techniques into Incident Response. NIST SP 800-86; 2006. [doi:10.6028/NIST.SP.800-86](https://doi.org/10.6028/NIST.SP.800-86)
- Brezinski D, Killalea T. Guidelines for Evidence Collection and Archiving. RFC 3227; 2002. [doi:10.17487/RFC3227](https://doi.org/10.17487/RFC3227)
- Swanson M, ve ark. Contingency Planning Guide for Federal Information Systems. NIST SP 800-34r1; 2010. [doi:10.6028/NIST.SP.800-34r1](https://doi.org/10.6028/NIST.SP.800-34r1)
- Grance T, ve ark. Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities. NIST SP 800-84; 2006. [doi:10.6028/NIST.SP.800-84](https://doi.org/10.6028/NIST.SP.800-84)
- PwC. Conti cyber attack on the HSE: independent post incident review; 2021.
- NHS England (London). Update on cyber incident clinical impact in south east London; 19 Eylül 2024.
- 7545 sayılı Siber Güvenlik Kanunu, Resmî Gazete 32846, 19 Mart 2025. 6698 sayılı KVKK; Kurul kararı 2019/10. 5237 sayılı TCK, m. 243–245.`,
`When the incident is closed, half the work remains. Hold a **blame-free** review within a week. Four questions are enough:

- What did we expect to happen, and what happened?
- When was the first signal there, when did we notice, when did we contain?
- Which decision worked, and which one only did no harm by luck?
- Which three things will change, by whom and by when?

“Who made the mistake?” is not on the list. “Why was this mistake so easy to make?” is.

**Measure.** Time to detect (first signal to noticing), time to contain (noticing to stopping), time to recover (stopping to service). Compare the same times in the next exercise.

**A recipe for a 60-minute tabletop**

| Minute | Work |
| 0–5 | Aim and rule: we are testing the system, not people |
| 5–15 | Scenario and first situation report |
| 15–45 | Three new pieces of information (injects), a decision after each |
| 45–55 | What was missing? A phone number not in the plan, unclear authority, a backup nobody could find |
| 55–60 | At most three corrections, with owner and date |

**A good inject does three things:** it tests an authority (“the deputy director is on leave”), breaks an assumption (“the backup disk was in the same room”) and brings a biological consequence (“freezer 3 is at −62 °C”).

**Who is at the table?** IT, biosafety, the laboratory manager, legal or data protection, communications and, if possible, a student who uses an instrument. Often the student has the most important information.

> Starter kit :: A one-page incident card, a printed phone list, three short playbooks (ransomware, vendor breach, data leak) and a manual temperature log. Built in four weeks, rehearsed twice a year.

**Sources**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. Incident Response Recommendations and Considerations for Cybersecurity Risk Management. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Kent K, Chevalier S, Grance T, Dang H. Guide to Integrating Forensic Techniques into Incident Response. NIST SP 800-86; 2006. [doi:10.6028/NIST.SP.800-86](https://doi.org/10.6028/NIST.SP.800-86)
- Brezinski D, Killalea T. Guidelines for Evidence Collection and Archiving. RFC 3227; 2002. [doi:10.17487/RFC3227](https://doi.org/10.17487/RFC3227)
- Swanson M, et al. Contingency Planning Guide for Federal Information Systems. NIST SP 800-34r1; 2010. [doi:10.6028/NIST.SP.800-34r1](https://doi.org/10.6028/NIST.SP.800-34r1)
- Grance T, et al. Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities. NIST SP 800-84; 2006. [doi:10.6028/NIST.SP.800-84](https://doi.org/10.6028/NIST.SP.800-84)
- PwC. Conti cyber attack on the HSE: independent post incident review; 2021.
- NHS England (London). Update on cyber incident clinical impact in south east London; 19 September 2024.
- Cybersecurity Law No. 7545, Official Gazette 32846, 19 March 2025. Law No. 6698 (KVKK); Board decision 2019/10. Turkish Penal Code No. 5237, Arts. 243–245.`]
];
