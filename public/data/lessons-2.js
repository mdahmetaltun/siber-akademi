LESSONS.hirsizlik = [
['Aşı araştırması hedefteydi','Vaccine research was a target',
`> Vaka :: 16 Temmuz 2020’de İngiltere NCSC ve Kanada CSE, APT29 grubunun Kanada, ABD ve İngiltere’de COVID-19 aşısı geliştiren kuruluşları hedef aldığını duyurdu. ABD NSA atfı doğruladı; grup WellMess ve WellMail adlı özel zararlı yazılımlar kullandı.

Pandeminin en değerli bilgisi laboratuvar defterlerindeydi ve bunu bilenler yalnız bilim insanları değildi.

Çalınan şey yalnız bir dosya değildir: yayımlanmamış bir fikir, yılların emeği ve bize numune ve veri emanet edenlerin güvenidir.`,
`> Case :: On 16 July 2020 the UK NCSC and Canada’s CSE reported that the group APT29 was targeting organisations developing COVID-19 vaccines in Canada, the US and the UK. The US NSA backed the attribution; the group used custom malware called WellMess and WellMail.

The most valuable knowledge of the pandemic was in laboratory notebooks, and scientists were not the only ones who knew it.

What is stolen is not just a file: it is an unpublished idea, years of work and the trust of those who gave us samples and data.`],
['Üniversiteler neden hedef?','Why universities?',
`Dört özellik üniversiteyi cazip kılar:

- **Açıklık:** misafir ağlar, kısa süreli hesaplar, her dönem değişen öğrenciler.
- **Değer:** yayımlanmamış veri, diziler, protokoller, patent öncesi fikirler.
- **Dağınıklık:** her laboratuvar kendi BT’sini yürütür; merkezî envanter, yama ve izleme çoğu yerde yoktur.
- **Güven:** paylaşmak akademinin varsayılanıdır; saldırgan bu kültürü bir e-postayla kullanır.

Laboratuvara özgü tanıdık bir sorun: eski işletim sistemli cihaz bilgisayarı. Üretici yazılımı yalnız o sürümde çalıştığı için yıllarca yamasız kalabilir.

Saldırı yüzeyi katmanlıdır: bölge ağı → kampüs → laboratuvar → cihaz bilgisayarı → ham veri dosyası.`,
`Four features make universities attractive:

- **Openness:** guest networks, short-term accounts, students changing every term.
- **Value:** unpublished data, sequences, protocols, pre-patent ideas.
- **Scattered management:** each laboratory runs its own IT; central inventory, patching and monitoring are often missing.
- **Trust:** sharing is the academic default, and an attacker exploits it with one email.

A familiar laboratory problem: instrument computers on old operating systems. Vendor software runs only on that version, so they can stay unpatched for years.

The attack surface is layered: regional network → campus → laboratory → instrument computer → raw data file.`],
['Kim çalar?','Who steals?',
`| Aktör | Nasıl davranır? |
| Devlet destekli gruplar | Sessiz, sabırlı, hedefli; aşı, ilaç ve tarım biyoteknolojisi öncelikli |
| Fidye çeteleri | Veriyi şifreler, önce kopyalar; ödemezseniz yayımlamakla tehdit eder |
| İçeriden kişiler | Çalışan, öğrenci ya da misafir araştırmacı; zaten yetkili erişimi vardır, kapıyı kırmaz |
| Fırsatçılar | İnterneti tarayan botlar; açık bırakılmış servisi saatler içinde bulur |

Amaçları farklı, kapıları çoğu zaman aynıdır: bir parola, bir yamasız cihaz ya da kapatılmamış bir hesap. Bu yüzden savunmayı aktöre göre değil, **kapıya göre** kurarız.`,
`| Actor | Behaviour |
| State-backed groups | Quiet, patient, targeted; vaccine, drug and agricultural biotech first |
| Ransomware gangs | Encrypt data after copying it; threaten to publish if unpaid |
| Insiders | Staff, students or visitors; already have authorised access and break no door |
| Opportunists | Bots scanning the internet; find an exposed service within hours |

Their aims differ; their door is usually the same: a password, an unpatched device or a forgotten account. So we build defence around **the door**, not the actor.`],
['Dört vaka, dört ders','Four cases, four lessons',
`> UCSF, 2020 :: Fidye yazılımı tıp fakültesi sunucularını şifreledi; üniversite yaklaşık 1,14 milyon dolar ödediğini açıkladı. **Ders:** çevrimdışı ve denenmiş yedek.

> Avrupa İlaç Ajansı, 2020 :: Aşı başvurusu belgeleri çalındı; EMA sonradan bazı yazışmaların yayımlanmadan önce değiştirildiğini açıkladı. **Ders:** imzalı, sürümlü kayıt; hangi sürümün gerçek olduğunu kanıtlayabilmek.

> Ohio, 2008–2018 :: Bir hastane araştırma enstitüsü çalışanı exozom araştırmasına ait ticari sırları çaldı; 30 ay hapis cezası aldı. **Ders:** ayrılışta erişim aynı gün kapanır.

> Illumina, 2023 :: CISA, dizileme cihazlarının kontrol yazılımında en yüksek önem puanlı bir açık duyurdu. **Ders:** cihaz bilgisayarı da bir sunucudur.

Bunlar üç değere dağılır: APT29 ve Ohio gizliliği, EMA bütünlüğü, UCSF erişilebilirliği vurdu. Yamasız cihaz üçünü birden tehdit eder.`,
`> UCSF, 2020 :: Ransomware encrypted medical school servers; the university said it paid about 1.14 million dollars. **Lesson:** offline, tested backup.

> European Medicines Agency, 2020 :: Vaccine submission documents were stolen; EMA later said some correspondence had been altered before being published. **Lesson:** signed, versioned records.

> Ohio, 2008–2018 :: A researcher at a hospital research institute stole trade secrets on exosome research and was sentenced to 30 months. **Lesson:** access closes the day someone leaves.

> Illumina, 2023 :: CISA announced a maximum-severity flaw in sequencer control software. **Lesson:** an instrument computer is a server too.

They map to three values: APT29 and Ohio hit confidentiality, EMA integrity, UCSF availability. An unpatched device threatens all three.`],
['Saldırı zinciri','The attack chain',
`Bir hırsızlık beş halkada ilerler ve her halka kırılabilir.

| Halka | Ne olur? | Savunma |
| 1. Keşif | Yayınlar, personel sayfaları, açık servis taraması | Farkındalık |
| 2. İlk erişim | Oltalama, çalınmış parola, yamasız VPN | MFA ve yama |
| 3. Yerleşme | Kalıcı hesap ya da uzaktan erişim aracı | En az yetki |
| 4. Yayılma | Paylaşılan sürücüler, cihaz bilgisayarları | Ağ bölütleme |
| 5. Sızma ve etki | Veri dışarı çıkar, şifrelenir, değiştirilir | İzleme ve yedek |

Zinciri kırmak için her halkayı korumak gerekmez: **erken bir halkayı kırmak** saldırının geri kalanını durdurur.

Veri akarken fark edilebilir: gece saatlerinde büyük aktarım, tanınmayan bir bulut hesabına yükleme, ayrılmak üzere olan kullanıcının toplu indirmesi. İlk fark eden çoğu zaman laboratuvar çalışanıdır.`,
`Theft moves through five links, and each can be broken.

| Link | What happens | Defence |
| 1. Reconnaissance | Publications, staff pages, service scans | Awareness |
| 2. Initial access | Phishing, stolen password, unpatched VPN | MFA and patching |
| 3. Persistence | A lasting account or remote tool | Least privilege |
| 4. Spread | Shared drives, instrument computers | Segmentation |
| 5. Exfiltration and impact | Data leaves, is encrypted or altered | Monitoring and backup |

You need not protect every link: **breaking an early one** stops the rest.

Exfiltration can be noticed: large transfers at night, uploads to unknown cloud accounts, bulk downloads by someone about to leave. Laboratory staff often notice first.`],
['Laboratuvar için altı kontrol','Six controls for a laboratory',
`- **Oltalamaya dayanıklı MFA** (PR.AA): donanım anahtarı ya da geçiş anahtarı.
- **Envanter ve yama** (ID.AM, PR.PS): her cihaz bilgisayarı listede, sahibi belli.
- **Ağ bölütleme** (PR.IR): cihaz bilgisayarları ofis ağından ayrı.
- **En az yetki ve ayrılış** (PR.AA): ayrılan hesap aynı gün kapanır.
- **3-2-1 yedek** (PR.DS, RC.RP): geri yüklemesi denenmiş.
- **Bildirim kültürü:** bildiren suçlanmaz, teşekkür alır.

**Tedarik zinciri de bir kapıdır** (GV.SC). Servis firmasının uzaktan bakımı yalnız talep üzerine, süreli ve kayıtlı olmalı; dış müşteriyle sözleşmede güvenlik ve ihlal bildirimi maddesi bulunmalı; bulutta verinin kimin sunucusunda olduğu bilinmeli. Analiz hizmeti veriyorsanız siz de başkasının tedarik zincirisiniz.`,
`- **Phishing-resistant MFA** (PR.AA): hardware key or passkey.
- **Inventory and patching** (ID.AM, PR.PS): every instrument computer listed with an owner.
- **Segmentation** (PR.IR): instrument computers apart from the office network.
- **Least privilege and offboarding** (PR.AA): accounts close the same day.
- **3-2-1 backup** (PR.DS, RC.RP): with tested restores.
- **Reporting culture:** whoever reports is thanked, not blamed.

**The supply chain is a door too** (GV.SC). Vendor remote maintenance only on request, time-limited and logged; contracts with external clients include security and breach clauses; know whose server holds your cloud data. If you provide analyses, you are someone else’s supply chain.`],
['Türkiye’de hukuk','The law in Türkiye',
`- **7545 sayılı Siber Güvenlik Kanunu** (Resmî Gazete, 19 Mart 2025) siber güvenlik yükümlülüklerini ve olay bildirimini kanun düzeyine taşıdı.
- **KVK Kurulu 2019/10:** kişisel veri ihlali Kurul’a gecikmeksizin ve en geç **72 saat** içinde bildirilir.
- **KVKK madde 6:** sağlık ve genetik veri özel nitelikli kişisel veridir; ek önlem ve sıkı erişim gerektirir.

72 saat kısadır ve olay fark edildiğinde başlar. Kim karar verecek, kim arayacak, hangi bilgi toplanacak? Bunlar önceden yazılmalıdır.

Bu bölüm genel bilgilendirmedir, hukuki görüş değildir.`,
`- **Cybersecurity Law no. 7545** (Official Gazette, 19 March 2025) placed security obligations and incident reporting in law.
- **Data Protection Board decision 2019/10:** a personal data breach is reported without delay and within **72 hours** at the latest.
- **Article 6 of the data protection law:** health and genetic data are special categories needing extra measures.

72 hours is short and starts when the event is noticed. Who decides, who calls, what is collected? Write it down beforehand.

This is general information, not legal advice.`],
['Pazartesi sabahı','Monday morning',
`Hiçbiri bütçe istemeyen beş adım:

- Kurumsal e-posta ve hesaplarınızda MFA’yı açın.
- Laboratuvarınızdaki cihaz bilgisayarlarının listesini çıkarın.
- En kritik verinizin çevrimdışı bir kopyasını alın.
- Ayrılan öğrenci ve misafirlerin hesaplarını kapattırın.
- Şüpheli durumda kimi arayacağınızı yazıp kapıya asın.

**Üç çıkarım:** Değer hedef çeker; açıklık zayıflık değil, yönetilmesi gereken bir risktir. Kapı çoğu zaman insandır. Erken halkayı kırın.`,
`Five steps that need no budget:

- Turn on MFA for institutional email and accounts.
- List the instrument computers in your laboratory.
- Make an offline copy of your most critical data.
- Have accounts of departed students and visitors closed.
- Write down whom to call and put it on the door.

**Three takeaways:** value draws attackers; openness is a risk to manage, not a weakness. The door is usually a person. Break an early link.`]
];

