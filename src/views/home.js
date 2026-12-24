import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startContours } from '../contours.ts';
import { S, T, $, calm, cleanups, t, M, X, PATHS, state, unlocked, nextStep, progress, ring, sessions, others, cover, who, esc } from '../kit.js';

S.view('home', main => {
  const n = nextStep();
  const activePath = PATHS.find(p => p.id === state.path);
  const words = S.lang === 'tr' ? ['Siber', 'biyo', 'güvenlik'] : ['Cyber', 'bio', 'security'];
  const talks = others().concat(sessions()).filter(cover);
  main.innerHTML = `
  <section class="hero">
    <canvas class="field" aria-hidden="true"></canvas>
    <div class="hero-main">
      <p class="hero-place">${T('Laboratuvar siber biyogüvenliği · açık eğitim','Laboratory cyberbiosecurity · open course')}</p>
      <h1 aria-label="${words.join('')}">${words.map((w, i) => `<span class="w${i}" data-split aria-hidden="true">${w}</span>`).join('')}</h1>
      <p class="hero-lead">${T('Laboratuvarınızdaki numuneyi, veriyi ve cihazı korumayı on yedi modülde öğrenin, sınavları geçin, belgelerinizi alın.','Learn to protect samples, data and instruments in your laboratory in seventeen modules, pass the exams and get your certificates.')}</p>
    </div>
    <a class="continue" href="#${n.href}">
      ${ring(progress(), 110)}
      <span><small>${activePath && n.path ? `${T('Yolunuz','Your path')} · ${esc(t(activePath.title))}` : progress() ? T('Kaldığınız yer','Where you left off') : T('İlk adım','First step')}</small><strong>${esc(n.title)}</strong><b class="btn solid">${n.label}</b></span>
    </a>
  </section>

  <section class="journey">
    <header class="sec-head"><h2 data-rise>${T('On yedi modül, iki belge','Seventeen modules, two certificates')}</h2></header>
    <div class="track-wrap"><ol class="track">
      ${M.map((m, i) => `<li class="${state.passed[m.id] ? 'done' : unlocked(i) ? 'open' : 'locked'} c${i % 3}">
        <a href="#${unlocked(i) ? 'egitim-' + m.id : 'egitim'}"><span class="num">${i + 1}</span><h3>${esc(t(m.title))}</h3>
        <span class="status">${state.passed[m.id] ? T('Geçildi','Passed') : unlocked(i) ? T('Açık','Open') : T('Sırada','Up next')}</span></a></li>`).join('')}
      <li class="cert-card"><a href="#egitim-belge"><span class="num">★</span><h3>${T('Tamamlama belgesi','Certificate of completion')}</h3><span class="status">${T('Final sınavından sonra','After the final exam')}</span></a></li>
      <li class="open c1 wide"><a href="#egitim-${(X.find(m => !state.passed[m.id]) || X[0]).id}"><span class="num">10–${M.length + X.length}</span><h3>${T('Uzman kademesi: sekiz modül','Expert level: eight modules')}</h3><span class="status">${T('Açık, ayrı belgeli','Open, own certificate')}</span></a></li>
    </ol></div>
  </section>

  <section class="outcome">
    <h2 data-rise>${T('İki günde sınıfın doğru yanıtı','Correct answers in class over two days')}</h2>
    <div class="numbers">
      <p data-rise><b data-n="52.1"></b><span>${T('çalıştaydan önce','before the workshop')}</span></p>
      <p data-rise><b data-n="81.7"></b><span>${T('çalıştaydan sonra','after the workshop')}</span></p>
      <p data-rise class="small">${T('29 katılımcı. Geri bildirim veren 25 kişinin tamamı tavsiye ediyor.','29 participants. All 25 who gave feedback would recommend it.')}</p>
    </div>
  </section>

  <section class="shelf">
    <header class="sec-head"><h2 data-rise>${T('Sunumlar','The talks')}</h2><a href="#sunumlar">${T('Tümünü gör','See all')}</a></header>
    <div class="reel" tabindex="0">${talks.map(x => `<a class="talk" href="#sunum-${x.id}"><img src="${cover(x)}" alt="" loading="lazy" width="640" height="360"><strong>${esc(x.title[S.lang === 'tr' ? 0 : 1])}</strong><span>${esc(who(x))}</span></a>`).join('')}</div>
  </section>`;

  startContours($('.field', main));

  const fmt = v => (S.lang === 'tr' ? '%' + v.toFixed(1).replace('.', ',') : v.toFixed(1) + '%');
  main.querySelectorAll('[data-n]').forEach(el => {
    const end = +el.dataset.n; el.textContent = fmt(end);
    if (calm) return;
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  if (calm) return;
  /* geniş ekranda modül şeridi kaydırmayla yana akar */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px) and (min-height: 600px)', () => {
    const track = $('.track', main), wrap = $('.track-wrap', main);
    wrap.classList.add('pinned');
    const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true } });
    /* klavyeyle odaklanan kart görünür kalsın */
    const focus = e => { const li = e.target.closest('li'), st = tween.scrollTrigger; if (!li || !st || !e.target.matches(':focus-visible')) return; window.scrollTo(0, st.start + (st.end - st.start) * Math.min(1, li.offsetLeft / (dist() || 1))); };
    track.addEventListener('focusin', focus);
    return () => { track.removeEventListener('focusin', focus); wrap.classList.remove('pinned'); };
  });
  cleanups.push(() => mm.revert());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
});
