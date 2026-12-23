/* Uygulayıcı modüller için sahneler: içeriden risk, veri paylaşımı, ham dosya, yapay zekâ doğrulaması. */
import {
  C, txt, multi, rect, circ, line, drawLine, drawPath, arrow, at, icon, iconC, pill, badge, mark,
  head, foot, kick, po, pi, pulse, cl, f, rgba
} from './engine.js';

const L = (lang, tr, en) => lang === 'tr' ? tr : en;

/* ---------- 08 · İçeriden gelen risk (hırsızlık) ---------- */
const icTehdit = {
  dur: 14000,
  title: ['Şüphe değil, süreç', 'Suspicion no; process'],
  caption: ['İçeriden risk bir kişilik kusuru değil, erişim ve süreç sorusudur; sinyal soruşturma başlatır.',
    'Insider risk is a question of access and process, not character; a signal starts an inquiry.'],
  steps: [
    { at: 0, tr: 'İçeriden risk bir kişilik kusuru değil, erişim ve süreç sorusudur.', en: 'Insider risk is a question of access and process, not character.' },
    { at: .12, tr: 'Sinyal tek başına kanıt değildir: mesai dışı toplu indirme, beklenmedik dış paylaşım, ayrılış öncesi erişim.', en: 'A signal is not proof: off-hours bulk download, unexpected external share, access before leaving.' },
    { at: .34, tr: 'Süreç dört şeyi kurar: en az yetki, görev ayrılığı, kayıt ve ayrılış kontrolü.', en: 'The process sets four things: least privilege, separation of duties, logging and exit control.' },
    { at: .56, tr: 'Aynı işi iki kişi yapar, kritik işlem çift onay ister; istisnanın sahibi ve bitiş tarihi olur.', en: 'Two people handle the same task, critical steps need two approvals; every exception has an owner and end date.' },
    { at: .78, tr: 'Ayrılan kişide kart, hesap, fiziksel anahtar ve numune erişimi aynı gün kapanır.', en: 'When someone leaves, card, account, physical key and sample access close the same day.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '08 · İÇERİDEN GELEN RİSK', '08 · INSIDER RISK'), L(lang, 'Şüphe değil, süreç', 'Suspicion no; process'), C.amber, t);

    /* sol: sinyaller */
    const pL = po(t, .04, .14);
    const signals = [
      ['clock', 'Mesai dışı toplu indirme', 'Off-hours bulk download'],
      ['share', 'Beklenmedik dış paylaşım', 'Unexpected external share'],
      ['key', 'Ayrılış öncesi geniş erişim', 'Broad access before leaving'],
      ['user', 'Başkasının kartıyla giriş', 'Entry with someone else’s card']
    ];
    let left = rect(0, 0, 384, 294, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: 'rgba(245,247,255,.16)', sw: 1.2 })
      + kick(18, 30, L(lang, 'SİNYAL Mİ, KANIT MI?', 'SIGNAL OR PROOF?'), C.amber);
    signals.forEach((g, i) => {
      const a = po(t, .12 + i * .05, .22 + i * .05), y = 46 + i * 56;
      left += at(16, y, rect(0, 0, 352, 46, { r: 12, fill: rgba(C.amber, .07), stroke: rgba(C.amber, .28), sw: 1 })
        + iconC(g[0], 24, 23, 19, C.amber, { sw: 2 })
        + txt(44, 28, L(lang, g[1], g[2]), { size: 13, w: 600 })
        + pill(272, 12, L(lang, 'SİNYAL', 'SIGNAL'), C.amber, { size: 9.5, h: 22, w: 68, mono: true }), { op: a });
    });
    left += txt(18, 280, L(lang, 'Sinyal soruşturma başlatır; kararı süreç verir.', 'A signal starts an inquiry; the process decides.'), { size: 11.8, fill: C.dim, w: 500 });
    s += at(48 + (1 - pL) * 10, 132, left, { op: pL });

    /* sağ: süreç */
    const pR = po(t, .06, .16);
    const rows = [
      [C.violet, 'key', 'En az yetki', 'Least privilege', 'Yalnız iş için gereken erişim', 'Only the access the job needs'],
      [C.turq, 'users', 'Görev ayrılığı', 'Separation of duties', 'İstemek, onaylamak, uygulamak ayrı kişiler', 'Request, approval and action are split'],
      [C.green, 'eye', 'Görünürlük ve kayıt', 'Visibility and logging', 'Kim, ne zaman, ne indirdi?', 'Who downloaded what, and when?'],
      [C.amber, 'stop', 'Ayrılış kontrolü', 'Exit checklist', 'Kart, hesap, anahtar, numune aynı gün', 'Card, account, key, sample: same day']
    ];
    let right = rect(0, 0, 460, 294, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: 'rgba(245,247,255,.16)', sw: 1.2 })
      + kick(18, 30, L(lang, 'SÜREÇ NE YAPAR?', 'WHAT DOES THE PROCESS DO?'), C.turq);
    rows.forEach((r, i) => {
      const a = po(t, .34 + i * .06, .45 + i * .06), y = 44 + i * 56;
      right += at(16, y, rect(0, 0, 428, 48, { r: 12, fill: rgba(r[0], .09), stroke: rgba(r[0], .32), sw: 1 })
        + `<rect x="0" y="9" width="4" height="30" rx="2" fill="${r[0]}"/>`
        + iconC(r[1], 28, 24, 20, r[0], { sw: 2 })
        + txt(48, 22, L(lang, r[2], r[3]), { size: 14.5, w: 800 })
        + txt(48, 39, L(lang, r[4], r[5]), { size: 11.8, fill: C.soft, w: 500 }), { op: a });
    });
    s += at(452 + (1 - pR) * 10, 132, right, { op: pR });

    s += foot(t, .78, .88, L(lang, 'Her erişimin sahibi, bitiş tarihi ve kaydı olsun.', 'Every access grant has an owner, an end date and a log.'), C.amber, { y: 448, h: 42 });
    return s;
  }
};

