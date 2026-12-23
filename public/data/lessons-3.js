LESSONS.yz = [
['Yapay zekâ üretken araçlardan ibaret değil','AI is more than generative tools',
`Yapay zekâ geniş bir alandır; **makine öğrenmesi** onun bir parçası, **derin öğrenme** makine öğrenmesinin bir parçasıdır. **Üretken yapay zekâ** içerik üretir; temel modeller birçok işi destekler. Bu kategoriler örtüşür.

Yaşam bilimleri neden uygun bir alan? Büyük veri setleri, biyolojik karmaşıklık, çok farklı veri türleri (dizi, görüntü, kimyasal veri, klinik kayıt) ve değişen sistemler. Bunlardan hiçbiri tek başına bütün hikâyeyi anlatmaz.

Kullanım alanları: literatür tarama, veri ve görüntü analizi, deney tasarımı, yazım, kodlama, öğretim.`,
`AI is a broad field; **machine learning** is part of it and **deep learning** part of machine learning. **Generative AI** creates content; foundation models support many tasks. The categories overlap.

Why life sciences? Large data sets, biological complexity, many data types (sequences, images, chemical and clinical data) and changing systems. None alone tells the whole story.

Uses: literature search, data and image analysis, experimental design, writing, coding, teaching.`],
['Tahmin kanıt değildir','A prediction is not evidence',
`> AlphaFold 3 :: Protein, nükleik asit ve küçük molekül içeren kompleksleri modeller. Tahmin edilen yapılar güven değerlendirmesi ve doğrulama ister (Abramson ve ark., Nature 2024, doi:10.1038/s41586-024-07487-w).

> Halisin :: Derin öğrenme, mevcut bir bileşiğin antibakteriyel etkisini öne çıkardı; araştırmacılar bunu laboratuvarda ve fare enfeksiyon modellerinde sınadı. Klinik etkinlik değil, klinik öncesi kanıt (Stokes ve ark., Cell 2020, doi:10.1016/j.cell.2020.01.021).

Tahmini kanıta dönüştüren **deneydir**. Üretken kimya da aynıdır: afinite, seçicilik, çözünürlük, toksisite ve sentezlenebilirlik deneyle değerlendirilmelidir.

Yapay zekâ ilaç geliştirmenin her aşamasında (keşif, klinik öncesi, klinik, üretim, pazarlama sonrası) kullanılabilir; hatanın sonucu ağırlaştıkça gereken doğrulama artar.`,
`> AlphaFold 3 :: Models complexes of proteins, nucleic acids and small molecules. Predicted structures need confidence assessment and validation (Abramson et al., Nature 2024, doi:10.1038/s41586-024-07487-w).

> Halicin :: Deep learning highlighted antibacterial activity of an existing compound; researchers tested it in the laboratory and in mouse infection models. Preclinical, not clinical, evidence (Stokes et al., Cell 2020, doi:10.1016/j.cell.2020.01.021).

**Experiments** turn a prediction into evidence. The same holds for generative chemistry: affinity, selectivity, solubility, toxicity and synthesisability must be assessed.

AI can be used at every stage of drug development; the heavier the consequence of error, the more validation is needed.`],
['Klinik ve laboratuvarda örnekler','In the clinic and the laboratory',
`> MASAI mamografi çalışması :: Yapay zekânın radyologları desteklediği randomize İsveç taramasında 2023 güvenlik analizinde ekran okuma yükü %44,3 azaldı ve kanser saptama düşmedi (Lång ve ark., Lancet Oncology 2023, doi:10.1016/S1470-2045(23)00298-X). Bu tarihsel bir çalışma sonucudur; her hastaneye ya da her sisteme kendiliğinden genellenemez.

Laboratuvar görüntülemede yapay zekâ saptama, bölütleme, ölçme ve sınıflandırma yapar: hücre sayımı, koloni saptama, floresan ölçümü. Otomatik sayımı nasıl kontrol edeceğinizi bilin.

**Kendi kendine çalışan laboratuvar:** tasarla → deney yap → ölç → öğren → sonraki deneyi seç. Hedef ve sınırları insan koyar; insan onayı gereken noktayı önceden belirleyin.

Çoklu omik ve kişiye özel tıpta daha çok veri her zaman daha iyi model demek değildir; parti etkisi ve eksik veri sonucu bozabilir.`,
`> MASAI mammography trial :: In a randomised Swedish screening trial with AI supporting radiologists, the 2023 safety analysis found 44.3% fewer screen readings without lower cancer detection (Lång et al., Lancet Oncology 2023, doi:10.1016/S1470-2045(23)00298-X). A historical result, not automatically true elsewhere.

In laboratory imaging AI detects, segments, quantifies and classifies: cell counting, colony detection, fluorescence measurement. Know how you would check an automated count.

**The self-driving laboratory:** design → experiment → measure → learn → choose the next experiment. Humans set goals and boundaries; decide in advance where approval is required.

In multi-omics and precision medicine more data does not always mean a better model; batch effects and missing data distort results.`],
['İkna edici biçimde yanlış','Convincingly wrong',
`Akıcı bir dil yanlış bir iddiayı gizleyebilir. Yanlış cevabı fark etmek kolaydır; **inandırıcı** yanlış cevabı fark etmek zordur.

> Uydurma kaynaklar :: 2023 tarihli bir çalışmada uydurma atıf oranı GPT-3.5 için %55, GPT-4 için %18 bulundu (Walters ve Wilder, Scientific Reports, doi:10.1038/s41598-023-41032-5). Bu oranlar o çalışmaya ve o günkü modellere özgüdür.

Literatür yardımcısı olarak kullanırken: ara, tara, çıkar, karşılaştır; sonra **her kaynağın var olduğunu kontrol et, özgün çalışmayı oku ve iddiayı desteklediğini doğrula.**

**İlişki nedensellik değildir.** A ve B birlikte değişiyorsa A B’yi, B A’yı etkiliyor ya da gizli bir etken ikisini birden etkiliyor olabilir. Mekanizma iddiası örüntü tanımadan fazlasını, yani deneyi ister.`,
`Fluent language can hide a false claim. A wrong answer is easy to spot; a **plausible** wrong answer is not.

> Fabricated references :: A 2023 study found fabricated citations in 55% of cases for GPT-3.5 and 18% for GPT-4 (Walters and Wilder, Scientific Reports, doi:10.1038/s41598-023-41032-5). The rates belong to that study and those models.

As a literature assistant: search, screen, extract, compare; then **check each source exists, read the original and verify it supports the claim.**

**Association is not causation.** If A and B move together, A may affect B, B may affect A, or a hidden factor both. A mechanistic claim needs experiments.`],
['Veri kalitesi ve yanlılık','Data quality and bias',
`Güçlü bir model yanlış sinyali de çok iyi öğrenebilir. Tipik sorunlar:

- Eksik değerler ve yanlış etiketler
- Parti etkileri
- Veri sızıntısı
- Temsil etmeyen örneklem

Model, numuneyi hangi laboratuvarın ürettiğini öğreniyor olabilir mi?

> Yanlı bakım algoritması :: Yaygın kullanılan bir algoritma, sağlık harcamasını ihtiyaç göstergesi olarak aldığı için siyah hastaların ihtiyacını olduğundan düşük tahmin etti. Erişim eşitsizliği harcamayı yanlı bir ölçüt yapmıştı (Obermeyer ve ark., Science 2019, doi:10.1126/science.aax2342).

Ders: **tahmin hedefi** önemlidir.

**Tekrarlanabilirlik için kaydedin:** model ve sürüm, girdi ve istem, parametreler ve ortam, tarih ve çıktı, insanın yaptığı değişiklikler.`,
`A powerful model can learn the wrong signal very well. Typical problems:

- Missing values and wrong labels
- Batch effects
- Data leakage
- Unrepresentative samples

Could the model be learning which laboratory produced the sample?

> A biased care algorithm :: A widely used algorithm underestimated the needs of Black patients because it used cost as a proxy for need. Unequal access made spending a biased measure (Obermeyer et al., Science 2019, doi:10.1126/science.aax2342).

The lesson: the **prediction target** matters.

**For reproducibility record:** model and version, input and prompt, parameters and environment, date and output, human changes.`],
['Ne paylaşıyorsunuz?','What are you sharing?',
`> Senaryo :: Yayımlanmamış bir genom veri setini dış bir yapay zekâ aracına yükleyeceksiniz.

Önce veri sınıfını belirleyin: **kamuya açık · kurum içi · gizli · kişisel ya da hassas.** Yetkinizi, platform koşullarını ve kurum politikasını kontrol edin (WHO, büyük çok modlu modellerin etik ve yönetişim rehberi, 2024).

Fikri mülkiyet ve araştırma güvenliği: yayımlanmamış bulgu, patent alınabilir buluş, kaynak kodu, özel protokol, ortağa ait veri. **Bir veriye erişme izniniz olması, onu bir yapay zekâ hizmetiyle paylaşma izni vermez.** Ortak veri setinde kimin onayı gerektiğini bilin.`,
`> Scenario :: You are about to upload an unpublished genomic data set to an external AI tool.

First classify it: **public · internal · confidential · personal or sensitive.** Check your authority, the platform terms and institutional policy (WHO guidance on ethics and governance of large multi-modal models, 2024).

IP and research security: unpublished findings, patentable inventions, source code, proprietary protocols, partner data. **Permission to access data is not permission to share it with an AI service.** Know whose approval a shared data set needs.`],
['Çift kullanım ve sorumlu kullanım','Dual use and responsible use',
`> İlaç tasarımı ve çift kullanım :: 2022’de bir hesaplamalı gösterim, ilaç keşfi için kullanılan yapay zekânın toksik olabilecek moleküller de önerebildiğini gösterdi (Urbina ve ark., Nature Machine Intelligence, doi:10.1038/s42256-022-00465-9). Tahminler deneyle doğrulanmış silahlar değildi; yine de soru açık: bir bilimsel araç yayımlanmadan önce kötüye kullanım riskini kim değerlendirecek?

Sorumlu kullanım: **kullan → sınırlarını anla → sonucu doğrula → süreci belgele.** Gözetim, hatanın sonucu büyüdükçe artar.

**Kullanmadan önce beş soru** (NIST AI RMF ve WHO rehberinden esinlenen bir sunucu kontrol listesi; resmî bir çerçeve değil):

- **Görev:** ne yapmasını istiyorum?
- **Veri:** ne paylaşıyorum?
- **Risk:** çıktı yanlışsa ne olur?
- **Doğrulama:** nasıl kontrol edeceğim?
- **Kayıt:** süreci belgeleyebiliyor muyum?

Yapay zekâ hız, ölçek ve örüntü tanıma sağlar; bilimsel yargı, yorum, etik ve son karar **insanın sorumluluğudur**.`,
`> Drug design and dual use :: A 2022 computational demonstration showed that AI used for drug discovery could also propose potentially toxic molecules (Urbina et al., Nature Machine Intelligence, doi:10.1038/s42256-022-00465-9). These were not experimentally verified weapons, but the question stands: who assesses misuse risk before a scientific tool is released?

Responsible use: **use it → understand its limits → verify the result → document the process.** Oversight grows with the consequence of error.

**Five questions before using AI** (a presenter’s checklist informed by NIST AI RMF and WHO guidance, not an official framework):

- **Task:** what am I asking it to do?
- **Data:** what am I sharing?
- **Risk:** what if the output is wrong?
- **Verify:** how will I check it?
- **Record:** can I document the process?

AI brings speed, scale and pattern recognition; judgement, interpretation, ethics and final decisions remain **human responsibility**.`]
];

