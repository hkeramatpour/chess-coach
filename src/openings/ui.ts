// Small helpers shared by the opening pages.
import type { Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { IDEA_BY_ID } from './ideas.ts';

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const paras = (s: string) => s.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('');
export const sideName = (s: 'white' | 'black') => (s === 'white' ? 'White' : 'Black');

/** "c4f7:red" -> an arrow, "f7" -> a circle. */
export function marksToShapes(marks: string[] = []): Shape[] {
  return marks.map((m) => {
    const [sq, brush = 'green'] = m.split(':');
    return { orig: sq.slice(0, 2), dest: sq.length > 2 ? sq.slice(2, 4) : undefined, brush } as Shape;
  });
}

export function ideaChips(ids: string[] = []): string {
  return ids.map((id) => `<button class="chip idea-chip" data-idea="${id}">💡 ${esc(IDEA_BY_ID[id]?.title ?? id)}</button>`).join('');
}

/** Open an idea from the library in a bottom sheet. */
export function showIdea(id: string, from: string) {
  const idea = IDEA_BY_ID[id];
  if (!idea) return;
  logEvent('idea_open', { idea: id, from });
  closeIdea();
  const el = document.createElement('div');
  el.id = 'sheet';
  el.className = 'sheet-backdrop';
  el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(idea.title)}">
      <div class="sheet-head"><b>💡 ${esc(idea.title)}</b><button id="sheet-close" aria-label="Close">✕</button></div>
      <p class="lead">${esc(idea.short)}</p>
      ${paras(idea.body)}
    </div>`;
  document.body.append(el);
  el.addEventListener('click', (e) => e.target === el && closeIdea());
  document.getElementById('sheet-close')!.addEventListener('click', closeIdea);
}

export function closeIdea() {
  document.getElementById('sheet')?.remove();
}

/** Make every [data-idea] button inside `root` open its idea. */
export function bindIdeas(root: ParentNode, from: string) {
  root.querySelectorAll<HTMLButtonElement>('[data-idea]').forEach((b) => b.addEventListener('click', () => showIdea(b.dataset.idea!, from)));
}
