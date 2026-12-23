/* Derinleşme dersleri (1). Ek biçim: "? soru :: cevap" = açılır cevap, "!video ad|açıklama" = film. */
const add = (id, ...l) => LESSONS[id].push(...l);

add('temeller',
['Uygulama: bir risk değerlendirmesi','Worked example: a risk assessment',
`Bir moleküler biyoloji laboratuvarını ele alalım: qPCR cihazının bilgisayarı sonuçları ağdaki ortak klasöre yazıyor; klasöre herkes tek bir hesapla giriyor.

**1. Tehlikeyi tanımla.** Sonuç dosyası silinebilir ya da değiştirilebilir; kimin yaptığı bilinemez.

**2. Riski değerlendir.** Olasılık yüksek (ortak hesap, çok kullanıcı), etki yüksek (yanlış sonuç raporlanabilir).

**3. Kontrolü seç.** En güçlüden zayıfa doğru düşünün:

| Kontrol türü | Bu örnekte |
| Ortadan kaldırma | Ortak hesabı kapatmak |
| Mühendislik | Kişisel hesap, yalnız ekleme izni, sürüm geçmişi |
| İdari | Kim, ne zaman siler kuralı; aylık erişim gözden geçirme |
| Farkındalık | Kullanıcılara kısa eğitim |

**4. İzle.** Üç ay sonra kayıtlara bakın: ortak hesap gerçekten kullanılmıyor mu?

> Kalan risk :: Hiçbir kontrol riski sıfırlamaz. Geriye kalanı kimin, hangi gerekçeyle kabul ettiği yazılı olmalıdır.`,
`Take a molecular biology laboratory: the qPCR computer writes results to a shared network folder that everyone opens with one account.

**1. Identify the hazard.** A result file can be deleted or changed, and nobody can tell by whom.

**2. Assess the risk.** Likelihood high (shared account, many users), impact high (a wrong result may be reported).

**3. Choose controls**, strongest first:

| Control type | Here |
| Elimination | Close the shared account |
| Engineering | Personal accounts, append-only rights, version history |
| Administrative | A rule on who may delete; monthly access review |
| Awareness | A short briefing for users |

**4. Monitor.** After three months check the logs: is the shared account really unused?

> Residual risk :: No control removes all risk. Who accepts what remains, and why, should be written down.`],
['Standartlar ve çerçeveler','Standards and frameworks',
`Biyorisk ve bilgi güvenliği tek bir belgede toplanmaz. Hangisinin ne için olduğunu bilmek işinizi kolaylaştırır.

| Belge | Ne için? |
| WHO Laboratory Biosafety Manual, 4. baskı (2020) | Risk temelli biyogüvenlik |
| ISO 35001:2019 | Laboratuvar biyorisk yönetim sistemi |
| ISO 15189:2022 | Tıbbi laboratuvarlarda kalite ve yetkinlik |
| ISO/IEC 27001 | Bilgi güvenliği yönetim sistemi |
| NIST CSF 2.0 (2024) | Siber risk sonuçları ve profil; doi:10.6028/NIST.CSWP.29 |

NIST CSF 2.0 altı işlevden oluşur: **Yönet, Tanımla, Koru, Tespit Et, Müdahale Et, Kurtar.** Bir sertifikasyon değildir; bulunduğunuz yeri ve gitmek istediğiniz yeri tarif etmenin ortak dilidir.

Yeni bir sistem kurmak yerine, var olan kalite ve biyogüvenlik süreçlerinize siber soruları ekleyin.`,
`Biorisk and information security are not in one document. Knowing what each is for helps.

| Document | For what? |
| WHO Laboratory Biosafety Manual, 4th ed. (2020) | Risk-based biosafety |
| ISO 35001:2019 | Laboratory biorisk management system |
| ISO 15189:2022 | Quality and competence in medical laboratories |
| ISO/IEC 27001 | Information security management system |
| NIST CSF 2.0 (2024) | Cyber risk outcomes and profiles; doi:10.6028/NIST.CSWP.29 |

NIST CSF 2.0 has six functions: **Govern, Identify, Protect, Detect, Respond, Recover.** It is not a certification; it is a shared language for where you are and where you want to be.

Instead of building a new system, add cyber questions to your existing quality and biosafety processes.`],
['İlerlemeyi ölçmek','Measuring progress',
`Ölçülmeyen iyileştirme görünmez. Az sayıda, kolay toplanan göstergeyle başlayın.

| Alan | Gösterge |
| Eğitim | Eğitimi tamamlayan personel oranı |
| Erişim | Düzenli gözden geçirilen ayrıcalıklı hesap oranı |
| Yedek | Başarılı geri yükleme testi sayısı |
| Olay | Bildirimden ilk değerlendirmeye geçen süre |
| Veri kalitesi | Düzeltme ve uygunsuzluk eğilimi |
| Süreklilik | Kritik sistemlerin kurtarma hedefine uyumu |

Ölçüm cezalandırmak için değil, riski görünür kılmak içindir. Bildirim sayısının artması kötüleşme değil, güvenin artması olabilir.

**Yol haritası:** mevcut durumu çıkarın → hızlı kazanımları yapın (ortak hesapları kaldırın, MFA açın) → test edin, tatbikat yapın, başlangıç değerleriyle karşılaştırın.`,
`Improvement that is not measured stays invisible. Start with a few easy indicators.

| Area | Indicator |
| Training | Share of staff who completed training |
| Access | Share of privileged accounts reviewed regularly |
| Backup | Number of successful restore tests |
| Incidents | Time from report to first assessment |
| Data quality | Trend of corrections and nonconformities |
| Continuity | Critical systems meeting recovery targets |

Measure to make risk visible, not to punish. More reports may mean more trust, not a worse situation.

**Roadmap:** map the current state → take quick wins (remove shared accounts, turn on MFA) → test, exercise and compare with the baseline.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Biyogüvenlik kazayı, biyoemniyet kötüye kullanımı önler.
- Risk değerlendirmesi dört adımlı bir döngüdür.
- Gizlilik, bütünlük, erişilebilirlik birlikte korunur.
- Katmanlar birlikte çalışır; tek önlem yetmez.

? Ortak hesap hangi güvenlik hedefini en çok zayıflatır? :: Bütünlük ve hesap verebilirliği: kimin neyi değiştirdiği bilinemez.

? “Eğitim verdik” bir kontrol olarak neden tek başına zayıftır? :: İnsan unutur ve yorulur; mümkünse tehlikeyi ortadan kaldıran ya da mühendislikle engelleyen kontrol önce gelir.

? Laboratuvarınızda bu hafta ölçebileceğiniz bir gösterge nedir? :: Örneğin: son 30 günde yapılan geri yükleme testi sayısı.`,
`- Biosafety prevents accidents, biosecurity prevents misuse.
- Risk assessment is a four-step cycle.
- Confidentiality, integrity and availability are protected together.
- Layers work together; one control is not enough.

? Which goal does a shared account weaken most? :: Integrity and accountability: nobody can tell who changed what.

? Why is “we gave training” weak as a control on its own? :: People forget and tire; controls that remove or block the hazard come first.

? One indicator you could measure this week? :: For example: restore tests done in the last 30 days.`]);

