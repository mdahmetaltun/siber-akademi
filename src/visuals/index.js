/* Görsel anlatım katmanı: sahneleri derse bağlar, sayfada oynatır.
   Aynı sahneler scripts/visuals.mjs tarafından MP4'e de çevrilir. */
import { cleanups } from '../kit.js';
import { SCENES, ACCENTS } from './catalog.js';
import { C, backdrop } from './engine.js';

export { SCENES, PLACEMENT, ACCENTS, sceneFor } from './catalog.js';

/* Ders metnine !visual <id>|<altyazı> yazılırsa kullanılacak boş figür. */
export const figureHTML = id => `<figure class="visual-figure" data-visual="${id}"></figure>`;

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.3v13.4L19 12z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/></svg>',
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4M4.5 4.2v4.6h4.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 10.2l4.6-2.7v9l-4.6-2.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  anim: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  expand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h5V4M20 9h-5V4M20 15h-5v5M4 15h5v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor"/></svg>'
};

const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const escAttr = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let manifestP = null;
const getManifest = () => manifestP || (manifestP = fetch('media/clips/manifest.json', { cache: 'no-cache' })
  .then(r => r.ok ? r.json() : null).catch(() => null));

let uid = 0;
const instances = [];
let closeOpenTheater = null;
let cleanPushed = false;

export const disposeVisuals = () => {
  cleanPushed = false;
  closeOpenTheater = null;
  instances.splice(0).forEach(p => p.destroy());
  document.documentElement.classList.remove('visual-theater');
};

export function mountVisuals(root, lang) {
  if (!root) return;
  root.querySelectorAll('.visual-figure[data-visual]').forEach(el => {
    if (el.dataset.mounted) return;
    const id = el.dataset.visual, scene = SCENES[id];
    if (!scene) { el.remove(); return; }
    el.dataset.mounted = '1';
    instances.push(createPlayer(el, id, scene, lang === 'en' ? 'en' : 'tr'));
  });
  if (instances.length && !cleanPushed) { cleanups.push(disposeVisuals); cleanPushed = true; }
}

