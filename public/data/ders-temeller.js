/* 1. modül. Kaynak: Prof. Dr. Ayşen Gargılı Keleş'in Sivas 2026 sunumu, çalıştay el kitabı ve belirtilen yayınlar. */
window.LESSONS.temeller = [
['Dört alan, tek laboratuvar','Four fields, one laboratory',
`Aynı olay dört farklı uzmana dört farklı şey anlatır. Bir −80 °C dondurucunun alarm sistemi susmuş olsun:

| Alan | Sorusu | Bu olayda gördüğü |
| Biyogüvenlik | Çalışan, toplum ve çevre tehlikeden nasıl korunur? | Çözülen numuneyle temas ve salım riski |
| Biyoemniyet | Materyal kayıp, hırsızlık ve kötüye kullanımdan nasıl korunur? | Dondurucuya kim erişti, envanter tutuyor mu? |
| Sibergüvenlik | Sistem ve veri nasıl korunur? | Alarm modülü neden ağdan düştü? |
| **Siberbiyogüvenlik** | Dijital bir olay biyolojik bir sonuca nasıl dönüşür? | Kesilen veri akışı numune kaybına yol açıyor |

Son satır ilk üçünün toplamı değildir; **aralarındaki geçiştir**. Murch ve arkadaşları 2018'de alanı biyoekonomiyi korumak için doğan bir disiplin olarak önerdi. IFBA'nın mesleki sertifika kılavuzu da siberbiyogüvenliği biyolojik laboratuvar ile dijital dünyanın arayüzündeki bilgi, veri, ekipman ve tesislerin korunması olarak tanımlar.

**Geçiş iki yönlüdür**

- **Dijitalden biyolojiğe:** değiştirilen yöntem dosyası yanlış sonuç, susan alarm numune kaybı, bozulan basınç denetimi muhafaza sorunu üretir.
- **Biyolojiden dijitale:** kilitsiz oda bilgisayara, atılan etiket hasta kimliğine, kartını ödünç veren biri bütün sisteme açılan kapıdır. Araştırmacılar sentetik DNA'ya kodlanmış zararlı yazılımla dizileme yazılımının bozulabileceğini de göstermiştir.

> Modülün sonunda :: Bir olayı doğru alana yerleştirebilecek, kontrolleri gücüne göre sıralayabilecek, sorumluluğu rollere dağıtabilecek ve laboratuvarınızda ölçülecek üç gösterge seçebileceksiniz.

? Laboratuvarda biri USB belleğini unuttu, başka biri cihaz bilgisayarına taktı. Bu hangi alanın olayı? :: Zararlı yazılım varsa sibergüvenlik; cihazın sonuçları ya da çalışması etkilendiyse siberbiyogüvenlik. Bellek içinde numune listesi varsa biyoemniyeti de ilgilendirir.

Aşağıdaki sekiz olayda **ilk ve en çok** hangi alanın devreye girmesi gerektiğini seçin.`,
`The same event tells four experts four different things. Suppose the alarm system of a −80 °C freezer has gone silent:

| Field | Its question | What it sees here |
| Biosafety | How are workers, the public and the environment protected from the hazard? | Contact with thawed samples and risk of release |
| Biosecurity | How is material protected from loss, theft and misuse? | Who had access to the freezer, does the inventory match? |
| Cybersecurity | How are systems and data protected? | Why did the alarm module drop off the network? |
| **Cyberbiosecurity** | How does a digital event turn into a biological consequence? | A broken data flow leads to loss of samples |

The last row is not the sum of the first three; it is **the passage between them**. In 2018 Murch and colleagues proposed the field as a discipline to safeguard the bioeconomy. The IFBA certification guide likewise defines it as protecting information, data, equipment and facilities at the interface of the biological laboratory and the digital world.

**The passage runs both ways**

- **From digital to biological:** an altered method file produces wrong results, a silent alarm loses samples, a disturbed pressure control becomes a containment problem.
- **From biological to digital:** an unlocked room leads to a computer, a discarded label to a patient's identity, a borrowed card to the whole system. Researchers have also shown that malware encoded in synthetic DNA can compromise sequencing software.

> By the end of the module :: You will be able to place an event in the right field, rank controls by strength, share out responsibility by role and choose three indicators to measure in your laboratory.

? Someone left a USB stick in the lab and someone else plugged it into an instrument PC. Which field does this belong to? :: If it carries malware, cybersecurity; if results or the instrument are affected, cyberbiosecurity. If it holds a sample list, biosecurity is concerned too.

In the eight events below, choose the field that should act **first and most**.`,'alan'],

['Risk: cümle kurmadan kontrol seçilmez','Risk: no control without a sentence',
`“Siber saldırı riski var” bir risk ifadesi değildir; kimse ona bakıp ne yapacağını bilemez. Biyogüvenlikten tanıdığınız dört adım burada da geçerlidir:

- **1. Tehlikeyi tanımla.** Materyal, işlem, cihaz, hesap, veri akışı.
- **2. Riski değerlendir.** Olasılık × etki: kim, ne zaman, nasıl etkilenir?
- **3. Kontrolü seç.** Güçlüden zayıfa.
- **4. İzle ve güncelle.** Olaydan, değişiklikten ve denetimden sonra.

**Kontroller eşit değildir.** Kimyasal ve biyolojik riskte bildiğiniz sıralama dijital riskte de işler:

| Güç | Kontrol türü | Biyolojik örnek | Dijital karşılığı |
| En güçlü | Ortadan kaldırma | Tehlikeli reaktifi hiç kullanmamak | Gereksiz uzaktan erişim aracını kaldırmak |
| | İkame | Daha az tehlikeli suşla çalışmak | USB yerine denetimli ağ aktarımı |
| | Mühendislik | Biyogüvenlik kabini | Ağ bölütleme, çok faktörlü doğrulama, salt okunur klasör |
| | İdari | SOP, nöbet çizelgesi | Erişim gözden geçirme, onay kuralı |
| En zayıf | Kişiye bağlı | KKE'yi doğru takmak | “Dikkatli olun” uyarısı, farkındalık eğitimi |

Eğitim gereklidir ama tek başına en zayıf halkadır: insan yorulur, unutur, acele eder. İyi tasarım, yorgun birinin de güvenli davranmasını sağlar.

**Çözümlü örnek.** qPCR bilgisayarı sonuçları ortak klasöre yazıyor; klasöre herkes tek hesapla giriyor.

- **Risk cümlesi:** Ortak hesap kullanıldığı için bir sonuç dosyası fark edilmeden değişebilir ve yanlış sonuç raporlanabilir.
- **Olasılık** yüksek (çok kullanıcı), **etki** yüksek (karar bu sonuca dayanıyor).
- **Kontroller:** ortak hesabı kaldır; kişisel hesaba yalnız ekleme izni ver; sürüm geçmişini aç; aylık erişim gözden geçir.
- **Kalan risk:** yetkili biri yine hata yapabilir. Kim, hangi gerekçeyle kabul etti? Yazılı olmalı.

Aşağıda altı risk için ilk seçilecek kontrolü bulun. Soru “hangisi işe yarar?” değil, **“hangisi en güçlü ve yapılabilir?”** sorusudur.`,
`“There is a risk of cyberattack” is not a risk statement; nobody can look at it and know what to do. The four steps you know from biosafety apply here too:

- **1. Identify the hazard.** Material, procedure, instrument, account, data flow.
- **2. Assess the risk.** Likelihood × impact: who is affected, when and how?
- **3. Choose the control.** From strong to weak.
- **4. Monitor and update.** After incidents, changes and audits.

**Controls are not equal.** The order you know from chemical and biological risk also works for digital risk:

| Strength | Type of control | Biological example | Digital counterpart |
| Strongest | Elimination | Not using the hazardous reagent at all | Removing an unnecessary remote access tool |
| | Substitution | Working with a less hazardous strain | Controlled network transfer instead of USB |
| | Engineering | Biosafety cabinet | Network segmentation, multi-factor authentication, read-only folder |
| | Administrative | SOP, duty roster | Access reviews, approval rules |
| Weakest | Dependent on the person | Wearing PPE correctly | “Be careful” notices, awareness training |

Training is necessary but on its own it is the weakest link: people tire, forget and hurry. Good design lets even a tired person behave safely.

**Worked example.** The qPCR computer writes results to a shared folder that everyone opens with one account.

- **Risk statement:** Because a shared account is used, a result file could change unnoticed and a wrong result could be reported.
- **Likelihood** high (many users), **impact** high (a decision rests on this result).
- **Controls:** remove the shared account; give personal accounts append-only rights; turn on version history; review access monthly.
- **Residual risk:** an authorised person can still make a mistake. Who accepted this, and why? It must be written down.

Below, find the first control to choose for six risks. The question is not “which one helps?” but **“which is the strongest that can be done?”**`,'kontrol'],

['Bilgi güvenliğinin üç hedefi ve bir dördüncüsü','Three goals of information security, and a fourth',
`Her kontrol üç hedeften en az birini korur. Laboratuvarda hangisinin önce geldiği işe göre değişir.

| Hedef | Soru | Bozulursa | Gerçek vaka |
| Gizlilik | Yalnız yetkili mi görüyor? | Hasta, müşteri ya da patent öncesi bilgi ifşa olur | APT29'un aşı geliştiren kurumları hedef alması (2020) |
| Bütünlük | İzinsiz değişti mi? | Yanlış sonuç, geri çekilen makale, yanlış tedavi | Avrupa İlaç Ajansı'ndan çalınan belgelerin değiştirilerek yayımlanması (2020) |
| Erişilebilirlik | Gerektiğinde çalışıyor mu? | Analiz durur, numune bozulur | UCSF'de fidye yazılımı (2020) |

**Laboratuvarın dördüncü hedefi: izlenebilirlik.** Bir sonucun hangi numuneden, hangi cihazla, kim tarafından, hangi yöntem sürümüyle üretildiği gösterilemiyorsa sonuç doğru bile olsa savunulamaz. Kalite sisteminiz bunu zaten ister; siber güvenlik ona kanıt sağlar.

**Sessiz tehlike bütünlüktür.** Çalınan veri ya da duran sistem fark edilir. Değişen bir kalibrasyon katsayısı ise haftalarca doğru görünen yanlış sonuç üretir. Puzis ve arkadaşları 2020'de bir bilgisayardaki zararlı yazılımın sentez siparişindeki DNA dizisini kullanıcı fark etmeden değiştirebileceğini gösterdi. Savunma siber değil bilimseldir: diziyi siparişten önce ve teslimden sonra bağımsız olarak doğrulamak.

**Hedefler çatışabilir**

- Dosyayı her yere kopyalamak erişilebilirliği artırır, gizliliği azaltır.
- Sıkı kilit gizliliği artırır, acil durumda erişimi geciktirir.
- Otomatik kapanan ekran gizliliği korur, süren bir ölçümü durdurabilir.

Doğru yanıt “hepsi en üst düzeyde” değildir. Her sistem için **hangi hedefin kaybı en çok zarar verir?** sorusunu yanıtlayın ve ödünü bilerek verin.

? Bir tanı laboratuvarında ve bir ilaç keşif laboratuvarında aynı LIMS kullanılıyor. Öncelikli hedef aynı mıdır? :: Tanıda gecikme hastaya zarar verir: erişilebilirlik ve bütünlük öne çıkar. İlaç keşfinde yayımlanmamış yapı bilgisi değerlidir: gizlilik öne çıkar. Aynı yazılım, farklı öncelik.`,
`Every control protects at least one of three goals. Which one comes first in a laboratory depends on the work.

| Goal | Question | If it fails | Real case |
| Confidentiality | Do only the authorised see it? | Patient, client or pre-patent information is exposed | APT29 targeting vaccine developers (2020) |
| Integrity | Has it changed without permission? | Wrong result, retracted paper, wrong treatment | Documents stolen from the European Medicines Agency and published in altered form (2020) |
| Availability | Does it work when needed? | Analysis stops, samples spoil | Ransomware at UCSF (2020) |

**The laboratory's fourth goal: traceability.** If you cannot show which sample a result came from, on which instrument, by whom and with which method version, you cannot defend it even if it is correct. Your quality system already asks for this; cybersecurity supplies the proof.

**The silent danger is integrity.** Stolen data or a stopped system gets noticed. A changed calibration factor produces wrong results that look right for weeks. In 2020 Puzis and colleagues showed that malware on a computer could change the DNA sequence in a synthesis order without the user noticing. The defence is scientific, not cyber: verify the sequence independently before ordering and after delivery.

**Goals can conflict**

- Copying a file everywhere raises availability and lowers confidentiality.
- A strict lock raises confidentiality and delays access in an emergency.
- A screen that locks itself protects confidentiality and may interrupt a running measurement.

The right answer is not “everything at the maximum”. For each system ask **which goal's loss would do the most harm?** and make the trade-off knowingly.

? A diagnostic laboratory and a drug discovery laboratory use the same LIMS. Is the priority goal the same? :: In diagnostics, delay harms patients: availability and integrity come first. In drug discovery, unpublished structures are valuable: confidentiality comes first. Same software, different priority.`],

['Katmanlı savunma ve kimin işi olduğu','Defence in depth, and whose job it is',
`Hiçbir önlem kusursuz değildir. Katmanlı savunmanın mantığı şudur: **birinin deliğini diğeri kapatsın.** Muhafaza düzeyli laboratuvarda kabin, havalandırma, KKE ve SOP'yi birlikte kullanmanızla aynı düşüncedir.

| Katman | Ne yapılır? | Delik kalırsa kim kapatır? |
| Yönetişim | Politika, risk sahibi, olay planı | Hiçbiri: sahipsiz katman çalışmaz |
| Kimlik | Çok faktörlü doğrulama, en az yetki, ayrılanın hesabını kapatma | Ağ bölütleme |
| Ağ ve cihaz | Bölütleme, yama, güvenli yapılandırma | İzleme |
| Veri | Şifreleme, sınıflandırma, denetim izi | Kurtarma |
| Kurtarma | Ayrı ve denenmiş yedek, tatbikat | Son katman; delik kalmamalı |

**“Güvenlik herkesin işi” yanıltıcı bir cümledir.** Herkesin işi olan şeyin sahibi yoktur. Doğrusu, herkesin **farklı** bir işi olmasıdır:

| Rol | Yaptığı | Yapmadığında ne olur? |
| Laboratuvar yönetimi | Politika, kaynak, risk kabulü | Açıklar bilinir ama kapanmaz |
| Biyogüvenlik sorumlusu | Biyolojik risk, eğitim, muhafaza kararı | BT dondurucunun elektriğini keser |
| BT ve bilgi güvenliği | Kimlik, ağ, cihaz, yedek | Laboratuvar kendi çözümünü uydurur |
| Kullanıcı | Kişisel hesap, prosedüre uyum, hızlı bildirim | İlk sinyal kaybolur |
| Tedarikçi | Güvenli bakım, denetimli erişim | Sürekli açık bir arka kapı kalır |

**En sık kopan yer iki rolün arasıdır.** BT cihazı, laboratuvar ağı bilmez. Yılda iki kez biyogüvenlik ve BT sorumlusunun birlikte bir cihaz odasını gezmesi, birçok yazılımdan daha çok açık bulur.

? Dondurucu izleme yazılımının güncellemesi kimin işi? :: Üç rolün: BT güncellemeyi planlar ve yapar, laboratuvar sorumlusu uygun zamanı söyler, biyogüvenlik sorumlusu bu sürede elle izlemeyi sağlar. Hesap veren tek kişi önceden yazılmış olmalıdır.`,
`No control is perfect. The logic of defence in depth is that **one layer covers another's hole.** It is the same thinking as using cabinet, ventilation, PPE and SOP together in a containment laboratory.

| Layer | What is done? | Who covers a hole? |
| Governance | Policy, risk owner, incident plan | Nobody: a layer without an owner does not work |
| Identity | Multi-factor authentication, least privilege, closing leavers' accounts | Network segmentation |
| Network and device | Segmentation, patching, secure configuration | Monitoring |
| Data | Encryption, classification, audit trail | Recovery |
| Recovery | Separate, tested backup, exercises | The last layer; there must be no hole |

**“Security is everyone's job” is a misleading sentence.** What is everyone's job has no owner. The truth is that everyone has a **different** job:

| Role | What they do | What happens if they do not? |
| Laboratory management | Policy, resources, accepting risk | Gaps are known but never closed |
| Biosafety officer | Biological risk, training, containment decisions | IT cuts the freezer's power |
| IT and information security | Identity, network, devices, backup | The laboratory invents its own solutions |
| User | Personal account, following procedure, quick reporting | The first signal is lost |
| Supplier | Secure maintenance, controlled access | A permanently open back door remains |

**The break usually happens between two roles.** IT does not know the instrument, the laboratory does not know the network. Having the biosafety and IT leads walk through an instrument room together twice a year finds more gaps than many software products.

? Whose job is updating the freezer monitoring software? :: Three roles: IT plans and performs the update, the laboratory manager names a suitable time, and the biosafety officer provides manual monitoring meanwhile. The one accountable person must be written down in advance.`],

['Hata kültürü: sistemin en ucuz algılayıcısı','Reporting culture: the cheapest sensor',
`Bir teknisyen yanlış bağlantıya tıkladığını fark ediyor. Sonraki on dakika laboratuvarın kültürünü ölçer. Söylerse BT hesabı kapatır ve olay küçük kalır. Utanıp susarsa saldırgan akşamı kazanır.

**Ramak kala**, zarar doğurmadan atlatılan olaydır ve öğrenmenin en ucuz yoludur: ders vardır, bedel yoktur. Biyogüvenlikte bildirilen iğne batması nasıl değerliyse, bildirilen şüpheli mesaj da öyledir.

**Bildirimi öldüren dört şey**

- **Suçlama:** “Bunu nasıl yaparsın?”
- **Zorluk:** Üç sayfalık form, bilinmeyen bir adres.
- **Sessizlik:** Bildiren kişiye hiç yanıt verilmemesi.
- **Seçicilik:** Öğrencinin hatasının yazılıp hocanınkinin geçiştirilmesi.

**Adil kültür her şeyi affetmek değildir.** Üç davranışı ayırır:

| Davranış | Örnek | Uygun yanıt |
| İnsan hatası | İki benzer dosyayı karıştırmak | Destek; süreci hataya dayanıklı yap |
| Riskli alışkanlık | İşi hızlandırmak için parolayı paylaşmak | Koçluk; kısayolu gereksiz kılan çözüm bul |
| Bilerek hiçe sayma | Uyarıya rağmen denetim izini kapatmak | Yaptırım, adil süreçle |

**Kök nedene inin.** “Teknisyen USB taktı” bir neden değil, başlangıçtır. Neden USB kullandı? Çünkü ağ aktarımı çalışmıyor. Neden çalışmıyor? Çünkü cihaz bilgisayarı ağdan çıkarılmış. Neden? Çünkü yaması yok. Çözüm “USB yasak” levhası değil, güvenli bir aktarım yoludur.

> Ölçü :: Bildirim sayısının artması çoğu zaman güvenin arttığını gösterir. Sıfır bildirim, sorunsuz bir laboratuvarın değil, konuşulmayan bir laboratuvarın işareti olabilir.

? Ekip toplantısında tek bir soruyla kültürü nasıl sınarsınız? :: “Bu ay neredeyse yanlış giden ne oldu?” diye sorun ve önce kendi örneğinizi verin. İlk yanıt gelene kadar geçen sessizlik ölçünüzdür.`,
`A technician realises they clicked on a bad link. The next ten minutes measure the culture of the laboratory. If they say so, IT closes the account and the event stays small. If they are ashamed and say nothing, the attacker gains the evening.

A **near miss** is an event survived without harm and is the cheapest way to learn: there is a lesson and no price. A reported suspicious message is as valuable as a reported needlestick in biosafety.

**Four things that kill reporting**

- **Blame:** “How could you do that?”
- **Difficulty:** a three-page form, an unknown address.
- **Silence:** the person who reported never hears back.
- **Selectivity:** the student's mistake is written down, the professor's is passed over.

**A just culture does not forgive everything.** It separates three behaviours:

| Behaviour | Example | Fitting response |
| Human error | Mixing up two similar files | Support; make the process tolerant of error |
| Risky habit | Sharing a password to speed up work | Coaching; find a solution that makes the shortcut unnecessary |
| Deliberate disregard | Turning off the audit trail despite a warning | Sanction, through a fair process |

**Go to the root cause.** “The technician plugged in a USB stick” is a starting point, not a cause. Why USB? Because network transfer does not work. Why not? Because the instrument PC was taken off the network. Why? Because it is unpatched. The solution is not a “no USB” sign but a safe transfer route.

> A measure :: A rise in reports usually shows that trust has grown. Zero reports may be the sign not of a laboratory without problems but of one where nobody speaks.

? How can you test the culture with one question at a team meeting? :: Ask “what nearly went wrong this month?” and give your own example first. The length of the silence before the first answer is your measure.`],

['Standartlar, ölçüm ve ilk 90 gün','Standards, measurement and the first 90 days',
`Hangi belgenin ne için olduğunu bilmek, aynı işi üç kez yapmanızı önler.

| Belge | Ne için? | Size sorduğu |
| WHO Laboratuvar Biyogüvenlik El Kitabı, 4. baskı (2020) | Risk temelli biyogüvenlik | Bu iş için hangi kontrol gerekli? |
| ISO 35001:2019 | Biyorisk yönetim sistemi | Risk düzenli biçimde yönetiliyor mu? |
| ISO 15189:2022 | Tıbbi laboratuvarda kalite ve yetkinlik | Sonuç güvenilir ve izlenebilir mi? |
| ISO/IEC 27001 | Bilgi güvenliği yönetim sistemi | Bilgi riski düzenli yönetiliyor mu? |
| NIST CSF 2.0 (2024) | Siber risk çıktıları ve profil | Neredesiniz, nerede olmalısınız? |

Hiçbiri tek başına yetmez: ilk üçü ağ bölütlemeyi, son ikisi muhafazayı anlatmaz. **Yeni bir sistem kurmayın;** var olan kalite ve biyogüvenlik toplantısına siber soruları ekleyin.

**Üç göstergeyle başlayın.** İyi gösterge kolay toplanır ve bir karara yol açar.

| Gösterge | Nasıl toplanır? | Kötüyse ne yaparsınız? |
| Envanterde bulunan cihaz oranı | Rastgele 10 cihaz, listede var mı? | Listeyi tamamla, sahip ata |
| Son başarılı geri yükleme tarihi | Yedekten bir dosya açın | Yedek yöntemini değiştir |
| Bildirimden ilk değerlendirmeye geçen süre | Olay kaydındaki iki saat | Nöbet ve telefon zincirini düzelt |

**İlk 90 gün**

- **1–30. gün, gör:** cihaz ve veri listesi, üç en değerli varlık, sahipler.
- **31–60. gün, kapat:** ortak hesaplar, ayrılanların hesapları, çok faktörlü doğrulama, tek bir geri yükleme denemesi.
- **61–90. gün, dene:** bir saatlik masa başı tatbikat; üç göstergeyi yeniden ölç.

> Unutmayın :: Güvenlik bir proje değil, sürekli yaşayan bir yönetim döngüsüdür. Doksanıncı günün sonunda bitirmiş değil, döngüyü bir kez döndürmüş olursunuz.

**Kaynaklar**

- Murch RS, So WK, Buchholz WG, Raman S, Peccoud J. Cyberbiosecurity: an emerging new discipline to help safeguard the bioeconomy. Front Bioeng Biotechnol. 2018;6:39. [doi:10.3389/fbioe.2018.00039](https://doi.org/10.3389/fbioe.2018.00039)
- Puzis R, Farbiash D, Brodt O, Elovici Y, Greenbaum D. Increased cyber-biosecurity for DNA synthesis. Nat Biotechnol. 2020;38(12):1379–1381. [doi:10.1038/s41587-020-00761-y](https://doi.org/10.1038/s41587-020-00761-y)
- WHO. Laboratory Biosafety Manual, 4. baskı; 2020. ISO 35001:2019. ISO 15189:2022.
- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- IFBA. Professional Certification in Cyberbiosecurity, sınav içeriği, 1. baskı; 2023.
- Bu modül Prof. Dr. Ayşen Gargılı Keleş'in Sivas 2026 sunumundan ve çalıştay el kitabından geliştirilmiştir.`,
`Knowing which document is for what saves you doing the same work three times.

| Document | What for? | What it asks you |
| WHO Laboratory Biosafety Manual, 4th edition (2020) | Risk-based biosafety | Which control does this work need? |
| ISO 35001:2019 | Biorisk management system | Is risk managed systematically? |
| ISO 15189:2022 | Quality and competence in medical laboratories | Is the result reliable and traceable? |
| ISO/IEC 27001 | Information security management system | Is information risk managed systematically? |
| NIST CSF 2.0 (2024) | Cyber risk outcomes and profile | Where are you, where should you be? |

None is enough alone: the first three do not explain network segmentation, the last two do not explain containment. **Do not build a new system;** add cyber questions to the quality and biosafety meeting you already have.

**Start with three indicators.** A good indicator is easy to collect and leads to a decision.

| Indicator | How to collect it? | What do you do if it is bad? |
| Share of devices found in the inventory | Ten random devices: are they on the list? | Complete the list, assign owners |
| Date of the last successful restore | Open one file from the backup | Change the backup method |
| Time from report to first assessment | Two times in the incident log | Fix the duty roster and phone chain |

**The first 90 days**

- **Days 1–30, see:** list of devices and data, three most valuable assets, owners.
- **Days 31–60, close:** shared accounts, leavers' accounts, multi-factor authentication, one restore test.
- **Days 61–90, try:** a one-hour tabletop exercise; measure the three indicators again.

> Remember :: Security is not a project but a living management cycle. At the end of day ninety you have not finished; you have turned the wheel once.

**Sources**

- Murch RS, So WK, Buchholz WG, Raman S, Peccoud J. Cyberbiosecurity: an emerging new discipline to help safeguard the bioeconomy. Front Bioeng Biotechnol. 2018;6:39. [doi:10.3389/fbioe.2018.00039](https://doi.org/10.3389/fbioe.2018.00039)
- Puzis R, Farbiash D, Brodt O, Elovici Y, Greenbaum D. Increased cyber-biosecurity for DNA synthesis. Nat Biotechnol. 2020;38(12):1379–1381. [doi:10.1038/s41587-020-00761-y](https://doi.org/10.1038/s41587-020-00761-y)
- WHO. Laboratory Biosafety Manual, 4th edition; 2020. ISO 35001:2019. ISO 15189:2022.
- NIST. Cybersecurity Framework 2.0; 2024. [doi:10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)
- IFBA. Professional Certification in Cyberbiosecurity, exam content, 1st edition; 2023.
- This module was developed from Prof. Dr. Ayşen Gargılı Keleş's Sivas 2026 talk and the workshop handbook.`]
];
window.QUIZ.temeller = [
 ['Değiştirilmiş bir yöntem dosyası haftalarca yanlış tanı sonucu üretmiş. Bu olayı en iyi hangi alan tanımlar?','An altered method file has produced wrong diagnostic results for weeks. Which field describes this best?','Siberbiyogüvenlik','Cyberbiosecurity','Biyogüvenlik','Biosafety','Yalnız sibergüvenlik','Cybersecurity only','Dijital bir değişiklik biyolojik bir sonuca dönüşmüş; alan tam bu geçişi inceler.','A digital change became a biological consequence; the field studies exactly this passage.'],
 ['Gereksiz uzaktan destek aracını kaldırmak hangi tür kontroldür?','Removing an unnecessary remote support tool is which type of control?','Ortadan kaldırma','Elimination','İdari kontrol','Administrative control','Farkındalık','Awareness','Araç yoksa kötüye kullanılamaz; bu yüzden en güçlü basamaktır.','A tool that is not there cannot be misused, which is why this is the strongest step.'],
 ['Farkındalık eğitimi neden tek başına yeterli kontrol sayılmaz?','Why is awareness training not enough on its own?','Kişiye bağlıdır; insan yorulur ve acele eder','It depends on the person, who tires and hurries','Hiçbir etkisi yoktur','It has no effect','Yalnız BT personeli içindir','It is only for IT staff','Eğitim gereklidir, ama iyi tasarım yorgun birini de korur.','Training is needed, but good design also protects a tired person.'],
 ['Hangi bozulma en uzun süre fark edilmeyebilir?','Which failure may stay unnoticed longest?','Kalibrasyon katsayısının değişmesi','A changed calibration factor','Fidye yazılımının ekranı kilitlemesi','Ransomware locking the screen','Ağın tamamen kesilmesi','A complete network outage','Bütünlük kaybı sessizdir: sonuçlar üretilmeye ve doğru görünmeye devam eder.','Loss of integrity is silent: results keep coming and look correct.'],
 ['Hangisi iyi bir risk cümlesidir?','Which is a good risk statement?','“Alarm izlenmediği için hafta sonu kesintisi numuneleri bozabilir ve üç yıllık çalışma kaybolabilir”','“Because the alarm is not monitored, a weekend outage could spoil samples and lose three years of work”','“Siber saldırı riski”','“Cyberattack risk”','“Dondurucu önemli bir cihazdır”','“The freezer is an important device”','Zayıflık, olay, varlık ve sonuç vardır; okuyan ne yapacağını bilir.','It has weakness, event, asset and consequence; the reader knows what to do.'],
 ['Teknisyen işi hızlandırmak için parolasını paylaşıyor. Adil kültürde ilk yanıt nedir?','A technician shares a password to speed up work. What is the first response in a just culture?','Konuşup kısayolu gereksiz kılan bir çözüm bulmak','Talk, and find a solution that makes the shortcut unnecessary','Hemen işten çıkarmak','Dismiss them at once','Görmezden gelmek','Ignore it','Bu riskli bir alışkanlıktır; nedeni giderilmezse başkası sürdürür.','This is a risky habit; unless its cause is removed, someone else will continue it.'],
 ['Bildirilen şüpheli mesaj sayısı eğitimden sonra ikiye katlandı. En olası yorum?','Reports of suspicious messages doubled after training. The most likely reading?','İnsanlar daha çok fark ediyor ve çekinmeden söylüyor','People notice more and speak up without fear','Güvenlik iki kat kötüleşti','Security became twice as bad','Eğitim başarısız oldu','The training failed','Gösterge tek başına okunmaz; tıklama sayısı ve bildirim süresiyle birlikte bakın.','Do not read an indicator alone; look at clicks and time to report as well.'],
 ['ISO 35001 neyi düzenler?','What does ISO 35001 cover?','Laboratuvarda biyorisk yönetim sistemini','A biorisk management system in the laboratory','Ağ cihazlarının yapılandırmasını','Configuration of network devices','Yapay zekâ modellerinin doğrulanmasını','Validation of AI models','Biyogüvenlik ve biyoemniyeti sistemli yönetmeyi anlatır; bilgi güvenliği için ISO/IEC 27001 ya da CSF eklenir.','It describes managing biosafety and biosecurity systematically; add ISO/IEC 27001 or the CSF for information security.'],
 ['“Güvenlik herkesin işidir” cümlesinin eksiği nedir?','What is missing in “security is everyone’s job”?','Kimin hangi işten sorumlu olduğu','Who is responsible for which task','BT’nin adı','The name of IT','Hiçbir eksiği yoktur','Nothing is missing','Herkesin farklı ve yazılı bir işi olmalı; aksi hâlde iş sahipsiz kalır.','Everyone needs a different, written task; otherwise the work has no owner.'],
 ['Sentez siparişindeki dizinin fark edilmeden değişmesine karşı en uygun önlem?','The best measure against an unnoticed change in a synthesis order?','Diziyi siparişten önce ve teslimden sonra bağımsız doğrulamak','Verify the sequence independently before ordering and after delivery','Daha hızlı kargo seçmek','Choose faster shipping','Siparişi telefonla vermek','Order by phone','Bütünlük tehdidine bilimsel doğrulama yanıt verir.','Scientific verification answers a threat to integrity.']
];