LESSONS.mfa = [
['Tek eksik kontrol','One missing control',
`> Change Healthcare, 2024 :: Saldırganlar çalınmış kimlik bilgileriyle, çok faktörlü doğrulaması **olmayan** bir uzaktan erişim portalından girdi. ABD Sağlık Bakanlığı’na göre yaklaşık 192,7 milyon kişinin verisi etkilendi.

Parola çalınmıştı; ikinci faktör olsaydı tek başına yetmeyecekti.

Kanıt da aynı yönde: Microsoft araştırmacılarının 2023 çalışmasında MFA, hesabın ele geçirilme riskini %99,22, parolası daha önce sızdırılmış hesaplarda bile %98,56 azalttı (Meyer ve ark., arXiv:2305.00945). Bu tek bir kurumun verisidir; ama yön çok nettir.`,
`> Change Healthcare, 2024 :: Attackers used stolen credentials on a remote access portal that had **no** multi-factor authentication. The US health department puts the number of people affected at about 192.7 million.

The password had been stolen; with a second factor it would not have been enough.

The evidence points the same way: in a 2023 study by Microsoft researchers, MFA cut account compromise risk by 99.22%, and by 98.56% even where the password had leaked (Meyer et al., arXiv:2305.00945). It is one organisation’s data, but the direction is clear.`],
['Üç faktör türü','Three kinds of factor',
`| Faktör | Örnek | Zayıflığı |
| Bildiğiniz | Parola, PIN, güvenlik sorusu | Çalınabilir, tahmin edilebilir |
| Sahip olduğunuz | Telefon, doğrulayıcı uygulaması, güvenlik anahtarı | Fiziksel olarak sizde olmalı |
| Olduğunuz | Parmak izi, yüz | Genellikle cihazın kilidini açar |

Çok faktörlü doğrulama, **farklı türden** en az iki faktör ister. Parola artı güvenlik sorusu iki faktör değildir; ikisi de “bildiğiniz” şeydir.`,
`| Factor | Example | Weakness |
| Something you know | Password, PIN, security question | Can be stolen or guessed |
| Something you have | Phone, authenticator app, security key | Must be physically with you |
| Something you are | Fingerprint, face | Usually unlocks the device |

Multi-factor authentication needs at least two factors of **different kinds**. A password plus a security question is not two factors.`],
['Her ikinci faktör eşit değil','Not every second factor is equal',
`| Düzey | Yöntem | Neden? |
| Zayıf | SMS kodu | Numara taşıma ve oltalamaya açık |
| Orta | Uygulamadaki 6 haneli kod | Sahte sayfaya yazdırılabilir |
| İyi | Numara eşleştirmeli bildirim | Bildirim yağmuruna daha dirençli |
| Oltalamaya dayanıklı | Güvenlik anahtarı, geçiş anahtarı | Alan adına bağlı; sahte sayfada çalışmaz |

**Anahtar neden aldanmaz?** Güvenlik anahtarı kayıt sırasında sitenin alan adını öğrenir ve giriş anında yalnız o alan adı için imza atar. Tek harfi farklı sahte bir sayfa anahtardan hiçbir şey alamaz. Kullanıcı aldansa bile anahtar aldanmaz. Gizli anahtar cihazdan çıkmaz (FIDO2 / WebAuthn).`,
`| Level | Method | Why |
| Weak | SMS code | Open to number porting and phishing |
| Medium | 6-digit app code | Can be typed into a fake page |
| Good | Push with number matching | Better against prompt flooding |
| Phishing-resistant | Security key, passkey | Bound to the domain; fails on fake sites |

**Why is the key not fooled?** At registration it learns the site’s domain and later signs only for that domain. A look-alike page gets nothing. Even if the user is fooled, the key is not. The private key never leaves the device (FIDO2 / WebAuthn).`],
['Bildirim yorgunluğu','Prompt fatigue',
`> Uber, 2022 :: Bir yüklenicinin parolası çalınmıştı. Saldırgan art arda giriş onayı gönderdi, sonra WhatsApp’tan kendini BT çalışanı gibi tanıtıp “durması için bir kez onayla” dedi. Tek onay yetti.

Kural: **beklemediğiniz bir bildirimi asla onaylamayın.** Reddedin, parolanızı değiştirin, bilgi işleme bildirin. Siz giriş yapmıyorsanız, biri parolanızı biliyor demektir.

Numara eşleştirme açık olsun: ekrandaki sayıyı görmeden onay verilemez.`,
`> Uber, 2022 :: A contractor’s password had been stolen. The attacker sent repeated approval prompts, then messaged on WhatsApp posing as IT: “approve once to make it stop”. One approval was enough.

The rule: **never approve a prompt you did not expect.** Reject it, change your password, report it. If you are not signing in, someone knows your password.

Keep number matching on: approval is impossible without seeing the number.`],
['Kurulum: adım adım','Setting it up',
`**Doğrulayıcı uygulaması**

- Telefonunuza bir doğrulayıcı uygulaması kurun (kurumunuzun önerdiğini seçin).
- Telefonda ekran kilidi açık olsun; kilitsiz telefon ikinci faktörü herkese verir.

**Hesapta MFA’yı açmak**

- Hesap › Güvenlik › İki adımlı doğrulama sayfasını açın.
- “Doğrulayıcı uygulaması ekle”yi seçin; bir QR kod belirir.
- Uygulamayla QR kodu tarayın, 6 haneli kodu yazın.
- **Çıkış yapıp tekrar girin.** İkinci faktör sorulmuyorsa kurulum tamamlanmamıştır.

**Geçiş anahtarı (passkey):** telefonunuz anahtar olur; yüz ya da parmak iziyle açılır. Dizüstünde tarayıcı bir QR gösterir, telefonla onaylarsınız.`,
`**Authenticator app**

- Install an authenticator app (the one your institution recommends).
- Keep a screen lock on; an unlocked phone gives your second factor to anyone.

**Turning MFA on**

- Open Account › Security › Two-step verification.
- Choose “add authenticator app”; a QR code appears.
- Scan it and type the 6-digit code.
- **Sign out and back in.** If no second factor is asked, setup is not complete.

**Passkey:** your phone becomes the key, unlocked by face or fingerprint. On a laptop the browser shows a QR code and you approve on the phone.`],
['Kurtarma ve anahtar kuralları','Recovery and key rules',
`**Kurtarma kodları** telefonunuz kaybolursa hesaba girmenin yoludur.

- Kâğıda yazın ya da yazdırın, kilitli yerde saklayın.
- E-postanıza göndermeyin, fotoğrafını çekmeyin, masaüstüne kaydetmeyin.
- Her kod bir kez çalışır; azalınca yenileyin.
- İkinci bir yöntem ekleyin (güvenlik anahtarı ya da ikinci cihaz).

**Anahtarın yaşam döngüsü:** kaybolursa hemen bildirilir ve aynı gün hesaptan kaldırılır; kritik hesaplarda ikinci anahtar ya da yöntem bulunur; anahtar kişiye özeldir, “laboratuvarın ortak anahtarı” olmaz.

**Sık takılmalar:** kod kabul edilmiyorsa telefonun saatini otomatiğe alın; anahtar okunmuyorsa telefonun NFC alanında 2–3 saniye sabit tutun.`,
`**Recovery codes** get you in if you lose your phone.

- Write or print them and keep them locked away.
- Do not email, photograph or save them on the desktop.
- Each works once; renew when running low.
- Add a second method (security key or second device).

**Key life cycle:** a lost key is reported at once and removed the same day; critical accounts have a second key or method; a key belongs to one person, there is no shared lab key.

**Common snags:** if a code is rejected, set the phone clock to automatic; if a key is not read, hold it on the NFC area for 2–3 seconds.`],
['Reddet ve bildir: üç senaryo','Reject and report: three scenarios',
`> Gece 02:10 :: Telefonunuza giriş onayı geliyor; bilgisayar başında değilsiniz. **Doğru:** reddet, parolayı değiştir, BT’ye bildir.

> Telefon :: “BT’den arıyoruz, ekrandaki kodu okur musunuz?” **Doğru:** kodu söyleme, kapat, bilinen numaradan geri ara.

> E-posta :: “giris-kurum.edu-tr.com” adresine yönlendiren “parolanızın süresi doldu” mesajı. **Doğru:** tıklama ve bildir. Güvenlik anahtarı bu alan adına zaten imza atmaz.`,
`> 02:10 at night :: A sign-in prompt arrives and you are not at a computer. **Right:** reject, change the password, tell IT.

> Phone :: “This is IT, can you read me the code on your screen?” **Right:** share no code, hang up, call back on the known number.

> Email :: A “password expired” message pointing to “login-university.edu-x.com”. **Right:** do not click, report. A security key will not sign for that domain anyway.`]
];

