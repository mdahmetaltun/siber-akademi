/* 9. modül. Kaynak: Prof. Dr. Gökçe Merey'in Sivas 2026 sunumu, Prof. Dr. Ahmet Altun'un AI RMF sunumu ve belirtilen yayınlar. */
window.LESSONS.yz = [
['Tahmin kanıt değildir','A prediction is not evidence',
`Yapay zekâ geniş bir alandır; **makine öğrenmesi** onun, **derin öğrenme** makine öğrenmesinin bir parçasıdır. **Üretken yapay zekâ** metin, görüntü, kod ya da molekül üretir. Laboratuvarda hepsiyle karşılaşırsınız: hücre sayan yazılım, dizi tahmini, özet çıkaran sohbet aracı.

Merey'in sunumundaki ortak çizgi şudur: **model hipotez üretir, deney kanıt üretir.**

| Vaka | Modelin yaptığı | Kanıtı kim verdi? |
| Halisin (2020) | Bilinen bir bileşiğin antibakteriyel olabileceğini öngördü | Kültür ve fare enfeksiyon deneyleri; klinik kanıt değil |
| AlphaFold 3 (2024) | Moleküler komplekslerin yapısını öngörür | Güven puanı yol gösterir, deneysel yapı doğrular |
| MASAI (2023) | Mamografide radyoloğu destekledi | Randomize çalışma: okuma yükü %44,3 azaldı, saptama düşmedi |

Üçüncü satır neden daha güçlü? Çünkü model değil, **modelin iş akışındaki etkisi** sınandı; hem de karşılaştırmalı biçimde. Yine de sonuç o ülkenin tarama düzenine aittir; başka hastaneye kendiliğinden taşınmaz.

**Hatanın bedeli doğrulamayı belirler**

| İş | Yanlışsa ne olur? | Gereken doğrulama |
| E-posta dilini düzeltmek | Küçük utanç | Okumak yeter |
| Hücre saymak | Yanlış deney sonucu | Elle sayılmış alt kümeyle karşılaştırma |
| Varyant yorumlamak | Yanlış tanı | Bağımsız uzman ve doğrulanmış yöntem |
| Kapalı döngü deney robotu | Fiziksel zarar | Sınırlar, insan onay noktası, durdurma düğmesi |

> Merey'in üçlüsü :: Yapay zekâ olağan işi **yapabilir**, karmaşık bilimsel işe **yardım edebilir**; etik ve güvenlik açısından kritik kararı **insan verir.**

? “Kendi kendine çalışan laboratuvar” ne zaman durmalı? :: Yeni bir tehlike sınıfına, tanımlı aralık dışındaki koşula ya da model belirsizliğinin yüksek olduğu bir adıma geçerken. Bu noktalar deneyden önce yazılır.`,
`Artificial intelligence is a broad field; **machine learning** is part of it and **deep learning** part of machine learning. **Generative AI** produces text, images, code or molecules. You meet all of them in the laboratory: software that counts cells, sequence prediction, a chat tool that writes summaries.

The common line in Merey's talk is this: **the model produces a hypothesis, the experiment produces evidence.**

| Case | What the model did | Who supplied the evidence? |
| Halicin (2020) | Predicted that a known compound could be antibacterial | Culture and mouse infection experiments; not clinical evidence |
| AlphaFold 3 (2024) | Predicts the structure of molecular complexes | The confidence score guides, experimental structure confirms |
| MASAI (2023) | Supported radiologists in mammography | A randomised trial: reading workload fell 44.3%, detection did not decline |

Why is the third row stronger? Because it tested not the model but **its effect in the workflow**, and did so with a comparison. Even so, the result belongs to that country's screening programme and does not transfer to another hospital by itself.

**The cost of an error decides the verification**

| Task | If it is wrong? | Verification needed |
| Polishing an email | Slight embarrassment | Reading it |
| Counting cells | A wrong experimental result | Comparison with a hand-counted subset |
| Interpreting a variant | A wrong diagnosis | An independent expert and a validated method |
| A closed-loop laboratory robot | Physical harm | Limits, a human approval point, a stop button |

> Merey's triad :: AI **can do** routine work, **can assist** complex science; **humans must decide** what is critical for ethics and safety.

? When should a “self-driving laboratory” stop? :: On moving to a new hazard class, to conditions outside the defined range, or to a step where the model is very uncertain. These points are written before the experiment.`],

['“%95 doğru” ne demek?','What does “95% accurate” mean?',
`Bir ürün tanıtımında ya da makalede bu cümleyi görünce durun. Tek sayı dört ayrı şeyi gizler.

| Soru | Neden önemli? |
| Hangi veride ölçüldü? | Eğitim verisinde başarı ezberdir |
| Durum ne kadar yaygın? | Nadir durumda doğruluk anlamsızlaşır |
| Hangi hata daha çok? | Kaçırmak ile boşuna alarm vermek aynı değildir |
| Kimlerde ölçüldü? | Başka merkez, cihaz ya da toplulukta düşebilir |

**Yaygınlık tuzağı.** Görülme sıklığı %1 olan bir hastalık için herkese “yok” diyen model %99 doğrudur ve hiçbir hastayı yakalamaz. Aşağıdaki hesaplayıcıda duyarlılık ve özgüllüğü %95'e, yaygınlığı %1'e getirin: pozitif çıkan her altı kişiden yaklaşık **biri** gerçekten hastadır.

**Veri sızıntısı** başka bir tuzaktır: modelin sınavda göreceği bilgi, çalışırken eline geçmiştir. Aynı hastanın iki görüntüsü eğitim ve test kümelerine dağılmışsa model hastalığı değil hastayı tanır. Kapoor ve Narayanan 2023'te sızıntının 17 alanda 294 makaleyi etkilediğini derledi.

**Yanlış şeyi öğrenmek.** Obermeyer ve arkadaşları 2019'da yaygın bir sağlık algoritmasının, ihtiyaç yerine **harcamayı** tahmin ettiği için siyah hastaların ihtiyacını düşük gösterdiğini buldu. Kod doğruydu, hedef yanlıştı. Laboratuvarda karşılığı parti etkisidir: model hastalığı değil, numuneyi hangi laboratuvarın hazırladığını öğrenir.

? Modeliniz kendi verinizde %97, komşu hastanede %71. İlk neye bakarsınız? :: Numune hazırlama, cihaz ve hasta profili farkına; sonra eğitim ve test ayrımında hasta düzeyinde sızıntı olup olmadığına.`,
`When you see this sentence in a brochure or a paper, stop. A single number hides four things.

| Question | Why does it matter? |
| On which data was it measured? | Success on training data is memorising |
| How common is the condition? | Accuracy loses meaning for rare conditions |
| Which error is more frequent? | Missing a case and a false alarm are not the same |
| In whom was it measured? | It may fall at another centre, on another instrument or in another population |

**The prevalence trap.** For a disease with a prevalence of 1%, a model that tells everyone “no” is 99% accurate and catches no patient. In the calculator below set sensitivity and specificity to 95% and prevalence to 1%: about **one** in every six people who test positive is really ill.

**Data leakage** is another trap: information the model will see in the exam reached it while studying. If two images of one patient are split between training and test sets, the model recognises the patient, not the disease. In 2023 Kapoor and Narayanan compiled 294 papers in 17 fields affected by leakage.

**Learning the wrong thing.** In 2019 Obermeyer and colleagues found that a widely used health algorithm underestimated the needs of Black patients because it predicted **spending** rather than need. The code was right, the target was wrong. In the laboratory the counterpart is the batch effect: the model learns not the disease but which laboratory prepared the sample.

? Your model scores 97% on your data and 71% at the neighbouring hospital. What do you look at first? :: Differences in sample preparation, instrument and patients; then whether the training and test split leaked at patient level.`,'yaygin'],

['İnandırıcı yanlış','Convincingly wrong',
`Yanlış cevabı fark etmek kolaydır, **inandırıcı** yanlış cevabı fark etmek zordur. Dil modeli bilgi deposundan okumaz; olası bir sonraki sözcüğü üretir. Bu yüzden doğru bildiği şeyle uydurduğu şeyi **aynı güvenle** söyler.

> Ölçülmüş hâli :: Walters ve Wilder'in 2023 çalışmasında uydurma atıf oranı GPT-3.5 için %55, GPT-4 için %18'di. Bu oranlar o çalışmaya ve o günkü modellere aittir; yeni araçlar arama yapabildiği için oran değişir, sorun bitmez.

**Uydurma kaynak nasıl görünür?** Gerçek dergi, gerçek bir yazar, doğru görünen yıl ve var olmayan bir başlık. Parçaların gerçek olması kaynağı gerçek yapmaz.

**Dört kapılı denetim**

| Kapı | Nasıl? | Geçemezse |
| Var mı? | DOI'yi doi.org'da açın; başlık ve yazar uyuyor mu? | Silin |
| Doğru mu aktarılmış? | Özeti değil, ilgili bölümü okuyun | Düzeltin |
| İddiayı taşır mı? | Hayvan deneyi insan etkinliğini göstermez | İddiayı küçültün |
| Hâlâ geçerli mi? | Geri çekilmiş ya da düzeltilmiş mi? | Belirtin ya da çıkarın |

Bu sitedeki her DOI de aynı yolla denetlendi; siz de birini seçip deneyin.

**Kod da bir iddiadır.** Üretilen analiz kodunu çalışıyor diye kabul etmeyin. Sonucunu bildiğiniz küçük bir veriyle sınayın, sınır durumlarını deneyin, anlamadığınız satırı kullanmayın. Önerilen **paket adları** da uydurma olabilir; saldırganlar o adla zararlı paket yayımlayabilir. Kurmadan önce paketin gerçek ve bilinen olduğunu doğrulayın.

**İlişki neden değildir.** A ile B birlikte değişiyorsa A B'yi, B A'yı ya da gizli bir C ikisini etkiliyor olabilir. Bunları ayıran şey daha iyi model değil, deneydir.

? Araç “kaynaklarını kontrol ettim, hepsi doğru” diyor. :: O da üretilmiş bir cümledir. Denetim modelin dışında yapılır.`,
`A wrong answer is easy to spot; a **convincing** wrong answer is not. A language model does not read from a store of facts; it generates the likely next word. So it states what it knows and what it invents **with the same confidence.**

> Measured :: In Walters and Wilder's 2023 study the rate of fabricated citations was 55% for GPT-3.5 and 18% for GPT-4. These rates belong to that study and the models of that day; newer tools can search, so the rate changes, but the problem does not end.

**What does a fabricated reference look like?** A real journal, a real author, a plausible year and a title that does not exist. Real parts do not make a real reference.

**A check with four gates**

| Gate | How? | If it fails |
| Does it exist? | Open the DOI at doi.org; do title and authors match? | Delete it |
| Is it reported correctly? | Read the relevant section, not the abstract | Correct it |
| Does it carry the claim? | An animal experiment does not show efficacy in humans | Reduce the claim |
| Is it still valid? | Retracted or corrected? | Say so or remove it |

Every DOI on this site was checked in the same way; choose one and try it.

**Code is a claim too.** Do not accept generated analysis code because it runs. Test it on small data with a known result, try the edge cases, and do not use a line you do not understand. Suggested **package names** can be invented as well, and attackers may publish a malicious package under that name. Confirm that a package is real and known before installing it.

**Association is not causation.** If A and B change together, A may affect B, B may affect A, or a hidden C may affect both. What separates these is not a better model but an experiment.

? The tool says “I checked my sources, all are correct”. :: That too is a generated sentence. Checking is done outside the model.`],

['Ne yüklüyorsunuz?','What are you uploading?',
`Bir metni sohbet aracına yapıştırmak, onu tanımadığınız bir şirkete e-postayla göndermekle aynı şeydir. Kolay olduğu için öyle hissettirmez.

**Yüklemeden önce üç soru**

- **Verinin sınıfı ne?** Açık, kurum içi, gizli, kişisel ya da özel nitelikli.
- **Aracın koşulu ne?** Girdiler saklanıyor mu, eğitimde kullanılıyor mu, hangi ülkede? Kurumsal sözleşmeli sürümle ücretsiz kişisel hesap farklıdır.
- **Yetkim var mı?** Veriye erişme izniniz, onu bir yapay zekâ hizmetiyle **paylaşma izni değildir.** Ortak projede ortağın da onayı gerekir.

| Veri | Herkese açık araç | Kurumca onaylı araç |
| Yayımlanmış makale | Telif koşuluna uyarak evet | Evet |
| Yayımlanmamış sonuç | Hayır | Politika izin veriyorsa |
| Hasta ya da genom verisi | Hayır | Yalnız hukuki dayanak, sözleşme ve onayla |
| Hakem olarak gelen makale | Hayır | Dergi açıkça izin vermedikçe hayır |
| Parola, erişim anahtarı | Asla | Asla |

**Çoğu iş veri olmadan yapılır.** Gerçek tablo yerine sütun adlarını ve üç satır uydurma değer verin; kodu öyle yazdırıp kendi bilgisayarınızda çalıştırın.

**Saldırı yüzeyi olarak yapay zekâ.** Araç dışarıdan metin okuyorsa, o metnin içine gizlenmiş bir talimat da okur (**istem enjeksiyonu**). E-postalarınıza ve dosyalarınıza erişen bir yardımcıya, okuduğu bir PDF “şu dosyayı dışarı gönder” diyebilir. Kural: yardımcıya verdiğiniz yetki, en kötü okuyacağı belgeye verdiğiniz yetkidir.

Aşağıda sekiz istek var; ne yaparsınız?`,
`Pasting a text into a chat tool is the same as emailing it to a company you do not know. Because it is easy, it does not feel that way.

**Three questions before uploading**

- **Which class are the data?** Public, internal, confidential, personal or special category.
- **What are the tool's terms?** Are inputs stored, used for training, and in which country? A version under an institutional contract differs from a free personal account.
- **Am I authorised?** Permission to access data is **not permission to share** them with an AI service. In a joint project the partner must agree too.

| Data | Public tool | Tool approved by the institution |
| Published paper | Yes, respecting copyright | Yes |
| Unpublished results | No | If policy allows |
| Patient or genomic data | No | Only with a legal basis, contract and approval |
| Manuscript received as a reviewer | No | No, unless the journal explicitly allows it |
| Password, access key | Never | Never |

**Most work can be done without the data.** Give the column names and three rows of made-up values instead of the real table; have the code written that way and run it on your own computer.

**AI as an attack surface.** If a tool reads text from outside, it also reads an instruction hidden in that text (**prompt injection**). A PDF read by an assistant with access to your email and files may tell it to “send this file out”. The rule: the authority you give the assistant is the authority you give the worst document it will read.

Eight requests follow; what do you do?`,'yzveri'],

['Dört işlevle yönetmek: AI RMF','Managing with four functions: the AI RMF',
`Yasaklamak kullanımı durdurmaz, gizler. NIST'in Yapay Zekâ Risk Yönetimi Çerçevesi (AI RMF 1.0, 2023) dört işlevle düzen kurar:

| İşlev | Laboratuvar karşılığı | Çıktı |
| **Yönet** (Govern) | Kim karar verir, ne serbest, ne yasak? | Bir sayfalık politika |
| **Haritala** (Map) | Hangi araç, hangi işte, hangi veriyle? | Kullanım kaydı |
| **Ölç** (Measure) | Hata oranı, yanlılık, sapma | Doğrulama sonucu |
| **Ele al** (Manage) | Sınırla, izle, durdur | Karar ve gözden geçirme tarihi |

2024'te yayımlanan üretken yapay zekâ profili (AI 600-1), uydurma içerik, veri gizliliği ve bilgi güvenliği gibi riskleri ayrıca ele alır.

**Çift kullanım.** Urbina ve arkadaşları 2022'de ilaç keşfi için kullanılan bir üretken modelin hedefi ters çevrildiğinde toksik olabilecek moleküller de önerebildiğini gösterdi. Bunlar sınanmış silahlar değil, tahminlerdi. Sorun teknik olmaktan çok yönetimseldir: **bir aracı yayımlamadan önce kötüye kullanımı kim, hangi ölçütle değerlendirecek?**

**Yayında dürüstlük**

- Yapay zekâ yazar olamaz; çünkü sorumluluk üstlenemez. ICMJE ve COPE'nin ortak tutumu budur.
- Kullanımı derginin istediği yerde belirtin: araç, sürüm, hangi iş.
- Dil düzeltmesi ile veri üretmek aynı şey değildir; ikincisi yöntem bölümüne girer.

**Kullanım kaydınızı kurun.** Aşağıya laboratuvarınızda kullanılan iki ya da üç aracı yazın. Kimsenin bildirmediği bir araç çıkarsa ayıplamayın; kaydın işe yaradığının işaretidir.`,
`Banning does not stop use; it hides it. NIST's AI Risk Management Framework (AI RMF 1.0, 2023) sets things in order with four functions:

| Function | In the laboratory | Output |
| **Govern** | Who decides, what is allowed, what is not? | A one-page policy |
| **Map** | Which tool, for which task, with which data? | A register of uses |
| **Measure** | Error rate, bias, drift | Validation result |
| **Manage** | Restrict, monitor, stop | Decision and review date |

The generative AI profile published in 2024 (AI 600-1) also covers risks such as fabricated content, data privacy and information security.

**Dual use.** In 2022 Urbina and colleagues showed that a generative model used in drug discovery could propose potentially toxic molecules when its goal was reversed. These were predictions, not tested weapons. The problem is one of governance more than technology: **who will assess misuse before a tool is released, and by which criteria?**

**Honesty in publishing**

- AI cannot be an author because it cannot take responsibility. This is the shared position of ICMJE and COPE.
- Disclose use where the journal asks: tool, version, which task.
- Language editing is not the same as generating data; the latter belongs in the methods section.

**Build your register.** Enter two or three tools used in your laboratory below. If a tool turns up that nobody had reported, do not blame anyone; it shows that the register works.`,'yzkayit'],

['Kullanmadan önce beş soru','Five questions before you use it',
`Prof. Merey'in kapanış listesi, büyük çerçevelerin cebe sığan hâlidir:

| Soru | İyi yanıt örneği |
| **Görev:** Ne yapmasını istiyorum? | “Bu yöntem paragrafını İngilizce sadeleştir” |
| **Veri:** Ne paylaşıyorum? | “Yayımlanmış metin, kişisel veri yok” |
| **Risk:** Yanlışsa ne olur? | “Anlam kayar, okuyucu yanılır” |
| **Doğrulama:** Nasıl kontrol edeceğim? | “Özgünle satır satır karşılaştırarak” |
| **Kayıt:** Süreci belgeleyebiliyor muyum? | “Tarih, araç, sürüm, istem deftere” |

Üçüncü sorunun yanıtı ağırlaştıkça dördüncünün yanıtı da ağırlaşmalıdır.

**Yinelenebilirlik kaydı.** Yapay zekâ destekli bir analiz için saklayın: model ve sürüm, girdi ve istem, ayarlar ve ortam, tarih, çıktı, insanın yaptığı değişiklik. Aynı istem yarın farklı yanıt verebilir; kayıt sonucu dondurmaz ama **izlenebilir** kılar.

**Laboratuvar için bir sayfalık politika taslağı**

- Serbest: dil düzeltme, genel açıklama, uydurma veriyle kod yazdırma.
- Onayla: yayımlanmamış veriyle analiz, yalnız kurumca onaylı araçta.
- Yasak: hasta ya da genom verisini, hakemlik dosyasını, parolayı dış araca yüklemek.
- Zorunlu: çıktıyı kullanan kişi doğrular ve adını yazar.
- Bildirim: yanlışlıkla yükleme olursa aynı gün, suçlama olmadan.

? Bir öğrenci hasta listesini sohbet aracına yapıştırdı, sonra fark etti. İlk adım? :: Bildirir. Konuşma silinir, araçtan silme istenir, veri koruma sorumlusu 72 saatlik değerlendirmeyi başlatır. Sonra kök neden: onaylı bir araç var mıydı?

**Kaynaklar**

- Stokes JM, ve ark. Cell. 2020. [doi:10.1016/j.cell.2020.01.021](https://doi.org/10.1016/j.cell.2020.01.021) · Abramson J, ve ark. Nature. 2024. [doi:10.1038/s41586-024-07487-w](https://doi.org/10.1038/s41586-024-07487-w)
- Lång K, ve ark. (MASAI). Lancet Oncol. 2023. [doi:10.1016/S1470-2045(23)00298-X](https://doi.org/10.1016/S1470-2045%2823%2900298-X)
- Kapoor S, Narayanan A. Patterns. 2023;4(9):100804. [doi:10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804)
- Obermeyer Z, ve ark. Science. 2019. [doi:10.1126/science.aax2342](https://doi.org/10.1126/science.aax2342)
- Walters WH, Wilder EI. Sci Rep. 2023. [doi:10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)
- Urbina F, ve ark. Nat Mach Intell. 2022. [doi:10.1038/s42256-022-00465-9](https://doi.org/10.1038/s42256-022-00465-9)
- NIST AI RMF 1.0. [doi:10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1) · Üretken YZ profili. [doi:10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)
- Bu modül Prof. Dr. Gökçe Merey'in Sivas 2026 sunumundan ve Prof. Dr. Ahmet Altun'un AI RMF sunumundan geliştirilmiştir.`,
`Prof. Merey's closing list is the pocket version of the large frameworks:

| Question | Example of a good answer |
| **Task:** What am I asking it to do? | “Simplify the English of this methods paragraph” |
| **Data:** What am I sharing? | “Published text, no personal data” |
| **Risk:** What if it is wrong? | “The meaning shifts and misleads the reader” |
| **Verify:** How will I check it? | “Line by line against the original” |
| **Record:** Can I document the process? | “Date, tool, version, prompt in the notebook” |

The heavier the answer to the third question, the heavier the answer to the fourth must be.

**A record for reproducibility.** For an AI-assisted analysis keep: model and version, input and prompt, settings and environment, date, output, changes made by a human. The same prompt may give a different answer tomorrow; the record does not freeze the result but makes it **traceable**.

**A one-page draft policy for the laboratory**

- Allowed: language editing, general explanations, having code written with made-up data.
- With approval: analysis with unpublished data, only in a tool approved by the institution.
- Not allowed: uploading patient or genomic data, a manuscript under review or a password to an outside tool.
- Required: whoever uses the output verifies it and signs their name.
- Reporting: an accidental upload is reported the same day, without blame.

? A student pasted a patient list into a chat tool and then realised. The first step? :: They report it. The conversation is deleted, deletion is requested from the provider, and the data protection officer starts the 72-hour assessment. Then the root cause: was there an approved tool?

**Sources**

- Stokes JM, et al. Cell. 2020. [doi:10.1016/j.cell.2020.01.021](https://doi.org/10.1016/j.cell.2020.01.021) · Abramson J, et al. Nature. 2024. [doi:10.1038/s41586-024-07487-w](https://doi.org/10.1038/s41586-024-07487-w)
- Lång K, et al. (MASAI). Lancet Oncol. 2023. [doi:10.1016/S1470-2045(23)00298-X](https://doi.org/10.1016/S1470-2045%2823%2900298-X)
- Kapoor S, Narayanan A. Patterns. 2023;4(9):100804. [doi:10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804)
- Obermeyer Z, et al. Science. 2019. [doi:10.1126/science.aax2342](https://doi.org/10.1126/science.aax2342)
- Walters WH, Wilder EI. Sci Rep. 2023. [doi:10.1038/s41598-023-41032-5](https://doi.org/10.1038/s41598-023-41032-5)
- Urbina F, et al. Nat Mach Intell. 2022. [doi:10.1038/s42256-022-00465-9](https://doi.org/10.1038/s42256-022-00465-9)
- NIST AI RMF 1.0. [doi:10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1) · Generative AI Profile. [doi:10.6028/NIST.AI.600-1](https://doi.org/10.6028/NIST.AI.600-1)
- This module was developed from Prof. Dr. Gökçe Merey's Sivas 2026 talk and Prof. Dr. Ahmet Altun's AI RMF talk.`]
];
window.QUIZ.yz = [
 ['Görülme sıklığı %1, duyarlılık ve özgüllük %95. Pozitif çıkan bir kişinin gerçekten hasta olma olasılığı?','Prevalence 1%, sensitivity and specificity 95%. The chance that a person who tests positive is really ill?','Yaklaşık %16','About 16%','%95','95%','%99','99%','Nadir durumda yanlış pozitifler gerçek pozitifleri sayıca geçer.','For a rare condition false positives outnumber true positives.'],
 ['Halisin çalışması neyi gösterdi?','What did the halicin study show?','Tahminin deneyle sınandığı klinik öncesi bir kanıtı','Preclinical evidence in which a prediction was tested by experiment','İnsanda klinik etkinliği','Clinical efficacy in humans','Deneyin gereksizleştiğini','That experiments are no longer needed','Model aday gösterdi, kanıtı kültür ve hayvan deneyleri verdi.','The model pointed to a candidate; culture and animal experiments gave the evidence.'],
 ['Aynı hastanın görüntüleri hem eğitim hem test kümesinde. Sorun nedir?','Images of the same patient are in both training and test sets. What is the problem?','Veri sızıntısı; başarı olduğundan yüksek görünür','Data leakage; performance looks better than it is','Veri azdır','There are too few data','Sorun yoktur','There is no problem','Ayrım hasta düzeyinde yapılmalıdır.','The split must be made at patient level.'],
 ['Bir kaynağın gerçek olduğunu en iyi ne gösterir?','What shows best that a reference is real?','DOI’nin aynı başlık ve yazarla açılması','The DOI opening to the same title and authors','Derginin tanınmış olması','The journal being well known','Aracın “kontrol ettim” demesi','The tool saying “I checked”','Gerçek parçalar uydurma bir bütün oluşturabilir.','Real parts can make up a fabricated whole.'],
 ['Hakem olarak size gelen makaleyi özetletmek için sohbet aracına yüklemek?','Uploading a manuscript you are reviewing to a chat tool for a summary?','Gizliliği bozar; dergi açıkça izin vermedikçe yapılmaz','Breaches confidentiality; not done unless the journal explicitly allows it','Zamandan kazandırır, uygundur','Saves time, so it is fine','Yazar adları silinirse uygundur','Fine if the authors’ names are removed','Makale size emanettir, sizin değildir.','The manuscript is entrusted to you; it is not yours.'],
 ['Gerçek veriyi paylaşmadan kod yazdırmanın yolu?','How can you have code written without sharing real data?','Sütun adları ve birkaç uydurma satır vermek','Give column names and a few made-up rows','Tabloyu ekran görüntüsü olarak yüklemek','Upload the table as a screenshot','Yalnız ilk yüz hastayı yüklemek','Upload only the first hundred patients','Kod kendi bilgisayarınızda, gerçek veriyle çalışır.','The code runs on your own computer with the real data.'],
 ['İstem enjeksiyonu nedir?','What is prompt injection?','Aracın okuduğu metne gizlenmiş talimat','An instruction hidden in text the tool reads','Uzun istem yazmak','Writing a long prompt','Modeli yeniden eğitmek','Retraining the model','Yardımcının yetkisi, okuyacağı en kötü belgeye göre sınırlanır.','Limit the assistant’s authority by the worst document it will read.'],
 ['Yapay zekâ neden makale yazarı olamaz?','Why can AI not be an author?','Sorumluluk üstlenemez','It cannot take responsibility','İngilizcesi yetersizdir','Its English is poor','Ücret ister','It wants payment','ICMJE ve COPE’nin ortak tutumu budur; kullanım açıkça belirtilir.','This is the shared position of ICMJE and COPE; use is disclosed.'],
 ['AI RMF’de “hangi araç, hangi iş, hangi veri” kaydı hangi işlevin çıktısıdır?','In the AI RMF, a record of “which tool, which task, which data” is the output of which function?','Haritala','Map','Ele al','Manage','Kurtar','Recover','Haritalanmayan kullanım yönetilemez. “Kurtar” ise CSF işlevidir.','Use that is not mapped cannot be managed. “Recover” is a CSF function.'],
 ['Yapay zekâyı tümüyle yasaklamanın en olası sonucu?','The most likely result of a complete ban on AI?','Kullanımın gizlenmesi','Use goes into hiding','Kullanımın bitmesi','Use ends','Verinin kendiliğinden korunması','Data are protected automatically','Onaylı bir araç ve açık kural, yasaktan daha çok korur.','An approved tool and a clear rule protect more than a ban.']
];
