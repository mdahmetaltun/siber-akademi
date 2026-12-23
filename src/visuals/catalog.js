/* Sahnelerin kataloğu: saf veri, tarayıcı ya da Node tarafında güvenle içe aktarılır. */
import core from './scenes-core.js';
import expertCore from './scenes-expert-core.js';
import expertUzman from './scenes-expert-uzman.js';
import { C } from './engine.js';

export const SCENES = { ...core, ...expertCore, ...expertUzman };

/* Hangi modülün kaçıncı dersi hangi sahneyi gösterir. */
export const PLACEMENT = {
  temeller: { 0: 'kesisme', 1: 'riskKontrol' },
  bilgi: { 0: 'saldiriYuzeyi', 4: 'ucDuvar' },
  korunma: { 4: 'durDogrula' },
  mfa: { 1: 'faktorler' },
  varlik: { 3: 'riskMatrisi' },
  hirsizlik: { 2: 'icTehdit' },
  isbirligi: { 2: 'veriPaylasimi' },
  butunluk: { 2: 'hamDosya' },
  yz: { 2: 'yzDogrulama' },
  csf: { 1: 'csfCekirdek' },
  olay: { 4: 'ilkSaat' },
  ot: { 3: 'otZones' },
  veri: { 0: 'sonucYolculugu' }
};

export const ACCENTS = {
  kesisme: C.turq, riskKontrol: C.amber, saldiriYuzeyi: C.pink, ucDuvar: C.turq, durDogrula: C.pink,
  faktorler: C.violet, riskMatrisi: C.pink, icTehdit: C.amber, veriPaylasimi: C.violet, hamDosya: C.turq,
  yzDogrulama: C.amber, csfCekirdek: C.violet, ilkSaat: C.pink, otZones: C.turq, sonucYolculugu: C.green
};

export const sceneFor = (moduleId, lesson) => PLACEMENT[moduleId]?.[lesson] || null;
