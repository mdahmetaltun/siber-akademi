import '@fontsource-variable/sora';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createIcons, House, GraduationCap, Presentation, Wrench, ClipboardCheck, Info, Sun, Moon, LogOut, Layout, Shield, Boxes, Siren, MailWarning, DatabaseBackup, FileText, Bot, Handshake, ShieldCheck, Search, ListChecks, BookOpen } from 'lucide';
import { S, T, esc, $, $$, calm, cleanups, state, save } from './kit.js';
import {
  auth, onAuthStateChanged, signOut, getRedirectResult, userInfo, updateProfile
} from './firebase.js';
import { emblem, wordmark } from './emblem.js';
import './views/home.js';
import './views/course.js';
import './views/talks.js';
import './views/auth.js';
import './views/gapboard.js';
import './views/admin.js';
import { setStat, statChoice } from './views/privacy.js';
import { isAdmin, statsJoined } from './cloud.js';
import { startSync, setSync, flushSync } from './sync.js';
import { VERIFY_PAGE } from './site.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const NAV = [
  ['home', ['Ana sayfa','Home'], 'house'],
  ['egitim', ['Eğitim','Course'], 'graduation-cap'],
  ['sunumlar', ['Sunumlar','Talks'], 'presentation'],
  ['araclar', ['Araçlar','Tools'], 'wrench'],
  ['gapboard', ['Gap Analizi','Gap Analysis'], 'layout'],
  ['degerlendirme', ['Değerlendir','Assess'], 'clipboard-check'],
  ['hakkinda', ['Hakkında','About'], 'info']
];
const ADMIN = ['yonetim', ['Yönetim','Admin'], 'shield'];   /* yalnız yönetici hesabında görünür */
const icons = () => createIcons({ icons: { House, GraduationCap, Presentation, Wrench, ClipboardCheck, Info, Sun, Moon, LogOut, Layout, Shield, Boxes, Siren, MailWarning, DatabaseBackup, FileText, Bot, Handshake, ShieldCheck, Search, ListChecks, BookOpen } });
const section = h => h.startsWith('egitim') ? 'egitim' : h.startsWith('sunum') ? 'sunumlar' : h.startsWith('arac') ? 'araclar' : h === 'rapor' ? 'degerlendirme' : h;


/* ---------- kimlik doğrulama ---------- */
S.authReady = false;
S.user = null;
const wait = ms => new Promise(r => setTimeout(r, ms));
onAuthStateChanged(auth, async user => {
  const uid = user ? user.uid : '';
  let stored = '';
  try { stored = localStorage.getItem('cbs.uid') || ''; } catch(e){}
  /* Kullanıcı değiştiyse ilerleme ve belge durumu temiz bir sayfa yüklemesiyle ayrılır. */
  if (stored !== uid) {
    try { localStorage.setItem('cbs.uid', uid); } catch(e){}
    location.reload();
    return;
  }
  S.user = userInfo(user);
  /* Yeni kayıtta ad, yeniden yükleme tamamlanınca profile ve belgeye işlenir. */
  let pending = '';
  try { pending = localStorage.getItem('cbs.pendingName') || ''; } catch(e){}
  if (pending) {
    try { localStorage.removeItem('cbs.pendingName'); } catch(e){}
    if (S.user && !S.user.name) {
      S.user.name = pending;
      if (auth.currentUser) updateProfile(auth.currentUser, { displayName: pending }).catch(() => {});
    }
  }
  if (S.user && S.user.name && !state.name) { state.name = S.user.name; save(); }
  /* Kayıt formunda verilen istatistik onayı; yazılamazsa eğitim sayfasında yeniden sorulur. */
  try {
    if (S.user && localStorage.getItem('cbs.pendingStat')) {
      localStorage.removeItem('cbs.pendingStat');
      if (!statChoice()) { S.save('stat', 'yes'); setStat(true).catch(() => S.save('stat', null)); }
    }
    if (S.user && localStorage.getItem('cbs.pendingSync')) { localStorage.removeItem('cbs.pendingSync'); setSync(true).catch(() => {}); }
  } catch(e){}
  /* Hesaptaki ilerleme ilk ekrandan önce alınır; bağlantı yavaşsa beklenmez, gelince ekran yenilenir. */
  if (S.user) {
    const known = statChoice() ? null : statsJoined().then(yes => { if (yes && !statChoice()) S.save('stat', 'yes'); });
    await Promise.race([Promise.allSettled([startSync(), known]), wait(3000)]);
    if (auth.currentUser?.uid !== uid) return;
  }
  S.authReady = true;
  S.renderNav();
  S.route();
  if (!S.user) return;
  isAdmin().then(yes => { if (yes) { S.admin = true; S.renderNav(); markNav(); } }).catch(() => {});
});
getRedirectResult(auth).catch(() => {});

