/* Öğrenme içeriği üst verisi ve rol bazlı çalışma yolları.
   Her metin [Türkçe, İngilizce] sırasıyladır. Süreler dakika cinsindendir. */
export const META = {
  temeller: {
    min: 24, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Biyogüvenlik, biyoemniyet ve siber güvenliğin kesiştiği noktayı açıklamak', 'Explain where biosafety, biosecurity and cybersecurity meet'],
      ['Gizlilik, bütünlük ve erişilebilirlik hedeflerini bir laboratuvar olayında ayırt etmek', 'Distinguish confidentiality, integrity and availability in a laboratory incident'],
      ['Risk değerlendirmesinin ilk adımlarını ve ramak kala bildiriminin önemini sıralamak', 'Order the first steps of risk assessment and why near-miss reporting matters']
    ]
  },
  bilgi: {
    min: 23, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['BT ile işletim teknolojisi (OT) arasındaki farkı ve riskini açıklamak', 'Explain the difference between IT and operational technology (OT) and its risk'],
      ['Ağ bölütleme, en az yetki ve 3-2-1 yedekleme ilkelerini uygulamak', 'Apply network segmentation, least privilege and the 3-2-1 backup rule'],
      ['Şüpheli bir olayda ilk 15 dakikadaki adımları sıralamak', 'Order the steps of the first 15 minutes in a suspicious incident']
    ]
  },
  korunma: {
    min: 22, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Sahte iletinin işaretlerini gerçek bir e-postadan ayırmak', 'Tell a fake message from a genuine one using its signs'],
      ['Oltalama iletisini doğru kanala bildirmek ve ekini açmamak', 'Report a phishing message through the right channel without opening it'],
      ['Bir yedeğin ancak geri yükleme denenince güvence olduğunu açıklamak', 'Explain why a backup is assurance only after a restore has been tested']
    ]
  },
  mfa: {
    min: 22, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Bilgi, sahiplik ve biyometri faktörlerini ayırt etmek', 'Distinguish knowledge, possession and biometric factors'],
      ['Oltalamaya dirençli yöntemleri (geçiş anahtarı, donanım anahtarı) seçmek', 'Choose phishing-resistant methods (passkeys, security keys)'],
      ['Kurtarma kodlarını ve yedek doğrulama yöntemini güvenle saklamak', 'Store recovery codes and a backup authentication method safely']
    ]
  },
  varlik: {
    min: 22, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Görünen ve görünmeyen laboratuvar varlıklarını envantere yazmak', 'Inventory visible and hidden laboratory assets'],
      ['Varlık, tehdit, zayıflık ve olay terimlerini doğru kullanmak', 'Use asset, threat, vulnerability and event terms correctly'],
      ['Risk cümlesi kurup riskleri etki ve olasılığa göre sıralamak', 'Write risk statements and rank risks by impact and likelihood']
    ]
  },
  hirsizlik: {
    min: 23, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Saldırı zincirindeki halkaları ve her halkanın savunmasını açıklamak', 'Describe the links of the attack chain and the defence for each'],
      ['İçeriden tehdit ile tedarikçi erişiminin neden farklı olduğunu değerlendirmek', 'Assess why insider threat and vendor access are different'],
      ['Sızıntı ya da yetkisiz veri hareketini fark edip bildirmek', 'Notice and report a leak or unauthorised data movement']
    ]
  },
  isbirligi: {
    min: 23, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Yeni bir ortağın güvenlik ve veri paylaşımı beklentilerini değerlendirmek', 'Evaluate a new partner’s security and data-sharing expectations'],
      ['Paylaşılacak veriyi sınıflandırıp uygun kanalı ve anlaşmayı seçmek', 'Classify shared data and choose the right channel and agreement'],
      ['Fikri mülkiyet, yayın ve gizlilik yükümlülüklerini ayırt etmek', 'Distinguish intellectual property, publication and confidentiality obligations']
    ]
  },
  butunluk: {
    min: 26, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Ham veriden yayına izlenebilir bir kayıt zinciri kurmak', 'Build a traceable record chain from raw data to publication'],
      ['Veri bütünlüğünü tehdit eden hata ve müdahaleleri ayırt etmek', 'Distinguish errors and tampering that threaten data integrity'],
      ['Görsel ve şekil denetiminde bütünlük ihlallerini fark etmek', 'Spot integrity breaches in image and figure checks'],
      ['Dürüst kayıt ve düzeltme sürecini uygulamak', 'Apply honest recording and correction practice']
    ]
  },
  yz: {
    min: 27, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Yapay zekâ çıktısını doğrulamadan kullanmamak', 'Verify AI output before relying on it'],
      ['Gizli ve kişisel veriyi dış yapay zekâ araçlarına yükleme riskini değerlendirmek', 'Assess the risk of uploading confidential or personal data to external AI tools'],
      ['Çift kullanımlı riskleri ve yapay zekâ kullanım kaydını yönetmek', 'Manage dual-use risks and the register of AI use']
    ]
  },
  csf: {
    min: 30, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['CSF 2.0’ın altı fonksiyonunu ve Yönetişim’in (GV) merkezî yerini açıklamak', 'Explain the six CSF 2.0 functions and why Govern (GV) sits at the centre'],
      ['Kanıta dayalı mevcut ve hedef profil puanları oluşturmak', 'Build evidence-based current and target profile scores'],
      ['Açıkları etki ve çabaya göre sıralayıp eylem planına dönüştürmek', 'Rank gaps by impact and effort and turn them into an action plan']
    ]
  },
  olay: {
    min: 34, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Olayı düzeyine göre sınıflandırıp ilk müdahale adımlarını yönetmek', 'Triage an incident and manage the first response steps'],
      ['Ağ izolasyonu ile numune ve muhafaza kararlarını RACI’ye göre koordine etmek', 'Coordinate network isolation and sample and containment decisions through a RACI'],
      ['Bildirim sürelerini, kanıtı korumayı ve doğrulanmış geri dönüşü uygulamak', 'Apply notification deadlines, evidence preservation and validated recovery']
    ]
  },
  ot: {
    min: 20, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Cihaz bilgisayarları ve bina otomasyonu gibi OT varlıklarını envantere almak', 'Inventory OT assets such as instrument PCs and building automation'],
      ['OT ağlarını ofis ve İnternet ağından bölütleyip erişimi sınırlamak', 'Segment OT networks from office and internet access and limit access'],
      ['Eski üretici yazılımı ve uzaktan servis erişimini riski azaltarak yönetmek', 'Manage legacy vendor software and remote service access with reduced risk']
    ]
  },
  veri: {
    min: 21, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['LIMS, bulut ve kişisel cihazlardaki veri akışlarını haritalamak', 'Map data flows across LIMS, cloud and personal devices'],
      ['Erişim, paylaşım ve saklama kurallarını veri sınıflarına göre belirlemek', 'Set access, sharing and retention rules by data class'],
      ['Kişisel cihaz ve bulut kullanımının risklerini azaltacak önlemleri seçmek', 'Choose controls that reduce the risks of personal devices and cloud use']
    ]
  },
  mimari: {
    min: 24, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Güvenli laboratuvar mimarisinin bileşenlerini (bölütleme, kimlik, yedek, izleme) açıklamak', 'Explain the components of secure laboratory architecture (segmentation, identity, backup, monitoring)'],
      ['Kayıt ve izleme (log) gereksinimlerini ve saklama sürelerini belirlemek', 'Define logging requirements and retention periods'],
      ['Kesintiye dayanıklılık ve iş sürekliliği için yedek ve alternatifleri planlamak', 'Plan backups and alternatives for resilience and business continuity']
    ]
  },
  mevzuat: {
    min: 21, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Laboratuvarı bağlayan yasal ve sözleşmesel yükümlülükleri listelemek', 'List the legal and contractual obligations that bind the laboratory'],
      ['Kişisel veri ihlalinde bildirim süresini ve sorumluları belirlemek', 'Identify the notification deadline and owners for a personal data breach'],
      ['Olay sonrası kayıt, bildirim ve hukuki kanıtı düzenli tutmak', 'Keep post-incident records, notifications and legal evidence in order']
    ]
  },
  sop: {
    min: 21, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Politika, prosedür (SOP) ve iş talimatı arasındaki farkı ayırt etmek', 'Tell a policy, an SOP and a work instruction apart'],
      ['Rol, adım, kayıt ve olumsuz durum yolunu içeren uygulanabilir bir SOP yazmak', 'Write an actionable SOP with roles, steps, records and an incident route'],
      ['SOP’u onaylatmak, eğitimini vermek ve düzenli gözden geçirmek', 'Get an SOP approved, train on it and review it regularly']
    ]
  },
  oncelik: {
    min: 25, updated: ['24 Aralık 2026', '24 December 2026'],
    objectives: [
      ['Açıkları etki ve çabaya göre puanlayıp öncelik sırasına koymak', 'Score gaps by impact and effort and prioritise them'],
      ['Hızlı kazanımlar ile yapısal yatırımları ayırmak', 'Separate quick wins from structural investments'],
      ['90 günlük, sorumlusu ve ölçütü olan bir yol haritası hazırlamak', 'Prepare a 90-day roadmap with owners and measures']
    ]
  }
};