add('bilgi',
['Saldırı yolları','Attack pathways',
`Saldırılar çoğu zaman teknik açık ile günlük alışkanlığı birlikte kullanır.

| Yol | Nasıl işler? | Kontrol |
| Kimlik avı | Sahte e-posta ya da giriş sayfası parolayı alır | MFA, farkındalık |
| Fidye yazılımı | Dosya ve sistem kilitlenir | Ayrık yedek, güncelleme |
| Yetkisiz erişim | Ortak hesap, fazla yetki, kapatılmamış hesap | En az yetki, gözden geçirme |
| Yamasız cihaz | Bilinen açıktan giriş | Envanter, yama, bölütleme |
| Tedarikçi erişimi | Bakım dizüstü ya da uzaktan hesap | Süreli, kayıtlı erişim |
| Taşınabilir bellek | Zararlı yazılım cihaza elle taşınır | USB kuralı, tarama |

Her satır için sorun: **bizde bu yol açık mı, açıksa kim fark eder?**`,
`Attacks usually combine a technical flaw with a daily habit.

| Path | How | Control |
| Phishing | A fake email or page takes the password | MFA, awareness |
| Ransomware | Files and systems are locked | Separate backup, patching |
| Unauthorised access | Shared accounts, excess rights, stale accounts | Least privilege, reviews |
| Unpatched device | Entry through a known flaw | Inventory, patching, segmentation |
| Vendor access | Service laptop or remote account | Time-limited, logged access |
| Removable media | Malware carried by hand | USB rule, scanning |

For each ask: **is this path open here, and who would notice?**`],
['Yamalanamayan cihaz için ne yapılır?','What if a device cannot be patched?',
`Cihaz yazılımı eski bir işletim sistemine bağlıysa “güncelle” demek yetmez. **Telafi edici kontroller** kullanın:

- Cihaz bilgisayarını ayrı bir ağ bölümüne alın.
- İnternete erişimini kapatın; yalnız gereken hedefe izin verin.
- E-posta ve web gezintisi için kullanmayın.
- USB girişlerini denetleyin.
- Sonuç dosyalarını tek yönlü olarak güvenli bir sunucuya aktarın.
- Cihazın yapılandırmasının ve yazılım kurulumunun yedeğini saklayın.
- Üreticiden destek ve güncelleme planını yazılı isteyin.

> Satın alma sorusu :: Yeni cihaz alırken şartnameye ekleyin: kaç yıl güvenlik güncellemesi verilecek, uzaktan erişim nasıl açılıp kapanacak, açık bulunursa nasıl bildirilecek?`,
`If instrument software depends on an old operating system, “update” is not an answer. Use **compensating controls**:

- Put the instrument computer in its own network segment.
- Block internet access; allow only necessary destinations.
- Do not use it for email or browsing.
- Control USB ports.
- Move results one way to a secure server.
- Keep a backup of the configuration and installers.
- Ask the vendor in writing for support and update plans.

> Procurement question :: Add to specifications: how many years of security updates, how remote access is opened and closed, how flaws are reported.`],
['Olay anında: ilk bir saat','During an incident: the first hour',
`NIST’in olay müdahalesi rehberi (SP 800-61 Rev. 3, 2025; doi:10.6028/NIST.SP.800-61r3) müdahaleyi tek seferlik bir iş değil, risk yönetiminin parçası olarak ele alır. Laboratuvar için pratik sıra:

| Zaman | Ne yapılır? | Kim? |
| İlk dakikalar | Güvenliği sağla: numune ve cihaz tehlikede mi? | Gören kişi |
| 0–15 dk | Etkilenen cihazı ağdan ayır, kapatma; bildir | Gören kişi, BT |
| 15–30 dk | Kapsamı belirle: hangi sistem, veri, numune? | BT, laboratuvar sorumlusu |
| 30–60 dk | Karar ver: hangi deney durur, kime haber gider? | Sorumlu yönetici |
| Sonrası | Temizle, denenmiş yedekten dön, kök nedeni yaz | Ekip |

**Kayıt tutun:** saat, ne görüldü, ne yapıldı. Kişisel veri etkilenmişse 72 saatlik bildirim süresi işlemeye başlayabilir; veri koruma sorumlusunu hemen haberdar edin.`,
`NIST’s incident response guide (SP 800-61 Rev. 3, 2025; doi:10.6028/NIST.SP.800-61r3) treats response as part of risk management, not a one-off. A practical laboratory order:

| Time | What | Who |
| First minutes | Make safe: are samples or instruments at risk? | Who noticed |
| 0–15 min | Disconnect the device without powering off; report | Who noticed, IT |
| 15–30 min | Scope: which systems, data, samples? | IT, lab lead |
| 30–60 min | Decide: which experiments stop, who is told? | Responsible manager |
| Afterwards | Clean, restore from tested backup, record root cause | Team |

**Keep a log:** time, what was seen, what was done. If personal data is affected a 72-hour notification clock may be running; tell the data protection officer at once.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Bilimsel cihazlar da bilgisayardır.
- Yamalanamayan cihaz için telafi edici kontrol kurulur.
- En az yetki ve denenmiş yedek temel savunmadır.
- Olay anında önce güvenlik, sonra yalıtım ve bildirim.

? Etkilenen bilgisayarı neden hemen kapatmamak gerekir? :: Bellekteki kanıt kaybolabilir; ağdan ayırmak yayılmayı durdurur.

? Ortak bir cihaz bilgisayarında kişisel hesap açılamıyorsa ne yapılır? :: Kullanım defteri ya da rezervasyon kaydıyla kim ne zaman kullandı izlenir ve fiziksel erişim sınırlanır.`,
`- Scientific instruments are computers.
- Compensating controls protect what cannot be patched.
- Least privilege and tested backups are the basics.
- In an incident: safety first, then isolate and report.

? Why not switch the affected computer off at once? :: Evidence in memory may be lost; disconnecting stops the spread.

? If a shared instrument computer cannot have personal accounts? :: Track use with a logbook or booking record and limit physical access.`]);

