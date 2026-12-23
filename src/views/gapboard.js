/* Gap Board Kit: Helikon gap analizi oyununun siber-akademi'ye ayrı bir model olarak entegrasyonu.
   Gerçek oyun kit'i: /Users/mdahmetaltun/development/gap-board-kit/app/gap-board.html
   İki dilli (TR/EN), senaryo tabanlı, gruplara ayrılmış, puanlamalı bir web oyunudur.
   Bu görünüm oyunun tek ekranlı sürümünü iframe içinde barındırır. */
import { S, T, $, esc } from '../kit.js';

S.view('gapboard', main => {
  const k = S.lang === 'tr' ? 0 : 1;
  const title = T('Gap Analizi','Gap Analysis');
  const subtitle = T('Helikon açık analizi oyunu','Helikon gap analysis game');
  const desc = T('12 ipucuyu 6 alana sınıflandırın, mevcut ve hedef seviyeyi puanlayın, en kritik açıkları ve düzeltmeleri belirleyin.','Sort 12 clues into 6 domains, score current and target levels, and pick the top gaps and fixes.');

  main.innerHTML = `
  <header class="dash gbb-head">
    <div>
      <p class="kicker">${esc(subtitle)}</p>
      <h1 data-split>${esc(title)}</h1>
      <p>${esc(desc)}</p>
    </div>
    <div class="row gbb-actions">
      <a href="gap-board/index.html" target="_blank" rel="noopener" class="btn solid small">${T('Yeni sekmede aç','Open in new tab')}</a>
    </div>
  </header>
  <section class="tool-embed gbb-embed">
    <iframe src="gap-board/index.html" title="${esc(title)}" loading="lazy"></iframe>
  </section>`;
});
