/* Ders metinleri. Her ders: [başlık tr, başlık en, metin tr, metin en]
   Biçim: boş satır = paragraf, "- " = madde, "> Başlık :: metin" = vaka/örnek kutusu, "| a | b |" = tablo (ilk satır başlık). */
window.LESSONS = window.LESSONS || {};

LESSONS.temeller = [
['Biyogüvenlik ve biyoemniyet','Biosafety and biosecurity',
`Bu iki kavram birbirine karıştırılır ama farklı sorulara cevap verir. **Biyogüvenlik** “Çalışan, toplum ve çevre biyolojik tehlikeden nasıl korunur?” diye sorar. **Biyoemniyet** ise “Biyolojik materyal kayıp, hırsızlık ve kötüye kullanımdan nasıl korunur?” diye sorar.

| | Biyogüvenlik | Biyoemniyet |
| Amaç | İstem dışı maruziyet, kaza ve salımı önlemek | Yetkisiz erişim, kayıp ve kötüye kullanımı önlemek |
| Odak | Risk değerlendirmesi, güvenli çalışma, muhafaza, eğitim, atık | Erişim yetkisi, envanter, fiziksel güvenlik, izlenebilirlik |

Ortak zemin: risk temelli yaklaşım, yetkin personel, hesap verebilirlik ve sürekli iyileştirme.

Güvenlik yalnız bir prosedür dosyası değildir; insan sağlığını, çevreyi, sonuçların güvenilirliğini, kurumun sürekliliğini ve halk sağlığını etkileyen günlük kararların parçasıdır.`,
`The two terms are often confused but answer different questions. **Biosafety** asks how people and the environment are protected from biological hazards. **Biosecurity** asks how biological material is protected against loss, theft and misuse.

| | Biosafety | Biosecurity |
| Aim | Prevent unintended exposure, accidents and release | Prevent unauthorised access, loss and misuse |
| Focus | Risk assessment, safe work, containment, training, waste | Access rights, inventory, physical security, traceability |

Common ground: a risk-based approach, competent staff, accountability and continuous improvement.

Safety is not a procedure binder. It is part of daily decisions that affect health, the environment, the reliability of results, the institution and public health.`],
['Risk değerlendirmesi','Risk assessment',
`Doğru kontrolü seçmenin başlangıç noktası risk değerlendirmesidir. Dört adımlı bir döngüdür:

- **Tehlikeyi tanımla:** materyal, işlem, cihaz ve olası maruziyet.
- **Riski değerlendir:** olasılık × etki; kim, ne zaman, nasıl etkilenebilir?
- **Kontrolü seç:** ortadan kaldırma ya da ikame, mühendislik önlemi, idari kontrol, kişisel koruyucu ekipman.
- **İzle ve güncelle:** olay, değişiklik, denetim ve yeni bilgiden sonra gözden geçir.

Tek tip kontrol herkese uymaz. Aynı cihaz, iki farklı laboratuvarda farklı risk taşıyabilir.

> Örnek :: Numune hareketlerinin kaydedilmemesi, kayıp ya da yetkisiz kullanımı fark etmeyi zorlaştırır. Yanıt: sorumlu ataması, kayıt mutabakatı, erişim ve transfer kayıtları.`,
`Risk assessment is the starting point for choosing the right control. It is a four-step cycle:

- **Identify the hazard:** material, process, instrument and possible exposure.
- **Assess the risk:** likelihood × impact; who could be affected, when and how?
- **Choose the control:** elimination or substitution, engineering control, administrative control, personal protective equipment.
- **Monitor and update:** review after incidents, changes, audits and new knowledge.

One set of controls does not fit all. The same instrument can carry different risk in two laboratories.

> Example :: If sample movements are not recorded, loss or misuse is hard to notice. Response: assign an owner, reconcile records, keep access and transfer logs.`],
['Hata kültürü ve ramak kala','Error culture and near misses',
`Bir güvenlik sistemi, çalışanlar sorunları söyleyebildiği kadar güçlüdür. **Ramak kala** olay, zarar doğurmadan atlatılan olaydır ve en ucuz öğrenme fırsatıdır.

- Cezalandırıcı olmayan bildirim kanalı kurun.
- Kök nedeni inceleyin: “kim yaptı?” yerine “neden mümkün oldu?” diye sorun.
- Öğrenilen dersi ekiple paylaşın.

Olayı gizlemek yerine erken bildirmek riskin büyümesini önler.

> Vaka :: Yanlış taşıma ya da uygunsuz işlem personeli biyolojik materyale maruz bırakabilir. Doğru yanıt: işi durdur, prosedüre göre bildir, değerlendirme ve düzeltici faaliyet başlat.`,
`A safety system is only as strong as people’s ability to speak up. A **near miss** is an event that caused no harm, and it is the cheapest chance to learn.

- Set up a non-punitive reporting channel.
- Examine the root cause: ask “why was it possible?” instead of “who did it?”.
- Share the lesson with the team.

Reporting early rather than hiding an event keeps the risk from growing.

> Case :: Poor handling can expose staff to biological material. Right response: stop work, report according to procedure, start assessment and corrective action.`],
['Dijital laboratuvar','The digital laboratory',
`Numuneler, cihazlar, insanlar ve kararlar artık dijital bilgi akışlarıyla birbirine bağlı.

- **LIMS / LIS:** numune, iş emri, sonuç ve rapor yönetimi.
- **Cihaz entegrasyonu:** analizörlerden doğrudan ve kontrollü veri aktarımı.
- **Elektronik kayıtlar:** SOP, bakım, kalibrasyon ve kalite kayıtları.
- **Veri ve bulut:** depolama, analiz, yedekleme, arşiv.
- **Kimlik ve erişim:** kullanıcı, rol ve yetki.
- **Barkod / RFID:** numune kimliği ve hareketi.

Dijitalleşme yalnızca kâğıdı ekrana taşımak değildir. Amaç doğru verinin doğru zamanda doğru kişiye ulaşmasıdır. Kazanım hız ve izlenebilirliktir; bedeli yeni bağımlılıklar ve yeni giriş noktalarıdır: veri bütünlüğü, erişim, bağlantı, süreklilik ve gizlilik riskleri.`,
`Samples, instruments, people and decisions are now connected by digital information flows.

- **LIMS / LIS:** samples, work orders, results and reports.
- **Instrument integration:** direct, controlled data transfer from analysers.
- **Electronic records:** SOPs, maintenance, calibration and quality records.
- **Data and cloud:** storage, analysis, backup, archive.
- **Identity and access:** users, roles and permissions.
- **Barcode / RFID:** sample identity and movement.

Digitisation is more than moving paper to a screen. The aim is the right data reaching the right person in time. You gain speed and traceability; the price is new dependencies and new entry points: integrity, access, connectivity, continuity and confidentiality risks.`],
['Üç güvenlik hedefi','Three security goals',
`Siber güvenlik üç şeyi korur.

| Hedef | Soru | Laboratuvarda bozulursa |
| Gizlilik | Yalnız yetkili mi erişiyor? | Hasta, araştırma ya da ticari veri ifşa olur |
| Bütünlük | Kayıt izinsiz değişti mi? | Sonuçların güvenilirliğinden şüphe duyulur |
| Erişilebilirlik | Sistem gerektiğinde çalışıyor mu? | Analiz ve raporlama durur |

Siber olaylar yalnız bilgisayarları değil, sonuçları, hizmet sürekliliğini ve güveni de etkiler.`,
`Cybersecurity protects three things.

| Goal | Question | If it fails in a laboratory |
| Confidentiality | Do only authorised people have access? | Patient, research or commercial data is exposed |
| Integrity | Has a record changed without permission? | Results can no longer be trusted |
| Availability | Do systems work when needed? | Analysis and reporting stop |

Cyber incidents affect not only computers but results, continuity of service and trust.`],
['Siberbiyogüvenlik','Cyberbiosecurity',
`**Siberbiyogüvenlik**, siber olayların biyolojik güvenlik, araştırma bütünlüğü ve halk sağlığı üzerindeki etkilerini birlikte ele alır.

Sibergüvenlik bilgi sistemlerini, ağları ve veriyi korur. Biyolojik bağlamda ise bu sistemler numune akışına, biyolojik materyal envanterine, deney protokollerine ve laboratuvar cihazlarına bağlıdır. Bir cihazın ya da veri sisteminin bozulması yalnız bir BT sorunu değil, sonuç kalitesi ve hizmet güvenliği sorunudur.

> Araştırma bulguları :: Araştırmacılar DNA’ya kodlanmış zararlı yazılımın dizileme yazılımını bozabildiğini ve biyolojik muhafaza tesisinin negatif basınç sisteminin saldırıya uğrayabileceğini deneysel olarak gösterdi.

Alan yeni: Murch ve arkadaşları 2018’de “cyberbiosecurity”yi biyoekonomiyi korumak için doğan bir disiplin olarak tanımladı (doi:10.3389/fbioe.2018.00039).`,
`**Cyberbiosecurity** looks at the effects of cyber incidents on biological security, research integrity and public health together.

Cybersecurity protects information systems, networks and data. In a biological setting these systems are tied to sample flow, material inventories, protocols and instruments. A failing instrument or data system is not just an IT problem but a problem of result quality and service safety.

> Research findings :: Researchers have shown experimentally that malware encoded into DNA can corrupt sequencing software, and that a containment facility’s negative pressure system can be attacked.

The field is young: Murch and colleagues described cyberbiosecurity in 2018 as an emerging discipline to safeguard the bioeconomy (doi:10.3389/fbioe.2018.00039).`],
['Katmanlı savunma','Layered defence',
`Tek bir önlem yeterli değildir. Katmanlar birlikte çalışır:

| Katman | Ne yapılır? |
| Yönetişim | Politika, risk sahipliği, olay planı |
| Kimlik | Çok faktörlü doğrulama, en az yetki, hesap yaşam döngüsü |
| Ağ ve cihaz | Bölütleme, yama, güvenli yapılandırma |
| Veri | Şifreleme, denetim izi, sınıflandırma |
| Kurtarma | Ayrı yedek, test, tatbikat |

Sorumluluk paylaşılır: yönetim kaynak ve hesap verebilirlikten, biyogüvenlik sorumlusu risk ve eğitimden, BT kimlik, ağ ve yedekten, kullanıcılar prosedüre uyum ve hızlı bildirimden, tedarikçiler güvenli bakımdan sorumludur.`,
`One control is not enough. Layers work together:

| Layer | What is done |
| Governance | Policy, risk ownership, incident plan |
| Identity | Multi-factor authentication, least privilege, account life cycle |
| Network and device | Segmentation, patching, secure configuration |
| Data | Encryption, audit trail, classification |
| Recovery | Separate backup, testing, exercises |

Responsibility is shared: management for resources and accountability, the biosafety officer for risk and training, IT for identity, network and backup, users for following procedures and reporting fast, vendors for secure maintenance.`]
];

