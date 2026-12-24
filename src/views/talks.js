import { richText } from '../text.js';
import { S, T, $, esc, t, lang, sessions, extras, others, talk, who, deck, cover, original, isSummary, alternatives } from '../kit.js';

const tile = x => {
  const img = cover(x);
  return `<a class="talk ${x.pending ? 'pending' : ''}" href="#sunum-${x.id}">${img ? `<img src="${img}" alt="" loading="lazy" width="640" height="360">` : `<span class="noimg">${T('Hazırlanıyor','In preparation')}</span>`}<strong>${esc(x.title[lang()])}</strong><span>${esc(who(x))}${x.when ? `, ${esc(t(x.when))}` : ''}</span>${isSummary(x) ? `<em>${T('Özet slaytlar','Summary slides')}</em>` : ''}</a>`;
};

S.view('sunumlar', main => {
  const group = (title, list) => `<section class="shelf"><header class="sec-head"><h2 data-rise>${title}</h2></header><div class="gallery">${list.map(tile).join('')}</div></section>`;
  main.innerHTML = `<header class="dash"><div><h1 data-split>${T('Sunumlar','Talks')}</h1><p>${T('Her sunum tarayıcıda izlenir. Ok tuşlarıyla ilerleyin, F ile tam ekran açın.','Every talk plays in the browser. Use the arrow keys, press F for full screen.')}</p></div></header>
    ${group(T('Çorum, 2–3 Kasım 2026','Çorum, 2–3 November 2026'), others().filter(x => x.place === 'corum'))}
    ${group(T('Sivas, 16 Kasım 2026','Sivas, 16 November 2026'), sessions().filter(x => x.day === 1))}
    ${group(T('Sivas, 17 Kasım 2026','Sivas, 17 November 2026'), sessions().filter(x => x.day === 2))}
    ${group(T('Ankara, 2–3 Aralık 2026','Ankara, 2–3 December 2026'), others().filter(x => x.place === 'ankara'))}
    ${group(T('Ek sunumlar','Supplementary talks'), extras())}`;
});

extras().concat(sessions(), others()).forEach(x => S.view('sunum-' + x.id, main => show(main, x.id)));

/* Sunumla aynı konudaki ders metinleri */
const moduleFor = x => window.COURSE.concat(window.EXPERT).find(m => m.id === ({ oltalama: 'korunma', 'corum-csf': 'csf', 'corum-helixlab': 'csf', 'corum-altyapi': 'mimari', 'ankara-mevzuat': 'mevzuat', 'ankara-aciklar': 'oncelik', politika: 'sop' }[x.id] || x.id));
const lessonsFor = x => window.LESSONS[moduleFor(x)?.id] || [];

