/* Gap Board Kit: NIST CSF 2.0 tabanlı laboratuvar açık analizi panosu.
   Altı fonksiyon (Govern, Identify, Protect, Detect, Respond, Recover) üzerinden
   mevcut ve hedef seviyeyi puanlayarak açıkları ve öncelikleri belirler.
   Giriş: İndirimli, iki dilli, yalnız bu tarayıcıda saklanan bir araçtır. */
import { S, T, $, esc, t, lang } from '../kit.js';

const KEY = 'gapboard-kit-v1';

/* [kod, [tr, en], [tr, en] açıkçıklama, CSF id] */
const DOMAINS = [
  ['GV', ['Yönetişim','Govern'], ['GV.Yönetişim','GV.Govern'], 'GV'],
  ['ID', ['Tanımlama','Identify'], ['ID.Tanımlama','ID.Identify'], 'ID'],
  ['PR', ['Koruma','Protect'], ['PR.Koruma','PR.Protect'], 'PR'],
  ['DE', ['Tespit','Detect'], ['DE.Tespit','DE.Detect'], 'DE'],
  ['RS', ['Müdahale','Respond'], ['RS.Müdahale','RS.Respond'], 'RS'],
  ['RC', ['Kurtarma','Recover'], ['RC.Kurtarma','RC.Recover'], 'RC']
];

const SCALE = [
  [0, ['Yok','None'], 'Hiçbir uygulama yok ya da bilinmiyor', 'No practice, or unknown'],
  [1, ['Başlangıç','Initial'], 'Plansız, kişiye bağlı; yazılı değil', 'Ad hoc, person-dependent; not written'],
  [2, ['Kısmi','Partial'], 'Bazı sistemlerde; onaylı prosedür yok', 'On some systems; no approved procedure'],
  [3, ['Tanımlı','Defined'], 'Yazılı, onaylı, tutarlı uygulanıyor', 'Documented, approved, applied consistently'],
  [4, ['Yönetilen','Managed'], 'Ölçülüyor, gözden geçiriliyor, iyileştiriliyor', 'Measured, reviewed and improved']
];

const QUAD = {
  quick: ['Hızlı kazanç','Quick win'],
  major: ['Büyük proje','Major project'],
  fill: ['Doldurma','Fill-in'],
  later: ['Sonra','Later']
};

const blankDomain = () => ({ c: '', t: '', i: '', e: '' });
const blankState = () => ({ dom: DOMAINS.map(() => blankDomain()), fix: {}, owner: {} });

function loadState(){
  let s;
  try { s = S.load(KEY, null); } catch(e){ s = null; }
  if (!s || !Array.isArray(s.dom) || s.dom.length !== DOMAINS.length) return blankState();
  return { dom: s.dom.map(d => ({ c: d.c || '', t: d.t || '', i: d.i || '', e: d.e || '' })), fix: s.fix || {}, owner: s.owner || {} };
}
function saveState(s){
  try { S.save(KEY, s); } catch(e){}
}

const k = () => lang();
const t2 = a => a[k()];
const scaleLabel = (v, idx) => t2(SCALE[idx][1]);
const levelColor = v => {
  const stops = ['#D9136A','#FF8A4C','#FFB627','#19C9B8','#087F72'];
  return stops[Math.max(0, Math.min(4, Math.round(v || 0)))];
};

function calc(dom){
  return dom.map((d, idx) => {
    const c = d.c === '' ? null : +d.c;
    const t = d.t === '' ? null : +d.t;
    const imp = d.i === '' ? null : +d.i;
    const e = d.e === '' ? null : +d.e;
    const gap = (c !== null && t !== null) ? Math.max(0, t - c) : null;
    const prio = (gap !== null && imp !== null) ? gap * imp : null;
    let quad = null;
    if (prio !== null && e !== null){
      const hi = prio >= 4, easy = e <= 2;
      quad = hi && easy ? 'quick' : hi ? 'major' : easy ? 'fill' : 'later';
    }
    return { ...d, c, t, i: imp, e, gap, prio, quad, idx };
  });
}

function top3(dom){
  return calc(dom)
    .filter(r => r.prio !== null && r.prio > 0)
    .sort((a, b) => b.prio - a.prio || ((a.e ?? 9) - (b.e ?? 9)))
    .slice(0, 3);
}