LESSONS.bilgi = [
['Neden hedefiz?','Why are we a target?',
`Biyoteknoloji ve araştırma laboratuvarları değerli şeyler üretir:

- Yayımlanmamış bilimsel bulgular
- Genomik ve klinik veri
- Özgün biyolojik materyal ve süreçler
- İlaç ve aşı geliştirme bilgisi
- Hassas uluslararası işbirlikleri
- Pahalı cihazlar ve kritik altyapı

Kendinize şunu sorun: **“Araştırma verimiz çalınsa, değiştirilse ya da erişilemez olsa ne olur?”**

Korunması gerekenler dört başlıkta toplanır: veri, araştırma bütünlüğü, biyolojik varlıklar ve laboratuvarın işleyişi.`,
`Biotechnology and research laboratories produce valuable things:

- Unpublished scientific findings
- Genomic and clinical data
- Proprietary biological materials and processes
- Drug and vaccine development information
- Sensitive international collaborations
- Costly instruments and critical infrastructure

Ask yourself: **“What would happen if our research data were stolen, altered or made unavailable?”**

What needs protection falls under four headings: data, research integrity, biological assets and laboratory operations.`],
['Bilimsel cihazlar da bilgisayardır','Instruments are computers too',
`Dizileyiciler, PCR ve qPCR sistemleri, kütle spektrometreleri, HPLC/GC, görüntüleme sistemleri, biyoreaktörler, otomatik pipetleme robotları ve ortam izleme sistemleri: hepsinin içinde bir işletim sistemi ve çoğunda ağ bağlantısı vardır.

Cihaz bilgisayarı yıllarca yamasız kalabilir, çünkü üretici yazılımı yalnız o işletim sistemi sürümünde çalışır.

Zayıf noktalar şunlardır:

- İnternete bağlı analiz cihazları
- Laboratuvar bilgisayarları, sunucular, bulut veri tabanları, yazıcılar
- Ağa bağlı pipetler ve el cihazları
- Kablosuz ortam sensörleri
- Ağa bağlı envanter tarayıcıları ve görüntüleme cihazları`,
`Sequencers, PCR and qPCR systems, mass spectrometers, HPLC/GC, imaging systems, bioreactors, liquid handlers and environmental monitors all contain an operating system, and most are networked.

An instrument computer can stay unpatched for years because the vendor software runs only on that operating system version.

Weak points include:

- Internet-connected analysers
- Laboratory computers, servers, cloud databases, printers
- Networked pipettes and handheld devices
- Wireless environmental sensors
- Networked inventory scanners and imaging devices`],
['BT ve işletim teknolojisi','IT and operational technology',
`| | Bilgi teknolojisi (BT) | İşletim teknolojisi (OT) |
| Örnek | Bilgisayar, sunucu, e-posta, veri tabanı, bulut | Dizileyici, biyoreaktör, dondurucu izleme, otomasyon, ortam kontrolü |
| Olayın etkisi | Veri ve iletişim | Deney, numune ve fiziksel işleyiş |

Bir siber olay bu yüzden yalnız veriyi değil, deneyi ve fiziksel laboratuvar işlerini de etkileyebilir.

> Örnek :: Dondurucu izleme sistemi devre dışı kalırsa alarm gelmez; hafta sonu sıcaklık yükselir ve yıllarca biriken numuneler kaybedilir.`,
`| | Information technology (IT) | Operational technology (OT) |
| Examples | PCs, servers, email, databases, cloud | Sequencers, bioreactors, freezer monitoring, automation, environmental control |
| Effect of an incident | Data and communication | Experiments, samples and physical operations |

A cyber incident can therefore affect experiments and physical laboratory work, not only data.

> Example :: If freezer monitoring is disabled no alarm arrives; the temperature rises over a weekend and years of samples are lost.`],
['Veri kritik bir varlıktır','Data is a critical asset',
`Laboratuvarın bilimsel verisi tek bir dosya değildir:

- Ham deney verisi ve işlenmiş sonuçlar
- Genom dizileri
- Klinik ve hasta bilgisi
- Numune metadata’sı
- Laboratuvar defterleri ve protokoller
- Algoritmalar ve fikri mülkiyet

Saldırganın amacı üç türdür: **para** (fidye, şantaj, veri satışı), **bilgi** (araştırma sonucu, kişisel veri, teknoloji) ya da **aksatma** (çalışmayı durdurmak). Araştırma casusluğu yayımlanmamış çalışmayı, patent öncesi fikri ve yöntemi hedefler.

İşbirliği güvenlik riski demek değildir; kötü yönetilen işbirliği zafiyet yaratabilir.`,
`Scientific data is not a single file:

- Raw experimental data and processed results
- Genomic sequences
- Clinical and patient information
- Sample metadata
- Notebooks and protocols
- Algorithms and intellectual property

Attackers want one of three things: **money** (ransom, extortion, sale), **information** (results, personal data, technology) or **disruption**. Research espionage targets unpublished work, pre-patent ideas and methods.

Collaboration is not itself a security risk; poorly managed collaboration can create one.`],
['Gerçek vaka: NotPetya','Real case: NotPetya',
`> Vaka :: 2017’de NotPetya adlı zararlı yazılım, ilaç şirketi Merck’i de vurdu; yama uygulanmamış sistemler üzerinden hızla yayıldı ve üretim ile araştırma faaliyetlerini aksattı.

Bu olaydan çıkan beş ders:

- **Yama yönetimi:** bilinen açıkları kapatın.
- **Derinlemesine savunma:** tek katmana güvenmeyin.
- **Farkındalık:** herkes uyarı işaretlerini tanısın.
- **Olay müdahalesi ve kurtarma:** plan önceden hazır ve denenmiş olsun.
- **Uluslararası işbirliği:** saldırılar sınır tanımaz.`,
`> Case :: In 2017 the NotPetya malware also hit the drug maker Merck; it spread quickly through unpatched systems and disrupted production and research.

Five lessons:

- **Patch management:** close known holes.
- **Defence in depth:** do not rely on one layer.
- **Awareness:** everyone recognises warning signs.
- **Incident response and recovery:** a plan that exists and has been exercised.
- **International cooperation:** attacks ignore borders.`],
['Temel siber hijyen','Basic cyber hygiene',
`Her laboratuvarın bugün başlayabileceği on alışkanlık:

- Çok faktörlü doğrulama
- Güçlü ve benzersiz parolalar
- Düzenli güncelleme
- Güvenli yedek
- Uç nokta koruması
- Denetimli yönetici yetkisi
- Güvenli kablosuz ve ağ erişimi
- Onaylı bulut hizmetleri
- Oltalama farkındalığı
- Cihazı kilitlemek

**Ağ bölütleme:** her cihazın her cihazla konuşması gerekmez. Cihaz bilgisayarlarını ofis ve misafir ağından ayırmak bir saldırının yayılmasını sınırlar.`,
`Ten habits any laboratory can start today:

- Multi-factor authentication
- Strong, unique passwords
- Regular updates
- Secure backups
- Endpoint protection
- Controlled administrator rights
- Secure Wi-Fi and network access
- Approved cloud services
- Phishing awareness
- Locking devices

**Network segmentation:** not every device needs to talk to every other. Separating instrument computers from office and guest networks limits how far an attack spreads.`],
['En az yetki ve yedek','Least privilege and backup',
`**En az yetki:** herkese yalnız ihtiyacı olan erişimi, yalnız ihtiyacı olan süre boyunca verin. Öğrenci, sorumlu araştırmacı, BT yöneticisi ve cihaz servisi aynı yetkiye sahip olmamalıdır.

- Role dayalı erişim
- Ayrılanın hesabını kapatma
- Düzenli erişim gözden geçirme
- Ortak parola ve ortak hesap yok

**Yedek son savunma hattınızdır.** 3-2-1 ilkesi: verinin 3 kopyası, 2 farklı ortam, 1 kopya ayrı ya da çevrimdışı.

Geri yüklemesi hiç denenmemiş bir yedek yalnızca bir varsayımdır.`,
`**Least privilege:** give each person only the access they need, only for as long as they need it. Student, principal investigator, IT administrator and instrument vendor should not have the same rights.

- Role-based access
- Deactivating accounts of people who leave
- Periodic access review
- No shared passwords or accounts

**Backup is your last line of defence.** The 3-2-1 principle: 3 copies, 2 kinds of media, 1 kept apart or offline.

A backup that has never been restored is only an assumption.`],
['Sabah senaryosu','The morning scenario',
`> Senaryo :: Sabah laboratuvara geldiniz. Birkaç bilgisayar ortak araştırma verisine erişemiyor. Bir cihaz olağandışı hata veriyor. Bir arkadaşınız dün akşam e-postayla gelen bir dosyayı açtığını söylüyor.

**İlk ne yaparsınız?**

- Etkilenen bilgisayarı ağdan ayırın (kapatmadan).
- BT’ye ve laboratuvar sorumlusuna hemen bildirin.
- Ne gördüğünüzü ve saatini not edin.

**Ne yapmazsınız?** Şüpheli dosyayı yeniden açmayın, dosyaları kendi başınıza silmeyin, fidye ödemeyi kimseye danışmadan konuşmayın, arkadaşınızı suçlamayın.

Siber güvenlik araştırma kültürünün parçası olmalı; sonradan eklenen bir iş değil. Bilim insanları, BT uzmanları ve kurum yönetimi birlikte çalışmalıdır.`,
`> Scenario :: You arrive in the morning. Several computers cannot reach shared research data. One instrument shows an unusual error. A colleague says they opened a file received by email last night.

**What do you do first?**

- Disconnect affected computers from the network (without switching them off).
- Tell IT and the laboratory lead at once.
- Note what you saw and when.

**What do you not do?** Do not reopen the file, do not delete files on your own, do not discuss paying a ransom without consulting, do not blame your colleague.

Security must be part of research culture, not an afterthought. Scientists, IT professionals and leadership have to work together.`]
];

