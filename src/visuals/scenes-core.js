/* Temel ve uygulayıcı sahneleri: temeller, bilgi, korunma, mfa, varlik. */
import {
  C, txt, multi, rect, circ, line, drawLine, drawPath, arrow, at, icon, iconC, pill, badge, mark,
  head, foot, kick, po, pi, pulse, cl, f, rgba
} from './engine.js';

const L = (lang, tr, en) => lang === 'tr' ? tr : en;

/* ---------- 01 · Dört alan, tek laboratuvar (video) ---------- */
const kesisme = {
  dur: 14000,
  title: ['Dört alan, tek laboratuvar', 'Four fields, one laboratory'],
  caption: ['Aynı dondurucu alarmı dört uzmana dört farklı şey anlatır; siberbiyogüvenlik aralarındaki geçiştir.',
    'The same freezer alarm tells four experts four things; cyberbiosecurity is the passage between them.'],
  steps: [
    { at: 0, tr: '−80 °C dondurucunun alarmı sustu; olay hem numuneyi hem veriyi ilgilendiriyor.', en: 'The −80 °C freezer alarm is silent; the event concerns samples and data.' },
    { at: .10, tr: 'Biyogüvenlik: çözülen numuneyle temas ve salım riski.', en: 'Biosafety: contact with thawed samples and release risk.' },
    { at: .24, tr: 'Biyoemniyet: dondurucuya kim erişti, envanter tutuluyor mu?', en: 'Biosecurity: who accessed the freezer, is the inventory kept?' },
    { at: .38, tr: 'Sibergüvenlik: alarm modülü neden ağdan düştü?', en: 'Cybersecurity: why did the alarm module drop off the network?' },
    { at: .54, tr: 'Siberbiyogüvenlik: kesilen veri akışı biyolojik sonuca dönüşür.', en: 'Cyberbiosecurity: the broken data flow becomes a biological consequence.' },
    { at: .76, tr: 'Geçiş iki yönlü: dijitalden biyolojiğe, biyolojikten dijitale.', en: 'The passage runs both ways: digital to biological, biological to digital.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '01 · SİBER BİYOGÜVENLİK', '01 · CYBERBIOSECURITY'), L(lang, 'Aynı olay, dört farklı soru', 'One event, four questions'), C.turq, t);

    const cx = 524, cy = 264;
    const p = [po(t, .10, .19), po(t, .24, .33), po(t, .38, .47)];
    const cards = [
      { y: 126, color: C.green, title: L(lang, 'Biyogüvenlik', 'Biosafety'), q: L(lang, ['Çalışan, toplum ve çevre', 'tehlikeden nasıl korunur?'], ['How are people and the', 'environment protected from harm?']) },
      { y: 222, color: C.amber, title: L(lang, 'Biyoemniyet', 'Biosecurity'), q: L(lang, ['Dondurucuya kim erişti?', 'Envanter tutuluyor mu?'], ['Who accessed the freezer?', 'Is the inventory kept?']) },
      { y: 318, color: C.violet, title: L(lang, 'Sibergüvenlik', 'Cybersecurity'), q: L(lang, ['Alarm modülü neden', 'ağdan düştü?'], ['Why did the alarm module', 'drop off the network?']) }
    ];
    cards.forEach((c, i) => {
      const body = rect(0, 0, 330, 82, { r: 16, fill: 'rgba(245,247,255,.06)', stroke: rgba(c.color, .42), sw: 1.2 })
        + `<rect x="0" y="12" width="5" height="58" rx="2.5" fill="${c.color}"/>`
        + txt(22, 31, c.title, { size: 19, w: 800 })
        + multi(22, 54, c.q, { size: 14, fill: C.soft, w: 500, lh: 18 });
      s += at(48 - (1 - p[i]) * 12, c.y, body, { op: p[i] });
      if (i < 2) s += drawPath(`M376 ${c.y + 41} Q 410 ${c.y + 41} 438 ${i === 0 ? 238 : 250}`, po(t, .12 + i * .14, .24 + i * .14), { stroke: rgba(c.color, .7), sw: 2 });
      else s += drawPath(`M376 ${c.y + 41} Q 410 ${c.y + 41} 438 278`, po(t, .4, .52), { stroke: rgba(c.color, .7), sw: 2 });
    });

    /* olay paneli */
    const rowP = [p[0], p[1], p[2]], rowData = [
      [C.green, L(lang, 'Numune kaybı', 'Sample loss'), 'flask'],
      [C.amber, L(lang, 'Kim erişti?', 'Who had access?'), 'user'],
      [C.violet, L(lang, 'Kesilen veri akışı', 'Broken data flow'), 'network']
    ];
    let ev = rect(0, 0, 234, 274, { r: 18, fill: 'rgba(245,247,255,.06)', stroke: 'rgba(245,247,255,.16)', sw: 1.2 })
      + icon('thermometer', 16, 14, 22, C.amber)
      + txt(44, 31, L(lang, '−80 °C dondurucu', '−80 °C freezer'), { size: 16, w: 800 })
      + pill(16, 40, L(lang, 'ALARM SUSTU', 'ALARM SILENT'), C.pink, { size: 9.5, h: 20, mono: true, w: 116 })
      + line(16, 68, 218, 68, { stroke: 'rgba(245,247,255,.14)', sw: 1 })
      + txt(18, 116, '−80°', { size: 42, w: 800, ls: -1.5 })
      + txt(20, 138, L(lang, 'NUMUNE · SÜREKLİ İZLEME', 'SAMPLE · LIVE MONITORING'), { mono: true, size: 9.5, fill: C.soft, ls: 1.2 });
    rowData.forEach((r, i) => {
      const a = rowP[i], y = 158 + i * 38;
      ev += at(16, y, rect(0, 0, 202, 30, { r: 10, fill: rgba(r[0], .12 + .1 * a), stroke: rgba(r[0], .25 + .45 * a), sw: 1.1 })
        + iconC(r[2], 20, 15, 16, r[0], { op: .45 + .55 * a, sw: 2 })
        + txt(38, 20, r[1], { size: 13, w: 600, fill: C.ink, op: .42 + .58 * a }), { op: 1 });
    });
    s += at(678 + (1 - po(t, .02, .13)) * 14, 126, ev, { op: po(t, .02, .13) });

    /* merkez: kesişim */
    const p4 = po(t, .54, .66);
    s += circ(cx, cy, 84, { fill: 'rgba(9,15,44,.72)', stroke: rgba(p4 > .1 ? C.turq : C.violet, .45 + .35 * p4), sw: 2, dash: p4 > .5 ? undefined : '5 8' });
    if (p4 > 0) {
      s += circ(cx, cy, 84 + 6 + pulse(t, 2.5) * 12, { stroke: rgba(C.turq, .32), sw: 1.5, op: p4 * (1 - pulse(t, 2.5) * .5) });
      s += circ(cx, cy, 96, { fill: rgba(C.turq, .08), op: p4 });
    }
    s += at(cx, cy, txt(0, 6, '?', { size: 42, w: 800, fill: C.soft, anchor: 'middle', op: (1 - p4) * .7 }), { op: 1 });
    s += at(cx, cy, txt(0, -8, L(lang, 'SİBER', 'CYBER'), { mono: true, size: 12.5, fill: C.turq, anchor: 'middle', ls: 2, w: 600 })
      + txt(0, 17, L(lang, 'BİYOGÜVENLİK', 'BIOSECURITY'), { size: L(lang, 18, 17), w: 800, anchor: 'middle', ls: -.4 }), { op: p4 });
    s += txt(cx, 378, L(lang, 'Dijital olay → biyolojik sonuç', 'Digital event → biological outcome'), { size: 13.5, fill: C.soft, anchor: 'middle', op: p4 });
    s += arrow(620, cy, 670, cy, po(t, .6, .7), { stroke: C.turq, sw: 3, head: 10 });

    s += foot(t, .76, .87, [
      L(lang, 'Dijital → biyolojik: bozulan yöntem dosyası, susan alarm, yanlış sonuç.', 'Digital → biological: an altered method file, a silent alarm, a wrong result.'),
      L(lang, 'Biyolojik → dijital: kilitsiz oda, atılan etiket, ödünç verilen kart.', 'Biological → digital: an unlocked room, a discarded label, a borrowed card.')
    ], C.turq, { y: 430, h: 66, size: 14 });
    return s;
  }
};

/* ---------- 01 · Risk ve kontrol ---------- */
const riskKontrol = {
  dur: 14000,
  title: ['Risk ve kontrol', 'Risk and control'],
  caption: ['Risk cümlesi kurmadan kontrol seçilmez; kontrollerin gücü eşit değildir.',
    'No control without a risk statement; controls are not equal in strength.'],
  steps: [
    { at: 0, tr: 'Risk = olasılık × etki: sayı değil, konuşmayı başlatan cümle.', en: 'Risk = likelihood × impact: not a number, a sentence that starts a conversation.' },
    { at: .10, tr: 'Dört adım: tehlikeyi tanımla, riski değerlendir, kontrolü seç, izle ve güncelle.', en: 'Four steps: define the hazard, assess the risk, choose a control, monitor and update.' },
    { at: .22, tr: 'Kontroller en güçlüden zayıfa sıralanır.', en: 'Controls rank from strongest to weakest.' },
    { at: .46, tr: 'Mühendislik kontrolleri (bölütleme, MFA, salt okunur klasör) uyarıdan güçlüdür.', en: 'Engineering controls (segmentation, MFA, read-only folders) beat reminders.' },
    { at: .74, tr: 'Risk cümlesi kim, neye, nasıl etkilenir sorusunu yanıtlar.', en: 'A risk statement answers who is affected, what, and how.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '01 · RİSK VE KONTROL', '01 · RISK AND CONTROL'), L(lang, 'Önce cümle, sonra kontrol', 'A sentence first, then a control'), C.amber, t);
    const p0 = po(t, .02, .12);
    s += at(48, 114 + (1 - p0) * 10, rect(0, 0, 340, 64, { r: 16, fill: rgba(C.violet, .14), stroke: rgba(C.violet, .45), sw: 1.2 })
      + txt(170, 40, 'RİSK = OLASILIK × ETKİ', { size: L(lang, 20, 18), w: 800, anchor: 'middle', ls: -.2 }), { op: p0 });
    s += txt(48 + 0, 0, '', {});
    const steps = [
      ['Tehlikeyi tanımla', 'Define the hazard'],
      ['Riski değerlendir', 'Assess the risk'],
      ['Kontrolü seç', 'Choose a control'],
      ['İzle ve güncelle', 'Monitor and update']
    ];
    s += drawLine(76, 222, 76, 389, po(t, .1, .5), { stroke: 'rgba(245,247,255,.2)', sw: 2 });
    steps.forEach((label, i) => {
      const a = po(t, .10 + i * .08, .20 + i * .08), y = 196 + i * 57;
      const body = rect(0, 0, 340, 48, { r: 14, fill: 'rgba(245,247,255,.06)', stroke: i === 2 ? rgba(C.amber, .50) : 'rgba(245,247,255,.13)', sw: 1.1 })
        + badge(28, 24, String(i + 1), i === 2 ? C.amber : C.violet, { r: 15, size: 14, mono: true })
        + txt(54, 30, L(lang, label[0], label[1]), { size: 16, w: 700 });
      s += at(48 - (1 - a) * 10, y, body, { op: a });
    });

    s += kick(430, 122, L(lang, 'KONTROL HİYERARŞİSİ', 'HIERARCHY OF CONTROLS'), C.amber, { op: po(t, .1, .2) });
    s += txt(912, 122, L(lang, 'en güçlü → en zayıf', 'strongest → weakest'), { size: 11, fill: C.soft, anchor: 'end', mono: true, op: po(t, .1, .2) });
    const tiers = [
      [C.turq, 'stop', ['Ortadan kaldırma', 'Eliminate'], ['Gereksiz uzaktan erişimi kaldır', 'Remove unused remote access']],
      [C.green, 'link', ['İkame', 'Substitute'], ['USB yerine denetimli ağ aktarımı', 'Managed network transfer instead of USB']],
      [C.violet, 'shield', ['Mühendislik', 'Engineering'], ['Bölütleme, MFA, salt okunur klasör', 'Segmentation, MFA, read-only folder']],
      [C.amber, 'file', ['İdari', 'Administrative'], ['Erişim gözden geçirme, onay kuralı', 'Access review, approval rule']],
      [C.pink, 'user', ['Kişiye bağlı', 'Personal'], ['“Dikkatli olun” uyarısı, eğitim', 'A “be careful” reminder, training']]
    ];
    tiers.forEach((row, i) => {
      const a = po(t, .13 + i * .06, .24 + i * .06);
      const w = 482 - i * 34, x = 671 - w / 2, y = 138 + i * 57;
      const body = rect(0, 0, w, 48, { r: 14, fill: rgba(row[0], .14), stroke: rgba(row[0], .40), sw: 1.1 })
        + iconC(row[1], 28, 24, 20, row[0], { sw: 2 })
        + txt(50, 21, L(lang, row[2][0], row[2][1]), { size: 15.5, w: 800 })
        + txt(50, 39, L(lang, row[3][0], row[3][1]), { size: 12.8, fill: C.soft, w: 500 });
      s += at(x + (1 - a) * 14, y, body, { op: a });
    });
    s += foot(t, .74, .85, L(lang,
      '“Siber saldırı riski var” bir risk cümlesi değildir: kim, neye, nasıl etkilenir?',
      '“There is a cyberattack risk” is not a risk statement: who, what, how?'), C.amber, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 02 · Saldırı yüzeyi ---------- */
const saldiriYuzeyi = {
  dur: 15000,
  title: ['Saldırı yüzeyi', 'Attack surface'],
  caption: ['Dışarıdan bakan biri cihazları değil bağlantıları görür; yüzey her yeni bağlantıyla büyür.',
    'An outsider sees connections, not instruments; the surface grows with every new link.'],
  steps: [
    { at: 0, tr: 'Saldırgan laboratuvarın bağlantılarını ve açık bilgisini görür.', en: 'An attacker sees your laboratory’s connections and open information.' },
    { at: .10, tr: 'Çevre: e-posta, uzaktan erişim, bulut LIMS, web sitesi.', en: 'Perimeter: email, remote access, cloud LIMS, website.' },
    { at: .24, tr: 'Uç noktalar: ofis bilgisayarları, dizüstüler, telefonlar.', en: 'Endpoints: office PCs, laptops, phones.' },
    { at: .38, tr: 'Cihazlar ve OT: dizileyici, dondurucu izleme, bina otomasyonu.', en: 'Devices and OT: sequencer, freezer monitoring, building automation.' },
    { at: .52, tr: 'İnsan ve kâğıt: personel, ziyaretçi, servis, duvardaki parola.', en: 'People and paper: staff, visitors, service, passwords on the wall.' },
    { at: .74, tr: 'Yılda bir sorun: neyi kapatabiliriz?', en: 'Ask once a year: what can we switch off?' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '02 · SALDIRI YÜZEYİ', '02 · ATTACK SURFACE'), L(lang, 'Laboratuvara dışarıdan bakınca', 'Your laboratory from outside'), C.pink, t);
    const cx = 266, cy = 284, rings = [46, 84, 120, 152];
    const rp = po(t, .0, .14);
    rings.forEach((r, i) => { s += circ(cx, cy, r, { stroke: rgba(i === 0 ? C.amber : i === 1 ? C.turq : i === 2 ? C.violet : C.pink, .34), sw: 1.2, dash: i === 3 ? '4 7' : undefined, op: rp }); });
    s += circ(cx, cy, 34, { fill: '#0B1339', stroke: rgba(C.violet, .7), sw: 1.8, op: rp });
    s += iconC('chip', cx, cy - 8, 22, C.violet, { op: rp, sw: 2 }) + txt(cx, cy + 17, 'LAB', { mono: true, size: 9.5, fill: C.soft, anchor: 'middle', ls: 1.5, op: rp });
    /* tarama çizgisi */
    const sweep = po(t, .06, .2) * (1 - po(t, .93, 1));
    const ang = -Math.PI / 2 + t * Math.PI * 4.5;
    s += line(cx, cy, cx + Math.cos(ang) * 148, cy + Math.sin(ang) * 148, { stroke: rgba(C.turq, .55), sw: 1.5, op: sweep });
    s += circ(cx + Math.cos(ang) * 148, cy + Math.sin(ang) * 148, 3.5, { fill: C.turq, op: sweep });
    const pts = [
      { ring: 3, a: 0.28, color: C.pink, at: .10 }, { ring: 3, a: 2.0, color: C.pink, at: .16 }, { ring: 3, a: 4.2, color: C.pink, at: .22 },
      { ring: 2, a: 3.55, color: C.violet, at: .26 }, { ring: 2, a: 5.1, color: C.violet, at: .34 },
      { ring: 1, a: -0.45, color: C.turq, at: .40 }, { ring: 1, a: 1.25, color: C.turq, at: .46 },
      { ring: 0, a: 2.35, color: C.amber, at: .54 }, { ring: 0, a: 5.6, color: C.amber, at: .60 }
    ];
    pts.forEach(d => {
      const a = po(t, d.at, d.at + .08), r = rings[d.ring];
      const x = cx + Math.cos(d.a) * r, y = cy + Math.sin(d.a) * r;
      s += circ(x, y, 6 + (1 - a) * 6, { fill: d.color, op: a * .9 })
        + circ(x, y, 10 + (1 - a) * 8, { stroke: rgba(d.color, .5), sw: 1.2, op: a * .8 });
    });

    const cards = [
      [C.pink, 'mail', 0.10, ['Çevre', 'Perimeter'], ['E-posta, uzaktan erişim, bulut LIMS, web sitesi', 'Email, remote access, cloud LIMS, website']],
      [C.violet, 'network', 0.24, ['Uç noktalar', 'Endpoints'], ['Ofis bilgisayarları, dizüstüler, telefonlar', 'Office PCs, laptops, phones']],
      [C.turq, 'chip', 0.38, ['Cihazlar ve OT', 'Devices and OT'], ['Dizileyici, dondurucu izleme, bina otomasyonu', 'Sequencer, freezer monitoring, building automation']],
      [C.amber, 'users', 0.52, ['İnsan ve kâğıt', 'People and paper'], ['Personel, ziyaretçi, servis; duvardaki parola', 'Staff, visitors, service; passwords on the wall']]
    ];
    cards.forEach((c, i) => {
      const a = po(t, c[2], c[2] + .1), y = 130 + i * 79;
      const body = rect(0, 0, 422, 68, { r: 16, fill: 'rgba(245,247,255,.06)', stroke: rgba(c[0], .38), sw: 1.1 })
        + `<rect x="0" y="12" width="5" height="44" rx="2.5" fill="${c[0]}"/>`
        + iconC(c[1], 34, 34, 24, c[0], { sw: 2 })
        + txt(58, 28, L(lang, c[3][0], c[3][1]), { size: 17, w: 800 })
        + txt(58, 49, L(lang, c[4][0], c[4][1]), { size: 13.2, fill: C.soft, w: 500 });
      s += at(490 + (1 - a) * 14, y, body, { op: a });
    });
    s += foot(t, .74, .85, L(lang, 'Yüzey her bağlantıyla büyür. Yılda bir sorun: neyi kapatabiliriz?', 'The surface grows with each link. Ask yearly: what can we switch off?'), C.pink, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 02 · Üç duvar ---------- */
const ucDuvar = {
  dur: 15000,
  title: ['Üç temel duvar', 'Three essential walls'],
  caption: ['Bütçe üç şeye yetiyorsa: bölütleme, en az yetki ve 3-2-1 yedek.',
    'If the budget stretches to three things: segmentation, least privilege and 3-2-1 backup.'],
  steps: [
    { at: 0, tr: 'Üç temel duvar: bölütleme, en az yetki, 3-2-1 yedek.', en: 'Three essential walls: segmentation, least privilege, 3-2-1 backup.' },
    { at: .08, tr: 'Bölütleme: bulaşma olabilir, ama odadan çıkmasın.', en: 'Segmentation: contamination may happen, but it must not leave the room.' },
    { at: .28, tr: 'En az yetki: yalnız gereken erişim, yalnız gereken süre.', en: 'Least privilege: only the access needed, only for the time needed.' },
    { at: .48, tr: '3-2-1 yedek: üç kopya, iki ortam, biri çevrim dışı.', en: '3-2-1 backup: three copies, two media, one offline.' },
    { at: .70, tr: 'Zayıf yer istisnalardır: sahibi ve bitiş tarihi olsun.', en: 'The weak spot is exceptions: give each an owner and an end date.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '02 · ÜÇ TEMEL DUVAR', '02 · THREE ESSENTIAL WALLS'), L(lang, 'Bütçe üç şeye yetiyorsa', 'If the budget stretches to three things'), C.turq, t);
    const cols = [
      { color: C.turq, icon: 'network', title: L(lang, 'Bölütleme', 'Segmentation'),
        bullets: lang === 'tr' ? ['Her bölge yalnız gerekenle', 'konuşur; misafir ağı', 'cihaz ekranına ulaşamaz.'] : ['Each zone talks only to', 'what it needs; guest Wi-Fi', 'cannot reach instrument screens.'] },
      { color: C.violet, icon: 'key', title: L(lang, 'En az yetki', 'Least privilege'),
        bullets: lang === 'tr' ? ['Yalnız gereken erişim, yalnız', 'gereken süre. Her erişimin', 'sahibi ve bitiş tarihi olsun.'] : ['Only the access needed, only', 'for the time needed. Give each', 'grant an owner and an end date.'] },
      { color: C.amber, icon: 'disk', title: L(lang, '3-2-1 yedek', '3-2-1 backup'),
        bullets: lang === 'tr' ? ['Eşitleme yedek değildir.', 'Ayda bir rastgele dosyayı', 'geri yükleyip dene.'] : ['Sync is not a backup.', 'Restore a random file', 'once a month and test it.'] }
    ];
    cols.forEach((c, i) => {
      const a = po(t, .08 + i * .20, .21 + i * .20), x = 48 + i * 296;
      let body = rect(0, 0, 272, 332, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: rgba(c.color, .36), sw: 1.2 })
        + `<rect x="16" y="0" width="240" height="4" rx="2" fill="${c.color}"/>`
        + badge(34, 42, String(i + 1), c.color, { r: 16, size: 14, mono: true })
        + txt(60, 50, c.title, { size: 21, w: 800 })
        + iconC(c.icon, 234, 42, 24, c.color, { sw: 1.9 })
        + rect(16, 70, 240, 140, { r: 14, fill: 'rgba(9,15,44,.45)', stroke: 'rgba(245,247,255,.09)', sw: 1 });
      if (i === 0) {
        const zx = [30, 104, 178], zl = lang === 'tr' ? ['Ofis', 'Cihaz', 'Veri'] : ['Office', 'Device', 'Data'];
        zl.forEach((z, k) => { body += rect(zx[k], 88, 64, 30, { r: 9, fill: rgba(c.color, .13), stroke: rgba(c.color, .42), sw: 1 }) + txt(zx[k] + 32, 107, z, { size: 11.5, w: 700, anchor: 'middle' }); });
        body += line(99, 88, 99, 118, { stroke: rgba(c.color, .7), sw: 2.5 }) + line(173, 88, 173, 118, { stroke: rgba(c.color, .7), sw: 2.5 });
        body += rect(30, 146, 64, 30, { r: 9, fill: rgba(C.pink, .14), stroke: rgba(C.pink, .5), sw: 1 }) + txt(62, 165, L(lang, 'Misafir', 'Guest'), { size: 11.5, w: 700, anchor: 'middle' });
        body += line(98, 161, 123, 161, { stroke: C.pink, sw: 2.2 }) + mark(137, 161, 'x', C.pink, 10);
        body += txt(154, 166, L(lang, 'cihaza erişemez', 'no device access'), { size: 11.5, fill: C.soft, w: 500 });
      } else if (i === 1) {
        body += rect(30, 82, 212, 44, { r: 11, fill: rgba(c.color, .14), stroke: rgba(c.color, .45), sw: 1 })
          + icon('key', 40, 92, 22, c.color)
          + txt(72, 100, L(lang, 'Yalnız gereken erişim', 'Only the access needed'), { size: 12.5, w: 700 })
          + txt(72, 116, L(lang, 'yalnız gereken süre', 'only for the time needed'), { size: 11.5, fill: C.soft });
        const un = lang === 'tr' ? ['× proje bitince kapanmayan izin', '× “geçici” yönetici yetkisi', '× ayrılan öğrencinin paylaşımı'] : ['× folder left open after the project', '× “temporary” admin rights', '× departed student’s share'];
        un.forEach((u, k) => { body += txt(34, 148 + k * 18, u, { size: 11.4, fill: C.soft, w: 500 }); });
      } else {
        const rowY = [92, 130, 168];
        rowY.forEach((y, k) => { if (k) body += line(30, y - 16, 242, y - 16, { stroke: 'rgba(245,247,255,.09)', sw: 1 }); });
        body += txt(32, 101, L(lang, '3 kopya', '3 copies'), { size: 12.5, w: 700 })
          + circ(178, 96, 7, { fill: c.color }) + circ(200, 96, 7, { fill: c.color }) + circ(222, 96, 7, { fill: c.color })
          + txt(32, 139, L(lang, '2 farklı ortam', '2 different media'), { size: 12.5, w: 700 })
          + rect(176, 124, 22, 18, { r: 5, fill: rgba(c.color, .3), stroke: c.color, sw: 1.2 }) + rect(204, 124, 22, 18, { r: 5, fill: rgba(c.color, .3), stroke: c.color, sw: 1.2 })
          + txt(32, 177, L(lang, '1 çevrim dışı', '1 offline, immutable'), { size: 12.5, w: 700 })
          + circ(200, 172, 13, { fill: rgba(c.color, .18), stroke: c.color, sw: 1.4 }) + iconC('lock', 200, 172, 14, c.color, { sw: 2.2 });
      }
      c.bullets.forEach((b, k) => { body += txt(22, 236 + k * 20, (k === 0 ? '• ' : '') + b, { size: 13.2, fill: k === 0 ? C.ink : C.soft, w: k === 0 ? 600 : 500 }); });
      s += at(x, 112 + (1 - a) * 16, body, { op: a });
    });
    s += foot(t, .72, .84, L(lang, 'Duvarların zayıf yeri istisnalardır: her birinin sahibi ve bitiş tarihi olsun.', 'The weak spot of every wall is an exception: give each an owner and an end date.'), C.turq, { y: 460, h: 40 });
    return s;
  }
};

/* ---------- 03 · Dur, doğrula, paylaşma, bildir ---------- */
const durDogrula = {
  dur: 15000,
  title: ['Dur, doğrula, paylaşma, bildir', 'Stop, verify, don’t share, report'],
  caption: ['Şüpheli iletide dört adım; tıkladıysanız da bildirin.',
    'Four steps for a suspicious message; if you clicked, still report.'],
  steps: [
    { at: 0, tr: 'Acele ettiren, yanlış alan adlı ve bağlantı isteyen bir ileti.', en: 'A message that rushes you, uses a lookalike domain and asks you to click.' },
    { at: .12, tr: 'Dur: acele ettiren mesaj, durmak için en iyi andır.', en: 'Stop: an urgent message is the best moment to stop.' },
    { at: .28, tr: 'Doğrula: bildiğiniz numara ya da kendi yazdığınız adres.', en: 'Verify: a number you know or an address you type yourself.' },
    { at: .44, tr: 'Paylaşma: parola, kod, beklenmedik onay hiçbir kanaldan verilmez.', en: 'Don’t share: never give a password, code or unexpected approval on any channel.' },
    { at: .60, tr: 'Bildir: tek dokunuş ya da tek numara; ekran görüntüsüyle.', en: 'Report: one tap or one number, with a screenshot.' },
    { at: .78, tr: 'Tıkladıysanız da bildirin; aynı parolayı kullandığınız yerleri de değiştirin.', en: 'If you clicked, still report; change the password everywhere you reused it.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '03 · ŞÜPHELİ İLETİ', '03 · SUSPICIOUS MESSAGE'), L(lang, 'Dur, doğrula, paylaşma, bildir', 'Stop, verify, don’t share, report'), C.pink, t);
    const pm = po(t, .0, .10);
    let msg = rect(0, 0, 864, 104, { r: 18, fill: 'rgba(245,247,255,.06)', stroke: rgba(C.pink, .35), sw: 1.2 })
      + circ(40, 50, 20, { fill: rgba(C.pink, .16), stroke: rgba(C.pink, .5), sw: 1.2 }) + iconC('alert', 40, 50, 22, C.pink, { sw: 2 })
      + txt(74, 30, L(lang, 'Gönderen: BT Destek <bt@unıversite-tr.com>', 'From: IT Support <bt@unıversite-tr.com>'), { mono: true, size: 12.5, fill: C.soft })
      + txt(74, 60, L(lang, '“Parolanızın süresi doluyor. 10 dakika içinde doğrulayın.”', '“Your password is expiring. Verify within 10 minutes.”'), { size: 19, w: 700 })
      + rect(722, 22, 118, 34, { r: 17, fill: rgba(C.pink, .16), stroke: C.pink, sw: 1.4 }) + txt(781, 44, L(lang, 'Doğrula', 'Verify'), { size: 13.5, w: 700, anchor: 'middle' });
    const tags = lang === 'tr' ? ['acele', 'yanlış alan adı', 'bağlantı'] : ['urgency', 'lookalike domain', 'link'];
    let tx = 74;
    tags.forEach(tag => { const w = tag.length * 11 * .6 + 24; msg += pill(tx, 72, tag, C.amber, { size: 11, h: 22, w }); tx += w + 8; });
    s += at(48, 110 + (1 - pm) * 10, msg, { op: pm });

    const cards = [
      [C.pink, 'stop', 'DUR', 'STOP', [.14],
        lang === 'tr' ? ['Acele ettiren mesaj,', 'durmak için en iyi', 'andır.'] : ['An urgent message is', 'the best moment', 'to stop.']],
      [C.turq, 'search', 'DOĞRULA', 'VERIFY', [.30],
        lang === 'tr' ? ['Bildiğiniz numara ya da', 'kendi yazdığınız adres.', 'Bağlantıya değil.'] : ['A number you know or an', 'address you type.', 'Not the link.']],
      [C.violet, 'lock', 'PAYLAŞMA', 'DON’T SHARE', [.46],
        lang === 'tr' ? ['Parola, doğrulama kodu,', 'beklenmedik onay', 'hiçbir kanaldan verilmez.'] : ['Never give a password,', 'code or unexpected', 'approval on any channel.']],
      [C.amber, 'alert', 'BİLDİR', 'REPORT', [.62],
        lang === 'tr' ? ['Tek dokunuş ya da tek', 'numara; ekran görüntüsü', 'ekleyin.'] : ['One tap or one number,', 'with a screenshot.', 'Do not stay silent.']]
    ];
    cards.forEach((c, i) => {
      const a = po(t, c[4][0], c[4][0] + .11), x = 48 + i * 220;
      const body = rect(0, 0, 204, 164, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: rgba(c[0], .38), sw: 1.2 })
        + txt(18, 27, `0${i + 1}`, { mono: true, size: 12, fill: c[0], ls: 1.5, w: 500 })
        + iconC(c[1], 172, 30, 24, c[0], { sw: 2 })
        + txt(18, 68, L(lang, c[2], c[3]), { size: L(lang, 21, 19), w: 800, fill: c[0] })
        + multi(18, 96, c[5], { size: 12.8, fill: C.soft, w: 500, lh: 19 });
      s += at(x, 236 + (1 - a) * 14, body, { op: a });
    });
    s += foot(t, .78, .88, [
      L(lang, 'Tıkladıysanız da bildirin: parolayı değiştirin, açık oturumları kapatın, BT’yi arayın.', 'If you clicked, still report: change the password, close open sessions, call IT.'),
      L(lang, 'Aynı parolayı kullandığınız her yerde de değiştirin.', 'Change it everywhere else you reused the same password too.')
    ], C.amber, { y: 420, h: 62, size: 14.5 });
    return s;
  }
};

/* ---------- 04 · Faktörler ---------- */
const faktorler = {
  dur: 15000,
  title: ['Üç tür, dört güç düzeyi', 'Three types, four strength levels'],
  caption: ['Farklı türden iki faktör MFA’dır; güvenlik anahtarı ve geçiş anahtarı sahte sayfada çalışmaz.',
    'Two factors of different types make MFA; security keys and passkeys do not work on fake pages.'],
  steps: [
    { at: 0, tr: 'Üç faktör türü: bildiğiniz, sahip olduğunuz, olduğunuz.', en: 'Three factor types: something you know, have, are.' },
    { at: .26, tr: 'Parola + güvenlik sorusu iki faktör değildir; ikisi de bildiğinizdir.', en: 'Password + security question is not two factors; both are knowledge.' },
    { at: .36, tr: 'Güç düzeyleri: SMS’ten numara eşleştirmeye, oradan güvenlik anahtarına.', en: 'Strength levels: from SMS to number matching to security keys.' },
    { at: .66, tr: 'En iyi: güvenlik anahtarı ve geçiş anahtarı yalnız gerçek alan adına imza atar.', en: 'Best: security keys and passkeys sign only the real domain.' },
    { at: .80, tr: 'Zayıf ikinci faktör de hiç yoktan iyidir; SMS’ten başlayın, orada kalmayın.', en: 'A weak second factor still beats none; start with SMS, don’t stop there.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '04 · ÇOK FAKTÖRLÜ DOĞRULAMA', '04 · MULTI-FACTOR AUTHENTICATION'), L(lang, 'Üç tür faktör, dört güç düzeyi', 'Three factor types, four strength levels'), C.violet, t);
    s += kick(48, 124, L(lang, 'ÜÇ TÜR', 'THREE TYPES'), C.violet, { op: po(t, .02, .12) });
    const types = [
      [C.violet, 'key', ['Bildiğiniz', 'Something you know'], ['Parola, PIN, güvenlik sorusu', 'Password, PIN, security question'], ['Çalınır', 'Phishable']],
      [C.turq, 'chip', ['Sahip olduğunuz', 'Something you have'], ['Telefon, güvenlik anahtarı, kart', 'Phone, security key, card'], ['Kaybolur', 'Loseable']],
      [C.amber, 'user', ['Olduğunuz', 'Something you are'], ['Parmak izi, yüz', 'Fingerprint, face'], ['Eldivenle olmaz', 'Gloves block']]
    ];
    types.forEach((c, i) => {
      const a = po(t, .04 + i * .07, .14 + i * .07);
      const tag = L(lang, c[4][0], c[4][1]), tw = tag.length * 11 * .6 + 22;
      const body = rect(0, 0, 392, 58, { r: 14, fill: 'rgba(245,247,255,.06)', stroke: rgba(c[0], .4), sw: 1.1 })
        + iconC(c[1], 30, 29, 22, c[0], { sw: 2 })
        + txt(54, 25, L(lang, c[2][0], c[2][1]), { size: 16, w: 800 })
        + txt(54, 44, L(lang, c[3][0], c[3][1]), { size: 12.6, fill: C.soft, w: 500 })
        + pill(392 - 12 - tw, 17, tag, c[0], { size: 11, h: 22, w: tw });
      s += at(48 - (1 - a) * 10, 138 + i * 66, body, { op: a });
    });
    const pn = po(t, .27, .37);
    s += at(48, 344 + (1 - pn) * 10, rect(0, 0, 392, 58, { r: 14, fill: rgba(C.pink, .11), stroke: rgba(C.pink, .42), sw: 1.1 })
      + iconC('alert', 30, 29, 20, C.pink, { sw: 2 })
      + txt(52, 25, L(lang, 'Parola + güvenlik sorusu', 'Password + security question'), { size: 13.5, w: 700 })
      + txt(52, 44, L(lang, 'iki faktör değildir; ikisi de bildiğinizdir.', 'is not two factors; both are knowledge.'), { size: 12.6, fill: C.soft }), { op: pn });

    s += kick(476, 124, L(lang, 'DÖRT GÜÇ DÜZEYİ', 'FOUR STRENGTH LEVELS'), C.turq, { op: po(t, .34, .42) });
    const levels = [
      [C.pink, ['Zayıf · SMS kodu', 'Weak · SMS code'], ['Kod çalınır; numara taşınabilir.', 'Code can be phished; number ported.']],
      [C.amber, ['Orta · Uygulamadaki kod', 'Medium · App code'], ['Kod anında gerçek siteye girilir.', 'Code can be typed into the real site in real time.']],
      [C.violet, ['İyi · Numara eşleştirmeli bildirim', 'Good · Number-matching prompt'], ['Kör onay önlenir; canlı aldatma kalır.', 'Blind approval blocked; live social engineering remains.']],
      [C.turq, ['En iyi · Güvenlik anahtarı, geçiş anahtarı', 'Best · Security key, passkey'], ['Sahte sayfada çalışmaz: imza yalnız gerçek alana.', 'Fails on fake pages: signs only the real domain.']]
    ];
    levels.forEach((r, i) => {
      const a = po(t, .36 + i * .06, .47 + i * .06), y = 138 + i * 64, hi = i === 3 ? po(t, .68, .76) : 0;
      let body = rect(0, 0, 436, 56, { r: 14, fill: hi > 0 ? rgba(r[0], .13 + .08 * hi) : 'rgba(245,247,255,.06)', stroke: rgba(r[0], .38 + .4 * hi), sw: 1.1 + hi * .6 });
      for (let k = 0; k < 4; k++) {
        const hh = 10 + k * 6;
        body += `<rect x="${16 + k * 9}" y="${40 - hh}" width="6" height="${hh}" rx="3" fill="${k <= i ? r[0] : 'rgba(245,247,255,.14)'}"/>`;
      }
      body += txt(62, 23, L(lang, r[1][0], r[1][1]), { size: 15.5, w: 800 })
        + txt(62, 42, L(lang, r[2][0], r[2][1]), { size: 12.4, fill: C.soft, w: 500 });
      s += at(476 + (1 - a) * 12, y, body, { op: a });
    });
    s += foot(t, .80, .9, L(lang, 'Zayıf ikinci faktör de yoktan iyidir; SMS’ten başlayın, orada kalmayın.', 'A weak second factor still beats none; start with SMS, don’t stop there.'), C.turq, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 05 · Risk matrisi ---------- */
const riskMatrisi = {
  dur: 15000,
  title: ['Puanlamak değil, sıralamak', 'Not scoring, but ranking'],
  caption: ['Matrisin değeri konuşmada: ölçeği tanımlayın, telafisiz olanı ayrı işaretleyin.',
    'The matrix’s value is in the conversation: define the scale and mark the irreversible separately.'],
  steps: [
    { at: 0, tr: 'Olasılık × etki matrisi bir konuşma aracıdır, ölçüm aleti değil.', en: 'The likelihood × impact matrix is a conversation tool, not a measuring instrument.' },
    { at: .16, tr: 'Dondurucu alarmı yüksek etkili; zayıf parola sık ama telafi edilebilir.', en: 'A freezer alarm has high impact; a weak password is common but recoverable.' },
    { at: .36, tr: 'Eski yedek nadir ama telafisiz: ayrı işaretle ve azalt.', en: 'An old backup is rare but irreversible: mark it separately and mitigate.' },
    { at: .46, tr: 'Kabul edilen risk yazılı değilse kabul edilmemiş, unutulmuştur.', en: 'An accepted risk that is not written down is not accepted, only forgotten.' },
    { at: .74, tr: 'Matris geri dönülemezliği, hızı ve belirsizliği göstermez.', en: 'The matrix does not show irreversibility, speed or uncertainty.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '05 · RİSK MATRİSİ', '05 · RISK MATRIX'), L(lang, 'Puanlamak değil, sıralamak', 'Not scoring, but ranking'), C.pink, t);
    const x0 = 100, y0 = 136, tw = 124, th = 80, gap = 8;
    const a0 = po(t, .0, .12);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const score = (c + 1) * (3 - r), x = x0 + c * (tw + gap), y = y0 + r * (th + gap);
      const col = score >= 6 ? C.pink : score >= 3 ? C.violet : C.soft;
      const fillA = score >= 6 ? .15 : score >= 3 ? .10 : .045;
      s += at(x, y, rect(0, 0, tw, th, { r: 14, fill: rgba(col, fillA), stroke: rgba(col, score >= 6 ? .34 : .18), sw: 1 }), { op: a0 });
    }
    [1, 2, 3].forEach((n, i) => {
      s += txt(x0 + i * (tw + gap) + tw / 2, 414, String(n), { mono: true, size: 12, fill: C.soft, anchor: 'middle', op: a0 })
        + txt(82, y0 + (2 - i) * (th + gap) + th / 2 + 4, String(n), { mono: true, size: 12, fill: C.soft, anchor: 'middle', op: a0 });
    });
    s += txt(x0 + 196, 434, L(lang, 'OLASILIK →', 'LIKELIHOOD →'), { mono: true, size: 11, fill: C.soft, anchor: 'middle', ls: 1.2, op: a0 });
    s += at(40, 264, txt(0, 0, L(lang, 'ETKİ →', 'IMPACT →'), { mono: true, size: 11, fill: C.soft, anchor: 'middle', ls: 1.2, op: a0 }), { rot: -90 });

    const risks = [
      [C.pink, 1, 2, 3, ['Dondurucu alarmı', 'Freezer alarm'], ['Azalt: nöbet zinciri', 'Mitigate: on-call chain']],
      [C.violet, 2, 3, 2, ['Zayıf parola', 'Weak password'], ['Azalt: MFA ve uzun parola', 'Mitigate: MFA and long passwords']],
      [C.amber, 3, 1, 3, ['Eski yedek', 'Untested backup'], ['Telafisiz: ayrı işaretle', 'Irreversible: mark separately']],
      [C.turq, 4, 1, 1, ['Kabul edilen risk', 'Accepted risk'], ['Yazılı kabul: ad, gerekçe, tarih', 'Written acceptance: name, reason, date']]
    ];
    risks.forEach((r, i) => {
      const a = po(t, .16 + i * .10, .26 + i * .10);
      const cx = x0 + (r[2] - 1) * (tw + gap) + tw / 2, cy = y0 + (3 - r[3]) * (th + gap) + th / 2;
      s += at(cx, cy, circ(0, 0, 22, { stroke: rgba(r[0], .5), sw: 1.5, op: pulse(t, 2, i * .2) * .8 }) + badge(0, 0, String(r[1]), r[0], { r: 16, size: 14, mono: true }), { op: a, scale: .8 + .2 * a });
      const y = 136 + i * 68;
      const body = rect(0, 0, 376, 60, { r: 15, fill: 'rgba(245,247,255,.06)', stroke: rgba(r[0], .34), sw: 1.1 })
        + badge(28, 30, String(r[1]), r[0], { r: 15, size: 13, mono: true })
        + txt(54, 25, L(lang, r[4][0], r[4][1]), { size: 15.5, w: 800 })
        + txt(54, 44, L(lang, r[5][0], r[5][1]), { size: 13, fill: C.soft, w: 500 });
      s += at(536 + (1 - a) * 12, y, body, { op: a });
    });
    s += foot(t, .74, .85, L(lang, 'Matrisin görmediği üç şey: geri dönülemezlik, hız ve belirsizlik.', 'Three things the matrix misses: irreversibility, speed and uncertainty.'), C.pink, { y: 458, h: 40 });
    return s;
  }
};

export default { kesisme, riskKontrol, saldiriYuzeyi, ucDuvar, durDogrula, faktorler, riskMatrisi };
