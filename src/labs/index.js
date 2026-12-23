/* Derslerin içine yerleşen etkileşimli uygulamalar. Her biri (el) alır ve kendi durumunu saklar. */
import { S, t, esc } from '../kit.js';
import { choice } from './choice.js';
import { esle } from './esle.js';
import { profil } from './profil.js';
import { halmer } from './halmer.js';
import { kutu } from './kutu.js';
import { yetki } from './yetki.js';
import { TRIAGE, RACI, ACTIONS } from './items.js';
import * as temel from './items-temel.js';
import * as uygulayici from './items-uygulayici.js';
import { uclu } from './uclu.js';
import * as uzman from './items-uzman.js';
import { plan } from './plan.js';
import { saat, sure } from './zaman.js';
import { tahta } from './tahta.js';
import { riskkaydi, yzkayit, yolharitasi } from './kayit.js';
import { nhesap, yaygin, ozet } from './hesap.js';

const LABS = {
  esle, profil, halmer, kutu, yetki, uclu, riskkaydi, yzkayit, nhesap, yaygin, ozet, plan, saat, sure, tahta, yolharitasi,
  ...Object.fromEntries(Object.entries({ ...temel, ...uygulayici, ...uzman }).map(([k, v]) => [k.toLowerCase(), el => choice(el, k.toLowerCase(), v)])),
  eylem: el => choice(el, 'eylem', ACTIONS),
  triyaj: el => choice(el, 'triyaj', TRIAGE),
  raci: el => choice(el, 'raci', RACI)
};
export const mountLab = (id, el) => LABS[id]?.(el);
export const resetLabs = () => S.save('labs', {});

const NAMES = {
  plan: ['Laboratuvar planı','Laboratory plan'], otkarar: ['Süreci durdurmadan karar verin','Decide without stopping the process'],
  akis: ['Bir sonucun akışı','The flow of a result'], saglayici: ['Sağlayıcının yanıtı','The provider’s answer'],
  bolge: ['Varlığı bölgesine koyun','Put the asset in its zone'], kural: ['Güvenlik duvarı kuralları','Firewall rules'], saat: ['Gerçek sıra hangisi?','What is the true order?'],
  dayanak: ['İlk hangi dayanağa bakılır?','Which basis comes first?'], sure: ['Bildirim süreleri','Notification periods'],
  belge: ['Hangi belgeye ait?','Which document is it?'], adim: ['Eksik parçayı bulun','Find the missing part'],
  ipucu: ['On iki ipucu','Twelve clues'], tahta: ['Öncelik tahtası','Priority board'], yolharitasi: ['90 günlük yol haritanız','Your 90-day roadmap'],
  uclu: ['Yalnız üç varlık','Only three assets'], riskkaydi: ['Risk kaydınız','Your risk register'],
  sinyal: ['İşaret mi, kanıt mı?','A sign or evidence?'], tedarik: ['Erişim istekleri','Access requests'],
  ortak: ['Ortak ön değerlendirmesi','Assessing the partner'], kimlik: ['Bu veri anonim mi?','Are these data anonymous?'],
  nhesap: ['Etkin n hesaplayıcı','Effective n calculator'], ozet: ['Parmak izini görün','See the fingerprint'], sekil: ['Şekil denetimi','Figure audit'],
  yaygin: ['Yaygınlık tuzağı','The prevalence trap'], yzveri: ['Yüklemeli mi?','Should you upload it?'], yzkayit: ['Yapay zekâ kullanım kaydı','Register of AI use'],
  alan: ['Hangi alanın işi?','Which field acts first?'], kontrol: ['En güçlü yapılabilir kontrol','The strongest feasible control'],
  cihaz: ['Bu cihaza ne yaparsınız?','What do you do with this device?'], zincir: ['Zinciri kırın','Break the chain'],
  kutu: ['Gelen kutusu','The inbox'], yedekplan: ['Bu bir yedek mi?','Is this a backup?'],
  faktor: ['Hangi hesaba hangi yöntem?','Which method for which account?'], yetki: ['Yetki matrisi','Permission matrix'],
  esle: ['Üç olay, on iki kategori','Three events, twelve categories'], profil: ['Profil oluşturucu','Profile builder'],
  eylem: ['Eylem denetimi','Action check'], triyaj: ['Olay triyajı','Incident triage'],
  raci: ['Kim hesap verir?','Who is accountable?'], halmer: ['Karar tatbikatı','Decision exercise']
};
export const labName = id => esc(t(NAMES[id]));
