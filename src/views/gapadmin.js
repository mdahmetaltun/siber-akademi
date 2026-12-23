/* Gap Board Yönetim Paneli — siber-akademi entegrasyonu.
   gap-board-kit/yarisma sunucusunun API'sını kullanır (localhost:3000).
   PIN ile korumalı: kolaylaştırıcı başlatır, kilitler, sonuçları açıklar, debrif eder. */
import { S, T, $, esc } from '../kit.js';

const GAP_URL = 'http://localhost:3000';
let adminPin = null;

function headers(){
  const h = {'Content-Type': 'application/json'};
  if (adminPin) h['x-admin'] = adminPin;
  return h;
}

async function api(path, body = undefined, method = 'GET'){
  const opts = { method, headers: headers() };
  if (body !== undefined && method !== 'GET') opts.body = JSON.stringify(body);
  const r = await fetch(GAP_URL + path, opts);
  if (r.status === 401) throw new Error('Yönetici PIN geçersiz.');
  if (!r.ok) throw new Error('Sunucu hatası: ' + r.status);
  const ct = r.headers.get('content-type') || '';
  if (ct.includes('text/csv')) return r.text();
  return r.json();
}

async function adminAction(name, body){
  return await api('/api/admin/' + name, body, 'POST');
}

S.view('gapadmin', main => {
  let state = null;
  let scenario = null;

  const render = () => {
    if (!state) {
      main.innerHTML = loginView();
      return;
    }
    const phaseLabel = { lobby: '1 · Hazırlık', play: '2 · Yarış sürüyor', locked: '3 · Süre doldu', reveal: '4 · Sonuçlar' }[state.phase] || state.phase;
    const stageLabel = ['', 'İpuçları', 'Puanlama', 'İlk 3', 'Final', 'Debrif'][state.revealStage || 0];
    const submitted = state.groups.filter(g => g.submitted).length;
    const devices = state.groups.reduce((n, g) => n + (g.devices || 0), 0);

    main.innerHTML = `
    <header class="dash gap-admin-head">
      <div>
        <p class="kicker">${esc(T('Gap Yarışı Yönetimi','Gap Race Management'))}</p>
        <h1 data-split>${esc(T('Gap Yarışı · Yönetim Paneli','Gap Race · Admin Panel'))}</h1>
        <p>${esc(T('Takımları başlatın, zamanı yönetin, sonuçları aşama aşama açıkla ve debrif edin.','Start teams, manage time, reveal results stage by stage and debrief.'))}</p>
      </div>
      <div class="row gap-actions">
        <button type="button" class="btn small" id="gap-admin-pin">${T('PIN değiştir','Change PIN')}</button>
        <a href="${GAP_URL}/pano" target="_blank" rel="noopener" class="btn solid small">${T('Panoyu aç','Open Board')}</a>
        <a href="${GAP_URL}/" target="_blank" rel="noopener" class="btn small">${T('Katılım sayfası','Join Page')}</a>
      </div>
    </header>

    <section class="gap-section">
      <div class="sec-head"><h2>${esc(phaseLabel)}</h2>
        <p class="sub">${esc(T('{sub}/{n} takım gönderdi · {d} cihaz bağlı','{sub}/{n} teams submitted · {d} devices connected', { sub: submitted, n: state.groups.length, d: devices }))}</p>
      </div>
      <div class="gap-control">
        <div class="gap-phase">
          <div class="gap-phase-pill">${esc(phaseLabel)}</div>
          <div class="gap-clock" id="gap-clock">--:--</div>
        </div>
        <div class="gap-controls">
          ${renderControls()}
        </div>
      </div>
      ${state.phase === 'reveal' || state.phase === 'locked' ? renderSteps() : ''}
    </section>

    ${renderDebrief()}

    <section class="gap-section">
      <div class="sec-head"><h2>${esc(T('Takımlar','Teams'))}</h2></div>
      <div class="gap-table-wrap">
        <table class="gap-table">
          <thead>
            <tr>
              <th>${esc(T('Takım','Team'))}</th>
              <th>${esc(T('PIN','PIN'))}</th>
              <th>${esc(T('Bağlantı','Connection'))}</th>
              <th>${esc(T('İlerleme','Progress'))}</th>
              <th>${esc(T('Durum','Status'))}</th>
              <th>${esc(T('Doğruluk','Accuracy'))}</th>
              <th>${esc(T('Jüri (0–10)','Jury (0–10)'))}</th>
              <th>${esc(T('İşlemler','Actions'))}</th>
            </tr>
          </thead>
          <tbody>
            ${state.groups.map(g => renderTeamRow(g)).join('')}
          </tbody>
        </table>
      </div>
      <p class="gap-note">${esc(T('Doğruluk puanı yalnız sizin ekranınızda görünür; panoda sonuçlar siz açıklayana dek gizlidir.','Accuracy score is visible only on your screen; board results are hidden until you reveal them.'))}</p>
    </section>

    <section class="gap-section">
      <div class="sec-head"><h2>${esc(T('Ayarlar ve araçlar','Settings and tools'))}</h2></div>
      <div class="gap-settings">
        <div class="gap-setting">
          <label>${esc(T('Takım sayısı','Team count'))}</label>
          <select id="gap-team-count">${Array.from({length: 9}, (_, i) => i + 2).map(n => `<option value="${n}" ${n === state.groups.length ? 'selected' : ''}>${n}</option>`).join('')}</select>
        </div>
        <div class="gap-setting">
          <label>${esc(T('Katılım adresi','Join address'))}</label>
          <div class="gap-host-wrap">
            <select id="gap-host">${(state.hosts || []).map(x => `<option value="${esc(x)}" ${x === state.join.host ? 'selected' : ''}>${esc(x)}</option>`).join('') || `<option value="localhost">localhost</option>`}</select>
            <span class="gap-host-url">${esc(state.join.url || '')}</span>
          </div>
        </div>
        <div class="gap-setting gap-toggle">
          <label><input type="checkbox" id="gap-live-scores" ${state.liveScores ? 'checked' : ''}> ${esc(T('Canlı puanı panoda göster','Show live scores on board'))}</label>
        </div>
        <div class="gap-setting gap-toggle">
          <label><input type="checkbox" id="gap-auto-lock" ${state.autoLock ? 'checked' : ''}> ${esc(T('Herkes gönderince yarışı otomatik bitir','Auto-lock when all teams submit'))}</label>
        </div>
        <div class="gap-actions">
          <button type="button" class="btn" id="gap-print-cards">${esc(T('Masa kartlarını yazdır','Print table cards'))}</button>
          <a href="${GAP_URL}/api/admin/export.csv?lang=tr&pin=${encodeURIComponent(adminPin || '')}" download class="btn solid">${esc(T('Sonuçları CSV indir','Download CSV'))}</a>
          <button type="button" class="btn" id="gap-demo">${esc(T('Deneme verisi doldur','Fill demo data'))}</button>
          <button type="button" class="btn bad" id="gap-reset">${esc(T('Her şeyi sıfırla','Reset everything'))}</button>
        </div>
      </div>
    </section>`;

    wireEvents();
  };

  const renderControls = () => {
    const b = [];
    if (state.phase === 'lobby') {
      b.push(`<input type="number" id="gap-mins" min="1" max="120" value="23" style="width:70px;min-height:44px;padding:8px 12px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit">`);
      b.push(`<span class="gap-sub">${esc(T('dakika','minutes'))}</span>`);
      b.push(`<button type="button" class="btn solid" id="gap-start">${esc(T('Yarışı başlat','Start race'))}</button>`);
    }
    if (state.phase === 'play') {
      b.push(state.timer.running ? `<button type="button" class="btn" id="gap-pause">${esc(T('Duraklat','Pause'))}</button>` : `<button type="button" class="btn solid" id="gap-resume">${esc(T('Devam','Resume'))}</button>`);
      b.push(`<button type="button" class="btn" id="gap-add1">${esc(T('+1 dk','+1 min'))}</button>`);
      b.push(`<button type="button" class="btn" id="gap-add5">${esc(T('+5 dk','+5 min'))}</button>`);
      b.push(`<button type="button" class="btn bad" id="gap-lock">${esc(T('Süreyi bitir','End time'))}</button>`);
    }
    if (state.phase === 'locked') {
      b.push(`<button type="button" class="btn solid primary" id="gap-reveal-1">${esc(T('Sonuçları açıkla','Reveal results'))}</button>`);
      b.push(`<button type="button" class="btn" id="gap-reopen">${esc(T('Yarışı yeniden aç','Reopen race'))}</button>`);
    }
    if (state.phase === 'reveal') {
      b.push(`<button type="button" class="btn" id="gap-reveal-prev" ${(state.revealStage || 0) <= 0 ? 'disabled' : ''}>${esc(T('Önceki','Previous'))}</button>`);
      b.push(`<button type="button" class="btn solid primary" id="gap-reveal-next" ${(state.revealStage || 0) >= 5 ? 'disabled' : ''}>${(state.revealStage || 0) >= 5 ? esc(T('Bitti','Done')) : esc(T('Sonraki','Next'))}</button>`);
      b.push(`<button type="button" class="btn" id="gap-reopen">${esc(T('Yarışı yeniden aç','Reopen race'))}</button>`);
    }
    return b.join('');
  };

  const renderSteps = () => {
    const steps = [1, 2, 3, 4, 5];
    const stage = state.revealStage || 0;
    return `<div class="gap-steps">${steps.map(i => `<span class="gap-step ${stage >= i ? 'on' : ''}">${i} · ${esc(['', 'İpuçları', 'Puanlama', 'İlk 3', 'Final', 'Debrif'][i])}</span>`).join('')}</div>`;
  };

  const renderTeamRow = (g) => {
    const progress = g.progress || { clues: 0, cells: 0, picks: 0, total: 39 };
    const done = Math.min(progress.picks || 0, 3);
    const acc = g.grade ? `${g.grade.acc} / ${state.maxAcc || 120}` : '–';
    return `
    <tr style="--c:${esc(g.color || '#5B47FF')}">
      <td>
        <span style="font-size:26px;margin-right:6px">${esc(g.emoji || '🐦')}</span>
        <input type="text" class="gap-team-name" data-id="${esc(g.id)}" value="${esc(g.name || '')}" maxlength="20">
      </td>
      <td class="gap-pin mono">${esc(g.pin || '')}</td>
      <td><span class="gap-dot ${(g.devices || 0) > 0 ? 'on' : ''}"></span>${esc(g.devices || 0) > 0 ? T('{n} cihaz','{n} devices', { n: g.devices }) : T('yok','none')}</td>
      <td>
        <div class="gap-mini"><i style="width:${Math.round((progress.done || 0) / progress.total * 100)}%"></i></div>
        <span class="gap-sub">${esc(progress.clues || 0)}/12 · ${esc(progress.cells || 0)}/24 · ${done}/3</span>
      </td>
      <td>${g.submitted ? `<span class="gap-pill good">✅ #${esc(g.submitOrder || '')}</span>` : `<span class="gap-sub">${esc(T('çalışıyor','working'))}</span>`}</td>
      <td class="mono">${acc}</td>
      <td><select class="gap-jury" data-id="${esc(g.id)}">${Array.from({length: 11}, (_, i) => `<option value="${i}" ${i === (g.jury || 0) ? 'selected' : ''}>${i}</option>`).join('')}</select></td>
      <td class="gap-actions">
        ${g.submitted ? `<button type="button" class="gap-btn sm" data-act="unsubmit" data-id="${esc(g.id)}" title="${esc(T('Gönderimi geri al','Undo submit'))}">↩</button>` : ''}
        <button type="button" class="gap-btn sm" data-act="resetpin" data-id="${esc(g.id)}" title="${esc(T('PIN yenile','Reset PIN'))}">🔄</button>
        <button type="button" class="gap-btn sm bad" data-act="cleargroup" data-id="${esc(g.id)}" title="${esc(T('Cevapları temizle','Clear answers'))}">🗑</button>
      </td>
    </tr>`;
  };

  const renderDebrief = () => {
    if (!(state.phase === 'reveal' && (state.revealStage || 0) >= 5)) return '';
    const ids = [null, ...state.groups.map(g => g.id)];
    const cur = state.spotlight && ids.includes(state.spotlight) ? state.spotlight : null;
    const nid = cur || 'all';
    const info = state.groups.find(g => g.id === cur);
    return `
    <section class="gap-section">
      <div class="sec-head"><h2>${esc(T('Debrif','Debrief'))}</h2></div>
      <p class="gap-sub">${esc(T('Perdede gösterilecek takımı seçin; genel bakış ortak hataları, takım görünümü o takımın hatalarını ve önerileri gösterir.','Select the team to show on screen; general overview shows common mistakes, team view shows that team’s mistakes and recommendations.'))}</p>
      <div class="gap-actions">
        <button type="button" class="gap-btn" id="gap-spotlight-prev">${esc(T('Önceki','Previous'))}</button>
        <button type="button" class="gap-btn ${cur ? '' : 'gap-btn-solid'}" data-act="spotlight" data-id="all">${esc(T('Genel bakış','General overview'))}</button>
        ${state.groups.map(g => `<button type="button" class="gap-btn ${cur === g.id ? 'gap-btn-solid' : ''}" data-act="spotlight" data-id="${esc(g.id)}">${esc(g.emoji || '🐦')} ${esc(g.name || '')}</button>`).join('')}
        <button type="button" class="gap-btn" id="gap-spotlight-next">${esc(T('Sonraki','Next'))}</button>
        <a href="${GAP_URL}/rapor?lang=tr&pin=${encodeURIComponent(adminPin || '')}" target="_blank" rel="noopener" class="btn solid">${esc(T('Debrif raporu (yazdır)','Debrief report (print)'))}</a>
      </div>
      <div class="gap-note-panel">
        <label>${esc(T('Notlarım','My notes'))} · ${esc(info ? (info.emoji || '🐦') + ' ' + info.name : T('Genel','General'))} <span class="gap-sub">(${esc(T('yalnız sizde görünür, rapora girer','visible only to you, included in report'))})</span></label>
        <textarea id="gap-note" rows="4" maxlength="2000" placeholder="${esc(T('Bu takım için konuşma notları, alınan kararlar, takip işleri…','Talking notes, decisions, follow-ups for this team…'))}">${esc(state.notes && state.notes[nid] ? state.notes[nid] : '')}</textarea>
      </div>
    </section>`;
  };

  const wireEvents = () => {
    // PIN change
    $('#gap-admin-pin', main)?.addEventListener('click', () => {
      adminPin = null;
      sessionStorage.removeItem('gap_admin_pin');
      render();
    });

    // Controls
    $('#gap-start', main)?.addEventListener('click', async () => {
      const mins = +$('#gap-mins', main).value || 23;
      try { await adminAction('start', { minutes: mins }); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-pause', main)?.addEventListener('click', async () => { try { await adminAction('pause', {}); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-resume', main)?.addEventListener('click', async () => { try { await adminAction('resume', {}); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-add1', main)?.addEventListener('click', async () => { try { await adminAction('addTime', { minutes: 1 }); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-add5', main)?.addEventListener('click', async () => { try { await adminAction('addTime', { minutes: 5 }); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-lock', main)?.addEventListener('click', async () => { try { await adminAction('lock', {}); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-reopen', main)?.addEventListener('click', async () => { try { await adminAction('reopen', {}); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-reveal-1', main)?.addEventListener('click', async () => { try { await adminAction('reveal', { stage: 1 }); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-reveal-prev', main)?.addEventListener('click', async () => { try { await adminAction('reveal', { stage: 'prev' }); await loadState(); } catch (e) { alert(e.message); } });
    $('#gap-reveal-next', main)?.addEventListener('click', async () => { try { await adminAction('reveal', { stage: 'next' }); await loadState(); } catch (e) { alert(e.message); } });

    // Team row events
    main.querySelectorAll('.gap-team-name').forEach(el => {
      el.addEventListener('change', async () => {
        const id = el.dataset.id;
        try { await adminAction('rename', { id, name: el.value }); await loadState(); } catch (e) { alert(e.message); }
      });
    });
    main.querySelectorAll('.gap-jury').forEach(el => {
      el.addEventListener('change', async () => {
        const id = el.dataset.id;
        try { await adminAction('jury', { id, points: +el.value }); await loadState(); } catch (e) { alert(e.message); }
      });
    });
    main.querySelectorAll('[data-act]').forEach(el => {
      el.addEventListener('click', async () => {
        const act = el.dataset.act;
        const id = el.dataset.id;
        if (act === 'spotlight') {
          try { await adminAction('spotlight', { id }); await loadState(); } catch (e) { alert(e.message); }
          return;
        }
        const confirmMsg = act === 'unsubmit' ? T('Gönderimi geri almak istediğinizden emin misiniz?','Are you sure you want to undo submit?') :
                         act === 'resetpin' ? T('PIN yenilensin mi? Bağlı cihazlar çıkış yapar.','Reset PIN? Connected devices will be signed out.') :
                         T('Cevapları silmek istediğinizden emin misiniz?','Are you sure you want to clear answers?');
        if (!confirm(esc(confirmMsg))) return;
        try {
          if (act === 'unsubmit') await adminAction('unsubmit', { id });
          else if (act === 'resetpin') await adminAction('resetPin', { id });
          else if (act === 'cleargroup') await adminAction('clearGroup', { id });
          await loadState();
        } catch (e) { alert(e.message); }
      });
    });

    // Settings
    $('#gap-team-count', main)?.addEventListener('change', async () => {
      try { await adminAction('groupCount', { n: +$('#gap-team-count', main).value }); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-host', main)?.addEventListener('change', async () => {
      try { await adminAction('joinHost', { value: $('#gap-host', main).value }); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-live-scores', main)?.addEventListener('change', async () => {
      try { await adminAction('liveScores', { value: $('#gap-live-scores', main).checked }); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-auto-lock', main)?.addEventListener('change', async () => {
      try { await adminAction('autoLock', { value: $('#gap-auto-lock', main).checked }); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-print-cards', main)?.addEventListener('click', () => { window.print(); });
    $('#gap-demo', main)?.addEventListener('click', async () => {
      if (!confirm(T('Tüm takımlara deneme cevapları doldurulsun mu? Gerçek cevaplar silinir. Yalnız yarıştan ÖNCE deneme için kullanın.','Fill demo data for all teams? Real answers will be erased. Use only for testing before the race.'))) return;
      try { await adminAction('demo', {}); await loadState(); } catch (e) { alert(e.message); }
    });
    $('#gap-reset', main)?.addEventListener('click', async () => {
      if (!confirm(T('Tüm cevaplar silinip yarış başa dönsün mü?','Clear all answers and restart the race?'))) return;
      try { await adminAction('reset', {}); await loadState(); } catch (e) { alert(e.message); }
    });

    // Debrief note
    $('#gap-note', main)?.addEventListener('change', async (e) => {
      const ids = [null, ...state.groups.map(g => g.id)];
      const cur = state.spotlight && ids.includes(state.spotlight) ? state.spotlight : null;
      const nid = cur || 'all';
      try { await adminAction('note', { id: nid, text: e.target.value }); await loadState(); } catch (e) { alert(e.message); }
    });
  };

  const loginView = () => `
  <div class="gap-login">
    <div style="font-size:56px">🎛️</div>
    <h1>${esc(T('Yönetim','Management'))}</h1>
    <p>${esc(T('Sunucu açılırken terminalde yazan yönetici PIN’ini girin.','Enter the admin PIN shown in the terminal when the server starts.'))}</p>
    <input type="text" id="gap-admin-pin-input" placeholder="${esc(T('Yönetici PIN','Admin PIN'))}" inputmode="numeric" style="text-align:center;font-size:24px;width:100%;min-height:52px;padding:12px 15px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit">
    <div id="gap-login-msg" style="color:var(--pink-ink);min-height:22px;font-size:.86rem;margin-top:8px"></div>
    <button type="button" class="btn solid big" id="gap-admin-login">${esc(T('Giriş','Sign in'))}</button>
  </div>`;

  const loadState = async () => {
    try {
      state = await api('/api/admin/state');
      scenario = await api('/api/scenario');
      render();
    } catch (e) {
      adminPin = null;
      sessionStorage.removeItem('gap_admin_pin');
      main.innerHTML = loginView() + `<div id="gap-login-msg" style="color:var(--pink-ink);font-size:.86rem;margin-top:8px">${esc(e.message)}</div>`;
      wireLogin();
    }
  };

  const wireLogin = () => {
    $('#gap-admin-login', main)?.addEventListener('click', async () => {
      const pin = $('#gap-admin-pin-input', main).value.trim();
      if (!pin) return;
      adminPin = pin;
      sessionStorage.setItem('gap_admin_pin', pin);
      try {
        state = await api('/api/admin/state');
        scenario = await api('/api/scenario');
        render();
      } catch (e) {
        adminPin = null;
        sessionStorage.removeItem('gap_admin_pin');
        $('#gap-login-msg', main).textContent = esc(e.message);
      }
    });
  };

  const init = async () => {
    const saved = sessionStorage.getItem('gap_admin_pin');
    if (saved) {
      adminPin = saved;
      try {
        state = await api('/api/admin/state');
        scenario = await api('/api/scenario');
        render();
        return;
      } catch (e) {
        adminPin = null;
        sessionStorage.removeItem('gap_admin_pin');
      }
    }
    main.innerHTML = loginView();
    wireLogin();
  };

  init();

  // Poll for state updates every 2 seconds when admin
  setInterval(async () => {
    if (!adminPin) return;
    try {
      const s = await api('/api/admin/state');
      // Only re-render if something changed
      const changed = !state || JSON.stringify(s) !== JSON.stringify(state);
      state = s;
      if (changed) render();
    } catch (e) { /* ignore poll errors */ }
  }, 2000);
});
