/* 8. modül. Kaynak: Doç. Dr. Ahmet Şevki Taşkıran'ın Sivas 2026 sunumu ve belirtilen yayınlar. */
window.LESSONS.butunluk = [
['Güzel şekil, güvenilir şekil değildir','A beautiful figure is not a reliable figure',
`Veri bütünlüğü yalnız sahtecilikten kaçınmak değildir. Taşkıran'ın tanımıyla **güvenilir köken** demektir: ölçüme inanabilir miyiz, her dönüşümü yeniden kurabilir miyiz, başka biri yineleyebilir mi?

> Ölçek :: Nature'ın 2016 anketinde 1.576 araştırmacının %70'inden fazlası başka birinin deneyini tekrarlayamadığını bildirdi. Bik ve arkadaşları aynı yıl 20.621 makaleyi görsel olarak inceledi; %3,8'inde sorunlu şekil yinelemesi buldu. Bunların en az yarısında kasıtlı değişikliği düşündüren özellikler vardı.

İki sayı farklı şeyler anlatır. İlki geniş bir **alışkanlık** sorunudur: eksik yöntem, zayıf istatistik, kayıp dosya. İkincisinin bir bölümü de dalgınlıktır: yanlış panelin yapıştırılması. Yani büyük kısmı iyi bir iş akışıyla önlenir.

**Dört ilke**

| İlke | Sınama sorusu |
| Doğruluk | Ölçüm gözleneni yansıtıyor mu? |
| Eksiksizlik | Başarısız ve dışlanan denemeler kayıtta mı? |
| Tutarlılık | Dosya, etiket, analiz ve şekil aynı şeyi mi söylüyor? |
| Köken | Bu sayının geldiği dosyayı iki dakikada açabilir misiniz? |

**Neden siber güvenlik eğitiminde?** Kimin neyi ne zaman değiştirdiğini gösteremiyorsanız iki soruya da yanıt veremezsiniz: “Hata mı yaptınız?” ve “Biri kurcaladı mı?” Denetim izi hem dürüst araştırmacıyı korur hem saldırganı ele verir.

**Bütünlük veri toplamadan önce başlar:** soru → protokol → toplama → kalite kontrol → analiz → arşiv. Her ok bir kayıttır.

? Şekliniz doğru ama ham dosya kayıp. Sonuç geçerli mi? :: Doğru olabilir ama gösterilemez. Bir soru geldiğinde “doğruydu” demek kanıt değildir; dergiler özgün dosyayı isteyebilir.`,
`Data integrity is not only avoiding fraud. In Taşkıran's words it means **trustworthy provenance**: can we believe the measurement, can we reconstruct every transformation, could someone else repeat it?

> Scale :: In Nature's 2016 survey more than 70% of 1,576 researchers said they had failed to reproduce someone else's experiment. The same year Bik and colleagues visually examined 20,621 papers and found problematic figure duplication in 3.8%. At least half of these had features suggesting deliberate manipulation.

The two numbers say different things. The first is a broad problem of **habit**: incomplete methods, weak statistics, lost files. Part of the second is also inattention: pasting the wrong panel. So most of it can be prevented by a good workflow.

**Four principles**

| Principle | Test question |
| Accuracy | Does the measurement reflect what was observed? |
| Completeness | Are failed and excluded attempts on record? |
| Consistency | Do file, label, analysis and figure say the same thing? |
| Provenance | Can you open the file this number came from in two minutes? |

**Why in cybersecurity training?** If you cannot show who changed what and when, you can answer neither question: “did you make a mistake?” nor “did someone tamper with it?” An audit trail protects the honest researcher and exposes the attacker.

**Integrity starts before data collection:** question → protocol → acquisition → quality control → analysis → archive. Each arrow is a record.

? Your figure is right but the raw file is lost. Is the result valid? :: It may be right but it cannot be shown. When a question comes, “it was correct” is not evidence; journals may ask for the original file.`],

['n kaçtır? Bağımsızlık sorunu','What is n? The problem of independence',
`Üç fareden onar hücre kaydettiniz. n = 30 mu? Aynı hayvanın hücreleri birbirine benzer; otuz gözleminiz var, ama otuz **bağımsız** gözleminiz yok.

| Terim | Anlamı | Örnek |
| Biyolojik tekrar | Bağımsız deney birimi | Ayrı hayvan, ayrı kültür hazırlığı |
| Teknik tekrar | Aynı birimin yeniden ölçümü | Aynı örnekten üç kuyu |
| Psödoreplikasyon | Bağımlı gözlemleri bağımsız n saymak | 3 fareden 30 hücreye t testi |

**Ne kadar yanıltır?** İki sayı belirler: küme başına gözlem sayısı (m) ve aynı kümedeki gözlemlerin benzerliği (küme içi korelasyon, ICC). **Tasarım etkisi = 1 + (m − 1) × ICC.** Gerçek bilgi, gözlem sayısının bu sayıya bölünmüş hâli kadardır.

Aarts ve arkadaşları 2014'te sinirbilimde iç içe veri kullanan çalışmaların yaygın olduğunu ve bağımlılık yok sayıldığında yanlış pozitif oranının %5'ten çok yukarı çıktığını gösterdi. Lazic de 2010'da aynı sorunu ayrıntılı biçimde ele aldı.

**Çözüm üç yoldan biridir**

- Her hayvan için ortalama alıp hayvan düzeyinde sınayın: basit ve doğrudur.
- Çok düzeyli (karma etkili) model kurun: bilgiyi daha iyi kullanır; bir istatistikçiyle.
- **En etkilisi baştadır:** daha çok hücre değil, daha çok hayvan ya da bağımsız kültür.

Aşağıda sayılarla oynayın. ICC'yi 0,2'ye getirip hücre sayısını artırın: etkin n'nin çok az arttığını göreceksiniz.`,
`You recorded ten cells from each of three mice. Is n = 30? Cells from one animal resemble one another; you have thirty observations, but not thirty **independent** ones.

| Term | Meaning | Example |
| Biological replicate | An independent experimental unit | Separate animals, separate culture preparations |
| Technical replicate | Measuring the same unit again | Three wells from one sample |
| Pseudoreplication | Counting dependent observations as independent n | A t-test on 30 cells from 3 mice |

**How misleading is it?** Two numbers decide: observations per cluster (m) and how alike observations in one cluster are (intraclass correlation, ICC). **Design effect = 1 + (m − 1) × ICC.** The real information is the number of observations divided by this.

In 2014 Aarts and colleagues showed that nested data are common in neuroscience and that ignoring the dependency raises the false positive rate far above 5%. Lazic had discussed the same problem in detail in 2010.

**There are three solutions**

- Take the mean for each animal and test at animal level: simple and correct.
- Fit a multilevel (mixed-effects) model: it uses the information better; do it with a statistician.
- **The most effective one is at the start:** not more cells but more animals or independent cultures.

Play with the numbers below. Set the ICC to 0.2 and raise the number of cells: you will see that the effective n grows very little.`,'nhesap'],

['Ham dosya kanıttır: salt okunur','The raw file is evidence: read-only',
`| Klasör | İçinde | Kim yazar? |
| Ham | Cihazdan çıktığı gibi, metadata'sıyla | Yalnız cihaz |
| Çalışma | Kopyalar, betikler, ara tablolar | Araştırmacı |
| Çıktı | Şekil, tablo, rapor | Betik |

Kural tek cümle: **ham klasördeki hiçbir dosya açılıp kaydedilmez.** Bir elektronik tablo programı dosyayı yalnız açıp kapatırken bile tarihleri ve gen adlarını değiştirebilir.

**Defter deneyi yeniden kurmaya yetmeli:** tarih, uygulayan, protokol sürümü, numune kimliği, lot, cihaz ayarı, beklenmeyen olay. Düzeltme tarihli ve imzalıdır; sessizce üzerine yazılmaz.

**Kimlik zinciri**

> Örnek :: FIRES_2026 / Slice07 / CA3 / run03 / fig2B. Çalışma, dilim, bölge, kayıt ve şekil paneli tek satırda. Ad, hasta bilgisi içermez.

**Kurcalanmadığını nasıl gösterirsiniz?** Özet değeri (hash), dosyanın parmak izidir. Tek bir harf değişse değer baştan sona değişir. Kayıt günü alıp **ayrı bir yerde** saklarsanız yıllar sonra bile karşılaştırabilirsiniz.

> macOS ve Linux :: shasum -a 256 veri_dosyasi.dat

> Windows PowerShell :: Get-FileHash veri_dosyasi.dat -Algorithm SHA256

**Hash neyi göstermez?** Dosyanın doğru olduğunu ya da kimin değiştirdiğini söylemez; yalnız “o günden beri aynı” der. Hash dosyayla aynı klasördeyse dosyayı değiştiren onu da değiştirir. Bu yüzden defterde, e-postada ya da imzalı kayıtta durur.

Aşağıda deneyin: bir harf ekleyin, bir boşluk silin. İsterseniz kendi dosyanızı seçin; dosya bilgisayarınızdan çıkmaz.`,
`| Folder | Contains | Who writes? |
| Raw | As it left the instrument, with metadata | The instrument only |
| Working | Copies, scripts, intermediate tables | The researcher |
| Output | Figures, tables, reports | The script |

The rule is one sentence: **no file in the raw folder is ever opened and saved.** A spreadsheet program can change dates and gene names just by opening and closing a file.

**The notebook must be enough to rebuild the experiment:** date, operator, protocol version, sample ID, lot, instrument settings, unexpected events. Corrections are dated and signed; nothing is silently overwritten.

**The identity chain**

> Example :: FIRES_2026 / Slice07 / CA3 / run03 / fig2B. Study, slice, region, run and figure panel in one line. The name contains no patient information.

**How do you show it was not tampered with?** A hash is a file's fingerprint. Change a single letter and the whole value changes. If you take it on the day of recording and keep it **somewhere else**, you can compare even years later.

> macOS and Linux :: shasum -a 256 data_file.dat

> Windows PowerShell :: Get-FileHash data_file.dat -Algorithm SHA256

**What does a hash not show?** It does not say that the file is right or who changed it, only “the same since that day”. If the hash sits in the same folder, whoever changes the file changes it too. That is why it belongs in the notebook, an email or a signed record.

Try it below: add a letter, delete a space. If you like, choose one of your own files; it does not leave your computer.`,'ozet'],

['Görüntü, bant ve sinyal: düzeltme mi, değiştirme mi?','Image, band and signal: correcting or altering?',
`Her görüntü işlenmiştir; kamera bile seçim yapar. Soru “işledin mi?” değil, **“aynı işlemi herkese uyguladın, sakladın ve söyledin mi?”** sorusudur.

| Durum | İşlem |
| Çoğunlukla kabul edilir | Tüm görüntüye ve tüm gruplara eşit parlaklık ve kontrast; belirtilmiş kırpma; ayarlı ölçek çubuğu |
| Açıklama ister | Doğrusal olmayan işlem (gama), birleştirme, şerit ekleme, gürültü giderme |
| Kabul edilemez | Öğe kopyalamak ya da silmek; aynı görüntüyü farklı numune gibi göstermek |

Dergi kuralı her zaman önce gelir ve özgün dosya her durumda saklanır.

**Alana göre saklanacaklar**

| Yöntem | Yayından önce elinizde olmalı |
| Western blot | Kırpılmamış görüntü, pozlama, şerit sırası, ağırlık belirteci, doymamış bant, yükleme kontrolü |
| Mikroskopi | Özgün dosya ve metadata, aynı kazanç ve pozlama, alan seçme kuralı |
| Elektrofizyoloji | Örnekleme hızı, filtre türü ve kesimleri, artefakt ölçütü, olay eşiği, yazılım sürümü |
| ELISA | Plaka düzeni, ham absorbans, kör düzeltmesi, standart eğri, seyreltme, başarısız kuyular |

**Yapay zekâ ile iyileştirme** ayrı bir uyarı ister. Gürültü giderme ya da çözünürlük artırma modelleri orada olmayan ayrıntıyı **üretebilir**. Ölçüm yapılacak görüntüde kullanılmadan önce doğrulanmalı ve belirtilmelidir.

Bir şekli denetler gibi, aşağıdaki işlemlere karar verin.`,
`Every image is processed; even the camera makes choices. The question is not “did you process it?” but **“did you apply the same processing to all, keep the original and say so?”**

| Status | Operation |
| Usually acceptable | Equal brightness and contrast on the whole image and all groups; disclosed cropping; calibrated scale bar |
| Needs disclosure | Nonlinear operations (gamma), composites, spliced lanes, denoising |
| Not acceptable | Copying or removing features; presenting one image as different samples |

The journal's rules always come first, and the original is kept in every case.

**What to keep, by method**

| Method | Have in hand before publication |
| Western blot | Uncropped image, exposure, lane order, weight marker, unsaturated bands, loading control |
| Microscopy | Original file and metadata, same gain and exposure, rule for choosing fields |
| Electrophysiology | Sampling rate, filter type and cut-offs, artefact criterion, event threshold, software version |
| ELISA | Plate layout, raw absorbance, blank correction, standard curve, dilution, failed wells |

**AI enhancement** needs a separate warning. Denoising or super-resolution models can **generate** detail that was not there. Validate and disclose them before using them on images you will measure.

As if auditing a figure, decide on the operations below.`,'sekil'],

['p değeri 0,08’den 0,03’e inerse','When the p value drops from 0.08 to 0.03',
`> Vaka :: Bir LFP kaydında hareket artefaktı ve beklenmedik çok olay var. Bölümü çıkarınca p 0,08'den 0,03'e iniyor. Öğrenci soruyor: “Çıkarayım mı?”

Yanlış soru: “Çıkarmak doğru mu?” Doğru soru: **“Bu kararı sonucu görmeden de verir miydik?”**

**Üç sınama**

- Dışlama kuralı deneyden önce yazılı mıydı?
- Artefakt, sonuçtan bağımsız bir ölçütle saptanabiliyor mu (örneğin ivmeölçer)?
- Aynı kural öteki gruba da uygulandı mı?

**Karar:** Bölüm saklanır, dışlama gerekçesiyle yazılır, iki analiz yan yana verilir. Sonuç yalnız bir seçimle ayakta duruyorsa bunu okuyucu bilmelidir.

**Keşfi doğrulama gibi sunmayın**

| Dürüst | Yanıltıcı |
| “Planlı birincil analizde fark bulunmadı; keşifsel analizde…” | Yalnız anlamlı çıkanı yazmak |
| Etki büyüklüğü ve güven aralığı | Yalnız “p < 0,05” |
| Kaç karşılaştırma yapıldığını söylemek | Yirmi testten birini seçmek |
| Dışlanan sayısı ve nedeni | “Temsilî veriler gösterilmiştir” |

Yirmi bağımsız testte, hiçbir gerçek etki yokken en az bir “anlamlı” sonuç çıkma olasılığı yaklaşık **%64'tür** (1 − 0,95²⁰).

**Deneyden önce yazılacak beş satır:** birincil çıktı, deney birimi, örneklem gerekçesi, randomizasyon ve körleme, dışlama kuralı. Hayvan araştırmasında ARRIVE 2.0'ın temel on maddesi bunları ister. Ön kayıt, kararın tarihini kanıtlar.

? Olumsuz sonuç kimin işine yarar? :: Aynı şeyi deneyecek gruba yıllar, hayvan ve para kazandırır; meta-analizlerin yanlı çıkmasını önler. Olumsuz sonuç da veridir.`,
`> Case :: An LFP recording has a movement artefact and an unexpectedly high event count. Removing the segment takes p from 0.08 to 0.03. The student asks: “Shall I remove it?”

The wrong question: “Is it right to remove it?” The right one: **“Would we have made this decision without seeing the result?”**

**Three tests**

- Was the exclusion rule written before the experiment?
- Can the artefact be identified by a criterion independent of the result (for example an accelerometer)?
- Was the same rule applied to the other group?

**Decision:** the segment is kept, the exclusion is written down with its reason, and both analyses are given side by side. If the result stands only on one choice, the reader must know.

**Do not present exploration as confirmation**

| Honest | Misleading |
| “The planned primary analysis found no difference; in exploratory analysis…” | Writing only what came out significant |
| Effect size and confidence interval | Only “p < 0.05” |
| Saying how many comparisons were made | Choosing one of twenty tests |
| Number excluded and why | “Representative data are shown” |

In twenty independent tests with no real effect at all, the chance of at least one “significant” result is about **64%** (1 − 0.95²⁰).

**Five lines to write before the experiment:** primary outcome, experimental unit, justification of sample size, randomisation and blinding, exclusion rule. In animal research the ARRIVE 2.0 Essential 10 ask for these. Preregistration proves the date of the decision.

? Who benefits from a negative result? :: It saves years, animals and money for the group about to try the same thing, and it keeps meta-analyses from being biased. A negative result is data too.`],

['Beş dakikalık bütünlük denetimi','The five-minute integrity audit',
`Taşkıran'ın denetimi, göndermeden önceki son beş dakikadır. Bir şekil seçin ve sorun:

- Bu şeklin **özgün dosyasını** şimdi açabiliyor muyum?
- Her işleme ve dışlama adımını **yeniden kurabiliyor** muyum?
- n, bağımsız **deney birimlerini** mi gösteriyor?
- Şekil altı, yöntem ve istatistik **aynı şeyi** mi söylüyor?
- Bir ortak yazar **bana sormadan** doğrulayabilir mi?

Son soru en zorudur. Deneyin: klasörü bir arkadaşınıza verin, tek bir sayıyı bulmasını isteyin, susun.

**Kim ne yapar?**

| Rol | Görev |
| Danışman | Beklentiyi baştan söyler, ayda bir ham kayda bakar, “neden çıkmadı?” yerine “ne gördün?” der |
| Araştırmacı | Özenle belgeler, kaygısını söyler, özgünü saklar |
| Kurum | Güvenli depolama, eğitim, misillemeden koruyan bildirim kanalı |

**Paylaşmak da bütünlüktür.** FAIR ilkeleri: bulunabilir, erişilebilir, birlikte çalışabilir, yeniden kullanılabilir. “Erişilebilir”, herkese açık demek değildir; kimin hangi koşulla erişeceğinin belli olmasıdır.

> Taşkıran'ın kapanışı :: Yalnız sonucu değil, kanıtı koruyun. Özgünü sakla, değişikliği belgele, dürüst bildir.

**Kaynaklar**

- Baker M. 1,500 scientists lift the lid on reproducibility. Nature. 2016;533:452–454. [doi:10.1038/533452a](https://doi.org/10.1038/533452a)
- Bik EM, Casadevall A, Fang FC. The prevalence of inappropriate image duplication in biomedical research publications. mBio. 2016;7(3):e00809-16. [doi:10.1128/mBio.00809-16](https://doi.org/10.1128/mBio.00809-16)
- Lazic SE. The problem of pseudoreplication in neuroscientific studies. BMC Neurosci. 2010;11:5. [doi:10.1186/1471-2202-11-5](https://doi.org/10.1186/1471-2202-11-5)
- Aarts E, Verhage M, Veenvliet JV, Dolan CV, van der Sluis S. A solution to dependency. Nat Neurosci. 2014;17(4):491–496. [doi:10.1038/nn.3648](https://doi.org/10.1038/nn.3648)
- ARRIVE 2.0. PLoS Biol. 2020. [doi:10.1371/journal.pbio.3000410](https://doi.org/10.1371/journal.pbio.3000410)
- Wilkinson MD, ve ark. The FAIR Guiding Principles. Sci Data. 2016;3:160018. [doi:10.1038/sdata.2016.18](https://doi.org/10.1038/sdata.2016.18)
- Bu modül Doç. Dr. Ahmet Şevki Taşkıran'ın Sivas 2026 sunumundan geliştirilmiştir.`,
`Taşkıran's audit is the last five minutes before submission. Choose one figure and ask:

- Can I open the **original file** of this figure now?
- Can I **reconstruct** every processing and exclusion step?
- Does n represent independent **experimental units**?
- Do the legend, methods and statistics say **the same thing**?
- Could a co-author verify it **without asking me**?

The last question is the hardest. Try it: give the folder to a colleague, ask them to find a single number, and stay silent.

**Who does what?**

| Role | Task |
| Supervisor | States expectations early, looks at raw records monthly, asks “what did you see?” rather than “why did it not work?” |
| Researcher | Documents carefully, voices concerns, keeps the original |
| Institution | Secure storage, training, a reporting channel that protects against retaliation |

**Sharing is integrity too.** The FAIR principles: findable, accessible, interoperable, reusable. “Accessible” does not mean open to all; it means that who can have access, and on what conditions, is clear.

> Taşkıran's closing :: Protect the evidence, not just the conclusion. Keep originals, document changes, report honestly.

**Sources**

- Baker M. 1,500 scientists lift the lid on reproducibility. Nature. 2016;533:452–454. [doi:10.1038/533452a](https://doi.org/10.1038/533452a)
- Bik EM, Casadevall A, Fang FC. The prevalence of inappropriate image duplication in biomedical research publications. mBio. 2016;7(3):e00809-16. [doi:10.1128/mBio.00809-16](https://doi.org/10.1128/mBio.00809-16)
- Lazic SE. The problem of pseudoreplication in neuroscientific studies. BMC Neurosci. 2010;11:5. [doi:10.1186/1471-2202-11-5](https://doi.org/10.1186/1471-2202-11-5)
- Aarts E, Verhage M, Veenvliet JV, Dolan CV, van der Sluis S. A solution to dependency. Nat Neurosci. 2014;17(4):491–496. [doi:10.1038/nn.3648](https://doi.org/10.1038/nn.3648)
- ARRIVE 2.0. PLoS Biol. 2020. [doi:10.1371/journal.pbio.3000410](https://doi.org/10.1371/journal.pbio.3000410)
- Wilkinson MD, et al. The FAIR Guiding Principles. Sci Data. 2016;3:160018. [doi:10.1038/sdata.2016.18](https://doi.org/10.1038/sdata.2016.18)
- This module was developed from Assoc. Prof. Dr. Ahmet Şevki Taşkıran's Sivas 2026 talk.`]
];
window.QUIZ.butunluk = [
 ['Üç fareden onar hücre ölçtünüz ve soru tedavinin hayvana etkisi. Bağımsız birim sayısı kaçtır?','You measured ten cells from each of three mice and ask how a treatment affects the animal. How many independent units are there?','3','3','30','30','10','10','Aynı hayvanın hücreleri bağımlıdır; model buna göre kurulur ya da hayvan ortalaması alınır.','Cells of one animal are dependent; model this or use animal means.'],
 ['ICC 0,2 iken hayvan başına hücreyi 10’dan 50’ye çıkarmak ne sağlar?','With an ICC of 0.2, what does raising cells per animal from 10 to 50 achieve?','Etkin n’yi çok az artırır','It raises the effective n only slightly','Etkin n’yi beş katına çıkarır','It multiplies the effective n by five','Hayvan sayısını azaltır','It reduces the number of animals','Tasarım etkisi de büyür; hayvan eklemek daha çok bilgi verir.','The design effect grows too; adding animals gives more information.'],
 ['Özet değeri (hash) neyi gösterir?','What does a hash show?','Dosyanın o günden beri değişmediğini','That the file has not changed since that day','Verinin doğru olduğunu','That the data are correct','Dosyayı kimin değiştirdiğini','Who changed the file','Doğruluk ve kimlik için defter ve denetim izi gerekir.','For correctness and identity you need the notebook and an audit trail.'],
 ['Hash neden dosyayla aynı klasörde saklanmaz?','Why is the hash not kept in the same folder as the file?','Dosyayı değiştiren onu da değiştirebilir','Whoever changes the file can change it too','Çok yer kaplar','It takes too much space','Okunamaz hâle gelir','It becomes unreadable','Defter, e-posta ya da imzalı kayıt bağımsız bir yerdir.','A notebook, email or signed record is an independent place.'],
 ['Yalnız tedavi grubunun kontrastı artırılmış. Değerlendirme?','Contrast was raised only in the treatment group. Your assessment?','Yanıltıcı; işlem tüm gruplara eşit uygulanmalı','Misleading; processing must be equal for all groups','Kabul edilebilir','Acceptable','Şekil altında belirtilirse uygun','Fine if stated in the legend','Eşit olmayan işlem karşılaştırmayı bozar; belirtmek bunu düzeltmez.','Unequal processing breaks the comparison; disclosure does not repair it.'],
 ['Gerçek etki yokken 20 bağımsız testte en az bir p < 0,05 çıkma olasılığı?','With no real effect, the chance of at least one p < 0.05 in 20 independent tests?','Yaklaşık %64','About 64%','%5','5%','%20','20%','1 − 0,95²⁰ ≈ 0,64. Kaç karşılaştırma yaptığınızı söyleyin.','1 − 0.95²⁰ ≈ 0.64. Say how many comparisons you made.'],
 ['Artefaktlı bir bölümü dışlamak ne zaman savunulabilir?','When can excluding an artefact be defended?','Kural sonuçtan bağımsız ve önceden belirlenmişse','If the rule is independent of the result and set in advance','p değeri küçülüyorsa','If the p value gets smaller','Danışman isterse','If the supervisor wants it','Karar sonucu görmeden de verilebilmeliydi.','You should have been able to decide without seeing the result.'],
 ['Ham veri klasörüne kim yazar?','Who writes to the raw data folder?','Yalnız cihaz','The instrument only','Bütün ekip','The whole team','Danışman','The supervisor','İnsanlar okur; düzeltme yeni bir dosya olur.','People read; a correction becomes a new file.'],
 ['Yapay zekâ ile gürültü giderilmiş görüntüde temel sorun nedir?','What is the main problem with AI-denoised images?','Var olmayan ayrıntı üretebilir','It may generate detail that was not there','Dosya küçülür','The file gets smaller','Renkler kaybolur','Colours are lost','Ölçümden önce doğrulanmalı ve belirtilmelidir.','Validate and disclose it before measuring.'],
 ['FAIR’deki “erişilebilir” ne demektir?','What does “accessible” in FAIR mean?','Kimin hangi koşulla erişeceği bellidir','It is clear who can have access and on what conditions','Herkese açıktır','It is open to everyone','Kâğıda basılmıştır','It has been printed','Hassas veri de FAIR olabilir.','Sensitive data can be FAIR too.']
];
