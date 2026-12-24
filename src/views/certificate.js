/* Tamamlama belgesi: çizim ve indirme. */
import qrcode from 'qrcode-generator';
import { S, T, t, TRACKS, state, QUIZ_N, QUIZ_PASS } from '../kit.js';
import { verifyUrl } from '../site.js';

const SORA = "'Sora Variable'", MONO = "'IBM Plex Mono'";
export const loadFonts = () => Promise.all([
  "800 80px 'Sora Variable'", "700 40px 'Sora Variable'", "400 30px 'Sora Variable'",
  "500 24px 'IBM Plex Mono'", "600 24px 'IBM Plex Mono'"
].map(f => document.fonts.load(f))).catch(() => {});

/* ---------- belge ---------- */
/* Doğrulama adresinin karekodu; sessiz alanı beyaz zeminle birlikte çizilir. */
function qr(g, text, x, y, size){
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), c = Math.floor(size / (n + 8)), full = c * (n + 8);
  g.fillStyle = '#fff'; g.fillRect(x, y, full, full); g.fillStyle = '#1D2554';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x + (k + 4) * c, y + (r + 4) * c, c, c);
  return full;
}
/* rec: sunucudaki doğrulama kaydı { code, name, date } ya da null (kayıtsız belge). */
export function paint(cv, tr = TRACKS.core, rec = null){
    const res = state[tr.key], date = rec ? rec.date : res.date, expert = tr === TRACKS.expert, M = tr.mods, ask = expert ? [M[0].pass, M[0].n] : [QUIZ_PASS, QUIZ_N];
    const g = cv.getContext('2d'), W = cv.width = 2000, H = cv.height = 1414;
    const d = `${SORA}, sans-serif`, m = `${MONO}, monospace`;
    const INK = '#1D2554', SOFT = '#4A5280', PINK = '#D9136A', VIOLET = '#5B47FF', TEAL = '#087F72';
    const BRAND = ['#19E3C8', '#5B47FF', '#FF3D8B', '#FFB627'];
    const upper = s => (S.lang === 'tr' ? s.toLocaleUpperCase('tr-TR') : s.toUpperCase());

    g.fillStyle = '#F5F7FF'; g.fillRect(0, 0, W, H);
    g.fillStyle = INK; g.fillRect(0, 0, 420, H);
    /* dört renkli başlık şeridi */
    BRAND.forEach((c, n) => { g.fillStyle = c; g.fillRect(n * 500, 0, 500, 14); });

    /* kapsid amblemi (sol koyu şeritte) */
    const cx = 210, cy = 360;
    const P = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    const outer = [0,1,2,3,4,5].map(n => P(-Math.PI/2 + n*Math.PI/3, 150)), inner = [0,1,2].map(n => P(-Math.PI/2 + n*2*Math.PI/3, 82));
    const tri = (pts, c) => { g.beginPath(); pts.forEach((p,n) => n ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); };
    const C = ['#19E3C8', '#5B47FF', '#FF3D8B', '#FFB627', '#7C6BFF', '#0FB09C'];
    outer.forEach((p,n) => tri([p, outer[(n+1)%6], inner[Math.floor(((n+1)%6)/2)]], C[n]));
    [0,1,2].forEach(n => tri([outer[n*2], inner[n], inner[(n+2)%3]], C[(n+2)%6]));
    tri(inner, '#FFB627');
    BRAND.forEach((c, n) => { g.fillStyle = c; g.fillRect(n * 105, H - 24, 105, 24); });

    const X = 520, MAX = W - X - 100;
    const line = (txt, y, size, weight, fam, color) => {
      let s = size;
      do { g.font = `${weight} ${s}px ${fam}`; s -= 2; } while (g.measureText(txt).width > MAX && s > 16);
      g.fillStyle = color || INK; g.fillText(txt, X, y);
    };
    g.textBaseline = 'alphabetic';

    line(t(['Siber Biyogüvenlik Akademi', 'Cyberbiosecurity Academy']), 145, 35, 800, d, INK);
    line(t(['Laboratuvar Siber Biyogüvenlik Eğitimi', 'Laboratory Cyberbiosecurity Training']), 190, 23, 500, m, SOFT);
    line(t(expert ? ['Uzman kademesi belgesi', 'Expert level certificate'] : ['Tamamlama belgesi', 'Certificate of completion']), 350, 96, 800, d, INK);
    line(state.name, 505, 84, 700, d, PINK);
    g.fillStyle = VIOLET; g.fillRect(X, 540, 300, 10);
    line(t(expert ? ['“Laboratuvar Siber Biyogüvenliği” çevrim içi öz-öğrenme programının uzman kademesini tamamlamıştır.', 'has completed the expert level of the online self-study programme “Laboratory Cyberbiosecurity”.'] : ['“Laboratuvar Siber Biyogüvenliği” çevrim içi öz-öğrenme programının temel ve uygulayıcı kademelerini tamamlamıştır.', 'has completed the foundation and practitioner levels of the online self-study programme “Laboratory Cyberbiosecurity”.']), 620, 35, 400, d, INK);
    line(upper(t(['Tamamlanan modüller', 'Modules completed'])), 700, 24, 600, m, TEAL);
    M.forEach((mo, n) => {
      g.font = `400 26px ${d}`; g.fillStyle = INK;
      const half = Math.ceil(M.length / 2);
      g.fillText(`${mo.no || n + 1}. ${t(mo.title)}`, X + (n >= half ? 700 : 0), 752 + (n % half) * 46, 680);
    });
    line(t([`Final sınavı: ${res.score}/${tr.n}. Modül sınavı geçme ölçütü ${ask.join('/')}. Tarih: ${date}.`, `Final exam: ${res.score}/${tr.n}. Module pass mark ${ask.join('/')}. Date: ${date}.`]), 990, 28, 400, d, SOFT);
    line('Prof. Dr. Ahmet Altun', 1120, 34, 700, d, INK);
    line(t(['İçerik sorumlusu', 'Content lead']), 1164, 24, 500, m, SOFT);
    if (rec) {
      const url = verifyUrl(rec.code);
      line(upper(t(['Belge kodu', 'Certificate code'])) + ': ' + rec.code, 1236, 24, 600, m, INK);
      line(t(['Doğrulama: ', 'Verify at: ']) + url.replace('https://', ''), 1276, 21, 500, m, SOFT);
      qr(g, url, W - 100 - 230, 1030, 230);
    } else line(t(['Doğrulama kaydı yok: bu belge çevrim içi doğrulanamaz.', 'No verification record: this certificate cannot be checked online.']), 1256, 22, 500, m, SOFT);
    line(t(['Kimlik doğrulaması yapılmadan, katılımcının kendi beyanıyla üretilmiştir. Resmî akreditasyon, kredi ya da mesleki yeterlik belgesi değildir.', 'Generated from the learner’s own entry without identity verification. Not an accreditation, academic credit or professional qualification.']), 1330, 21, 400, d, SOFT);
    if (expert) line(t(['“Uzman” kademenin adıdır; unvan ya da yetki vermez.', '“Expert” is the name of the level; it confers no title or authority.']), 1372, 21, 400, d, SOFT);
  }
let downloads;                       /* claude.ai önizlemesinde indirme yetkisi; başka yerde null */
const host = () => downloads !== undefined ? Promise.resolve(downloads)
    : Promise.resolve(window.claude && window.claude.use ? window.claude.use('downloads') : null).then(d => (downloads = d || null));
export async function download(cv, status, tr = TRACKS.core){
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const filename = tr === TRACKS.expert ? 'siber-biyoguvenlik-uzman-belgesi.png' : 'siber-biyoguvenlik-belgesi.png';
    try {
      const d = await host();
      if (d) await d.save({filename, data: blob});
      else if (window.claude) throw new Error('unavailable');
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove(); }
      status.textContent = '';
    } catch(e) {
      status.textContent = t(['Belge indirilemedi. Belgeye sağ tıklayıp ya da basılı tutup görseli kaydedebilirsiniz.','Download did not complete. Right-click or long-press the certificate to save the image.']);
    }
  }
export const prepareDownloads = () => host();
