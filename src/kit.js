/* Görünümlerin ortak kullandığı yardımcılar ve ders durumu. */
import { PATHS, META } from './content.js';
export { PATHS, META };
export const S = window.APP;
export const { T, esc, $, $$ } = window;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const cleanups = [];
export const lang = () => (S.lang === 'tr' ? 0 : 1);
export const t = a => a[lang()];
export const sessions = () => window.SESSIONS;
export const extras = () => window.EXTRAS;
export const others = () => window.OTHER_TALKS;
export const allTalks = () => window.SESSIONS.concat(window.EXTRAS, window.OTHER_TALKS);
export const talk = id => allTalks().find(x => x.id === id);
export const who = x => (typeof x.speaker === 'string' ? x.speaker : x.speaker[lang()]);
/* Asıl slaytlar varsa onlar açılır. Yalnız Türkçe aslı olan bir oturumun İngilizcesinde özet gösterilir. */
export const original = x => (Array.isArray(x.full) ? x.full[lang()] : x.full);
export const summary = x => (x.points.length ? `ozet-${x.id}-${S.lang}` : null);
const chosen = x => (S.lang === 'en' && !Array.isArray(x.full) && !x.en && summary(x)) || original(x) || summary(x);
export const isSummary = x => chosen(x) === summary(x) && !!summary(x);
/* Aynı oturumun öteki slaytları: öbür dildeki asıl ya da kısa özet. */
export const alternatives = x => {
  const now = chosen(x), list = Array.isArray(x.full) ? [[x.full[1 - lang()], ['İngilizce slaytlar', 'Turkish slides']]] : [];
  if (original(x) && now !== original(x)) list.push([original(x), ['Asıl slaytlar', 'Original slides (Turkish)']]);
  if (summary(x) && now !== summary(x)) list.push([summary(x), ['Türkçe özet slaytlar', 'Short summary in English']]);
  return list.filter(([d]) => d);
};
export const deck = x => (chosen(x) ? `sunumlar/${chosen(x)}/index.html` : null);
export const cover = x => (chosen(x) ? `covers/${chosen(x)}.jpg` : null);

/* Kademeler: modüller bu sırayla numaralanır. */
export const LEVELS = [
  { title: ['Temel', 'Foundations'], who: ['Laboratuvarda çalışan herkes için.', 'For everyone who works in a laboratory.'], ids: ['temeller', 'bilgi', 'korunma', 'mfa'] },
  { title: ['Uygulayıcı', 'Practitioner'], who: ['Cihaz kullananlar, numune kabul ve araştırmacılar için.', 'For instrument users, sample reception and researchers.'], ids: ['varlik', 'hirsizlik', 'isbirligi', 'butunluk', 'yz'] },
  { title: ['Uzman', 'Expert'], who: ['Yöneticiler, biyogüvenlik ve BT sorumluları için. Kilitsizdir; kendi sınavı ve belgesi vardır.', 'For managers, biosafety and IT leads. Unlocked, with its own exam and certificate.'], ids: ['csf', 'olay', 'ot', 'veri', 'mimari', 'mevzuat', 'sop', 'oncelik'] }
];
const find = id => window.COURSE.find(m => m.id === id);
export const M = [...LEVELS[0].ids, ...LEVELS[1].ids].map(find);
window.COURSE = M;
M.forEach(m => { m.q = window.QUIZ[m.id] || m.q; });
/* Ön test ve son test: her temel modülden bir soru, iki seferde aynı sorular. Modül ve final sınavlarından
   çıkarılır ki son test, cevabı daha önce gösterilmiş soruyu ölçmesin. Soru değişirse eski sonuçlarla karşılaştırılamaz. */
