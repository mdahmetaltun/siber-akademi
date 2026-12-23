/* 15. modül: mevzuat ve bildirim. Kaynak: Prof. Dr. Ahmet Altun'un Ankara mevzuat sunumu; taslak yönetmelik bilgisi Aralık 2026 itibarıyladır. */
window.LESSONS.mevzuat = [
['Uyum değil, hesap verebilirlik','Not compliance but accountability',
`> Durum tarihi :: Bu modül **Aralık 2026** itibarıyla yazıldı. Mevzuat hızla değişiyor; işlem yapmadan önce Resmî Gazete ve hukuk biriminizle doğrulayın. Bu metin hukuki görüş değildir.

Her düzenleyici, hangi kanundan gelirse gelsin, üç soru sorar:

| Soru | Laboratuvardaki karşılığı |
| **Kim hesap verir?** | Siber riskin adı belli sahibi |
| **Neyle yükümlüydünüz?** | Kanun, sözleşme, etik onay koşulları |
| **Kanıtınız ne?** | Olayın ertesi günü gösterebildiğiniz kayıt |

Uyum yalnız ikinci sorudur. Yönetişim üçünü birden kapsar.

**Yedi yılda yumuşak kuraldan kanuna**

| Tarih | Ne oldu? |
| Temmuz 2019 | Bilgi ve iletişim güvenliği genelgesi (2019/12) |
| Temmuz 2020 | Bilgi ve İletişim Güvenliği Rehberi; güncel sürüm 1.1, Mart 2026 |
| Haziran 2024 | KVKK'da özel nitelikli veri ve yurt dışına aktarım değişikliği yürürlükte (7499 sayılı Kanun) |
| Ocak 2025 | Siber Güvenlik Başkanlığı kuruldu |
| 19 Mart 2025 | **7545 sayılı Siber Güvenlik Kanunu** |
| 5 Mayıs 2026 | On beş kritik altyapı sektörü belirlendi; **sağlık** bunların içinde |
| 31 Temmuz 2026 | 7590 sayılı Kanun: internet ve alan adı yetkileri Başkanlığa geçti |
| 18 Kasım 2026 | Siber Dayanıklılık ve Denetim yönetmeliği **taslakları** görüşe açıldı |

**“Sağlık sektörü kritik” demek, laboratuvarımız kritik altyapı demek mi?** Kendiliğinden değil. Sektör ilan edilmiştir; hangi kurumun kapsamda olduğunu Başkanlık belirler. Yine de kapsamda olan bir hastaneye hizmet veriyorsanız yükümlülük size **sözleşmeyle** gelir.

? Yazılı kuralınız var ama kimse uygulamıyor. Hukuken daha mı iyisiniz? :: Çoğu zaman daha kötü: bildiğinizi ve yapmadığınızı belgelemiş olursunuz. Yazın, uygulayın, kanıtlayın.`,
`> As of :: This module was written as of **December 2026**. Turkish law is changing fast; check the Official Gazette and your legal office before acting. This is not legal advice.

Whatever law they act under, every regulator asks three questions:

| Question | In the laboratory |
| **Who is accountable?** | The named owner of cyber risk |
| **What were you obliged to do?** | Law, contract, ethics conditions |
| **What is your evidence?** | The record you can show the day after |

Compliance is only the second question. Governance covers all three.

**From soft rules to statute in seven years**

| Date | What happened in Türkiye? |
| July 2019 | Circular on information and communication security (2019/12) |
| July 2020 | Information and Communication Security Guide; current version 1.1, March 2026 |
| June 2024 | Changes to KVKK on special category data and transfers abroad in force (Law No. 7499) |
| January 2025 | Cyber Security Presidency founded |
| 19 March 2025 | **Cybersecurity Law No. 7545** |
| 5 May 2026 | Fifteen critical infrastructure sectors designated, **health** among them |
| 31 July 2026 | Law No. 7590: internet and domain name powers moved to the Presidency |
| 18 November 2026 | **Drafts** of the Cyber Resilience and Audit regulations opened for comment |

**Does “health is a critical sector” mean our laboratory is critical infrastructure?** Not automatically. The sector has been designated; the Presidency decides which institutions are covered. Still, if you serve a hospital that is covered, the duty reaches you **by contract**.

? You have a written rule but nobody follows it. Are you better off legally? :: Often worse: you have documented that you knew and did not act. Write it, do it, prove it.`],

['Hangi kural hangi soruyu yanıtlar?','Which rule answers which question?',
`Tek bir olay beş ayrı hukuk alanına dokunabilir. Karışıklığı önlemenin yolu kanun numarası ezberlemek değil, **soruyu tanımaktır.**

| Soru | Dayanak | Laboratuvarda ne ister? |
| Sistem ve hizmet güvende mi? | 7545 sayılı Kanun | Açık ve olayı gecikmeksizin Başkanlığa bildirmek (m. 7), istenen bilgiyi vermek |
| Kişinin verisi korunuyor mu? | 6698 sayılı KVKK | Hukuki dayanak, teknik ve idari önlem (m. 12), ihlal bildirimi |
| Sağlık ve genetik veri mi? | KVKK m. 6, Kişisel Sağlık Verileri Yönetmeliği | Sınırlı işleme şartı, dar erişim, ek önlem |
| Veri yurt dışına mı gidiyor? | KVKK m. 9 | Yeterlilik, uygun güvence ya da istisna; standart sözleşme beş iş gününde Kuruma |
| Suç var mı? | TCK 243–245, 135–136, 239 | Yetkisiz giriş, veriyi bozma; kişisel veriyi hukuka aykırı kaydetme ve verme; ticari sır |
| Buluş kimin? | 6769 sayılı Kanun m. 121 | Buluşu üniversiteye gecikmeden yazılı bildirmek |
| Yöntem ve sonuç güvenilir mi? | ISO 15189, tıbbi laboratuvar mevzuatı | İzlenebilirlik, bilgi sistemi denetimi |
| Kamu kurumu ya da kritik işletme mi? | Bilgi ve İletişim Güvenliği Rehberi | Varlık gruplarına göre önlem düzeyi, yılda en az bir iç denetim |

**Kesişim örneği.** Çalınan bir dizüstünde kimliklendirilmiş hasta genomları var: KVKK (ihlal), 7545 (siber olay), TCK (suç duyurusu), sözleşme (ortağa haber), etik kurul (protokol sapması). Beş muhatap, tek olay.

**Bir istisna size yetki vermez.** Araştırma amacı KVKK'da bazı kolaylıklar sağlar; veri güvenliği yükümlülüğünü kaldırmaz.

Aşağıdaki olaylarda **ilk bakılacak** dayanağı seçin.`,
`One incident can touch five different areas of law. The way to avoid confusion is not to memorise numbers but **to recognise the question.** The table is for Türkiye; other countries have their own counterparts.

| Question | Basis | What does it ask of a laboratory? |
| Are the system and service secure? | Law No. 7545 | Report vulnerabilities and incidents to the Presidency without delay (Art. 7), provide requested information |
| Are a person's data protected? | Law No. 6698 (KVKK) | A legal basis, technical and administrative measures (Art. 12), breach notification |
| Health and genetic data? | KVKK Art. 6, Personal Health Data Regulation | Limited grounds, narrow access, extra measures |
| Are data going abroad? | KVKK Art. 9 | Adequacy, safeguards or exception; standard contract notified within five working days |
| Is there a crime? | Criminal Code 243–245, 135–136, 239 | Unauthorised access, corrupting data; unlawfully recording or passing on personal data; trade secrets |
| Whose invention is it? | Law No. 6769 Art. 121 | Written notice of the invention to the university without delay |
| Are method and result reliable? | ISO 15189, medical laboratory rules | Traceability, control of the information system |
| A public body or critical operator? | Information and Communication Security Guide | Level of measures by asset group, internal audit at least yearly |

**An example of overlap.** A stolen laptop holds identified patient genomes: KVKK (breach), 7545 (cyber incident), Criminal Code (complaint), contract (notify the partner), ethics committee (protocol deviation). Five addressees, one event.

**An exemption is not authority.** Research purposes bring some relief under the KVKK; they do not remove the duty to keep data secure.

For the events below choose the basis to look at **first**.`,'dayanak'],

['Saat kaçta öğrendiniz?','At what time did you learn of it?',
`Bildirim süreleri öğrenme anından işler. Bu yüzden olay kaydının ilk satırı neden değil, **saattir.**

| Muhatap | Süre | Durum |
| KVK Kurulu | Gecikmeksizin, en geç **72 saat** | Yürürlükte (Kurul kararı 2019/10) |
| Etkilenen kişiler | Makul en kısa süre | Yürürlükte |
| Siber Güvenlik Başkanlığı | **Gecikmeksizin** | Yürürlükte (7545 m. 7); saat olarak sınır henüz yok |
| Sektörel SOME ya da Başkanlık | İlk bildirim **12 saat**, durum bilgisi **72 saat**, ayrıntılı rapor **bir ay** | **Taslak** (18 Kasım 2026); kesinleşmemiştir |
| Müşteri ve ortaklar | Sözleşmede ne yazıyorsa | Bakın |

> Taslak hakkında :: Siber Dayanıklılık Yönetmeliği taslağı 18 Kasım 2026'da görüşe açıldı, görüş süresi 3 Aralık'ta doldu. Aralık ortasındaki haberlere göre Resmî Gazete'de yayımlanmış bir metin yoktu. Taslak, olayları beş düzeye ayırıyor. Süreler ve kapsam değişebilir.

**Öneri: kendi saatinizi en sıkı olana göre kurun.** Bugün 12 saatte ilk bildirimi yapabilen ekip, taslak kesinleşince hiçbir şey değiştirmez.

**İlk bildirimde beş bilgi yeter:** ne oldu, ne zaman öğrenildi, hangi sistem ve veri, şimdiye kadar ne yapıldı, kiminle görüşülecek. “Araştırılıyor” dürüst bir yanıttır; susmak değildir.

**Bildirimi kim yapar?** Araştırmacı değil, kurumun yetkili birimi. Sizin göreviniz birimi **dakikalar içinde** uyarmak ve saati yazmaktır.

Aşağıya bir öğrenme anı girin; süreler kendiliğinden hesaplansın.`,
`Notification periods run from the moment of learning. That is why the first line of the incident record is not the cause but **the time.** (Türkiye, as of December 2026.)

| Addressee | Period | Status |
| Personal Data Protection Board | Without delay, at most **72 hours** | In force (Board decision 2019/10) |
| People affected | As soon as reasonably possible | In force |
| Cyber Security Presidency | **Without delay** | In force (Law 7545 Art. 7); no limit in hours yet |
| Sectoral response team or Presidency | First notice **12 hours**, status **72 hours**, detailed report **one month** | **Draft** (18 November 2026); not final |
| Clients and partners | Whatever the contract says | Look it up |

> About the draft :: The draft Cyber Resilience Regulation was opened for comment on 18 November 2026 and the comment period ended on 3 December. According to reports in mid-December no text had been published in the Official Gazette. The draft sorts incidents into five levels. Periods and scope may change.

**A suggestion: set your own clock by the strictest one.** A team that can make a first notification in 12 hours today will have to change nothing when the draft becomes final.

**Five facts are enough for the first notice:** what happened, when you learned of it, which system and data, what has been done so far, whom to contact. “Under investigation” is an honest answer; silence is not.

**Who notifies?** Not the researcher but the institution's authorised unit. Your task is to alert that unit **within minutes** and write down the time.

Enter a moment of learning below and the periods will be calculated.`,'sure'],

['Sözleşme, sınır ve sır','Contracts, borders and secrets',
`Çoğu yükümlülük laboratuvara Resmî Gazete'den değil, **imzaladığınız sözleşmeden** gelir. Ortak bir üniversite, bir ilaç şirketi ya da bir hastane sizden kendi kurallarını ister.

**İmzadan önce işaretlenecek dört madde**

- **Bildirim süresi:** “24 saat” yazıyorsa bunu gece yapabilir misiniz?
- **Denetim hakkı:** Karşı taraf neyi, kime baktırabilir? Öteki müşterilerin verisi nasıl korunur?
- **Alt yüklenici:** Bulut sağlayıcınız da bu maddeye uyuyor mu?
- **Veri iadesi ve imhası:** Hangi günde, hangi kanıtla?

**Bilgi sınırı sessizce aşar.** İhracat kontrolünde “teknoloji” çizim, yöntem ve kaynak kodunu da kapsayabilir. Çift kullanımlı bir biyolojik etken, cihaz ya da yazılım söz konusuysa yurt dışındaki bir sunucuya yüklemek de aktarım sayılabilir. Karar araştırmacının değil, hukuk ve ihracat biriminindir.

**Sır, korunduğu kadar sırdır.** Ticari sır iddiası için onu gizli tuttuğunuzu gösterebilmeniz gerekir: sınıf etiketi, erişim listesi, gizlilik anlaşması, kayıt. Herkese açık klasördeki “gizli yöntem” mahkemede zor savunulur.

**Buluş ve yayın sırası.** Patent düşünüyorsanız önce üniversiteye bildirim, sonra başvuru, sonra yayın ya da poster. Kongre özeti de açıklamadır.

**Çalışan ve öğrenci verisi.** Kart geçişi, kamera ve bilgisayar kaydı tutuyorsanız önceden aydınlatma yapılmış olmalı. Gizli izleme, elde ettiğiniz delili de tartışmalı hâle getirir.

? Müşteri sözleşmesinde “her ihlal derhal bildirilir” yazıyor. “Derhal” ne kadar? :: Tartışma çıkmadan sayıya çevirin: ek protokolle “öğrenmeden itibaren en geç 24 saat” gibi. Belirsiz süre, olay gününde sizin aleyhinize yorumlanabilir.`,
`Most duties reach a laboratory not from the statute book but **from the contracts it signs.** A partner university, a drug company or a hospital asks you to follow its own rules.

**Four clauses to mark before signing**

- **Notification period:** if it says “24 hours”, can you do that at night?
- **Right to audit:** what may the other side examine, and through whom? How are other clients' data protected?
- **Subcontractors:** does your cloud provider meet this clause too?
- **Return and destruction of data:** on which day, with what proof?

**Knowledge crosses borders quietly.** In export control “technology” can include drawings, methods and source code. Where a dual-use biological agent, device or software is concerned, uploading to a server abroad may count as a transfer. The decision belongs not to the researcher but to the legal and export offices.

**A secret is a secret only as far as it is protected.** To claim a trade secret you must be able to show you kept it secret: a class label, an access list, a confidentiality agreement, a log. A “secret method” in a public folder is hard to defend in court.

**Order of invention and publication.** If you are thinking of a patent: first notify the university, then file, then publish or present a poster. A congress abstract is a disclosure too.

**Staff and student data.** If you keep card, camera and computer logs, people must have been informed in advance. Secret monitoring makes even the evidence you obtain disputable.

? A client contract says “every breach is reported immediately”. How long is “immediately”? :: Turn it into a number before a dispute arises: by an annex, for example “at most 24 hours after learning”. On the day of an incident an unclear period may be read against you.`],

['Yükümlülük kaydı ve 90 gün','A register of obligations and 90 days',
`Mevzuatı bilmenin kanıtı bir klasör değil, **tek sayfalık bir tablodur.** Her satırda bir yükümlülük ve **bir ad** bulunur.

| Yükümlülük | Uygulayan | Hesap veren | Danışılan |
| Siber olayı Başkanlığa bildirmek | Bilgi güvenliği | Kurum yönetimi | Hukuk, laboratuvar |
| Kişisel veri ihlalini 72 saatte bildirmek | Veri koruma sorumlusu | Kurum yönetimi | Bilgi güvenliği |
| Standart sözleşmeyi beş iş gününde bildirmek | Hukuk | Kurum yönetimi | Proje yürütücüsü |
| Buluşu üniversiteye bildirmek | Buluşu yapan | Teknoloji transfer ofisi | Hukuk |
| Müşteriye ihlali haber vermek | Laboratuvar sorumlusu | Birim yöneticisi | Hukuk, iletişim |

Bu bir şablondur; roller kurumunuza göre değişir. Değişmeyen kural: **her satırda tek hesap veren.**

**90 gün**

| Süre | Çıktı |
| 1–30. gün | Yükümlülük kaydı: kanun, fon, sözleşme; her satırda sahip |
| 31–60. gün | Bildirim kılavuzu: kendi saatiniz, muhataplar, hazır ileti taslakları |
| 61–90. gün | Tedarikçi ve ortak sözleşmelerine güvenlik ve bildirim maddesi; bütün saatlerin birlikte işlediği bir tatbikat |

**Yönetim için beş soru**

- Kritik sektörlerden hangisindeyiz, hangi müşterimiz üzerinden?
- Başkanlığa kim, kendi kuralımıza göre kaç saatte bildirir?
- Hassas verimiz nerede, yurt dışından kim ulaşabilir?
- Bugün hangi tedarikçinin açık erişimi var?
- Bildirimi en son ne zaman baştan sona prova ettik?

“Bilmiyorum” kötü bir yanıt değildir; ilk açığınızdır ve 17. modülün girdisidir.

**Kaynaklar (erişim: Aralık 2026)**

- 7545 sayılı Siber Güvenlik Kanunu. Resmî Gazete 32846; 19 Mart 2025. 7590 sayılı Kanun; 31 Temmuz 2026.
- 6698 sayılı KVKK; KVK Kurulu kararı 2019/10. [KVKK standart sözleşme duyurusu](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu); 2025.
- Siber Dayanıklılık Yönetmeliği taslağı, kamuoyu görüşü; 18 Kasım 2026. [M. B. Kaya'nın derlemesi](https://mbkaya.com/siber-dayaniklilik-yonetmeligi-sgb/)
- Cumhurbaşkanlığı Genelgesi 2019/12; Bilgi ve İletişim Güvenliği Rehberi 1.1, 2026.
- Bu modül Prof. Dr. Ahmet Altun'un Ankara 2026 mevzuat sunumundan laboratuvarlara uyarlanmıştır.`,
`The proof that you know the law is not a folder but **a one-page table.** Each row has an obligation and **one name.**

| Obligation | Responsible | Accountable | Consulted |
| Report a cyber incident to the Presidency | Information security | Institution's management | Legal, laboratory |
| Report a personal data breach in 72 hours | Data protection officer | Institution's management | Information security |
| Notify the standard contract in five working days | Legal | Institution's management | Principal investigator |
| Notify the university of an invention | The inventor | Technology transfer office | Legal |
| Tell the client about a breach | Laboratory manager | Head of unit | Legal, communications |

This is a template; roles vary by institution. The rule that does not vary: **one accountable person per row.**

**90 days**

| Period | Output |
| Days 1–30 | Register of obligations: law, funder, contract; an owner on every row |
| Days 31–60 | Notification playbook: your own clock, addressees, draft messages ready |
| Days 61–90 | Security and notification clauses in vendor and partner contracts; an exercise with all clocks running together |

**Five questions for management**

- Which critical sector are we in, and through which client?
- Who reports to the Presidency, and within how many hours by our own rule?
- Where are our sensitive data, and who can reach them from abroad?
- Which vendor has open access today?
- When did we last rehearse a notification from start to finish?

“I do not know” is not a bad answer; it is your first gap and the input for module 17.

**Sources (accessed December 2026)**

- Cybersecurity Law No. 7545. Official Gazette 32846; 19 March 2025. Law No. 7590; 31 July 2026.
- Law No. 6698 (KVKK); Data Protection Board decision 2019/10. [KVKK announcement on standard contracts](https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu); 2025 (in Turkish).
- Draft Cyber Resilience Regulation, public consultation; 18 November 2026. [Compilation by M. B. Kaya](https://mbkaya.com/siber-dayaniklilik-yonetmeligi-sgb/) (in Turkish)
- Presidential Circular 2019/12; Information and Communication Security Guide 1.1, 2026.
- This module was adapted for laboratories from Prof. Dr. Ahmet Altun's Ankara 2026 talk on legislation.`]
];
window.EXPERT.push({ id: 'mevzuat', from: ['ankara-mevzuat'], tool: 'sozluk', n: 8, pass: 6,
 title: ['Mevzuat ve bildirim','Legislation and notification'],
 blurb: ['Hangi kural hangi soruyu yanıtlar? Bildirim sürelerini kendi saatinizle hesaplayın.','Which rule answers which question? Calculate notification periods from your own clock.'],
 q: [
 ['Aralık 2026 itibarıyla 7545’e göre siber olay Başkanlığa ne zaman bildirilir?','As of December 2026, when is a cyber incident reported under Law 7545?','Gecikmeksizin; saat sınırı taslak aşamasında','Without delay; a limit in hours is still at draft stage','En geç bir ay içinde','Within a month at most','Bildirim gerekmez','No report is needed','12 saatlik ilk bildirim taslakta yer alıyor; kesinleşip kesinleşmediğini denetleyin.','The 12-hour first notice is in the draft; check whether it has become final.'],
 ['KVKK ihlal bildiriminde 72 saat ne zaman başlar?','When do the 72 hours for a KVKK breach begin?','İhlal öğrenildiğinde','When the breach is learned of','Saldırı başladığında','When the attack began','Rapor yazılınca','When the report is written','Bu yüzden öğrenme saati ilk satıra yazılır.','That is why the time of learning goes on the first line.'],
 ['Sağlık sektörü kritik altyapı ilan edildi. Bu, her laboratuvarın kapsamda olduğu anlamına gelir mi?','Health was designated a critical sector. Does this mean every laboratory is covered?','Hayır; kurumları Başkanlık belirler, ama sözleşmeyle yükümlülük gelebilir','No; the Presidency decides on institutions, but duties may come by contract','Evet, kendiliğinden','Yes, automatically','Yalnız özel laboratuvarlar','Only private laboratories','Kapsamdaki hastane, koşullarını tedarikçisine yansıtır.','A hospital that is covered passes its conditions on to suppliers.'],
 ['Bildirim için bilgiler eksik ve süre doluyor. Doğrusu?','Information is incomplete and time is running out. What is right?','Bilinenle bildirip sonra tamamlamak','Notify with what is known and complete it later','Tam bilgi gelene dek beklemek','Wait for complete information','Tahminleri kesin gibi yazmak','Write guesses as facts','“Araştırılıyor” dürüst bir yanıttır.','“Under investigation” is an honest answer.'],
 ['Yurt dışındaki ortağa kişisel veri aktarımı için imzalanan standart sözleşme?','A standard contract signed for transferring personal data to a partner abroad?','Beş iş günü içinde Kuruma bildirilir','Is notified to the authority within five working days','Dosyada saklanması yeter','Only needs to be kept on file','Yalnız ortak bildirir, kontrol gerekmez','Only the partner notifies; no check needed','Süre imzaların tamamlanmasından işler.','The period runs from completion of the signatures.'],
 ['Hangisi ticari sır iddiasını en çok güçlendirir?','Which most strengthens a trade secret claim?','Sınıf etiketi, erişim listesi ve kayıt','A class label, an access list and logs','Yöntemin karmaşık olması','The method being complicated','Klasör adında “gizli” yazması','The word “secret” in the folder name','Gizli tuttuğunuzu gösterebilmeniz gerekir.','You must be able to show you kept it secret.'],
 ['Patent düşünülen buluşta doğru sıra?','The right order for an invention you may patent?','Üniversiteye bildirim, başvuru, yayın','Notify the university, file, publish','Poster, yayın, başvuru','Poster, publication, filing','Önce sosyal medya','Social media first','Kongre özeti de açıklama sayılabilir.','A congress abstract may count as disclosure.'],
 ['Personel kayıtlarını izlemek için ön koşul?','A precondition for monitoring staff logs?','Önceden aydınlatma, belirli amaç ve süre','Prior information, a defined purpose and period','Hiçbiri, kurumun hakkıdır','None, it is the institution’s right','Gizli tutmak','Keeping it secret','Gizli izleme elde edilen delili de tartışmalı kılar.','Secret monitoring makes the evidence disputable.'],
 ['Yükümlülük tablosunda bir satırda iki hesap veren varsa?','What if a row in the register has two accountable people?','Tek ada indirilir','Reduce it to one name','Daha güvenlidir','It is safer','Fark etmez','It makes no difference','İki hesap veren, pratikte hiç hesap veren demektir.','Two accountable people means none in practice.'],
 ['Taslak bir yönetmeliğe nasıl yaklaşılır?','How should you treat a draft regulation?','Yürürlükte saymadan, planı ona göre hazırlayarak','Not as in force, but preparing plans for it','Kesinleşmiş kural gibi aktararak','Quoting it as a final rule','Tümüyle yok sayarak','Ignoring it entirely','Taslak olduğunu ve tarihini her aktarımda belirtin.','State that it is a draft, with its date, each time you quote it.']
 ] });
