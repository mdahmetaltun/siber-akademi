/* Eğitim: panel, odak modunda ders oynatıcısı, tek soruluk sınav ekranları, belge. */
import { gsap } from 'gsap';
import { S, T, $, esc, calm, cleanups, lang, t, talk, M, X, LEVELS, QUIZ_N, QUIZ_PASS, TRACKS, state, save, reset, setPath, PREPOST, preOpen, postOpen, cards, readCount, unlocked, pathMods, PATHS, META, allPassed, finalOk, progress, percent, nextStep, ring, shuffle } from '../kit.js';
import { richText, minutes } from '../text.js';
import { sceneFor, figureHTML, mountVisuals, disposeVisuals } from '../visuals/index.js';
import { mountLab, labName, resetLabs } from '../labs/index.js';
import { paint, download, prepareDownloads, loadFonts } from './certificate.js';
import { verifyUrl } from '../site.js';
import { consentCard, statChoice } from './privacy.js';
import { syncOn, syncFailed } from '../sync.js';
import { certRecord, registerCert, removeCert, trackExam, trackPair } from '../cloud.js';

const ABOUT = {
  temeller: ['Biyogüvenlik, biyoemniyet ve siber risk nerede kesişir.','Where biosafety, biosecurity and cyber risk meet.'],
  bilgi: ['Cihaz bilgisayarları, saldırı yolları, veri sınıfları ve ilk 15 dakika.', 'Instrument computers, attack routes, data classes and the first 15 minutes.'],
  korunma: ['Sahte iletiyi tanımak, bildirmek ve denenmiş yedek kurmak.','Spotting and reporting fake messages, and keeping tested backups.'],
  mfa: ['İkinci faktör türleri, donanım anahtarı ve kurulum.','Types of second factor, hardware keys and set-up.'],
  varlik: ['Neyiniz olduğunu listelemek, sahibini yazmak ve riski sıralamak.','Listing what you have, naming owners and ranking risk.'],
  hirsizlik: ['Gerçek vakalar, içeriden risk, tedarikçi erişimi ve sızıntıyı fark etmek.', 'Real cases, insider risk, vendor access and noticing a leak.'],
  isbirligi: ['Ortağı tanımak, veri paylaşımı, fikri mülkiyet ve anlaşmalar.','Knowing your partner, data sharing, IP and agreements.'],
  butunluk: ['Ham veriden yayına izlenebilir ve dürüst kayıt.','Traceable, honest records from raw data to publication.'],
  yz: ['Yapay zekâ çıktısını doğrulamak, veriyi korumak, çift kullanım.','Checking AI output, protecting data, dual use.']
};

const FB = [['up', ['Evet', 'Yes']], ['part', ['Kısmen', 'Partly']], ['down', ['Hayır', 'No']]];

