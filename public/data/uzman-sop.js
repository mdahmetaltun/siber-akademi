/* 16. modül: politika ve SOP yazımı. Çalıştayın “Politikalar, SOP'ler ve Alıştırma 2” oturumunun konusu ve el kitabı temel alınmıştır. */
window.LESSONS.sop = [
['Politika, standart, SOP, rehber','Policy, standard, SOP, guideline',
`Kötü belge düzeni şöyle tanınır: kırk sayfalık “siber güvenlik prosedürü”, içinde hem ilke hem telefon numarası hem de menü adımları. Kimse okumaz, telefon numarası değişince hepsi eskir.

**Dört belge, dört soru**

| Belge | Sorusu | Onaylayan | Ne sıklıkta değişir? |
| Politika | **Neden ve ne?** | Üst yönetim | 2–3 yılda bir |
| Standart | **Ne kadar?** (ölçülebilir sınır) | Bilgi güvenliği, biyogüvenlik kurulu | Yılda bir |
| SOP | **Kim, hangi sırayla?** | Birim sorumlusu | İş değişince |
| Rehber | **Nasıl daha kolay?** (öneri) | Konunun uzmanı | Gerektikçe |

**Aynı konu, dört düzeyde**

- **Politika:** “Laboratuvar verisine yalnız işi gereği olanlar, kişisel hesapla erişir.”
- **Standart:** “Uzaktan erişimde MFA zorunludur. Ayrılanın hesabı aynı gün kapatılır.”
- **SOP:** “Laboratuvar sorumlusu, ayrılış formu gelince BT talep sisteminde 'hesap kapatma' kaydı açar.”
- **Rehber:** “Telefonunuzu değiştirmeden önce doğrulayıcı uygulamayı böyle taşıyın.”

**Az belge, çok kullanım.** Bir laboratuvar için başlangıç seti altı SOP'dir: hesap açma ve kapatma; cihaz bilgisayarının kullanımı; veri aktarımı ve paylaşımı; yedekleme ve geri yükleme; tedarikçi erişimi; olay bildirimi ve ilk müdahale.

**Yeni sistem kurmayın.** Kalite sisteminizde zaten belge numarası, sürüm ve onay akışı vardır. Siber SOP'ler biyogüvenlik SOP'leriyle **aynı klasörde, aynı biçimde** durursa okunur.

Aşağıdaki sekiz cümle hangi belgeye ait?`,
`You recognise a bad set of documents like this: a forty-page “cybersecurity procedure” holding principles, phone numbers and menu steps. Nobody reads it, and when a phone number changes all of it is out of date.

**Four documents, four questions**

| Document | Its question | Approved by | How often does it change? |
| Policy | **Why and what?** | Senior management | Every 2–3 years |
| Standard | **How much?** (a measurable limit) | Information security, biosafety committee | Yearly |
| SOP | **Who, in what order?** | Head of unit | When the work changes |
| Guideline | **How to make it easier?** (advice) | Subject expert | As needed |

**One subject at four levels**

- **Policy:** “Laboratory data are accessed with personal accounts, only by those who need them for their work.”
- **Standard:** “MFA is mandatory for remote access. A leaver's account is closed the same day.”
- **SOP:** “When the leaving form arrives, the laboratory manager opens an ‘account closure’ ticket in the IT system.”
- **Guideline:** “Before changing your phone, move your authenticator app like this.”

**Few documents, much use.** A starter set for a laboratory is six SOPs: opening and closing accounts; using the instrument PC; transferring and sharing data; backup and restore; vendor access; reporting an incident and first response.

**Do not build a new system.** Your quality system already has document numbers, versions and approval. Cyber SOPs are read if they sit **in the same folder, in the same format** as the biosafety SOPs.

Which document does each of the eight sentences below belong to?`,'belge'],

['Uygulanabilir bir adım nasıl yazılır?','How to write a step that can be carried out',
`İyi bir adımın sınaması basittir: **dün başlayan biri, size sormadan yapabilir mi?**

**Beş parça**

| Parça | Zayıf | Güçlü |
| Kim | “Gerekli kontroller yapılır” | “Nöbetçi teknisyen…” |
| Ne zaman | “Düzenli olarak” | “Her Cuma 16.00'dan önce” |
| Ne yapar | “Yedekler kontrol edilir” | “…yedekten rastgele bir dosyayı deneme klasörüne geri yükler ve açar” |
| Sınır | “Sorun varsa” | “Dosya açılmazsa ya da 30 dakikayı aşarsa” |
| Kanıt ve sonraki kişi | (yok) | “Kayıt formuna saati yazar, BT nöbetçisini arar” |

**Edilgen cümle sahibi gizler.** “Hesap kapatılmalıdır” cümlesinde özne yoktur; iş de yapılmaz. Etken yazın: “Laboratuvar sorumlusu hesabı kapattırır.”

**Bir adım, bir eylem.** “Bilgisayarı ağdan ayırır, BT'yi arar ve formu doldurur” üç adımdır. Baskı altında insan ilkini yapar, ötekileri atlar.

**Karar noktaları görünür olsun.** “Numune tehlikedeyse 7. adıma geçin.” Gerekirse küçük bir akış çizin.

**Ad değil görev, numara değil yer.** “Ayşe Hanım'ı arayın” altı ay sonra yanlıştır. “Nöbet çizelgesindeki BT sorumlusunu arayın (çizelge: kapının iç yüzü)” kalır.

**SOP'ye asla yazılmayacaklar:** parola, denetleyici adresi, seri numarası, alarmı kapatma kodu. Bunlar ayrı ve erişimi sınırlı yerde durur; SOP yalnız nerede olduğunu söyler.

Aşağıda altı adım var. Her birinde **en önemli eksiği** bulun.`,
`The test of a good step is simple: **can someone who started yesterday do it without asking you?**

**Five parts**

| Part | Weak | Strong |
| Who | “The necessary checks are made” | “The technician on duty…” |
| When | “Regularly” | “Every Friday before 16:00” |
| Does what | “Backups are checked” | “…restores one random file from the backup to the test folder and opens it” |
| Limit | “If there is a problem” | “If the file does not open or it takes more than 30 minutes” |
| Evidence and next person | (none) | “Writes the time on the log form and calls IT on duty” |

**The passive voice hides the owner.** “The account should be closed” has no subject, so the work is not done. Write actively: “The laboratory manager has the account closed.”

**One step, one action.** “Disconnects the computer, calls IT and fills in the form” is three steps. Under pressure people do the first and skip the rest.

**Make decision points visible.** “If samples are in danger go to step 7.” Draw a small flow chart if needed.

**A role not a name, a place not a number.** “Call Ayşe” is wrong six months later. “Call the IT person on the duty roster (roster: inside of the door)” lasts.

**Never put in an SOP:** passwords, controller addresses, serial numbers, alarm codes. They are kept separately with limited access; the SOP only says where.

Six steps follow. Find **the most important thing missing** in each.`,'adim'],

['Bir SOP’yi baştan yazalım','Let us write one SOP from the start',
`Konu: **tedarikçinin uzaktan bakımı.** Eski metin tek cümleydi: “Servis bağlantısı gerektiğinde yetkili personel tarafından sağlanır.”

**Amaç.** Tedarikçinin cihaza yalnız gerektiğinde, sınırlı sürede ve kayıtlı biçimde erişmesini sağlamak.

**Kapsam.** Uzaktan bakım yapılan bütün laboratuvar cihazları. **Kapsam dışı:** yerinde bakım (ayrı SOP).

| No | Kim | Ne yapar? | Kanıt |
| 1 | Tedarikçi mühendisi | Sözleşmedeki adresten talep gönderir: cihaz, neden, tarih, süre | Talep |
| 2 | Cihaz sorumlusu | Mühendisi **sözleşmedeki numaradan** arayıp talebi doğrular | Arama saati |
| 3 | Cihaz sorumlusu | Süren ölçüm ve bekleyen numuneyi denetler; gerekirse tarihi değiştirir | Form, 1. bölüm |
| 4 | Cihaz sorumlusu | Yöntem ve ayar dosyalarının yedeğini alır | Dosya adı |
| 5 | BT nöbetçisi | Atlama sunucusunda kişiye özel erişimi, istenen süreyle açar | Sistem kaydı |
| 6 | Cihaz sorumlusu | Bağlantı boyunca ekranın başında durur | İmza |
| 7 | Cihaz sorumlusu | Bağlantı bitince değişiklikleri mühendisten yazılı alır | Form, 2. bölüm |
| 8 | Cihaz sorumlusu | Kontrol numunesi çalıştırır; sonuç sınır içindeyse cihazı kullanıma açar | Kontrol sonucu |
| 9 | BT nöbetçisi | Erişimin kapandığını denetler | Sistem kaydı |

**Durma koşulu.** Mühendis doğrulanamıyorsa, konuşulmayan bir dosya aktarılıyorsa ya da ekranda müşteri verisi açılıyorsa **cihaz sorumlusu bağlantıyı keser** ve olay bildirim SOP'sine geçer.

**Neden işe yarar?** Tek sayfadır, her satırda bir kişi ve bir kanıt vardır, bilimsel doğrulama (8) siber adımların arasındadır, durma yetkisi en yakındaki kişidedir.

**Sıra sizde.** Sitedeki [SOP oluşturucuyu](#arac-sop) açın ve altı başlangıç SOP'sinden biri için taslak çıkarın.`,
`Subject: **remote maintenance by the vendor.** The old text was one sentence: “Service connection is provided by authorised personnel when necessary.”

**Purpose.** To let the vendor access the instrument only when needed, for a limited time and with a record.

**Scope.** All laboratory instruments maintained remotely. **Out of scope:** on-site maintenance (separate SOP).

| No | Who | Does what? | Evidence |
| 1 | Vendor engineer | Sends a request from the address in the contract: instrument, reason, date, duration | Request |
| 2 | Instrument manager | Calls the engineer on the **number in the contract** to verify the request | Time of call |
| 3 | Instrument manager | Checks running measurements and waiting samples; changes the date if needed | Form, part 1 |
| 4 | Instrument manager | Backs up method and settings files | File name |
| 5 | IT on duty | Opens personal access on the jump server for the requested time | System log |
| 6 | Instrument manager | Stays at the screen throughout the connection | Signature |
| 7 | Instrument manager | Gets the list of changes from the engineer in writing afterwards | Form, part 2 |
| 8 | Instrument manager | Runs a control sample; if within limits, releases the instrument for use | Control result |
| 9 | IT on duty | Checks that access has closed | System log |

**Stopping condition.** If the engineer cannot be verified, an unagreed file is transferred or client data are opened on screen, **the instrument manager cuts the connection** and moves to the incident reporting SOP.

**Why does it work?** It is one page, each row has one person and one piece of evidence, scientific verification (8) sits among the cyber steps, and the authority to stop is with the nearest person.

**Your turn.** Open the [SOP builder](#arac-sop) on this site and draft one of the six starter SOPs.`],

['Onaydan alışkanlığa','From approval to habit',
`İmzalanan SOP henüz yürürlükte değildir; **ilk kez kullanıldığı gün** yürürlüğe girer.

**Deneme: sessiz okuma.** SOP'yi yazan kişi susar. Konuyu bilmeyen biri adımları yüksek sesle okuyarak yapar. Her duraksama bir düzeltmedir. Yirmi dakikalık bu deneme, üç toplantıdan daha çok hata bulur.

**Yaşam döngüsü**

| Aşama | Ne yapılır? | Kim? |
| Taslak | İşi yapan kişi yazar | Teknisyen |
| Deneme | Yazmayan biri uygular | Yeni gelen |
| Gözden geçirme | BT ve biyogüvenlik çatışmaları arar | İkisi birlikte |
| Onay | Sürüm, tarih, sahip | Birim sorumlusu |
| Eğitim | Uygulatarak; imza yerine gösterme | Sahip |
| Gözden geçirme tetiği | Olay, cihaz ya da kişi değişikliği; en geç yılda bir | Sahip |
| Geri çekme | Eski sürüm her yerden toplanır | Kalite |

**Çakışmayı arayın.** Siber SOP “bilgisayarı ağdan ayırın” der, biyogüvenlik SOP'si “alarmın çalıştığını ekrandan izleyin” der. İkisi birden uygulanamıyorsa olay günü değil, bugün çözün.

**Sapma bir bilgidir.** İnsanlar SOP'den sapıyorsa önce SOP'ye bakın. Adım gereksiz, sıra yanlış ya da araç yavaş olabilir. Haklı sapma, sonraki sürümün taslağıdır.

**Uyum nasıl ölçülür?** “Okudum” imzası okumayı bile kanıtlamaz. Üç gerçek ölçüt: son beş ayrılışta hesap kaç saatte kapandı; son beş bakımda kontrol numunesi çalıştırıldı mı; rastgele seçilen kişi olay kartını nerede bulacağını biliyor mu?

? Kapıda eski sürüm asılı, sistemde yenisi var. Hangisi geçerli? :: Kâğıt üzerinde yenisi, gerçekte kapıdaki: insan gördüğünü uygular. Basılı kopyaların listesi tutulur ve yeni sürümle birlikte değiştirilir.`,
`A signed SOP is not yet in force; it takes effect **on the day it is first used.**

**A trial: silent reading.** The author stays silent. Someone who does not know the subject reads the steps aloud and carries them out. Each hesitation is a correction. This twenty-minute trial finds more errors than three meetings.

**Life cycle**

| Stage | What is done? | Who? |
| Draft | Written by the person who does the work | Technician |
| Trial | Carried out by someone who did not write it | A newcomer |
| Review | IT and biosafety look for conflicts | Both together |
| Approval | Version, date, owner | Head of unit |
| Training | By doing; showing rather than signing | Owner |
| Trigger for review | Incident, change of instrument or person; yearly at the latest | Owner |
| Withdrawal | The old version is collected everywhere | Quality |

**Look for conflicts.** The cyber SOP says “disconnect the computer from the network”, the biosafety SOP says “watch on the screen that the alarm is working”. If both cannot be done, solve it today, not on the day of the incident.

**A deviation is information.** If people deviate from the SOP, look at the SOP first. The step may be needless, the order wrong or the tool slow. A justified deviation is the draft of the next version.

**How do you measure adherence?** An “I have read it” signature does not even prove reading. Three real measures: in the last five departures, how many hours until the account was closed; was a control sample run after the last five maintenance visits; does a randomly chosen person know where the incident card is?

? The old version hangs on the door, the new one is in the system. Which is valid? :: On paper the new one, in reality the one on the door: people do what they see. Keep a list of printed copies and replace them with each new version.`],

['Olay bildirim SOP’si ve kapı kartı','The incident reporting SOP and the door card',
`Altı SOP'den yalnız birini yazacaksanız **bunu** yazın. Olay anında kimse belge aramaz; bu yüzden SOP'nin özü kapıya sığmalıdır.

**Kapı kartı**

> ŞÜPHELİ BİR DURUM VARSA :: **1. Dur:** tıklamayı, silmeyi, yeniden başlatmayı bırak. **2. Ayır:** ağ kablosunu çek ya da Wi-Fi'ı kapat; bilgisayarı kapatma. **3. Ara:** aşağıdaki sırayla. **4. Yaz:** saat, ne gördün, kimi aradın.

| Sıra | Kimi | Ne zaman? |
| 1 | Olay sorumlusu | Her zaman |
| 2 | Yedek sorumlu | İlki 10 dakikada açmazsa |
| 3 | BT / bilgi güvenliği | Her zaman |
| 4 | Biyogüvenlik sorumlusu | Numune, muhafaza ya da soğuk zincir etkilenmişse **ilk** |
| 5 | Veri koruma sorumlusu | Kişisel veri olabilecekse |

Kartta ad ve telefon bulunur; **parola, ağ adresi ve seri numarası bulunmaz.** Numaralar üç ayda bir aranarak denenir.

**Kartın arkasındaki SOP** dört karar içerir: olayın düzeyini kim adlandırır; numune için kim karar verir; dışarıya kim konuşur; iş ne zaman ve kimin onayıyla yeniden başlar? Ayrıntı 11. modüldedir.

**Bugün başlayın**

- **Bugün:** kapı kartını doldurun, asın.
- **Bu hafta:** olay bildirim SOP'sini bir sayfada yazın, yeni gelen birine deneyin.
- **Bu ay:** tedarikçi erişimi ve hesap kapatma SOP'lerini ekleyin.
- **Üç ay içinde:** altı SOP, bir tatbikat, bir gözden geçirme.

**Kaynaklar**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Grance T, ve ark. NIST SP 800-84, test ve tatbikat rehberi; 2006. [doi:10.6028/NIST.SP.800-84](https://doi.org/10.6028/NIST.SP.800-84)
- ISO 35001:2019; ISO 15189:2022.
- Kapı kartı, Siber Biyogüvenlik Çalıştayı El Kitabı'ndan (Sivas 2026, Ek C) uyarlanmıştır.`,
`If you write only one of the six SOPs, write **this one.** During an incident nobody searches for a document, so the essence of the SOP must fit on the door.

**The door card**

> IN A SUSPICIOUS SITUATION :: **1. Stop:** stop clicking, deleting, restarting. **2. Isolate:** pull the network cable or turn off Wi-Fi; do not switch the computer off. **3. Call:** in the order below. **4. Record:** time, what you saw, whom you called.

| Order | Whom | When? |
| 1 | Incident lead | Always |
| 2 | Deputy | If the first does not answer within 10 minutes |
| 3 | IT / information security | Always |
| 4 | Biosafety officer | **First** if samples, containment or cold chain are affected |
| 5 | Data protection officer | If personal data may be involved |

The card carries names and phone numbers; **no passwords, network addresses or serial numbers.** The numbers are tested by calling them every three months.

**The SOP behind the card** contains four decisions: who names the level of the incident; who decides about samples; who speaks to the outside; when, and with whose approval, does work restart? Details are in module 11.

**Start today**

- **Today:** fill in the door card and put it up.
- **This week:** write the incident reporting SOP on one page and try it with a newcomer.
- **This month:** add the vendor access and account closure SOPs.
- **Within three months:** six SOPs, one exercise, one review.

**Sources**

- Nelson A, Rekhi S, Souppaya M, Scarfone K. NIST SP 800-61r3; 2025. [doi:10.6028/NIST.SP.800-61r3](https://doi.org/10.6028/NIST.SP.800-61r3)
- Grance T, et al. NIST SP 800-84, guide to test and exercise programmes; 2006. [doi:10.6028/NIST.SP.800-84](https://doi.org/10.6028/NIST.SP.800-84)
- ISO 35001:2019; ISO 15189:2022.
- The door card is adapted from the Cyberbiosecurity Workshop Handbook (Sivas 2026, Appendix C).`]
];
window.EXPERT.push({ id: 'sop', from: ['politika'], tool: 'sop', n: 8, pass: 6,
 title: ['Politika ve SOP yazımı','Writing policies and SOPs'],
 blurb: ['Politika ile SOP’yi ayırın, eksik adımı bulun, tedarikçi bakımını baştan yazın.','Tell policy from SOP, find the missing part and rewrite vendor maintenance.'],
 q: [
 ['“Uzaktan erişimde MFA zorunludur” cümlesi hangi belgeye en uygundur?','“MFA is mandatory for remote access” fits which document best?','Standart','Standard','Rehber','Guideline','SOP adımı','An SOP step','Ölçülebilir ve zorunlu bir sınır koyuyor; kimin nasıl yapacağını söylemiyor.','It sets a measurable, mandatory limit without saying who does what.'],
 ['“Yedekler düzenli olarak kontrol edilir” cümlesinin temel sorunu?','The main problem with “backups are checked regularly”?','Kim, ne zaman ve nasıl belli değil','Who, when and how are missing','Çok uzun','It is too long','Teknik terim içeriyor','It has technical terms','Edilgen cümle sahibi, “düzenli” sözü zamanı gizler.','The passive hides the owner and “regularly” hides the time.'],
 ['SOP’ye hangisi yazılmamalıdır?','What must not be in an SOP?','Alarm kapatma kodu','The code that switches off the alarm','Sorumlu görev','The responsible role','Kayıt formunun yeri','Where the log form is','Hassas bilgi ayrı yerde durur; SOP yalnız nerede olduğunu söyler.','Sensitive details are kept separately; the SOP says only where.'],
 ['SOP’yi denemenin en öğretici yolu?','The most instructive way to test an SOP?','Yazmayan birine sessizce izleyerek uygulatmak','Have someone who did not write it carry it out while you watch in silence','Yazana okutmak','Have the author read it','E-postayla onay istemek','Ask for approval by email','Her duraksama bir düzeltmedir.','Each hesitation is a correction.'],
 ['Personel aynı adımı sürekli atlıyor. İlk bakılacak yer?','Staff keep skipping the same step. Where do you look first?','SOP’nin kendisi','The SOP itself','Personelin sicili','The staff’s records','Ceza yönetmeliği','The disciplinary rules','Gereksiz, yanlış sırada ya da yavaş bir adım olabilir.','The step may be needless, in the wrong order or slow.'],
 ['Tedarikçi bakımı SOP’sinde kontrol numunesi neden var?','Why is there a control sample in the vendor maintenance SOP?','Bağlantı kapansa da ayar değişmiş olabilir','Settings may have changed even though the connection is closed','Mühendise göstermek için','To show the engineer','Kâğıt doldurmak için','To fill in forms','Siber adım ile bilimsel doğrulama aynı akışta durur.','The cyber step and scientific verification belong in one flow.'],
 ['Kapı kartında biyogüvenlik sorumlusu ne zaman ilk aranır?','When is the biosafety officer called first on the door card?','Numune, muhafaza ya da soğuk zincir etkilendiğinde','When samples, containment or cold chain are affected','Yalnız mesai saatinde','Only in working hours','Hiçbir zaman','Never','Biyolojik karar gecikirse geri dönüşü olmayabilir.','A delayed biological decision may not be reversible.'],
 ['“Okudum” imzası neyi kanıtlar?','What does an “I have read it” signature prove?','Uygulandığını kanıtlamaz','It does not prove that it is applied','Herkesin yapabildiğini','That everyone can do it','SOP’nin doğru olduğunu','That the SOP is correct','Gerçek ölçüt davranıştır: hesap kaç saatte kapandı?','The real measure is behaviour: how many hours until the account closed?'],
 ['Siber SOP ile biyogüvenlik SOP’si çelişiyor. Ne yapılır?','The cyber SOP and the biosafety SOP conflict. What do you do?','İki sorumlu birlikte bugünden çözer','Both leads solve it together, now','Olay günü karar verilir','Decide on the day of the incident','Siber olan her zaman geçerlidir','The cyber one always wins','İnsan güvenliği ve muhafaza önceliği yazıya geçirilir.','The priority of human safety and containment is put in writing.'],
 ['“Ayşe Hanım’ı arayın” yerine ne yazılmalı?','What should replace “call Ayşe”?','“Nöbet çizelgesindeki BT sorumlusunu arayın”','“Call the IT person on the duty roster”','“İlgili kişiyi arayın”','“Call the relevant person”','“Birini arayın”','“Call someone”','Görev kalıcıdır; “ilgili kişi” ise kimse demektir.','A role lasts; “the relevant person” means nobody.']
 ] });