LESSONS.butunluk = [
['Güzel şekil güvenilir olmayabilir','A nice figure is not necessarily reliable',
`Veri bütünlüğü yalnız sahtecilikten kaçınmak değildir; **güvenilir köken** demektir. Üç soru sorun:

- **Güvenilir mi:** ölçüme inanabilir miyiz?
- **İzlenebilir mi:** her dönüşümü yeniden kurabilir miyiz?
- **Tekrarlanabilir mi:** başka bir araştırmacı iş akışını yineleyebilir mi?

| İlke | Anlamı |
| Doğruluk | Ölçümler gözlenen sonucu yansıtır |
| Eksiksizlik | Başarısızlıklar, dışlamalar ve olumsuz sonuçlar kayıtlıdır |
| Tutarlılık | Dosya, etiket, analiz ve şekil birbirini tutar |
| Köken | Her sonucun belgeli bir kaynağı vardır |

Bütünlük veri toplamadan **önce** başlar: soru → protokol → toplama → kalite kontrol → analiz → arşiv.`,
`Data integrity is not only avoiding fraud; it means **trustworthy provenance**. Ask three questions:

- **Reliable:** can we trust the measurement?
- **Traceable:** can we reconstruct every transformation?
- **Reproducible:** could another researcher repeat the workflow?

| Principle | Meaning |
| Accuracy | Measurements reflect what was observed |
| Completeness | Failures, exclusions and negative results are documented |
| Consistency | Files, labels, analyses and figures agree |
| Provenance | Every result has a documented origin |

Integrity begins **before** data collection: question → protocol → acquisition → quality control → analysis → archive.`],
['Deneyden önce yanlılığı önlemek','Preventing bias before the experiment',
`- Birincil çıktıyı ve deney birimini tanımlayın.
- Örneklem büyüklüğü gerekçesini ve planlı karşılaştırmaları yazın.
- Mümkünse randomize edin; toplama ya da analizi körleyin.
- Dahil etme ve **dışlama kurallarını baştan** belirleyin.

**Biyolojik tekrar teknik tekrar değildir.**

| Terim | Anlamı |
| Biyolojik tekrar | Bağımsız hayvan, kültür hazırlığı ya da deney birimi |
| Teknik tekrar | Aynı birimin yinelenen kuyu ya da ölçümü |
| Psödoreplikasyon | Bağımlı gözlemleri bağımsız n saymak |

Aynı ortalamaya sahip sekiz gözlem, dağılım ve bağımsızlık bakımından bambaşka hikâyeler anlatabilir.`,
`- Define the primary outcome and experimental unit.
- Write the sample size rationale and planned comparisons.
- Randomise where feasible; blind acquisition or analysis.
- Specify inclusion and **exclusion rules in advance**.

**Biological is not technical replication.**

| Term | Meaning |
| Biological replicate | Independent animal, preparation or unit |
| Technical replicate | Repeated wells or readings of the same unit |
| Pseudoreplication | Treating dependent observations as independent n |

Eight observations with the same mean can tell very different stories about spread and independence.`],
['Defter ve kimlikler','Notebook and identifiers',
`Laboratuvar defteri deneyi **yeniden kurmaya** yetmelidir:

- Tarih, uygulayıcı, protokol sürümü, numune kimlikleri
- Reaktif ve lot numaraları, cihaz ve ayarlar
- Beklenmeyen olaylar, sapmalar ve başarısızlıklar
- Özgün dosyalara ve analiz betiklerine bağlantı
- Düzeltmeler tarihli ve imzalı; **sessizce üzerine yazmak yok**

Her numune izlenebilir olsun: çalışma → hayvan/parti → numune → ham dosya → şekil paneli.

> Örnek kimlik :: FIRES_2026 / Slice07 / CA3 / run03 / fig2B`,
`A laboratory notebook should be enough to **reconstruct** the experiment:

- Date, operator, protocol version, sample IDs
- Reagents and lot numbers, equipment and settings
- Unexpected events, deviations and failures
- Links to original files and analysis scripts
- Corrections dated and attributed; **no silent overwrites**

Make every sample traceable: study → animal or batch → sample → raw file → figure panel.

> Example ID :: FIRES_2026 / Slice07 / CA3 / run03 / fig2B`],
['Dosya yönetimi ve sinyal işleme','Files and signal processing',
`Özgün dosyalar **salt okunur kanıttır**.

| Klasör | İçerik |
| Ham | Değiştirilmemiş kayıtlar ve cihaz metadata’sı |
| Çalışma | İşlenen kopyalar, betikler, belgelenmiş dönüşümler |
| Çıktı | Tablolar, şekiller, raporlar |

- Anlamlı dosya adları ve düzenli klasör yapısı
- En az bir bağımsız ve **denenmiş** yedek
- Kod ve analiz sürümlerini izleyin
- Veri hassasiyetine uygun erişim izinleri

**Elektrofizyolojide işleme günlüğü sonucun parçasıdır:** örnekleme hızı, kazanç, kayıt filtreleri; çevrim dışı filtre türü ve kesim değerleri; artefakt ve dışlama; olay saptama eşiği; yazılım sürümleri.`,
`Original files are **read-only evidence**.

| Folder | Content |
| Raw | Unmodified recordings and instrument metadata |
| Working | Processed copies, scripts, documented transformations |
| Output | Tables, figures, reports |

- Descriptive file names and a controlled folder structure
- At least one independent, **tested** backup
- Track code and analysis versions
- Permissions matching data sensitivity

**In electrophysiology the processing log is part of the result:** sampling rate, gain, acquisition filters; offline filter type and cut-offs; artefacts and exclusions; detection thresholds; software versions.`],
['Görüntüler','Images',
`Görüntü iyileştirme yorumu değiştirebilir. Özgünü saklayın, gerekçeli işlemi **tüm gruplara aynı** uygulayın ve belirtin.

| Durum | İşlem |
| Çoğunlukla kabul edilir | Tüm görüntüye eşit parlaklık ve kontrast, belirtilmiş kırpma, ayarlı ölçek çubuğu |
| Dikkat ister | Doğrusal olmayan iyileştirme, seçici işlem, birleştirme ve şerit ekleme |
| Kabul edilemez | Öğe kopyalamak ya da silmek; aynı görüntüyü farklı numune gibi göstermek |

Dergi kuralları ve özgün verinin saklanması her zaman koşuldur.

**Western blot şekli şunları korumalı:** kırpılmamış özgün görüntü ve pozlama, şerit kimlikleri ve sırası, moleküler ağırlık, eklenen şeritlerin açık gösterimi, doymamış bantlar, yükleme kontrolü ve biyolojik tekrar.

> Vaka :: Öğrenci yalnız tedavi grubunun kontrastını artırır; zayıf sinyal kontrole benzer görünür. Eşit olmayan ayar yanıltıcıdır. Doğrusu: tek ve gerekçeli görüntü aralığı.`,
`Enhancement can change interpretation. Keep originals, apply justified processing **equally to all groups** and disclose it.

| Status | Operation |
| Usually acceptable | Uniform brightness and contrast, disclosed cropping, calibrated scale bars |
| Requires caution | Nonlinear enhancement, selective processing, composites and spliced lanes |
| Not acceptable | Cloning or removing features; presenting one image as two samples |

Journal policy and preservation of originals always apply.

**A western blot figure should preserve:** the uncropped original and exposure, lane identities and order, molecular weight context, visible splicing, unsaturated bands, loading control and biological replicates.

> Case :: A student raises contrast only in the treated group so a weak signal matches the control. Unequal adjustment misleads. Better: one justified display range.`],
['Dışlama ve istatistik','Exclusions and statistics',
`**Kalite kontrolde kalan numune:** eşikleri önceden tanımlayın, dışlananı ve nedenini kayıtta tutun, analiz edilen sayıyı ve gerekirse duyarlılık analizini bildirin.

**Keşfi doğrulamaya çevirmeyin:**

- Planlı ve keşifsel analizleri ayırın.
- Testi tasarıma ve varsayımlara göre seçin.
- Yalnız p değil, etki büyüklüğü ve belirsizlik verin.
- Çoklu karşılaştırmayı ve tüm ilgili çıktıları açıklayın.
- **Anlamlılık elde etmek için dışlama ölçütünü değiştirmeyin.**

> Vaka :: Bir LFP kaydında hareket artefaktı ve beklenmedik çok olay var. Bölümü çıkarınca p 0,08’den 0,03’e iniyor. Sorun: dışlama önceden tanımlı mıydı, artefakt bağımsız olarak saptanabiliyor mu? Karar: bölümü saklayın, gerekçeli dışlamayı belgeleyin, iki analizi karşılaştırın.`,
`**A sample that fails quality control:** define thresholds in advance, keep excluded samples and reasons, report numbers analysed and sensitivity analyses where useful.

**Do not turn exploration into confirmation:**

- Separate planned from exploratory analyses.
- Choose tests by design and assumptions.
- Report effect sizes and uncertainty, not only p.
- Disclose multiplicity and all relevant outcomes.
- **Never change exclusion criteria to reach significance.**

> Case :: An LFP recording has movement artefact and many events. Removing the segment moves p from 0.08 to 0.03. Was exclusion predefined and is the artefact independently identifiable? Keep the segment, document a justified exclusion, compare both analyses.`],
['Raporlama ve ekip kültürü','Reporting and team culture',
`**Olumsuz sonuç da veridir.** Seçici raporlamadan ve açıklanmayan sonradan kararlardan kaçının.

- Hayvan araştırmasında **ARRIVE 2.0**: tasarım, örneklem, dahil etme ve dışlama, randomizasyon, körleme, istatistik, hayvan özellikleri.
- **FAIR:** bulunabilir, erişilebilir, birlikte çalışabilir, yeniden kullanılabilir.

**Beş dakikalık bütünlük denetimi:**

- Her şeklin özgün dosyasını bulabiliyor muyum?
- Her işleme ve dışlama adımını yeniden kurabiliyor muyum?
- n bağımsız deney birimlerini mi gösteriyor?
- Şekil altı, yöntem ve istatistik tutarlı mı?
- Bir ortak yazar bana sormadan doğrulayabilir mi?

Bütünlük ekip işidir: danışman beklentiyi koyar ve kayıtları inceler; öğrenci özenle belgeler ve kaygısını söyler; kurum eğitim, güvenli sistem ve adil bildirim kanalı sağlar.`,
`**Negative results are data.** Avoid selective reporting and undisclosed post hoc decisions.

- For animal research, **ARRIVE 2.0**: design, sample size, inclusion and exclusion, randomisation, blinding, statistics, animal characteristics.
- **FAIR:** findable, accessible, interoperable, reusable.

**The five-minute integrity audit:**

- Can I find the original file for every figure?
- Can I reconstruct every processing and exclusion step?
- Do n values represent independent units?
- Are legends, methods and statistics consistent?
- Could a co-author verify it without asking me?

Integrity is a team task: supervisors set expectations and review records; students document carefully and raise concerns; institutions provide training, secure systems and fair channels.`]
];