/* ---------- 07 · Veri paylaşımı (iş birliği) ---------- */
const veriPaylasimi = {
  dur: 15000,
  title: ['Dosya göndermek değildir', 'Not the same as sending a file'],
  caption: ['Veri paylaşımı bir dosya eki değil, sınırları yazılı bir aktarımdır.',
    'Data sharing is not an attachment; it is a transfer with written boundaries.'],
  steps: [
    { at: 0, tr: 'Veri paylaşımı bir dosya eki değil, sınırları yazılı bir aktarımdır.', en: 'Data sharing is not an attachment; it is a transfer with written boundaries.' },
    { at: .12, tr: 'Ne, kime, neden, ne kadar süre ve hangi haklarla? Beş sorusu yanıtlanmadan veri çıkmaz.', en: 'What, to whom, why, for how long and with what rights? No data leaves before these five are answered.' },
    { at: .34, tr: 'Önce sınıflandır: kişisel veri, yayınlanmamış sonuç, ticari sır.', en: 'Classify first: personal data, unpublished results, trade secrets.' },
    { at: .54, tr: 'Anlaşma; amaç, kapsam, saklama süresi, geri dönüş ve yayın hakkını yazar.', en: 'The agreement states purpose, scope, retention, return and publication rights.' },
    { at: .74, tr: 'Aktarım kayıtlı ve şifreli kanaldan olur; süre bitince veri silinir ve bu yazılır.', en: 'Transfer runs over a logged, encrypted channel; when the term ends the data is deleted and recorded.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '07 · VERİ PAYLAŞIMI', '07 · DATA SHARING'), L(lang, 'Dosya göndermek değildir', 'Not the same as sending a file'), C.violet, t);

    const p1 = po(t, .05, .15), p2 = po(t, .10, .20), p3 = po(t, .15, .25);
    const side = (x, color, iconName, kicker, title, sub) => rect(0, 0, 206, 104, { r: 16, fill: 'rgba(245,247,255,.055)', stroke: rgba(color, .4), sw: 1.2 })
      + kick(16, 26, kicker, color)
      + iconC(iconName, 174, 48, 28, color, { sw: 2 })
      + txt(16, 60, title, { size: 19, w: 800 })
      + txt(16, 84, sub, { size: 12, fill: C.soft, w: 500 });
    s += at(48 + (1 - p1) * 12, 132, side(0, C.turq, 'flask', L(lang, 'SİZ', 'YOUR LAB'), L(lang, 'Numune · veri', 'Sample · data'), L(lang, 'kaynak laboratuvar', 'source laboratory')), { op: p1 });

    const pg = po(t, .14, .26);
    const gate = rect(0, 0, 300, 124, { r: 18, fill: rgba(C.violet, .12), stroke: rgba(C.violet, .55), sw: 1.5 })
      + iconC('file', 38, 34, 24, C.violet, { sw: 2 })
      + txt(60, 39, L(lang, 'VERİ PAYLAŞIM ANLAŞMASI', 'DATA SHARING AGREEMENT'), { size: 14, w: 800 })
      + line(18, 58, 282, 58, { stroke: 'rgba(245,247,255,.12)', sw: 1 })
      + txt(18, 82, L(lang, 'amaç · kapsam · süre · haklar', 'purpose · scope · term · rights'), { size: 12.6, fill: C.soft, w: 500 })
      + txt(18, 104, L(lang, 'imza ve sorumlu kişi', 'signature and responsible person'), { size: 12.6, fill: C.soft, w: 500 });
    s += at(312 + (1 - pg) * 12, 122, gate, { op: pg });
    s += arrow(258, 184, 308, 184, po(t, .08, .18), { stroke: rgba(C.violet, .8), sw: 2.4, head: 9 });
    s += arrow(616, 184, 698, 184, po(t, .18, .28), { stroke: rgba(C.violet, .8), sw: 2.4, head: 9 });

    s += at(702 + (1 - p3) * 12, 132, side(0, C.amber, 'users', L(lang, 'ORTAK', 'PARTNER'), L(lang, 'Soruşturma · analiz', 'Research · analysis'), L(lang, 'alıcı kurum', 'receiving institution')), { op: p3 });

    /* anlaşmadan geçen veri paketi */
    const token = po(t, .04, .34);
    const tx = token < .5 ? 260 + token * 2 * 56 : 614 + (token - .5) * 2 * 82;
    s += at(tx, 168, rect(0, 0, 44, 24, { r: 12, fill: rgba(C.turq, .22), stroke: rgba(C.turq, .7), sw: 1.2 })
      + txt(22, 16, L(lang, 'veri', 'data'), { size: 10, mono: true, w: 600, anchor: 'middle', fill: C.ink }), { op: t < .08 || t > .36 ? 0 : 1 });

    /* beş soru */
    const qs = [
      [C.violet, '01', 'Ne?', 'What?', ['veri türü', 've sınıfı'], ['data type', 'and class']],
      [C.turq, '02', 'Kime?', 'To whom?', ['kurum, kişi', 'ülke'], ['institution,', 'person, country']],
      [C.green, '03', 'Neden?', 'Why?', ['amaç ve', 'kapsam'], ['purpose and', 'scope']],
      [C.amber, '04', 'Ne kadar?', 'How long?', ['saklama ve', 'silme'], ['retention and', 'deletion']],
      [C.pink, '05', 'Hangi hakla?', 'What rights?', ['yayın, fikri', 'mülkiyet'], ['publication, IP', 'rights']]
    ];
    qs.forEach((q, i) => {
      const a = po(t, .34 + i * .06, .46 + i * .06), x = 48 + i * 172;
      const body = rect(0, 0, 160, 108, { r: 15, fill: 'rgba(245,247,255,.055)', stroke: rgba(q[0], .36), sw: 1.1 })
        + txt(16, 26, q[1], { mono: true, size: 11, fill: q[0], w: 500, ls: 1.2 })
        + iconC(i === 4 ? 'share' : i === 1 ? 'users' : i === 2 ? 'search' : i === 3 ? 'clock' : 'file', 130, 24, 18, q[0], { sw: 1.9 })
        + txt(16, 56, L(lang, q[2], q[3]), { size: 16.5, w: 800 })
        + multi(16, 80, L(lang, q[4], q[5]), { size: 11.4, fill: C.soft, w: 500, lh: 16 });
      s += at(x + (1 - a) * 10, 268 + (1 - a) * 6, body, { op: a });
    });

    s += foot(t, .76, .88, L(lang, 'Paylaşım anlaşması imzadan sonra değil, veri gitmeden önce yazılır.', 'The agreement is written before the data leaves, not after it has gone.'), C.violet, { y: 420, h: 44 });
    return s;
  }
};

/* ---------- 09 · Ham dosya kanıttır (bütünlük) ---------- */
const hamDosya = {
  dur: 14000,
  title: ['Ham dosya kanıttır', 'The raw file is evidence'],
  caption: ['Ham dosya kanıttır: üzerinde değil, kopyasında çalışılır.',
    'The raw file is evidence: work happens on a copy, not on the original.'],
  steps: [
    { at: 0, tr: 'Ham dosya kanıttır: üzerinde değil, kopyasında çalışılır.', en: 'The raw file is evidence: work happens on a copy, not on the original.' },
    { at: .14, tr: 'Alındığı anda parmak izi (SHA-256) alınır ve dosya salt okunur yapılır.', en: 'On arrival its fingerprint (SHA-256) is taken and the file is made read-only.' },
    { at: .34, tr: 'Analiz için ayrı bir çalışma kopyası açılır; ham dosyaya yazılmaz.', en: 'A separate working copy is opened for analysis; nothing is written to the raw file.' },
    { at: .54, tr: 'Şekil, özet ve yayın yalnız kopyadan üretilir; her adımda sürüm ve tarih yazılır.', en: 'Figures, summaries and papers come only from the copy; every step carries a version and date.' },
    { at: .76, tr: 'Ham dosyayı düzenlemek ya da üzerine yazmak kanıtı tümüyle bitirir.', en: 'Editing or overwriting the raw file destroys the evidence entirely.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '09 · VERİ BÜTÜNLÜĞÜ', '09 · DATA INTEGRITY'), L(lang, 'Ham dosya kanıttır', 'The raw file is evidence'), C.turq, t);

    const a1 = po(t, .02, .12), a2 = po(t, .30, .42), a3 = po(t, .48, .58);
    const card = (x, y, w, color, reveal, kicker, iconName, name, meta) => at(x + (1 - reveal) * 10, y, rect(0, 0, w, 178, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: rgba(color, .42), sw: 1.2 })
      + `<rect x="18" y="0" width="${w - 36}" height="4" rx="2" fill="${color}"/>`
      + kick(18, 32, kicker, color)
      + iconC(iconName, 44, 82, 30, color, { sw: 2 })
      + txt(66, 78, name, { size: 13, w: 700, mono: true })
      + txt(66, 98, meta, { size: 11.2, fill: C.soft, w: 500 }), { op: reveal });

    s += card(48, 134, 240, C.turq, a1, L(lang, '01 · HAM DOSYA', '01 · RAW FILE'), 'file', 'raw_data.csv', L(lang, '2019-04-12 · 2,4 GB', '2019-04-12 · 2.4 GB'));
    const p1 = po(t, .16, .28);
    s += at(64, 134 + 122, pill(0, 0, 'SHA-256 · 9f2c…a1', C.turq, { size: 10.4, h: 24, w: 196, mono: true }) + pill(0, 30, L(lang, 'SALT OKUNUR', 'READ-ONLY'), C.amber, { size: 10, h: 24, w: 196, mono: true }), { op: p1 });

    s += arrow(292, 224, 352, 224, po(t, .26, .36), { stroke: rgba(C.turq, .85), sw: 2.4, head: 9 });

    s += card(364, 134, 222, C.violet, a2, L(lang, '02 · ÇALIŞMA KOPYASI', '02 · WORKING COPY'), 'disk', 'analysis_copy.csv', L(lang, 'sürüm 1 · çalışma burada', 'version 1 · work happens here'));
    s += arrow(592, 224, 652, 224, po(t, .42, .52), { stroke: rgba(C.violet, .85), sw: 2.4, head: 9 });

    s += card(664, 134, 248, C.green, a3, L(lang, '03 · ÇIKTI', '03 · OUTPUT'), 'file', L(lang, 'şekil · özet · tablo', 'figure · summary · table'), L(lang, 'sürüm + tarih + imza', 'version + date + sign-off'));

    /* iki şerit: kanıt zinciri ve kanıtı bitiren hamle */
    const g1 = po(t, .58, .70), g2 = po(t, .78, .90);
    s += at(48 + (1 - g1) * 10, 332, rect(0, 0, 424, 72, { r: 15, fill: rgba(C.turq, .09), stroke: rgba(C.turq, .36), sw: 1.1 })
      + iconC('shield', 34, 36, 26, C.turq, { sw: 2 })
      + txt(58, 30, L(lang, 'Kanıt zinciri', 'Chain of evidence'), { size: 15, w: 800 })
      + txt(58, 52, L(lang, 'ham → hash → salt okunur → kopya → sürüm', 'raw → hash → read-only → copy → version'), { size: 12, fill: C.soft, w: 500 }), { op: g1 });
    s += at(488 + (1 - g2) * 10, 332, rect(0, 0, 424, 72, { r: 15, fill: rgba(C.pink, .09), stroke: rgba(C.pink, .38), sw: 1.1 })
      + iconC('alert', 34, 36, 24, C.pink, { sw: 2 })
      + txt(58, 30, L(lang, 'Kanıtı bitiren hamle', 'What destroys the evidence'), { size: 15, w: 800 })
      + txt(58, 52, L(lang, 'ham dosyayı düzenlemek ya da üzerine yazmak', 'editing or overwriting the raw file'), { size: 12, fill: C.soft, w: 500 }), { op: g2 });

    s += foot(t, .84, .94, L(lang, 'Özet ve görsel ham dosyadan tek yönlü türetilir; asla geri yazılmaz.', 'Summaries and figures derive one way from the raw file; never written back.'), C.turq, { y: 438, h: 40 });
    return s;
  }
};

/* ---------- 11 · Yapay zekâ çıktısını doğrulamak (yz) ---------- */
const yzDogrulama = {
  dur: 15000,
  title: ['İnandırıcı yanlış', 'A confident falsehood'],
  caption: ['Akıcı ve emin görünen bir yapay zekâ yanıtı doğru olmayabilir; üç şeyi doğrulayın.',
    'A fluent, confident AI answer may still be wrong; verify three things.'],
  steps: [
    { at: 0, tr: 'Bir yapay zekâ yanıtı akıcı, ayrıntılı ve emin görünebilir; bu onu doğru yapmaz.', en: 'An AI answer can be fluent, detailed and confident; that does not make it true.' },
    { at: .14, tr: 'Üç şeyi doğrula: kaynak gerçekten var mı, sayı özgün veriyle uyuşuyor mu, yöntem ve bağlam doğru mu?', en: 'Verify three things: does the source exist, does the number match the raw data, is the method and context right?' },
    { at: .38, tr: 'Kaynak uydurma olabilir: yazar, dergi, DOI ve yıl gerçekten var mı diye bakın.', en: 'A citation may be invented: check whether author, journal, DOI and year really exist.' },
    { at: .58, tr: 'Sayıyı özgün veri setiyle ya da birincil kaynakla karşılaştırın.', en: 'Compare the number with the raw dataset or the primary source.' },
    { at: .76, tr: 'Karar üçten biri: doğru, yanlış ya da doğrulanamadı. Doğrulanamadı yayına girmez.', en: 'Verdict is one of three: true, false or unverified. Unverified does not go into a publication.' }
  ],
  draw(t, lang) {
    let s = head(L(lang, '11 · YAPAY ZEKÂ ÇIKTISI', '11 · AI OUTPUT'), L(lang, 'İnandırıcı yanlış', 'A confident falsehood'), C.amber, t);

    /* sol: yanıt kartı */
    const pA = po(t, .02, .12);
    const checked = t >= .44;
    const quote = lang === 'tr'
      ? ['“Kaya ve Demir (2021) çalışması', 'bu yöntemin %95 güvenle', 'doğrulandığını gösteriyor.”']
      : ['“Kaya and Demir (2021) show', 'that this method is validated', 'with 95% confidence.”'];
    const cardA = rect(0, 0, 404, 266, { r: 18, fill: 'rgba(245,247,255,.055)', stroke: 'rgba(245,247,255,.16)', sw: 1.2 })
      + `<rect x="18" y="0" width="368" height="4" rx="2" fill="${C.amber}"/>`
      + kick(18, 34, L(lang, 'YAPAY ZEKÂ YANITI', 'AI ANSWER'), C.amber)
      + pill(268, 16, L(lang, 'EMİN GÖRÜNÜYOR', 'CONFIDENT TONE'), C.amber, { size: 9.3, h: 22, w: 118, mono: true })
      + multi(20, 84, quote, { size: 18.5, w: 700, lh: 31 })
      + line(20, 190, 384, 190, { stroke: 'rgba(245,247,255,.12)', sw: 1 })
      + txt(20, 216, lang === 'tr' ? 'Kaya & Demir (2021) · J. Lab. Data · DOI 10.1000/xyz123' : 'Kaya & Demir (2021) · J. Lab. Data · DOI 10.1000/xyz123', { mono: true, size: 10.4, fill: C.soft });
    const chip = checked
      ? pill(20, 228, L(lang, 'DOI BULUNAMADI · KAYNAK UYDURMA', 'DOI NOT FOUND · FABRICATED SOURCE'), C.pink, { size: 9.8, h: 26, w: 260, mono: true })
      : pill(20, 228, L(lang, 'kaynak doğrulanıyor…', 'checking the source…'), C.dim, { size: 9.8, h: 26, w: 200, mono: true });
    s += at(48 + (1 - pA) * 10, 130, cardA + chip, { op: pA });

    /* sağ: üç doğrulama + karar */
    const rows = [
      [C.turq, 'search', ['Kaynağı ara', 'Check the source'], ['Yazar, dergi, DOI ve yıl gerçekten var mı?', 'Do author, journal, DOI and year really exist?'], .14],
      [C.violet, 'db', ['Sayıyı karşılaştır', 'Compare the number'], ['Özgün veri seti ve birincil kaynakla uyuşuyor mu?', 'Does it match the raw dataset and primary source?'], .32],
      [C.green, 'file', ['Yöntemi oku', 'Read the method'], ['Bağlam, örneklem ve sınırlar doğru mu?', 'Are context, sample and limits right?'], .50]
    ];
    rows.forEach((r, i) => {
      const a = po(t, r[4], r[4] + .10), y = 130 + i * 74;
      const body = rect(0, 0, 428, 64, { r: 15, fill: 'rgba(245,247,255,.055)', stroke: rgba(r[0], .36), sw: 1.1 })
        + `<rect x="0" y="12" width="4" height="40" rx="2" fill="${r[0]}"/>`
        + iconC(r[1], 34, 32, 24, r[0], { sw: 2 })
        + txt(58, 26, L(lang, r[2][0], r[2][1]), { size: 15.5, w: 800 })
        + txt(58, 46, L(lang, r[3][0], r[3][1]), { size: 11.8, fill: C.soft, w: 500 });
      s += at(484 + (1 - a) * 12, y, body, { op: a });
    });
    const verdicts = [
      [C.green, 'check', ['DOĞRU', 'TRUE'], .64],
      [C.pink, 'x', ['YANLIŞ', 'FALSE'], .70],
      [C.amber, 'alert', ['DOĞRULANAMADI', 'UNVERIFIED'], .76]
    ];
    const vp = po(t, .62, .72);
    s += at(484, 356, txt(0, 18, L(lang, 'KARAR', 'VERDICT'), { mono: true, size: 11, fill: C.dim, w: 500, ls: 1.2 }), { op: vp });
    verdicts.forEach((v, i) => {
      const a = po(t, v[3], v[3] + .07), w = [104, 104, 160][i], x = [72, 186, 300][i];
      s += at(484 + x - 72, 382, rect(0, 0, w, 36, { r: 18, fill: rgba(v[0], .12), stroke: rgba(v[0], .55), sw: 1.2 })
        + iconC(v[1], 22, 18, 15, v[0], { sw: 2.2 })
        + txt(38, 23, L(lang, v[2][0], v[2][1]), { size: 11, mono: true, w: 600, fill: C.ink }), { op: a });
    });

    s += foot(t, .82, .92, L(lang, 'Emin görünen dil kanıt değildir; imzayı atan sorumludur.', 'A confident tone is not proof; whoever signs remains accountable.'), C.amber, { y: 448, h: 42 });
    return s;
  }
};

export default { icTehdit, veriPaylasimi, hamDosya, yzDogrulama };
