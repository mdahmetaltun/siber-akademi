/* Uzman kademesi sahneleri: CSF çekirdeği, ilk saat, OT bölgeleri, sonucun yolculuğu. */
import {
  C, txt, multi, rect, circ, line, drawLine, drawPath, arrow, at, icon, iconC, pill, badge, mark,
  head, foot, kick, po, pi, pulse, cl, f, rgba
} from './engine.js';

const L = (lang, tr, en) => lang === 'tr' ? tr : en;

/* ---------- 12 · CSF çekirdeği: altı fonksiyon, tek sistem ---------- */
const csfCekirdek = {
  dur: 14000,
  title: ['Altı fonksiyon, tek sistem', 'Six functions, one system'],
  caption: ['Çekirdek tek bir liste değil, aynı kaydın altı sorusudur: yönet, tanımla, koru, tespit et, müdahale et, kurtar.',
    'The core is not one list but six questions about the same record: govern, identify, protect, detect, respond, recover.'],
  steps: [
    { at: 0, tr: 'Çekirdek tek bir liste değil, aynı kaydın altı sorusudur.', en: 'The core is not one list but six questions about the same record.' },
    { at: .10, tr: 'Yönet (GV): risk, roller ve politika; fonksiyonların üzerinde şemsiye.', en: 'Govern (GV): risk, roles and policy; the umbrella over the functions.' },
    { at: .24, tr: 'Tanımla (ID) varlıkları, Korumala (PR) erişimi ve veriyi bilir.', en: 'Identify (ID) knows assets; Protect (PR) knows access and data.' },
    { at: .42, tr: 'Tespit Et (DE) olayı görür; Müdahale Et (RS) sınırlar; Kurtar (RC) hizmeti geri getirir.', en: 'Detect (DE) sees the event; Respond (RS) contains it; Recover (RC) restores service.' },
    { at: .66, tr: 'Altında 22 kategori ve 106 alt kategori var: profil bunların hangilerinin uygulandığını gösterir.', en: 'Below them sit 22 categories and 106 subcategories: the profile shows which are in place.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '12 · NIST CSF 2.0', '12 · NIST CSF 2.0'), L(lang, 'Altı fonksiyon, tek sistem', 'Six functions, one system'), C.violet, t);
    const cx = 480, cy = 276;
    const nodes = [
      { code: 'GV', color: C.violet, icon: 'shield', tr: 'Yönet', en: 'Govern', x: 480, y: 150 },
      { code: 'ID', color: C.turq, icon: 'search', tr: 'Tanımla', en: 'Identify', x: 692, y: 211 },
      { code: 'PR', color: C.green, icon: 'lock', tr: 'Korumala', en: 'Protect', x: 692, y: 333 },
      { code: 'DE', color: C.amber, icon: 'eye', tr: 'Tespit Et', en: 'Detect', x: 480, y: 394 },
      { code: 'RS', color: C.pink, icon: 'alert', tr: 'Müdahale Et', en: 'Respond', x: 268, y: 333 },
      { code: 'RC', color: C.blue, icon: 'clock', tr: 'Kurtar', en: 'Recover', x: 268, y: 211 }
    ];
    const pc = po(t, .02, .12);
    nodes.forEach((n, i) => {
      const a = po(t, .08 + i * .06, .20 + i * .06);
      s += drawLine(cx, cy, n.x, n.y, po(t, .08 + i * .06, .24 + i * .06), { stroke: rgba(n.color, .38), sw: 2 });
      if (a <= 0) return;
      const w = 172, h = 56, x = n.x - w / 2, y = n.y - h / 2;
      const body = rect(0, 0, w, h, { r: 14, fill: '#101A47', stroke: rgba(n.color, .55), sw: 1.2 })
        + circ(26, 28, 15, { fill: rgba(n.color, .18), stroke: rgba(n.color, .55), sw: 1.1 })
        + txt(26, 32, n.code, { mono: true, size: 10, w: 700, fill: n.color, anchor: 'middle', ls: .6 })
        + txt(48, 25, L(lang, n.tr, n.en), { size: 15, w: 800 })
        + txt(48, 42, L(lang, n.en, n.tr), { size: 10.6, fill: C.soft, w: 500 });
      s += at(x + (n.x - cx) * .06 * (1 - a), y + (n.y - cy) * .06 * (1 - a), body, { op: a, scale: .94 + .06 * a });
    });

    s += at(cx, cy, circ(0, 0, 62, { fill: '#0A1030', stroke: rgba(C.violet, .65), sw: 1.6 })
      + circ(0, 0, 54, { stroke: rgba(C.turq, .28), sw: 1, dash: '3 6' })
      + txt(0, -2, '6 · 22 · 106', { size: 18, w: 800, anchor: 'middle', ls: -.3 })
      + txt(0, 18, L(lang, 'TEK SİSTEM', 'ONE SYSTEM'), { mono: true, size: 9.2, w: 600, fill: C.turq, anchor: 'middle', ls: 1.6 })
      + (t > .66 ? circ(0, 0, 66 + pulse(t, 2.5) * 10, { stroke: rgba(C.turq, .35), sw: 1.4, op: 1 - pulse(t, 2.5) * .5 }) : ''), { op: pc, scale: .92 + .08 * pc });
    s += txt(cx, 354, L(lang, 'FONKSİYON · KATEGORİ · ALT KATEGORİ', 'FUNCTIONS · CATEGORIES · SUBCATEGORIES'), { mono: true, size: 9.2, w: 500, fill: C.soft, anchor: 'middle', ls: .8, op: pc });

    s += foot(t, .72, .84, L(lang, 'Olgunluk bir kademe değil, profildeki boşlukların listesidir.', 'Maturity is not a grade but the list of gaps in your profile.'), C.violet, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 13 · İlk bir saat (olay müdahalesi) ---------- */
const ilkSaat = {
  dur: 15000,
  title: ['Sınırla, zarar verme, delili koru', 'Contain, do no harm, preserve evidence'],
  caption: ['İlk bir saat panik değil, sıra işidir: sınırla, zarar verme, delili koru.',
    'The first hour is not panic but sequence: contain, do no harm, preserve evidence.'],
  steps: [
    { at: 0, tr: 'İlk bir saat panik değil, sıra işidir: sınırla, zarar verme, delili koru.', en: 'The first hour is not panic but sequence: contain, do no harm, preserve evidence.' },
    { at: .12, tr: 'Sınırla: cihazı ağdan ayır, hesabı kilitle, yayılmayı durdur. Kapatma; açık kalan bellek kaybolur.', en: 'Contain: take the device off the network, lock the account, stop the spread. Don’t power off; memory is lost.' },
    { at: .36, tr: 'Zarar verme: biyolojik süreci durdurma, yedeklerin üzerine yazma, kanıtı silme.', en: 'Do no harm: don’t stop the biological process, overwrite backups or delete evidence.' },
    { at: .58, tr: 'Delili koru: ekran görüntüsü, log, zaman çizelgesi; kim, ne zaman, ne gördü?', en: 'Preserve evidence: screenshots, logs, a timeline; who saw what, and when?' },
    { at: .78, tr: 'Tek karar mercii ve tek iletişim kanalı: olay sorumlusu. Tahmin değil, doğrulanmış gerçek paylaşılır.', en: 'One decision-maker and one channel: the incident lead. Share verified facts, not guesses.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '13 · İLK BİR SAAT', '13 · THE FIRST HOUR'), L(lang, 'Sınırla, zarar verme, delili koru', 'Contain, do no harm, preserve evidence'), C.pink, t);

    /* saat çubuğu */
    const prog = po(t, .02, .80), trackX = 48, trackW = 864;
    s += rect(trackX, 126, trackW, 10, { r: 5, fill: 'rgba(245,247,255,.1)' })
      + rect(trackX, 126, Math.max(10, trackW * prog), 10, { r: 5, fill: rgba(C.pink, .82) });
    for (let k = 0; k < 5; k++) {
      const x = trackX + trackW * k / 4;
      s += txt(x, 117, k === 4 ? L(lang, '60 dk', '60 min') : String(k * 15), { mono: true, size: 9.6, fill: C.dim, anchor: k === 0 ? 'start' : k === 4 ? 'end' : 'middle' });
    }
    s += circ(trackX + trackW * prog, 131, 7, { fill: C.ink, stroke: C.pink, sw: 2.5 });

    const cards = [
      { color: C.pink, icon: 'stop', kick: L(lang, '0–10 dk', '0–10 min'), tr: 'SINIRLA', en: 'CONTAIN',
        subTr: 'Yayılmayı durdur', subEn: 'Stop the spread',
        bullets: lang === 'tr'
          ? ['Cihazı ağdan ayır,', 'hesabı kilitle.', 'Kapatma: bellek kaybolur.']
          : ['Take the device off the', 'network, lock the account.', 'Don’t power off: memory', 'is lost.'],
        at: .12 },
      { color: C.amber, icon: 'shield', kick: L(lang, '10–30 dk', '10–30 min'), tr: 'ZARAR VERME', en: 'DO NO HARM',
        subTr: 'Süreci ve kanıtı koru', subEn: 'Protect process and evidence',
        bullets: lang === 'tr'
          ? ['Biyolojik süreci durdurma.', 'Yedeklerin üzerine yazma.', 'Kanıtı silme.']
          : ['Don’t stop the biological', 'process or overwrite backups.', 'Don’t delete evidence.'],
        at: .36 },
      { color: C.turq, icon: 'file', kick: L(lang, '30–60 dk', '30–60 min'), tr: 'DELİLİ KORU', en: 'PRESERVE EVIDENCE',
        subTr: 'Kim, ne zaman, ne gördü?', subEn: 'Who saw what, and when?',
        bullets: lang === 'tr'
          ? ['Ekran görüntüsü ve log al.', 'Zaman çizelgesi tut: kim,', 'ne zaman, ne gördü?']
          : ['Capture screenshots and logs.', 'Keep a timeline: who, when,', 'what did they see?'],
        at: .58 }
    ];
    cards.forEach((c, i) => {
      const a = po(t, c.at, c.at + .12), x = 48 + i * 296, y = 162;
      let body = rect(0, 0, 272, 224, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: rgba(c.color, .4), sw: 1.2 })
        + `<rect x="16" y="0" width="240" height="4" rx="2" fill="${c.color}"/>`
        + kick(16, 32, c.kick, c.color)
        + iconC(c.icon, 238, 34, 26, c.color, { sw: 2 })
        + txt(16, 74, L(lang, c.tr, c.en), { size: L(lang, 21, 19), w: 800 })
        + txt(16, 94, L(lang, c.subEn, c.subTr), { size: 11.5, fill: C.soft, w: 500 })
        + line(16, 108, 256, 108, { stroke: 'rgba(245,247,255,.12)', sw: 1 });
      c.bullets.forEach((b, k) => {
        body += txt(16, 134 + k * 22, (k === 0 ? '• ' : '') + b, { size: 13, fill: k === 0 ? C.ink : C.soft, w: k === 0 ? 600 : 500 });
      });
      s += at(x + (1 - a) * 12, y + (1 - a) * 10, body, { op: a });
    });

    s += foot(t, .80, .90, L(lang, 'Sıra önemli: önce sınırla, sonra incele. Kanıtı kendi ekibiniz bozmasın.', 'Sequence matters: contain first, investigate second. Let your own team not destroy the evidence.'), C.pink, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 14 · OT bölgeleri (OT mimarisi) ---------- */
const otZones = {
  dur: 15000,
  title: ['Süreci koru, veriyi dışarı al', 'Protect the process, export the data'],
  caption: ['OT ağında önce süreç gelir; dört bölge arasında veri tek yönlü çıkar, komut içeri girmez.',
    'In OT the process comes first; data flows out one way between four zones, commands do not enter.'],
  steps: [
    { at: 0, tr: 'OT ağında önce süreç gelir: cihaz durursa numune ve veri de durur.', en: 'In the OT network the process comes first: if the instrument stops, sample and data stop too.' },
    { at: .14, tr: 'Dört bölge: süreç, kontrol, DMZ ve kurumsal ağ. Her sınırın ayrı kuralı vardır.', en: 'Four zones: process, control, DMZ and enterprise. Each boundary has its own rule.' },
    { at: .36, tr: 'Süreç tarafında yalnız gereken komut ve yerel erişim; genel BT kuralı buraya doğrudan uygulanmaz.', en: 'On the process side: only necessary commands and local access; general IT rules do not apply directly.' },
    { at: .58, tr: 'DMZ’de tek yönlü ağ geçidi ya da veri diyotu: veri dışarı çıkar, dışarıdan komut içeri girmez.', en: 'In the DMZ a one-way gateway or data diode: data goes out, no command comes in.' },
    { at: .78, tr: 'Kurumsal ağ LIMS, e-posta ve buluttur; oradaki bir sorun sürece komut olarak geçemez.', en: 'The enterprise zone is LIMS, email and cloud; a problem there cannot cross into the process as a command.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '14 · OT MİMARİSİ', '14 · OT ARCHITECTURE'), L(lang, 'Süreci koru, veriyi dışarı al', 'Protect the process, export the data'), C.turq, t);
    const zones = [
      { w: 204, x: 48, color: C.green, icon: 'flask', kick: L(lang, '01 · SÜREÇ', '01 · PROCESS'), title: L(lang, 'Süreç', 'Process'),
        sub: lang === 'tr' ? ['Fiziksel cihaz, sensör,', 'dizileyici'] : ['Physical device, sensor,', 'sequencer'], tag: L(lang, 'DURMAMALI', 'MUST NOT STOP') },
      { w: 190, x: 268, color: C.turq, icon: 'chip', kick: L(lang, '02 · KONTROL', '02 · CONTROL'), title: L(lang, 'Kontrol', 'Control'),
        sub: lang === 'tr' ? ['PLC, HMI, yerel', 'kontrol bilgisayarı'] : ['PLC, HMI, local', 'control computer'], tag: L(lang, 'YEREL ERİŞİM', 'LOCAL ACCESS') },
      { w: 176, x: 474, color: C.violet, icon: 'lock', kick: '03 · DMZ', title: 'DMZ',
        sub: lang === 'tr' ? ['Tek yönlü ağ geçidi,', 'veri diyotu'] : ['One-way gateway,', 'data diode'], tag: L(lang, 'TEK YÖN', 'ONE WAY') },
      { w: 246, x: 666, color: C.amber, icon: 'cloud', kick: L(lang, '04 · KURUMSAL', '04 · ENTERPRISE'), title: L(lang, 'Kurumsal', 'Enterprise'),
        sub: lang === 'tr' ? ['LIMS, e-posta, bulut,', 'ofis bilgisayarları'] : ['LIMS, email, cloud,', 'office computers'], tag: L(lang, 'STANDART BT', 'STANDARD IT') }
    ];
    zones.forEach((z, i) => {
      const a = po(t, .10 + i * .07, .24 + i * .07);
      const body = rect(0, 0, z.w, 178, { r: 16, fill: 'rgba(12,20,58,.86)', stroke: rgba(z.color, .45), sw: 1.2 })
        + `<rect x="16" y="0" width="${z.w - 32}" height="4" rx="2" fill="${z.color}"/>`
        + kick(16, 28, z.kick, z.color)
        + iconC(z.icon, z.w - 34, 58, 32, z.color, { sw: 2 })
        + txt(16, 82, z.title, { size: 20, w: 800 })
        + txt(16, 106, z.sub[0], { size: 11.8, fill: C.soft, w: 500 })
        + txt(16, 122, z.sub[1], { size: 11.8, fill: C.soft, w: 500 })
        + line(16, 136, z.w - 16, 136, { stroke: 'rgba(245,247,255,.12)', sw: 1 })
        + pill(16, 146, z.tag, z.color, { size: 9.5, h: 24, mono: true });
      s += at(z.x + (1 - a) * 12, 186 + (1 - a) * 10, body, { op: a });
    });

    /* veri akışı: tek yönlü dışarı */
    const pf = po(t, .44, .64);
    s += kick(48, 144, L(lang, 'VERİ TEK YÖNLÜ ÇIKAR', 'DATA FLOWS OUT ONE WAY'), C.turq, { op: po(t, .44, .54) });
    s += arrow(48, 160, 912, 160, pf, { stroke: C.turq, sw: 2.4, head: 12 });
    if (pf > .2) {
      for (let k = 0; k < 4; k++) {
        const x = 48 + ((t * .7 + k * .25) % 1) * 864;
        s += circ(x, 160, 3.2, { fill: C.turq, op: pf * .85 });
      }
    }

    /* komut: kapalı */
    s += kick(48, 402, L(lang, 'KOMUT İÇERİ GİRMEZ', 'COMMANDS DO NOT ENTER'), C.pink, { op: po(t, .66, .76) });
    s += arrow(912, 394, 606, 394, po(t, .68, .82), { stroke: C.pink, sw: 2.2, head: 10 });
    s += at(586, 394, mark(0, 0, 'x', C.pink, 13), { op: po(t, .78, .86), scale: .8 + .2 * po(t, .78, .86) });

    s += foot(t, .82, .92, L(lang, 'Her bölge bir sınır: süreç kesintisiz, veri dışarıya tek yönlü.', 'Every zone is a boundary: the process stays up, data only flows out.'), C.turq, { y: 446, h: 42 });
    return s;
  }
};

/* ---------- 15 · Bir sonucun yolculuğu (veri) ---------- */
const sonucYolculugu = {
  dur: 15000,
  title: ['Bir sonucun yolculuğu', 'The journey of a result'],
  caption: ['Bir sonuç tek adımda doğmaz: numuneden yayına altı istasyon ve her birinde bir kayıt vardır.',
    'A result is not born in one step: six stations from sample to publication, each with its own record.'],
  steps: [
    { at: 0, tr: 'Bir sonuç tek adımda doğmaz: numuneden yayına altı istasyon vardır.', en: 'A result is not born in one step: there are six stations from sample to publication.' },
    { at: .14, tr: 'Numune ve cihaz: etiket, kalibrasyon, bakım ve ayar kaydı.', en: 'Sample and instrument: label, calibration, service and setting records.' },
    { at: .32, tr: 'Edinim bilgisayarı ve LIMS: yerel hesap, aktarım ve ayar değişikliği izi.', en: 'Acquisition PC and LIMS: local account, transfer log and setting-change trail.' },
    { at: .52, tr: 'Analiz ve yayın: ham dosya salt okunur, betik sürümlü, şekil denetimli.', en: 'Analysis and publication: raw file read-only, script versioned, figure audited.' },
    { at: .76, tr: 'Her istasyonda soru aynı: bu veriye kim dokundu, ne zaman, neden?', en: 'At every station the question is the same: who touched this data, when and why?' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '15 · VERİ HATTI', '15 · DATA PIPELINE'), L(lang, 'Bir sonucun yolculuğu', 'The journey of a result'), C.green, t);
    const stations = [
      { color: C.green, icon: 'flask', tr: ['Numune'], en: ['Sample'], ntr: ['etiket · zincir', 'soğuk zincir'], nen: ['label · chain', 'cold chain'] },
      { color: C.turq, icon: 'chip', tr: ['Cihaz'], en: ['Instrument'], ntr: ['kalibrasyon', 'bakım kaydı'], nen: ['calibration', 'service record'] },
      { color: C.violet, icon: 'disk', tr: ['Edinim', 'bilgisayarı'], en: ['Acquisition', 'PC'], ntr: ['yerel hesap', 'aktarım izi'], nen: ['local account', 'transfer log'] },
      { color: C.amber, icon: 'db', tr: ['LIMS', '& defter'], en: ['LIMS &', 'notebook'], ntr: ['ayar değişikliği', 'kim, ne zaman'], nen: ['setting change', 'who, when'] },
      { color: C.pink, icon: 'search', tr: ['Analiz'], en: ['Analysis'], ntr: ['betik sürümü', 'ham: salt okunur'], nen: ['script version', 'raw: read-only'] },
      { color: C.blue, icon: 'share', tr: ['Yayın'], en: ['Publication'], ntr: ['şekil denetimi', 'sürüm ve onay'], nen: ['figure audit', 'version and sign-off'] }
    ];
    const prog = cl((t - .04) / .66);
    s += kick(64, 120, L(lang, 'KAYIT ZİNCİRİ', 'CHAIN OF RECORD'), C.green, { op: po(t, .02, .10) });
    s += rect(64, 130, 832, 6, { r: 3, fill: 'rgba(245,247,255,.1)' })
      + rect(64, 130, Math.max(8, 832 * prog), 6, { r: 3, fill: rgba(C.green, .85) });

    stations.forEach((st, i) => {
      const x = 64 + i * 140, y = 156, w = 132, h = 220;
      const a = po(t, .02 + i * .10, .14 + i * .10);
      if (a <= 0) return;
      const a0 = .04 + i * .115;
      const active = i === 5 ? po(t, .62, .68) : po(t, a0, a0 + .04) * (1 - po(t, a0 + .07, a0 + .11));
      const lines = L(lang, st.tr, st.en), notes = L(lang, st.ntr, st.nen);
      let body = '';
      if (active > .01) body += rect(-4, -4, w + 8, h + 8, { r: 20, fill: 'rgba(245,247,255,0)', stroke: rgba(st.color, .26 * active), sw: 6 });
      body += rect(0, 0, w, h, { r: 16, fill: 'rgba(245,247,255,.055)', stroke: rgba(st.color, .34 + .45 * active), sw: 1.2 + 1.2 * active })
        + txt(14, 26, `0${i + 1}`, { mono: true, size: 11.5, fill: st.color, w: 600, ls: 1.2 })
        + circ(66, 62, 24, { fill: rgba(st.color, .13), stroke: rgba(st.color, .45), sw: 1.1 })
        + iconC(st.icon, 66, 62, 27, st.color, { sw: 2 })
        + txt(66, lines.length > 1 ? 108 : 116, lines[0], { size: 14.8, w: 800, anchor: 'middle' })
        + (lines[1] ? txt(66, 126, lines[1], { size: 14.8, w: 800, anchor: 'middle' }) : '')
        + line(16, 142, w - 16, 142, { stroke: 'rgba(245,247,255,.12)', sw: 1 })
        + txt(66, 164, notes[0], { size: 10.6, fill: C.soft, w: 500, anchor: 'middle' })
        + txt(66, 180, notes[1], { size: 10.6, fill: C.soft, w: 500, anchor: 'middle' });
      /* istasyonlar arası küçük ok */
      if (i < 5) body += `<path d="M${w + 1} ${h / 2 - 8} l6 8 l-6 8" fill="none" stroke="${rgba(stations[i + 1].color, .7)}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += at(x, y + (1 - a) * 12, body, { op: a });
    });

    s += foot(t, .78, .90, L(lang, 'Her istasyonda aynı soru: bu veriye kim dokundu, ne zaman, neden?', 'At every station the same question: who touched this data, when and why?'), C.green, { y: 440, h: 42 });
    return s;
  }
};

export default { csfCekirdek, ilkSaat, otZones, sonucYolculugu };