const PICK = { temeller: 3, bilgi: 3, korunma: 0, mfa: 1, varlik: 1, hirsizlik: 8, isbirligi: 1, butunluk: 2, yz: 2 };
export const PREPOST = M.map(m => m.q[PICK[m.id]]);
M.forEach(m => { m.q = m.q.filter(q => !PREPOST.includes(q)); });
/* Uzman kademesi: temel eğitimden ve belgesinden bağımsız ilerler. */
export const X = window.EXPERT;
X.forEach((m, i) => { m.no = M.length + 1 + i; });
export const QUIZ_N = 5, QUIZ_PASS = 4;
/* İki belge yolu. key: ilerlemede sonucun adı; per: her modülden en az kaç soru. */
export const TRACKS = {
  core: { key: 'final', mods: M, n: 20, pass: 15, per: 2, exam: 'egitim-final', cert: 'egitim-belge' },
  expert: { key: 'xfinal', mods: X, n: 24, pass: 18, per: 3, exam: 'egitim-uzman-final', cert: 'egitim-uzman-belge' }
};
const fresh = () => ({ read: {}, passed: {}, final: null, xfinal: null, name: '', path: '', pathAt: 0, epoch: 0, pre: null, post: null, preSkip: false, feedback: {} });
export const state = Object.assign(fresh(), S.load('course', {}));
if (!state.feedback || typeof state.feedback !== 'object') state.feedback = {};
export const save = () => { S.save('course', state); S.sideProgress?.(); S.queueSync?.(); };
export const reset = () => { Object.assign(state, fresh(), { epoch: Math.max(Date.now(), state.epoch + 1) }); save(); };
export const setPath = id => { state.path = id; state.pathAt = Date.now(); save(); };
/* Ön test yalnız hiçbir ders okunmadan anlamlıdır; son test, ön testi ve finali bitirene açılır. */
export const preOpen = () => !state.pre && !Object.keys(state.read).length && !Object.keys(state.passed).length && !state.final;
export const postOpen = () => !!state.pre && !state.post && finalOk();
export const cards = m => window.LESSONS[m.id];
export const readCount = m => cards(m).filter((_, i) => state.read[`${m.id}:${i}`]).length;
export const pathMods = id => PATHS.find(p => p.id === id)?.mods || [];
export const unlocked = i => i === 0 || !!state.passed[M[i - 1].id] || !!state.passed[M[i].id] || pathMods(state.path).includes(M[i].id);
export const allPassed = (tr = TRACKS.core) => tr.mods.every(m => state.passed[m.id]);
export const finalOk = (tr = TRACKS.core) => !!state[tr.key] && state[tr.key].score >= tr.pass;
export function progress(){
  const total = M.reduce((n, m) => n + cards(m).length + 1, 0) + 1;
  const done = M.reduce((n, m) => n + readCount(m) + (state.passed[m.id] ? 1 : 0), 0) + (finalOk() ? 1 : 0);
  return Math.round(done / total * 100);
}
export const percent = n => (lang() === 0 ? `%${n}` : `${n}%`);
export const nextStep = () => {
  if (preOpen() && !state.preSkip) return { href: 'egitim-ontest', title: T('Kısa ön test','Short pre-test'), label: T('Başla','Start'), i: 0 };
  /* Seçili rolde yolun sıradaki modülü önce önerilir. */
  const path = PATHS.find(p => p.id === state.path);
  const nextInPath = path && path.mods.map(id => M.find(m => m.id === id) || X.find(m => m.id === id)).filter(Boolean).find(m => !state.passed[m.id]);
  if (nextInPath) return { href: `egitim-${nextInPath.id}`, title: t(nextInPath.title), label: progress() ? T('Devam et','Continue') : T('Eğitime başla','Start the course'), i: M.indexOf(nextInPath), path: true };
  const i = M.findIndex(m => !state.passed[m.id]);
  if (i >= 0) return { href: `egitim-${M[i].id}`, title: t(M[i].title), label: progress() ? T('Devam et','Continue') : T('Eğitime başla','Start the course'), i };
  if (!finalOk()) return { href: 'egitim-final', title: T('Final sınavı','Final exam'), label: T('Sınava gir','Take the exam'), i: M.length };
  return { href: 'egitim-belge', title: T('Tamamlama belgesi','Certificate'), label: T('Belgemi al','Get my certificate'), i: M.length + 1 };
};
export const ring = (n, size = 120) => `<svg class="ring" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="${percent(n)}"><circle cx="50" cy="50" r="42"/><circle class="val" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${n} 100"/><text x="50" y="57">${percent(n)}</text></svg>`;
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

S.sideProgress = () => {
  const el = $('.side-progress'); if (!el) return;
  el.innerHTML = `<span>${T('Eğitim ilerlemesi','Course progress')}</span><b>${percent(progress())}</b><i><em style="width:${progress()}%"></em></i>`;
};
