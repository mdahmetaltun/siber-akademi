/* NIST CSF 2.0 laboratory assessment: engine, wizard and report */
(function(){
  const S = window.APP;
  const FNS = ['GV','ID','PR','DE','RS','RC'];
  const PERSONAL_HI = ['PR.DS-01','PR.DS-02','RS.CO-02','GV.OC-03'];

  /* ================= ENGINE (pure) ================= */
  const E = {};
  window.ENGINE = E;

  E.blank = () => ({
    meta:{lab:'', assessor:'', date:new Date().toISOString().slice(0,10)},
    profile:{clients:true, personal:false, instruments:true, ai:true, devsw:false},
    mode:'quick', evRule:true, answers:{}, overrides:{}, started:false
  });

  E.activeQuestions = function(st){
    return window.QUESTIONS.filter(q =>
      (st.mode === 'full' || q.core) && (!q.when || st.profile[q.when]));
  };

  E.effective = function(st, a){
    if (!a || a.v === undefined || a.v === null) return null;
    if (a.v === 'na') return 'na';
    return (st.evRule && a.v >= 2 && !a.ev) ? 1 : a.v;
  };

  E.targetFor = function(st, c){
    let t = 2;
    if (c.star) t = 3;
    if (c.cat === 'GV.SC' && !st.profile.clients) t = 2;
    if (st.profile.personal && PERSONAL_HI.includes(c.id)) t = 3;
    return t;
  };

  E.compute = function(st){
    const active = E.activeQuestions(st);
    const activeIds = new Set(active.map(q => q.id));
    const bySub = {};
    window.CSF.forEach(c => bySub[c.id] = {vals:[], qs:[], naOnly:true, anyActive:false});
    window.QUESTIONS.forEach(q => {
      const isActive = activeIds.has(q.id);
      q.sub.forEach(s => {
        const b = bySub[s]; if (!b) return;
        if (!isActive) return;
        b.anyActive = true; b.qs.push(q.id);
        const ev = E.effective(st, st.answers[q.id]);
        if (ev === null) { b.naOnly = false; return; }
        if (ev === 'na') return;
        b.naOnly = false; b.vals.push(ev);
      });
    });
    // profile exclusions: a subcategory reachable only through excluded questions is N/A
    const excludedOnly = {};
    window.CSF.forEach(c => {
      const qs = window.QUESTIONS.filter(q => q.sub.includes(c.id));
      excludedOnly[c.id] = qs.length > 0 && qs.every(q => q.when && !st.profile[q.when]);
    });
    const subs = window.CSF.map(c => {
      const b = bySub[c.id], ov = st.overrides[c.id] || {};
      let cur = b.vals.length ? b.vals.reduce((x, y) => x + y, 0) / b.vals.length : null;
      let status = 'scored';
      if (excludedOnly[c.id]) { cur = null; status = 'na'; }
      else if (b.anyActive && b.naOnly && b.qs.some(id => (st.answers[id] || {}).v === 'na')) { cur = null; status = 'na'; }
      else if (cur === null) status = 'open';
      if (ov.c !== undefined && ov.c !== '') {
        if (ov.c === 'na') { cur = null; status = 'na'; } else { cur = +ov.c; status = 'scored'; }
      }
      const tgt = (ov.t !== undefined && ov.t !== '') ? +ov.t : E.targetFor(st, c);
      const gap = status === 'scored' ? Math.max(0, tgt - cur) : null;
      let pri = null;
      if (gap !== null && gap > 0) {
        if ((gap >= 2 && c.star) || gap >= 3) pri = 'high';
        else if (gap >= 2 || (gap >= 1 && c.star)) pri = 'med';
        else pri = 'low';
      }
      return {id:c.id, fn:c.fn, cat:c.cat, star:c.star, cur, tgt, gap, pri, status, qs:b.qs, overridden: ov.c !== undefined && ov.c !== ''};
    });
    const avg = arr => arr.length ? arr.reduce((x, y) => x + y, 0) / arr.length : null;
    const scored = subs.filter(s => s.status === 'scored');
    const fn = {};
    FNS.forEach(f => {
      const ss = scored.filter(s => s.fn === f);
      const all = subs.filter(s => s.fn === f && s.status !== 'na');
      fn[f] = {cur:avg(ss.map(s => s.cur)), tgt:avg(ss.map(s => s.tgt)), gap2:ss.filter(s => s.gap >= 2).length, n:ss.length, total:all.length};
    });
    const cats = {};
    window.CSF.forEach(c => { if (!cats[c.cat]) cats[c.cat] = {fn:c.fn, en:c.catEn, tr:c.catTr}; });
    Object.keys(cats).forEach(k => {
      const ss = scored.filter(s => s.cat === k);
      cats[k].cur = avg(ss.map(s => s.cur)); cats[k].tgt = avg(ss.map(s => s.tgt)); cats[k].n = ss.length;
      cats[k].gap2 = ss.filter(s => s.gap >= 2).length;
    });
    const overall = avg(scored.map(s => s.cur)), overallT = avg(scored.map(s => s.tgt));
    const dist = [0,0,0,0,0]; scored.forEach(s => dist[Math.min(4, Math.round(s.cur))]++);
    // actions from questions
    const priRank = {high:3, med:2, low:1};
    const actions = [];
    active.forEach(q => {
      const a = st.answers[q.id]; if (!a || a.v === undefined || a.v === 'na') return;
      const related = subs.filter(s => q.sub.includes(s.id) && s.pri);
      if (!related.length) return;
      const best = related.reduce((m, s) => priRank[s.pri] > priRank[m] ? s.pri : m, 'low');
      const gapMax = Math.max(...related.map(s => s.gap));
      actions.push({q, pri:best, subs:related.map(s => s.id), gap:gapMax, star:related.some(s => s.star)});
    });
    actions.sort((x, y) => priRank[y.pri] - priRank[x.pri] || y.gap - x.gap || (y.star - x.star));
    const answered = active.filter(q => st.answers[q.id] && st.answers[q.id].v !== undefined).length;
    let tier = null;
    if (overall !== null) tier = overall < 1 ? 1 : overall < 2 ? 2 : overall < 3 ? 3 : 4;
    return {subs, fn, cats, overall, overallT, dist, actions, tier,
      counts:{scored:scored.length, open:subs.filter(s => s.status === 'open').length, na:subs.filter(s => s.status === 'na').length,
        gap2:scored.filter(s => s.gap >= 2).length, high:subs.filter(s => s.pri === 'high').length,
        answered, active:active.length}};
  };

  E.snapshot = function(st, R, name){
    const subs = {}; R.subs.forEach(s => { if (s.status === 'scored') subs[s.id] = [+s.cur.toFixed(2), s.tgt]; });
    const fn = {}; FNS.forEach(f => fn[f] = R.fn[f].cur === null ? null : +R.fn[f].cur.toFixed(2));
    return {name, date:new Date().toISOString().slice(0,10), lab:st.meta.lab, overall:R.overall === null ? null : +R.overall.toFixed(2), gap2:R.counts.gap2, fn, subs};
  };

  /* ================= STATE ================= */
  S.assess = S.load('assess', null) || E.blank();
  const save = () => S.save('assess', S.assess);
  const fmt = v => v === null || v === undefined || isNaN(v) ? '–' : (+v).toFixed(2).replace('.', L() === 'tr' ? ',' : '.');
  const fnName = f => T(window.FN[f]);
  const csf = id => window.CSF.find(c => c.id === id);

  /* ================= WIZARD ================= */
  S.view('degerlendirme', function(main){
    const st = S.assess;
    if (!st.started) return renderSetup(main);
    renderQuestion(main);
  });

  function renderSetup(main){
    const st = S.assess;
    const qs = window.QUESTIONS;
    const nQuick = qs.filter(q => q.core).length, nFull = qs.length;
    main.innerHTML = `
    <section class="page-head"><div class="wrap">
      <div class="kicker">${T('NIST CSF 2.0 · 106 alt kategori','NIST CSF 2.0 · 106 subcategories')}</div>
      <h1>${T('Laboratuvar siber biyogüvenlik değerlendirmesi','Laboratory cyberbiosecurity assessment')}</h1>
      <p class="lead">${T('Sorulara laboratuvarınızın bugünkü durumuna göre yanıt verin. Her yanıt, NIST CSF 2.0 çerçevesindeki ilgili alt kategorilere 0–4 arası bir uygulama düzeyi olarak yerleşir. Sonunda mevcut profil, hedef profil, açık analizi, öncelikler ve 90 gün / 6 ay / 12 ay eylem planı oluşur.','Answer each question for your laboratory as it is today. Every answer is placed in the related NIST CSF 2.0 subcategories as a 0–4 implementation level. At the end you get a current profile, target profile, gap analysis, priorities and a 90-day / 6-month / 12-month action plan.')}</p>
    </div></section>
    <section><div class="wrap setup">
      <div class="card">
        <h2>${T('1. Laboratuvar bilgileri','1. Laboratory details')}</h2>
        <div class="form-grid">
          <label>${T('Laboratuvar / birim adı','Laboratory / unit name')}<input id="m-lab" value="${esc(st.meta.lab)}" placeholder="${T('ör. Moleküler Biyoloji Laboratuvarı','e.g. Molecular Biology Laboratory')}"></label>
          <label>${T('Değerlendiren','Assessor')}<input id="m-assessor" value="${esc(st.meta.assessor)}"></label>
          <label>${T('Tarih','Date')}<input id="m-date" type="date" value="${esc(st.meta.date)}"></label>
        </div>
        <p class="note">${T('Bilgiler yalnız bu tarayıcıda saklanır; hiçbir sunucuya gönderilmez. Parola, IP adresi ya da seri numarası yazmayın.','Data stay in this browser only and are never sent to a server. Do not enter passwords, IP addresses or serial numbers.')}</p>
      </div>
      <div class="card">
        <h2>${T('2. Laboratuvar profili','2. Laboratory profile')}</h2>
        <p class="sub">${T('Profil, hangi soruların sorulacağını ve hedef düzeyleri belirler.','The profile decides which questions apply and sets target levels.')}</p>
        <div class="toggles">
          ${window.PROFILE_FIELDS.map(f => `
            <div class="toggle-row"><span>${esc(T(f.q))}</span>
              <div class="seg" role="group">
                <button type="button" data-prof="${f.k}" data-v="1" aria-pressed="${!!st.profile[f.k]}">${T('Evet','Yes')}</button>
                <button type="button" data-prof="${f.k}" data-v="0" aria-pressed="${!st.profile[f.k]}">${T('Hayır','No')}</button>
              </div></div>`).join('')}
        </div>
      </div>
      <div class="card">
        <h2>${T('3. Kapsam','3. Scope')}</h2>
        <div class="mode-pick">
          <button type="button" class="mode ${st.mode === 'quick' ? 'on' : ''}" data-mode="quick">
            <b>${T('Hızlı tarama','Quick scan')}</b><span>${nQuick} ${T('soru · yaklaşık 10 dakika · öncelikli alanlar','questions · about 10 minutes · priority areas')}</span></button>
          <button type="button" class="mode ${st.mode === 'full' ? 'on' : ''}" data-mode="full">
            <b>${T('Tam değerlendirme','Full assessment')}</b><span>${nFull} ${T('soru · yaklaşık 25 dakika · 106 alt kategorinin tamamı','questions · about 25 minutes · all 106 subcategories')}</span></button>
        </div>
        <label class="check"><input type="checkbox" id="ev-rule" ${st.evRule ? 'checked' : ''}>
          <span>${T('Kanıt kuralını uygula: yazılı kanıtı (belge, kayıt, ekran görüntüsü) olmayan bir uygulama en fazla 1 puan alır. Proje yöntemidir; önerilir.','Apply the evidence rule: a practice without a written record (document, log, screenshot) scores at most 1. This is the project method and is recommended.')}</span></label>
      </div>
      <div class="actions-row">
        <button class="btn primary big" id="start">${Object.keys(st.answers).length ? T('Kaldığım yerden devam et','Continue where I left off') : T('Değerlendirmeyi başlat','Start the assessment')} →</button>
        ${Object.keys(st.answers).length ? `<a class="btn" href="#rapor">${T('Mevcut raporu gör','See current report')}</a><button class="btn ghost" id="reset">${T('Sıfırla','Reset')}</button>` : `<button class="btn ghost" id="demo">${T('Örnek veriyle dene','Try with sample data')}</button>`}
      </div>
      <details class="card method"><summary>${T('Yöntem: puanlar nasıl hesaplanır?','Method: how are scores calculated?')}</summary>
        <div class="method-body">
          <ol>
            <li>${T('Her sorunun beş seçeneği 0–4 uygulama ölçeğine karşılık gelir.','Each question has five options matching the 0–4 implementation scale.')}</li>
            <li>${T('Bir soru bir ya da daha fazla NIST CSF 2.0 alt kategorisine bağlıdır. Alt kategori puanı, ona bağlı yanıtların ortalamasıdır.','Each question is linked to one or more NIST CSF 2.0 subcategories. A subcategory score is the mean of the answers linked to it.')}</li>
            <li>${T('Hedef: çoğu alt kategori için 2; tedarik zinciri, erişim, veri koruma, yedekleme ve olay müdahalesindeki 31 odak alt kategori (★) için 3. Profile göre ayarlanır ve raporda değiştirilebilir.','Target: 2 for most subcategories; 3 for the 31 focus subcategories (★) in supply chain, access, data protection, backup and incident response. Adjusted by profile and editable in the report.')}</li>
            <li>${T('Açık = hedef − mevcut. Öncelik: odak alt kategoride açık ≥ 2 ya da herhangi bir açık ≥ 3 → yüksek (ilk 90 gün); açık ≥ 2 ya da odakta açık ≥ 1 → orta (6 ay); diğerleri → düşük (12 ay).','Gap = target − current. Priority: gap ≥ 2 on a focus subcategory or any gap ≥ 3 → high (first 90 days); gap ≥ 2, or gap ≥ 1 on a focus subcategory → medium (6 months); others → low (12 months).')}</li>
          </ol>
          <p class="note">${T('0–4 ölçeği bu projenin kanıta dayalı uygulama ölçeğidir; NIST CSF 2.0 alt kategoriler için bir puan ölçeği tanımlamaz. Sonuçlar resmî bir NIST derecelendirmesi değildir. Kaynak: NIST CSWP 29 (2024), doi:10.6028/NIST.CSWP.29.','The 0–4 scale is this project\'s evidence-based implementation scale; NIST CSF 2.0 defines no scoring scale for subcategories. Results are not an official NIST rating. Source: NIST CSWP 29 (2024), doi:10.6028/NIST.CSWP.29.')}</p>
        </div>
      </details>
    </div></section>`;
    const st2 = S.assess;
    const syncMeta = () => { st2.meta.lab = $('#m-lab').value.trim(); st2.meta.assessor = $('#m-assessor').value.trim(); st2.meta.date = $('#m-date').value; save(); };
    ['#m-lab','#m-assessor','#m-date'].forEach(id => $(id).addEventListener('input', syncMeta));
    $$('[data-prof]').forEach(b => b.addEventListener('click', () => {
      st2.profile[b.dataset.prof] = b.dataset.v === '1'; save();
      $$(`[data-prof="${b.dataset.prof}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
    $$('[data-mode]').forEach(b => b.addEventListener('click', () => {
      st2.mode = b.dataset.mode; save(); $$('[data-mode]').forEach(x => x.classList.toggle('on', x === b));
    }));
    $('#ev-rule').addEventListener('change', e => { st2.evRule = e.target.checked; save(); });
    $('#start').addEventListener('click', () => {
      syncMeta(); st2.started = true;
      const qs = E.activeQuestions(st2); const firstOpen = qs.findIndex(q => !st2.answers[q.id]);
      st2.pos = firstOpen < 0 ? 0 : firstOpen; save(); S.route();
    });
    const r = $('#reset'); if (r) r.addEventListener('click', () => confirmBox(T('Tüm yanıtlar silinsin mi? Kayıtlı anlık görüntüler korunur.','Delete all answers? Saved snapshots are kept.'), () => { S.assess = E.blank(); save(); S.route(); }));
    const d = $('#demo'); if (d) d.addEventListener('click', () => { loadDemo(); location.hash = '#rapor'; });
  }

  function loadDemo(){
    const st = E.blank();
    st.meta.lab = T('Örnek araştırma laboratuvarı','Sample research laboratory');
    st.mode = 'full'; st.started = true; st.profile = {clients:true, personal:true, instruments:true, ai:true, devsw:false};
    // illustrative answers: a typical laboratory with informal practice (not real data)
    const pattern = {GV:[1,0,1,0,1,1], ID:[1,1,0,2,1], PR:[2,1,1,2,0,1,2], DE:[1,0,1,0], RS:[0,1,0,1], RC:[1,0,1]};
    window.QUESTIONS.forEach((q, i) => {
      const arr = pattern[q.fn]; const v = arr[i % arr.length];
      st.answers[q.id] = {v, ev: v >= 2 && i % 3 === 0};
    });
    st.demo = true; S.assess = st; save();
  }

  function renderQuestion(main){
    const st = S.assess;
    const qs = E.activeQuestions(st);
    if (st.pos === undefined || st.pos >= qs.length) st.pos = 0;
    const q = qs[st.pos];
    const a = st.answers[q.id] || {};
    const done = qs.filter(x => st.answers[x.id] && st.answers[x.id].v !== undefined).length;
    const pct = Math.round(done / qs.length * 100);
    const R = E.compute(st);
    const fnIdx = FNS.map(f => ({f, first:qs.findIndex(x => x.fn === f), n:qs.filter(x => x.fn === f).length, d:qs.filter(x => x.fn === f && st.answers[x.id]).length})).filter(x => x.first >= 0);
    main.innerHTML = `
    <section class="wiz"><div class="wrap wiz-grid">
      <div>
        <div class="wiz-top">
          <a href="#degerlendirme" id="back-setup" class="link">← ${T('Profil ve kapsam','Profile and scope')}</a>
          <span class="count">${T('Soru','Question')} ${st.pos + 1} / ${qs.length} · ${pct}% ${T('tamamlandı','complete')}</span>
        </div>
        <div class="progress"><i style="width:${pct}%"></i></div>
        <div class="fn-tabs">${fnIdx.map(x => `<button type="button" data-jump="${x.first}" class="fn-tab ${q.fn === x.f ? 'on' : ''}"><b>${x.f}</b> ${esc(fnName(x.f))} <small>${x.d}/${x.n}</small></button>`).join('')}</div>
        <article class="qcard">
          <div class="qmeta"><span class="fnbadge fn-${q.fn}">${q.fn} · ${esc(fnName(q.fn))}</span>
            ${q.sub.map(s => { const c = csf(s); return `<span class="subtag" title="${esc(T(c))}">${s}${c.star ? ' ★' : ''}</span>`; }).join('')}
          </div>
          <h2 class="qtext">${esc(T(q.q))}</h2>
          <p class="who">${T('Kime sorulur:','Ask:')} ${esc(T(q.who))}</p>
          <div class="opts" role="radiogroup">
            ${q.o.map((o, i) => `<button type="button" role="radio" aria-checked="${a.v === i}" class="opt ${a.v === i ? 'on' : ''}" data-v="${i}">
               <span class="lvl" style="background:${S.scaleColor(i)}">${i}</span><span class="otxt">${esc(T(o))}</span><kbd>${i}</kbd></button>`).join('')}
            ${q.na ? `<button type="button" role="radio" aria-checked="${a.v === 'na'}" class="opt na ${a.v === 'na' ? 'on' : ''}" data-v="na"><span class="lvl">—</span><span class="otxt">${T('Laboratuvarımız için geçerli değil','Not applicable to our laboratory')}</span></button>` : ''}
          </div>
          <div class="evidence ${typeof a.v === 'number' && a.v >= 2 ? '' : 'hidden'}">
            <label class="check"><input type="checkbox" id="ev" ${a.ev ? 'checked' : ''}>
              <span>${T('Bunu gösteren yazılı bir kanıt var (onaylı belge, kayıt, ekran görüntüsü).','There is a written record showing this (approved document, log, screenshot).')}</span></label>
            ${st.evRule ? `<p class="note warn" id="ev-note" ${a.ev ? 'hidden' : ''}>${T('Kanıt olmadan bu yanıt 1 olarak puanlanır.','Without evidence this answer is scored as 1.')}</p>` : ''}
          </div>
          <label class="notelab">${T('Not (isteğe bağlı): gözlem, kanıt belgesinin adı','Note (optional): observation, name of the evidence')}<textarea id="qnote" rows="2">${esc(a.note || '')}</textarea></label>
          <div class="qnav">
            <button class="btn" id="prev" ${st.pos === 0 ? 'disabled' : ''}>← ${T('Önceki','Previous')}</button>
            ${st.pos < qs.length - 1 ? `<button class="btn primary" id="next">${T('Sonraki','Next')} →</button>` : `<button class="btn primary" id="finish">${T('Analizi göster','Show the analysis')} →</button>`}
          </div>
        </article>
        <details class="card hint"><summary>${T('Bu soru hangi NIST CSF 2.0 maddelerini puanlıyor?','Which NIST CSF 2.0 items does this question score?')}</summary>
          ${q.sub.map(s => { const c = csf(s); return `<div class="subdef"><b>${s}${c.star ? ' ★' : ''}</b> <span class="cat">${esc(T(c.catTr, c.catEn))}</span><p>${esc(T(c))}</p><p class="off">“${esc(c.off)}” <small>(NIST CSF 2.0)</small></p></div>`; }).join('')}
        </details>
      </div>
      <aside class="wiz-side">
        <div class="card">
          <h3>${T('Anlık profil','Live profile')}</h3>
          ${S.radar([{values:FNS.map(f => R.fn[f].tgt || 0), color:'var(--ink)', dash:true},{values:FNS.map(f => R.fn[f].cur || 0), color:'var(--teal)', fill:'rgba(14,124,123,.18)'}], FNS, {size:280, label:'live profile'})}
          <div class="legend"><span><i class="sw" style="background:var(--teal)"></i>${T('Mevcut','Current')}</span><span><i class="sw dash"></i>${T('Hedef','Target')}</span></div>
          <p class="mini">${T('Klavye: 0–4 yanıt seçer, ← → gezinir.','Keyboard: 0–4 picks an answer, ← → moves.')}</p>
          <a class="btn small" href="#rapor">${T('Ara raporu aç','Open interim report')}</a>
        </div>
      </aside>
    </div></section>`;

    const setAnswer = v => {
      const cur = st.answers[q.id] || {};
      cur.v = v === 'na' ? 'na' : +v;
      st.answers[q.id] = cur; save();
      $$('.opt').forEach(o => { const on = o.dataset.v === String(v); o.classList.toggle('on', on); o.setAttribute('aria-checked', on); });
      $('.evidence').classList.toggle('hidden', !(typeof cur.v === 'number' && cur.v >= 2));
    };
    $$('.opt').forEach(o => o.addEventListener('click', () => setAnswer(o.dataset.v)));
    const ev = $('#ev'); if (ev) ev.addEventListener('change', e => {
      const cur = st.answers[q.id] || {}; cur.ev = e.target.checked; st.answers[q.id] = cur; save();
      const n = $('#ev-note'); if (n) n.hidden = e.target.checked;
    });
    $('#qnote').addEventListener('input', e => { const cur = st.answers[q.id] || {}; cur.note = e.target.value; st.answers[q.id] = cur; save(); });
    const go = d => { st.pos = Math.max(0, Math.min(qs.length - 1, st.pos + d)); save(); S._noScroll = true; S.route(); };
    $('#prev').addEventListener('click', () => go(-1));
    const nx = $('#next'); if (nx) nx.addEventListener('click', () => go(1));
    const fi = $('#finish'); if (fi) fi.addEventListener('click', () => { location.hash = '#rapor'; });
    $$('[data-jump]').forEach(b => b.addEventListener('click', () => { st.pos = +b.dataset.jump; save(); S._noScroll = true; S.route(); }));
    $('#back-setup').addEventListener('click', e => { e.preventDefault(); st.started = false; save(); S.route(); });
    const onKey = e => {
      if (!document.body.contains($('.qcard'))) { document.removeEventListener('keydown', onKey); return; }
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (/^[0-4]$/.test(e.key)) setAnswer(e.key);
      else if (e.key === 'ArrowRight' && st.pos < qs.length - 1) { document.removeEventListener('keydown', onKey); go(1); }
      else if (e.key === 'ArrowLeft' && st.pos > 0) { document.removeEventListener('keydown', onKey); go(-1); }
    };
    if (S._keyHandler) document.removeEventListener('keydown', S._keyHandler);
    S._keyHandler = onKey; document.addEventListener('keydown', onKey);
  }

  function confirmBox(msg, ok){
    const d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="actions-row"><button class="btn primary" data-ok>${T('Evet','Yes')}</button><button class="btn" data-no>${T('Vazgeç','Cancel')}</button></div></div>`;
    document.body.appendChild(d);
    d.querySelector('[data-ok]').onclick = () => { d.remove(); ok(); };
    d.querySelector('[data-no]').onclick = () => d.remove();
  }
  S.confirmBox = confirmBox;

  /* ================= REPORT ================= */
  S.view('rapor', function(main){
    const st = S.assess;
    if (!Object.keys(st.answers).length && !Object.keys(st.overrides).length) {
      main.innerHTML = `<section class="page-head"><div class="wrap"><h1>${T('Henüz yanıt yok','No answers yet')}</h1><p class="lead">${T('Rapor, değerlendirme sorularına verdiğiniz yanıtlardan oluşur.','The report is built from your answers to the assessment questions.')}</p><div class="actions-row"><a class="btn primary" href="#degerlendirme">${T('Değerlendirmeye başla','Start the assessment')}</a></div></div></section>`;
      return;
    }
    const R = E.compute(st);
    const snaps = S.load('snaps', []);
    const tierNames = {1:['Kısmi','Partial'],2:['Risk bilgili','Risk informed'],3:['Tekrarlanabilir','Repeatable'],4:['Uyarlanabilir','Adaptive']};
    const priLabel = p => T({high:['Yüksek','High'], med:['Orta','Medium'], low:['Düşük','Low']}[p]);
    const phase = {high:['Faz A · İlk 90 gün','Phase A · First 90 days'], med:['Faz B · 6 ay içinde','Phase B · Within 6 months'], low:['Faz C · 12 ay içinde','Phase C · Within 12 months']};
    const topGaps = R.subs.filter(s => s.pri).sort((a, b) => ({high:3,med:2,low:1}[b.pri] - {high:3,med:2,low:1}[a.pri]) || b.gap - a.gap || b.star - a.star).slice(0, 12);
    const catKeys = Object.keys(R.cats);

    main.innerHTML = `
    <section class="page-head report-head"><div class="wrap">
      <div class="kicker">${T('Değerlendirme raporu','Assessment report')} · NIST CSF 2.0</div>
      <h1>${esc(st.meta.lab || T('Laboratuvarım','My laboratory'))}</h1>
      <p class="lead">${esc(st.meta.date || '')}${st.meta.assessor ? ' · ' + esc(st.meta.assessor) : ''} · ${st.mode === 'full' ? T('Tam değerlendirme','Full assessment') : T('Hızlı tarama','Quick scan')} · ${R.counts.answered}/${R.counts.active} ${T('soru yanıtlandı','questions answered')}${st.evRule ? ' · ' + T('kanıt kuralı açık','evidence rule on') : ''}</p>
      ${st.demo ? `<p class="note warn">${T('Bu rapor örnek veriyle oluşturuldu; gerçek bir laboratuvarın sonucu değildir.','This report uses sample data; it is not a real laboratory\'s result.')}</p>` : ''}
      <div class="actions-row">
        <a class="btn" href="#degerlendirme" id="edit-ans">${T('Yanıtları düzenle','Edit answers')}</a>
        <button class="btn" id="snap">${T('Anlık görüntü kaydet','Save snapshot')}</button>
        <button class="btn" id="copy-md">${T('Raporu kopyala (Markdown)','Copy report (Markdown)')}</button>
        <button class="btn ghost" id="copy-json">${T('Veriyi kopyala (JSON)','Copy data (JSON)')}</button>
        <button class="btn ghost" id="import">${T('Veri içe aktar','Import data')}</button>
      </div>
    </div></section>

    <section><div class="wrap">
      <div class="kpis">
        <div class="kpi"><span>${T('Genel uygulama düzeyi','Overall implementation')}</span><b>${fmt(R.overall)}</b><small>${T('hedef','target')} ${fmt(R.overallT)} · 0–4</small></div>
        <div class="kpi"><span>${T('Açığı ≥ 2 olan alt kategori','Subcategories with gap ≥ 2')}</span><b>${R.counts.gap2}</b><small>${T('puanlanan','of')} ${R.counts.scored} ${T('alt kategori içinde','scored')}</small></div>
        <div class="kpi warn"><span>${T('Yüksek öncelik','High priority')}</span><b>${R.counts.high}</b><small>${T('ilk 90 günde ele alınmalı','for the first 90 days')}</small></div>
        <div class="kpi"><span>${T('Kapsam','Coverage')}</span><b>${R.counts.scored}<em>/106</em></b><small>${R.counts.open} ${T('yanıtsız','open')} · ${R.counts.na} ${T('geçerli değil','N/A')}</small></div>
        <div class="kpi"><span>${T('Yaklaşık CSF düzeyi (Tier)','Indicative CSF Tier')}</span><b>${R.tier ? 'Tier ' + R.tier : '–'}</b><small>${R.tier ? esc(T(tierNames[R.tier])) + ' · ' : ''}${T('resmî değil','not official')}</small></div>
      </div>
    </div></section>

    <section><div class="wrap two-col">
      <div class="card">
        <h2>${T('İşlevlere göre profil','Profile by function')}</h2>
        ${S.radar([{values:FNS.map(f => R.fn[f].tgt || 0), color:'var(--ink)', dash:true},{values:FNS.map(f => R.fn[f].cur || 0), color:'var(--teal)', fill:'rgba(14,124,123,.18)'}], FNS.map(f => f + ' ' + fnName(f)), {size:400, label:'function profile'})}
        <div class="legend"><span><i class="sw" style="background:var(--teal)"></i>${T('Mevcut profil','Current profile')}</span><span><i class="sw dash"></i>${T('Hedef profil','Target profile')}</span></div>
      </div>
      <div class="card">
        <h2>${T('İşlev tablosu','Function table')}</h2>
        <table class="tbl"><thead><tr><th>${T('İşlev','Function')}</th><th class="n">${T('Mevcut','Current')}</th><th class="n">${T('Hedef','Target')}</th><th class="n">${T('Açık','Gap')}</th><th class="n">${T('Açık ≥ 2','Gap ≥ 2')}</th></tr></thead><tbody>
        ${FNS.map(f => { const x = R.fn[f]; const g = x.cur === null ? null : x.tgt - x.cur;
          return `<tr><td><span class="fnbadge fn-${f}">${f}</span> ${esc(fnName(f))}</td><td class="n">${fmt(x.cur)}</td><td class="n">${fmt(x.tgt)}</td><td class="n"><span class="gapchip" style="--g:${g === null ? 0 : Math.min(1, g/3)}">${fmt(g)}</span></td><td class="n">${x.gap2}/${x.n}</td></tr>`; }).join('')}
        <tr class="tot"><td>${T('Genel','Overall')}</td><td class="n">${fmt(R.overall)}</td><td class="n">${fmt(R.overallT)}</td><td class="n">${fmt(R.overall === null ? null : R.overallT - R.overall)}</td><td class="n">${R.counts.gap2}/${R.counts.scored}</td></tr>
        </tbody></table>
        <h3 class="mt">${T('Düzey dağılımı','Level distribution')}</h3>
        <div class="dist">${R.dist.map((n, i) => `<div class="dcol"><i style="height:${R.counts.scored ? Math.max(3, n / R.counts.scored * 120) : 3}px;background:${S.scaleColor(i)}"></i><b>${n}</b><span>${i}</span></div>`).join('')}</div>
        <p class="mini">${T('Puanlanan alt kategorilerin mevcut düzeye göre sayısı.','Number of scored subcategories at each current level.')}</p>
      </div>
    </div></section>

    <section><div class="wrap">
      <div class="card">
        <h2>${T('22 kategori: mevcut ve hedef','22 categories: current and target')}</h2>
        <div class="catbars">${catKeys.map(k => { const c = R.cats[k];
          return `<div class="cbar"><span class="cname"><b>${k}</b> ${esc(T(c.tr, c.en))}</span>
            <span class="ctrack"><i style="width:${c.cur === null ? 0 : c.cur/4*100}%;background:${S.scaleColor(c.cur)}"></i>${c.tgt !== null ? `<em style="left:${c.tgt/4*100}%"></em>` : ''}</span>
            <span class="cval">${fmt(c.cur)} <small>/ ${fmt(c.tgt)}</small></span></div>`; }).join('')}</div>
        <p class="mini">${T('Çubuk: mevcut düzey. Dikey çizgi: hedef. Ölçek 0–4.','Bar: current level. Vertical line: target. Scale 0–4.')}</p>
      </div>
    </div></section>

    <section><div class="wrap">
      <div class="card">
        <h2>${T('106 alt kategorinin ısı haritası','Heat map of all 106 subcategories')}</h2>
        <p class="sub">${T('Bir hücreye tıklayarak tanımı, puanı ve onu belirleyen soruları görün; puanı elle düzeltebilirsiniz. Kalın çerçeve: açık ≥ 2.','Click a cell to see the definition, score and the questions behind it; you can correct the score by hand. Thick border: gap ≥ 2.')}</p>
        <div class="heat">${FNS.map(f => `<div class="hrow"><span class="hlab"><span class="fnbadge fn-${f}">${f}</span></span><div class="hcells">${R.subs.filter(s => s.fn === f).map(s =>
          `<button type="button" class="hc ${s.status} ${s.gap >= 2 ? 'g2' : ''} ${s.status === 'scored' && [0, 4].includes(Math.round(s.cur)) ? 'inv' : ''}" data-sub="${s.id}" style="background:${s.status === 'scored' ? S.scaleColor(s.cur) : ''}" title="${s.id} · ${s.status === 'scored' ? fmt(s.cur) : s.status === 'na' ? 'N/A' : '?'}">${s.id.slice(3)}${s.star ? '<sup>★</sup>' : ''}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="legend scale-legend">${S.SCALE.map(s => `<span><i class="sw" style="background:${S.scaleColor(s.v)}"></i>${esc(T(s.tr, s.en))}</span>`).join('')}<span><i class="sw" style="background:var(--na)"></i>${T('Yanıtsız / geçerli değil','Open / N/A')}</span></div>
        <div id="subdetail"></div>
      </div>
    </div></section>

    <section><div class="wrap two-col">
      <div class="card">
        <h2>${T('Öncelikli açıklar','Priority gaps')}</h2>
        ${topGaps.length ? `<ol class="gaplist">${topGaps.map(s => { const c = csf(s.id);
          return `<li><span class="pri ${s.pri}">${priLabel(s.pri)}</span> <button type="button" class="linkbtn" data-sub="${s.id}"><b>${s.id}${s.star ? ' ★' : ''}</b></button> ${esc(T(c))} <small>${fmt(s.cur)} → ${s.tgt}</small></li>`; }).join('')}</ol>` : `<p>${T('Puanlanan alt kategorilerde açık yok.','No gaps in the scored subcategories.')}</p>`}
      </div>
      <div class="card">
        <h2>${T('Önceki değerlendirmeyle karşılaştır','Compare with an earlier assessment')}</h2>
        ${snaps.length ? `<label>${T('Anlık görüntü','Snapshot')} <select id="cmp">${snaps.map((s, i) => `<option value="${i}">${esc(s.name)} · ${esc(s.date)}</option>`).join('')}</select></label><div id="cmpout"></div>`
          : `<p class="sub">${T('Henüz kayıtlı anlık görüntü yok. Bugünkü sonucu "Anlık görüntü kaydet" ile saklayın; iyileştirmelerden sonra yeniden değerlendirip ilerlemeyi burada görün.','No snapshots yet. Save today\'s result with "Save snapshot"; reassess after improvements and see progress here.')}</p>`}
      </div>
    </div></section>

    <section><div class="wrap">
      <div class="card">
        <h2>${T('Eylem planı','Action plan')}</h2>
        <p class="sub">${T('Eylemler, açığı olan alt kategorilere bağlı sorulardan üretilir ve önceliğe göre aşamalara ayrılır. Her eyleme bir sorumlu ve tarih atayın.','Actions are generated from the questions linked to subcategories with gaps and grouped into phases by priority. Assign an owner and a date to each.')}</p>
        <div class="phases">${['high','med','low'].map(p => { const list = R.actions.filter(a => a.pri === p);
          return `<div class="phase ph-${p}"><h3>${esc(T(phase[p]))} <span>${list.length}</span></h3>${list.length ? `<ol>${list.map(a => `<li><p>${esc(T(a.q.act))}</p><small>${a.subs.join(' · ')}</small></li>`).join('')}</ol>` : `<p class="mini">${T('Bu aşamada eylem yok.','No actions in this phase.')}</p>`}</div>`; }).join('')}</div>
      </div>
    </div></section>

    <section><div class="wrap">
      <details class="card" id="form106"><summary><b>${T('Puanlama formu: 106 alt kategori (düzenlenebilir)','Scoring form: 106 subcategories (editable)')}</b></summary>
        <p class="sub">${T('Bir puanı elle değiştirirseniz soru yanıtının yerine o değer kullanılır. Hedefleri laboratuvarınızın risk düzeyine göre ayarlayın.','If you change a score by hand, it replaces the answer-based value. Adjust targets to your laboratory\'s risk level.')}</p>
        <div class="tblwrap"><table class="tbl form"><thead><tr><th>ID</th><th>${T('Açıklama','Description')}</th><th class="n">${T('Mevcut','Current')}</th><th class="n">${T('Hedef','Target')}</th><th class="n">${T('Açık','Gap')}</th><th>${T('Öncelik','Priority')}</th></tr></thead><tbody>
        ${R.subs.map(s => { const c = csf(s.id); const ov = st.overrides[s.id] || {};
          return `<tr class="${s.overridden ? 'ovr' : ''}"><td><b>${s.id}</b>${s.star ? ' ★' : ''}</td><td>${esc(T(c))}</td>
           <td class="n"><select data-ovc="${s.id}"><option value="">${s.status === 'scored' && !s.overridden ? fmt(s.cur) : (s.status === 'na' && !s.overridden ? 'N/A' : '–')} ${T('(soru)','(answers)')}</option>${[0,1,2,3,4].map(v => `<option value="${v}" ${String(ov.c) === String(v) ? 'selected' : ''}>${v}</option>`).join('')}<option value="na" ${ov.c === 'na' ? 'selected' : ''}>N/A</option></select></td>
           <td class="n"><select data-ovt="${s.id}">${[0,1,2,3,4].map(v => `<option value="${v}" ${s.tgt === v ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
           <td class="n">${fmt(s.gap)}</td><td>${s.pri ? `<span class="pri ${s.pri}">${priLabel(s.pri)}</span>` : ''}</td></tr>`; }).join('')}
        </tbody></table></div>
        <button class="btn ghost" id="clear-ovr">${T('Elle yapılan değişiklikleri temizle','Clear manual changes')}</button>
      </details>
    </div></section>`;

    // detail panel
    const showSub = id => {
      const s = R.subs.find(x => x.id === id), c = csf(id);
      const qrows = window.QUESTIONS.filter(q => q.sub.includes(id)).map(q => {
        const a = st.answers[q.id]; const eff = E.effective(st, a);
        return `<li><b>${q.id}</b> ${esc(T(q.q))}<br><small>${a && a.v !== undefined ? (a.v === 'na' ? 'N/A' : `${T('Yanıt','Answer')}: ${esc(T(q.o[a.v]))} → ${T('puan','score')} ${eff}${eff !== a.v && a.v !== 'na' ? ' (' + T('kanıt yok','no evidence') + ')' : ''}`) : T('Yanıtlanmadı','Not answered')}${a && a.note ? ' · ' + esc(a.note) : ''}</small></li>`;
      }).join('');
      $('#subdetail').innerHTML = `<div class="subpanel"><div class="sp-head"><h3>${id}${c.star ? ' ★' : ''} · ${esc(T(c.catTr, c.catEn))}</h3><button class="btn small ghost" id="sp-close">✕</button></div>
        <p>${esc(T(c))}</p><p class="off">“${esc(c.off)}”</p>
        <p><b>${T('Mevcut','Current')}:</b> ${s.status === 'scored' ? fmt(s.cur) : s.status === 'na' ? 'N/A' : T('yanıtsız','open')} · <b>${T('Hedef','Target')}:</b> ${s.tgt}${s.pri ? ` · <span class="pri ${s.pri}">${priLabel(s.pri)}</span>` : ''}</p>
        <h4>${T('Bu alt kategoriyi puanlayan sorular','Questions scoring this subcategory')}</h4><ul class="qlist">${qrows}</ul></div>`;
      $('#sp-close').onclick = () => $('#subdetail').innerHTML = '';
      $('#subdetail').scrollIntoView({behavior:'smooth', block:'nearest'});
    };
    $$('[data-sub]').forEach(b => b.addEventListener('click', () => showSub(b.dataset.sub)));

    // overrides
    $$('[data-ovc]').forEach(sel => sel.addEventListener('change', () => {
      const id = sel.dataset.ovc; st.overrides[id] = st.overrides[id] || {};
      if (sel.value === '') delete st.overrides[id].c; else st.overrides[id].c = sel.value;
      save(); S._noScroll = true; const y = window.scrollY; S.route(); $('#form106').open = true; window.scrollTo(0, y);
    }));
    $$('[data-ovt]').forEach(sel => sel.addEventListener('change', () => {
      const id = sel.dataset.ovt; st.overrides[id] = st.overrides[id] || {}; st.overrides[id].t = sel.value;
      save(); S._noScroll = true; const y = window.scrollY; S.route(); $('#form106').open = true; window.scrollTo(0, y);
    }));
    $('#clear-ovr').addEventListener('click', () => { st.overrides = {}; save(); S.route(); });
    $('#edit-ans').addEventListener('click', () => { st.started = true; save(); });

    // snapshots
    $('#snap').addEventListener('click', () => {
      const name = (st.meta.lab || T('Değerlendirme','Assessment')) + ' · ' + (st.mode === 'full' ? T('tam','full') : T('hızlı','quick'));
      const list = S.load('snaps', []); list.unshift(E.snapshot(st, R, name)); S.save('snaps', list.slice(0, 12));
      $('#snap').textContent = T('Kaydedildi ✓','Saved ✓');
      setTimeout(() => S.route(), 900);
    });
    const cmp = $('#cmp');
    const renderCmp = () => {
      const s = snaps[+cmp.value];
      const rows = FNS.map(f => { const b = s.fn[f], n = R.fn[f].cur; const d = (b === null || n === null) ? null : n - b;
        return `<tr><td>${f} ${esc(fnName(f))}</td><td class="n">${fmt(b)}</td><td class="n">${fmt(n)}</td><td class="n ${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d === null ? '–' : (d > 0 ? '+' : '') + fmt(d)}</td></tr>`; }).join('');
      let rose = 0, fell = 0;
      R.subs.forEach(x => { const b = s.subs[x.id]; if (b && x.status === 'scored') { if (x.cur > b[0] + 1e-9) rose++; else if (x.cur < b[0] - 1e-9) fell++; } });
      $('#cmpout').innerHTML = `<table class="tbl"><thead><tr><th></th><th class="n">${esc(s.date)}</th><th class="n">${T('Bugün','Today')}</th><th class="n">Δ</th></tr></thead><tbody>${rows}
        <tr class="tot"><td>${T('Genel','Overall')}</td><td class="n">${fmt(s.overall)}</td><td class="n">${fmt(R.overall)}</td><td class="n">${s.overall === null || R.overall === null ? '–' : ((R.overall - s.overall > 0 ? '+' : '') + fmt(R.overall - s.overall))}</td></tr>
        <tr><td>${T('Açık ≥ 2','Gap ≥ 2')}</td><td class="n">${s.gap2}</td><td class="n">${R.counts.gap2}</td><td class="n">${R.counts.gap2 - s.gap2 > 0 ? '+' : ''}${R.counts.gap2 - s.gap2}</td></tr></tbody></table>
        <p class="mini">${rose} ${T('alt kategori yükseldi','subcategories rose')}, ${fell} ${T('düştü','fell')}.</p>`;
    };
    if (cmp) { cmp.addEventListener('change', renderCmp); renderCmp(); }

    // exports
    $('#copy-md').addEventListener('click', e => S.copy(E.markdown(st, R), e.currentTarget));
    $('#copy-json').addEventListener('click', e => S.copy(JSON.stringify({v:1, tool:'cbs-csf2', assess:st}, null, 1), e.currentTarget));
    $('#import').addEventListener('click', () => {
      const d = document.createElement('div'); d.className = 'modal';
      d.innerHTML = `<div class="modal-box wide" role="dialog" aria-modal="true"><h3>${T('Veri içe aktar','Import data')}</h3><p class="sub">${T('Daha önce "Veriyi kopyala (JSON)" ile aldığınız metni yapıştırın. Mevcut yanıtlarınızın yerini alır.','Paste the text you copied earlier with "Copy data (JSON)". It replaces your current answers.')}</p><textarea id="imp-txt" rows="8"></textarea><p class="err" id="imp-err"></p><div class="actions-row"><button class="btn primary" data-ok>${T('İçe aktar','Import')}</button><button class="btn" data-no>${T('Vazgeç','Cancel')}</button></div></div>`;
      document.body.appendChild(d);
      d.querySelector('[data-no]').onclick = () => d.remove();
      d.querySelector('[data-ok]').onclick = () => {
        try { const o = JSON.parse($('#imp-txt').value); if (!o.assess || !o.assess.answers) throw 0; S.assess = Object.assign(E.blank(), o.assess); save(); d.remove(); S.route(); }
        catch(err){ $('#imp-err').textContent = T('Metin okunamadı. Tam JSON metnini yapıştırdığınızdan emin olun.','Could not read the text. Make sure you pasted the whole JSON.'); }
      };
    });
  });

  E.markdown = function(st, R){
    const f2 = v => v === null ? '–' : v.toFixed(2);
    let m = `# ${T('Laboratuvar siber biyogüvenlik değerlendirmesi','Laboratory cyberbiosecurity assessment')} · NIST CSF 2.0\n\n`;
    m += `**${T('Laboratuvar','Laboratory')}:** ${st.meta.lab || '–'}  \n**${T('Tarih','Date')}:** ${st.meta.date || '–'}  \n**${T('Kapsam','Scope')}:** ${st.mode === 'full' ? T('Tam değerlendirme','Full assessment') : T('Hızlı tarama','Quick scan')} (${R.counts.answered}/${R.counts.active})\n\n`;
    m += `## ${T('Özet','Summary')}\n\n- ${T('Genel uygulama düzeyi','Overall implementation')}: ${f2(R.overall)} / ${T('hedef','target')} ${f2(R.overallT)} (0–4)\n- ${T('Açığı ≥ 2 olan alt kategori','Subcategories with gap ≥ 2')}: ${R.counts.gap2} / ${R.counts.scored}\n- ${T('Yüksek öncelik','High priority')}: ${R.counts.high}\n\n`;
    m += `| ${T('İşlev','Function')} | ${T('Mevcut','Current')} | ${T('Hedef','Target')} | ${T('Açık ≥ 2','Gap ≥ 2')} |\n|---|---|---|---|\n`;
    FNS.forEach(f => { const x = R.fn[f]; m += `| ${f} ${fnName(f)} | ${f2(x.cur)} | ${f2(x.tgt)} | ${x.gap2}/${x.n} |\n`; });
    const ph = {high:T('Faz A · İlk 90 gün','Phase A · First 90 days'), med:T('Faz B · 6 ay','Phase B · 6 months'), low:T('Faz C · 12 ay','Phase C · 12 months')};
    m += `\n## ${T('Eylem planı','Action plan')}\n`;
    ['high','med','low'].forEach(p => { const l = R.actions.filter(a => a.pri === p); if (!l.length) return; m += `\n### ${ph[p]}\n\n`; l.forEach((a, i) => m += `${i + 1}. ${T(a.q.act)} (${a.subs.join(', ')})\n`); });
    m += `\n## ${T('Alt kategori puanları','Subcategory scores')}\n\n| ID | ${T('Mevcut','Current')} | ${T('Hedef','Target')} | ${T('Açık','Gap')} |\n|---|---|---|---|\n`;
    R.subs.forEach(s => m += `| ${s.id}${s.star ? ' ★' : ''} | ${s.status === 'scored' ? f2(s.cur) : s.status === 'na' ? 'N/A' : '–'} | ${s.tgt} | ${s.gap === null ? '–' : f2(s.gap)} |\n`);
    m += `\n_${T('0–4 ölçeği projenin uygulama ölçeğidir; resmî NIST derecelendirmesi değildir. Kaynak: NIST CSWP 29 (2024).','The 0–4 scale is the project\'s implementation scale, not an official NIST rating. Source: NIST CSWP 29 (2024).')}_\n`;
    return m;
  };
})();
