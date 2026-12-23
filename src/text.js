/* Ders metinlerinin küçük biçimini HTML'e çevirir: paragraf, madde, vaka kutusu, tablo, **kalın**. */
const esc = window.esc;
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\[([^\]]+)\]\((#[a-z-]+)\)/g, '<a href="$2">$1</a>');
const row = l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim());

export function richText(src){
  return src.trim().split(/\n\s*\n/).map(block => {
    const lines = block.split('\n');
    if (lines[0].startsWith('|')) {
      const [head, ...body] = lines.map(row);
      return `<div class="table${head.length > 2 ? ' wide' : ''}"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<td${head[i] ? ` data-h="${esc(head[i].replace(/\*\*/g, ''))}"` : ''}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    if (lines[0].startsWith('- ')) return `<ul>${lines.map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (lines[0].startsWith('? ')) {
      const [q, ...rest] = block.slice(2).split(' :: ');
      return `<details class="check-q"><summary>${inline(q)}</summary><p>${inline(rest.join(' :: '))}</p></details>`;
    }
    if (lines[0].startsWith('!video ')) {
      const [name, caption] = block.slice(7).split('|');
      return `<figure class="film"><video src="sunumlar/_media/${esc(name)}.mp4" controls muted playsinline preload="metadata"></video><figcaption>${inline(caption)}</figcaption></figure>`;
    }
    if (lines[0].startsWith('!visual ')) {
      const [name, caption] = block.slice(8).split('|');
      return `<figure class="visual-figure" data-visual="${esc(name.trim())}"><figcaption>${caption ? inline(caption) : ''}</figcaption></figure>`;
    }
    if (lines[0].startsWith('> ')) {
      const [title, ...rest] = block.slice(2).split(' :: ');
      return `<aside class="case"><b>${inline(title)}</b><p>${inline(rest.join(' :: '))}</p></aside>`;
    }
    return `<p>${lines.map(inline).join('<br>')}</p>`;
  }).join('');
}
export const minutes = lessons => Math.max(1, Math.round(lessons.reduce((n, l) => n + l[2].split(/\s+/).length, 0) / 150));