/* ---------- panel ---------- */
S.view('egitim', main => {
  const n = nextStep();
  const activePath = PATHS.find(p => p.id === state.path);
  const modOf = id => M.find(m => m.id === id) || X.find(m => m.id === id);
  const modNo = m => m.no || M.indexOf(m) + 1;
  const row = (href, open, done, no, title, about, meta, talks = [], extra = '') => `<li class="${done ? 'done' : open ? 'open' : 'locked'}${extra ? ' ' + extra : ''}">${open ? `<a href="#${href}">` : '<div>'}<span class="num">${done ? '✓' : no}</span><span class="row-main"><strong>${esc(title)}</strong>${about ? `<span>${esc(about)}</span>` : ''}</span><small>${meta}</small>${open ? '</a>' : '</div>'}${talks.length ? `<p class="row-talks">${T('Slaytlar','Slides')}: ${talks.map(x => `<a href="#sunum-${x.id}">${esc(t(x.title))}</a>`).join('')}</p>` : ''}</li>`;
  const moduleRow = id => {
    const i = M.findIndex(m => m.id === id), m = i < 0 ? X.find(x => x.id === id) : M[i], open = i < 0 || unlocked(i);
    const labs = cards(m).filter(c => c[4]).length;
    const meta = META[m.id], inPath = pathMods(state.path).includes(m.id);
    const size = `${cards(m).length} ${T('ders','lessons')}${labs ? `, ${labs} ${T('uygulama','exercises')}` : ''}, ~${meta?.min || minutes(cards(m))} ${T('dk','min')}`;
    const status = state.passed[m.id] ? T('Geçildi','Passed') : open ? `${inPath ? T('Yolunuzda · ','In your path · ') : ''}${size}` : T(`${i}. modülden sonra açılır`, `Opens after module ${i}`);
    return row('egitim-' + m.id, open, state.passed[m.id], modNo(m), t(m.title), t(m.blurb || ABOUT[m.id]), status, m.from.map(talk).filter(Boolean), inPath ? 'in-path' : '');
  };
  const examRows = tr => { const x = tr === TRACKS.expert;
    return row(tr.exam, allPassed(tr), finalOk(tr), '?', x ? T('Uzman kademesi sınavı','Expert level exam') : T('Final sınavı','Final exam'), '', finalOk(tr) ? `${state[tr.key].score}/${tr.n}` : allPassed(tr) || !x ? `${tr.n} ${T('soru','questions')}` : T('Sekiz modülden sonra açılır','Opens after all eight modules'))
      + row(tr.cert, finalOk(tr), false, '★', x ? T('Uzman kademesi belgesi','Expert level certificate') : T('Tamamlama belgesi','Certificate of completion'), '', T('PDF ve PNG, karekodlu','PDF and PNG, with QR code')); };
  const pathCards = PATHS.map(p => {
    const mods = p.mods.map(modOf).filter(Boolean);
    const done = mods.filter(m => state.passed[m.id]).length;
    const mins = p.mods.reduce((sum, id) => sum + (META[id]?.min || 0), 0);
    const on = p.id === state.path;
    return `<button type="button" class="path-card${on ? ' on' : ''}" data-path="${p.id}" aria-pressed="${on}">
      <span class="path-kicker">${done}/${mods.length} ${T('tamamlandı','completed')}${on ? ` · ${T('Seçili','Selected')}` : ''}</span>
      <strong>${esc(t(p.title))}</strong>
      <span class="path-who">${esc(t(p.who))}</span>
      <span class="path-mods">${mods.map(m => `<em>${String(modNo(m)).padStart(2, '0')}</em> ${esc(t(m.title))}`).join(' · ')}</span>
      <span class="path-foot">${mods.length} ${T('modül','modules')} · ~${mins} ${T('dk','min')}</span>
    </button>`;
  }).join('');
  main.innerHTML = `
  <header class="dash">
    <div><h1 data-split>${T('Eğitim','Course')}</h1>
      <p>${T(`${M.length + X.length} modül, üç kademe. İlk iki kademeyi (1–${M.length}) sırayla bitirip final sınavını geçince belgenizi alırsınız. Uzman kademesi (10–${M.length + X.length}) isteğe bağlıdır; ayrı sınavı ve belgesi vardır.`, `${M.length + X.length} modules in three levels. Finish the first two levels (1–${M.length}) in order and pass the final exam to get your certificate. The expert level (10–${M.length + X.length}) is optional and has its own exam and certificate.`)}</p>
      <a class="btn solid big" href="#${n.href}">${n.label}: ${esc(n.title)}</a></div>
    ${ring(progress(), 180)}
  </header>
  <section class="paths" aria-labelledby="paths-title">
    <header class="sec-head">
      <div><h2 id="paths-title">${T('Rolünüze göre bir yol seçin','Choose a path for your role')}</h2>
        <p class="sub">${T('Yolunuzdaki modüller sıra beklemeden açılır. Tamamlama belgesi için ilk dokuz modülü (1–9) ve final sınavını geçmeniz yeterlidir; uzman kademesinin (10–17) ayrı sınavı ve belgesi vardır.','Modules on your path open without waiting for earlier ones. The certificate of completion requires only the first nine modules (1–9) and the final exam; the expert level (10–17) has its own exam and certificate.')}</p></div>
      ${activePath ? `<button type="button" class="link" id="path-clear">${T('Yolu kaldır','Clear path')}</button>` : ''}
    </header>
    <div class="path-grid">${pathCards}</div>
  </section>
  ${LEVELS.map((l, li) => `<section class="level"><header><h2>${esc(t(l.title))}</h2><p>${esc(t(l.who))}</p></header><ol class="syllabus">${l.ids.map(moduleRow).join('')}
    ${li ? examRows(li === 1 ? TRACKS.core : TRACKS.expert) : ''}</ol></section>`).join('')}
  <p class="fine">${syncFailed() ? T('Son değişiklikler henüz hesabınıza yazılamadı; bu tarayıcıda duruyor.','The latest changes have not reached your account yet; they are kept in this browser.') : syncOn() ? T('İlerlemeniz hesabınızda saklanıyor.','Your progress is kept in your account.') : T('İlerleme yalnız bu tarayıcıda saklanır.','Progress is stored only in this browser.')} <a href="#gizlilik">${T('Değiştir','Change')}</a> <button type="button" class="link" id="reset">${T('Sıfırla','Reset')}</button></p>`;
  $('.dash', main).after(...[consentCard(), testCard()].filter(Boolean));
  const redraw = () => {
    const y = window.scrollY, id = state.path;
    S.views.egitim($('#view'));
    window.scrollTo(0, y);
    if (id) $(`[data-path="${id}"]`, $('#view'))?.focus({ preventScroll: true });
  };
  main.querySelectorAll('[data-path]').forEach(b => b.addEventListener('click', () => {
    setPath(state.path === b.dataset.path ? '' : b.dataset.path); redraw();
  }));
  $('#path-clear', main)?.addEventListener('click', () => { setPath(''); redraw(); });
  let armed = false;
  $('#reset', main).onclick = e => { if (!armed) { armed = true; e.target.textContent = T('Silmek için yeniden tıklayın','Click again to erase'); return; } reset(); resetLabs(); S.route(); };
});

