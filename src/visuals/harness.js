/* yalnız video üretimi için: tarayıcıda tek kareyi çizer, fontlar yüklenince hazır olur. */
import '@fontsource-variable/sora';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import { SCENES, ACCENTS } from './catalog.js';
import { backdrop } from './engine.js';

const frame = document.getElementById('frame');

const render = (id, lang, u) => {
  const sc = SCENES[id];
  if (!sc) throw new Error('Bilinmeyen görsel: ' + id);
  const t = Math.max(0, Math.min(1, u));
  frame.innerHTML = backdrop('h', ACCENTS[id] || '#19E3C8') + sc.draw(t, lang === 'en' ? 'en' : 'tr');
  return sc.title[0];
};

window.__visual = {
  ids: Object.keys(SCENES),
  render,
  durations: Object.fromEntries(Object.entries(SCENES).map(([k, v]) => [k, v.dur]))
};

document.fonts.ready
  .then(() => Promise.all([
    document.fonts.load('800 31px "Sora Variable"'),
    document.fonts.load('600 20px "Sora Variable"'),
    document.fonts.load('500 13px "Sora Variable"'),
    document.fonts.load('500 12px "IBM Plex Mono"'),
    document.fonts.load('600 12px "IBM Plex Mono"')
  ]))
  .then(() => { window.__visualReady = true; });
