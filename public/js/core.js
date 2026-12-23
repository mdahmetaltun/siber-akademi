/* Core: language, storage, routing, DOM and chart helpers */
(function(){
  const S = {};
  window.APP = S;

  /* ---------- storage ---------- */
  /* Giriş yapan kullanıcının ilerlemesi uid'ye göre ayrı anahtarlarda tutulur.
     Dil ve tema cihaz genelidir. */
  S.uid = '';
  try { S.uid = localStorage.getItem('cbs.uid') || ''; } catch(e){}
  const DEVICE = { lang: 1, theme: 1 };
  const storeKey = k => DEVICE[k] ? 'cbs.' + k : 'cbs.' + (S.uid ? 'u.' + S.uid + '.' : '') + k;
  S.load = function(key, fallback){
    try { const v = localStorage.getItem(storeKey(key)); return v ? JSON.parse(v) : fallback; }
    catch(e){ return fallback; }
  };
  S.save = function(key, val){
    try { localStorage.setItem(storeKey(key), JSON.stringify(val)); } catch(e){}
  };

  /* ---------- language ---------- */
  S.lang = S.load('lang', 'tr');
  window.L = () => S.lang;
  /* T(["tr","en"]) or T("tr","en") */
  window.T = function(a, b){
    if (Array.isArray(a)) return S.lang === 'tr' ? a[0] : a[1];
    if (a && typeof a === 'object') return S.lang === 'tr' ? a.tr : a.en;
    return S.lang === 'tr' ? a : b;
  };
  S.setLang = function(l){
    S.lang = l; S.save('lang', l);
    document.documentElement.lang = l;
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langBtn === l));
    S.renderNav(); S.route();
  };

  /* ---------- DOM helpers ---------- */
  window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.$ = (sel, root) => (root || document).querySelector(sel);
  window.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  S.copy = function(text, btn){
    const done = () => { if (btn){ const o = btn.innerHTML; btn.innerHTML = T('Kopyalandı ✓','Copied ✓'); setTimeout(() => btn.innerHTML = o, 1600); } };
    try {
      navigator.clipboard.writeText(text).then(done).catch(() => S.copyFallback(text, done));
    } catch(e){ S.copyFallback(text, done); }
  };
  S.copyFallback = function(text, done){
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch(e){}
    ta.remove();
  };

  /* ---------- maturity scale ---------- */
  S.SCALE = [
    {v:0, tr:'0 · Yok', en:'0 · None', dtr:'Uygulama yok ya da bilinmiyor', den:'No practice, or unknown'},
    {v:1, tr:'1 · Başlangıç', en:'1 · Initial', dtr:'Plansız, kişiye bağlı; yazılı değil', den:'Ad hoc, person-dependent; not written'},
    {v:2, tr:'2 · Kısmi', en:'2 · Partial', dtr:'Bazı sistemlerde; onaylı prosedür yok', den:'On some systems; no approved procedure'},
    {v:3, tr:'3 · Tanımlı', en:'3 · Defined', dtr:'Yazılı, onaylı, tutarlı uygulanıyor', den:'Documented, approved, applied consistently'},
    {v:4, tr:'4 · Yönetilen', en:'4 · Managed', dtr:'Ölçülüyor, gözden geçiriliyor, iyileştiriliyor', den:'Measured, reviewed and improved'}
  ];
  S.scaleColor = function(v){
    if (v == null || isNaN(v)) return 'var(--na)';
    const stops = ['#D9136A','#FF8A4C','#FFB627','#19C9B8','#087F72'];
    return stops[Math.max(0, Math.min(4, Math.round(v)))];
  };

  /* ---------- charts ---------- */
  S.radar = function(series, labels, opts){
    opts = opts || {};
    const W = opts.size || 360, cx = W/2, cy = W/2 + 6, R = W/2 - 58, n = labels.length, max = 4;
    const pt = (i, v) => { const a = -Math.PI/2 + i * 2*Math.PI/n; return [cx + Math.cos(a) * R * v/max, cy + Math.sin(a) * R * v/max]; };
    let g = '';
    for (let lv = 1; lv <= max; lv++){
      const ring = labels.map((_, i) => pt(i, lv).join(',')).join(' ');
      g += `<polygon points="${ring}" fill="none" stroke="var(--line)" stroke-width="1"/>`;
      const p = pt(0, lv); g += `<text x="${p[0]+4}" y="${p[1]+3}" class="ax-num">${lv}</text>`;
    }
    labels.forEach((l, i) => {
      const e = pt(i, max); g += `<line x1="${cx}" y1="${cy}" x2="${e[0]}" y2="${e[1]}" stroke="var(--line)"/>`;
      const t = pt(i, max + 0.62); const anchor = Math.abs(t[0]-cx) < 8 ? 'middle' : (t[0] > cx ? 'start' : 'end');
      g += `<text x="${t[0]}" y="${t[1]+4}" text-anchor="${anchor}" class="ax-lab">${esc(l)}</text>`;
    });
    series.forEach(s => {
      const poly = s.values.map((v, i) => pt(i, v || 0).join(',')).join(' ');
      g += `<polygon points="${poly}" fill="${s.fill || 'none'}" stroke="${s.color}" stroke-width="2.5" ${s.dash ? 'stroke-dasharray="6 5"' : ''}/>`;
      if (!s.dash) s.values.forEach((v, i) => { const p = pt(i, v || 0); g += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${s.color}"/>`; });
    });
    return `<svg viewBox="0 0 ${W} ${W+12}" class="radar" role="img" aria-label="${esc(opts.label || 'radar')}">${g}</svg>`;
  };

  /* ---------- routing ---------- */
  S.views = {};
  S.view = function(name, fn){ S.views[name] = fn; };
  S.route = function(){
    const h = (location.hash || '#home').slice(1) || 'home';
    let name = h, arg = null;
    const m = h.match(/^(sunum|arac)-(.+)$/);
    if (m && !S.views[h]){ name = m[1]; arg = m[2]; }
    const fn = S.views[name] || S.views.home;
    const main = $('#view');
    main.innerHTML = '';
    fn(main, arg);
    $$('nav.main a').forEach(a => {
      const t = a.getAttribute('href').slice(1);
      a.classList.toggle('on', t === name || (name === 'sunum' && t === 'sunumlar') || (name === 'arac' && t === 'araclar') || (name === 'rapor' && t === 'degerlendirme'));
    });
    if (!S._noScroll) window.scrollTo(0, 0);
    S._noScroll = false;
  };
  S.NAV = [
    ['home', ['Ana sayfa','Home']],
    ['degerlendirme', ['Laboratuvar değerlendirmesi','Lab assessment']],
    ['sunumlar', ['Sunumlar','Presentations']],
    ['araclar', ['Araçlar','Tools']],
    ['csf', ['NIST CSF 2.0','NIST CSF 2.0']],
    ['test', ['Bilgi testi','Quiz']],
    ['sozluk', ['Sözlük','Glossary']]
  ];
  S.renderNav = function(){
    $('nav.main').innerHTML = S.NAV.map(([k, l]) => `<a href="#${k}">${esc(T(l))}</a>`).join('');
    $('#foot').innerHTML = T(
      'Siber Biyogüvenlik Akademi. İçerik eğitim amaçlıdır; resmi bir NIST değerlendirmesi ya da hukuki görüş değildir.',
      'Cyberbiosecurity Academy. Content is for education; it is not an official NIST assessment or legal advice.');
  };

  window.addEventListener('hashchange', () => S.route());
  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = S.lang;
    $$('[data-lang-btn]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.langBtn === S.lang);
      b.addEventListener('click', () => S.setLang(b.dataset.langBtn));
    });
    $('#menu-btn').addEventListener('click', () => document.body.classList.toggle('menu-open'));
    $('nav.main').addEventListener('click', () => document.body.classList.remove('menu-open'));
    S.renderNav(); S.route();
  });
})();
