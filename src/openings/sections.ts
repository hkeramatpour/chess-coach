// The two overview sections of an opening: "Mistakes to exploit" and "Other defences".
// Each line is a card with a small board; picking a card opens the line in Learn.
import { Chessground } from '@lichess-org/chessground';
import type { Key } from '@lichess-org/chessground/types';
import { IDEA_BY_ID } from './ideas.ts';
import { fullNotes, moveNumber, resolve, sideOf } from './model.ts';
import type { Line, Opening } from './types.ts';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Half-moves this line shares with the main line: where it leaves the main line. */
export function leavesMainAt(op: Opening, lineId: string): number {
  const main = resolve(op, op.lines[0].id).map((s) => s.san);
  const seq = resolve(op, lineId).map((s) => s.san);
  let i = 0;
  while (i < seq.length && seq[i] === main[i]) i++;
  return i;
}

/** The opponent's first move marked as a mistake in a line (index into its full sequence). */
function mistakeAt(op: Opening, lineId: string): number {
  const notes = fullNotes(op, lineId);
  const from = leavesMainAt(op, lineId);
  const i = notes.findIndex((n, j) => j >= from && n.note.mistake && sideOf(j) !== op.side);
  return i >= 0 ? i : from;
}

export type SectionKind = 'mistakes' | 'defences';

/** Where a card opens its line: just before the opponent leaves the main line. */
export function cardStart(op: Opening, lineId: string): number {
  return leavesMainAt(op, lineId);
}

function card(op: Opening, line: Line, kind: SectionKind, studied: boolean): string {
  const steps = resolve(op, line.id);
  // The card's board: after the mistake (with the punishing reply as an arrow), or after the defence's first move.
  const at = kind === 'mistakes' ? mistakeAt(op, line.id) : leavesMainAt(op, line.id);
  const key = steps[at];
  const reply = steps[at + 1];
  const move = key ? `${moveNumber(at)}${esc(key.san)}${kind === 'mistakes' ? '?' : ''}` : '';
  // Names often start with the same move ("4...h6? Black ignores f7"): don't say it twice.
  const prefix = key ? `${moveNumber(at)}${key.san}` : '';
  const name = prefix && line.name.startsWith(prefix) ? line.name.slice(prefix.length).replace(/^[?!]*[\s:,]*/, '') : line.name;
  return `<button class="sec-card ${kind}" data-card="${line.id}">
      <div class="thumb" data-fen="${key?.fenAfter ?? ''}" data-last="${key ? key.from + key.to : ''}" data-arrow="${
        kind === 'mistakes' && reply ? reply.from + reply.to : ''
      }"></div>
      <div class="sec-text">
        <div class="sec-move">${move}${studied ? '<span class="sec-done" title="Studied">✓</span>' : ''}</div>
        <div class="sec-name">${esc(name.charAt(0).toUpperCase() + name.slice(1))}</div>
        <div class="sec-sum">${esc(line.summary ?? '')}</div>
      </div>
    </button>`;
}

export function sectionHtml(op: Opening, kind: SectionKind, studied: Record<string, number>): string {
  const byId = new Map(op.lines.map((l) => [l.id, l]));
  const them = op.side === 'white' ? 'Black' : 'White';
  if (kind === 'mistakes') {
    return `<p class="sec-intro">Mistakes ${them} often makes in this opening, and how you punish them. Tap a card to play through it.</p>
      ${op.mistakes
        .map((t) => {
          const lines = t.lines.map((id) => byId.get(id)).filter((l): l is Line => !!l);
          if (!lines.length) return '';
          const idea = t.idea && IDEA_BY_ID[t.idea];
          return `<section class="sec-theme">
            <h2>${esc(t.title)}</h2>
            <p>${esc(t.text)}${idea ? ` <button class="chip idea-chip" data-idea="${t.idea}">💡 ${esc(idea.title)}</button>` : ''}</p>
            <div class="sec-grid">${lines.map((l) => card(op, l, kind, !!studied[l.id])).join('')}</div>
          </section>`;
        })
        .join('')}`;
  }
  // Other defences, grouped by the move where the opponent leaves your main line.
  const groups = new Map<number, Line[]>();
  for (const id of op.defences) {
    const l = byId.get(id);
    if (!l) continue;
    const ply = leavesMainAt(op, id);
    groups.set(ply, [...(groups.get(ply) ?? []), l]);
  }
  const main = resolve(op, op.lines[0].id);
  return `<p class="sec-intro">Your main line assumes ${them} plays along. Here is what to do when they don't. Tap a card to play through it.</p>
    ${[...groups.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([ply, lines]) => {
        const instead = main[ply] ? ` <span class="muted">(instead of ${moveNumber(ply)}${esc(main[ply].san)})</span>` : '';
        return `<section class="sec-theme">
          <h2>${them}'s move ${Math.floor(ply / 2) + 1}${instead}</h2>
          <div class="sec-grid">${lines.map((l) => card(op, l, kind, !!studied[l.id])).join('')}</div>
        </section>`;
      })
      .join('')}`;
}

/** Draw the small boards on the cards (after the section is in the DOM). */
export function drawThumbs(root: HTMLElement, orientation: 'white' | 'black') {
  root.querySelectorAll<HTMLElement>('.thumb[data-fen]').forEach((el) => {
    if (!el.dataset.fen) return;
    const last = el.dataset.last!;
    const arrow = el.dataset.arrow!;
    Chessground(el, {
      fen: el.dataset.fen,
      orientation,
      viewOnly: true,
      coordinates: false,
      animation: { enabled: false },
      lastMove: last ? ([last.slice(0, 2), last.slice(2, 4)] as Key[]) : undefined,
      drawable: {
        enabled: false,
        visible: true,
        autoShapes: arrow ? [{ orig: arrow.slice(0, 2) as Key, dest: arrow.slice(2, 4) as Key, brush: 'green' }] : [],
      },
    });
  });
}