LESSONS.varlik = [
['Varlık nedir?','What is an asset?',
`**Laboratuvar varlığı**, araştırma için değer taşıyan her kaynak ya da yetenektir. Fiziksel, dijital, insani, yöntemsel ya da ilişkisel olabilir. En değerli varlık her zaman en pahalı olan değildir.

| Kategori | Örnekler |
| İnsan | Araştırmacı, teknisyen, özel beceriler |
| Materyal | Biyolojik numune, reaktif, referans standart |
| Ekipman | Dondurucu, cihaz, bilgisayar, sensör |
| Veri | Ham sonuç, numune metadata’sı, analiz dosyaları |
| Bilgi | Protokol, SOP, defter, sorun çözme deneyimi |
| Sistem ve tesis | Elektrik, ağ, bulut, erişim, bakım |

Dondurucu ekipmandır, içindeki koleksiyon araştırma materyalidir, koleksiyonun metadata kaydı ise örnekleri yorumlamayı mümkün kılan bilgi varlığıdır. Birini korumak diğerlerini kendiliğinden korumaz.`,
`A **laboratory asset** is any resource or capability of value to the research. It can be physical, digital, human, procedural or relational. The most valuable asset is not always the most expensive.

| Category | Examples |
| People | Researchers, technicians, specialist skills |
| Materials | Biological samples, reagents, reference standards |
| Equipment | Freezers, instruments, computers, sensors |
| Data | Raw results, sample metadata, analysis files |
| Knowledge | Protocols, SOPs, notebooks, troubleshooting skill |
| Systems and facilities | Power, network, cloud, access, maintenance |

A freezer is equipment, the collection inside is research material, and the metadata record is the knowledge asset that makes the samples interpretable. Protecting one does not automatically protect the others.`],
['Görünmeyen varlıklar','Hidden assets',
`İlk listeye çoğu zaman şunlar girmez, oysa laboratuvarı durdurabilirler:

- Yedekler
- Metadata
- Parolalar ve erişim onayları
- Lisanslar ve bakım sözleşmeleri
- Sıcaklık kayıtları ve kalibrasyon belgeleri
- SOP sürüm geçmişi
- Tedarikçi ilişkileri
- Sözlü, yazılmamış bilgi

> Alıştırma :: Kâğıdın ortasına “Laboratuvarımız” yazın. Araştırmayı yürütmek için gereken her şeyi ekleyin. Sonra ikinci bir tur yapıp en az beş görünmeyen varlık daha bulun. Bu aşamada risk tartışmayın.`,
`These rarely make the first list, yet each can stop the laboratory:

- Backups
- Metadata
- Passwords and access approvals
- Licences and maintenance contracts
- Temperature logs and calibration certificates
- SOP version history
- Supplier relationships
- Tacit, unwritten knowledge

> Exercise :: Write “Our laboratory” in the centre of a page. Add everything needed to do research. Then take a second pass and add at least five hidden assets. Do not debate risk yet.`],
['Bağımlılıklar','Dependencies',
`Bir varlık hiçbir zaman tek başına değildir. Biyolojik numune → dondurucu → elektrik → alarm ve izleme zinciri buna örnektir.

Varlıklar arasına ok çizin ve sorun: **En çok ok hangisine giriyor?** O nokta tek başına arızalanırsa çok şeyi birlikte götürür.

Bir varlığı kritik yapan dört soru:

| Ölçüt | Soru |
| Araştırmaya etki | Kaybı çalışmayı durdurur mu, sonuçları geçersiz kılar mı? |
| Yerine konabilirlik | Geri kazanılabilir mi, ne kadar sürer? |
| Bağımlılık | Başka hangi iş ve varlıklar buna dayanıyor? |
| Hassasiyet | Yetkisiz erişim ya da değişiklik ne zarar verir? |

Satın alma fiyatı kritikliği tek başına belirlemez. Dondurucu yenisiyle değiştirilebilir; eşsiz numune koleksiyonu yeniden üretilemeyebilir.`,
`No asset stands alone. Sample → freezer → electricity → alarm and monitoring is one example of a chain.

Draw arrows between assets and ask: **which one has the most arrows?** If that point fails, much fails with it.

Four questions decide criticality:

| Consideration | Question |
| Research impact | Would loss stop work or invalidate results? |
| Replaceability | Can it be recovered, and how long would it take? |
| Dependencies | What else relies on it? |
| Sensitivity | What harm would unauthorised access or change cause? |

Purchase price alone does not decide criticality. A freezer can be replaced; a unique sample collection may never be recreated.`],
['Varlıktan riske','From asset to risk',
`Risk, kötü bir olaydan fazlasıdır. Dört parçası vardır:

- **Varlık:** neyi korumaya çalışıyoruz? (numune koleksiyonu)
- **Olay:** ne olabilir? (dondurucu arızası)
- **Zayıflık:** neden olabilir ya da daha kötüleşir? (izlenmeyen alarm)
- **Sonuç:** etkisi ne olur? (yıllar süren araştırmanın kaybı)

Cümle kalıbı: **[Zayıflık] nedeniyle [olay], [varlığı] etkileyebilir ve [sonuç] doğurabilir.**

> Örnek :: Dondurucu alarmları etkin biçimde izlenmediği için hafta sonu bir elektrik kesintisi yeri doldurulamaz numuneleri etkileyebilir ve yıllarca süren araştırmanın kaybına yol açabilir.

“Siber saldırı” ya da “dondurucu” gibi tek kelimelik riskler eyleme dönüşmez. Cümle aklınıza bir kontrol getirmiyorsa yeterince özgül değildir.`,
`A risk is more than a bad event. It has four parts:

- **Asset:** what are we protecting? (sample collection)
- **Event:** what could happen? (freezer failure)
- **Vulnerability:** why could it happen or get worse? (unmonitored alarm)
- **Consequence:** what is the impact? (years of research lost)

Pattern: **Because of [vulnerability], [event] could affect [asset], resulting in [consequence].**

> Example :: Because freezer alarms are not actively monitored, a weekend power cut could affect irreplaceable samples, resulting in the loss of several years of research.

One-word risks such as “cyber attack” or “freezer” lead nowhere. If the sentence suggests no control, it is not specific enough.`],
['Önceliklendirme','Prioritising',
`Risk = olasılık × etki. Her risk cümlesini düşük, orta ve yüksek düzeylerden oluşan bir matrise yerleştirin.

Bu matematiksel bir ölçüm değil, **tartışma aracıdır**. Aynı olay iki laboratuvarda farklı puan alabilir; önemli olan gerekçeyi konuşmaktır.

> Zor soru :: Bütçe kesildi. Yalnız **üç** varlığı koruyabilirsiniz. Hangileri? Seçiminizi varlık haritası, bağımlılıklar ve risk matrisiyle gerekçelendirin. Gerekçesiz cevap kabul edilmez.`,
`Risk = likelihood × impact. Place each risk statement on a matrix of low, medium and high.

It is not a measurement but a **tool for discussion**. The same event may score differently in two laboratories; what matters is talking through why.

> Hard question :: The budget is cut. You can protect only **three** assets. Which? Justify with your asset map, dependencies and matrix. No answer is accepted without a reason.`],
['Envanterden başlayın','Start with the inventory',
`**Tanımlamadığınızı koruyamazsınız.** NIST CSF 2.0’da bu iş “Tanımlama” işlevindedir (ID.AM): veri, donanım, yazılım, sistemler, tesisler, hizmetler ve insanlar.

Bu hafta yapabilecekleriniz:

- Cihaz bilgisayarlarının listesini çıkarın; her birine bir sahip yazın.
- En kritik üç veri setini ve yedeklerinin yerini kaydedin.
- Kimin hangi hesaba erişebildiğini gözden geçirin.

Laboratuvar bir oda değil, bir sistemdir.`,
`**You cannot protect what you have not identified.** In NIST CSF 2.0 this sits in the Identify function (ID.AM): data, hardware, software, systems, facilities, services and people.

This week you can:

- List instrument computers and name an owner for each.
- Record your three most critical data sets and where their backups are.
- Review who can access which account.

A laboratory is a system, not a room.`]
];
