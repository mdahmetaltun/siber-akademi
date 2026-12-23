/* Durum listesi: her satırda tek seçim, anında gerekçe. */
import { T, t, esc } from '../kit.js';
import { load, store, keepFocus } from './store.js';

export function choice(el, id, { options, items }){
  let picks = load(id, {});
  const draw = () => {
    const done = items.filter((_, i) => picks[i] !== undefined).length;
    const right = items.filter((x, i) => picks[i] === x.ok).length;
    el.innerHTML = `<p class="lab-status" role="status">${done === items.length ? T(`${items.length} durumdan ${right} tanesi uzman yanıtıyla aynı.`, `${right} of ${items.length} match the expert answer.`) : `${done}/${items.length}`}</p>
      ${items.map((x, i) => { const p = picks[i], shown = p !== undefined, opts = x.options || options; return `<div class="lab-item"><p>${esc(t(x.s))}</p>
        <div class="seg" role="group" aria-label="${T('Yanıtlar','Answers')}">${opts.map((o, j) => `<button type="button" data-k="${i}-${j}" data-lab="${i},${j}" aria-pressed="${p === j}" class="${shown && j === x.ok ? 'good' : shown && j === p ? 'bad' : ''}" ${shown ? 'aria-disabled="true"' : ''}>${esc(t(o))}</button>`).join('')}</div>
        ${shown ? `<p class="lab-why"><b>${p === x.ok ? T('Doğru.','Correct.') : `${T('Uzman yanıtı','Expert answer')}: ${esc(t(opts[x.ok]))}.`}</b> ${esc(t(x.why))}</p>` : ''}</div>`; }).join('')}
      ${done ? `<button type="button" class="btn small" data-lab="again">${T('Baştan başla','Start over')}</button>` : ''}`;
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lab]'); if (!b) return;
    if (b.dataset.lab === 'again') picks = {};
    else { const [i, j] = b.dataset.lab.split(',').map(Number); if (picks[i] !== undefined) return; picks[i] = j; }
    store(id, picks); keepFocus(el, draw);
  };
  draw();
}