/* ---------- ortak: odak sahnesi ---------- */
function stage(main, title, exit){
  main.innerHTML = `<div class="stage"><header class="stage-top"><a class="btn small" href="#${exit}">${T('Çık','Exit')}</a><h1>${esc(title)}</h1><span class="stage-count" aria-live="polite"></span></header>
    <div class="segments" aria-hidden="true"></div><div class="stage-body"></div><footer class="stage-nav"></footer></div>`;
  return {
    body: $('.stage-body', main), nav: $('.stage-nav', main), count: $('.stage-count', main), root: $('.stage', main),
    segments(total, at, filled){ $('.segments', main).innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i === at ? 'at' : ''} ${filled(i) ? 'full' : ''}"></i>`).join(''); },
    enter(dir = 1){
      const body = $('.stage-body', main);
      body.scrollTop = 0; window.scrollTo(0, 0);
      if (!calm) gsap.fromTo(body.children, { x: 70 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .07, clearProps: 'all' });
      $('h2', body)?.focus({ preventScroll: true });
    }
  };
}
function keys(handler){
  const fn = e => { if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches('input,textarea,select')) handler(e); };
  addEventListener('keydown', fn); cleanups.push(() => removeEventListener('keydown', fn));
}

/* Soruları birer birer sorar. instant: her yanıttan sonra doğrusunu gösterir. */
function exam(st, pool, instant, done){
  const k = lang();
  const qs = shuffle(pool).map(q => ({ q, order: shuffle([0, 1, 2]), pick: null }));
  let at = 0;
  const show = () => {
    const x = qs[at], answered = x.pick !== null;
    st.count.textContent = `${T('Soru','Question')} ${at + 1}/${qs.length}`;
    st.segments(qs.length, at, i => qs[i].pick !== null);
    st.body.innerHTML = `<h2 class="question" tabindex="-1">${esc(x.q[k])}</h2><div class="answers">${x.order.map((o, i) => `<button type="button" data-o="${o}" class="answer ${x.pick === o ? 'picked' : ''} ${instant && answered ? (o === 0 ? 'good' : x.pick === o ? 'bad' : '') : ''}" ${instant && answered ? 'disabled' : ''} aria-pressed="${x.pick === o}"><kbd>${i + 1}</kbd><span>${esc(x.q[2 + o * 2 + k])}</span></button>`).join('')}</div>
      ${instant && answered ? `<p class="verdict" role="status">${x.pick === 0 ? T('Doğru.','Correct.') : T('Doğrusu yeşil işaretli.','The correct answer is marked in green.')}${x.q[8] ? ` <span>${esc(x.q[8 + k])}</span>` : ''}</p>` : ''}`;
    st.nav.innerHTML = `<button type="button" class="btn" data-prev ${at === 0 ? 'disabled' : ''}>${T('Önceki','Back')}</button><button type="button" class="btn solid" data-next ${answered ? '' : 'disabled'}>${at === qs.length - 1 ? T('Bitir','Finish') : T('Sonraki','Next')}</button>`;
  };
  const pick = o => { const x = qs[at]; if (instant && x.pick !== null) return; x.pick = o; show(); $('[data-next]', st.nav).focus(); };
  const move = d => {
    if (d > 0 && qs[at].pick === null) return;
    if (at + d >= qs.length) { st.finished = true; st.segments(qs.length, -1, () => true); done(qs.filter(x => x.pick === 0).length, qs); return; }
    if (at + d < 0) return;
    at += d; show(); st.enter(d);
  };
  st.finished = false;
  st.onClick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.o !== undefined) pick(+b.dataset.o); else if ('next' in b.dataset) move(1); else if ('prev' in b.dataset) move(-1); };
  st.onKey = e => { if (st.finished) return; if (['1','2','3'].includes(e.key)) pick(qs[at].order[+e.key - 1]); else if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1); };
  show(); st.enter(1);
}