function show(main, id){
  const x = talk(id), k = lang();
  const list = [sessions(), extras(), others()].find(l => l.some(s => s.id === id));
  const i = list.findIndex(s => s.id === id), prev = list[i - 1], next = list[i + 1];
  const src = deck(x);
  main.innerHTML = `<header class="talk-head"><a href="#sunumlar">${T('Tüm sunumlar','All talks')}</a><h1 data-split>${esc(x.title[k])}</h1><p><b>${esc(who(x))}</b></p><p>${esc(x.lead[k])}</p></header>
    ${src ? `<div class="deck"><iframe src="${src}" title="${esc(x.title[k])}" allowfullscreen></iframe></div><p class="deck-actions"><button type="button" class="btn solid" id="full">${T('Tam ekran sun','Present full screen')}</button>
      ${alternatives(x).map(([d, l]) => `<button type="button" class="btn" data-deck="${d}">${esc(t(l))}</button>`).join('')}${isSummary(x) && !original(x) ? `<span>${T('Konuşmacının sunumundan hazırlanan özet.','A summary prepared from the speaker’s talk.')}</span>` : ''}${!isSummary(x) && !Array.isArray(x.full) && (x.en ? !k : k) ? `<span>${x.en ? 'Slaytlar İngilizcedir.' : 'These slides are in Turkish.'}</span>` : ''}</p>`
      : `<p class="empty">${T('Bu oturumun slaytları henüz hazır değil.','The slides for this session are not ready yet.')}</p>`}
    ${lessonsFor(x).length ? `<section class="notes-list"><h2>${T('Bu konudaki ders metni','The lesson on this topic')}</h2><p>${T('Sunumdan ve belirtilen kaynaklardan geliştirilmiş eğitim metnidir; konuşmacının kendi metni değildir.','A course text developed from the talk and the sources given; it is not the speaker’s own text.')} <a href="#egitim-${moduleFor(x).id}">${T('Uygulamalarıyla modülde aç','Open in the module, with exercises')}</a></p>${lessonsFor(x).map((l, n) => `<details ${n ? '' : 'open'}><summary>${esc(l[k])}</summary><div class="lesson-text">${richText(l[2 + k])}</div></details>`).join('')}</section>` : x.points.length ? `<ol class="points">${x.points.map(p => `<li data-rise><h3>${esc(p[k])}</h3><p>${esc(p[2 + k])}</p></li>`).join('')}</ol>` : ''}
    ${x.ask ? `<blockquote data-rise>${esc(x.ask[k])}</blockquote>` : ''}
    <nav class="pager">${prev ? `<a href="#sunum-${prev.id}"><small>${T('Önceki','Previous')}</small>${esc(prev.title[k])}</a>` : '<span></span>'}${next ? `<a href="#sunum-${next.id}"><small>${T('Sonraki','Next')}</small>${esc(next.title[k])}</a>` : '<span></span>'}</nav>`;
  const frame = $('iframe', main);
  if (frame) $('#full', main).onclick = () => { Promise.resolve(frame.requestFullscreen?.()).catch(() => {}); frame.focus(); };
  main.querySelectorAll('[data-deck]').forEach(b => { b.onclick = () => {
    /* Düğme, açık olan sunumla yer değiştirir. */
    const was = frame.getAttribute('src').split('/')[1], label = b.textContent;
    frame.src = `sunumlar/${b.dataset.deck}/index.html`; b.dataset.deck = was; b.textContent = b.dataset.back || T('Önceki slaytlara dön','Back to the previous slides'); b.dataset.back = label; frame.focus();
  }; });
}

S.view('hakkinda', main => {
  main.innerHTML = `<header class="dash"><div><h1 data-split>${T('Hakkında','About')}</h1></div></header><section class="prose">
    <p>${T('Siber Biyogüvenlik Akademi, laboratuvar siber biyogüvenliği için hazırlanmış açık bir eğitim portalıdır. İçerik, 16–17 Kasım 2026’da Sivas’ta düzenlenen iki günlük çalıştayın sunumlarından ve belirtilen kaynaklardan geliştirilmiştir. İçerik sorumlusu Prof. Dr. Ahmet Altun’dur.','The Cyberbiosecurity Academy is an open education portal for laboratory cyberbiosecurity. The content was developed from the talks at a two-day workshop held in Sivas on 16–17 November 2026 and from the sources cited. The content lead is Prof. Dr. Ahmet Altun.')}</p>
    <h2>${T('İçerik','Content')}</h2><p>${T('Konuşmacıların asıl slaytları görüntü olarak aktarıldı; hakları kendilerine aittir. Özet slaytlar bu sunumlardan uyarlandı. Çeviriler, ek sunumlar ve sınav soruları ilk sürümdür; geri bildiriminize açıktır. Değerlendirme aracı NIST CSF 2.0 alt kategorilerini kullanır. 0–4 ölçeği bu portala aittir, NIST’in değildir.','The speakers’ original slides are shown as images; the rights remain with them. Summary slides were adapted from these talks. Translations, supplementary talks and quiz questions are a first edition, open to your feedback. The assessment uses NIST CSF 2.0 subcategories. The 0–4 scale is this portal’s own, not NIST’s.')}</p>
    <h2>${T('Gizlilik','Privacy')}</h2><p>${T('İlerlemeniz ve yanıtlarınız kendi tarayıcınızda saklanır. Ad ve e-postanız Google Firebase’de tutulur; belge kaydı ve istatistik yalnız onayınızla oluşturulur.','Your progress and answers are stored in your own browser. Your name and email are held by Google Firebase; certificate records and statistics are created only with your consent.')} <a href="#gizlilik">${T('Gizlilik metninin tamamı','Full privacy notice')}</a></p></section>`;
});