LESSONS.isbirligi = [
['Bilim uluslararasıdır','Science is international',
`Fikirler, ortaklar, veri ve numuneler, çıktılar: araştırma sınır tanımaz. Güven ise yapı ister.

**Araştırma güvenliği** insanları, fikri mülkiyeti, hassas araştırmayı, veriyi ve altyapıyı **korurken** meşru, etik ve karşılıklı yarar sağlayan uluslararası ortaklıkları **mümkün kılar**. Akademik özgürlüğün yerine geçmez.

Açık bilim ile sorumlu koruma arasındaki yol: varsayılan açık → hassasiyeti değerlendir → erişimi denetle → sorumlu paylaş. Her veri ya da protokol hassas değildir; karar kanıta dayalı ve ölçülü olmalıdır.`,
`Ideas, partners, data and samples, outputs: research crosses borders. Trust needs structure.

**Research security** protects people, intellectual property, sensitive research, data and infrastructure **while enabling** legitimate, ethical and mutually beneficial international partnerships. It is not a substitute for academic freedom.

The path between open science and safeguards: open by default → assess sensitivity → control access → share responsibly. Not every data set or protocol is sensitive; decisions should be evidence-based and proportionate.`],
['Birleşik Krallık’ta kim ne yapar?','Who does what in the UK?',
`| Kurum | Rol |
| UKRI | Fon sağlayıcı beklentileri: yönetişim, durum tespiti, riske dayalı karar |
| NPSA ve NCSC | “Trusted Research” rehberi, koruyucu güvenlik, siber dayanıklılık |
| Üniversiteler | Araştırma ofisi, hukuk, etik, BT, veri koruma, ihracat kontrolü desteği |

“Trusted Research” zihniyeti dört adımdır: araştırmanı tanı → ortağını tanı → yükümlülüklerini tanı → azalt ve izle.

Karmaşık hukuki yargıları tek başınıza vermeye çalışmayın; kurumsal değerlendirmeyi kullanın.`,
`| Body | Role |
| UKRI | Funder expectations: governance, due diligence, risk-informed decisions |
| NPSA and NCSC | “Trusted Research” guidance, protective security, cyber resilience |
| Universities | Research office, legal, ethics, IT, data protection, export control |

The Trusted Research mindset has four steps: know your research → know your partner → know your obligations → mitigate and monitor.

Do not try to make complex legal judgements alone; use institutional review.`],
['Anlaşmadan önce sorun','Ask before you agree',
`Durum tespiti (due diligence) soruları:

- Yasal ortak kim ve işi nihayetinde kim finanse ediyor?
- Araştırmanın ve çıktılarının kullanım amacı ne?
- Veriye, tesise, numuneye ve yönteme kim erişebilecek?
- Çıkar çatışması, kısıtlama ya da sözleşme yükümlülüğü var mı?

Basit bir risk ayrımı (eğitim amaçlı, resmî bir puanlama değil):

| Düzey | Örnek |
| Düşük | Kamuya açık veri, yerleşik ortak |
| Orta | Yayımlanmamış veri, dış erişim |
| Yüksek | Kısıtlı hasta verisi, belirsiz kullanım amacı |

Korunan üç şey: **veri** (kişisel bilgi, yayımlanmamış veri setleri), **bilgi birikimi** (yöntem, kod, tasarım, prototip) ve **insanlar** (araştırmacılar, misafirler, akademik özgürlük).`,
`Due diligence questions:

- Who is the legal partner and who ultimately funds the work?
- What is the intended use of the research and its outputs?
- Who can access data, facilities, samples and methods?
- Are there conflicts, restrictions or contractual obligations?

A simple distinction (for teaching, not an official score):

| Level | Example |
| Low | Public data, established partner |
| Medium | Unpublished data, external access |
| High | Restricted patient data, unclear end use |

Three things are protected: **data** (personal information, unpublished sets), **know-how** (methods, code, designs, prototypes) and **people** (researchers, visitors, academic freedom).`],
['Veri paylaşımı','Sharing data',
`Veri paylaşmak yalnız dosya göndermek değildir:

**Sınıflandır → onay al → en aza indir → güvenli aktar → kaydet.**

**Takma adlandırma anonimleştirme değildir.** Kimlik bir anahtarla yeniden bağlanabiliyorsa veri kişisel veri olmayı sürdürebilir; tıbbi veri ek önlem ister.

> Örnek akış :: Sınır ötesi bir nörobilim işbirliği: klinik ortak → etik onay ve onam → anlaşmalar → güvenli analiz → yayın. Kimliği belirlenebilir hasta verisi, kimliksizleştirilmiş veri ve biyolojik numune birbirinden ayrı ele alınır.`,
`Sharing data is not just sending a file:

**Classify → approve → minimise → transfer securely → record.**

**Pseudonymisation is not anonymisation.** If identity can be re-linked with a key, data may remain personal data; medical data needs extra safeguards.

> Example flow :: A cross-border neuroscience collaboration: clinical partner → ethics and consent → agreements → secure analysis → publication. Identifiable patient data, de-identified data and biological samples are handled separately.`],
['Fikri mülkiyet ve yayın','IP and publication',
`Sahipliği **proje başlamadan** konuşun:

- Önceden var olan (arka plan) fikri mülkiyet ile projede üretilen ayrımı
- Yazarlık, yayın öncesi gözden geçirme ve makul gecikme süreleri
- Materyal transfer (MTA) ve veri paylaşım (DSA) anlaşmaları
- Gizlilik, patent ve teknoloji transferi

**Çift kullanım:** aynı bilgi biyomedikal tanı, görüntüleme ya da yapay zekâ için yararlı olabileceği gibi gözetim, yetkisiz erişim ya da zararlı uygulama için de kullanılabilir. Çift kullanım potansiyeli **değerlendirme** ister; araştırmayı kendiliğinden yasaklamaz.`,
`Discuss ownership **before the project starts**:

- Background IP versus IP generated in the project
- Authorship, pre-publication review and legitimate delays
- Material transfer (MTA) and data sharing (DSA) agreements
- Confidentiality, patents and technology transfer

**Dual use:** knowledge useful for diagnostics, imaging or AI can also serve surveillance, unauthorised access or harm. Dual-use potential calls for **assessment**; it does not automatically ban research.`],
['Hukuki çerçeve ve misafirler','Legal frame and visitors',
`Farklı kurallar farklı sorulara cevap verir ve birbirinin yerine geçmez: kişisel veri koruması (UK GDPR), ihracat kontrolü (belirli mal, yazılım ve teknoloji için lisans gerekebilir), ATAS ve yaptırımlar.

**Misafir araştırmacı erişimi bir araştırma kararıdır:** rolü tanımla → onayları kontrol et → erişim ver → gözetim yap → **erişimi kapat**. Kısa ziyaretler de kurumsal kayıt ve izin gerektirir.

Her gün uygulanacak beş önlem:

- Kurumsal hesap ve çok faktörlü doğrulama
- Beklenmedik dosya, parola ya da erişim isteklerini doğrulama
- Onaylı depolama, paylaşım ve şifreleme araçları
- Erişimi ihtiyacı olanla sınırlama
- Şüpheli olayı hemen bildirme`,
`Different rules answer different questions and do not replace each other: data protection (UK GDPR), export controls (some goods, software and technology need licences), ATAS and sanctions.

**Visitor access is a research decision:** define the role → check approvals → provision access → supervise → **close access**. Short visits also need registration and permission.

Five everyday safeguards:

- Institutional accounts with multi-factor authentication
- Verify unexpected requests for files, passwords or access
- Approved storage, sharing and encryption tools
- Access only for those who need it
- Report suspected incidents promptly`],
['Vaka: acele isteyen ortak','Case: the urgent partner',
`> Vaka :: Yeni bir yurt dışı ortak, ham ve yayımlanmamış hasta verisini **bu gece** e-postayla gönderirseniz ortak yazarlık öneriyor.

**Seçenek A:** fırsatı kaçırmamak için hemen göndermek.
**Seçenek B:** yetki, onam, anlaşma ve güvenli aktarım yolunu kontrol etmek.

Doğru yol: **dur → isteği doğrula → araştırma ofisine danış → güvenceleri kararlaştır → belgele.** Amaç işbirliğini engellemek değil, uygun bir yoldan mümkün kılmaktır.

**Öğrenci kontrol listesi:** araştırma varlıklarını ve hassasiyetini bil; ortağı, fonu ve amacı doğrula; etik, veri, fikri mülkiyet gerekliliklerini teyit et; onaylı platform kullan; kapsam, ortak ya da erişim değişirse yeniden değerlendir.`,
`> Case :: A new overseas partner offers co-authorship if you email raw, unpublished patient data **tonight**.

**Option A:** send at once so as not to miss out.
**Option B:** check authority, consent, agreement and a secure route.

The right path: **pause → verify the request → consult the research office → agree safeguards → document.** The goal is not to block collaboration but to make it possible the right way.

**Student checklist:** know your research assets and their sensitivity; verify partner, funding and intent; confirm ethics, data and IP requirements; use approved platforms; reassess if scope, partner or access changes.`]
];
