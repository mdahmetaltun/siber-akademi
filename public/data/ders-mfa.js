/* 4. modül. Kaynak: Prof. Dr. Ahmet Altun'un Sivas 2026 MFA alıştırması ve Çorum altyapı sunumu. */
window.LESSONS.mfa = [
['Kimlik, yeni kapıdır','Identity is the new door',
`Eskiden güvenlik binanın kapısındaydı. Bugün laboratuvarın verisi bulutta, cihazı uzaktan yönetiliyor, öğrencisi evden bağlanıyor. Geriye tek sabit kapı kaldı: **“bu kişi gerçekten o mu ve buna yetkisi var mı?”**

> Change Healthcare, 2024 :: Saldırganlar çalınmış kimlik bilgileriyle, çok faktörlü doğrulaması **olmayan** bir uzaktan erişim portalından girdi. ABD Sağlık Bakanlığı'na bildirilen rakama göre yaklaşık 192,7 milyon kişinin verisi etkilendi. Kurumda başka yerlerde doğrulama vardı; bu portalda yoktu.

Vakanın dersi “MFA açın” değil, **“istisna bırakmayın”**dır. Saldırgan en güçlü kapıyı değil, unutulanı arar.

**İki ayrı soru**

| | Kimlik doğrulama | Yetkilendirme |
| Soru | Sen kimsin? | Ne yapabilirsin? |
| Araç | Parola, anahtar, parmak izi | Rol, izin, süre |
| Hatası | Başkası sizin yerinize girer | Doğru kişi, yapmaması gerekeni yapar |

Bir laboratuvarda ikisi de gerekir: hesabını çok iyi koruyan bir öğrenci, gereğinden fazla yetkiyle yanlışlıkla bütün müşteri klasörünü silebilir.

**Bir hesabın yaşam döngüsü**

- **Açılış:** kişiye özel, rolüne göre, onaylayanı yazılı.
- **Değişim:** görev değişince eski izinler **alınır**, yenileri eklenir. Biriken izin en sık görülen sorundur.
- **Gözden geçirme:** altı ayda bir “bu kişi hâlâ gerekli mi?”
- **Kapanış:** ayrılış günü; bulut paylaşımı, VPN, LIMS, kart ve cihaz yerel hesapları dahil.

? Ayrılan doktora öğrencisinin üniversite hesabı otomatik kapandı. İş bitti mi? :: Hayır. LIMS, bulut klasörü, cihaz bilgisayarındaki yerel hesap ve paylaşım bağlantıları ayrı yerlerde yaşar. Liste tutulmazsa açık kalırlar.`,
`Security used to be at the building's door. Today the laboratory's data are in the cloud, its instruments are managed remotely and its students connect from home. One fixed door is left: **“is this really that person, and are they allowed to do this?”**

> Change Healthcare, 2024 :: Attackers used stolen credentials to enter through a remote access portal that **did not have** multi-factor authentication. According to the figure reported to the US Department of Health, data of about 192.7 million people were affected. There was authentication elsewhere in the organisation; not on this portal.

The lesson is not “turn on MFA” but **“leave no exceptions”**. The attacker looks for the forgotten door, not the strongest one.

**Two separate questions**

| | Authentication | Authorisation |
| Question | Who are you? | What may you do? |
| Tool | Password, key, fingerprint | Role, permission, duration |
| Its failure | Someone else enters in your place | The right person does what they should not |

A laboratory needs both: a student who protects their account very well can still delete the whole client folder by accident if they have more rights than they need.

**The life cycle of an account**

- **Opening:** personal, according to role, with the approver written down.
- **Change:** when the task changes, old rights are **removed** and new ones added. Accumulated rights are the most common problem.
- **Review:** every six months, “does this person still need it?”
- **Closing:** on the day of departure; including cloud shares, VPN, LIMS, card and local accounts on instruments.

? A departing PhD student's university account was closed automatically. Is the job done? :: No. The LIMS, the cloud folder, the local account on the instrument PC and sharing links live elsewhere. Without a list they stay open.`],

['Faktörler: üç tür, dört güç düzeyi','Factors: three types, four levels of strength',
`**Üç tür.** Çok faktörlü doğrulama **farklı türden** en az iki faktör ister.

| Tür | Örnek | Zayıflığı |
| Bildiğiniz | Parola, PIN, güvenlik sorusu | Çalınır, tahmin edilir, söylenir |
| Sahip olduğunuz | Telefon, güvenlik anahtarı, kart | Kaybolur |
| Olduğunuz | Parmak izi, yüz | Değiştirilemez; eldivenle çalışmaz |

Parola artı güvenlik sorusu iki faktör değildir; ikisi de “bildiğiniz” şeydir.

**Hepsi eşit değil**

| Güç | Yöntem | Sahte sayfada ne olur? |
| Zayıf | SMS kodu | Kod çalınır; numara taşınabilir |
| Orta | Uygulamadaki 6 haneli kod | Kod anında gerçek siteye girilir |
| İyi | Numara eşleştirmeli bildirim | Kör onay önlenir, canlı aldatma kalır |
| En iyi | Güvenlik anahtarı, geçiş anahtarı | **Çalışmaz:** imza yalnız gerçek alan adına verilir |

**Anahtar neden aldanmaz?** Kayıt sırasında sitenin alan adını öğrenir ve giriş anında yalnız o ada imza atar. Siz “unıversite” ile “universite”yi karıştırabilirsiniz; anahtar karıştırmaz. Gizli anahtar cihazdan hiç çıkmaz (FIDO2 / WebAuthn).

**Zayıf ikinci faktör de hiç yoktan iyidir.** Microsoft araştırmacılarının 2023 çalışmasında MFA, hesabın ele geçirilme riskini %99,22, parolası daha önce sızmış hesaplarda bile %98,56 azalttı. Bu tek bir şirketin verisidir; yön nettir. SMS'ten başlayın, orada kalmayın.

**Parola hâlâ önemli.** NIST'in 2025 rehberi karmaşık işaretler yerine **uzunluğu** öne çıkarır. Parola yöneticisi her hesaba ayrı ve uzun parola vermenin pratik yoludur; onu da güvenlik anahtarıyla koruyun.

Aşağıda altı durum için en uygun yöntemi seçin.`,
`**Three types.** Multi-factor authentication needs at least two factors of **different types**.

| Type | Example | Weakness |
| Something you know | Password, PIN, security question | Can be stolen, guessed, told |
| Something you have | Phone, security key, card | Can be lost |
| Something you are | Fingerprint, face | Cannot be changed; does not work with gloves |

A password plus a security question is not two factors; both are things you “know”.

**They are not all equal**

| Strength | Method | What happens on a fake page? |
| Weak | SMS code | The code is stolen; the number can be ported |
| Medium | 6-digit code in an app | The code is entered on the real site at once |
| Good | Notification with number matching | Blind approval is prevented, live deception remains |
| Best | Security key, passkey | **Does not work:** it signs only for the real domain |

**Why is the key not fooled?** At registration it learns the site's domain, and at login it signs only for that name. You may confuse “unıversite” with “universite”; the key does not. The private key never leaves the device (FIDO2 / WebAuthn).

**Even a weak second factor is better than none.** In a 2023 study by Microsoft researchers, MFA reduced the risk of account compromise by 99.22%, and by 98.56% even for accounts whose password had already leaked. This is one company's data; the direction is clear. Start with SMS if you must, but do not stay there.

**The password still matters.** NIST's 2025 guideline puts **length** ahead of complicated symbols. A password manager is the practical way to give each account its own long password; protect the manager with a security key.

Choose the most suitable method for the six situations below.`,'faktor'],

['Onay yağmuru ve canlı aldatma','Approval bombing and live deception',
`> Uber, 2022 :: Bir yüklenicinin parolası çalınmıştı. Saldırgan art arda giriş onayı gönderdi, sonra WhatsApp'tan kendini BT çalışanı gibi tanıtıp “durması için bir kez onaylayın” dedi. Tek onay yetti.

Teknoloji çalıştı; onu çalıştıran insan yoruldu. **Kural:** başlatmadığınız bir girişi asla onaylamayın. Beklenmedik onay isteği “birisi parolanızı biliyor” demektir. Reddedin, parolayı değiştirin, bildirin.

**Saldırgan ikinci faktörü nasıl aşar?**

| Yol | Nasıl? | Savunma |
| Onay yağmuru | Yorana kadar bildirim | Numara eşleştirme, deneme sınırı |
| Canlı aracı sayfa | Sahte sayfa kodu anında gerçeğe iletir | Güvenlik ya da geçiş anahtarı |
| Oturum çalma | Giriş yapılmış tarayıcının çerezi alınır | Güncel cihaz, kısa oturum süresi, çıkışta oturumu kapatma |
| Yardım masasını kandırma | “Telefonum bozuldu, sıfırlayın” | Sıfırlamada kimlik doğrulama kuralı |
| Kurtarma yolu | Zayıf yedek e-posta ya da SMS | Kurtarma yöntemini de güçlendirme |

Son iki satır en az konuşulanlardır. Çok güçlü bir kapının yanında, “parolamı unuttum” yazan küçük bir kapı vardır; saldırgan orayı dener.

> Ortak cihaz bilgisayarları :: Tarayıcıda kişisel e-postanızı açıp kapatmadan gitmek, çerezinizi bir sonraki kullanıcıya bırakmaktır. Cihaz bilgisayarında kişisel hesap açmayın.

**Üç kısa senaryo, tek refleks**

- **02.10, giriş onayı:** reddet, parolayı değiştir, bildir.
- **“BT'den arıyoruz, kodu okur musunuz?”:** söyleme, kapat, bilinen numaradan ara.
- **“Parolanızın süresi doldu” bağlantısı:** tıklama; adresi kendin yaz.

? Numara eşleştirme açıkken yine de aldanılabilir mi? :: Evet. Saldırgan telefonda “ekrandaki 47'yi girin” diyebilir. Numara kör onayı önler, sesli kandırmayı önlemez. Bu yüzden yönetici hesaplarında anahtar kullanılır.`,
`> Uber, 2022 :: A contractor's password had been stolen. The attacker sent login approvals one after another, then posed as an IT employee on WhatsApp and said “approve once to make it stop”. One approval was enough.

The technology worked; the person using it got tired. **The rule:** never approve a login you did not start. An unexpected approval request means “someone knows your password”. Deny, change the password, report.

**How does an attacker get past the second factor?**

| Route | How? | Defence |
| Approval bombing | Notifications until you tire | Number matching, attempt limits |
| Live relay page | A fake page passes the code to the real one at once | Security key or passkey |
| Session theft | The cookie of a logged-in browser is taken | Up-to-date device, short sessions, logging out |
| Deceiving the help desk | “My phone is broken, please reset” | An identity check rule for resets |
| Recovery route | A weak backup email or SMS | Strengthen the recovery method too |

The last two rows are discussed least. Next to a very strong door there is a small one marked “forgot my password”, and the attacker tries it.

> Shared instrument computers :: Opening your personal email in the browser and leaving without logging out hands your cookie to the next user. Do not open personal accounts on an instrument PC.

**Three short scenarios, one reflex**

- **02:10, a login approval:** deny, change the password, report.
- **“We are calling from IT, could you read us the code?”:** do not tell, hang up, call the known number.
- **A “your password has expired” link:** do not click; type the address yourself.

? Can you still be deceived with number matching on? :: Yes. The attacker can say on the phone “enter the 47 on the screen”. The number prevents blind approval, not voice deception. That is why administrator accounts use keys.`],

['Laboratuvarın özel durumları','Special cases in the laboratory',
`Ofis için yazılmış MFA kuralları tezgâhta takılır. Beş gerçek durum ve çözümü:

| Durum | Sorun | Çözüm |
| Eldiven, gözlük, muhafaza odası | Telefon içeri giremez, parmak izi okunmaz | Odada duran, dekontamine edilebilir kılıfta güvenlik anahtarı; oturumu dışarıda açma |
| Cihaz bilgisayarında tek yerel hesap | Kişi ayırt edilemez | Kullanım defteri ya da rezervasyon; fiziksel erişim denetimi; ağ bölütleme |
| Gece çalışan otomatik ölçüm | Ekran kilidi ölçümü durdurur | Ölçüm sürerken yalnız izlemeye izin veren kilit modu; kilitli oda |
| Tedarikçi uzaktan erişimi | Dışarıdan birinin hesabı | Atlama sunucusu, firmaya değil **kişiye** özel hesap, MFA, süreli açılış |
| Acil durum | Kimlik sistemi çökerse kimse giremez | Mühürlü zarfta acil erişim hesabı; her kullanım kayda geçer |

**Ortak hesap neden bu kadar tehlikeli?** Üç şeyi birden yok eder: kimin yaptığını bilmeyi, ayrılanı çıkarabilmeyi ve ikinci faktörü. “Ama cihaz tek hesaba izin veriyor” doğruysa hesap ortak kalabilir, **kayıt ortak kalamaz**: kim, ne zaman, hangi numuneyle.

**Hangi hesaptan başlamalı?** Hepsini aynı gün koruyamazsınız.

| Sıra | Hesap | Neden? |
| 1 | Yönetici hesapları, uzaktan erişim, VPN | Tek hesapla her yere ulaşılır |
| 2 | Kurumsal e-posta | Diğer bütün parolaları sıfırlar |
| 3 | LIMS, bulut depolama, veri sunucusu | Veri orada |
| 4 | Dergi, tedarikçi ve dış hesaplar | Taklit için kullanılır |

? Cihaz üreticisi “MFA'yı desteklemiyoruz” diyor. Vazgeçmeli misiniz? :: Hayır. İkinci faktörü cihazın önüne koyun: cihaza yalnız MFA isteyen bir atlama sunucusundan ya da kilitli odadan ulaşılsın. Yazılı destek planını da şartnameye ekleyin.`,
`MFA rules written for offices stumble at the bench. Five real situations and their solutions:

| Situation | Problem | Solution |
| Gloves, goggles, containment room | No phone inside, fingerprint not read | A security key kept in the room in a cover that can be decontaminated; opening the session outside |
| One local account on the instrument PC | People cannot be told apart | Logbook or booking system; physical access control; segmentation |
| Automatic overnight run | A screen lock stops the measurement | A lock mode that allows viewing only while the run continues; a locked room |
| Vendor remote access | An outsider's account | Jump server, an account for the **person** not the company, MFA, time-limited opening |
| Emergency | If the identity system fails nobody can log in | An emergency account in a sealed envelope; every use is recorded |

**Why is a shared account so dangerous?** It destroys three things at once: knowing who did it, being able to remove a leaver, and the second factor. If “the instrument allows only one account” is true, the account may stay shared but **the record may not**: who, when, with which sample.

**Which account first?** You cannot protect them all on the same day.

| Order | Account | Why? |
| 1 | Administrator accounts, remote access, VPN | One account reaches everything |
| 2 | Institutional email | It resets all other passwords |
| 3 | LIMS, cloud storage, data server | The data are there |
| 4 | Journal, vendor and other external accounts | Used for impersonation |

? The instrument vendor says “we do not support MFA”. Should you give up? :: No. Put the second factor in front of the instrument: reach it only through a jump server that requires MFA or from a locked room. Add a written support plan to the specification.`],

['Yetki matrisi: kim, neye, ne kadar?','The permission matrix: who, what, how much?',
`En az yetki soyut bir ilke gibi durur; tek bir tabloya dönüşünce somutlaşır. Satırlarda roller, sütunlarda kaynaklar, hücrelerde **yalnız gereken en düşük** izin.

**Dört izin düzeyi**

| İzin | Ne yapabilir? |
| Yok | Göremez |
| Oku | Görür, değiştiremez |
| Yaz | Ekler ve değiştirir |
| Yönet | Siler, izin verir, ayar değiştirir |

**Üç kural**

- **Yönet izni iş değil, istisnadır.** Günlük işini yönetici hesabıyla yapan kişi, tıkladığı her şeye yönetici yetkisi verir. Yöneticinin iki hesabı olur.
- **Görevler ayrılsın.** Sonucu giren ile onaylayan, siparişi veren ile teslim alan, izin veren ile kaydı inceleyen aynı kişi olmasın.
- **Ham veriye kimse yazamasın.** Cihaz yazar, insanlar okur, düzeltme yeni bir dosya olur.

**Uygulama.** HelixLab için beş rol ve dört kaynaklı matrisi doldurun. Müşteri teknisyeni ile tedarikçi satırlarına dikkat edin: dışarıdan gelen kişinin izni “ne kadar güveniyoruz?” ile değil, “işini yapmak için neye ihtiyacı var?” ile belirlenir.`,
`Least privilege looks like an abstract principle; it becomes concrete in a single table. Roles in the rows, resources in the columns, and in each cell **only the lowest permission needed**.

**Four permission levels**

| Permission | What can they do? |
| None | Cannot see it |
| Read | Sees, cannot change |
| Write | Adds and changes |
| Manage | Deletes, grants permissions, changes settings |

**Three rules**

- **Manage is an exception, not a job.** Someone who does daily work with an administrator account gives administrator rights to everything they click. An administrator has two accounts.
- **Separate duties.** The person who enters a result and the one who approves it, who orders and who receives, who grants rights and who reviews the log should not be the same.
- **Nobody writes to raw data.** The instrument writes, people read, a correction becomes a new file.

**Exercise.** Fill in the matrix for HelixLab: five roles and four resources. Watch the client technician and vendor rows: an outsider's permission is set not by “how much do we trust them?” but by “what do they need to do their job?”`,'yetki'],

['Kurulum, kurtarma ve ekip planı','Set-up, recovery and a team plan',
`!video 890d714ca2e987f9|Bir parolanın sızdırılmış listede çıkışı, alıştırmanın açılış filmi

**On dakikalık kurulum**

- Telefonda ekran kilidini açın; kilitsiz telefon ikinci faktörü herkese verir.
- Hesap › Güvenlik › İki adımlı doğrulama. Mümkünse **geçiş anahtarı ya da güvenlik anahtarı** ekleyin; değilse doğrulayıcı uygulaması.
- **İkinci bir yöntem** ekleyin: yedek anahtar ya da ikinci cihaz.
- Kurtarma kodlarını kâğıda yazıp kilitli yerde saklayın. E-postaya, fotoğraf albümüne ve masaüstüne koymayın.
- **Çıkış yapıp yeniden girin.** İkinci faktör sorulmuyorsa kurulum bitmemiştir.

**Anahtar kaybolursa** sıra bellidir: hemen bildir → yedek yöntemle gir → kayıp anahtarı hesaptan kaldır → yenisini kaydet. Anahtar kişiye özeldir; “laboratuvarın anahtarı” olmaz.

**Ekip için dört haftalık plan**

| Hafta | İş | Bitti sayılma ölçütü |
| 1 | Hesap listesi: kim, nerede, hangi izinle? | Her satırda sahip var |
| 2 | Yönetici ve uzaktan erişim hesaplarında MFA | Parola tek başına giriş yapamıyor |
| 3 | Kurumsal e-posta ve LIMS | Ekipte herkes çıkış yapıp yeniden girdi |
| 4 | Ayrılanların hesapları, ortak hesaplar, kurtarma provası | Bir kişi “telefonum yok” senaryosunu tamamladı |

Son satırı atlamayın. Kurtarma yolu denenmemiş MFA, ilk telefon kaybında “kapatın gitsin” dedirtir.

> Yardım masası kuralı :: MFA sıfırlama isteği telefonla geldiğinde kişi bilinen numarasından geri aranır ya da kimliğiyle gelir. Bu kural yazılı değilse saldırgan için en kısa yol budur.

**Kaynaklar**

- Meyer LA, ve ark. How effective is multifactor authentication at deterring cyberattacks? arXiv:2305.00945; 2023.
- NIST SP 800-63B-4, Digital Identity Guidelines: Authentication; 2025. [doi:10.6028/NIST.SP.800-63B-4](https://doi.org/10.6028/NIST.SP.800-63B-4)
- Change Healthcare: ABD Sağlık Bakanlığı Sivil Haklar Ofisi'ne Temmuz 2025'te bildirilen rakam.
- Bu modül Prof. Dr. Ahmet Altun'un Sivas 2026 alıştırmasından geliştirilmiştir. HelixLab kurgusaldır.`,
`!video 890d714ca2e987f9|A password turning up in a leaked list, the opening film of the exercise (in Turkish)

**A ten-minute set-up**

- Turn on the screen lock on your phone; an unlocked phone gives the second factor to anyone.
- Account › Security › Two-step verification. Add a **passkey or security key** if possible; if not, an authenticator app.
- Add a **second method**: a spare key or a second device.
- Write the recovery codes on paper and keep them locked away. Not in email, a photo album or on the desktop.
- **Log out and log in again.** If you are not asked for a second factor, the set-up is not finished.

**If a key is lost** the order is fixed: report at once → log in with the backup method → remove the lost key from the account → register a new one. A key belongs to a person; there is no “laboratory key”.

**A four-week plan for the team**

| Week | Work | Done when |
| 1 | List of accounts: who, where, with which rights? | Every row has an owner |
| 2 | MFA on administrator and remote access accounts | A password alone cannot log in |
| 3 | Institutional email and LIMS | Everyone in the team has logged out and in again |
| 4 | Leavers' accounts, shared accounts, recovery rehearsal | One person has completed the “I have no phone” scenario |

Do not skip the last row. MFA with an untested recovery route makes people say “just turn it off” the first time a phone is lost.

> Help desk rule :: When an MFA reset request comes by phone, the person is called back on their known number or comes with their ID. If this rule is not written down, it is the attacker's shortest route.

**Sources**

- Meyer LA, et al. How effective is multifactor authentication at deterring cyberattacks? arXiv:2305.00945; 2023.
- NIST SP 800-63B-4, Digital Identity Guidelines: Authentication; 2025. [doi:10.6028/NIST.SP.800-63B-4](https://doi.org/10.6028/NIST.SP.800-63B-4)
- Change Healthcare: figure reported to the US HHS Office for Civil Rights in July 2025.
- This module was developed from Prof. Dr. Ahmet Altun's Sivas 2026 exercise. HelixLab is fictional.`]
];
window.QUIZ.mfa = [
 ['Parola ve güvenlik sorusu neden iki faktör sayılmaz?','Why are a password and a security question not two factors?','İkisi de “bildiğiniz” türdendir','Both are of the “something you know” type','Çok uzun sürer','They take too long','Telefon gerekmez','No phone is needed','Çok faktörlü doğrulama farklı türden faktör ister.','Multi-factor authentication needs factors of different types.'],
 ['Güvenlik anahtarı sahte sayfada neden çalışmaz?','Why does a security key not work on a fake page?','İmzayı yalnız kayıtlı alan adına verir','It signs only for the registered domain','Sayfanın yazı tipini tanır','It recognises the page’s font','İnternete bağlı değildir','It is not connected to the internet','Kullanıcı aldansa bile anahtar alan adını karıştırmaz.','Even if the user is fooled, the key does not confuse the domain.'],
 ['Gece beklenmedik bir giriş onayı geldi. Bu neyi gösterir?','An unexpected login approval arrives at night. What does it show?','Birinin parolanızı bildiğini','That someone knows your password','Telefonun bozulduğunu','That the phone is broken','Rutin bakım yapıldığını','That routine maintenance is running','Reddedin, parolayı değiştirin ve bildirin.','Deny, change the password and report.'],
 ['Change Healthcare vakasının asıl dersi?','The real lesson of the Change Healthcare case?','Doğrulamada istisna bırakmamak','Leave no exceptions in authentication','Uzaktan erişimi yasaklamak','Ban remote access','Parolaları her gün değiştirmek','Change passwords every day','Kurumda MFA vardı; saldırgan olmayan tek portalı buldu.','The organisation had MFA; the attacker found the one portal without it.'],
 ['Görevi değişen teknisyenin izinlerinde en sık yapılan hata?','The most common error with the rights of a technician who changes role?','Yenilerini eklerken eskilerini almamak','Adding new ones without removing the old','Hesabı hiç açmamak','Never opening an account','Parolayı uzatmak','Making the password longer','İzinler birikir; kişi yıllar sonra her yere ulaşabilir.','Rights accumulate; years later the person can reach everything.'],
 ['Cihaz tek ortak hesaba izin veriyor. En iyi telafi?','The instrument allows only one shared account. The best compensation?','Kim, ne zaman, hangi numuneyle kaydı ve sınırlı fiziksel erişim','A record of who, when and which sample, plus limited physical access','Parolayı kapıya asmak','Posting the password on the door','Hiçbir şey','Nothing','Hesap ortak kalabilir, kayıt ortak kalamaz.','The account may stay shared, the record may not.'],
 ['Hangi hesaba önce MFA konur?','Which account gets MFA first?','Uzaktan erişim ve yönetici hesapları','Remote access and administrator accounts','Yemekhane uygulaması','The canteen app','Kullanılmayan deneme hesabı','An unused test account','Tek hesapla her yere ulaşılıyorsa sıranın başındadır. Kullanılmayan hesap ise kapatılır.','If one account reaches everything it comes first. An unused account is closed.'],
 ['Yönetici neden günlük işini ayrı bir hesapla yapmalı?','Why should an administrator use a separate account for daily work?','Yanlış bir tıklama yönetici yetkisiyle çalışmasın diye','So that a wrong click does not run with administrator rights','Daha hızlı olduğu için','Because it is faster','Kayıt tutulmasın diye','So that nothing is logged','Tıkladığınız şey, o anki hesabınızın yetkisiyle çalışır.','What you click runs with the rights of the account you are using.'],
 ['Kurulumun tamamlandığını nasıl anlarsınız?','How do you know the set-up is complete?','Çıkış yapıp yeniden girince ikinci faktör soruluyorsa','You are asked for the second factor after logging out and in again','Uygulama telefona inmişse','The app has been downloaded','E-posta geldiyse','An email has arrived','Denenmemiş kurulum varsayımdır; kurtarma yolunu da deneyin.','An untested set-up is an assumption; test the recovery route too.'],
 ['Telefonla MFA sıfırlama isteyen kişiye yardım masası ne yapmalı?','What should the help desk do when someone asks by phone to reset MFA?','Bilinen numarasından geri aramak ya da kimlik istemek','Call back on the known number or ask for ID','Hemen sıfırlamak','Reset at once','Parolasını sormak','Ask for the password','Zayıf sıfırlama, güçlü doğrulamayı boşa çıkarır.','A weak reset defeats strong authentication.']
];
