/* 5. modül. Kaynak: Prof. Dr. Gökçe Merey'in Sivas 2026 varlık haritası çalışması ve çalıştay el kitabı. */
window.LESSONS.varlik = [
['Yarın sabah ne eksik olsa araştırmanız durur?','What would stop your research if it vanished tonight?',
`Otuz saniyede tek bir yanıt verin. Çoğu kişi önce en pahalı cihazı söyler, sonra vazgeçer: cihazın sigortası vardır, on yıllık numune koleksiyonunun yoktur.

**Laboratuvar varlığı**, araştırma için değer taşıyan her kaynak ya da yetenektir. Altı başlık haritayı eksiksiz kılar:

| Kategori | Örnek | En sık unutulan |
| İnsan | Araştırmacı, teknisyen | Yalnız bir kişinin bildiği iş |
| Materyal | Numune, hücre hattı, reaktif | Referans standart |
| Ekipman | Dondurucu, cihaz bilgisayarı | Sıcaklık algılayıcısı |
| Veri | Ham sonuç, analiz dosyası | Metadata, numune anahtarı |
| Bilgi | SOP, yöntem dosyası, defter | Yazılmamış “püf noktası” |
| Sistem ve tesis | Elektrik, ağ, bulut, bina otomasyonu | Lisans, bakım sözleşmesi |

**Bir şeyin üç ayrı varlığı olabilir.** Dondurucu ekipmandır; içindeki koleksiyon materyaldir; koleksiyonun kaydı veridir. Kayıt kaybolursa dondurucu çalışır, tüpler durur, ama hangisinin ne olduğu bilinmez. Birini korumak diğerlerini korumaz.

**Görünmeyen varlıklar listesi.** İkinci bir tur yapıp en az beşini ekleyin: yedekler, parola kasası, alarm telefon listesi, kalibrasyon belgeleri, SOP sürüm geçmişi, tedarikçi ilişkisi, etki alanı adı, paylaşım bağlantıları.

> Yöntem :: Ortaya “Laboratuvarımız” yazın. On dakika yalnız listeleyin, risk konuşmayın. Değerlendirmek listeyi kısaltır; önce uzasın.

? Emekli olacak teknisyenin yirmi yıllık ayar bilgisi nasıl korunur? :: Yazılı SOP tek başına yetmez. Yerine gelecek kişiyle birlikte çalıştırılır, videosu çekilir, yöntem dosyaları açıklamalarıyla arşivlenir. Bilgi varlığının yedeği ikinci bir insandır.`,
`Give one answer in thirty seconds. Most people first name the most expensive instrument, then change their mind: the instrument is insured, the ten-year sample collection is not.

A **laboratory asset** is any resource or capability of value to the research. Six headings make the map complete:

| Category | Example | Forgotten most often |
| People | Researcher, technician | The task only one person knows |
| Material | Sample, cell line, reagent | Reference standard |
| Equipment | Freezer, instrument PC | Temperature sensor |
| Data | Raw results, analysis files | Metadata, the sample key |
| Knowledge | SOP, method file, notebook | The unwritten trick |
| Systems and facilities | Power, network, cloud, building automation | Licence, maintenance contract |

**One thing can be three assets.** The freezer is equipment; the collection in it is material; the record of the collection is data. If the record is lost the freezer works and the tubes are there, but nobody knows which is which. Protecting one does not protect the others.

**The list of invisible assets.** Make a second round and add at least five: backups, password vault, alarm phone list, calibration certificates, SOP version history, vendor relationships, domain name, sharing links.

> Method :: Write “Our laboratory” in the middle. For ten minutes only list; do not discuss risk. Judging shortens the list; let it grow first.

? How do you protect a retiring technician's twenty years of know-how? :: A written SOP is not enough. Let them work alongside the successor, film the procedure and archive method files with notes. The backup of a knowledge asset is a second person.`],

['Bağımlılık: hangi okun ucunda kopar?','Dependency: where does the chain break?',
`Varlık tek başına durmaz. Listeyi haritaya çeviren şey **oklar**dır: “bu olmazsa hangisi durur?”

| Zincir | Kopabileceği sessiz halka |
| Numune → dondurucu → elektrik → jeneratör | Jeneratör yakıtı |
| Numune → alarm → ağ → telefon → nöbetçi | Ağ anahtarı ya da izindeki nöbetçi |
| Sonuç → cihaz → cihaz bilgisayarı → lisans sunucusu | Süresi biten lisans |
| Yayın → analiz → kod → kitaplık sürümü | Güncellenen paket |

**Tek nokta arızası**, çok sayıda okun girdiği ve yedeği olmayan yerdir. Onu bulmanın yolu her varlık için “en çok kaç iş buna bağlı?” diye saymaktır. Şaşırtıcı biçimde çoğu laboratuvarda bu nokta bir cihaz değil, **bir ağ anahtarı, bir hesap ya da bir kişidir.**

**Kritikliği belirleyen dört soru**

| Ölçüt | Soru |
| Etki | Kaybı işi durdurur mu, sonucu geçersiz kılar mı? |
| Yerine konma | Geri kazanılabilir mi, ne kadar sürer? |
| Bağımlılık | Kaç iş buna dayanıyor? |
| Hassasiyet | Yetkisiz erişim ya da değişiklik ne zarar verir? |

Satın alma fiyatı listede yok; bilerek yok.

**Uygulama: yalnız üçü.** Bütçe kesildi. Aşağıdaki on varlıktan üçünü koruma altına alabilirsiniz. Sonra beş olay kartı açılacak ve hangi işlerin ayakta kaldığını göreceksiniz. İlk denemede genellikle ekipman seçilir; ikinci denemede oklar okunur.`,
`An asset does not stand alone. What turns the list into a map is the **arrows**: “without this, what stops?”

| Chain | The silent link that may break |
| Sample → freezer → power → generator | Generator fuel |
| Sample → alarm → network → phone → person on duty | A network switch, or a person on leave |
| Result → instrument → instrument PC → licence server | An expired licence |
| Publication → analysis → code → library version | An updated package |

A **single point of failure** is a place with many arrows and no backup. To find it, count for each asset how many tasks depend on it. Surprisingly, in most laboratories this is not an instrument but **a network switch, an account or a person.**

**Four questions that decide criticality**

| Criterion | Question |
| Impact | Does its loss stop the work or invalidate results? |
| Replaceability | Can it be recovered, and how long does it take? |
| Dependency | How many tasks rest on it? |
| Sensitivity | What harm would unauthorised access or change cause? |

Purchase price is not on the list, on purpose.

**Exercise: only three.** The budget has been cut. You can protect three of the ten assets below. Five event cards will then open and you will see which activities survive. On the first try people usually choose equipment; on the second they read the arrows.`,'uclu'],

['Eyleme dönüşen risk cümlesi','A risk statement that leads to action',
`Prof. Merey'in çalıştayda kullandığı kalıp dört boşluktan oluşur:

> Kalıp :: **[Zayıflık] nedeniyle [olay], [varlığı] etkileyebilir ve [sonuç] doğurabilir.**

| Parça | Zayıf hâli | Güçlü hâli |
| Zayıflık | “Güvenlik yetersiz” | “Dondurucu alarmı hafta sonu kimseye gitmiyor” |
| Olay | “Sorun çıkması” | “Cumartesi gecesi elektrik kesintisi” |
| Varlık | “Laboratuvar” | “2014–2024 serum koleksiyonu” |
| Sonuç | “Kötü olur” | “İki doktora tezinin ve bir hibe raporunun verisi kaybolur” |

**Sınama:** Cümleyi okuyan kişi, size sormadan bir kontrol önerebiliyor mu? Öneremiyorsa zayıflık yeterince özgül değildir. Kontrol her zaman cümlenin **ilk** boşluğuna vurur: olayı çoğu zaman engelleyemezsiniz, zayıflığı giderebilirsiniz.

**Sık hatalar**

- **Tek kelime:** “Fidye yazılımı.” Bu bir olay, risk değil.
- **Kontrolün yokluğunu zayıflık sanmak:** “MFA olmaması nedeniyle…” Bu, çözümü baştan seçer. “Yalnız parolayla açılan uzaktan erişim nedeniyle…” daha açıktır.
- **Her şeyi içeren cümle:** Dört olayı bir araya koyarsanız kimse sahiplenmez. Her satırda tek olay.

**Üç örnek**

- Yöntem dosyasını herkes değiştirebildiği için fark edilmeyen bir düzenleme qPCR sonuçlarını etkileyebilir ve yanlış tanı raporlanabilir.
- Analiz kodunu yalnız bir kişi bildiği için o kişinin ayrılması süren üç projeyi durdurabilir.
- Paylaşım bağlantısının süresi olmadığı için eski bir ortak, güncel hasta verisini görmeye devam edebilir.

? “Çalışanlar dikkatsiz olduğu için veri sızabilir.” Neresi zayıf? :: “Dikkatsiz” ölçülemez ve düzeltilemez. Hangi iş, hangi araçla, hangi veri? “Sonuçlar kişisel e-postayla gönderildiği için…” diye yazın.`,
`The pattern Prof. Merey used at the workshop has four blanks:

> Pattern :: **Because of [vulnerability], [event] could affect [asset], resulting in [consequence].**

| Part | Weak version | Strong version |
| Vulnerability | “Poor security” | “The freezer alarm reaches nobody at weekends” |
| Event | “Something goes wrong” | “A power cut on Saturday night” |
| Asset | “The laboratory” | “The 2014–2024 serum collection” |
| Consequence | “It would be bad” | “Data for two PhD theses and a grant report are lost” |

**The test:** can someone who reads the sentence suggest a control without asking you? If not, the vulnerability is not specific enough. The control always strikes the **first** blank: you usually cannot prevent the event, but you can remove the weakness.

**Common mistakes**

- **One word:** “Ransomware.” That is an event, not a risk.
- **Taking the absence of a control for the weakness:** “Because there is no MFA…” chooses the solution in advance. “Because remote access opens with a password alone…” is clearer.
- **A sentence with everything in it:** put four events together and nobody owns it. One event per line.

**Three examples**

- Because anyone can change the method file, an unnoticed edit could affect qPCR results, resulting in a wrong diagnosis being reported.
- Because only one person knows the analysis code, their departure could stop three running projects.
- Because the sharing link has no end date, a former partner could go on seeing current patient data.

? “Because staff are careless, data could leak.” What is weak here? :: “Careless” cannot be measured or fixed. Which task, which tool, which data? Write “Because results are sent by personal email…”.`],

['Puanlamak değil, sıralamak','Ranking, not scoring',
`Olasılık × etki matrisi bir ölçüm aleti gibi görünür. Değildir. “3 × 4 = 12” ile “2 × 5 = 10” arasındaki fark gerçek bir fark olmayabilir; sayılar yalnız **sıraya koyulmuş kanılardır.**

**Öyleyse ne işe yarar?** Kanıları masaya döker. Aynı riske bir kişi “düşük”, öteki “yüksek” diyorsa biri diğerinin bilmediği bir şeyi biliyordur. Matrisin değeri o konuşmadadır.

**Ölçeği baştan tanımlayın.** Herkesin “yüksek”i farklıdır:

| Düzey | Olasılık | Etki |
| 1 Düşük | Beş yılda bir ya da daha seyrek | Bir gün gecikme |
| 2 Orta | Yılda bir | Bir deneyin tekrarı, bir haftalık iş |
| 3 Yüksek | Yılda birkaç kez | Geri getirilemeyen kayıp, hasta ya da çevre zararı |

**Matrisin görmediği üç şey**

- **Geri dönülemezlik:** Nadir ama telafisiz olay, sık ama telafi edilebilir olanla aynı puanı alabilir. Telafisiz olana ayrı bir işaret koyun.
- **Hız:** Dondurucu saatler içinde, lisans aylar içinde sorun olur.
- **Belirsizlik:** “Bilmiyoruz” bir puan değil, yapılacak iştir.

**Dört seçenek**

| Karar | Örnek | Dikkat |
| Azalt | Alarmı nöbet zincirine bağla | Kalan riski yeniden değerlendir |
| Aktar | Sigorta, bakım sözleşmesi | İtibar ve bilimsel kayıp aktarılmaz |
| Kaçın | Hassas veriyi dış araca hiç yükleme | Bazen işin kendisinden vazgeçmektir |
| Kabul et | Pahalı önlem, düşük etki | İsim, gerekçe ve tarih yazılı |

“Kabul ettik” yazılı değilse risk kabul edilmemiş, **unutulmuştur.**

? İki risk de 6 puan aldı, bütçe birine yetiyor. Nasıl seçersiniz? :: Önce geri dönülemez olanı, sonra tek kontrolle başka riskleri de azaltanı. Çok faktörlü doğrulama gibi bir önlem çoğu zaman beş satırı birden iyileştirir.`,
`The likelihood × impact matrix looks like a measuring instrument. It is not. The difference between “3 × 4 = 12” and “2 × 5 = 10” may not be real; the numbers are only **opinions put in order.**

**So what is it for?** It puts opinions on the table. If one person says “low” and another “high” for the same risk, one knows something the other does not. The value of the matrix is in that conversation.

**Define the scale first.** Everyone's “high” is different:

| Level | Likelihood | Impact |
| 1 Low | Once in five years or less | A day's delay |
| 2 Medium | Once a year | Repeating an experiment, a week's work |
| 3 High | Several times a year | Irreversible loss, harm to patients or the environment |

**Three things the matrix does not see**

- **Irreversibility:** a rare event that cannot be repaired may score the same as a frequent one that can. Mark the irreparable ones separately.
- **Speed:** a freezer becomes a problem in hours, a licence in months.
- **Uncertainty:** “we do not know” is not a score but a task.

**Four options**

| Decision | Example | Watch out |
| Reduce | Connect the alarm to a duty chain | Reassess the remaining risk |
| Transfer | Insurance, maintenance contract | Reputation and scientific loss do not transfer |
| Avoid | Never upload sensitive data to an outside tool | Sometimes it means giving up the activity |
| Accept | Costly control, low impact | Name, reason and date in writing |

If “we accepted it” is not in writing, the risk has not been accepted; it has been **forgotten.**

? Two risks both score 6 and the budget covers one. How do you choose? :: First the irreversible one, then the one whose control also reduces other risks. A measure such as multi-factor authentication often improves five rows at once.`],

['Risk kaydınızı kurun','Build your risk register',
`Şimdi kendi laboratuvarınız. Aşağıdaki kayıtta **üç satır** yeter; otuz satırlık listeyi kimse güncellemez.

**Her satır için sırayla**

- Dört boşluğu doldurun; cümle altta kendiliğinden kurulur. Yüksek sesle okuyun.
- Olasılık ve etkiyi 1–3 arasında seçin.
- Kararı seçin: azalt, aktar, kaçın, kabul et.
- **Sahip** yazın: kişi adı değil, görev adı. Kişi gider, görev kalır.
- **Tarih** yazın. Tarihsiz karar, dilek listesidir.

**İyi bir kaydın dört özelliği**

| Özellik | Sınama |
| Kısa | Bir sayfaya sığıyor mu? |
| Yaşayan | Son üç ayda bir satır değişti mi? |
| Sahipli | Her satırdaki görevli, sahibi olduğunu biliyor mu? |
| Korunan | Kayıt zayıf noktalarınızın listesidir; kimler görüyor? |

Son satır önemlidir: risk kaydı ve varlık haritası **gizli** sınıftadır. Bu sayfada yazdıklarınız yalnız kendi tarayıcınızda durur, hiçbir yere gönderilmez; dosya olarak indirebilirsiniz. Paylaşılan bir bilgisayardaysanız indirdikten sonra temizleyin.`,
`Now your own laboratory. **Three rows** are enough in the register below; nobody updates a list of thirty.

**For each row, in order**

- Fill in the four blanks; the sentence builds itself underneath. Read it aloud.
- Choose likelihood and impact from 1 to 3.
- Choose the decision: reduce, transfer, avoid, accept.
- Write the **owner**: a role, not a person's name. People leave, roles stay.
- Write a **date**. A decision without a date is a wish list.

**Four features of a good register**

| Feature | Test |
| Short | Does it fit on one page? |
| Alive | Has a row changed in the last three months? |
| Owned | Does each person named know they are the owner? |
| Protected | It lists your weak points; who can see it? |

The last row matters: the risk register and asset map are **confidential**. What you write on this page stays only in your own browser and is sent nowhere; you can download it as a file. On a shared computer, clear it after downloading.`,'riskkaydi'],

['Haritayı canlı tutmak','Keeping the map alive',
`Haritaların çoğu çizildiği gün en doğru hâlindedir. Onu yaşatan şey yıllık toplantı değil, **olağan işlere bağlanmış tetikleyicilerdir:**

| Ne olunca? | Neyi güncelle? | Kim? |
| Yeni cihaz ya da yazılım alındı | Varlık satırı, sahip, ağ bölümü | Cihaz sorumlusu |
| Biri geldi ya da ayrıldı | Hesaplar, tek kişinin bildiği işler | Laboratuvar sorumlusu |
| Yeni ortak ya da proje | Veri sınıfı, paylaşım yolu | Proje yürütücüsü |
| Ramak kala yaşandı | İlgili risk satırı | Olay sorumlusu |
| Hiçbiri olmadı | Rastgele on varlığı yerinde doğrula | Altı ayda bir, sırayla |

**NIST CSF ile bağı.** Bu modülde yaptığınız iş çerçevede “Tanımla” işlevidir: varlık yönetimi (ID.AM), risk değerlendirmesi (ID.RA) ve iyileştirme (ID.IM). 10. modüldeki profil, bu haritanın üzerine kurulur; harita yoksa profil tahmindir.

**Masada on beş dakika: stres testi.** Aylık toplantıda haritaya tek bir kart atın ve üç soru sorun: hangi varlık etkilenir, hangi zayıflık işi kötüleştirir, sonuç ne olur?

> Kart örnekleri :: Bulut hesabının parolası sızdı. · Bina ağı iki gün yok. · Analizi bilen kişi hastalandı. · Dondurucu alarmı iki haftadır kapalıymış. · Lisans sunucusu yanıt vermiyor.

> Merey'in kapanış cümlesi :: Tanımlamadığınızı koruyamazsınız. Laboratuvar bir oda değil, bir sistemdir.

**Kaynaklar**

- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- Joint Task Force. Guide for Conducting Risk Assessments, NIST SP 800-30r1; 2012. [doi:10.6028/NIST.SP.800-30r1](https://doi.org/10.6028/NIST.SP.800-30r1)
- ISO 35001:2019, Laboratuvarlar için biyorisk yönetimi.
- Bu modül Prof. Dr. Gökçe Merey'in Sivas 2026 varlık haritası çalışmasından geliştirilmiştir.`,
`Most maps are at their most accurate on the day they are drawn. What keeps them alive is not the annual meeting but **triggers tied to ordinary work:**

| When? | Update what? | Who? |
| A new instrument or program was bought | Asset row, owner, network segment | Instrument manager |
| Someone joined or left | Accounts, tasks only one person knows | Laboratory manager |
| A new partner or project | Data class, sharing route | Principal investigator |
| A near miss happened | The related risk row | Incident lead |
| None of these | Verify ten random assets on site | In turn, every six months |

**The link with NIST CSF.** What you did in this module is the “Identify” function of the framework: asset management (ID.AM), risk assessment (ID.RA) and improvement (ID.IM). The profile in module 10 is built on this map; without a map a profile is guesswork.

**Fifteen minutes at the table: a stress test.** At the monthly meeting throw one card at the map and ask three questions: which asset is affected, which weakness makes it worse, what is the consequence?

> Sample cards :: The cloud account's password leaked. · The building network is down for two days. · The person who knows the analysis is ill. · The freezer alarm turns out to have been off for two weeks. · The licence server does not answer.

> Merey's closing line :: You cannot protect what you have not identified. A laboratory is a system, not a room.

**Sources**

- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- Joint Task Force. Guide for Conducting Risk Assessments, NIST SP 800-30r1; 2012. [doi:10.6028/NIST.SP.800-30r1](https://doi.org/10.6028/NIST.SP.800-30r1)
- ISO 35001:2019, Biorisk management for laboratories.
- This module was developed from Prof. Dr. Gökçe Merey's Sivas 2026 asset mapping exercise.`]
];
window.QUIZ.varlik = [
 ['Dondurucu çalışıyor, tüpler yerinde, ama numune anahtarı dosyası kayıp. Hangi varlık yitirildi?','The freezer works and the tubes are there, but the sample key file is gone. Which asset was lost?','Veri: metadata olmadan materyal yorumlanamaz','Data: without metadata the material cannot be interpreted','Ekipman','Equipment','Hiçbiri','None','Üç varlık birbirine bağlıdır ama ayrı ayrı korunur.','The three assets are linked but protected separately.'],
 ['Tek nokta arızası nedir?','What is a single point of failure?','Çok işin bağlı olduğu ve yedeği olmayan yer','A place many tasks depend on and that has no backup','En pahalı cihaz','The most expensive instrument','En eski bilgisayar','The oldest computer','Çoğu zaman bir ağ anahtarı, bir hesap ya da bir kişidir.','Often it is a network switch, an account or a person.'],
 ['Kontrol, risk cümlesinin hangi parçasına yönelir?','At which part of the risk statement is the control aimed?','Zayıflığa','The vulnerability','Sonuca','The consequence','Varlığın adına','The name of the asset','Elektrik kesintisini önleyemezsiniz; alarmın kimseye gitmemesini giderebilirsiniz.','You cannot prevent the power cut; you can fix the alarm reaching nobody.'],
 ['Risk matrisi en çok neye yarar?','What is a risk matrix most useful for?','Farklı kanıları konuşup sıralamaya','Discussing differing views and ranking them','Riski kesin olarak ölçmeye','Measuring risk precisely','Bütçeyi gizlemeye','Hiding the budget','Sayılar sıralanmış kanılardır; 12 ile 10 arasındaki fark gerçek olmayabilir.','The numbers are ranked opinions; the gap between 12 and 10 may not be real.'],
 ['Hangi risk ayrı bir işareti hak eder?','Which risk deserves a separate mark?','Seyrek ama geri dönüşü olmayan','Rare but irreversible','Sık ve kolay düzeltilen','Frequent and easily fixed','Geçen yıl kapatılmış olan','One closed last year','Matris geri dönülemezliği göstermez.','The matrix does not show irreversibility.'],
 ['Sigorta neyi aktaramaz?','What can insurance not transfer?','Bilimsel ve itibar kaybını','Scientific loss and reputation','Cihaz bedelini','The cost of the instrument','Onarım masrafını','Repair costs','Para geri gelir, eşsiz numune gelmez.','Money comes back, a unique sample does not.'],
 ['Risk kaydında “sahip” alanına ne yazılmalı?','What belongs in the “owner” field of a risk register?','Görev adı','A role','Dış danışmanın adı','The name of an outside consultant','“Herkes”','“Everyone”','Kişi ayrılır, görev kalır; “herkes” ise kimse demektir.','People leave, roles stay; and “everyone” means nobody.'],
 ['“MFA olmaması nedeniyle…” diye başlayan cümle neden daha iyi yazılabilir?','Why could a statement starting “Because there is no MFA…” be better?','Çözümü baştan seçiyor; asıl zayıflığı anlatmıyor','It picks the solution in advance and does not describe the weakness','Çok uzun','It is too long','Kısaltma yasak','Abbreviations are not allowed','“Yalnız parolayla açılan uzaktan erişim” birden çok çözüme kapı bırakır.','“Remote access that opens with a password alone” leaves room for more than one solution.'],
 ['Varlık haritası hangi veri sınıfındadır?','Which data class does the asset map belong to?','Gizli','Confidential','Açık','Public','Sınıfsız','Unclassified','Zayıf noktalarınızın ve değerli varlıklarınızın listesidir.','It lists your weak points and your valuable assets.'],
 ['Hangisi haritayı en iyi canlı tutar?','What keeps the map alive best?','Güncellemeyi alım, işe giriş ve ayrılış gibi işlere bağlamak','Tying updates to purchases, arrivals and departures','Beş yılda bir yeniden çizmek','Redrawing it every five years','Çerçeveletip asmak','Framing it on the wall','Tetikleyici olağan işin içindeyse unutulmaz.','A trigger inside ordinary work is not forgotten.']
];