/* ---------- yan menü ---------- */
function renderUser(){
  const foot = $('.side-foot'); if (!foot) return;
  let box = $('.side-user', foot);
  if (!box) { box = document.createElement('div'); box.className = 'side-user'; foot.prepend(box); }
  if (!S.user) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  const nm = (S.user.name || S.user.email.split('@')[0] || '?').trim();
  const initial = nm.charAt(0).toLocaleUpperCase(S.lang === 'tr' ? 'tr-TR' : 'en-US');
  box.innerHTML = `<span class="avatar" aria-hidden="true">${esc(initial)}</span><span class="who"><strong>${esc(nm)}</strong><small>${esc(S.user.email)}</small></span><button type="button" class="icon-btn" id="logout" aria-label="${T('Çıkış yap','Sign out')}" title="${T('Çıkış yap','Sign out')}"><i data-lucide="log-out" aria-hidden="true"></i></button>`;
  $('#logout', box).onclick = async ev => {
    const b = ev.currentTarget; b.disabled = true;
    try { await Promise.race([flushSync().catch(() => {}), wait(2500)]); await signOut(auth); } catch(e){ b.disabled = false; }
  };
}

S.renderNav = () => {
  const brand = $('.brand'); brand.innerHTML = emblem('emblem-brand') + wordmark(); brand.setAttribute('aria-label', T('Siber Biyogüvenlik Akademi: ana sayfa','Cyberbiosecurity Academy: home'));
  $('.skip').textContent = T('İçeriğe geç','Skip to content');
  $('nav.main').innerHTML = (S.admin ? NAV.concat([ADMIN]) : NAV).map(([k, l, ic]) => `<a href="#${k}"><i data-lucide="${ic}" aria-hidden="true"></i><span>${T(...l)}</span></a>`).join('');
  $('#foot').innerHTML = T('Siber Biyogüvenlik Akademi. İçerik eğitim amaçlıdır; resmî bir NIST değerlendirmesi ya da hukuki görüş değildir.',
    'Cyberbiosecurity Academy. Content is educational; it is not an official NIST assessment or legal advice.') + `<span class="foot-links"><a href="#hakkinda">${T('Hakkında','About')}</a><a href="#gizlilik">${T('Gizlilik','Privacy')}</a><a href="${VERIFY_PAGE}" target="_blank" rel="noopener">${T('Belge doğrula','Verify a certificate')}</a></span>`;
  themeButton();
  renderUser();
};

/* tema */
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
function themeButton(){
  const b = $('#theme');
  b.innerHTML = `<i data-lucide="${isDark() ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
  b.setAttribute('aria-label', isDark() ? T('Açık temaya geç','Light theme') : T('Koyu temaya geç','Dark theme'));
  icons();
}
$('#theme').addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next; S.save('theme', next);
  themeButton(); window.dispatchEvent(new Event('themechange'));
});

/* yumuşak kaydırma */
let lenis = null;
if (!calm) {
  lenis = new Lenis({ anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* yönlendirme: görünüm değişiminde temizlik, başlık canlandırması */
const route = S.route;
/* Sekme adı ve tarayıcı geçmişi her sayfada ayrı görünür. */
function setTitle(name){
  const n = name || $('#view h1')?.textContent.trim();
  document.title = (n ? n + ' · ' : '') + T('Siber Biyogüvenlik Akademi','Cyberbiosecurity Academy');
}
function markNav(){
  const h = (location.hash || '#home').slice(1) || 'home';
  $$('nav.main a').forEach(a => { const on = a.getAttribute('href').slice(1) === section(h); a.classList.toggle('on', on); on ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'); });
}
function draw(){
  cleanups.splice(0).forEach(f => f());
  ScrollTrigger.getAll().forEach(t => t.kill());
  let h = (location.hash || '#home').slice(1) || 'home';
  const authed = S.authReady && !!S.user;
  if (authed && h === 'giris') { history.replaceState(null, '', '#home'); h = 'home'; }
  document.body.dataset.view = authed ? section(h) : 'giris';
  document.body.classList.toggle('focus', authed && /^egitim-(?!(uzman-)?belge)/.test(h));
  document.body.classList.toggle('guest', !authed);

  if (!S.authReady) {
    $('#view').innerHTML = `<div class="auth-loading" role="status">${emblem('emblem-loading')}<p>${T('Yükleniyor…','Loading…')}</p></div>`;
    return;
  }
  if (!S.user) {
    $$('nav.main a').forEach(a => { a.classList.remove('on'); a.removeAttribute('aria-current'); });
    S.views[h === 'gizlilik' ? h : 'giris']($('#view'));
    setTitle(h === 'gizlilik' ? '' : T('Giriş','Sign in'));
    lenis?.scrollTo(0, { immediate: true });
    return;
  }

  route();
  markNav();
  setTitle(h === 'home' ? T('Ana sayfa','Home') : '');
  lenis?.scrollTo(0, { immediate: true });
  S.sideProgress?.();
  icons();
  if (!calm) document.fonts.ready.then(() => {
    $$('#view [data-split]').forEach(el => {
      const split = SplitText.create(el, { type: 'words,chars', mask: 'chars' });
      const tween = gsap.from(split.chars, { yPercent: 110, duration: .8, ease: 'expo.out', stagger: .018 });
      cleanups.push(() => { tween.kill(); split.revert(); });
    });
    $$('#view [data-rise]').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  });
}
let first = true;
S.route = () => {
  if (first || calm || !document.startViewTransition) { first = false; draw(); return; }
  const vt = document.startViewTransition(draw);
  [vt.ready, vt.finished].forEach(p => p.catch(() => {}));
};
