import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/source-serif-4';
import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createIcons, House, GraduationCap, Presentation, Wrench, ClipboardCheck, Info, Sun, Moon } from 'lucide';
import { S, T, $, $$, calm, cleanups } from './kit.js';
import './views/home.js';
import './views/course.js';
import './views/talks.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const NAV = [
  ['home', ['Ana sayfa','Home'], 'house'],
  ['egitim', ['Eğitim','Course'], 'graduation-cap'],
  ['sunumlar', ['Sunumlar','Talks'], 'presentation'],
  ['araclar', ['Araçlar','Tools'], 'wrench'],
  ['degerlendirme', ['Değerlendir','Assess'], 'clipboard-check'],
  ['hakkinda', ['Hakkında','About'], 'info']
];
const icons = () => createIcons({ icons: { House, GraduationCap, Presentation, Wrench, ClipboardCheck, Info, Sun, Moon } });
const section = h => h.startsWith('egitim') ? 'egitim' : h.startsWith('sunum') ? 'sunumlar' : h.startsWith('arac') ? 'araclar' : h === 'rapor' ? 'degerlendirme' : h;

S.renderNav = () => {
  $('nav.main').innerHTML = NAV.map(([k, l, ic]) => `<a href="#${k}"><i data-lucide="${ic}" aria-hidden="true"></i><span>${T(...l)}</span></a>`).join('');
  $('#brand-text').textContent = T('Siber Biyogüvenlik', 'Cyberbiosecurity');
  $('#foot').textContent = T('Sivas Cumhuriyet Üniversitesi, Laboratuvar Siber Biyogüvenlik Projesi. Health Security Partners desteğiyle. İçerik eğitim amaçlıdır; resmî bir NIST değerlendirmesi ya da hukuki görüş değildir.',
    'Sivas Cumhuriyet University, Laboratory Cyberbiosecurity Project. Supported by Health Security Partners. Content is educational; it is not an official NIST assessment or legal advice.');
  themeButton();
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
function draw(){
  cleanups.splice(0).forEach(f => f());
  ScrollTrigger.getAll().forEach(t => t.kill());
  const h = (location.hash || '#home').slice(1) || 'home';
  document.body.dataset.view = section(h);
  document.body.classList.toggle('focus', /^egitim-(?!(uzman-)?belge)/.test(h));
  route();
  $$('nav.main a').forEach(a => { const on = a.getAttribute('href').slice(1) === section(h); a.classList.toggle('on', on); on ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'); });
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
