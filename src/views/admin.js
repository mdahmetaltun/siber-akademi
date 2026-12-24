/* Yönetici ekranı: yalnız toplu sayılar. Yetkiyi firestore.rules denetler. */
import { S, T, $, percent } from '../kit.js';
import { totals } from '../cloud.js';

S.view('yonetim', async main => {
  const head = `<header class="dash"><div><h1 data-split>${T('Katılım sayıları','Participation totals')}</h1><p>${T('Yalnız istatistik onayı veren kullanıcılar sayılır; ad ya da e-posta gösterilmez. Onaydan bağımsız toplam hesap sayısı Firebase konsolundadır (Authentication → Users).','Only users who agreed to statistics are counted; no names or emails are shown. The total number of accounts, regardless of consent, is in the Firebase console (Authentication → Users).')}</p></div></header>`;
  main.innerHTML = head + `<section class="prose" id="totals"><p role="status">${T('Yükleniyor…','Loading…')}</p></section>`;
  const box = $('#totals', main);
  try {
    const n = await totals(), rate = (a, b) => (b ? percent(Math.round(a / b * 100)) : '–');
    const rows = [
      [T('Onay veren kayıtlı kullanıcı','Registered users who agreed'), n.joined],
      [T('Final sınavına giren','Took the final exam'), n.coreTried],
      [T('Temel eğitimi tamamlayan','Completed the core course'), n.corePass],
      [T('Final geçme oranı (kişi)','Final exam pass rate (people)'), rate(n.corePass, n.coreTried)],
      [T('Uzman sınavına giren','Took the expert exam'), n.expertTried],
      [T('Uzman kademesini tamamlayan','Completed the expert level'), n.expertPass],
      [T('Uzman sınavı geçme oranı (kişi)','Expert exam pass rate (people)'), rate(n.expertPass, n.expertTried)]
    ];
    box.innerHTML = `<div class="table"><table class="totals"><thead><tr><th>${T('Ölçüt','Measure')}</th><th>${T('Sayı','Count')}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div><p>${new Date().toLocaleString(S.lang === 'tr' ? 'tr-TR' : 'en-GB')}</p>`;
  } catch(e) { box.innerHTML = `<p role="alert">${T('Bu sayfa yalnız yönetici hesabına açıktır ya da sunucuya ulaşılamadı.','This page is only for administrators, or the server could not be reached.')}</p>`; }
});
