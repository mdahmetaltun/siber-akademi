/* Giriş ve kayıt ekranı. Firebase Auth: e-posta/parola ve Google. */
import { S, T, $ } from '../kit.js';
import { emblem, wordmark } from '../emblem.js';
import { VERIFY_PAGE } from '../site.js';
import {
  auth, googleProvider,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  updateProfile, signInWithPopup, signInWithRedirect, authError
} from '../firebase.js';

const GOOGLE_ICON = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.6 39.6 16.3 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>`;

S.view('giris', main => {
  let tab = 'in', busy = false;
  const words = S.lang === 'tr' ? ['Siber', 'biyo', 'güvenlik'] : ['Cyber', 'bio', 'security'];

  main.innerHTML = `
  <section class="auth">
    <div class="auth-shell">
      <div class="auth-intro">
        <a class="auth-brand" href="#giris" aria-label="${T('Siber Biyogüvenlik Akademi','Cyberbiosecurity Academy')}">
          ${emblem('emblem-auth')}${wordmark()}
        </a>
        <p class="kicker">${T('Uygulamalı siber biyogüvenlik eğitimi','Applied cyberbiosecurity training')}</p>
        <h1 aria-label="${words.join('')}"><span aria-hidden="true">${words[0]}</span><span aria-hidden="true">${words[1]}</span><span aria-hidden="true">${words[2]}</span></h1>
        <p class="hero-lead">${T('Laboratuvarınızdaki numuneyi, veriyi ve cihazı korumayı on yedi modülde öğrenin; sınavları geçin, belgelerinizi alın.','Learn to protect samples, data and instruments in your laboratory in seventeen modules; pass the exams and get your certificates.')}</p>
        <ul class="auth-points">
          <li class="p1"><b>17</b><span>${T('modül, üç kademe: temel, uygulayıcı, uzman','modules in three levels: foundations, practitioner, expert')}</span></li>
          <li class="p2"><b>2</b><span>${T('karekodlu, çevrim içi doğrulanabilen belge','certificates with a QR code for online verification')}</span></li>
          <li class="p3"><b>TR/EN</b><span>${T('iki dilli içerik, sunumlar ve etkileşimli uygulamalar','bilingual content, talks and interactive exercises')}</span></li>
        </ul>
      </div>

      <div class="card auth-card">
        <p class="auth-eyebrow">${T('Kimlik doğrulama','Authentication')}</p>
        <div class="auth-tabs" role="tablist" aria-label="${T('Giriş ve kayıt','Sign in and register')}">
          <button type="button" role="tab" data-tab="in" class="on" aria-selected="true">${T('Giriş yap','Sign in')}</button>
          <button type="button" role="tab" data-tab="up" aria-selected="false" tabindex="-1">${T('Kayıt ol','Register')}</button>
        </div>
        <h2 id="auth-title">${T('Tekrar hoş geldiniz','Welcome back')}</h2>
        <form class="auth-form" id="auth-form" novalidate>
          <label class="auth-field" id="f-name" hidden>${T('Ad soyad','Full name')}
            <input id="au-name" name="name" type="text" autocomplete="name" maxlength="60" placeholder="${T('Belgenizde görünecek ad','Name to appear on your certificate')}">
          </label>
          <label class="auth-field">${T('E-posta','Email')}
            <input id="au-email" name="email" type="email" autocomplete="email" inputmode="email" required placeholder="${T('ad@kurum.edu.tr','name@institution.org')}">
          </label>
          <label class="auth-field">${T('Parola','Password')}
            <input id="au-pass" name="password" type="password" autocomplete="current-password" required minlength="6" placeholder="${T('En az 6 karakter','At least 6 characters')}">
          </label>
          <label class="agree" id="f-sync" hidden><input id="au-sync" type="checkbox"><span>${T('İsteğe bağlı: ders ilerlemem ve sınav sonuçlarım hesabımda saklansın, başka cihazda kaldığım yerden devam edeyim.','Optional: keep my course progress and exam results in my account so I can continue on another device.')}</span></label>
          <label class="agree" id="f-stat" hidden><input id="au-stat" type="checkbox"><span>${T('İsteğe bağlı: kaydım, final sınavı deneme sayım, geçip geçmediğim ve ön/son test puanım, adım olmadan toplu sayılarda kullanılabilir.','Optional: my registration, number of final exam attempts, whether I pass and my pre/post-test scores may be used, without my name, in totals.')}</span></label>
          <p class="auth-msg" id="au-msg" role="status" aria-live="polite"></p>
          <button class="btn solid big auth-submit" id="au-submit" type="submit">${T('Giriş yap','Sign in')}</button>
        </form>
        <p class="auth-links"><button type="button" class="link" id="au-forgot">${T('Parolamı unuttum','Forgot my password')}</button></p>
        <div class="auth-or"><span>${T('veya','or')}</span></div>
        <button type="button" class="btn auth-google" id="au-google">${GOOGLE_ICON}<span>${T('Google ile devam et','Continue with Google')}</span></button>
        <p class="auth-fine">${T('Adınız belgenizde görünür. İlerlemeniz bu tarayıcıda, isterseniz hesabınızda da saklanır.','Your name appears on your certificate. Your progress is stored in this browser and, if you choose, in your account.')} ${T('Ad ve e-postanız Google Firebase’de tutulur.','Your name and email are held by Google Firebase.')} <a href="#gizlilik">${T('Gizlilik metni','Privacy notice')}</a> · <a href="${VERIFY_PAGE}" target="_blank" rel="noopener">${T('Bir belgeyi doğrula','Verify a certificate')}</a></p>
      </div>
    </div>
  </section>`;

  const els = {
    form: $('#auth-form', main), msg: $('#au-msg', main),
    nameWrap: $('#f-name', main), statWrap: $('#f-stat', main), syncWrap: $('#f-sync', main), sync: $('#au-sync', main), stat: $('#au-stat', main), name: $('#au-name', main),
    email: $('#au-email', main), pass: $('#au-pass', main),
    submit: $('#au-submit', main), google: $('#au-google', main),
    forgot: $('#au-forgot', main), title: $('#auth-title', main)
  };

  const say = (kind, text) => { els.msg.textContent = text || ''; els.msg.className = 'auth-msg' + (kind ? ' ' + kind : ''); };
  const setBusy = (on, label) => {
    busy = on;
    els.submit.disabled = els.google.disabled = els.forgot.disabled = on;
    els.submit.textContent = on ? label : (tab === 'up' ? T('Hesap oluştur','Create account') : T('Giriş yap','Sign in'));
  };
  const setTab = next => {
    tab = next;
    main.querySelectorAll('[data-tab]').forEach(b => {
      const on = b.dataset.tab === next;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    els.nameWrap.hidden = els.statWrap.hidden = els.syncWrap.hidden = next !== 'up';
    els.pass.autocomplete = next === 'up' ? 'new-password' : 'current-password';
    els.title.textContent = next === 'up' ? T('Hesap oluşturun','Create an account') : T('Tekrar hoş geldiniz','Welcome back');
    els.forgot.hidden = next !== 'in';
    if (!busy) els.submit.textContent = next === 'up' ? T('Hesap oluştur','Create account') : T('Giriş yap','Sign in');
    say(null, '');
  };

  main.querySelectorAll('[data-tab]').forEach(b => {
    b.addEventListener('click', () => { if (!busy && tab !== b.dataset.tab) setTab(b.dataset.tab); });
    b.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const next = tab === 'in' ? 'up' : 'in';
      setTab(next);
      main.querySelector(`[data-tab="${next}"]`).focus();
    });
  });

  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  els.form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    say(null, '');
    const email = els.email.value.trim(), pass = els.pass.value, name = els.name.value.trim().replace(/\s+/g, ' ');
    if (!validEmail(email)) { say('err', T('Geçerli bir e-posta adresi girin.','Enter a valid email address.')); els.email.focus(); return; }
    if (tab === 'up' && name.length < 2) { say('err', T('Ad soyadınızı girin; belgenizde bu ad görünecek.','Enter your full name; it will appear on your certificate.')); els.name.focus(); return; }
    if (pass.length < 6) {
      say('err', tab === 'up' ? T('Parola en az 6 karakter olmalı.','The password must be at least 6 characters.') : T('Parolayı girin.','Enter your password.'));
      els.pass.focus(); return;
    }
    setBusy(true, tab === 'up' ? T('Hesap oluşturuluyor…','Creating account…') : T('Giriş yapılıyor…','Signing in…'));
    try {
      if (tab === 'up') {
        /* Ad, sayfa yenilenirken kaybolmasın diye önce geçici olarak saklanır. */
        try { if (name) localStorage.setItem('cbs.pendingName', name); if (els.stat.checked) localStorage.setItem('cbs.pendingStat', '1'); if (els.sync.checked) localStorage.setItem('cbs.pendingSync', '1'); } catch(e){}
        let cred;
        try { cred = await createUserWithEmailAndPassword(auth, email, pass); }
        catch (err) { try { localStorage.removeItem('cbs.pendingName'); localStorage.removeItem('cbs.pendingStat'); localStorage.removeItem('cbs.pendingSync'); } catch(e){} throw err; }
        if (name) updateProfile(cred.user, { displayName: name }).catch(() => {});
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
      }
      /* Başarılı girişte onAuthStateChanged (main.js) sayfayı kullanıcıya göre yeniler. */
    } catch (err) {
      setBusy(false);
      say('err', T(authError(err.code)));
    }
  });

  els.google.addEventListener('click', async () => {
    if (busy) return;
    say(null, '');
    setBusy(true, T('Google penceresi açılıyor…','Opening Google…'));
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      if (err.code === 'auth/popup-blocked') {
        try { await signInWithRedirect(auth, googleProvider); return; }
        catch (e2) { setBusy(false); say('err', T(authError(e2.code))); return; }
      }
      setBusy(false);
      const m = authError(err.code);
      if (m[0] || m[1]) say('err', T(m));
    }
  });

  els.forgot.addEventListener('click', async () => {
    if (busy) return;
    const email = els.email.value.trim();
    if (!validEmail(email)) { say('err', T('Önce e-posta adresinizi yazın; sıfırlama bağlantısını gönderelim.','Type your email first and we will send a reset link.')); els.email.focus(); return; }
    setBusy(true, T('Bağlantı gönderiliyor…','Sending link…'));
    try {
      await sendPasswordResetEmail(auth, email);
      setBusy(false);
      say('ok', T(`Sıfırlama bağlantısı ${email} adresine gönderildi. Gelen kutunuzu ve spam klasörünü kontrol edin.`, `A reset link was sent to ${email}. Check your inbox and spam folder.`));
    } catch (err) {
      setBusy(false);
      say('err', T(authError(err.code)));
    }
  });

  setTab(tab);
});
