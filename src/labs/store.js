import { S } from '../kit.js';

export const load = (id, fallback) => S.load('labs', {})[id] ?? fallback;
export const store = (id, value) => S.save('labs', { ...S.load('labs', {}), [id]: value });

export function saveText(name, text, type = 'text/plain'){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: type + ';charset=utf-8' }));
  a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
/* Yeniden çizimden sonra klavye odağını aynı düğmede tutar. */
export function keepFocus(el, draw){
  const key = el.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  draw();
  if (key) el.querySelector(`[data-k="${key}"]`)?.focus({ preventScroll: true });
}
