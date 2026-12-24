/* Herkese açık belge doğrulama. Giriş istemez; yalnız kodu bilinen tek kaydı okur. */
import '@fontsource-variable/sora';
import '@fontsource-variable/source-serif-4';
import '@fontsource/ibm-plex-mono/500.css';
import { firebaseConfig } from './config.js';

const $ = id => document.getElementById(id);
const host = import.meta.env.VITE_EMULATOR ? 'http://127.0.0.1:8088' : 'https://firestore.googleapis.com';
const params = new URLSearchParams(location.search);
let lang = params.get('lang');
if (!lang) try { lang = JSON.parse(localStorage.getItem('cbs.lang')); } catch(e){}
if (lang !== 'en') lang = 'tr';
const L = (tr, en) => (lang === 'tr' ? tr : en);
const LEVEL = { core: ['Temel ve uygulayıcı kademeler', 'Foundation and practitioner levels'], expert: ['Uzman kademesi', 'Expert level'] };
let last = null;   /* { kind, data } */

async function look(code){
  const url = `${host}/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/certificates/${encodeURIComponent(code)}?key=${firebaseConfig.apiKey}`;
  try {
    const r = await fetch(url);
    if (r.status === 404) return { kind: 'no' };
    if (!r.ok) return { kind: 'err' };
    const f = (await r.json()).fields;
    return { kind: 'ok', data: { name: f.name.stringValue, date: f.date.stringValue, level: f.level.stringValue } };
  } catch(e) { return { kind: 'err' }; }
}

function row(dl, k, v){
  const dt = document.createElement('dt'), dd = document.createElement('dd');
  const box = document.createElement('div');
  dt.textContent = k; dd.textContent = v; box.append(dt, dd); dl.append(box);
}
/* Sonuç simgesi: renkten bağımsız da anlaşılsın diye işaretle birlikte. */
const ICON = { ok: '<circle cx="26" cy="26" r="25" fill="#087F72"/><path d="M15 27l8 8 15-17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  no: '<circle cx="26" cy="26" r="25" fill="#B3104F"/><path d="M18 18l16 16M34 18L18 34" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' };
function draw(){
  document.documentElement.lang = lang;
  document.title = L('Belge doğrulama · Siber Biyogüvenlik Akademi', 'Certificate check · Cyberbiosecurity Academy');
  $('home').textContent = L('Siber Biyogüvenlik Akademi', 'Cyberbiosecurity Academy');
  $('lang').textContent = L('EN', 'TR'); $('lang').setAttribute('aria-label', L('Switch to English', 'Türkçeye geç'));
  $('title').textContent = L('Belge doğrulama', 'Certificate check');
  $('lab').textContent = L('Belge kodu', 'Certificate code'); $('go').textContent = L('Doğrula', 'Check');
  $('note').textContent = L('Bu sayfa, kodun Akademi kaydında bulunduğunu gösterir. Sınavlar gözetimsizdir ve ad katılımcının beyanıdır; kimlik doğrulanmamıştır.',
    'This page shows that the code is in the Academy’s register. The exams are unsupervised and the name is the learner’s own entry; identity was not verified.');
  const out = $('out'); out.textContent = '';
  if (!last) return;
  const box = document.createElement('div'), b = document.createElement('strong');
  box.className = 'res ' + last.kind;
  const head = document.createElement('div'); head.className = 'head';
  if (ICON[last.kind]) head.innerHTML = `<svg viewBox="0 0 52 52" aria-hidden="true">${ICON[last.kind]}</svg>`;
  head.append(b); box.append(head); out.append(box);
  if (last.kind === 'ok') {
    b.textContent = L('Geçerli belge', 'Valid certificate');
    const dl = document.createElement('dl'), d = last.data;
    row(dl, L('Ad', 'Name'), d.name);
    row(dl, L('Tarih', 'Date'), new Date(d.date + 'T12:00:00').toLocaleDateString(L('tr-TR', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' }));
    row(dl, L('Seviye', 'Level'), L(...LEVEL[d.level]));
    box.append(dl);
  } else {
    b.textContent = last.kind === 'no' ? L('Kayıt bulunamadı', 'No record found') : last.kind === 'wait' ? L('Denetleniyor…', 'Checking…') : L('Şu an denetlenemedi', 'Could not check right now');
    if (last.kind === 'wait') return;
    const p = document.createElement('p');
    p.textContent = last.kind === 'no' ? L('Kodu belgedeki gibi yazdığınızdan emin olun. Kayıt sahibi tarafından kaldırılmış da olabilir.', 'Check that the code matches the certificate. The holder may also have removed the record.')
      : L('Bu, belgenin geçersiz olduğu anlamına gelmez. Biraz sonra yeniden deneyin.', 'This does not mean the certificate is invalid. Please try again shortly.');
    box.append(p);
  }
}
async function check(raw){
  const code = raw.trim().toUpperCase();
  if (!code) return;
  $('kod').value = code; last = { kind: 'wait' }; draw();
  last = /^SBG-(U-)?\d{8}-[0-9A-Z]{12}$/.test(code) ? await look(code) : { kind: 'no' };
  draw();
}
$('lang').onclick = () => { lang = L('en', 'tr'); draw(); };
$('form').onsubmit = e => { e.preventDefault(); const c = $('kod').value.trim(); if (!c) return; history.replaceState(null, '', '?kod=' + encodeURIComponent(c.toUpperCase())); check(c); };
draw();
check(params.get('kod') || '');
