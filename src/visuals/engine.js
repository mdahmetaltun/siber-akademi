/* Görsel anlatım motoru: sahneler 960×540 koordinatlarında, saf fonksiyonlarla çizilir.
   Her sahne normalize zaman t (0..1) alır; aynı fonksiyon hem sayfadaki canlı SVG'yi
   hem video karelerini üretir. Renkler marka paletindendir. */

export const C = {
  bg0: '#0A1030', bg1: '#111C4E', ink: '#F5F7FF', soft: '#B7C0E8', dim: '#7C88BD',
  line: 'rgba(245,247,255,.16)', panel: 'rgba(245,247,255,.055)', panel2: 'rgba(245,247,255,.1)',
  violet: '#7B6BFF', blue: '#5B47FF', turq: '#19E3C8', green: '#36D6A6',
  pink: '#FF5D9E', amber: '#FFB627', red: '#FF6B7A'
};
export const DISP = "'Sora Variable','Sora',system-ui,sans-serif";
export const MONO = "'IBM Plex Mono',ui-monospace,monospace";

export const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const f = n => String(Math.round(n * 100) / 100);
export const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
export const eo = x => 1 - Math.pow(1 - cl(x), 3);
export const ei = x => Math.pow(cl(x), 3);
export const eio = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const seg = (t, a, b) => cl((t - a) / (b - a));
export const po = (t, a, b) => eo(seg(t, a, b));
export const pi = (t, a, b) => eio(seg(t, a, b));
export const pulse = (t, cycles = 2, off = 0) => .5 + .5 * Math.sin((t * cycles + off) * Math.PI * 2);
export const mix = (a, b, x) => a + (b - a) * cl(x);
export const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${f(cl(a))})`;
};

/* ---------- metin ---------- */
export const txt = (x, y, s, o = {}) => {
  const { size = 20, fill = C.ink, w = 600, mono = false, anchor = 'start', op = 1, ls = 0 } = o;
  if (op <= .001) return '';
  return `<text x="${f(x)}" y="${f(y)}" fill="${fill}" font-family="${mono ? MONO : DISP}" font-size="${f(size)}" font-weight="${w}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ''}${op < 1 ? ` opacity="${f(cl(op))}"` : ''}>${esc(s)}</text>`;
};
export const multi = (x, y, lines, o = {}) => {
  const lh = o.lh || (o.size || 20) * 1.34;
  return lines.map((s, i) => txt(x, y + i * lh, s, o)).join('');
};

/* ---------- şekiller ---------- */
export const rect = (x, y, w, h, o = {}) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(o.r ?? 16)}" fill="${o.fill ?? C.panel}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${f(o.sw ?? 1.5)}"` : ''}${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const circ = (cx, cy, r, o = {}) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${o.fill ?? 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${f(o.sw ?? 2)}"` : ''}${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const line = (x1, y1, x2, y2, o = {}) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${o.stroke ?? C.line}" stroke-width="${f(o.sw ?? 2)}" stroke-linecap="${o.cap ?? 'round'}"${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
export const drawLine = (x1, y1, x2, y2, p, o = {}) => {
  p = cl(p); if (p <= 0) return '';
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x1 + (x2 - x1) * p)}" y2="${f(y1 + (y2 - y1) * p)}" stroke="${o.stroke ?? C.line}" stroke-width="${f(o.sw ?? 2)}" stroke-linecap="${o.cap ?? 'round'}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1 - p)}"${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}/>`;
};
export const drawPath = (d, p, o = {}) => p <= 0 ? '' : `<path d="${d}" fill="none" stroke="${o.stroke ?? C.line}" stroke-width="${f(o.sw ?? 2.5)}" stroke-linecap="${o.cap ?? 'round'}" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f(1 - cl(p))}"${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}/>`;
export const arrow = (x1, y1, x2, y2, p = 1, o = {}) => {
  p = cl(p); if (p <= 0) return '';
  const color = o.stroke ?? C.line, sw = o.sw ?? 2.5, ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p, head = o.head ?? 9;
  return drawLine(x1, y1, ex, ey, 1, { stroke: color, sw, op: o.op })
    + (p > .08 ? `<path d="M0 0 L${f(-head)} ${f(-head * .55)} L${f(-head)} ${f(head * .55)} Z" fill="${color}" transform="translate(${f(ex)} ${f(ey)}) rotate(${f(ang)})"${o.op !== undefined ? ` opacity="${f(cl(o.op))}"` : ''}/>` : '');
};
export const at = (x, y, content, o = {}) => {
  const op = o.op ?? 1; if (op <= .001) return '';
  const tr = `translate(${f(x)} ${f(y)})${o.scale && o.scale !== 1 ? ` scale(${f(o.scale)})` : ''}${o.rot ? ` rotate(${f(o.rot)})` : ''}`;
  return `<g transform="${tr}"${op < 1 ? ` opacity="${f(cl(op))}"` : ''}>${content}</g>`;
};
export const mid = (x1, y1, x2, y2, content, op = 1) => {
  const x = (x1 + x2) / 2, y = (y1 + y2) / 2;
  const deg = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  const flat = Math.abs(deg) < 1 ? 0 : deg;
  return at(x, y, content, { op, rot: flat });
};

