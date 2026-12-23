/* 3. modül. Kaynak: Prof. Dr. Ahmet Altun'un Sivas ve Çorum 2026 sunumları, Prof. Dr. Gökçe Merey'in sunumu ve çalıştay el kitabı. */
window.LESSONS.korunma = [
['Neden insan üzerinden gelirler?','Why do they come through people?',
`Güvenlik duvarını aşmak zaman ister. Birine “şu kodu okur musunuz?” demek bir dakika sürer. Verizon'un 2025 raporuna göre ihlallerin yaklaşık **%60'ında insan unsuru** var. FBI'ın 2024 raporunda yalnız iş e-postası dolandırıcılığından bildirilen kayıp yaklaşık 2,8 milyar dolar.

Sosyal mühendislik, size dört eylemden birini yaptırma işidir: **tıkla, onayla, söyle, gönder.** Mesajın hikâyesi değişir, istenen eylem değişmez. Hikâyeyi değil, **eylemi** okuyun.

**Üç aşama, hepsi göz önünde**

| Aşama | Ne yapar? | Laboratuvar örneği |
| Araştırır | Açık bilgiyi toplar | Personel sayfası, ihale ilanı, makaledeki cihaz modeli |
| İlişki kurar | Tanıdık ve yardımsever görünür | “Dizileyicinizin servis mühendisiyim, geçen ayki bakım için arıyorum” |
| İstismar eder | Küçük bir istekte bulunur | “Pazartesiden önce şu uzaktan destek aracını kurar mısınız?” |

İkinci aşama tehlikeli kısımdır, çünkü henüz kötü bir şey istenmemiştir. Doğru model adını bilmek kimlik kanıtı değildir; model adı makalenizde yazıyor.

**Altı psikolojik kaldıraç**

| Kaldıraç | Cümle |
| Aciliyet | “24 saat içinde doğrulamazsanız hesabınız kapatılacak.” |
| Otorite | “Rektörlük adına yazıyorum, toplantıdayım.” |
| Korku | “Hesabınızdan şüpheli giriş tespit edildi.” |
| Merak | “2026_maas_tablosu.xlsx ektedir.” |
| Yardımseverlik | “Hocam acil bir işim var, müsait misiniz?” |
| Tanıdıklık | Bildik logo, bir meslektaşın adı |

> İmza :: Tek tek kaldıraçlar masum olabilir. **Aciliyet ile gizlilik birlikte** geliyorsa (“hemen yapın, kimseye söylemeyin”) durun. Gerçek bir kurum bu ikisini aynı anda istemez.

? En dikkatli kişi bile neden kanar? :: Çünkü mesaj dikkatli olduğu anda gelmez. Cuma 17.30'da, ders arasında, telefondan okunur. Savunma dikkat değil, yorgunken de işleyen bir alışkanlık ve teknik destektir.`,
`Getting past a firewall takes time. Asking someone “could you read me that code?” takes a minute. According to Verizon's 2025 report about **60% of breaches involve the human element**. In the FBI's 2024 report, losses reported from business email compromise alone were about 2.8 billion dollars.

Social engineering is the work of making you do one of four things: **click, approve, tell, send.** The story changes; the action requested does not. Read the **action**, not the story.

**Three stages, all in plain sight**

| Stage | What do they do? | Laboratory example |
| Research | Collect open information | Staff page, tender notice, instrument model in a paper |
| Build a relationship | Appear familiar and helpful | “I am your sequencer's service engineer, calling about last month's maintenance” |
| Exploit | Make a small request | “Could you install this remote support tool before Monday?” |

The second stage is the dangerous one, because nothing bad has been asked yet. Knowing the right model name is not proof of identity; the model is in your paper.

**Six psychological levers**

| Lever | Sentence |
| Urgency | “If you do not verify within 24 hours your account will be closed.” |
| Authority | “I am writing on behalf of the Rectorate, I am in a meeting.” |
| Fear | “A suspicious login to your account was detected.” |
| Curiosity | “2026_salary_table.xlsx is attached.” |
| Helpfulness | “Professor, I have something urgent, are you available?” |
| Familiarity | A known logo, a colleague's name |

> The signature :: Each lever may be innocent on its own. When **urgency and secrecy come together** (“do it now, tell nobody”), stop. A real institution does not ask for both at once.

? Why does even the most careful person fall for it? :: Because the message does not arrive when they are careful. It is read on a phone, between classes, on Friday at 17:30. The defence is not attention but a habit that works when you are tired, plus technical support.`],

['Adresi sondan okumak','Reading an address from the end',
`Bir bağlantının kime ait olduğunu görünüşü değil, **alan adı** söyler. Kural: adresin ilk eğik çizgisinden hemen önceki kısma bakın ve **sondan geriye** okuyun. Aşağıdakiler kurgusaldır; kurumun alanı **universite.edu.tr** olsun.

| Adres | Gerçek sahibi | Hile |
| posta.universite.edu.tr/giris | Kurum | Yok |
| universite.edu.tr.giris-dogrula.com | giris-dogrula.com | Kurum adı başa süs olarak konmuş |
| universite-edu.com | Başka biri | Nokta yerine tire |
| unıversite.edu.tr | Başka biri | Noktasız ı |
| giris-dogrula.com/universite.edu.tr | giris-dogrula.com | Kurum adı eğik çizgiden sonra |

**Gönderen satırında iki bilgi vardır.** Görünen ad serbestçe yazılır: “Bilgi İşlem Daire Başkanlığı”. Adres ise asıl kimliktir. Telefon ekranı çoğu zaman yalnız adı gösterir; ada dokunup adresi açın.

**Yeşil kilit ne demek değildir?** Kilit simgesi bağlantının şifreli olduğunu söyler, karşıdakinin dürüst olduğunu söylemez. Sahte sitelerin de kilidi vardır.

**Karekod ve kısa bağlantı** adresi gizler. Kamera önizlemesindeki adresi okumadan açmayın. Afişteki karekodun üstüne etiket yapıştırılmış olabilir.

**Ek dosyalar.** Beklemediğiniz arşiv dosyası, “içeriği etkinleştir” isteyen belge ve çift uzantı (rapor.pdf.exe) üç açık işarettir. Laboratuvarda en sık kılıf “sonuç raporu”, “kargo bildirimi” ve “proforma”dır.

> Artık yazım hatası beklemeyin :: Yapay zekâ ile yazılan sahte mesajlar kusursuz Türkçeyle ve doğru unvanla gelebilir. Dil düzgünlüğü güven işareti değildir. Adres, istek ve kanal bakılacak üç yerdir.

? rektorluk.universite.edu.tr.dosya-paylas.net kime ait? :: dosya-paylas.net alanının sahibine. Baştaki kurum adını herkes yazabilir.`,
`What tells you who owns a link is not how it looks but its **domain name**. The rule: look at the part just before the first single slash and read **backwards from the end**. The examples are fictional; suppose the institution's domain is **universite.edu.tr**.

| Address | Real owner | Trick |
| posta.universite.edu.tr/giris | The institution | None |
| universite.edu.tr.giris-dogrula.com | giris-dogrula.com | The institution's name placed in front as decoration |
| universite-edu.com | Someone else | A hyphen instead of a dot |
| unıversite.edu.tr | Someone else | Dotless ı |
| giris-dogrula.com/universite.edu.tr | giris-dogrula.com | The institution's name after the slash |

**The sender line holds two things.** The display name can be typed freely: “IT Department”. The address is the real identity. Phone screens often show only the name; tap it to open the address.

**What does the padlock not mean?** It says the connection is encrypted, not that the other side is honest. Fake sites have padlocks too.

**QR codes and short links** hide the address. Do not open them without reading the address in the camera preview. A sticker may have been placed over the QR code on a poster.

**Attachments.** An unexpected archive file, a document that asks you to “enable content” and a double extension (report.pdf.exe) are three clear signs. In laboratories the most common disguises are “results report”, “delivery notice” and “proforma”.

> Stop expecting spelling mistakes :: Fake messages written with AI can arrive in perfect language with the right title. Good grammar is not a sign of trust. The three things to look at are the address, the request and the channel.

? Who owns rektorluk.universite.edu.tr.dosya-paylas.net? :: The owner of dosya-paylas.net. Anyone can put the institution's name in front.`],

['Gelen kutusu: işaretleri siz bulun','The inbox: find the signs yourself',
`Okumak ile yapmak aynı şey değildir. Aşağıdaki gelen kutusunda altı mesaj var; bazıları gerçek, bazıları tuzak. Hepsi kurgusaldır.

**Her mesajda iki iş yapın:**

- **Karar verin:** güvenli mi, şüpheli mi?
- **Şüpheliyse kanıtı gösterin:** mesajın içinde sizi uyaran parçalara dokunun. Gerekçesiz şüphe, bir sonraki mesajda işe yaramaz.

Kendinizi sınarken iki hatadan da kaçının. Tuzağı kaçırmak bir hatadır; **gerçek mesajı tuzak sanmak** da öyledir. Her şeyi şüpheli sayan ekip bir süre sonra uyarıları okumaz ve gerçek duyuruyu da kaçırır.

> Öğreten soru :: “Bu mesaj benden hangi eylemi istiyor ve bu eylemi, mesajı hiç kullanmadan başka bir yoldan yapabilir miyim?” Yanıt evetse o yolu kullanın: adresi kendiniz yazın, numarayı kendi rehberinizden çevirin.`,
`Reading and doing are not the same thing. The inbox below holds six messages; some are genuine, some are traps. All are fictional.

**Do two things with each message:**

- **Decide:** safe or suspicious?
- **If suspicious, show the evidence:** tap the parts of the message that warn you. Suspicion without a reason will not help with the next one.

Avoid both mistakes. Missing a trap is one; **taking a genuine message for a trap** is the other. A team that suspects everything soon stops reading warnings and misses the real announcement too.

> The question that teaches :: “Which action does this message want from me, and can I do it another way without using the message at all?” If yes, use that way: type the address yourself, dial the number from your own contacts.`,'kutu'],

['Yalnız e-posta değil: telefon, onay, kapı','Not only email: phone, approval, the door',
`**Telefon.** “Cihaz servisinden arıyorum, uzaktan bağlanmam için telefonunuza gelen 6 haneli kodu okur musunuz?” O kod sizin hesabınızın anahtarıdır; onu isteyen hiç kimse destek ekibi değildir. Yanıtınız hazır olsun: **“Sizi firmanın bilinen numarasından geri arayacağım.”** Gerçek mühendis buna alınmaz.

**Ses ve görüntü de taklit edilebilir.** Yöneticinizin sesini duymak artık kimlik kanıtı değildir. Para, veri ya da erişim isteyen her çağrı ikinci bir kanaldan doğrulanır. Ekipte önceden kararlaştırılmış bir doğrulama sorusu işe yarar.

**Onay yağmuru.** Gece arka arkaya gelen giriş onayları, parolanızın çalındığını gösterir. Reddedin, parolayı değiştirin, bildirin. Ayrıntısı 4. modülde.

**Kapı.** Elinde koli olan birine kapıyı tutmak naziktir; ama kartlı girişin anlamını ortadan kaldırır. Kural herkese aynı uygulanırsa kabalık olmaz: “Kartınızı okutur musunuz, bizde kural böyle.”

**Akademisyene özel yemler**

| Yem | Asıl istenen | Güvenli yol |
| Sahte dergi ya da kongre | “Makale yükleme” sayfasında kurum parolası | Derginin sayfasına kendiniz gidin; kurum parolasını hiçbir dergiye yazmayın |
| Hakem ya da editör daveti | Sahte giriş sayfasına tıklama | Editör sistemine kendi yer iminizden girin |
| “Ortak çalışalım” | Yayımlanmamış veri, protokol, numune | Kurumsal adresini doğrulayın; 7. modüldeki ortak değerlendirmesi |
| Profesyonel ağ | Önce sohbet, sonra danışmanlık ya da gezi | Kimi temsil ettiğini sorun, araştırma ofisine danışın |

İngiltere'de MI5, bir yılda profesyonel ağlarda 10.000'i aşkın gizlenmiş yaklaşım gördüğünü açıkladı (CPNI, 2022).

? “Rektör yardımcısı” WhatsApp'tan yazıyor: toplantıda, sizden hediye kartı kodları istiyor. Doğruysa ayıp olur diye çekiniyorsunuz. :: Bilinen numarasını arayın ya da sekreterliğini arayın. Gerçekse sizi takdir eder. Doğrulamayı ayıp sayan kurum, saldırganın işini kolaylaştırır.`,
`**Phone.** “I am calling from instrument service; could you read me the 6-digit code sent to your phone so I can connect remotely?” That code is the key to your account; nobody who asks for it is a support team. Have your answer ready: **“I will call you back on the company's known number.”** A real engineer will not be offended.

**Voice and video can be imitated too.** Hearing your manager's voice is no longer proof of identity. Any call that asks for money, data or access is verified through a second channel. A verification question agreed in advance within the team helps.

**The rain of approvals.** Login approvals arriving one after another at night show that your password has been stolen. Deny, change the password, report. Details are in module 4.

**The door.** Holding the door for someone carrying a box is polite, but it cancels the meaning of card access. If the rule is the same for everyone it is not rude: “Could you scan your card, that is our rule.”

**Lures made for academics**

| Lure | What they really want | Safe route |
| Fake journal or congress | Your institutional password on a “manuscript upload” page | Go to the journal's page yourself; never give the institutional password to a journal |
| Reviewer or editor invitation | A click to a fake login page | Enter the editorial system from your own bookmark |
| “Let's collaborate” | Unpublished data, protocol, sample | Verify the institutional address; partner assessment in module 7 |
| Professional network | Chat first, then consultancy or a trip | Ask whom they represent, consult the research office |

In the UK, MI5 reported seeing more than 10,000 disguised approaches on professional networks in one year (CPNI, 2022).

? The “vice-rector” writes on WhatsApp: in a meeting, asks you for gift card codes. You hesitate because it would be embarrassing if true. :: Call their known number or their office. If it is real they will appreciate it. An institution that finds verification rude makes the attacker's work easier.`],

['Dur, doğrula, paylaşma, bildir; tıkladıysan da bildir','Stop, verify, do not share, report; report even if you clicked',
`| Adım | Nasıl yapılır? |
| **Dur** | Acele ettiren mesaj, durmak için en iyi andır |
| **Doğrula** | Bildiğiniz numara ya da kendi yazdığınız adres; mesajdaki numara ve bağlantı değil |
| **Paylaşma** | Parola, doğrulama kodu, beklenmedik onay hiçbir kanaldan verilmez |
| **Bildir** | Tek dokunuş ya da tek numara; ekran görüntüsüyle |

**Tıkladınız. Şimdi ne olacak?** Zaman sırası önemlidir:

| Ne oldu? | İlk 10 dakikada |
| Yalnız bağlantıya tıkladım | Sayfayı kapat, bildir |
| Parolamı yazdım | Başka cihazdan parolayı değiştir, açık oturumları kapat, bildir |
| Kodu ya da onayı verdim | Hemen telefonla BT'yi ara; oturumu onlar kapatsın |
| Dosyayı açtım | Bilgisayarı ağdan ayır, açık bırak, ara |
| Para ya da veri gönderdim | Bankayı ya da veri koruma sorumlusunu hemen ara; saati yaz |

Aynı parolayı başka yerde kullandıysanız orada da değiştirin. Saldırgan ilk olarak bunu dener.

**Bildirim neden bir kişiyi değil, herkesi korur?** Aynı mesaj kırk kişiye gitmiştir. İlk bildiren kişi sayesinde BT adresi engeller ve kalan otuz dokuz kişi mesajı hiç görmez.

**Kurum tarafının ödevi.** Tek bir bildirim adresi, bildirene aynı gün kısa bir yanıt ve ayda bir “bu ay yakaladıklarımız” notu. Sahte mesaj denemesi (simülasyon) yapılacaksa amaç öğretmek olmalı; tıklayanları listeleyip duyurmak bildirimi öldürür.

> Ölçü :: Tıklama oranından daha değerli gösterge **ilk bildirime kadar geçen süredir.** Beş dakika, elli kişiyi kurtarabilir.`,
`| Step | How is it done? |
| **Stop** | A message that rushes you is the best moment to stop |
| **Verify** | A number you know or an address you type; not the number and link in the message |
| **Do not share** | Passwords, verification codes and unexpected approvals are never given through any channel |
| **Report** | One tap or one number, with a screenshot |

**You clicked. What now?** The order in time matters:

| What happened? | In the first 10 minutes |
| I only clicked the link | Close the page, report |
| I typed my password | Change it from another device, end open sessions, report |
| I gave the code or the approval | Phone IT at once; let them end the session |
| I opened the file | Take the computer off the network, leave it on, call |
| I sent money or data | Call the bank or the data protection officer at once; write down the time |

If you used the same password elsewhere, change it there too. That is what the attacker tries first.

**Why does reporting protect everyone, not just one person?** The same message went to forty people. Thanks to the first report IT blocks the address and the other thirty-nine never see it.

**The institution's homework.** One reporting address, a short reply to the reporter the same day and a monthly note of “what we caught”. If you run phishing simulations the aim should be to teach; listing and announcing those who clicked kills reporting.

> A measure :: More valuable than the click rate is the **time to the first report.** Five minutes can save fifty people.`],

['Kandırıldığınızda sizi kurtaran: yedek','What saves you when you are deceived: backup',
`Bir gün biri kanacak. Bu yüzden insan katmanının altına iki ağ gerilir: oltalamaya dayanıklı ikinci faktör (4. modül) ve **geri dönebileceğiniz bir yedek**.

**3-2-1-1-0**

| Rakam | Koşul | Neye karşı? |
| 3 | Verinin üç kopyası | Tek dosyanın bozulması |
| 2 | İki farklı ortam | Tek tür arıza |
| 1 | Biri bina dışında | Yangın, su baskını |
| 1 | Biri çevrim dışı ya da değiştirilemez | Fidye yazılımı |
| 0 | Geri yüklemede sıfır hata | “Yedek var” sanmak |

**Plan iki soruyla başlar.** En fazla ne kadarlık veriyi yeniden üretebilirim (RPO)? En geç ne zaman yeniden çalışmalıyım (RTO)?

| Veri | RPO | RTO | Plan |
| Numune envanteri | 1 gün | 4 saat | Günlük yedek, haftalık çevrim dışı kopya |
| Ham cihaz verisi | Her ölçüm | 3 gün | Otomatik aktarım, değiştirilemez depo |
| Analiz kodu | 1 gün | 1 gün | Sürüm denetimi ve uzak kopya |
| Cihaz ayarı ve yöntemi | Her değişiklik | 2 gün | Ayar dışa aktarımı, kurulum dosyaları |

Son satır en çok unutulandır. Veri geri gelir ama onu üreten yöntem dosyası yoksa deney yeniden başlayamaz.

**On dakikalık sınama.** Bugün bir dosya seçin, yedekten başka bir klasöre geri yükleyin, açın, özgünüyle karşılaştırın. Dört şey yazın: tarih, dosya, süre, sonuç. Bu tek satır, “yedeğimiz var” cümlesini kanıta çevirir.

? Taşınabilir diske her Cuma kopya alıyorsunuz ve disk hep takılı duruyor. Eksik ne? :: Takılı disk çevrim dışı değildir; bilgisayarla birlikte şifrelenir. Kopyadan sonra çıkarın, kilitli bir dolaba koyun.

**Kaynaklar**

- Verizon. 2025 Data Breach Investigations Report; Nisan 2025.
- FBI Internet Crime Complaint Center. 2024 Internet Crime Report; Nisan 2025.
- UK Cabinet Office ve CPNI. Think Before You Link; 17 Mayıs 2022.
- Salahdine F, Kaabouch N. Social engineering attacks: a survey. Future Internet. 2019;11(4):89. [doi:10.3390/fi11040089](https://doi.org/10.3390/fi11040089)
- Swanson M, ve ark. NIST SP 800-34r1; 2010. [doi:10.6028/NIST.SP.800-34r1](https://doi.org/10.6028/NIST.SP.800-34r1)`,
`One day someone will be deceived. That is why two nets are stretched under the human layer: a phishing-resistant second factor (module 4) and **a backup you can return to**.

**3-2-1-1-0**

| Digit | Condition | Against what? |
| 3 | Three copies of the data | One file being corrupted |
| 2 | Two different media | One type of failure |
| 1 | One off site | Fire, flood |
| 1 | One offline or immutable | Ransomware |
| 0 | Zero errors on restore | Believing “we have a backup” |

**The plan starts with two questions.** How much data can I afford to produce again (RPO)? By when must I be working again (RTO)?

| Data | RPO | RTO | Plan |
| Sample inventory | 1 day | 4 hours | Daily backup, weekly offline copy |
| Raw instrument data | Every measurement | 3 days | Automatic transfer, immutable storage |
| Analysis code | 1 day | 1 day | Version control and a remote copy |
| Instrument settings and methods | Every change | 2 days | Exported settings, installation files |

The last row is forgotten most. The data come back, but without the method file that produced them the experiment cannot restart.

**A ten-minute test.** Choose one file today, restore it from the backup to a different folder, open it and compare it with the original. Write four things: date, file, time taken, result. That single line turns “we have a backup” into evidence.

? You copy to an external disk every Friday and the disk stays plugged in. What is missing? :: A connected disk is not offline; it is encrypted together with the computer. Unplug it after copying and lock it away.

**Sources**

- Verizon. 2025 Data Breach Investigations Report; April 2025.
- FBI Internet Crime Complaint Center. 2024 Internet Crime Report; April 2025.
- UK Cabinet Office and CPNI. Think Before You Link; 17 May 2022.
- Salahdine F, Kaabouch N. Social engineering attacks: a survey. Future Internet. 2019;11(4):89. [doi:10.3390/fi11040089](https://doi.org/10.3390/fi11040089)
- Swanson M, et al. NIST SP 800-34r1; 2010. [doi:10.6028/NIST.SP.800-34r1](https://doi.org/10.6028/NIST.SP.800-34r1)`,'yedekplan']
];
window.QUIZ.korunma = [
 ['giris.universite.edu.tr.dogrula-net.com adresi kime aittir?','Who owns the address giris.universite.edu.tr.dogrula-net.com?','dogrula-net.com alanının sahibine','The owner of dogrula-net.com','Üniversiteye','The university','Devletin internet kurumuna','The state internet authority','Alan adı sondan okunur; baştaki kurum adını herkes yazabilir.','The domain is read from the end; anyone can put the institution’s name in front.'],
 ['Hangi ikili en güçlü uyarı işaretidir?','Which pair is the strongest warning sign?','Aciliyet ve gizlilik','Urgency and secrecy','Selam ve imza','A greeting and a signature','Logo ve tarih','A logo and a date','“Hemen yapın, kimseye söylemeyin” doğrulamanızı engellemek içindir.','“Do it now, tell nobody” is meant to stop you verifying.'],
 ['Tarayıcıdaki kilit simgesi neyi gösterir?','What does the padlock in the browser show?','Bağlantının şifreli olduğunu','That the connection is encrypted','Sitenin dürüst olduğunu','That the site is honest','Sitenin kuruma ait olduğunu','That the site belongs to the institution','Sahte siteler de şifreli bağlantı kullanır.','Fake sites use encrypted connections too.'],
 ['Parolanızı sahte sayfaya yazdınız. İlk iş?','You typed your password into a fake page. What first?','Başka bir cihazdan parolayı değiştirip bildirmek','Change it from another device and report','Ertesi günü beklemek','Wait until the next day','Mesajı silmek','Delete the message','Dakikalar önemlidir; açık oturumlar da kapatılmalıdır.','Minutes matter; open sessions must be ended too.'],
 ['Servis mühendisi cihaz modelinizi doğru söylüyor. Bu ne kanıtlar?','The service engineer names your instrument model correctly. What does this prove?','Hiçbir şey; model makalede ve ihalede yazıyor','Nothing; the model is in the paper and the tender','Gerçek mühendis olduğunu','That they are a real engineer','Sözleşmenin sürdüğünü','That the contract is valid','Açık bilgi kimlik kanıtı değildir; bilinen numaradan geri aranır.','Open information is not proof of identity; call back on a known number.'],
 ['Mesaj kusursuz Türkçeyle yazılmış. Ne sonuç çıkarırsınız?','The message is written in perfect language. What do you conclude?','Dil düzgünlüğü güven göstermez; adres, istek ve kanala bakarım','Good language shows nothing; I look at address, request and channel','Güvenlidir','It is safe','Kesinlikle sahtedir','It is certainly fake','Yapay zekâ dil hatalarını ortadan kaldırdı; eski ipucu artık işe yaramıyor.','AI has removed language mistakes; the old clue no longer works.'],
 ['Hangisi bildirim kültürünü en çok zayıflatır?','Which weakens a reporting culture most?','Tıklayanların adını duyurmak','Announcing the names of those who clicked','Bildirene aynı gün yanıt vermek','Replying to the reporter the same day','Tek bir bildirim adresi olması','Having a single reporting address','İnsanlar utanınca susar; saldırgan zaman kazanır.','People go silent when shamed; the attacker gains time.'],
 ['Sürekli takılı harici disk 3-2-1-1-0’daki hangi koşulu karşılamaz?','Which condition of 3-2-1-1-0 does a permanently connected external disk fail?','Çevrim dışı ya da değiştirilemez kopya','The offline or immutable copy','Üç kopya','Three copies','İki farklı ortam','Two different media','Bağlı olan her şey fidye yazılımının erişimindedir.','Everything connected is within reach of ransomware.'],
 ['Hakem daveti geldi, dergi tanıdık. Güvenli yol?','A reviewer invitation arrives from a journal you know. The safe route?','Editör sistemine kendi yer iminizden girmek','Enter the editorial system from your own bookmark','Bağlantıya tıklayıp kurum parolasını yazmak','Click the link and type the institutional password','Daveti meslektaşa iletmek','Forward the invitation to a colleague','Mesajı kullanmadan aynı işi yapabiliyorsanız o yol güvenlidir.','If you can do the same thing without using the message, that is the safe way.'],
 ['Gerçek bir BT duyurusunu tuzak sandınız ve bildirdiniz. Bu nasıl değerlendirilir?','You took a genuine IT notice for a trap and reported it. How should this be seen?','Yararlı; BT duyurularını daha tanınır yazmayı öğrenir','As useful; IT learns to write more recognisable notices','Suç olarak','As an offence','Gereksiz iş olarak','As wasted effort','Yanlış alarm ucuzdur. Yine de her şeyi şüpheli saymak uyarı yorgunluğu yaratır.','A false alarm is cheap. Still, suspecting everything creates alert fatigue.']
];
