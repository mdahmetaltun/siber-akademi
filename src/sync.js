/* Ders ilerlemesini, kullanıcı onayladıysa, hesabında saklar ve cihazlar arasında birleştirir.
   Tek doğruluk kaynağı sunucudaki kayıttır: kayıt varsa onay vardır, silinince her cihazda biter.
   Öz değerlendirme, araç ve uygulama kayıtları buraya hiç girmez; yalnız tarayıcıda kalır. */
import { S, M, X, PATHS, TRACKS, PREPOST, state, cards } from './kit.js';
import { progressTx, dropProgress } from './cloud.js';

const mods = M.concat(X);
const lessonKeys = new Set(mods.flatMap(m => cards(m).map((_, i) => `${m.id}:${i}`))), modKeys = new Set(mods.map(m => m.id));
const keysOf = (o, known) => Object.keys(o || {}).filter(k => o[k] && known.has(k)).sort().join(',');
const mapOf = (s, known) => Object.fromEntries(String(s || '').split(',').filter(k => known.has(k)).map(k => [k, true]));
const result = (r, max) => (r && Number.isInteger(r.score) && r.score >= 0 && r.score <= max && /^20\d\d-\d\d-\d\d$/.test(r.date) ? { score: r.score, date: r.date } : null);
const whole = n => (Number.isSafeInteger(n) && n > 0 ? n : 0);
const rest = s => ({
  final: result(s.final, TRACKS.core.n), xfinal: result(s.xfinal, TRACKS.expert.n), pre: result(s.pre, PREPOST.length), post: result(s.post, PREPOST.length),
  path: PATHS.some(p => p.id === s.path) ? s.path : '', pathAt: whole(s.pathAt), epoch: whole(s.epoch)
});
const pack = s => ({ read: keysOf(s.read, lessonKeys), passed: keysOf(s.passed, modKeys), ...rest(s) });
const unpack = d => ({ read: mapOf(d.read, lessonKeys), passed: mapOf(d.passed, modKeys), ...rest(d) });

const best = (a, b) => (!a || !b ? a || b : a.score !== b.score ? (a.score > b.score ? a : b) : a.date <= b.date ? a : b);
const first = (a, b) => (!a || !b ? a || b : a.date < b.date ? a : b);   /* ön ve son testte ilk deneme geçerlidir */
/* epoch "Sıfırla" ile büyür: yeni sıfırlama, öteki cihazlardaki eski ilerlemeyi geri getirtmez. */
function merge(a, b){
  if (a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;
  const p = a.pathAt > b.pathAt ? a : b;
  return { read: { ...a.read, ...b.read }, passed: { ...a.passed, ...b.passed }, final: best(a.final, b.final), xfinal: best(a.xfinal, b.xfinal),
    pre: first(b.pre, a.pre), post: first(b.post, a.post), path: p.path, pathAt: p.pathAt, epoch: a.epoch };
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

let on = false, timer = 0, chain = Promise.resolve(), last = 0, failed = false;
export const syncOn = () => on;
export const syncFailed = () => failed;
export const syncAsked = () => on || !!S.load('sync', null);

function apply(remote){
  const before = pack(state), next = merge(unpack(before), unpack(remote));
  if (same(pack(next), before)) return;
  Object.assign(state, next);
  S.save('course', state); S.sideProgress?.();
  /* Yalnız özet sayfalar yenilenir; ders ya da sınav ortasındaki kişi rahatsız edilmez. */
  if (S.authReady && /^#?(home|egitim)?$/.test(location.hash)) S.route();
}
async function run(create){
  clearTimeout(timer); timer = 0;
  let sent;
  const remote = await progressTx(old => {
    if (!old && !create) return null;
    const mine = pack(state), plain = old && pack(unpack(old));
    sent = old ? pack(merge(unpack(mine), unpack(old))) : mine;
    return { data: sent, write: !old || !same(sent, plain) };
  });
  last = Date.now(); failed = false;
  if (!remote) {                                 /* kayıt yok: hiç açılmamış ya da başka cihazda kapatılmış */
    on = false; if (S.load('sync', null) === 'yes') S.save('sync', 'no');
    return;
  }
  on = true; S.save('sync', 'yes'); apply(remote);
}
/* İşlemler sıraya girer; aynı anda iki eşitleme yürümez. */
const enqueue = fn => { const p = chain.then(fn); chain = p.catch(() => {}); return p; };
export const syncNow = () => enqueue(() => run(false)).catch(e => { failed = true; throw e; });
export const startSync = () => { on = S.load('sync', null) === 'yes'; return syncNow(); };
export const flushSync = () => (on && timer ? syncNow() : chain);
export const setSync = yes => enqueue(async () => {
  if (yes) return run(true);
  clearTimeout(timer); timer = 0;
  await dropProgress(); on = false; failed = false; S.save('sync', 'no');
});
S.queueSync = () => { if (on) { clearTimeout(timer); timer = setTimeout(() => syncNow().catch(() => {}), 3000); } };

document.addEventListener('visibilitychange', () => {
  if (!on) return;
  if (document.visibilityState === 'hidden') { if (timer) syncNow().catch(() => {}); }
  else if (failed || Date.now() - last > 60000) syncNow().catch(() => {});
});
addEventListener('online', () => { if (on) syncNow().catch(() => {}); });
