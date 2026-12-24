/* Etkileşimli araçlar. Her metin [tr, en] çiftidir. */
(function(){
  const S = window.APP;
  const t = a => S.lang === 'tr' ? a[0] : a[1];
  const load = (k, f) => S.load('tool.' + k, f), save = (k, v) => S.save('tool.' + k, v);
  const field = (id, label, value, rows) => `<label class="notelab">${esc(label)}${rows
    ? `<textarea id="${id}" rows="${rows}">${esc(value || '')}</textarea>`
    : `<input type="text" id="${id}" value="${esc(value || '')}">`}</label>`;
  const copyBtn = () => `<button type="button" class="btn small" data-copy>${t(['Metni kopyala','Copy as text'])}</button>`;

  /* ---------- 1. Varlık haritalama ve risk ---------- */
  const CATS = [['İnsan','People'],['Materyal','Materials'],['Ekipman','Equipment'],['Veri','Data'],['Bilgi ve yöntem','Knowledge'],['Sistem ve tesis','Systems and facilities']];
  function assets(box){
    const st = load('assets', {a:[], r:[]});
    const draw = () => {
      save('assets', st);
      const keep = st.a.filter(x => x.keep);
      box.innerHTML = `
      <h2>${t(['1. Varlıklarınızı yazın','1. List your assets'])}</h2>
      <p>${t(['Henüz risk tartışmayın. Laboratuvarın çalışmak için neye bağlı olduğunu yazın; yedek, metadata, parola, bakım sözleşmesi gibi görünmeyenleri de ekleyin.','Do not debate risk yet. Write what the laboratory depends on, including hidden assets such as backups, metadata, passwords and maintenance contracts.'])}</p>
      <form class="inline" data-add><input type="text" name="n" required aria-label="${t(['Varlık adı','Asset name'])}" placeholder="${t(['Örn. −80 °C dondurucu','e.g. −80 °C freezer'])}"><select name="c" aria-label="${t(['Tür','Category'])}">${CATS.map((c,i) => `<option value="${i}">${t(c)}</option>`).join('')}</select><button class="btn primary">${t(['Ekle','Add'])}</button></form>
      <div class="cats">${CATS.map((c,i) => `<div><h3>${t(c)}</h3>${st.a.map((x,n) => x.c === i ? `<span class="chip ${x.keep ? 'keep' : ''}"><button type="button" data-keep="${n}" aria-pressed="${!!x.keep}">${esc(x.n)}</button><button type="button" data-del="${n}" aria-label="${t(['Sil','Remove'])}">×</button></span>` : '').join('')}</div>`).join('')}</div>
      <h2>${t(['2. Yalnız üçünü koruyabilseniz?','2. If you could protect only three?'])}</h2>
      <p>${t(['Bir varlığın adına tıklayarak seçin. Seçimi bağımlılık ve etkiyle gerekçelendirin.','Click an asset name to pick it. Justify the choice by dependencies and impact.'])} <b>${keep.length}/3${keep.length ? ': ' + keep.map(x => esc(x.n)).join(', ') : ''}</b></p>
      <h2>${t(['3. Risk cümlesi kurun','3. Write risk statements'])}</h2>
      <form class="card" data-risk>
        ${field('v', t(['Zayıflık (neden olabilir?)','Vulnerability (why could it happen?)']))}${field('e', t(['Olay (ne olabilir?)','Event (what could happen?)']))}
        ${field('s', t(['Etkilenen varlık','Affected asset']))}${field('k', t(['Sonuç (etkisi ne olur?)','Consequence (what is the impact?)']))}
        <div class="row"><label>${t(['Olasılık','Likelihood'])} <select id="l"><option value="1">${t(['Düşük','Low'])}</option><option value="2" selected>${t(['Orta','Medium'])}</option><option value="3">${t(['Yüksek','High'])}</option></select></label>
        <label>${t(['Etki','Impact'])} <select id="i"><option value="1">${t(['Düşük','Low'])}</option><option value="2" selected>${t(['Orta','Medium'])}</option><option value="3">${t(['Yüksek','High'])}</option></select></label><button class="btn primary">${t(['Matrise yerleştir','Place on the matrix'])}</button></div>
      </form>
      <ol class="risks">${st.r.map((r,n) => `<li>${esc(sentence(r))} <button type="button" class="linkbtn" data-rdel="${n}">${t(['sil','remove'])}</button></li>`).join('')}</ol>
      <div class="matrix" role="img" aria-label="${t(['Olasılık ve etki matrisi','Likelihood and impact matrix'])}">${[3,2,1].map(i => [1,2,3].map(l => `<div class="m${i*l >= 6 ? 3 : i*l >= 3 ? 2 : 1}">${st.r.map((r,n) => r.i === i && r.l === l ? `<b>${n+1}</b>` : '').join('')}</div>`).join('')).join('')}</div>
      <p class="mini">${t(['Yatay: olasılık, dikey: etki. Kaba bir önceliklendirmedir; tartışmayı başlatır.','Across: likelihood, up: impact. A rough prioritisation to start the discussion.'])}</p>
      <div class="row">${copyBtn()}<button type="button" class="btn small" data-clear>${t(['Hepsini temizle','Clear everything'])}</button></div>`;
    };
    const sentence = r => S.lang === 'tr' ? `${r.v} nedeniyle ${r.e}, ${r.s} varlığını etkileyebilir; sonuç: ${r.k}.` : `Because of ${r.v}, ${r.e} could affect ${r.s}, resulting in ${r.k}.`;
    box.onsubmit = ev => { ev.preventDefault(); const f = ev.target;
      if (f.matches('[data-add]')) st.a.push({n:f.n.value.trim(), c:+f.c.value});
      else { const g = id => $('#'+id, f).value.trim(); if (!g('v') || !g('e') || !g('s') || !g('k')) return; st.r.push({v:g('v'), e:g('e'), s:g('s'), k:g('k'), l:+g('l'), i:+g('i')}); }
      draw(); };
    box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.keep !== undefined) { const x = st.a[d.keep]; if (x.keep || st.a.filter(y => y.keep).length < 3) x.keep = !x.keep; }
      else if (d.del !== undefined) st.a.splice(d.del, 1);
      else if (d.rdel !== undefined) st.r.splice(d.rdel, 1);
      else if (d.clear !== undefined) { st.a = []; st.r = []; }
      else if (d.copy !== undefined) return S.copy([...CATS.map((c,i) => t(c) + ': ' + st.a.filter(x => x.c === i).map(x => x.n).join(', ')), '', ...st.r.map((r,n) => (n+1) + '. ' + sentence(r))].join('\n'), b);
      else return;
      draw(); };
    draw();
  }

  /* ---------- 2. Olay tatbikatı ---------- */
  /* Her adım: durum, seçenekler [metin, doğru mu, geri bildirim] */
  const o = (tr, en, ok, ftr, fen) => ({x:[tr,en], ok, f:[ftr,fen]});
  const DRILLS = [
    {name:['Fidye yazılımı','Ransomware'], steps:[
      {q:['Sabah ortak sürücüdeki dosyalar açılmıyor; ekranda ödeme isteyen bir not var.','In the morning, files on the shared drive will not open and a ransom note is on screen.'], o:[
        o('Bilgisayarı ağdan ayırır, BT’ye haber veririm.','Disconnect the computer from the network and tell IT.',true,'Yayılmayı sınırlar ve kanıtı korur.','Limits spread and preserves evidence.'),
        o('Dosyaları silip yeniden başlatırım.','Delete the files and reboot.',false,'Kanıt kaybolur, yayılma sürebilir.','Evidence is lost and spread may continue.'),
        o('Notu kimseye söylemeden ödemeyi araştırırım.','Quietly look into paying.',false,'Bildirim gecikir; ödeme verinin döneceğini garanti etmez.','Reporting is delayed and payment guarantees nothing.')]},
      {q:['BT, bir cihaz bilgisayarının da etkilendiğinden şüpheleniyor. Deney sürüyor.','IT suspects an instrument computer is also affected. An experiment is running.'], o:[
        o('Deney bitsin, sonra bakarız.','Let the experiment finish, then look.',false,'Etkilenmiş cihaz yayılmaya ve bozuk veriye yol açabilir.','An affected device can spread the attack and corrupt data.'),
        o('Güvenlik ve numune durumunu değerlendirip cihazı ağdan ayırırım; durumu kaydederim.','Check safety and sample status, isolate the device and record the state.',true,'Fiziksel güvenlik, numune ve ağ birlikte ele alınır.','Safety, samples and network are handled together.'),
        o('Cihazın fişini hemen çekerim.','Pull the plug at once.',false,'Numune ve cihaz güvenliği değerlendirilmeden kesmek zarar verebilir.','Cutting power without checking safety can cause harm.')]},
      {q:['Sistem temizlendi. Yedekten dönülecek.','Systems are clean. Time to restore from backup.'], o:[
        o('Son yedeği doğrudan üretim sistemine yüklerim.','Load the latest backup straight into production.',false,'Yedek de etkilenmiş olabilir; önce doğrulayın.','The backup may be affected too; verify first.'),
        o('Ayrı tutulan yedeği önce yalıtılmış ortamda sınar, sonra dönerim.','Test the separated backup in isolation first, then restore.',true,'Geri yüklemesi denenmiş yedek güvenilirdir.','A tested restore is a trustworthy backup.'),
        o('Katılımcılardan dosyaların kendi kopyalarını toplarım.','Collect copies people kept themselves.',false,'Sürüm ve bütünlük doğrulanamaz.','Versions and integrity cannot be verified.')]}]},
    {name:['Servis firmasının erişimi','Vendor access'], steps:[
      {q:['Cihaz servisi “acil bakım” için uzaktan erişim parolası istiyor.','The instrument vendor asks for a remote access password for “urgent maintenance”.'], o:[
        o('Telefondaki kişiye yönetici parolasını söylerim.','Give the admin password over the phone.',false,'Kimlik doğrulanmadan parola verilmez.','Never hand out a password to an unverified caller.'),
        o('Kayıtlı numaradan firmayı geri arayıp talebi doğrularım.','Call the vendor back on the number on file.',true,'Bağımsız kanaldan doğrulama.','Verification through an independent channel.'),
        o('E-postadaki bağlantıdan araç indiririm.','Download the tool from the emailed link.',false,'Doğrulanmamış bağlantı saldırı yolu olabilir.','An unverified link can be the attack path.')]},
      {q:['Talep gerçek çıktı. Erişim nasıl açılır?','The request is genuine. How do you grant access?'], o:[
        o('Süreli, kişiye özel ve izlenen bir hesapla.','With a time-limited, named and monitored account.',true,'En az yetki ve izlenebilirlik.','Least privilege and traceability.'),
        o('Ortak laboratuvar hesabıyla.','With the shared lab account.',false,'Kimin ne yaptığı bilinemez.','Nobody can tell who did what.'),
        o('Kalıcı bir hesap açarım, tekrar uğraşmayız.','Create a permanent account to save time later.',false,'Unutulan hesap açık kapıdır.','A forgotten account is an open door.')]},
      {q:['Bakım bitti.','Maintenance is done.'], o:[
        o('Hesap kalsın.','Leave the account.',false,'Erişim iş bitince kapatılmalıdır.','Access should close when the work ends.'),
        o('Erişimi kapatır, yapılanı kayda geçiririm.','Close access and record what was done.',true,'Erişimin yaşam döngüsü tamamlanır.','Completes the access life cycle.'),
        o('Parolayı bir nota yazar saklarım.','Keep the password on a note.',false,'Yazılı parola yeni bir zayıflıktır.','A written password is a new weakness.')]}]},
    {name:['Ham hasta verisi isteyen ortak','Partner asks for raw patient data'], steps:[
      {q:['Yeni bir yurt dışı ortak, bu gece ham ve yayımlanmamış hasta verisi gönderirseniz ortak yazarlık öneriyor.','A new overseas partner offers co-authorship if you email raw, unpublished patient data tonight.'], o:[
        o('Fırsatı kaçırmamak için gönderirim.','Send it so as not to miss out.',false,'Acele baskısı uyarı işaretidir.','Pressure to hurry is a warning sign.'),
        o('Dururum; yetki, onam ve anlaşmayı kontrol ederim.','Pause and check authority, consent and agreement.',true,'Önce yetki, sonra paylaşım.','Authority first, sharing second.'),
        o('İsimleri silip gönderirim.','Remove names and send.',false,'Takma adlandırma anonimleştirme değildir.','Pseudonymisation is not anonymisation.')]},
      {q:['Kime danışırsınız?','Whom do you consult?'], o:[
        o('Araştırma ofisi, veri koruma ve danışmanım.','Research office, data protection and my supervisor.',true,'Kurumsal destek erken istenmelidir.','Ask for institutional support early.'),
        o('Yalnız laboratuvar arkadaşım.','Only a labmate.',false,'Yetkili birimler bilmeli.','The responsible offices need to know.'),
        o('Kimseye; bu benim verim.','No one; it is my data.',false,'Hasta verisi kişisel veridir; sahipliği tek başınıza değildir.','Patient data is personal data, not yours alone.')]},
      {q:['Paylaşım onaylandı. Nasıl gönderilir?','Sharing is approved. How do you send it?'], o:[
        o('Kişisel bulut bağlantısıyla.','Through a personal cloud link.',false,'Onaylı olmayan ortam denetlenemez.','Unapproved storage cannot be controlled.'),
        o('Gereken en az veriyi, onaylı güvenli kanaldan gönderip kayda geçiririm.','Send the minimum needed through an approved secure route and record it.',true,'Sınıflandır, en aza indir, güvenli aktar, kaydet.','Classify, minimise, transfer securely, record.'),
        o('E-postaya ek olarak.','As an email attachment.',false,'Hassas veri için uygun değildir.','Not suitable for sensitive data.')]}]},
    {name:['Oltalama e-postası','Phishing email'], steps:[
      {q:['“Kütüphane erişiminiz bugün kapanacak, giriş yapın” diyen bir e-posta geldi.','An email says “your library access closes today, sign in”.'], o:[
        o('Bağlantıya tıklayıp bakarım.','Click the link to see.',false,'Sahte giriş sayfası parolayı alabilir.','A fake sign-in page can capture your password.'),
        o('Bağlantıya dokunmadan, bildiğim adresten kendim giriş yaparım.','Leave the link and sign in from the address I know.',true,'Bağımsız yoldan kontrol.','Check through your own route.'),
        o('Meslektaşlarıma iletirim.','Forward it to colleagues.',false,'Oltalamayı yayar.','Spreads the phishing.')]},
      {q:['Bir meslektaşınız tıklayıp parolasını girdiğini söylüyor.','A colleague says they clicked and typed their password.'], o:[
        o('Parolayı hemen değiştirmesine ve BT’ye bildirmesine yardım ederim.','Help them change the password and report to IT now.',true,'Erken bildirim zararı küçültür.','Early reporting limits damage.'),
        o('Bir şey olmazsa söylemeye gerek yok.','Say nothing unless something happens.',false,'Sessizlik saldırgana zaman kazandırır.','Silence buys the attacker time.'),
        o('Onu uyarır, dikkatsizliğini herkese anlatırım.','Scold them in front of everyone.',false,'Suçlayan kültür bildirimi azaltır.','Blame stops people reporting.')]},
      {q:['Bundan sonra en güçlü önlem hangisi?','What is the strongest protection from now on?'], o:[
        o('Daha uzun parola.','A longer password.',false,'Yararlı ama çalınabilir.','Helpful, but can still be stolen.'),
        o('Parolayı ayda bir değiştirmek.','Changing it monthly.',false,'Oltalamayı durdurmaz.','Does not stop phishing.'),
        o('Oltalamaya dayanıklı çok faktörlü doğrulama (donanım anahtarı).','Phishing-resistant multi-factor authentication (hardware key).',true,'Anahtar sahte sitede imza atmaz.','The key will not sign for a fake site.')]}]}
  ];
  function drill(box){
    let d = null, n = 0, right = 0, picked = null;
    const draw = () => {
      if (d === null) { box.innerHTML = `<p>${t(['Bir senaryo seçin. Bu senaryolar eğitim için hazırlanmış örneklerdir; kurumunuzun olay planının yerine geçmez.','Pick a scenario. These are training examples and do not replace your institution’s incident plan.'])}</p><div class="tiles">${DRILLS.map((s,i) => `<button type="button" data-d="${i}">${t(s.name)}</button>`).join('')}</div>`; return; }
      const sc = DRILLS[d];
      if (n >= sc.steps.length) { box.innerHTML = `<h2>${right}/${sc.steps.length} ${t(['doğru karar','good decisions'])}</h2><p>${t(['Kendi laboratuvarınızda bu durumda kimi arayacağınız yazılı mı?','Is it written down whom you would call in your own laboratory?'])}</p><button type="button" class="btn primary" data-back>${t(['Başka senaryo','Another scenario'])}</button>`; return; }
      const st = sc.steps[n];
      box.innerHTML = `<p class="mini">${t(sc.name)}: ${n+1}/${sc.steps.length}</p><h2>${t(st.q)}</h2><div class="opts">${st.o.map((c,i) => `<button type="button" class="opt ${picked !== null && c.ok ? 'good' : ''} ${picked === i && !c.ok ? 'bad' : ''}" data-o="${i}" ${picked !== null ? 'disabled' : ''}><span class="otxt">${t(c.x)}</span></button>`).join('')}</div>
        ${picked !== null ? `<p class="feedback" role="status"><b>${st.o[picked].ok ? t(['Doğru.','Right.']) : t(['Daha iyisi var.','There is a better choice.'])}</b> ${t(st.o[picked].f)}</p><button type="button" class="btn primary" data-next>${t(['Devam','Continue'])}</button>` : ''}`;
    };
    box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; const x = b.dataset;
      if (x.d !== undefined) { d = +x.d; n = 0; right = 0; picked = null; }
      else if (x.o !== undefined) { picked = +x.o; if (DRILLS[d].steps[n].o[picked].ok) right++; }
      else if (x.next !== undefined) { n++; picked = null; }
      else if (x.back !== undefined) d = null;
      draw(); };
    draw();
  }

  /* ---------- Kontrol listeleri (yedek, işbirliği, bütünlük) ---------- */
  function checklist(key, intro, items, verdict){
    return box => {
      const st = load(key, {name:'', c:[]});
      const out = () => { const done = items.filter((_,i) => st.c[i]).length; $('.verdict', box).innerHTML = verdict(st.c, done, items.length); $('.meter i', box).style.width = done/items.length*100 + '%'; };
      box.innerHTML = `<p>${t(intro)}</p>${field('nm', t(['Neyi kontrol ediyorsunuz? (veri seti, proje, ortak)','What are you checking? (data set, project, partner)']), st.name)}
        ${items.map((x,i) => `<label class="check big"><input type="checkbox" data-i="${i}" ${st.c[i] ? 'checked' : ''}><span>${t(x)}</span></label>`).join('')}
        <div class="meter"><i></i></div><div class="verdict" role="status"></div><div class="row">${copyBtn()}</div>`;
      box.oninput = ev => { const e = ev.target; if (e.id === 'nm') st.name = e.value; else if (e.dataset.i !== undefined) st.c[e.dataset.i] = e.checked; save(key, st); out(); };
      box.onclick = ev => { const b = ev.target.closest('[data-copy]'); if (b) S.copy([st.name, ...items.map((x,i) => (st.c[i] ? '[x] ' : '[ ] ') + t(x))].join('\n'), b); };
      out();
    };
  }
  const backup = checklist('backup', ['3-2-1-1-0 kuralıyla bir veri setinin yedeğini sınayın.','Test the backup of one data set against the 3-2-1-1-0 rule.'], [
    ['3 kopya var (asıl ve iki yedek).','There are 3 copies (the original and two backups).'],
    ['Kopyalar 2 farklı ortamda.','Copies are on 2 different kinds of media.'],
    ['1 kopya binanın dışında.','1 copy is off site.'],
    ['1 kopya çevrimdışı ya da değiştirilemez.','1 copy is offline or immutable.'],
    ['Geri yükleme denendi ve 0 hata verdi.','A restore was tested with 0 errors.']],
    (c, done, n) => done === n ? t(['<b>Kural tam karşılanıyor.</b> Geri yükleme denemesini düzenli yineleyin.','<b>The rule is fully met.</b> Repeat the restore test regularly.'])
      : !c[4] ? t(['<b>Denenmemiş yedek bir varsayımdır.</b> İlk işiniz bir dosyayı geri yüklemeyi denemek olsun.','<b>An untested backup is an assumption.</b> Start by restoring one file.'])
      : !c[3] ? t(['<b>Fidye yazılımına açık.</b> Saldırganın ulaşamayacağı bir kopya ekleyin.','<b>Exposed to ransomware.</b> Add a copy an attacker cannot reach.'])
      : t([`<b>${n-done} koşul eksik.</b>`,`<b>${n-done} condition(s) missing.</b>`]));
  const collab = checklist('collab', ['Uluslararası bir işbirliğine başlamadan önce işaretleyin. Bu resmî bir puanlama değildir.','Tick before starting an international collaboration. This is not an official scoring system.'], [
    ['Yasal ortağı ve fonu veren kurumu biliyorum.','I know the legal partner and who funds the work.'],
    ['Araştırmanın ve çıktıların kullanım amacı açık.','The intended use of the research and outputs is clear.'],
    ['Veriye, tesise, numuneye ve yönteme kimin erişeceği belli.','It is defined who can access data, facilities, samples and methods.'],
    ['Etik onay ve onam koşulları paylaşımı kapsıyor.','Ethics approval and consent cover the sharing.'],
    ['Veri ve materyal transfer anlaşmaları hazır.','Data and material transfer agreements are in place.'],
    ['Fikri mülkiyet, yazarlık ve yayın koşulları konuşuldu.','IP, authorship and publication terms are agreed.'],
    ['İhracat kontrolü ve yaptırım gereklilikleri soruldu.','Export control and sanctions requirements were checked.'],
    ['Onaylı ve güvenli aktarım yolu kullanılacak.','An approved, secure transfer route will be used.']],
    (c, done, n) => done === n ? t(['<b>Temel sorular yanıtlı.</b> Kapsam, ortak ya da erişim değişirse yeniden bakın.','<b>The basic questions are answered.</b> Reassess if scope, partner or access changes.']) : t([`<b>${n-done} soru açık.</b> Paylaşmadan önce araştırma ofisine danışın.`,`<b>${n-done} question(s) open.</b> Consult your research office before sharing.`]));
  const integrity = checklist('integrity', ['Makaleyi göndermeden önce bir şekil ya da veri seti için işaretleyin.','Tick for one figure or data set before submitting a manuscript.'], [
    ['Her şeklin özgün ham dosyasını bulabiliyorum.','I can locate the original raw file for every figure.'],
    ['Tüm işleme ve dışlama adımlarını yeniden kurabiliyorum.','I can reconstruct every processing and exclusion step.'],
    ['n değerleri bağımsız deney birimlerini gösteriyor.','n values represent independent experimental units.'],
    ['Şekil altı, yöntem ve istatistik çıktıları tutarlı.','Legends, methods and statistical outputs are consistent.'],
    ['Görüntü ayarları tüm gruplara aynı uygulandı ve belirtildi.','Image adjustments were applied equally and disclosed.'],
    ['Ham, çalışma ve çıktı dosyaları ayrı klasörlerde.','Raw, working and output files are kept separate.'],
    ['Bir ortak yazar bana sormadan doğrulayabilir.','A co-author could verify it without asking me.']],
    (c, done, n) => done === n ? t(['<b>Denetim tamam.</b>','<b>Audit complete.</b>']) : t([`<b>${done}/${n}.</b> Eksikleri göndermeden önce kapatın.`,`<b>${done}/${n}.</b> Close the gaps before you submit.`]));

  /* ---------- YZ kullanım kontrolü ---------- */
  function aiCheck(box){
    const st = load('ai', {f:{}, c:''});
    const CLASSES = [['Kamuya açık','Public'],['Kurum içi','Internal'],['Gizli / yayımlanmamış','Confidential / unpublished'],['Kişisel ya da hassas','Personal or sensitive']];
    const Q = [['task',['Görev: Yapay zekâdan ne istiyorum?','Task: What am I asking it to do?']],['data',['Veri: Ne paylaşıyorum?','Data: What am I sharing?']],['risk',['Risk: Çıktı yanlışsa ne olur?','Risk: What if the output is wrong?']],['verify',['Doğrulama: Nasıl kontrol edeceğim?','Verify: How will I check it?']],['record',['Kayıt: Süreci nasıl belgeleyeceğim?','Record: How will I document it?']]];
    const out = () => { const n = Q.filter(([k]) => (st.f[k] || '').trim()).length, c = st.c;
      $('.verdict', box).innerHTML = c === '' ? t(['Önce veri sınıfını seçin.','Choose the data class first.'])
        : +c >= 2 ? t(['<b>Dış bir araca yüklemeden durun.</b> Yetkinizi, platform koşullarını ve kurum politikasını kontrol edin.','<b>Stop before uploading to an external tool.</b> Check your authority, the platform terms and institutional policy.'])
        : n < 5 ? t([`<b>${5-n} soru yanıtsız.</b>`,`<b>${5-n} question(s) unanswered.</b>`]) : t(['<b>Beş soru yanıtlı.</b> Çıktıyı yine de kaynağından doğrulayın.','<b>All five answered.</b> Still verify the output at its source.']); };
    box.innerHTML = `<p>${t(['Çalıştayda önerilen beş soru. Resmî bir NIST ya da WHO çerçevesi değildir.','The five questions proposed at the workshop. Not an official NIST or WHO framework.'])}</p>
      <label class="notelab">${t(['Veri sınıfı','Data class'])}<select id="cls"><option value="">${t(['Seçin','Choose'])}</option>${CLASSES.map((c,i) => `<option value="${i}" ${st.c === String(i) ? 'selected' : ''}>${t(c)}</option>`).join('')}</select></label>
      ${Q.map(([k,l]) => field('q-'+k, t(l), st.f[k], 2)).join('')}<div class="verdict" role="status"></div><div class="row">${copyBtn()}</div>`;
    box.oninput = ev => { const e = ev.target; if (e.id === 'cls') st.c = e.value; else st.f[e.id.slice(2)] = e.value; save('ai', st); out(); };
    box.onclick = ev => { const b = ev.target.closest('[data-copy]'); if (b) S.copy(Q.map(([k,l]) => t(l) + '\n' + (st.f[k] || '')).join('\n\n'), b); };
    out();
  }

  /* ---------- Oltalama tanıma ---------- */
  const MAIL = [
    ['BT Destek <destek@universite-giris.com>',['Posta kutunuz dolu','Your mailbox is full'],['2 saat içinde doğrulamazsanız hesabınız silinecek. Buradan giriş yapın.','Verify within 2 hours or your account will be deleted. Sign in here.'],true,['Kuruma ait olmayan alan adı, süre baskısı, giriş bağlantısı.','Not the institution’s domain, time pressure, a sign-in link.']],
    ['Laboratuvar sorumlusu',['Haftalık toplantı','Weekly meeting'],['Toplantı perşembe aynı saatte. Gündem ortak klasörde.','The meeting is Thursday at the usual time. The agenda is in the shared folder.'],false,['Bağlantı, ek, ödeme ya da parola isteği yok.','No link, attachment, payment or password request.']],
    ['Konferans Sekreteryası <noreply@conf-invite.info>',['Davetli konuşmacı seçildiniz','You are selected as invited speaker'],['Kaydı tamamlamak için ekteki formu açıp makroları etkinleştirin.','Open the attached form and enable macros to register.'],true,['Beklenmeyen davet ve makro isteği.','Unexpected invitation asking you to enable macros.']],
    ['Tedarikçi <fatura@reaktif-tedarik.co>',['Hesap numaramız değişti','Our bank account has changed'],['Bekleyen ödemeyi bugün yeni hesaba yapın.','Please pay the pending invoice to the new account today.'],true,['Ödeme bilgisi değişikliği bilinen numaradan doğrulanmalı.','Changes to payment details must be verified on a known number.']],
    ['Kütüphane',['Bakım duyurusu','Maintenance notice'],['Cumartesi gecesi veri tabanlarına erişim kesintili olabilir. Bir işlem yapmanız gerekmiyor.','Database access may be interrupted on Saturday night. No action is needed.'],false,['Yalnız bilgilendirme; sizden bir şey istemiyor.','Information only; it asks nothing of you.']],
    ['“Danışman hocanız” <hoca.acil@gmail.com>',['Acil, toplantıdayım','Urgent, I am in a meeting'],['Yayımlanmamış veri setini hemen bu adrese yolla, arama.','Send the unpublished data set to this address now, do not call.'],true,['Kişisel adres, acele ve aramayı engelleme.','Personal address, urgency and a ban on calling.']]
  ];
  function phishing(box){
    let n = 0, score = 0, ans = null;
    const draw = () => {
      if (n >= MAIL.length) { box.innerHTML = `<h2>${score}/${MAIL.length}</h2><p>${t(['Şüphede kalırsanız tıklamayın; bildiğiniz bir yoldan doğrulayın ve bildirin.','If in doubt, do not click; verify through a route you know and report it.'])}</p><button type="button" class="btn primary" data-again>${t(['Yeniden','Again'])}</button>`; return; }
      const m = MAIL[n];
      box.innerHTML = `<p class="mini">${n+1}/${MAIL.length}</p><div class="mail"><small>${esc(S.lang === 'en' ? m[0].replace('BT Destek','IT Support').replace('Laboratuvar sorumlusu','Lab manager').replace('Konferans Sekreteryası','Conference office').replace('Tedarikçi','Supplier').replace('Kütüphane','Library').replace('“Danışman hocanız”','“Your supervisor”') : m[0])}</small><h3>${t(m[1])}</h3><p>${t(m[2])}</p></div>
        ${ans === null ? `<div class="row"><button type="button" class="btn primary" data-a="1">${t(['Oltalama','Phishing'])}</button><button type="button" class="btn" data-a="0">${t(['Güvenli görünüyor','Looks safe'])}</button></div>`
        : `<p class="feedback" role="status"><b>${ans === m[3] ? t(['Doğru.','Right.']) : t(['Yanıldınız.','Not quite.'])}</b> ${t(m[4])}</p><button type="button" class="btn primary" data-next>${t(['Devam','Continue'])}</button>`}`;
    };
    box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.a !== undefined) { ans = b.dataset.a === '1'; if (ans === MAIL[n][3]) score++; }
      else if (b.dataset.next !== undefined) { n++; ans = null; }
      else if (b.dataset.again !== undefined) { n = 0; score = 0; ans = null; }
      draw(); };
    draw();
  }

  /* ---------- SOP oluşturucu ---------- */
  function sop(box){
    const st = load('sop', {});
    const F = [['title',['SOP başlığı','SOP title'],0],['purpose',['Amaç','Purpose'],2],['scope',['Kapsam (hangi laboratuvar, sistem, kişiler)','Scope (which lab, systems, people)'],2],['roles',['Sorumlular','Roles and responsibilities'],2],['steps',['Adımlar (her satıra bir adım)','Steps (one per line)'],6],['incident',['Sorun olursa: kime, nasıl bildirilir','If something goes wrong: whom to tell and how'],2],['evidence',['Tutulacak kayıtlar (kanıt)','Records to keep (evidence)'],2],['review',['Gözden geçirme sıklığı ve onaylayan','Review interval and approver'],0]];
    const doc = () => F.map(([k,l]) => k === 'title' ? (st.title || t(l)).toUpperCase() : t(l).replace(/ \(.*\)/,'') + '\n' + (k === 'steps' ? (st.steps || '').split('\n').filter(x => x.trim()).map((x,i) => `${i+1}. ${x.trim()}`).join('\n') || '—' : st[k] || '—')).join('\n\n');
    box.innerHTML = `<p>${t(['Alanları doldurun; belge aşağıda oluşur. Kurum onayı olmadan yürürlükte sayılmaz. Parola ve IP adresi yazmayın.','Fill in the fields and the document builds below. It is not in force without institutional approval. Do not enter passwords or IP addresses.'])}</p>
      ${F.map(([k,l,r]) => field('s-'+k, t(l), st[k], r)).join('')}<pre class="doc"></pre><div class="row">${copyBtn()}</div>`;
    const out = () => $('.doc', box).textContent = doc();
    box.oninput = ev => { st[ev.target.id.slice(2)] = ev.target.value; save('sop', st); out(); };
    box.onclick = ev => { const b = ev.target.closest('[data-copy]'); if (b) S.copy(doc(), b); };
    out();
  }

  /* ---------- CSF 2.0 gezgini ---------- */
  function csf(box){
    let fn = '', q = '';
    box.innerHTML = `<p>${t(['NIST Cybersecurity Framework 2.0’ın 106 alt kategorisi. ★ bu projenin odak işaretidir. Kaynak: NIST CSWP 29, doi:10.6028/NIST.CSWP.29.','The 106 subcategories of NIST Cybersecurity Framework 2.0. ★ marks this project’s focus items. Source: NIST CSWP 29, doi:10.6028/NIST.CSWP.29.'])}</p>
      <input type="text" id="cq" placeholder="${t(['Ara: yedek, erişim, PR.DS','Search: backup, access, PR.DS'])}" aria-label="${t(['Ara','Search'])}">
      <div class="row">${['', ...Object.keys(window.FN)].map(k => `<button type="button" class="fn-tab" data-fn="${k}">${k ? `<b>${k}</b> ${esc(window.FN[k][S.lang])}` : t(['Tümü','All'])}</button>`).join('')}</div><div class="results"></div>`;
    const out = () => { const low = s => s.toLocaleLowerCase(S.lang);
      const hit = window.CSF.filter(c => (!fn || c.fn === fn) && (!q || low([c.id, c[S.lang], c.off, c.catTr, c.catEn].join(' ')).includes(low(q))));
      $$('[data-fn]', box).forEach(b => b.classList.toggle('on', b.dataset.fn === fn));
      $('.results', box).innerHTML = `<p class="mini">${hit.length} ${t(['madde','items'])}</p>` + hit.map(c => `<div class="subdef card"><b>${c.id}${c.star ? ' ★' : ''}</b> <span class="cat">${esc(S.lang === 'tr' ? c.catTr : c.catEn)}</span><p>${esc(c[S.lang])}</p><p class="off" lang="en">${esc(c.off)}</p></div>`).join(''); };
    box.oninput = ev => { q = ev.target.value.trim(); out(); };
    box.onclick = ev => { const b = ev.target.closest('[data-fn]'); if (b) { fn = b.dataset.fn; out(); } };
    out();
  }

  /* ---------- Bilgi testi: [soru, [seçenekler], doğru sırası, açıklama] ---------- */
  const q = (tq, eq, opts, a, te, ee) => ({q:[tq,eq], o:opts, a, e:[te,ee]});
  const QUIZ = [
    q('Biyoemniyet neyi amaçlar?','What is the aim of biosecurity?',[['Kazayla maruziyeti önlemek','Preventing accidental exposure'],['Materyali kayıp, hırsızlık ve kötüye kullanımdan korumak','Protecting material from loss, theft and misuse'],['Atık maliyetini azaltmak','Cutting waste costs']],1,'Kazayla maruziyeti önlemek biyogüvenliğin işidir.','Preventing accidental exposure is biosafety.'),
    q('Siberbiyogüvenlik neyi birlikte ele alır?','What does cyberbiosecurity bring together?',[['Siber olayların biyolojik güvenlik, araştırma bütünlüğü ve halk sağlığına etkisini','The effects of cyber incidents on biological security, research integrity and public health'],['Yalnız ağ donanımını','Network hardware only'],['Yalnız laboratuvar atığını','Laboratory waste only']],0,'Sorun yalnız bir BT sorunu değildir.','It is not only an IT problem.'),
    q('Hangisi görünmeyen bir laboratuvar varlığıdır?','Which is a hidden laboratory asset?',[['Santrifüj','Centrifuge'],['Örnek metadata’sı','Sample metadata'],['Tezgâh','Bench']],1,'Metadata olmadan örnek bilimsel değerini yitirebilir.','Without metadata a sample can lose its scientific value.'),
    q('İyi bir risk cümlesinde ne bulunur?','What belongs in a good risk statement?',[['Yalnız tehdidin adı','Just the threat’s name'],['Zayıflık, olay, varlık, sonuç','Vulnerability, event, asset, consequence'],['Yalnız maliyet','Just the cost']],1,'“Siber saldırı” tek başına eyleme dönüşmez.','“Cyber attack” alone leads to no action.'),
    q('En az yetki ilkesi nedir?','What is least privilege?',[['Herkese yönetici yetkisi','Admin rights for everyone'],['Yalnız gereken erişim, yalnız gereken süre','Only the access needed, only as long as needed'],['Ortak tek hesap','One shared account']],1,'Ayrılan kişinin hesabı da kapatılır.','Accounts of people who leave are closed too.'),
    q('3-2-1 yedek kuralındaki 1 neyi anlatır?','What is the “1” in the 3-2-1 backup rule?',[['Bir kopya ayrı ya da çevrimdışı','One copy kept separate or offline'],['Yılda bir yedek','One backup a year'],['Tek disk','A single disk']],0,'Ayrı kopya fidye yazılımına karşı korur.','A separate copy protects against ransomware.'),
    q('Saldırı zincirinde hangisi doğrudur?','Which is true of the attack chain?',[['Tüm halkalar korunmadıkça savunma işe yaramaz','Defence fails unless every link is protected'],['Erken bir halkayı kırmak gerisini durdurur','Breaking an early link stops the rest'],['Yalnız son halka önemlidir','Only the last link matters']],1,'Keşiften sızmaya her halka bir kırılma noktasıdır.','Every link from reconnaissance on is a place to break it.'),
    q('Parolaya karşı oltalamaya en dayanıklı ek önlem hangisi?','Which addition to a password best resists phishing?',[['SMS kodu','SMS code'],['Donanım güvenlik anahtarı','Hardware security key'],['Güvenlik sorusu','Security question']],1,'Anahtar sahte alan adında imza atmaz.','The key will not sign for a fake domain.'),
    q('Cihaz bilgisayarları için neden ayrı önlem gerekir?','Why do instrument computers need special care?',[['Üretici yazılımı yüzünden uzun süre yamasız kalabilirler','Vendor software can keep them unpatched for long'],['Elektriği az kullanırlar','They use little power'],['İnternete hiç bağlanmazlar','They are never connected']],0,'Ağ bölütleme ve erişim kontrolü önem kazanır.','Segmentation and access control matter more.'),
    q('Takma adlandırılmış hasta verisi anonim midir?','Is pseudonymised patient data anonymous?',[['Evet','Yes'],['Hayır','No'],['Yalnız yurt içinde','Only domestically']],1,'Kimlik yeniden bağlanabileceği için kişisel veri olmayı sürdürebilir.','It can be re-linked, so it may remain personal data.'),
    q('Yayımlanmamış genom verisini dış bir YZ aracına yüklemeden önce ne yapılır?','Before uploading unpublished genomic data to an external AI tool?',[['Yetki, platform koşulları ve kurum politikası kontrol edilir','Check authority, platform terms and policy'],['Dosya adı değiştirilir','Rename the file'],['Hiçbir şey','Nothing']],0,'Veriye erişim izni, paylaşma izni değildir.','Permission to access is not permission to share.'),
    q('YZ’nin verdiği bir kaynakla ne yapmalı?','What to do with a reference given by AI?',[['Doğrudan atıf vermek','Cite it directly'],['Var olduğunu ve iddiayı desteklediğini özgün metinden doğrulamak','Verify it exists and supports the claim in the original'],['Yazar adına bakmak yeter','Checking the author name is enough']],1,'Akıcı metin yanlış iddiayı gizleyebilir.','Fluent text can hide a false claim.'),
    q('Psödoreplikasyon nedir?','What is pseudoreplication?',[['Aynı birimin ölçümlerini bağımsız n saymak','Counting measurements of one unit as independent n'],['Deneyi yinelemek','Repeating an experiment'],['Körleme yapmak','Blinding']],0,'Biyolojik ve teknik tekrar ayrılmalıdır.','Biological and technical replicates must be separated.'),
    q('Ham veri dosyası için doğru uygulama hangisi?','What is right for raw data files?',[['Üzerinde doğrudan düzeltme','Edit them directly'],['Salt okunur saklamak, kopya üzerinde çalışmak','Keep read-only and work on copies'],['Analizden sonra silmek','Delete after analysis']],1,'Her dönüşüm izlenebilir kalmalı.','Every transformation must stay traceable.'),
    q('NIST CSF 2.0’da kaç işlev vardır?','How many functions does NIST CSF 2.0 have?',[['4','4'],['5','5'],['6','6']],2,'Yönetişim, Tanımlama, Koruma, Tespit, Müdahale, Kurtarma.','Govern, Identify, Protect, Detect, Respond, Recover.'),
    q('Ramak kala olayları bildirmek neden önemlidir?','Why report near misses?',[['Suçluyu bulmak için','To find someone to blame'],['Aynı hatanın tekrarını önlemek için','To stop the same mistake recurring'],['Gerek yoktur','There is no need']],1,'Cezalandırıcı olmayan bildirim öğrenmeyi sağlar.','Non-punitive reporting enables learning.')
  ];
  function quiz(box){
    let n = 0, score = 0, pick = null;
    const draw = () => {
      if (n >= QUIZ.length) { box.innerHTML = `<h2>${score}/${QUIZ.length}</h2><p>${score >= 13 ? t(['Temeller sağlam.','The basics are solid.']) : t(['Program sayfasındaki oturumlara bir daha göz atın.','Take another look at the sessions on the programme page.'])}</p><button type="button" class="btn primary" data-again>${t(['Yeniden çöz','Try again'])}</button>`; return; }
      const x = QUIZ[n];
      box.innerHTML = `<p class="mini">${n+1}/${QUIZ.length}</p><h2>${t(x.q)}</h2><div class="opts">${x.o.map((_,k) => { const i = (k + n*2 + Math.floor(n/3)) % x.o.length, c = x.o[i]; return `<button type="button" class="opt ${pick !== null && i === x.a ? 'good' : ''} ${pick === i && i !== x.a ? 'bad' : ''}" data-o="${i}" ${pick !== null ? 'disabled' : ''}><span class="otxt">${t(c)}</span></button>`; }).join('')}</div>
        ${pick !== null ? `<p class="feedback" role="status"><b>${pick === x.a ? t(['Doğru.','Right.']) : t(['Yanlış.','Not right.'])}</b> ${t(x.e)}</p><button type="button" class="btn primary" data-next>${t(['Devam','Continue'])}</button>` : ''}`;
    };
    box.onclick = ev => { const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.o !== undefined) { pick = +b.dataset.o; if (pick === QUIZ[n].a) score++; }
      else if (b.dataset.next !== undefined) { n++; pick = null; }
      else if (b.dataset.again !== undefined) { n = 0; score = 0; pick = null; }
      draw(); };
    draw();
  }

  /* ---------- Sözlük ---------- */
  const G = [
    ['Açık analizi','Gap analysis','Mevcut durum ile hedef arasındaki farkın incelenmesi.','Study of the difference between current and target state.'],
    ['Biyoemniyet','Biosecurity','Biyolojik materyali kayıp, hırsızlık ve kötüye kullanımdan koruma.','Protecting biological material from loss, theft and misuse.'],
    ['Biyogüvenlik','Biosafety','İstem dışı maruziyeti ve salımı önleme.','Preventing unintended exposure and release.'],
    ['Çift kullanım','Dual use','Aynı bilginin hem yararlı hem zararlı amaçla kullanılabilmesi.','Knowledge usable for both beneficial and harmful ends.'],
    ['Çok faktörlü doğrulama','Multi-factor authentication','Girişte parolaya ek olarak ikinci bir kanıt isteme.','Requiring a second proof besides a password.'],
    ['Denetim izi','Audit trail','Kimin, neyi, ne zaman değiştirdiğinin kaydı.','Record of who changed what and when.'],
    ['En az yetki','Least privilege','Yalnız gereken erişimi, gereken süre kadar verme.','Granting only the access needed, for as long as needed.'],
    ['Fidye yazılımı','Ransomware','Verileri kilitleyip ödeme isteyen kötü amaçlı yazılım.','Malware that locks data and demands payment.'],
    ['İşletim teknolojisi (OT)','Operational technology (OT)','Fiziksel süreçleri izleyen ve yöneten sistemler.','Systems that monitor and control physical processes.'],
    ['LIMS','LIMS','Laboratuvar bilgi yönetim sistemi.','Laboratory information management system.'],
    ['MTA / DSA','MTA / DSA','Materyal transfer ve veri paylaşım anlaşmaları.','Material transfer and data sharing agreements.'],
    ['Oltalama','Phishing','Güvenilir görünerek bilgi ya da erişim elde etme girişimi.','Posing as trustworthy to obtain information or access.'],
    ['Ağ bölütleme','Network segmentation','Ağı parçalara ayırarak yayılmayı sınırlama.','Splitting a network to limit spread.'],
    ['Profil (CSF)','Profile (CSF)','Kuruluşun mevcut ya da hedef siber güvenlik sonuçları.','An organisation’s current or target cybersecurity outcomes.'],
    ['SOP','SOP','Standart işlem prosedürü: bir işin yazılı, onaylı yapılışı.','Standard operating procedure: the written, approved way to do a task.'],
    ['Takma adlandırma','Pseudonymisation','Kimliği bir kodla değiştirme; yeniden bağlanabilir.','Replacing identity with a code; re-linking is possible.'],
    ['Veri bütünlüğü','Data integrity','Verinin doğru, eksiksiz, tutarlı ve kaynağı belli olması.','Data that is accurate, complete, consistent and traceable.'],
    ['Yama','Patch','Bir açığı kapatan yazılım güncellemesi.','A software update that closes a flaw.']
  ];
  function glossary(box){
    box.innerHTML = `<input type="text" id="gq" placeholder="${t(['Terim ara','Search terms'])}" aria-label="${t(['Terim ara','Search terms'])}"><dl class="gloss"></dl>`;
    const out = v => { const k = S.lang === 'tr' ? 0 : 1, low = s => s.toLocaleLowerCase(S.lang);
      $('.gloss', box).innerHTML = G.slice().sort((a,b) => a[k].localeCompare(b[k], S.lang)).filter(g => low(g.join(' ')).includes(low(v))).map(g => `<div><dt>${g[k]} <small lang="${k ? 'tr' : 'en'}">${g[1-k]}</small></dt><dd>${g[2+k]}</dd></div>`).join('') || `<p>${t(['Eşleşen terim yok.','No matching term.'])}</p>`; };
    box.oninput = ev => out(ev.target.value.trim()); out('');
  }

  const TOOLS = [
    ['gap-board',['Gap Board: NIST açık analizi oyunu','Gap Board: NIST gap analysis game'],['Grupça oynanan senaryo oyunu. 12 ipucuyu sınıflayın, 6 alanı puanlayın, en kritik açıkları ve düzeltmeleri belirleyin.','A group scenario game. Sort 12 clues, score 6 domains, and pick the top gaps and fixes.'],'gap-board/index.html'],
    ['varlik',['Varlık haritası ve risk','Asset map and risk'],['Varlıklarınızı yazın, risk cümlesi kurun, matrise yerleştirin.','List assets, write risk statements, place them on a matrix.'],assets],
    ['tatbikat',['Olay tatbikatı','Incident drill'],['Dört senaryoda karar verin, sonucunu görün.','Make decisions in four scenarios and see what follows.'],drill],
    ['oltalama',['Oltalamayı tanı','Spot the phishing'],['Altı e-postayı ayırt edin.','Judge six emails.'],phishing],
    ['yedek',['Yedek planlayıcı','Backup planner'],['Yedeğinizi <em class="nb">3-2-1-1-0</em> kuralıyla sınayın.','Test your backup against <em class="nb">3-2-1-1-0</em>.'],backup],
    ['sop',['SOP oluşturucu','SOP builder'],['Laboratuvar prosedürünüzün taslağını çıkarın.','Draft your laboratory procedure.'],sop],
    ['yz',['YZ kullanım kontrolü','AI use check'],['Yapay zekâya sormadan önce beş soru.','Five questions before using AI.'],aiCheck],
    ['isbirligi',['İşbirliği ön kontrolü','Collaboration pre-check'],['Uluslararası ortaklıktan önce sekiz madde.','Eight items before an international partnership.'],collab],
    ['butunluk',['Veri bütünlüğü denetimi','Data integrity audit'],['Göndermeden önce yedi madde.','Seven items before you submit.'],integrity],
    ['csf',['NIST CSF 2.0 gezgini','NIST CSF 2.0 explorer'],['106 alt kategoriyi arayın.','Search all 106 subcategories.'],csf],
    ['test',['Bilgi testi','Knowledge quiz'],['16 soru, anında açıklama.','16 questions with instant explanations.'],quiz],
    ['sozluk',['Sözlük','Glossary'],['Temel terimler, iki dilde.','Key terms in both languages.'],glossary]
  ];
  const ICON = {'gap-board':'layout',varlik:'boxes',tatbikat:'siren',oltalama:'mail-warning',yedek:'database-backup',sop:'file-text',yz:'bot',isbirligi:'handshake',butunluk:'shield-check',csf:'search',test:'list-checks',sozluk:'book-open'};
  S.view('araclar', main => {
    main.innerHTML = `<section class="prog page"><div class="wrap"><h1>${t(['Araçlar','Tools'])}</h1><p>${t(['Yazdıklarınız yalnız bu tarayıcıda kalır. Araçlar birbirinden bağımsız çalışır.','What you type stays in this browser only. Each tool works independently.'])}</p>
      <ul class="toolgrid">${TOOLS.map(([id,n,d]) => `<li><a href="#arac-${id}"><i data-lucide="${ICON[id]}" aria-hidden="true"></i><b>${t(n)}</b><span>${t(d)}</span></a></li>`).join('')}</ul></div></section>`;
  });
  S.view('arac', (main, id) => {
    const tool = TOOLS.find(x => x[0] === id) || TOOLS[0];
    const body = tool[3];
    if (typeof tool[3] === 'string') {
      const body = tool[3] + '?lang=' + S.lang;
      main.innerHTML = `<section class="s-head tool-head"><div class="wrap"><p><a href="#araclar">${t(['Tüm araçlar','All tools'])}</a> · <a href="${esc(body)}" target="_blank" rel="noopener">${t(['Yeni sekmede aç','Open in new tab'])}</a></p><h1>${t(tool[1])}</h1><p>${t(tool[2])}</p></div></section><section class="tool-embed"><iframe src="${esc(body)}" title="${esc(t(tool[1]))}" loading="lazy"></iframe></section>`;
      return;
    }
    main.innerHTML = `<section class="s-head tool-head"><div class="wrap"><p><a href="#araclar">${t(['Tüm araçlar','All tools'])}</a></p><h1>${t(tool[1])}</h1></div></section><section><div class="wrap narrow"><div class="toolbox"></div></div></section>`;
    body($('.toolbox', main));
  });
})();