function result(st, ok, score, total, text, actions){
  st.count.textContent = '';
  st.body.innerHTML = `<div class="result ${ok ? 'ok' : 'no'}"><p class="score">${score}<span>/${total}</span></p><h2 tabindex="-1">${text}</h2></div>`;
  st.nav.innerHTML = actions;
  st.enter(1);
}

/* ---------- modül ---------- */
M.concat(X).forEach((m, mi) => S.view('egitim-' + m.id, main => {
  const expert = !!m.no, n = m.n || QUIZ_N, pass = m.pass || QUIZ_PASS;
  if (!expert && !unlocked(mi)) { location.hash = 'egitim'; return; }
  const cs = cards(m), k = lang();
  const st = stage(main, `${m.no || mi + 1}. ${t(m.title)}`, 'egitim');
  let at = cs.findIndex((_, i) => !state.read[`${m.id}:${i}`]), mode = 'lesson';
  if (at < 0) at = cs.length - 1;
  if (state.passed[m.id]) at = 0;
  const isRead = i => !!state.read[`${m.id}:${i}`];
  const card = () => {
    mode = 'lesson';
    disposeVisuals();
    const c = cs[at];
    const vis = sceneFor(m.id, at);
    st.count.textContent = `${T('Ders','Lesson')} ${at + 1}/${cs.length}`;
    st.segments(cs.length, at, isRead);
    st.body.innerHTML = `<div class="reader"><nav class="toc" aria-label="${T('Bu modülün dersleri','Lessons in this module')}"><ol>${cs.map((x, i) => `<li><button type="button" data-goto="${i}" class="${i === at ? 'at' : ''} ${isRead(i) ? 'read' : ''}" ${i === at ? 'aria-current="true"' : ''}>${esc(x[k])}</button></li>`).join('')}</ol></nav>
      <article class="lesson-text c${at % 3}"><span class="big-num" aria-hidden="true">${at + 1}</span><h2 tabindex="-1">${esc(c[k])}</h2>${richText(c[2 + k])}${vis ? figureHTML(vis) : ''}${c[4] ? `<section class="lab" aria-label="${labName(c[4])}"><h3>${labName(c[4])}</h3><div class="lab-body"></div></section>` : ''}</article></div>`;
    if (c[4]) mountLab(c[4], $('.lab-body', st.body));
    mountVisuals($('.lesson-text', st.body), S.lang);
    const last = at === cs.length - 1;
    st.nav.innerHTML = `<button type="button" class="btn" data-back ${at === 0 ? 'disabled' : ''}>${T('Önceki','Back')}</button><button type="button" class="btn solid" data-fwd>${last ? T('Okudum, sınava geç','Read, go to the quiz') : T('Okudum, sonraki','Read, next')}</button>`;
  };
  const intro = () => {
    mode = 'intro';
    disposeVisuals();
    st.count.textContent = '';
    st.segments(cs.length, -1, isRead);
    const talks = m.from.map(id => talk(id)).filter(Boolean);
    const meta = META[m.id], obj = meta?.objectives || [], fb = state.feedback[m.id] || '';
    st.body.innerHTML = `<div class="intro-card"><h2 tabindex="-1">${T('Sınav zamanı','Quiz time')}</h2>
      <p class="intro-lead">${T(`${n} soru. Geçmek için ${pass} doğru; deneme sınırı yok.`, `${n} questions. ${pass} correct to pass; unlimited attempts.`)}</p>
      ${obj.length ? `<section class="objectives"><h3>${T('Bu modülde öğrenecekleriniz','What you will learn in this module')}</h3><ul>${obj.map(o => `<li>${esc(t(o))}</li>`).join('')}</ul><p class="meta">~${meta.min} ${T('dk','min')} · ${T('Güncelleme','Updated')}: ${esc(t(meta.updated))}</p></section>` : ''}
      <p class="more">${talks.map(x => `<a href="#sunum-${x.id}">${T('Slaytlar','Slides')}: ${esc(x.title[k])}</a>`).join('')}<a href="#arac-${m.tool}">${T('Uygulama aracı','Practice tool')}</a></p>
      <section class="mod-feedback" aria-labelledby="fb-${m.id}-q">
        <p id="fb-${m.id}-q">${T('Bu modül sizin için yararlı oldu mu?','Was this module useful to you?')}</p>
        <div class="fb-opts" role="group" aria-labelledby="fb-${m.id}-q">${FB.map(([v, l]) => `<button type="button" class="fb-btn${fb === v ? ' on' : ''}" data-fb="${v}" aria-pressed="${fb === v}">${T(...l)}</button>`).join('')}</div>
        <p class="fb-status" role="status">${fb ? T('Geri bildiriminiz kaydedildi. Teşekkürler.','Your feedback is saved. Thank you.') : ''}</p>
      </section></div>`;
    st.body.querySelectorAll('[data-fb]').forEach(b => b.addEventListener('click', () => {
      state.feedback[m.id] = b.dataset.fb; save();
      st.body.querySelectorAll('[data-fb]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      $('.fb-status', st.body).textContent = T('Geri bildiriminiz kaydedildi. Teşekkürler.','Your feedback is saved. Thank you.');
    }));
    st.nav.innerHTML = `<button type="button" class="btn" data-review>${T('Derslere dön','Back to the lessons')}</button><button type="button" class="btn solid" data-quiz>${T('Sınava başla','Start the quiz')}</button>`;
    st.enter(1);
  };
  const quiz = () => {
    mode = 'quiz';
    disposeVisuals();
    exam(st, shuffle(m.q).slice(0, n), true, score => {
      mode = 'result';
      const ok = score >= pass;
      if (ok) { state.passed[m.id] = true; save(); }
      const left = expert && X.find(x => !state.passed[x.id]);
      const next = expert ? (left ? 'egitim-' + left.id : TRACKS.expert.exam) : mi + 1 < M.length ? 'egitim-' + M[mi + 1].id : 'egitim-final';
      result(st, ok, score, n, ok ? T('Modülü geçtiniz','Module passed') : T('Bu kez olmadı','Not this time'),
        ok ? `<a class="btn" href="#egitim">${T('Panele dön','Back to the path')}</a><a class="btn solid" href="#${next}">${expert ? (left ? T('Sıradaki modül','Next module') : T('Uzman sınavı','Expert exam')) : mi + 1 < M.length ? T('Sonraki modül','Next module') : T('Final sınavı','Final exam')}</a>`
           : `<button type="button" class="btn" data-review>${T('Dersleri yeniden oku','Reread the lessons')}</button><button type="button" class="btn solid" data-quiz>${T('Yeniden dene','Try again')}</button>`);
    });
  };
  const forward = () => { state.read[`${m.id}:${at}`] = true; save(); if (at === cs.length - 1) intro(); else { at++; card(); st.enter(1); } };
  const backward = () => { if (at > 0) { at--; card(); st.enter(-1); } };
  st.root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (mode === 'quiz') return st.onClick(e);
    if (!b) return;
    if (b.dataset.goto !== undefined) { at = +b.dataset.goto; card(); st.enter(1); }
    else if ('fwd' in b.dataset) forward();
    else if ('back' in b.dataset) backward();
    else if ('review' in b.dataset) { at = 0; card(); st.enter(-1); }
    else if ('quiz' in b.dataset) quiz();
  });
  keys(e => { if (mode === 'quiz') st.onKey(e); else if (mode === 'lesson' && e.key === 'ArrowRight') forward(); else if (mode === 'lesson' && e.key === 'ArrowLeft') backward(); });
  card(); st.enter(1);
}));