/* Rol bazlı yollar: seçilen yoldaki modüller beklemeden açılır;
   tamamlama belgesi yine tüm modülleri ve final sınavını ister. */
export const PATHS = [
  {
    id: 'baslangic',
    title: ['Başlangıç: günlük farkındalık', 'Start here: everyday awareness'],
    who: ['Laboratuvara yeni başlayan öğrenciler ve tüm personel için.', 'For new students and all laboratory staff.'],
    mods: ['temeller', 'bilgi', 'korunma', 'mfa']
  },
  {
    id: 'arastirmaci',
    title: ['Araştırmacı ve veri sorumlusu', 'Researcher and data owner'],
    who: ['Veri üreten, paylaşan ve yayımlayan araştırmacılar için.', 'For researchers who create, share and publish data.'],
    mods: ['temeller', 'varlik', 'isbirligi', 'butunluk', 'yz']
  },
  {
    id: 'laboratuvar',
    title: ['Laboratuvar yöneticisi', 'Laboratory manager'],
    who: ['Numune, cihaz ve süreç güvenliğinden sorumlu yöneticiler için.', 'For managers responsible for samples, instruments and processes.'],
    mods: ['varlik', 'korunma', 'olay', 'mevzuat', 'sop', 'oncelik']
  },
  {
    id: 'bt',
    title: ['BT ve siber güvenlik ekibi', 'IT and cybersecurity team'],
    who: ['Laboratuvar sistemlerini kuran ve destekleyen teknik ekipler için.', 'For technical teams that build and support laboratory systems.'],
    mods: ['bilgi', 'mfa', 'hirsizlik', 'ot', 'mimari', 'veri']
  },
  {
    id: 'kurumsal',
    title: ['Kurumsal karar verici', 'Institutional decision-maker'],
    who: ['Risk sahipleri, kalite birimleri ve üst yönetim için.', 'For risk owners, quality units and senior management.'],
    mods: ['temeller', 'csf', 'olay', 'mevzuat', 'sop', 'oncelik']
  }
];