add('varlik',
['Uygulama: bir varlık kaydı','Worked example: an asset register',
`Harita çizdikten sonra onu kayda dönüştürün. Bir hücre kültürü laboratuvarı için örnek:

| Varlık | Sahibi | Bağımlı olduğu | Kritiklik | Yedek/alternatif |
| Hücre hattı koleksiyonu | Sorumlu araştırmacı | Azot tankı, envanter dosyası | Yüksek | İkinci lokasyonda stok |
| Envanter dosyası | Teknisyen | Ortak sürücü, hesap | Yüksek | Günlük yedek, kâğıt döküm |
| Akım sitometrisi | Cihaz sorumlusu | Cihaz bilgisayarı, servis sözleşmesi | Orta | Komşu birim |
| Sıcaklık izleme | Teknisyen | Ağ, e-posta alarmı | Yüksek | Elle günlük kontrol |

Dört kural: her satırın **bir sahibi** olsun; bağımlılık yazılsın; kayıt yılda en az bir kez ve her büyük değişiklikte güncellensin; kaydın kendisi de korunan bir varlıktır.`,
`Turn your map into a register. An example for a cell culture laboratory:

| Asset | Owner | Depends on | Criticality | Backup/alternative |
| Cell line collection | Principal investigator | Nitrogen tank, inventory file | High | Stock at a second site |
| Inventory file | Technician | Shared drive, account | High | Daily backup, paper printout |
| Flow cytometer | Instrument lead | Instrument computer, service contract | Medium | Neighbouring unit |
| Temperature monitoring | Technician | Network, email alarm | High | Manual daily check |

Four rules: every row has **one owner**; dependencies are recorded; review yearly and after major change; the register itself is an asset to protect.`],
['Tehdit kartlarıyla stres testi','Stress test with threat cards',
`Haritanızı olaylarla sınayın. Her kart için üç soru: hangi varlık etkilenir, hangi zayıflık işi kötüleştirir, sonuç ne olur?

> Kart 1 :: −80 °C dondurucu hafta sonu bozuldu. Sıcaklık alarmı iki hafta önce kapatılmıştı.

> Kart 2 :: Analiz dosyalarını bilen tek kişi olan araştırmacı ayrıldı; hesabı da kapatıldı.

> Kart 3 :: Bulut depolama hesabının parolası ele geçirildi; paylaşım bağlantıları herkese açık.

> Kart 4 :: Bina ağında iki günlük kesinti var; LIMS’e erişilemiyor.

Her kart görünmeyen bir varlığı ortaya çıkarır: alarm izlemesi, devir teslim notu, paylaşım ayarı, çevrim dışı çalışma yöntemi.`,
`Test your map with events. For each card: which assets are hit, which vulnerability makes it worse, what follows?

> Card 1 :: The −80 °C freezer failed over the weekend. Its alarm had been disabled two weeks earlier.

> Card 2 :: The only person who understood the analysis files left; the account was closed.

> Card 3 :: A cloud storage password was stolen; sharing links are public.

> Card 4 :: The building network is down for two days; the LIMS is unreachable.

Each card exposes a hidden asset: alarm monitoring, handover notes, sharing settings, an offline way of working.`],
['Riski nasıl ele alırsınız?','How will you treat the risk?',
`Önceliklendirdikten sonra her risk için dört seçenekten biri seçilir:

| Seçenek | Anlamı | Örnek |
| Azalt | Kontrol ekle | Alarmı izlemeye al, nöbet listesi yap |
| Aktar | Sorumluluğun bir kısmını devret | Bakım sözleşmesi, sigorta |
| Kaçın | Riskli işi yapma | Hassas veriyi dış araca hiç yükleme |
| Kabul et | Gerekçesiyle üstlen | Düşük etkili, pahalı önlem gerektiren risk |

Her kararın **sahibi ve tarihi** olur. “Kabul ettik” yazılı değilse risk yalnızca unutulmuştur.`,
`After prioritising, choose one of four treatments for each risk:

| Option | Meaning | Example |
| Reduce | Add a control | Monitor the alarm, set an on-call rota |
| Transfer | Shift part of the responsibility | Service contract, insurance |
| Avoid | Do not do the risky thing | Never upload sensitive data to external tools |
| Accept | Carry it, with reasons | Low impact, costly to control |

Every decision has an **owner and a date**. An acceptance that is not written down is just a forgotten risk.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Varlık; insan, materyal, ekipman, veri, bilgi ve sistemdir.
- Görünmeyen varlıklar haritanın en değerli kısmıdır.
- Risk cümlesi zayıflık, olay, varlık ve sonuç içerir.
- Her riskin bir sahibi ve ele alma kararı vardır.

? Bir risk cümlesi kurun: paylaşılan parola, hasta verisi. :: Parola paylaşıldığı için ayrılan bir kişinin erişimi sürebilir ve bu hasta verisinin ifşasına yol açabilir.

? Sigorta yaptırmak hangi seçenektir? :: Aktarma. Ancak itibar ve bilimsel kayıp aktarılamaz.`,
`- Assets are people, materials, equipment, data, knowledge and systems.
- Hidden assets are the most valuable part of the map.
- A risk statement has vulnerability, event, asset and consequence.
- Every risk has an owner and a treatment decision.

? Write a risk statement: shared password, patient data. :: Because the password is shared, someone who left may keep access, which could expose patient data.

? Which option is buying insurance? :: Transfer. Reputation and scientific loss cannot be transferred.`]);