/* ---------- final ---------- */
Object.values(TRACKS).forEach(tr => S.view(tr.exam, main => {
  const expert = tr === TRACKS.expert;
  if (!allPassed(tr)) { location.hash = 'egitim'; return; }
  const st = stage(main, expert ? T('Uzman kademesi sınavı','Expert level exam') : T('Final sınavı','Final exam'), 'egitim');
  let running = false;
  const start = () => {
    running = true;
    const two = tr.mods.flatMap(m => shuffle(m.q).slice(0, tr.per));
    const rest = shuffle(tr.mods.flatMap(m => m.q).filter(q => !two.includes(q))).slice(0, tr.n - two.length);
    exam(st, two.concat(rest), false, score => {
      running = false;
      const ok = score >= tr.pass;
      if (statChoice() === 'yes') trackExam(expert ? 'expert' : 'core', ok).catch(() => {});
      if (ok && (!finalOk(tr) || score > state[tr.key].score)) { state[tr.key] = { score, date: new Date().toISOString().slice(0, 10) }; save(); }
      result(st, ok, score, tr.n, ok ? expert ? T('Tebrikler, uzman kademesini tamamladınız','Congratulations, you completed the expert level') : T('Tebrikler, eğitimi tamamladınız','Congratulations, you completed the course') : T(`Geçmek için ${tr.pass} doğru gerekiyor`, `You need ${tr.pass} correct to pass`),
        ok ? `${!expert && postOpen() ? `<a class="btn" href="#egitim-sontest">${T('Son testi çöz','Take the post-test')}</a>` : ''}<a class="btn solid" href="#${tr.cert}">${T('Belgemi al','Get my certificate')}</a>` : `<a class="btn" href="#egitim">${T('Panele dön','Back to the path')}</a><button type="button" class="btn solid" data-start>${T('Yeniden dene','Try again')}</button>`);
    });
  };
  st.body.innerHTML = `<div class="result"><h2 tabindex="-1">${T(`${tr.n} soru, ${tr.mods.length} modülden`, `${tr.n} questions from ${tr.mods.length} modules`)}</h2><p>${T(`Geçmek için ${tr.pass} doğru. Sonuç sonda gösterilir.`, `${tr.pass} correct to pass. The result is shown at the end.`)}</p></div>`;
  st.nav.innerHTML = `<button type="button" class="btn solid" data-start>${T('Başla','Start')}</button>`;
  st.root.addEventListener('click', e => { if (running) return st.onClick(e); if (e.target.closest('[data-start]')) start(); });
  keys(e => { if (running) st.onKey(e); });
  st.enter(1);
}));