function prioClass(p){
  if (p == null) return '';
  return p >= 6 ? 'gbb-hi' : (p >= 3 ? 'gbb-md' : 'gbb-lo');
}

function opts(vals, cur, ph){
  return `<option value="">${esc(t2(ph))}</option>` + vals.map(([v, l]) =>
    `<option value="${v}"${String(cur) === String(v) ? ' selected' : ''}>${esc(t2(l))}</option>`).join('');
}
S.view('gapboard', main => {
  const state = loadState();
  const domLabel = i => DOMAINS[i][1][k()];
  const domFull = i => DOMAINS[i][2][k()];

  const render = () => {
    const rows = calc(state.dom);
    const tops = top3(state.dom);

    const header = `
    <header class="dash gbb-head">
      <div>
        <p class="kicker">${T('Gap Board Kit','Gap Board Kit')}</p>
        <h1 data-split>${T('NIST CSF 2.0 açık analizi','NIST CSF 2.0 gap analysis')}</h1>
        <p>${T('Altı fonksiyon üzerinde mevcut ve hedef seviyeyi puanlayarak açıkları görün, etkile çarpın ve öncelikli düzeltme planı oluşturun.','Score current and target levels across the six functions to surface gaps, weigh impact and build a prioritised remediation plan.')}</p>
      </div>
      <div class="row gbb-actions">
        <button type="button" class="btn small" id="gbb-copy">${T('Özeti kopyala','Copy summary')}</button>
        <button type="button" class="btn small" id="gbb-clear">${T('Tümünü temizle','Clear all')}</button>
      </div>
    </header>`;

    const domainsGrid = `
    <section class="gbb-section">
      <div class="sec-head"><h2>${T('Seviyeleri puanla','Score the levels')}</h2>
        <p class="sub">${T('0 yok · 1 başlangıç · 2 kısmi · 3 tanımlı · 4 yönetilen','0 none · 1 initial · 2 partial · 3 defined · 4 managed')}</p>
      </div>
      <div class="gbb-grid">
        ${rows.map(r => `
          <div class="gbb-card">
            <div class="gbb-head2">
              <strong>${esc(domLabel(r.idx))}</strong>
              <span class="gbb-chip ${prioClass(r.prio)}">${r.prio !== null ? r.prio : '–'}</span>
            </div>
            <p class="gbb-csf">${esc(domFull(r.idx))}</p>
            <div class="gbb-pair">
              <label class="gbb-lab">${T('Mevcut','Current')}</label>
              <select id="gbb-c-${r.idx}" data-dom="${r.idx}" data-f="c">${opts(SCALE.map(([v]) => [v, v]), r.c, '–')}</select>
            </div>
            <div class="gbb-pair">
              <label class="gbb-lab">${T('Hedef','Target')}</label>
              <select id="gbb-t-${r.idx}" data-dom="${r.idx}" data-f="t">${opts(SCALE.map(([v]) => [v, v]), r.t, '–')}</select>
            </div>
            <div class="gbb-pair">
              <label class="gbb-lab">${T('Etki','Impact')}</label>
              <select id="gbb-i-${r.idx}" data-dom="${r.idx}" data-f="i">${opts([[1,'Düşük','Low'],[2,'Orta','Medium'],[3,'Yüksek','High']], r.i, '–')}</select>
            </div>
            <div class="gbb-pair">
              <label class="gbb-lab">${T('Çaba','Effort')}</label>
              <select id="gbb-e-${r.idx}" data-dom="${r.idx}" data-f="e">${opts([[1,'Düşük','Low'],[2,'Orta','Medium'],[3,'Yüksek','High']], r.e, '–')}</select>
            </div>
            <div class="gbb-meta">
              <span class="gbb-gap">${T('Açık','Gap')}: <b>${r.gap !== null ? r.gap : '–'}</b></span>
              <span class="gbb-prio">${T('Öncelik','Priority')}: <b class="${prioClass(r.prio)}">${r.prio !== null ? r.prio : '–'}</b></span>
            </div>
          </div>
        `).join('')}
      </div>
    </section>`;


    const topSection = `
    <section class="gbb-section">
      <div class="sec-head"><h2>${T('Öncelikli düzeltmeler','Priority fixes')}</h2>
        <p class="sub">${T('En yüksek öncelikli üç açık; çaba düşük olanlar hızlı kazanç olarak işaretlenir.','The three highest-priority gaps; low-effort ones are flagged as quick wins.')}</p>
      </div>
      ${tops.length ? tops.map((r, n) => `
        <div class="gbb-pick">
          <div class="gbb-pick-head">
            <span class="gbb-rank">${n + 1}</span>
            ${r.quad ? `<span class="gbb-quad gbb-q-${r.quad}">${t2(QUAD[r.quad])}</span>` : '<span class="gbb-quad gbb-q-later">' + t2(QUAD.later) + '</span>'}
          </div>
          <h3>${esc(domLabel(r.idx))} <span class="gbb-prio-note">· ${T('öncelik','priority')} ${r.prio}</span></h3>
          <label class="gbb-lab">${T('Düzeltme ne olmalı?','What should the fix be?')}</label>
          <textarea id="gbb-fix-${r.idx}" data-fix="${r.idx}" placeholder="${T('Pazartesi itibarıyla ne yapılır?','What starts on Monday?')}">${esc(state.fix[r.idx] || '')}</textarea>
          <label class="gbb-lab">${T('Sorumlu','Owner')}</label>
          <input id="gbb-owner-${r.idx}" data-owner="${r.idx}" placeholder="${T('İsim ya da rol','A name or a role')}" value="${esc(state.owner[r.idx] || '')}">
        </div>
      `).join('') : `
        <div class="gbb-empty">${T('Her fonksiyon için mevcut, hedef ve etkiyi seçin; en yüksek öncelikli üç açık burada görünür.','Select current, target and impact for each function; the three highest-priority gaps appear here.')}</div>`
      }
    </section>`;

    main.innerHTML = header + domainsGrid + topSection;
  };

  render();

  main.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.dom !== undefined){
      const d = +el.dataset.dom;
      state.dom[d][el.dataset.f] = el.value;
      saveState(state);
      render();
      el.focus();
    }
  });

  main.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.fix){ state.fix[el.dataset.fix] = el.value; saveState(state); }
    if (el.dataset.owner){ state.owner[el.dataset.owner] = el.value; saveState(state); }
  });

  main.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'gbb-copy'){
      const tops = top3(state.dom);
      const lines = [`${T('Gap Board Kit','Gap Board Kit')} · ${T('NIST CSF 2.0 açık analizi','NIST CSF 2.0 gap analysis')}`];
      calc(state.dom).forEach(r => {
        lines.push(`${esc(domLabel(r.idx))}: ${T('mevcut','current')} ${r.c ?? '–'}, ${T('hedef','target')} ${r.t ?? '–'}, ${T('açık','gap')} ${r.gap ?? '–'}, ${T('etki','impact')} ${r.i ?? '–'}, ${T('öncelik','priority')} ${r.prio ?? '–'}`);
      });
      if (tops.length){
        lines.push(T('Öncelikli düzeltmeler','Priority fixes:'));
        tops.forEach((r, n) => {
          lines.push(`${n + 1}. ${esc(domLabel(r.idx))} (${T('öncelik','priority')} ${r.prio}${r.quad ? ', ' + t2(QUAD[r.quad]) : ''}) · ${T('düzeltme','fix')}: ${state.fix[r.idx] || '–'} · ${T('sorumlu','owner')}: ${state.owner[r.idx] || '–'}`);
        });
      }
      const txt = lines.join('\n');
      S.copy(txt, b);
      b.textContent = T('Kopyalandı ✓','Copied ✓');
      setTimeout(() => { b.textContent = T('Özeti kopyala','Copy summary'); }, 1600);
    } else if (b.id === 'gbb-clear'){
      if (b.dataset.armed){
        Object.assign(state, blankState());
        saveState(state);
        delete b.dataset.armed;
        b.textContent = T('Tümünü temizle','Clear all');
        render();
      } else {
        b.dataset.armed = '1';
        b.textContent = T('Tekrar tıklayın','Click again to clear');
        setTimeout(() => {
          if (b.dataset.armed){ delete b.dataset.armed; b.textContent = T('Tümünü temizle','Clear all'); }
        }, 4000);
      }
    }
  });
});