LESSONS.korunma = [
['İnsan unsuru','The human element',
`Verizon’un 2025 Veri İhlali Soruşturmaları Raporu’na göre ihlallerin yaklaşık **%60’ında insan unsuru** var: biri tıklıyor, biri onaylıyor, biri yanlış kişiye gönderiyor ya da kandırılıyor. FBI’ın 2024 raporunda yalnız iş e-postası dolandırıcılığından bildirilen kayıp yaklaşık 2,8 milyar dolar.

Sosyal mühendislik dört şeyden birini yaptırma sanatıdır: bağlantıya **tıkla**, bildirimi **onayla**, kodu **söyle**, dosyayı **gönder**.

En pahalı açık bir insanın iyi niyetidir; bu yüzden savunmanın bir kısmı insandadır.`,
`Verizon’s 2025 Data Breach Investigations Report finds a **human element in about 60%** of breaches: someone clicks, approves, sends to the wrong person or is deceived. The FBI’s 2024 report records about 2.8 billion dollars of losses from business email compromise alone.

Social engineering is the art of getting one of four things done: **click** the link, **approve** the prompt, **read out** the code, **send** the file.

The most expensive hole is someone’s good will, so part of the defence sits with people.`],
['Altı psikolojik kaldıraç','Six psychological levers',
`| Kaldıraç | Örnek mesaj |
| Aciliyet | “24 saat içinde doğrulamazsanız hesabınız kapatılacak.” |
| Otorite | “Rektörlük adına yazıyorum, toplantıdayım.” |
| Korku | “Hesabınızdan şüpheli giriş tespit edildi.” |
| Merak | “2026_maas_tablosu.xlsx ektedir.” |
| Yardımseverlik | “Hocam acil bir işim var, müsait misiniz?” |
| Tanıdıklık | Bildik bir logo, bir meslektaşın adı, bir kongre |

Tek kural: **bir mesaj sizi acele ettiriyorsa, durmak için en iyi andır.**

**Kanallar yalnız e-posta değildir:** SMS ve WhatsApp, telefon araması, gece gelen onay bildirimleri, QR kodlu afiş ve e-posta, kapıda arkanızdan giren “servis”, koridorda “bulunan” USB bellek.`,
`| Lever | Example message |
| Urgency | “Verify within 24 hours or your account closes.” |
| Authority | “Writing for the Rector’s office, I am in a meeting.” |
| Fear | “A suspicious sign-in was detected.” |
| Curiosity | “salary_table_2026.xlsx attached.” |
| Helpfulness | “I have something urgent, are you free?” |
| Familiarity | A known logo, a colleague’s name, a conference |

One rule: **if a message rushes you, that is the best moment to stop.**

**Email is not the only channel:** SMS and WhatsApp, phone calls, night-time approval prompts, QR codes on posters and in email, “service staff” following you through a door, a USB stick “found” in the corridor.`],
['E-postayı okumak','Reading an email',
`> Örnek (kurgusal) :: Gönderen: Bilgi İşlem Daire Başkanlığı <destek@posta-guvenlik.net>. Konu: [ACİL] Hesabınız 24 saat içinde kapatılacak. “Sayın kullanıcı, doğrulama için şifrenizle giriş yapın.”

Beş uyarı işareti:

- Ad kurum adı, **adres kurumun alan adı değil.**
- **Aciliyet ve tehdit:** 24 saat, kapatılacak.
- Adınız yok: “Sayın kullanıcı”.
- **Şifre isteniyor.** Bilgi işlem şifrenizi e-postayla istemez.
- Bağlantının gittiği adres kurumunuz değil. Üzerine gelip okuyun, tıklamayın.`,
`> Example (fictional) :: From: IT Department <support@mail-security.net>. Subject: [URGENT] Your account closes in 24 hours. “Dear user, sign in with your password to verify.”

Five warning signs:

- The name is the institution’s, **the domain is not.**
- **Urgency and threat:** 24 hours, will be closed.
- No name: “Dear user”.
- **A password is requested.** IT does not ask for it by email.
- The link goes elsewhere. Hover and read; do not click.`],
['Akademisyene özel yemler','Lures made for academics',
`Saldırgan günlük işimizi bilir ve taklit eder:

- **Sahte dergi ve kongre:** davet, hızlı yayın, “makale yükleme” sayfasında kurum şifresi.
- **Hakem ve editör daveti:** tanınmış dergi adıyla sahte giriş sayfası.
- **“Ortak çalışalım”:** yayımlanmamış veri, protokol ya da numune istenir.
- **Profesyonel ağlar:** sahte profil önce sohbet eder, sonra danışmanlık ya da gezi teklif eder. İngiltere’de MI5 bir yılda bu ağlarda 10.000’i aşkın gizlenmiş yaklaşım gördüğünü açıkladı (CPNI, “Think Before You Link”, 2022).`,
`Attackers know our daily work and imitate it:

- **Fake journals and conferences:** invitations, fast publication, an “upload” page asking for your institutional password.
- **Reviewer and editor invitations:** a well-known journal name on a fake sign-in page.
- **“Let’s collaborate”:** asking for unpublished data, protocols or samples.
- **Professional networks:** a fake profile chats first, then offers consultancy or a trip. MI5 reported seeing over 10,000 disguised approaches on such networks in a year (CPNI, “Think Before You Link”, 2022).`],
['Dur, doğrula, paylaşma, bildir','Stop, verify, do not share, report',
`- **Dur:** aciliyet, tehdit ya da beklenmedik istek yavaşlama işaretidir.
- **Doğrula:** bildiğiniz numaradan arayın ya da kurum sayfasına kendiniz girin. Mesajdaki bağlantı ve numarayı kullanmayın.
- **Paylaşma:** parola, doğrulama kodu ve beklenmedik onay hiçbir kanaldan verilmez.
- **Bildir:** tıkladıysanız da bildirin.

Bildiren suçlanmaz. Utandığı için susan kişi saldırgana saatler kazandırır.

Teknik destek: oltalamaya dayanıklı MFA (güvenlik anahtarı ya da geçiş anahtarı), kandırıldığınız anda bile hesabınızı korur.`,
`- **Stop:** urgency, threats and unexpected requests mean slow down.
- **Verify:** call a number you already know or open the institution’s page yourself. Never use the link or number in the message.
- **Do not share:** passwords, codes and unexpected approvals are given to no one.
- **Report:** even if you clicked.

Whoever reports is not blamed. Staying silent out of embarrassment gives the attacker hours.

Technical support: phishing-resistant MFA protects your account even when you are fooled.`],
['Yedek: 3-2-1-1-0','Backup: 3-2-1-1-0',
`| Rakam | Koşul | Neye karşı? |
| 3 | Verinin üç kopyası | Tek dosyanın bozulması |
| 2 | İki farklı ortam | Tek tür arıza |
| 1 | Biri bina dışında | Yangın, su baskını |
| 1 | Biri çevrimdışı ya da değiştirilemez | Fidye yazılımı |
| 0 | Geri yüklemede sıfır hata | “Yedek var sanmak” |

Sürekli bağlı ortak sürücü yedek sayılmaz: fidye yazılımı onu da şifreler.

**Bu hafta:** tek bir dosyayı yedekten geri yükleyin ve açıldığını kontrol edin. Ne kadar sürdüğünü not edin.`,
`| Digit | Condition | Protects against |
| 3 | Three copies | One file being damaged |
| 2 | Two kinds of media | One kind of failure |
| 1 | One off site | Fire, flood |
| 1 | One offline or immutable | Ransomware |
| 0 | Zero errors on restore | Merely believing you have a backup |

An always-connected shared drive is not a backup: ransomware encrypts it too.

**This week:** restore one file from backup and check that it opens. Note how long it took.`],
['Yazılı hale getirin','Write it down',
`İyi alışkanlık yazılı olmadığında kişiyle birlikte gider. Kısa bir SOP şunları içerir:

- **Amaç ve kapsam:** hangi riski azaltıyor, kimi kapsıyor?
- **Sorumlular:** kişi adı değil görev.
- **Adımlar:** her satırda tek eylem.
- **Kime, nasıl bildirilir?**
- **Kanıt:** yapıldığını hangi kayıt gösterecek?
- **Gözden geçirme:** olay ve değişiklikten sonra.

Yeni gelen biri okuyup aynı şekilde yapabiliyorsa SOP iyidir. Sitedeki **SOP oluşturucu** aracıyla bir taslak çıkarabilirsiniz.`,
`A good habit that is not written leaves with the person. A short SOP has:

- **Purpose and scope:** which risk, which people?
- **Roles:** functions, not names.
- **Steps:** one action per line.
- **Whom to tell, and how.**
- **Evidence:** which record shows it was done?
- **Review:** after incidents and changes.

An SOP is good if a newcomer can follow it the same way. The **SOP builder** tool on this site gives you a draft.`]
];