/* ---------- ön test ve son test ---------- */
const N = PREPOST.length;
function testCard(){
  const pre = preOpen(); if (!pre && !postOpen()) return null;
  const el = document.createElement('section'); el.className = 'consent';
  el.innerHTML = `<div><h2>${pre ? T('Başlamadan önce kısa bir ön test','A short pre-test before you start') : T('Ne kadar ilerlediniz? Son testi çözün','How far have you come? Take the post-test')}</h2>
    <p>${pre ? T(`${N} soru, yaklaşık 4 dakika. İsteğe bağlıdır; ilk dersi okuyunca kapanır.`, `${N} questions, about 4 minutes. Optional; it closes once you read the first lesson.`) : T(`Ön testteki ${N} soruyu yeniden çözün, iki sonucu yan yana görün.`, `Answer the same ${N} pre-test questions again and see both results side by side.`)}</p></div>
    <div class="consent-act"><a class="btn" href="#${pre ? 'egitim-ontest' : 'egitim-sontest'}">${pre ? T('Ön testi çöz','Take the pre-test') : T('Son testi çöz','Take the post-test')}</a></div>`;
  return el;
}
[['egitim-ontest', 'pre', preOpen], ['egitim-sontest', 'post', postOpen]].forEach(([view, key, open]) => S.view(view, main => {
  if (!open()) { location.hash = 'egitim'; return; }
  const pre = key === 'pre', st = stage(main, pre ? T('Ön test','Pre-test') : T('Son test','Post-test'), 'egitim');
  let running = false;
  const start = () => {
    running = true;
    exam(st, PREPOST, false, score => {
      running = false;
      state[key] = { score, date: new Date().toISOString().slice(0, 10) }; save();
      if (!pre && statChoice() === 'yes') trackPair(state.pre.score, score).catch(() => {});
      if (pre) result(st, true, score, N, T('Başlangıç noktanız kaydedildi','Your starting point is saved'), `<a class="btn solid" href="#${nextStep().href}">${T('İlk modüle geç','Go to the first module')}</a>`);
      else result(st, true, score, N, T(`Ön testte ${state.pre.score}/${N}, son testte ${score}/${N}`, `Pre-test ${state.pre.score}/${N}, post-test ${score}/${N}`), `<a class="btn" href="#egitim">${T('Panele dön','Back to the path')}</a><a class="btn solid" href="#egitim-belge">${T('Belgemi al','Get my certificate')}</a>`);
    });
  };
  st.body.innerHTML = `<div class="result"><h2 tabindex="-1">${pre ? T(`${N} soruyla başlangıç noktanızı görün`, `See your starting point in ${N} questions`) : T(`Aynı ${N} soruyu yeniden çözün`, `Answer the same ${N} questions again`)}</h2><p>${pre ? T('Yaklaşık 4 dakika, isteğe bağlı ve tek denemeliktir. Belgenizi etkilemez. Bilmediğiniz soruda tahmin yürütebilirsiniz; doğru yanıtlar derslerde işlenir.','About 4 minutes, optional, one attempt. It does not affect your certificate. Guess if you do not know; the lessons cover the answers.') : T('Tek denemeliktir ve belgenizi etkilemez. Sonunda iki puanınızı yan yana görürsünüz.','One attempt; it does not affect your certificate. You will see both scores side by side.')}</p></div>`;
  st.nav.innerHTML = `${pre ? `<button type="button" class="btn" data-skip>${T('Atla, eğitime geç','Skip to the course')}</button>` : ''}<button type="button" class="btn solid" data-start>${T('Başla','Start')}</button>`;
  st.root.addEventListener('click', e => {
    if (running) return st.onClick(e);
    if (e.target.closest('[data-start]')) start();
    else if (e.target.closest('[data-skip]')) { state.preSkip = true; save(); location.hash = nextStep().href; }
  });
  keys(e => { if (running) st.onKey(e); });
  st.enter(1);
}));

