// Yayından önce: iletişim adresi dolu mu, kaldırılması gereken ifadeler geri gelmiş mi?
import fs from 'node:fs';
import path from 'node:path';
import { CONTACT } from '../src/site.js';
const bad = [];
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT)) bad.push('src/site.js: CONTACT boş; gizlilik metni iletişim adresi olmadan yayımlanmaz.');
const RULES = [
  [/CÜTAM|CÜTFAM|C[uU]TF?AM\b/, 'kuruma özgü ad'],
  [/University of Washington|Washington Üniversitesi|M\.I\.C\.E/, 'kullanılmaması gereken kurum adı'],
  [/Gamze/, 'kişi adı'],
  [/getAnalytics|googletagmanager/, 'Analytics'],
  [/Proje ek sunumu \(taslak\)|Project supplement \(draft\)|awaiting expert|gözden geçirmesi bekliyor/, 'taslak ifadesi'],
  [/\b(10\.\d{1,3}|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/, 'iç ağ adresi']
];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const f of [...walk('src'), ...walk('public'), 'index.html', 'verify.html']) {
  if (!/\.(html|js|ts|css|svg|json)$/.test(f)) continue;
  const s = fs.readFileSync(f, 'utf8');
  for (const [re, what] of RULES) { const m = s.match(re); if (m) bad.push(`${f}: ${what} (${m[0]})`); }
}
if (bad.length) { console.error('Yayın durduruldu:\n- ' + bad.join('\n- ')); process.exit(1); }
console.log('Yayın denetimi temiz.');