add('hirsizlik',
['Filmde: bir dosyanın yolculuğu','On film: the journey of a file',
`Aşağıdaki film bölge ağından kampüse, laboratuvara, cihaz bilgisayarına ve tek bir dosyaya iner. İzlerken sorun: **her yakınlaşmada hangi kapı var ve onu kim tutuyor?**

!video 61142abbfbadb603|Saldırı yüzeyine yakınlaşma, çalıştay sunumundan

| Katman | Tipik kapı |
| Ağ | Açık uzaktan erişim servisi |
| Bina | Misafir ağı, gözetimsiz priz |
| Oda | Kilitsiz bilgisayar, not kâğıdındaki parola |
| Makine | Yamasız işletim sistemi |
| Dosya | Herkese açık paylaşım bağlantısı |

Saldırgan dosyaya ulaşmak için bu zinciri geçer; savunma her katmanda bir engel koyar.`,
`The film below zooms from the regional network to campus, laboratory, instrument computer and a single file. As you watch ask: **which door is at each step, and who holds it?**

!video 61142abbfbadb603|Zooming into the attack surface, from the workshop talk

| Layer | Typical door |
| Network | An exposed remote access service |
| Building | Guest network, unattended socket |
| Room | Unlocked computer, password on a note |
| Machine | Unpatched operating system |
| File | A public sharing link |

The attacker crosses this chain to reach the file; defence puts a barrier on every layer.`],
['Vaka çözümlemesi: ayrılan araştırmacı','Case analysis: the departing researcher',
`> Kurgusal vaka :: Doktora sonrası bir araştırmacı başka bir kuruma geçeceğini bildiriyor. Son iki haftada gece saatlerinde büyük dosya aktarımları görülüyor. Ortak sürücüye tam yetkisi var.

**Sorular:** Bu bir suç mu? Ne yapardınız?

- Acele hüküm vermeyin: kendi çalışmasının kopyasını alıyor olabilir.
- Kural önceden belli olmalı: hangi veri kurumundur, ayrılan ne götürebilir?
- Kayıtlara BT ve insan kaynakları ile, yetkili usulle bakılır.
- Ayrılış listesi uygulanır: veri teslimi, erişimlerin kapatılması, anahtar ve cihaz iadesi.
- Gerekiyorsa materyal ve veri transfer anlaşması yapılır.

Ders: içeriden riskin en iyi önlemi şüphe değil, **herkese eşit uygulanan açık bir süreçtir.**`,
`> Fictional case :: A postdoc announces a move to another institution. Large night-time transfers appear over two weeks. They have full rights on the shared drive.

**Questions:** is this a crime? What would you do?

- Do not judge in haste: they may be copying their own work.
- The rule must exist beforehand: which data belongs to the institution, what may a leaver take?
- Logs are examined by IT and HR through the authorised procedure.
- Apply the leaver checklist: hand over data, close access, return keys and devices.
- Use material and data transfer agreements where needed.

Lesson: the best control for insider risk is not suspicion but **a clear process applied to everyone.**`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Üniversite açık, değerli, dağınık ve güvenen olduğu için hedeftir.
- Dört aktör çoğu zaman aynı kapıdan girer.
- Saldırı zincirini erken kırmak yeter.
- Ayrılış süreci ve tedarikçi erişimi ayrıca yönetilir.

? Gece 3’te tanınmayan bir bulut hesabına yükleme gördünüz. İlk adım? :: BT’ye bildirmek ve saati, cihazı, hedefi not etmek; kendi başınıza kanıtı silmemek.

? EMA vakası hangi güvenlik hedefine örnektir? :: Bütünlük (belgeler değiştirildi) ve gizlilik (çalındı).`,
`- Universities are targets because they are open, valuable, scattered and trusting.
- Four actors mostly use the same doors.
- Breaking the chain early is enough.
- Offboarding and vendor access need their own management.

? You see an upload to an unknown cloud account at 3 a.m. First step? :: Tell IT and note time, device and destination; do not delete evidence yourself.

? Which goal does the EMA case illustrate? :: Integrity (documents were altered) and confidentiality (they were stolen).`]);

add('mfa',
['Filmde: parola yetmez','On film: a password is not enough',
`!video 890d714ca2e987f9|Bir parolanın sızdırılmış listede çıkışı, alıştırmanın açılış filmi

**Parolalar nasıl ele geçirilir?**

| Yöntem | Nasıl? | Önlem |
| Oltalama | Sahte sayfaya yazdırılır | Geçiş anahtarı, güvenlik anahtarı |
| Yeniden kullanım | Başka siteden sızan parola denenir | Her hesaba ayrı parola, MFA |
| Tahmin ve deneme | Sık parolalar denenir | Uzun parola, deneme sınırı |
| Zararlı yazılım | Klavye ya da tarayıcıdan çalınır | Güncel cihaz, uç nokta koruması |

NIST’in kimlik doğrulama rehberi (SP 800-63B-4, 2025; doi:10.6028/NIST.SP.800-63B-4) parolada **uzunluğu** öne çıkarır. Parola yöneticisi, her hesaba uzun ve benzersiz parola kullanmanın pratik yoludur.`,
`!video 890d714ca2e987f9|A password turning up in a leaked list, the exercise’s opening film

**How are passwords taken?**

| Method | How | Defence |
| Phishing | Typed into a fake page | Passkey, security key |
| Reuse | A password leaked elsewhere is tried | Unique passwords, MFA |
| Guessing | Common passwords are tried | Long passwords, rate limits |
| Malware | Taken from keyboard or browser | Updated devices, endpoint protection |

NIST’s authentication guideline (SP 800-63B-4, 2025; doi:10.6028/NIST.SP.800-63B-4) stresses password **length**. A password manager is the practical way to use a long, unique password everywhere.`],
['Laboratuvarda nereden başlamalı?','Where to start in a laboratory',
`Her hesabı aynı gün koruyamazsınız. Sıralayın:

| Öncelik | Hesap | Yöntem |
| 1 | Yönetici hesapları, uzaktan erişim, VPN | Güvenlik anahtarı |
| 2 | Kurumsal e-posta (diğer parolaları sıfırlar) | Geçiş anahtarı ya da uygulama |
| 3 | LIMS, bulut depolama, veri sunucusu | Uygulama ya da anahtar |
| 4 | Dergi, tedarikçi ve diğer dış hesaplar | Sunulan en güçlü yöntem |

**Zor durumlar:** ortak hesap MFA ile iyi çalışmaz; kişisel hesaba geçin. Telefon kullanılamayan temiz oda ya da biyogüvenlik alanlarında güvenlik anahtarı uygundur; dekontaminasyon kurallarını önceden düşünün. Acil erişim hesabı varsa kilitli saklanır ve her kullanımı kayda geçer.`,
`You cannot protect every account on one day. Order them:

| Priority | Account | Method |
| 1 | Administrator, remote access, VPN | Security key |
| 2 | Institutional email (it resets other passwords) | Passkey or app |
| 3 | LIMS, cloud storage, data server | App or key |
| 4 | Journals, suppliers, other external | Strongest offered |

**Hard cases:** shared accounts work badly with MFA; move to personal ones. In clean rooms or containment areas where phones are not allowed, a security key fits; plan for decontamination rules. Keep any emergency access account locked away and log every use.`],
['Özet ve kendinizi sınayın','Summary and self-check',
`- Farklı türden iki faktör gerekir.
- Alan adına bağlı yöntemler oltalamaya dayanıklıdır.
- Beklenmeyen onay reddedilir ve bildirilir.
- Kurtarma planı olmayan MFA yarım kalır.

? Gerçek siteye benzeyen bir sayfaya 6 haneli kodu yazarsanız ne olur? :: Saldırgan kodu süresi dolmadan gerçek siteye girip kullanabilir.

? Anahtarınız kayboldu. Sırasıyla ne yaparsınız? :: Hemen bildiririm, yedek yöntemle girerim, kayıp anahtarı hesaptan kaldırırım, yeni anahtar kaydederim.`,
`- Two factors of different kinds are needed.
- Domain-bound methods resist phishing.
- Unexpected approvals are rejected and reported.
- MFA without a recovery plan is half done.

? What if you type the 6-digit code into a look-alike page? :: The attacker can use it on the real site before it expires.

? Your key is lost. What do you do, in order? :: Report it, sign in with the backup method, remove the lost key, register a new one.`]);
