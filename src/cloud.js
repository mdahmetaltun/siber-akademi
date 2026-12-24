/* Firestore: belge doğrulama kaydı ve onaylı, takma adlı katılım sayıları.
   Yetkiler firestore.rules dosyasındadır; buradaki denetimler yalnız arayüz içindir. */
import {
  getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, deleteDoc, writeBatch,
  collection, query, where, getCount, getAggregate, average, increment, serverTimestamp, runTransaction
} from 'firebase/firestore/lite';
import { app, auth } from './firebase.js';

const db = getFirestore(app);
if (import.meta.env.VITE_EMULATOR) connectFirestoreEmulator(db, '127.0.0.1', 8088);

const uid = () => { if (!auth.currentUser) throw new Error('signed-out'); return auth.currentUser.uid; };

/* ---------- belge doğrulama ---------- */
const slotRef = level => doc(db, 'slots', `${uid()}_${level}`);
const certRef = code => doc(db, 'certificates', code);
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';   /* karışan harfler (I, L, O, U) yok */
/* Kod rastgeledir: ad, tarih ya da puandan türetilemez, sırayla denenemez. */
const newCode = (level, date) => (level === 'expert' ? 'SBG-U-' : 'SBG-') + date.replace(/-/g, '') + '-'
  + Array.from(crypto.getRandomValues(new Uint8Array(12)), b => ABC[b & 31]).join('');

export async function certRecord(level){
  const slot = await getDoc(slotRef(level));
  if (!slot.exists()) return null;
  const { code } = slot.data(), cert = await getDoc(certRef(code));
  return cert.exists() ? { code, ...cert.data() } : null;
}
/* Kişi başına kademe başına tek geçerli kayıt: ad değişirse eski kod geçersiz olur. */
export async function registerCert(level, name, date){
  const old = await certRecord(level);
  if (old && old.name === name) return old;
  const code = newCode(level, old ? old.date : date), rec = { name, date: old ? old.date : date, level };
  const b = writeBatch(db);
  if (old) b.delete(certRef(old.code));
  b.set(certRef(code), rec);
  b.set(slotRef(level), { code });
  await b.commit();
  return { code, ...rec };
}
export async function removeCert(level){
  const old = await certRecord(level);
  if (!old) return;
  const b = writeBatch(db);
  b.delete(certRef(old.code)); b.delete(slotRef(level));
  await b.commit();
}

/* ---------- onaylı ilerleme kaydı ---------- */
const progressRef = () => doc(db, 'progress', uid());
/* step(eski veri | null) → null (dokunma) ya da { data, write }. Aynı anda yazan iki cihaz birbirini ezmez. */
export const progressTx = step => runTransaction(db, async tx => {
  const ref = progressRef(), snap = await tx.get(ref), out = step(snap.exists() ? snap.data() : null);
  if (!out) return null;
  if (out.write) tx.set(ref, { ...out.data, updated: serverTimestamp() });
  return out.data;
});
export const dropProgress = () => deleteDoc(progressRef());

/* ---------- onaylı katılım sayıları ---------- */
const meRef = () => doc(db, 'participants', uid());
export async function joinStats(done){
  const ref = meRef();
  if ((await getDoc(ref)).exists()) return done.pair && trackPair(...done.pair);
  await setDoc(ref, {
    joined: serverTimestamp(),
    coreTries: done.core ? 1 : 0, corePass: !!done.core,
    expertTries: done.expert ? 1 : 0, expertPass: !!done.expert,
    ...(done.pair ? { preScore: done.pair[0], postScore: done.pair[1] } : {})
  });
}
export const statsJoined = async () => (await getDoc(meRef())).exists();
/* Ön ve son test puanı yalnız ikisi de varsa ve bir kez yazılır; ilk sonuç geçerlidir. */
export async function trackPair(pre, post){
  const snap = await getDoc(meRef());
  if (snap.exists() && !('postScore' in snap.data())) await updateDoc(meRef(), { preScore: pre, postScore: post });
}
export const leaveStats = () => deleteDoc(meRef());
export const trackExam = (level, ok) => updateDoc(meRef(), { [`${level}Tries`]: increment(1), ...(ok ? { [`${level}Pass`]: true } : {}) });

/* ---------- yönetici ---------- */
export const isAdmin = async () => (await getDoc(doc(db, 'admins', uid()))).exists();
export async function totals(){
  const all = collection(db, 'participants');
  const n = async (...w) => (await getCount(query(all, ...w))).data().count;
  const avg = async f => (await getAggregate(all, { v: average(f) })).data().v;
  const [joined, coreTried, corePass, expertTried, expertPass, pairs, pre, post] = await Promise.all([
    n(), n(where('coreTries', '>', 0)), n(where('corePass', '==', true)),
    n(where('expertTries', '>', 0)), n(where('expertPass', '==', true)),
    n(where('postScore', '>=', 0)), avg('preScore'), avg('postScore')
  ]);
  return { joined, coreTried, corePass, expertTried, expertPass, pairs, pre, post };
}