/* ---------- belge ---------- */
Object.values(TRACKS).forEach(tr => S.view(tr.cert, main => {
  const expert = tr === TRACKS.expert;
  if (expert && (!finalOk(tr) || !allPassed(tr))) {
    const left = X.find(m => !state.passed[m.id]), done = X.filter(m => state.passed[m.id]).length;
    main.innerHTML = `<header class="dash"><div><h1 data-split>${T('Uzman belgesi','Expert certificate')}</h1><p>${T(`Uzman kademesinin sekiz modülünü ve kendi sınavını geçince açılır. Geçilen modül: ${done}/${X.length}.`, `It unlocks after the eight expert modules and their own exam. Modules passed: ${done}/${X.length}.`)}</p><a class="btn solid big" href="#${left ? 'egitim-' + left.id : tr.exam}">${left ? esc(t(left.title)) : T('Uzman sınavına gir','Take the expert exam')}</a></div></header>`;
    return;
  }
  if (!expert && (!finalOk() || !allPassed())) {
    main.innerHTML = `<header class="dash"><div><h1 data-split>${T('Belge','Certificate')}</h1><p>${T('Belge, ilk dokuz modülü (1–9) ve final sınavını geçince açılır.','The certificate unlocks after the first nine modules (1–9) and the final exam.')}</p><a class="btn solid big" href="#${nextStep().href}">${nextStep().label}</a></div>${ring(progress(), 180)}</header>`;
    return;
  }
  const level = expert ? 'expert' : 'core';
  main.innerHTML = `<header class="dash cert-head"><div><h1 data-split>${T('Belgeniz hazır','Your certificate')}</h1><p>${T('Adınızı kontrol edin, karekod eklemek isteyip istemediğinizi seçin ve belgenizi indirin.','Check your name, choose whether to add a QR code and download your certificate.')}</p></div></header>
  <div class="cert-page">
    <form class="cert-form card">
      <label class="auth-field" for="cname">${T('Belgede görünecek ad soyad','Name to appear on the certificate')}<input id="cname" minlength="2" maxlength="60" required autocomplete="name" value="${esc(state.name)}"></label>
      <div class="cert-qr"><b>${T('Karekod ve çevrim içi doğrulama','QR code and online verification')}</b>
        <div class="agree"><input type="checkbox" id="creg"><label for="creg">${T('Belgem doğrulanabilir olsun: adım, tarih ve seviye Google sunucusunda saklansın ve belge kodunu bilen herkese gösterilsin.','Make my certificate verifiable: store my name, the date and the level on a Google server and show them to anyone who has the certificate code.')} <a href="#gizlilik">${T('Gizlilik metni','Privacy notice')}</a></label></div></div>
      <button class="btn solid">${T('Belgeyi hazırla','Prepare')}</button>
      <p class="cert-msg" role="status"></p></form>
    <div class="cert" hidden><img alt="${expert ? T('Uzman kademesi belgesi','Expert level certificate') : T('Tamamlama belgesi','Certificate of completion')}">
      <div class="cert-actions"><button type="button" class="btn solid" id="dl-pdf">${T('PDF indir','Download PDF')}</button><button type="button" class="btn" id="dl">${T('PNG indir','Download PNG')}</button>
        <span class="cert-share" hidden><a class="btn" id="vlink" target="_blank" rel="noopener">${T('Doğrulama sayfası','Verification page')}</a><button type="button" class="btn" id="vcopy">${T('Bağlantıyı kopyala','Copy link')}</button><a class="btn" id="li" target="_blank" rel="noopener">${T('LinkedIn’e ekle','Add to LinkedIn')}</a></span></div>
      <p role="status" id="dl-status"></p></div></div>`;
  const cv = document.createElement('canvas'), msg = $('.cert-msg', main), reg = $('#creg', main), go = $('form .btn', main);
  let rec = null;
  const show = async () => {
    if (!state.name) return;
    await loadFonts(); await paint(cv, tr, rec);
    const box = $('.cert', main); $('img', box).src = cv.toDataURL('image/png'); box.hidden = false;
    $('.cert-share', box).hidden = !rec;
    if (rec) {
      const url = verifyUrl(rec.code), [y, mo] = rec.date.split('-');
      $('#vlink', box).href = url;
      $('#li', box).href = 'https://www.linkedin.com/profile/add?' + new URLSearchParams({ startTask: 'CERTIFICATION_NAME', name: expert ? T('Laboratuvar Siber Biyogüvenliği, Uzman Kademesi','Laboratory Cyberbiosecurity, Expert Level') : T('Laboratuvar Siber Biyogüvenliği','Laboratory Cyberbiosecurity'), organizationName: T('Siber Biyogüvenlik Akademi','Cyberbiosecurity Academy'), issueYear: y, issueMonth: +mo, certUrl: url, certId: rec.code });
    }
  };
  $('form', main).onsubmit = async e => {
    e.preventDefault();
    const v = $('#cname', main).value.trim().replace(/\s+/g, ' '); if (v.length < 2) return;
    go.disabled = true; msg.textContent = '';
    try {
      if (reg.checked) rec = await registerCert(level, v, state[tr.key].date);
      else { await removeCert(level); rec = null; }
    } catch(err) {
      msg.textContent = T('Doğrulama kaydı güncellenemedi; bağlantınızı kontrol edip yeniden deneyin.','The verification record could not be updated; check your connection and try again.');
      /* Kayıt istenmediyse belge çevrimdışı da hazırlanır; eski kayıt varsa adı değiştirilmez. */
      if (reg.checked || rec) { go.disabled = false; return; }
      msg.textContent = '';
    }
    go.disabled = false; state.name = v; save(); show();
  };
  $('#dl', main).onclick = () => download(cv, $('#dl-status', main), tr, rec, 'png');
  $('#dl-pdf', main).onclick = () => download(cv, $('#dl-status', main), tr, rec, 'pdf');
  $('#vcopy', main).onclick = e => S.copy(verifyUrl(rec.code), e.currentTarget);
  prepareDownloads();
  go.disabled = true;
  certRecord(level).then(r => {
    rec = r;
    if (r) { reg.checked = true; $('#cname', main).value = state.name = r.name; save(); msg.textContent = T('Belgeniz kayıtlı. Adı değiştirirseniz önceki belgenin kodu geçersiz olur; kutuyu kaldırıp yeniden hazırlarsanız kayıt silinir.','Your certificate is registered. If you change the name, the code on the earlier certificate stops working; to delete the record, clear the box and prepare again.'); }
  }).catch(() => { msg.textContent = T('Doğrulama kaydına ulaşılamadı; aşağıdaki belge kod içermez.','The verification record could not be reached; the certificate below has no code.'); })
    .finally(() => { go.disabled = false; show(); });
}));