/* ---------- ikonlar (lucide çizgisinden sadeleştirilmiş) ---------- */
export const ICONS = {
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 5l3 3M14 7l2 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 9.5 4.3 4.3 0 0 0 7 18z"/>',
  db: '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  flask: '<path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M8 15h8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 5a3.5 3.5 0 0 1 0 7M18 14.5c2 .8 3.5 2.5 3.5 5.5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 9v5M12 17h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5V12M12 12L5.8 16.8M12 12l6.2 4.8"/>',
  check: '<path d="M5 12l4 4 10-10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  thermometer: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
  disk: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M8 4v3M16 4v3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>'
};
export const icon = (name, x, y, size, color, o = {}) => {
  const sw = o.sw ?? 1.8;
  return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(size / 24)})" fill="none" stroke="${color}" stroke-width="${f(sw)}" stroke-linecap="round" stroke-linejoin="round"${o.op !== undefined && o.op < 1 ? ` opacity="${f(cl(o.op))}"` : ''}>${ICONS[name] || ''}</g>`;
};
export const iconC = (name, cx, cy, size, color, o = {}) => icon(name, cx - size / 2, cy - size / 2, size, color, o);

/* ---------- ortak parçalar ---------- */
export const pill = (x, y, label, color, o = {}) => {
  const size = o.size ?? 13, padX = o.padX ?? 12, h = o.h ?? 26;
  const w = o.w ?? Math.max(36, label.length * size * (o.mono ? .64 : .6) + padX * 2);
  return rect(x, y, w, h, { r: h / 2, fill: rgba(color, o.fill ?? .14), stroke: rgba(color, o.stroke ?? .48), sw: 1 })
    + txt(x + w / 2, y + h / 2 + size * .36, label, { size, mono: !!o.mono, w: 600, fill: o.tc ?? C.ink, anchor: 'middle', ls: o.mono ? .7 : 0 });
};
export const badge = (cx, cy, label, color, o = {}) => {
  const r = o.r ?? 18, size = o.size ?? 16;
  return circ(cx, cy, r, { fill: o.fill ?? color, stroke: o.stroke, sw: o.sw })
    + txt(cx, cy + size * .36, label, { size, mono: o.mono, w: 800, fill: o.tc ?? C.bg0, anchor: 'middle', ls: o.mono ? .5 : 0 });
};
export const mark = (cx, cy, kind, color, r = 11) => circ(cx, cy, r, { fill: rgba(color, .18), stroke: rgba(color, .55), sw: 1.2 }) + iconC(kind, cx, cy, r * 1.25, color, { sw: 2.4 });

export const backdrop = (id, accent = C.turq) => `<defs>
  <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#090F2C"/><stop offset=".55" stop-color="#0E173F"/><stop offset="1" stop-color="#131F54"/></linearGradient>
  <radialGradient id="glow-${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${accent}" stop-opacity=".24"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
  <pattern id="dots-${id}" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r="1.2" fill="#F5F7FF" opacity=".08"/></pattern>
</defs>
<rect width="960" height="540" fill="url(#bg-${id})"/>
<rect width="960" height="540" fill="url(#dots-${id})"/>
<circle cx="858" cy="66" r="300" fill="url(#glow-${id})"/>
<g fill="none" stroke="#F5F7FF" stroke-opacity=".055" stroke-width="1.2">
  <path d="M-40 470 C 160 380, 240 540, 460 492 S 800 360, 1010 430"/>
  <path d="M-40 500 C 160 410, 260 566, 470 520 S 810 392, 1010 458"/>
  <path d="M640 -30 C 700 80, 840 90, 990 30"/>
</g>
<rect x="0" y="0" width="240" height="5" fill="#19E3C8"/><rect x="240" y="0" width="240" height="5" fill="#5B47FF"/><rect x="480" y="0" width="240" height="5" fill="#FF3D8B"/><rect x="720" y="0" width="240" height="5" fill="#FFB627"/>`;

export const head = (kicker, title, accent = C.turq, t = 1, size = 31) => at(48, 0, txt(0, 42, kicker, { mono: true, size: 12.5, fill: accent, w: 500, ls: 1.8 })
  + txt(0, 86, title, { size, w: 800, ls: -.7 }), { op: Math.min(1, t * 8) });

export const foot = (t, a, b, text, accent = C.turq, o = {}) => {
  const p = po(t, a, b); if (p <= 0) return '';
  const lines = Array.isArray(text) ? text : [text];
  const y = o.y ?? 474, h = o.h ?? (lines.length === 1 ? 40 : 62), size = o.size ?? 15;
  const body = rect(0, 0, 864, h, { r: 14, fill: rgba(accent, .1), stroke: rgba(accent, .32), sw: 1 })
    + (lines.length === 1
      ? txt(20, h / 2 + size * .36, lines[0], { size, w: 600, fill: C.ink })
      : lines.map((l, i) => txt(20, 25 + i * 20, l, { size, w: 600, fill: C.ink })).join(''));
  return at(48, y + (1 - p) * 10, body, { op: p });
};

/* sahne içinde tekrar eden kart başlığı */
export const kick = (x, y, s, color, o = {}) => txt(x, y, s, { mono: true, size: 11.5, w: 500, fill: color, ls: 1.4, op: o.op ?? 1 });
