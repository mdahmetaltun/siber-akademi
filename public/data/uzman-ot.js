/* 12. modül: cihazlar ve bina sistemleri. Kaynak: Prof. Dr. Ahmet Altun'un Çorum altyapı sunumu, IFBA içeriği ve belirtilen yayınlar. */
window.LESSONS.ot = [
['Bina da bir laboratuvar cihazıdır','The building is a laboratory instrument too',
`Muhafaza düzeyli bir laboratuvarda güvenliği sağlayan şey yalnız kabin ve eldiven değildir. Odayı negatif basınçta tutan fanlar, kapı kilitleri, dondurucu alarmları, atık su dekontaminasyonu ve hayvan odası havalandırması hep **küçük bilgisayarlar** tarafından yönetilir.

| Sistem | Ne yapar? | Bozulursa biyolojik sonuç |
| Bina otomasyonu | Basınç, sıcaklık, nem, hava değişimi | Muhafaza doğrulanamaz |
| Kartlı geçiş | Kim, ne zaman girdi? | Yetkisiz giriş ya da içeride kilitli kalma |
| Soğuk zincir izleme | Dondurucu ve azot tankı alarmı | Sessiz numune kaybı |
| Otoklav ve atık dekontaminasyonu | Süre, sıcaklık, basınç kaydı | Canlı etkenle atık çıkışı |
| Hayvan barındırma | Havalandırma, ışık döngüsü, su | Hayvan kaybı, geçersiz deney |
| Kesintisiz güç ve jeneratör | Elektrik geçişi | Hepsi birden |

**Bu sistemleri kim tanır?** Çoğu yerde yapı işleri kurar, yüklenici bakar, BT haberdar değildir, biyogüvenlik sorumlusu ise ekrandaki sayıya güvenir. Dört kişi vardır, sahip yoktur.

> Kanıt :: Barua ve arkadaşları 2022'de negatif basınçlı odaların basınç algılayıcılarının, belirli frekansları gizlenmiş müzikle yanıltılabileceğini deneysel olarak gösterdi. Tu ve arkadaşları 2019'da sıcaklık denetimli kritik cihazların algılayıcılarının elektromanyetik girişimle yanlış okutulabildiğini gösterdi. Bunlar araştırma gösterimidir; bilinen bir laboratuvar saldırısı değildir.

Ders “müzik yasaklansın” değildir. Ders şudur: **ekrandaki değer, gerçeğin kendisi değil, bir algılayıcının iddiasıdır.** Kritik değerler ikinci ve bağımsız bir yolla doğrulanır.

? Basınç ekranda normal, ama kapı alışılmadık biçimde kolay açılıyor. Hangisine inanırsınız? :: Kapıya. Fiziksel işaret ile ekran çelişiyorsa oda doğrulanana kadar güvende sayılmaz; çalışma durur.`,
`In a containment laboratory safety does not come only from cabinets and gloves. The fans that keep the room at negative pressure, door locks, freezer alarms, effluent decontamination and animal room ventilation are all run by **small computers**.

| System | What does it do? | Biological consequence of failure |
| Building automation | Pressure, temperature, humidity, air changes | Containment cannot be verified |
| Card access | Who entered, and when? | Unauthorised entry, or being locked in |
| Cold chain monitoring | Freezer and nitrogen tank alarms | Silent loss of samples |
| Autoclave and waste decontamination | Record of time, temperature, pressure | Waste leaving with viable agent |
| Animal housing | Ventilation, light cycle, water | Loss of animals, invalid experiments |
| Uninterruptible power and generator | Switching power | All of them at once |

**Who knows these systems?** In most places the works department installs them, a contractor maintains them, IT is unaware, and the biosafety officer trusts the number on the screen. There are four people and no owner.

> Evidence :: In 2022 Barua and colleagues showed experimentally that pressure sensors of negative pressure rooms could be misled by music with certain frequencies hidden in it. In 2019 Tu and colleagues showed that sensors in critical temperature-controlled devices could be made to misread by electromagnetic interference. These are research demonstrations, not known attacks on laboratories.

The lesson is not “ban music”. It is this: **the value on the screen is not reality but a claim made by a sensor.** Critical values are verified by a second, independent route.

? The pressure reads normal, but the door opens unusually easily. Which do you believe? :: The door. When a physical sign and the screen disagree, the room is not considered safe until verified; work stops.`],

['Laboratuvar planını okuyun','Read the laboratory plan',
`Bir denetçi laboratuvara girdiğinde önce bilgisayar açmaz, **yürür**. Kabloyu izler, kapıyı dener, duvardaki kâğıdı okur. Aynı yürüyüşü siz de yapın.

**Beş bakış**

- **Bağlantı:** bu cihazdan kaç kablo çıkıyor, nereye gidiyor? Kimsenin bilmediği kutu en ilginç olandır.
- **Fabrika ayarı:** parola hiç değişmiş mi? Web arayüzü var mı?
- **Uzaktan erişim:** yüklenici nasıl bağlanıyor? Üzerinde SIM kart olan bir modem, kurum ağını tümüyle dolanır.
- **Yedeksizlik:** bu durursa elle ne yapılır, kim yapar?
- **Kâğıt:** parola, acil durum planı, kat planı görünür yerde mi?

**Dikkat edilecek küçükler:** akıllı priz, ağa bağlı kamera, kablosuz sıcaklık kaydedici, toplantı odasındaki sesli asistan. Sesli asistan bulunduğu odadaki konuşmayı işler; gizli proje konuşulan yerde bulunmamalıdır.

Aşağıda kurgusal bir laboratuvarın planı var. On noktadan **altısı** sorunlu. Önce kendiniz işaretleyin, sonra karşılaştırın.`,
`When an auditor enters a laboratory they do not open a computer first; they **walk**. They follow the cable, try the door, read the paper on the wall. Take the same walk yourself.

**Five things to look at**

- **Connection:** how many cables leave this device, and where do they go? The box nobody knows is the most interesting.
- **Factory settings:** has the password ever been changed? Is there a web interface?
- **Remote access:** how does the contractor connect? A modem with a SIM card bypasses the institution's network entirely.
- **No fallback:** if this stops, what is done by hand, and by whom?
- **Paper:** are passwords, emergency plans or floor plans in plain view?

**Small things to watch:** a smart plug, a networked camera, a wireless temperature logger, the voice assistant in the meeting room. A voice assistant processes speech in the room; it should not be where confidential projects are discussed.

Below is the plan of a fictional laboratory. **Six** of the ten points are a problem. Mark them yourself first, then compare.`,'plan'],

['BT kuralı neden OT’de zarar verebilir?','Why can an IT rule do harm in OT?',
`BT'de doğru olan refleks, işletim teknolojisinde (OT) tehlikeli olabilir. NIST'in OT rehberi (SP 800-82r3) bu yüzden ayrı bir belgedir.

| BT refleksi | OT'de ne olur? | OT'ye uygun hâli |
| Hemen yamala | Doğrulanmış cihaz kalibrasyonunu yitirir | Üretici onayı, bakım penceresi, sonra kontrol numunesi |
| Ağı tara | Eski denetleyici kilitlenebilir | Edilgen dinleme ya da bakım sırasında |
| Şüphede kapat | Fan durur, dondurucu ısınır | Ağı ayır, süreci çalışır bırak |
| Yanlış parolada kilitle | Acil durumda kimse giremez | Fiziksel erişimli acil yol |
| Otomatik yeniden başlat | Gece ölçümü yarıda kalır | Yalnız planlı zamanda |

**Öncelik sırası değişir.** Ofiste çoğu zaman gizlilik öndedir. Burada sıra: **insan güvenliği → muhafaza → numune ve süreç → veri.**

**Güvenli hâl önceden tanımlanır.** Denetim sistemi kaybolursa her sistem hangi duruma geçmeli? Kapı açılmalı mı, kilitli mi kalmalı? Yangında kaçış, muhafazada tutma ister; ikisi çatışabilir. Bu karar yangın, biyogüvenlik ve yapı işleriyle **birlikte**, olay gününden önce yazılır.

**Elle çalışma kartı.** Her kritik sistem için tek sayfa: ekran yoksa değeri nereden okurum, ne sıklıkta, hangi sınırda kimi ararım? Yanında kalibre edilmiş, ağa bağlı olmayan bir ölçü aleti.

Aşağıdaki altı durumda karar verin.`,
`A reflex that is right in IT can be dangerous in operational technology (OT). That is why NIST's OT guide (SP 800-82r3) is a separate document.

| IT reflex | What happens in OT? | The version that suits OT |
| Patch at once | A validated instrument loses its calibration | Vendor approval, maintenance window, then a control sample |
| Scan the network | An old controller may freeze | Passive listening, or during maintenance |
| If in doubt, switch off | The fan stops, the freezer warms | Isolate the network, keep the process running |
| Lock after wrong passwords | Nobody can get in during an emergency | An emergency route with physical access |
| Automatic restart | The overnight measurement is cut short | Only at a planned time |

**The order of priorities changes.** In an office confidentiality often comes first. Here the order is: **human safety → containment → samples and process → data.**

**The safe state is defined in advance.** If the control system is lost, which state should each system go to? Should a door open or stay locked? Fire needs escape, containment needs holding; they may conflict. This decision is written **together** with fire safety, biosafety and works, before the day of the incident.

**A manual operation card.** One page for each critical system: without the screen, where do I read the value, how often, and at which limit do I call whom? Next to it, a calibrated instrument that is not on the network.

Decide in the six situations below.`,'otkarar'],

['Mimari: süreci koru, veriyi dışarı al','Architecture: protect the process, take the data out',
`OT'yi korumanın özü tek cümledir: **dışarıdan içeri hiçbir şey doğrudan konuşmasın; içeriden dışarı yalnız gereken veri çıksın.**

| Katman | İçinde | Kural |
| Süreç | Algılayıcı, fan, kompresör | Fiziksel kilit, yerel denetim |
| Denetim | Basınç ve sıcaklık denetleyicisi | Yalnız mühendislik istasyonu konuşur |
| Gözetim | İzleme ekranı, alarm sunucusu | Kişisel hesap, kayıt |
| Ara bölge (DMZ) | Veri kopyası, atlama sunucusu | İki taraf da yalnız buraya ulaşır |
| Ofis | Rapor, e-posta | Kopyayı okur, denetleyiciye ulaşamaz |

Ofisten bir grafik görmek için denetleyiciye bağlanmak gerekmez; ara bölgedeki **kopya** yeterlidir.

**Eski bina protokolleri** (örneğin yaygın BACnet kurulumları) çoğu zaman kimlik sormaz: ağa ulaşan, komut verebilir. Bu yüzden asıl denetim ağın kendisidir.

**Alarm zincirinin kendisi izlenir**

- Her sabah kendiliğinden bir “yaşıyorum” iletisi; gelmezse bu da alarmdır.
- İki ayrı yol: ağ ve hücresel hat.
- Yanıtlanmayan alarm sırayla üç kişiye gider.
- Ayda bir algılayıcıyı ısıtarak **uçtan uca** deneme: telefon çaldı mı, kim geldi?

**Kartlı geçiş sistemi kişisel veri tutar.** Kimin ne zaman girdiği KVKK kapsamındadır; saklama süresi, erişecek kişiler ve amaç yazılı olur. Kayıtlar hem güvenlik delili hem çalışan verisidir.

? Alarm firması “bizim bulutumuza bağlayın, uygulamadan görürsünüz” diyor. Neyi sorarsınız? :: Yalnız okuma mı, uzaktan ayar değişikliği de mümkün mü? İnternet giderse yerel alarm çalar mı? Hesaplar kişisel ve MFA'lı mı? Firma kapanırsa cihaz çalışmaya devam eder mi?`,
`Protecting OT comes down to one sentence: **nothing outside talks directly to the inside; only the data needed goes out.**

| Layer | Contains | Rule |
| Process | Sensor, fan, compressor | Physical lock, local control |
| Control | Pressure and temperature controller | Only the engineering station talks to it |
| Supervision | Monitoring screen, alarm server | Personal account, logging |
| Intermediate zone (DMZ) | Copy of the data, jump server | Both sides reach only this |
| Office | Reports, email | Reads the copy, cannot reach the controller |

To see a graph from the office you need not connect to the controller; the **copy** in the intermediate zone is enough.

**Old building protocols** (for example common BACnet installations) often do not ask who you are: whoever reaches the network can give commands. So the real control is the network itself.

**The alarm chain itself is monitored**

- An automatic “I am alive” message each morning; if it does not come, that too is an alarm.
- Two separate routes: network and cellular line.
- An unanswered alarm goes to three people in turn.
- Once a month an **end-to-end** test by warming the sensor: did the phone ring, who came?

**Card access systems hold personal data.** Who entered when is covered by data protection law; the retention period, those with access and the purpose are written down. The logs are both security evidence and employee data.

? The alarm company says “connect it to our cloud, you will see it in the app”. What do you ask? :: Is it read-only, or can settings be changed remotely? If the internet fails does the local alarm sound? Are accounts personal and with MFA? If the company closes, does the device keep working?`],

['Muhafaza ekibiyle bir saatlik yürüyüş','A one-hour walk with the containment team',
`Bu modülün çıktısı bir belge değil, bir **yürüyüştür.** Biyogüvenlik sorumlusu, BT, yapı işleri ve laboratuvar sorumlusu birlikte bir saat gezer.

| Dakika | Yer | Soru |
| 0–10 | Makine dairesi | Denetleyicinin parolası ve sahibi kim? |
| 10–25 | Muhafaza odası | Ekran yanlışsa bunu nasıl anlarız? |
| 25–40 | Dondurucular | Son uçtan uca alarm denemesi ne zaman? |
| 40–50 | Kartlı geçiş | Ayrılan üç kişinin kartı kapalı mı? |
| 50–60 | Masa | En kötü üç bulgu, sahibi, tarihi |

**Yüklenici sözleşmesine beş madde:** erişim yalnız talep üzerine; kişiye özel hesap; yapılan ayar değişikliğinin yazılı kaydı; güvenlik açığı bildirimi; sözleşme bitince bütün parolaların ve ayar dosyalarının teslimi.

**Yeni bina ya da tadilat varsa** en ucuz an şimdidir. Ayrı ağ kablosu, elle çalıştırma düğmesi ve bağımsız basınç göstergesi projede küçük, sonradan büyük bir kalemdir.

**Kimliğe ve kanıta dikkat.** Kat planı, denetleyici adresi ve yürüyüşte bulduğunuz açıklar **gizli** sınıftadır. Rapor e-postayla dağıtılmaz.

> Üç cümle :: Ekran bir iddiadır, ikinci bir yolla doğrulanır. Şüphede ağı ayır, süreci durdurma. Alarmın kendisi de izlenir.

**Kaynaklar**

- Stouffer K, ve ark. Guide to Operational Technology (OT) Security, NIST SP 800-82r3; 2023. [doi:10.6028/NIST.SP.800-82r3](https://doi.org/10.6028/NIST.SP.800-82r3)
- Barua A, Gizachew Achamyeleh Y, Al Faruque MA. A wolf in sheep's clothing. ACM CCS 2022:277–291. [doi:10.1145/3548606.3560643](https://doi.org/10.1145/3548606.3560643)
- Tu Y, Rampazzi S, Hao B, Rodriguez A, Fu K, Hei X. Trick or heat? ACM CCS 2019:2301–2315. [doi:10.1145/3319535.3354195](https://doi.org/10.1145/3319535.3354195)
- IFBA. Professional Certification in Cyberbiosecurity, sınav içeriği; 2023.
- Bu modül yeni içeriktir; tesisinize uygulamadan önce biyogüvenlik ve yapı işleri uzmanlarıyla gözden geçirin.`,
`The output of this module is not a document but a **walk.** The biosafety officer, IT, works and the laboratory manager walk together for an hour.

| Minute | Place | Question |
| 0–10 | Plant room | Who owns the controller and its password? |
| 10–25 | Containment room | If the screen is wrong, how would we know? |
| 25–40 | Freezers | When was the last end-to-end alarm test? |
| 40–50 | Card access | Are the cards of three leavers closed? |
| 50–60 | Table | The three worst findings, owner, date |

**Five clauses for the contractor:** access on request only; personal accounts; a written record of every setting changed; notice of security flaws; handover of all passwords and configuration files when the contract ends.

**If there is a new building or renovation** now is the cheapest moment. A separate network cable, a manual override and an independent pressure gauge are small items in the design and large ones later.

**Mind the evidence.** The floor plan, controller addresses and the gaps you found are **confidential**. The report is not circulated by email.

> Three sentences :: The screen is a claim; verify it by a second route. When in doubt isolate the network, do not stop the process. The alarm itself is monitored.

**Sources**

- Stouffer K, et al. Guide to Operational Technology (OT) Security, NIST SP 800-82r3; 2023. [doi:10.6028/NIST.SP.800-82r3](https://doi.org/10.6028/NIST.SP.800-82r3)
- Barua A, Gizachew Achamyeleh Y, Al Faruque MA. A wolf in sheep's clothing. ACM CCS 2022:277–291. [doi:10.1145/3548606.3560643](https://doi.org/10.1145/3548606.3560643)
- Tu Y, Rampazzi S, Hao B, Rodriguez A, Fu K, Hei X. Trick or heat? ACM CCS 2019:2301–2315. [doi:10.1145/3319535.3354195](https://doi.org/10.1145/3319535.3354195)
- IFBA. Professional Certification in Cyberbiosecurity, exam content; 2023.
- This module is new content; review it with biosafety and facilities experts before applying it to your site.`]
];
window.EXPERT.push({ id: 'ot', from: ['corum-altyapi'], tool: 'varlik', n: 8, pass: 6,
 title: ['Cihazlar ve bina sistemleri','Instruments and building systems'],
 blurb: ['Basınç, soğuk zincir ve kartlı geçiş: laboratuvar planında zayıf noktaları bulun.','Pressure, cold chain and card access: find the weak points on a laboratory plan.'],
 q: [
 ['Basınç ekranı normal, fakat fiziksel işaret tersini söylüyor. Doğru karar?','The pressure display is normal but a physical sign says otherwise. The right decision?','Çalışmayı durdurup bağımsız ölçümle doğrulamak','Stop work and verify with an independent measurement','Ekrana güvenmek','Trust the screen','Yazılımı yeniden başlatıp devam etmek','Restart the software and carry on','Ekran bir algılayıcının iddiasıdır; doğrulanamayan oda güvende sayılmaz.','The screen is a claim by a sensor; a room that cannot be verified is not safe.'],
 ['Zararlı yazılım bina otomasyonuna yaklaşmış olabilir. İlk uygun adım?','Malware may be close to building automation. The first suitable step?','Otomasyonu ofis ağından ayırıp yerel denetimle çalıştırmak','Isolate automation from the office network and run on local control','Bütün denetleyicilerin elektriğini kesmek','Cut power to all controllers','Ertesi günü beklemek','Wait until the next day','Fanı durdurmak muhafazayı bozar; ağ ayrılır, süreç sürer.','Stopping the fans breaks containment; isolate the network and keep the process going.'],
 ['OT’de öncelik sırası hangisidir?','What is the order of priorities in OT?','İnsan güvenliği, muhafaza, numune, veri','Human safety, containment, samples, data','Veri, itibar, numune, insan','Data, reputation, samples, people','Gizlilik, hız, maliyet','Confidentiality, speed, cost','Ofis alışkanlığı burada tersine döner.','The habits of the office are reversed here.'],
 ['Yüklenicinin denetleyiciye taktığı SIM kartlı modem neden sorundur?','Why is the contractor’s modem with a SIM card on the controller a problem?','Kurum ağının bütün denetimlerini dolanır','It bypasses every control of the institution’s network','Fatura çok gelir','The bill is high','Sorun değildir','It is not a problem','Güvenlik duvarı, onun görmediği yolu koruyamaz.','A firewall cannot protect a route it does not see.'],
 ['Alarm sisteminin çalıştığını en iyi ne gösterir?','What shows best that the alarm system works?','Algılayıcıyı uyararak yapılan uçtan uca deneme','An end-to-end test that triggers the sensor','Yeşil ışığın yanması','The green light being on','Satıcının belgesi','The vendor’s certificate','Işık yalnız cihazın açık olduğunu söyler; telefonun çaldığını söylemez.','The light says only that the device is on, not that the phone rings.'],
 ['Ofisteki kişi basınç grafiğini görmek istiyor. En güvenli yol?','Someone in the office wants to see the pressure graph. The safest way?','Ara bölgedeki veri kopyasını okumak','Read a copy of the data in the intermediate zone','Denetleyiciye doğrudan bağlanmak','Connect directly to the controller','Denetleyici parolasını paylaşmak','Share the controller password','Görmek için komut yetkisi gerekmez.','Seeing does not require the right to command.'],
 ['Çalışan bir denetleyici ağında etkin tarama neden riskli olabilir?','Why can active scanning be risky on a live controller network?','Eski cihazlar beklenmedik trafikle kilitlenebilir','Old devices may freeze on unexpected traffic','Tarama yasaktır','Scanning is illegal','Sonuç vermez','It gives no results','Edilgen izleme ya da bakım penceresi seçilir.','Use passive monitoring or a maintenance window.'],
 ['Kartlı geçiş kayıtları neden KVKK ile ilgilidir?','Why do card access logs concern data protection law?','Kimin ne zaman nerede olduğunu gösterir','They show who was where and when','İlgisi yoktur','They do not','Yalnız ziyaretçiler için geçerlidir','Only for visitors','Amaç, süre ve erişecek kişiler yazılı olmalıdır.','Purpose, retention and who has access must be written down.'],
 ['“Güvenli hâl” kararı ne zaman verilir?','When is the “safe state” decided?','Olaydan önce, yangın, biyogüvenlik ve yapı işleriyle birlikte','Before an incident, with fire safety, biosafety and works together','Olay sırasında BT tarafından','During the incident, by IT','Cihaz alındıktan on yıl sonra','Ten years after purchase','Kaçış ile muhafaza çatışabilir; o an tartışılacak konu değildir.','Escape and containment may conflict; that is not a debate for the moment itself.'],
 ['2022’deki basınç algılayıcısı çalışması nasıl aktarılmalıdır?','How should the 2022 pressure sensor study be reported?','Araştırma gösterimi olarak; gerçek bir laboratuvar saldırısı değil','As a research demonstration, not an actual attack on a laboratory','Sık görülen bir saldırı olarak','As a common attack','Söylenti olarak','As a rumour','Olabilirliği göstermek ile yaşanmış olmak ayrı şeylerdir.','Showing that something is possible differs from it having happened.']
 ] });