function createPlayer(el, id, scene, lang) {
  const tr = lang === 'tr';
  const L = (a, b) => tr ? a : b;
  const accent = ACCENTS[id] || C.turq;
  const dur = scene.dur, secs = dur / 1000;
  const title = L(scene.title[0], scene.title[1]), caption = L(scene.caption[0], scene.caption[1]);
  const steps = scene.steps;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ownCaption = el.querySelector('figcaption');
  const customCaption = ownCaption ? ownCaption.innerHTML.trim() : '';
  el.style.setProperty('--va', accent);
  el.innerHTML = `
    <div class="visual-head">
      <span class="visual-kicker">${ICON.spark}<span>${L('Görsel anlatım', 'Visual explainer')}</span></span>
      <span class="visual-dur">${Math.round(secs)} ${L('sn', 's')} · ${L('animasyon', 'animation')}</span>
    </div>
    <div class="visual-stage">
      <svg class="visual-svg" viewBox="0 0 960 540" role="img" aria-label="${escAttr(title)} — ${escAttr(caption)}" preserveAspectRatio="xMidYMid meet"></svg>
      <video class="visual-video" controls muted playsinline preload="metadata" hidden></video>
    </div>
    <p class="visual-step"><span class="visual-step-dot" aria-hidden="true"></span><span class="visual-step-text"></span></p>
    <figcaption class="visual-caption">${escAttr(caption)}</figcaption>
    <div class="visual-controls">
      <button type="button" class="vbtn vplay" data-play></button>
      <button type="button" class="vbtn" data-prev aria-label="${escAttr(L('Önceki adım', 'Previous step'))}" title="${escAttr(L('Önceki adım', 'Previous step'))}">${ICON.prev}</button>
      <button type="button" class="vbtn" data-next aria-label="${escAttr(L('Sonraki adım', 'Next step'))}" title="${escAttr(L('Sonraki adım', 'Next step'))}">${ICON.next}</button>
      <input class="visual-range" type="range" min="0" max="1000" step="1" value="0" aria-label="${escAttr(L('Zaman çizelgesi', 'Timeline'))}">
      <span class="visual-time" aria-hidden="true"></span>
      <button type="button" class="vbtn vtext" data-video hidden>${ICON.video}<span>${L('Videoyu izle', 'Play video')}</span></button>
      <button type="button" class="vbtn vtext" data-expand aria-expanded="false">${ICON.expand}<span>${L('Büyüt', 'Expand')}</span></button>
    </div>`;

  const svg = el.querySelector('.visual-svg');
  const videoEl = el.querySelector('.visual-video');
  const stepEl = el.querySelector('.visual-step-text');
  const capEl = el.querySelector('.visual-caption');
  if (customCaption) capEl.innerHTML = customCaption;
  const playBtn = el.querySelector('[data-play]');
  const prevBtn = el.querySelector('[data-prev]');
  const nextBtn = el.querySelector('[data-next]');
  const rangeEl = el.querySelector('.visual-range');
  const timeEl = el.querySelector('.visual-time');
  const videoBtn = el.querySelector('[data-video]');
  const expandBtn = el.querySelector('[data-expand]');
  const bgId = 'v' + (++uid);

  let t = reduced ? 1 : 0, playing = false, raf = 0, startAt = 0, lastDraw = 0;
  let lastStep = -1, mode = 'svg', done = reduced, userPaused = reduced, autoPaused = false, hasAuto = false;
  let destroyed = false, clip = null, videoSrc = '', posterSrc = '';

  const stepAt = u => {
    let idx = 0;
    for (let i = 0; i < steps.length; i++) if (u >= steps[i].at - 1e-6) idx = i;
    return idx;
  };

  const render = u => {
    const idx = stepAt(u);
    svg.innerHTML = backdrop(bgId, accent) + scene.draw(u, lang);
    if (idx !== lastStep) {
      lastStep = idx;
      const s = steps[idx];
      stepEl.textContent = tr ? s.tr : s.en;
    }
  };

  const setStepText = u => {
    const idx = stepAt(u);
    if (idx !== lastStep) {
      lastStep = idx;
      const s = steps[idx];
      stepEl.textContent = tr ? s.tr : s.en;
    }
  };

  const setT = (u, force) => {
    t = clamp01(u);
    const now = performance.now();
    if (force || now - lastDraw >= 32) { lastDraw = now; render(t); }
    else setStepText(t);
    rangeEl.value = Math.round(t * 1000);
    rangeEl.style.setProperty('--p', (t * 100).toFixed(1) + '%');
    timeEl.textContent = `${fmt(t * secs)} / ${fmt(secs)}`;
  };

  const updatePlay = () => {
    const label = playing ? L('Duraklat', 'Pause') : done ? L('Baştan oynat', 'Replay') : L('Oynat', 'Play');
    playBtn.innerHTML = (playing ? ICON.pause : done ? ICON.replay : ICON.play) + `<span>${label}</span>`;
    playBtn.setAttribute('aria-label', label);
    el.classList.toggle('is-playing', playing);
  };

  const tick = () => {
    if (destroyed || !playing || mode !== 'svg') return;
    const u = (performance.now() - startAt) / dur;
    if (u >= 1) {
      playing = false; done = true;
      setT(1, true);
      updatePlay();
      return;
    }
    setT(u, false);
    raf = requestAnimationFrame(tick);
  };

  const play = () => {
    if (destroyed || mode !== 'svg' || playing) return;
    if (done || t >= .999) { t = 0; done = false; }
    playing = true; userPaused = false; autoPaused = false;
    startAt = performance.now() - t * dur;
    lastDraw = 0;
    updatePlay();
    raf = requestAnimationFrame(tick);
  };

  const pause = byUser => {
    if (playing) { playing = false; cancelAnimationFrame(raf); }
    if (byUser) userPaused = true;
    updatePlay();
  };

  playBtn.addEventListener('click', () => { if (playing) pause(true); else play(); });

  prevBtn.addEventListener('click', () => {
    const idx = stepAt(t);
    const target = idx > 0 ? steps[idx - 1].at : 0;
    playing = false; cancelAnimationFrame(raf); userPaused = true; autoPaused = false;
    if (t >= .999) done = false;
    setT(target, true); updatePlay();
  });
  nextBtn.addEventListener('click', () => {
    const idx = stepAt(t), target = idx < steps.length - 1 ? steps[idx + 1].at : 1;
    playing = false; cancelAnimationFrame(raf); userPaused = true; autoPaused = false; done = false;
    setT(target, true); updatePlay();
  });

  const onScrub = () => {
    playing = false; cancelAnimationFrame(raf); userPaused = true; autoPaused = false;
    const u = (+rangeEl.value) / 1000;
    done = u >= .999;
    setT(u, true); updatePlay();
  };
  rangeEl.addEventListener('input', onScrub);

  const setVideoMode = on => {
    if (on && !clip) return;
    mode = on ? 'video' : 'svg';
    el.classList.toggle('mode-video', on);
    if (on) {
      playing = false; cancelAnimationFrame(raf); autoPaused = false; userPaused = true;
      videoEl.hidden = false; svg.hidden = true;
      if (!videoSrc) { videoSrc = clip.mp4; posterSrc = clip.poster || ''; if (posterSrc) videoEl.poster = posterSrc; }
      if (videoEl.getAttribute('src') !== videoSrc) videoEl.setAttribute('src', videoSrc);
      try { videoEl.currentTime = 0; } catch (e) {}
      videoEl.play().catch(() => {});
      videoBtn.innerHTML = ICON.anim + `<span>${L('Animasyona dön', 'Back to animation')}</span>`;
      videoBtn.classList.add('on');
      playBtn.disabled = prevBtn.disabled = nextBtn.disabled = rangeEl.disabled = true;
      el.dataset.mode = 'video';
    } else {
      videoEl.pause(); videoEl.hidden = true; svg.hidden = false;
      videoBtn.innerHTML = ICON.video + `<span>${L('Videoyu izle', 'Play video')}</span>`;
      videoBtn.classList.remove('on');
      playBtn.disabled = prevBtn.disabled = nextBtn.disabled = rangeEl.disabled = false;
      delete el.dataset.mode;
      lastStep = -1; setT(t, true); updatePlay();
    }
  };
  videoBtn.addEventListener('click', () => setVideoMode(mode !== 'video'));

  function closeTheater(focusBack) {
    setTheater(false);
    if (focusBack) expandBtn.focus({ preventScroll: true });
  }
  function setTheater(on) {
    if (on && closeOpenTheater && closeOpenTheater !== closeTheater) closeOpenTheater(false);
    el.classList.toggle('theater', on);
    document.documentElement.classList.toggle('visual-theater', on);
    closeOpenTheater = on ? closeTheater : (closeOpenTheater === closeTheater ? null : closeOpenTheater);
    expandBtn.innerHTML = (on ? ICON.close : ICON.expand) + `<span>${on ? L('Kapat', 'Close') : L('Büyüt', 'Expand')}</span>`;
    expandBtn.setAttribute('aria-expanded', String(on));
  }
  expandBtn.addEventListener('click', () => setTheater(!el.classList.contains('theater')));

  const onKey = e => {
    if (el.classList.contains('theater') && e.key === 'Escape') { e.preventDefault(); closeTheater(true); }
  };
  document.addEventListener('keydown', onKey);

  const io = new IntersectionObserver(entries => {
    const en = entries[0];
    if (en.isIntersecting) {
      if (!hasAuto && !reduced) { hasAuto = true; play(); }
      else if (autoPaused && !reduced && !userPaused) { autoPaused = false; play(); }
    } else if (playing) {
      autoPaused = true;
      pause(false);
    }
  }, { threshold: 0.3 });
  io.observe(el);

  getManifest().then(m => {
    if (destroyed || !m) return;
    const c = m[`${id}-${lang}`];
    if (c && c.mp4) { clip = c; videoBtn.hidden = false; }
  });

  setT(t, true);
  updatePlay();

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true; playing = false; cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('keydown', onKey);
      try { videoEl.pause(); videoEl.removeAttribute('src'); videoEl.load(); } catch (e) {}
      el.classList.remove('theater');
      if (closeOpenTheater === closeTheater) closeOpenTheater = null;
    }
  };
}
