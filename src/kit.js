/* Görünümlerin ortak kullandığı yardımcılar ve ders durumu. */
export const S = window.APP;
export const { T, esc, $, $$ } = window;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const cleanups = [];
export const lang = () => (S.lang === 'tr' ? 0 : 1);
export const t = a => a[lang()];
export const sessions = () => window.SESSIONS;
export const extras = () => window.EXTRAS;
export const allTalks = () => window.SESSIONS.concat(window.EXTRAS);
export const talk = id => allTalks().find(x => x.id === id);
export const who = x => (typeof x.speaker === 'string' ? x.speaker : x.speaker[lang()]);
export const deck = x => (x.points.length ? `sunumlar/ozet-${x.id}-${S.lang}/index.html` : x.full ? `sunumlar/${x.full}/index.html` : null);
export const cover = x => (x.points.length ? `covers/${x.id}-${S.lang}.jpg` : x.full ? `covers/${x.id}.jpg` : null);

export const M = window.COURSE;
/* Uzman kademesi: temel eğitimden ve belgesinden bağımsız ilerler. */
export const X = window.EXPERT;
export const QUIZ_N = 5, QUIZ_PASS = 4, FINAL_N = 20, FINAL_PASS = 15;
const fresh = () => ({ read: {}, passed: {}, final: null, name: '' });
export const state = Object.assign(fresh(), S.load('course', {}));
export const save = () => { S.save('course', state); S.sideProgress?.(); };
export const reset = () => { Object.assign(state, fresh()); save(); };
export const cards = m => window.LESSONS[m.id];
export const readCount = m => cards(m).filter((_, i) => state.read[`${m.id}:${i}`]).length;
export const unlocked = i => i === 0 || !!state.passed[M[i - 1].id];
export const allPassed = () => M.every(m => state.passed[m.id]);
export const finalOk = () => !!state.final && state.final.score >= FINAL_PASS;
export function progress(){
  const total = M.reduce((n, m) => n + cards(m).length + 1, 0) + 1;
  const done = M.reduce((n, m) => n + readCount(m) + (state.passed[m.id] ? 1 : 0), 0) + (finalOk() ? 1 : 0);
  return Math.round(done / total * 100);
}
export const percent = n => (lang() === 0 ? `%${n}` : `${n}%`);
export const nextStep = () => {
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
