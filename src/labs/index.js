/* Derslerin içine yerleşen etkileşimli uygulamalar. Her biri (el) alır ve kendi durumunu saklar. */
import { S, t, esc } from '../kit.js';
import { choice } from './choice.js';
import { esle } from './esle.js';
import { profil } from './profil.js';
import { halmer } from './halmer.js';
import { TRIAGE, RACI, ACTIONS } from './items.js';

const LABS = {
  esle, profil, halmer,
  eylem: el => choice(el, 'eylem', ACTIONS),
  triyaj: el => choice(el, 'triyaj', TRIAGE),
  raci: el => choice(el, 'raci', RACI)
};
export const mountLab = (id, el) => LABS[id]?.(el);
export const resetLabs = () => S.save('labs', {});

const NAMES = {
  esle: ['Üç olay, on iki kategori','Three events, twelve categories'], profil: ['Profil oluşturucu','Profile builder'],
  eylem: ['Eylem denetimi','Action check'], triyaj: ['Olay triyajı','Incident triage'],
  raci: ['Kim hesap verir?','Who is accountable?'], halmer: ['Karar tatbikatı','Decision exercise']
};
export const labName = id => esc(t(NAMES[id]));
