/* Tamamlama belgesi: A4 yatay, 300 dpi. Çizim 2000×1414 birimde yapılır, K kat büyütülür. */
import '@fontsource-variable/source-serif-4';
import qrcode from 'qrcode-generator';
import { S, t, TRACKS, META, state } from '../kit.js';
import { INNER } from '../emblem.js';
import { SITE, verifyUrl } from '../site.js';

const W = 2000, H = 1414, K = 1.754, TAU = Math.PI * 2;
const SORA = "'Sora Variable', sans-serif", SERIF = "'Source Serif 4 Variable', Georgia, serif", MONO = "'IBM Plex Mono', monospace";
const INK = '#1D2554', SOFT = '#4A5280', BRAND = ['#19E3C8', '#5B47FF', '#FF3D8B', '#FFB627'];
const QR = { x: 1570, y: 1062, s: 184 };
const upper = s => (S.lang === 'tr' ? s.toLocaleUpperCase('tr-TR') : s.toUpperCase());
const longDate = d => new Date(d + 'T12:00:00').toLocaleDateString(S.lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* Türkçe harfler ayrı font dosyasındadır; metin verilmezse tarayıcı onları yüklemez. */
export const loadFonts = () => {
  const s = 'ABCabc ğĞıİşŞçÇöÖüÜ 0123 ' + state.name;
  return Promise.all([`400 30px ${SORA}`, `800 30px ${SORA}`, `600 30px ${SERIF}`, `500 24px ${MONO}`, `600 24px ${MONO}`].map(f => document.fonts.load(f, s))).catch(() => {});
};
let mark;
const emblemImage = () => (mark ||= new Promise((ok, no) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = no;
  i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="851" height="968" viewBox="21.6 9 212.8 242">${INNER}</svg>`);
}));

/* Kurum logoları: resmî dosyalar public/brand içindedir; oranları ve renkleri değiştirilmez. */
let logos;
const logoImages = () => (logos ||= Promise.all(['scu', 'hsp'].map(n => new Promise((ok, no) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = () => { logos = null; no(new Error('logo ' + n)); };
  i.src = import.meta.env.BASE_URL + 'brand/' + n + '.png';
}))));

/* ---------- desenler ---------- */
function rosette(g, cx, cy, r, color, alpha, petals = 12, rings = 26){
  g.save(); g.globalAlpha = alpha; g.strokeStyle = color; g.lineWidth = .9;
  for (let k = 0; k < rings; k++) {
    g.beginPath();
    for (let i = 0; i <= 480; i++) {
      const a = i / 480 * TAU, f = k / rings, q = r * (.4 + .56 * f) * (1 + (.2 - .09 * f) * Math.cos(petals * a + f * TAU));
      g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * q, cy + Math.sin(a) * q);
    }
    g.stroke();
  }
  g.restore();
}
/* Kenar bandı: iki yönlü örülen ince dalgalar. */
function frame(g, expert){
  const o = 34, b = 34, i = o + b, tones = expert ? ['#FFB627', '#8AF5E6'] : ['#5B47FF', '#0FB09C'];
  g.save();
  g.beginPath(); g.rect(o, o, W - 2 * o, H - 2 * o); g.rect(i, i, W - 2 * i, H - 2 * i); g.clip('evenodd');
  g.fillStyle = expert ? INK : '#EEF1FF'; g.fillRect(o, o, W - 2 * o, H - 2 * o);
  g.lineWidth = .9; g.globalAlpha = expert ? .85 : .7;
  const side = (len, map) => {
    const waves = Math.round(len / 68);
    tones.forEach((c, n) => { g.strokeStyle = c; for (let k = 0; k < 7; k++) { g.beginPath(); for (let s = 0; s <= len; s += 3) { const y = b / 2 + (b / 2 - 4) * Math.sin(s / len * waves * TAU * (n ? 1 : .5) + k * Math.PI / 7 * (n ? -1 : 1)); g[s ? 'lineTo' : 'moveTo'](...map(s, y)); } g.stroke(); } });
  };
  side(W - 2 * o, (s, y) => [o + s, o + y]); side(W - 2 * o, (s, y) => [o + s, H - o - y]);
  side(H - 2 * o, (s, y) => [o + y, o + s]); side(H - 2 * o, (s, y) => [W - o - y, o + s]);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 2.4; g.strokeRect(o, o, W - 2 * o, H - 2 * o); g.lineWidth = 1.4; g.strokeRect(i, i, W - 2 * i, H - 2 * i);
  g.lineWidth = .8; g.globalAlpha = .55; g.strokeRect(i + 9, i + 9, W - 2 * i - 18, H - 2 * i - 18); g.globalAlpha = 1;
  /* köşeler: amblemin üçgenleri */
  [[o, o, 1, 1], [W - o, o, -1, 1], [W - o, H - o, -1, -1], [o, H - o, 1, -1]].forEach(([x, y, sx, sy]) => {
    g.save(); g.translate(x, y); g.scale(sx, sy);
    g.fillStyle = INK; g.fillRect(0, 0, 78, 78);
    const tri = (p, f) => { g.beginPath(); p.forEach((q, j) => g[j ? 'lineTo' : 'moveTo'](...q)); g.closePath(); g.fillStyle = f; g.fill(); };
const P = k => [39 + 29 * Math.sin(k * Math.PI / 3), 39 - 29 * Math.cos(k * Math.PI / 3)];
    for (let k = 0; k < 6; k++) { tri([[39, 39], P(k), P(k + 1)], ['#19E3C8', '#0FB09C', '#5B47FF', '#FF3D8B', '#7C6BFF', '#FFB627'][k]); g.strokeStyle = INK; g.lineWidth = 2.2; g.stroke(); }
    g.restore();
  });
}
function ringText(g, text, cx, cy, r, size, color){
  g.save(); g.translate(cx, cy); g.fillStyle = color; g.font = `700 ${size}px ${SORA}`; g.textAlign = 'center';
  const chars = [...text], w = chars.map(c => g.measureText(c).width), gap = (TAU * r - w.reduce((a, b) => a + b, 0)) / chars.length;
  let a = 0;
  chars.forEach((c, n) => { const step = (w[n] + gap) / r; g.save(); g.rotate(a + step / 2); g.fillText(c, 0, -r); g.restore(); a += step; });
  g.restore();
}
function seal(g, cx, cy, img, expert){
  const edge = expert ? '#B87900' : '#5B47FF';
  g.save();
  g.beginPath(); for (let n = 0; n <= 144; n++) { const a = n / 144 * TAU, r = n % 2 ? 106 : 100; g[n ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath();
  g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(cx, cy, 94, 0, TAU); g.strokeStyle = expert ? '#FFB627' : '#8AF5E6'; g.lineWidth = 1.6; g.stroke();
  g.beginPath(); g.arc(cx, cy, 66, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = expert ? '#FFB627' : '#8AF5E6'; g.stroke();
  g.beginPath(); g.arc(cx, cy, 64, 0, TAU); g.clip(); rosette(g, cx, cy, 80, edge, .3, 10, 14);
  g.restore();
  ringText(g, upper(t(['Siber Biyogüvenlik Akademi · ', 'Cyberbiosecurity Academy · '])), cx, cy, 74, 14.5, '#fff');
  g.drawImage(img, cx - 38, cy - 43, 76, 86.4);
}
function qr(g, text, x, y, size){
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(), px = Math.floor(size * K / n) / K, full = px * n, off = (size - full) / 2;
  g.fillStyle = '#fff'; g.fillRect(x - 16, y - 16, size + 32, size + 32);
  g.fillStyle = INK; const P = v => Math.round(v * K) / K, x0 = P(x + off), y0 = P(y + off);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect(x0 + c * px, y0 + r * px, px, px);
  g.strokeStyle = '#C6CEEC'; g.lineWidth = 1.4; g.strokeRect(x - 16, y - 16, size + 32, size + 32);
}

/* ---------- belge ---------- */
/* rec: sunucudaki doğrulama kaydı { code, name, date } ya da null (kayıtsız belge). */
export async function paint(cv, tr = TRACKS.core, rec = null){
  const res = state[tr.key], date = rec ? rec.date : res.date, expert = tr === TRACKS.expert, M = tr.mods;
  const [img, [scu, hsp]] = await Promise.all([emblemImage(), logoImages()]);
  cv.width = Math.round(W * K); cv.height = Math.round(H * K);
  const g = cv.getContext('2d'); g.scale(K, K); g.textBaseline = 'alphabetic';
  const accent = expert ? '#9A6400' : '#4A37E8';
  const text = (s, x, y, size, weight, fam, color = INK, align = 'center', max = 1500, track = 0) => {
    g.textAlign = align; g.fillStyle = color; g.letterSpacing = track + 'px';
    do { g.font = `${weight} ${size}px ${fam}`; size -= 1; } while (g.measureText(s).width > max && size > 12);
    g.fillText(s, x, y); g.letterSpacing = '0px';
  };
  const cx = W / 2;

  g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
  g.save(); g.beginPath(); g.rect(78, 78, W - 156, H - 156); g.clip();
  rosette(g, cx, 640, 640, expert ? '#B87900' : '#5B47FF', .042, 14, 34);
  rosette(g, 78, H - 78, 380, '#0FB09C', .06, 10, 22); rosette(g, W - 78, 78, 380, '#FF3D8B', .05, 10, 22);
  g.restore();
  frame(g, expert);

  g.imageSmoothingQuality = 'high';
  g.drawImage(img, cx - 54, 118, 108, 122.8);
  g.drawImage(scu, 330 - 70, 126, 140, 140 * scu.height / scu.width);
  text(t(['Sivas Cumhuriyet Üniversitesi', 'Sivas Cumhuriyet University']), 330, 298, 17, 600, SORA, INK, 'center', 340);
  g.drawImage(hsp, W - 330 - 142, 130, 284, 284 * hsp.height / hsp.width);
  text(t(['Destekleyen kuruluş', 'Supporting organisation']), W - 330, 298, 17, 600, SORA, INK, 'center', 340);
  text(upper(t(['Siber Biyogüvenlik Akademi', 'Cyberbiosecurity Academy'])), cx, 284, 25, 800, SORA, INK, 'center', 1400, 6);
  text(t(expert ? ['Uzman Kademesi Belgesi', 'Expert Level Certificate'] : ['Tamamlama Belgesi', 'Certificate of Completion']), cx, 378, 84, 600, SERIF);
  text(upper(t(expert ? ['İleri eğitim · Modül 10–17', 'Advanced training · Modules 10–17'] : ['Temel ve uygulayıcı kademeler · Modül 1–9', 'Foundation and practitioner levels · Modules 1–9'])), cx, 424, 19, 700, SORA, accent, 'center', 1400, 3.5);

  text(t(['Bu belgenin sahibi', 'This certifies that']), cx, 492, 25, 400, SORA, SOFT);
  text(rec ? rec.name : state.name, cx, 582, 88, 600, SERIF, INK, 'center', 1480);
  BRAND.forEach((c, n) => { g.fillStyle = c; g.fillRect(cx - 240 + n * 120, 612, 120, 5); });
  text(t(['“Laboratuvar Siber Biyogüvenliği” çevrim içi öz-öğrenme programının', 'has completed all modules and passed the final exam of the']), cx, 668, 28, 400, SORA);
  text(t(expert ? ['uzman kademesindeki bütün modülleri ve kademe sınavını başarıyla tamamlamıştır.', 'expert level of the online self-study programme “Laboratory Cyberbiosecurity”.'] : ['temel ve uygulayıcı kademelerini ve final sınavını başarıyla tamamlamıştır.', 'foundation and practitioner levels of the online programme “Laboratory Cyberbiosecurity”.']), cx, 708, 28, 400, SORA);

  /* ölçüler */
  const mins = M.reduce((n, m) => n + (META[m.id]?.min || 0), 0), hours = (Math.round(mins / 30) / 2).toLocaleString(S.lang === 'tr' ? 'tr-TR' : 'en-GB');
  const facts = [[`${res.score}/${tr.n}`, ['Final sınavı', 'Final exam']], [String(M.length), ['Modül', 'Modules']], [t([`≈ ${hours} saat`, `≈ ${hours} hours`]), ['Tahminî süre', 'Estimated time']], [longDate(date), ['Belge tarihi', 'Date of issue']]];
  const fw = [270, 220, 300, 390], x0 = cx - fw.reduce((a, b) => a + b) / 2;
  facts.forEach(([v, l], n) => {
    const x = x0 + fw.slice(0, n).reduce((a, b) => a + b, 0), m = x + fw[n] / 2;
    text(v, m, 798, 34, 800, SORA, INK, 'center', fw[n] - 30); text(upper(t(l)), m, 830, 15, 600, SORA, SOFT, 'center', fw[n] - 20, 2);
    if (n) { g.fillStyle = '#C6CEEC'; g.fillRect(x, 768, 1.5, 62); }
  });

  /* modüller */
  g.fillStyle = '#D5DBF2'; g.fillRect(230, 868, W - 460, 1.2);
  const per = Math.ceil(M.length / 3);
  M.forEach((mo, n) => {
    const x = 230 + Math.floor(n / per) * 524, y = 910 + (n % per) * 38;
    text(String(mo.no || n + 1).padStart(2, '0'), x, y, 19, 600, MONO, accent, 'left');
    text(t(mo.title), x + 38, y, 21, 400, SORA, INK, 'left', 464);
  });
  g.fillStyle = '#D5DBF2'; g.fillRect(230, 1008, W - 460, 1.2);

  /* alt bölüm */
  text('Prof. Dr. Ahmet Altun', 230, 1092, 31, 600, SERIF, INK, 'left', 520);
  text(t(['İçerik sorumlusu', 'Content lead']), 230, 1122, 19, 400, SORA, SOFT, 'left');
  if (rec) {
    text(upper(t(['Belge kodu', 'Certificate code'])), 230, 1180, 15, 700, SORA, accent, 'left', 500, 2);
    text(rec.code, 230, 1212, 25, 600, MONO, INK, 'left', 560);
    text(SITE.replace('https://', '') + '/verify', 230, 1242, 18, 500, MONO, SOFT, 'left', 560);
    qr(g, verifyUrl(rec.code), QR.x, QR.y, QR.s);
    text(t(['Doğrulamak için okutun', 'Scan to verify']), QR.x + QR.s / 2, QR.y + QR.s + 42, 17, 700, SORA, INK, 'center', 240);
  } else text(t(['Doğrulama kaydı yok; bu belge çevrim içi doğrulanamaz.', 'No verification record; this certificate cannot be checked online.']), 230, 1196, 17, 400, SORA, SOFT, 'left', 560);
  seal(g, cx, 1142, img, expert);
  text(t(['Sınavlar gözetimsizdir ve ad katılımcının beyanıdır. Resmî akreditasyon, kredi ya da mesleki yeterlik belgesi değildir.', 'Exams are unsupervised and the name is the learner’s own entry. Not an accreditation, academic credit or professional qualification.'])
    + (expert ? t([' “Uzman” yalnız kademenin adıdır.', ' “Expert” is only the name of the level.']) : ''), cx, 1318, 16, 400, SORA, SOFT, 'center', 1480);
}

/* ---------- dosyalar ---------- */
const toBlob = (cv, type, q) => new Promise((ok, no) => cv.toBlob(b => (b ? ok(b) : no(new Error('blob'))), type, q));
/* Tek sayfalık A4 PDF: belge görseli ve karekodun üstünde tıklanabilir doğrulama bağlantısı. */
async function toPdf(cv, rec, title){
  const jpg = new Uint8Array(await (await toBlob(cv, 'image/jpeg', .94)).arrayBuffer()), enc = new TextEncoder();
  const PW = 841.89, PH = 595.28, k = PW / W, hex = 'FEFF' + [...title].map(c => c.codePointAt(0).toString(16).padStart(4, '0')).join('');
  const link = rec ? (r => `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${r.map(v => v.toFixed(1)).join(' ')}]/A<</S/URI/URI(${verifyUrl(rec.code)})>>>>`) : null;
  const annots = rec ? `/Annots[${link([(QR.x - 16) * k, PH - (QR.y + QR.s + 50) * k, (QR.x + QR.s + 16) * k, PH - (QR.y - 16) * k])}${link([230 * k, PH - 1252 * k, 800 * k, PH - 1186 * k])}]` : '';
  const draw = `q ${PW} 0 0 ${PH} 0 0 cm /I Do Q`;
  const objs = [['<</Type/Catalog/Pages 2 0 R>>'], ['<</Type/Pages/Kids[3 0 R]/Count 1>>'],
    [`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R${annots}>>`],
    [`<</Length ${draw.length}>>\nstream\n${draw}\nendstream`],
    [`<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`, jpg, '\nendstream'],
    [`<</Title<${hex}>>>`]];
  const parts = []; let pos = 0; const at = [], put = p => { const b = typeof p === 'string' ? enc.encode(p) : p; parts.push(b); pos += b.length; };
  put('%PDF-1.4\n');
  objs.forEach((o, n) => { at.push(pos); put(`${n + 1} 0 obj\n`); o.forEach(put); put('\nendobj\n'); });
  const xref = pos;
  put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${objs.length + 1}/Root 1 0 R/Info 6 0 R>>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}

let downloads;                       /* claude.ai önizlemesinde indirme yetkisi; başka yerde null */
const host = () => downloads !== undefined ? Promise.resolve(downloads)
    : Promise.resolve(window.claude && window.claude.use ? window.claude.use('downloads') : null).then(d => (downloads = d || null));
export async function download(cv, status, tr = TRACKS.core, rec = null, kind = 'png'){
  const filename = (tr === TRACKS.expert ? t(['siber-biyoguvenlik-uzman-belgesi', 'cyberbiosecurity-expert-certificate']) : t(['siber-biyoguvenlik-belgesi', 'cyberbiosecurity-certificate'])) + '.' + kind;
  try {
    const blob = kind === 'pdf' ? await toPdf(cv, rec, t(['Siber Biyogüvenlik Akademi: tamamlama belgesi', 'Cyberbiosecurity Academy: certificate'])) : await toBlob(cv, 'image/png');
    const d = await host();
    if (d) await d.save({filename, data: blob});
    else if (window.claude) throw new Error('unavailable');
    else { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); }
    status.textContent = '';
  } catch(e) {
    status.textContent = t(['Belge indirilemedi. Belgeye sağ tıklayıp ya da basılı tutup görseli kaydedebilirsiniz.','Download did not complete. Right-click or long-press the certificate to save the image.']);
  }
}
export const prepareDownloads = () => host();
