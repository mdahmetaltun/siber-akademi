/* Tamamlama belgesi: çizim ve indirme. */
import { S, T, t, M, state, QUIZ_N, QUIZ_PASS, FINAL_N } from '../kit.js';

export const loadFonts = () => Promise.all(["800 80px 'Bricolage Grotesque Variable'", "400 30px 'Source Serif 4 Variable'", "700 30px 'Source Serif 4 Variable'"].map(f => document.fonts.load(f))).catch(() => {});
  /* ---------- belge ---------- */
function code(){
    let h = 2166136261;
    for (const c of state.name + '|' + state.final.date + '|' + state.final.score) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
    return 'SBG-' + state.final.date.replace(/-/g,'') + '-' + (h >>> 0).toString(16).toUpperCase().padStart(8,'0');
  }
export function paint(cv){
    const g = cv.getContext('2d'), W = cv.width = 2000, H = cv.height = 1414;
    const d = "'Bricolage Grotesque Variable', sans-serif", b = "'Source Serif 4 Variable', serif";
    g.fillStyle = '#fbf5ec'; g.fillRect(0,0,W,H);
    g.fillStyle = '#2a1a14'; g.fillRect(0,0,420,H);
    /* kapsid */
    const P = (a, r) => [210 + Math.cos(a)*r, 300 + Math.sin(a)*r];
    const outer = [0,1,2,3,4,5].map(n => P(-Math.PI/2 + n*Math.PI/3, 150)), inner = [0,1,2].map(n => P(-Math.PI/2 + n*2*Math.PI/3, 82));
    const tri = (pts, c) => { g.beginPath(); pts.forEach((p,n) => n ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#2a1a14'; g.lineWidth = 5; g.stroke(); };
    const C = ['#3f9a6e','#f6b51e','#e03e24','#e03e24','#f6b51e','#3f9a6e'];
    outer.forEach((p,n) => tri([p, outer[(n+1)%6], inner[Math.floor(((n+1)%6)/2)]], C[n]));
    [0,1,2].forEach(n => tri([outer[n*2], inner[n], inner[(n+2)%3]], C[(n+2)%6]));
    tri(inner, '#e03e24');
    ['#3f9a6e','#e03e24','#e03e24','#f6b51e'].forEach((c,n) => { g.fillStyle = c; g.fillRect(n*105, H-24, 105, 24); });

    const X = 520, MAX = W - X - 100;
    const line = (txt, y, size, weight, fam, color) => { let s = size; do { g.font = `${weight} ${s}px ${fam}`; s -= 2; } while (g.measureText(txt).width > MAX && s > 16); g.fillStyle = color || '#2a1a14'; g.fillText(txt, X, y); };
    g.textBaseline = 'alphabetic';
    line(t(['Sivas Cumhuriyet Üniversitesi','Sivas Cumhuriyet University']), 150, 34, 700, b);
    line(t(['Laboratuvar Siber Biyogüvenlik Projesi','Laboratory Cyberbiosecurity Project']), 196, 30, 400, b);
    line(t(['Tamamlama belgesi','Certificate of completion']), 350, 92, 800, d);
    line(state.name, 505, 84, 700, d, '#e03e24');
    g.fillStyle = '#e03e24'; g.fillRect(X, 540, 300, 10);
    line(t(['“Laboratuvar Siber Biyogüvenliği” çevrim içi öz-öğrenme programını tamamlamıştır.','has completed the online self-study programme “Laboratory Cyberbiosecurity”.']), 620, 36, 400, b);
    line(t(['Tamamlanan modüller','Modules completed']), 700, 30, 700, b);
    M.forEach((m,n) => { g.font = `400 27px ${b}`; g.fillStyle = '#2a1a14'; const half = Math.ceil(M.length / 2); g.fillText(`${n+1}. ${t(m.title)}`, X + (n >= half ? 700 : 0), 752 + (n % half)*46, 680); });
    line(t([`Final sınavı: ${state.final.score}/${FINAL_N}. Modül sınavı geçme ölçütü ${QUIZ_PASS}/${QUIZ_N}. Tarih: ${state.final.date}.`, `Final exam: ${state.final.score}/${FINAL_N}. Module pass mark ${QUIZ_PASS}/${QUIZ_N}. Date: ${state.final.date}.`]), 990, 30, 400, b);
    line('Prof. Dr. Ahmet Altun', 1120, 36, 700, b);
    line(t(['Proje yürütücüsü','Project lead']), 1164, 28, 400, b);
    line(t(['Belge kodu: ','Certificate code: ']) + code(), 1270, 26, 600, b);
    line(t(['Kimlik doğrulaması yapılmadan, katılımcının kendi beyanıyla üretilmiştir. Resmî akreditasyon, kredi ya da mesleki yeterlik belgesi değildir.','Generated from the learner’s own entry without identity verification. Not an accreditation, academic credit or professional qualification.']), 1330, 24, 400, b, '#6e574a');
  }
let downloads;                       /* claude.ai önizlemesinde indirme yetkisi; başka yerde null */
const host = () => downloads !== undefined ? Promise.resolve(downloads)
    : Promise.resolve(window.claude && window.claude.use ? window.claude.use('downloads') : null).then(d => (downloads = d || null));
export async function download(cv, status){
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const filename = 'siber-biyoguvenlik-belgesi.png';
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
