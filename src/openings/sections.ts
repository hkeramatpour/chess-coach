// Card pages of an opening (their mistakes, your traps to avoid, their other defences, master
// games) and the learning path. Each card has a small board; picking it opens the study board.
import { Chessground } from '@lichess-org/chessground';
import type { Key } from '@lichess-org/chessground/types';
import { Chess } from 'chess.js';
import { IDEA_BY_ID } from './ideas.ts';
import { fullNotes, moveNumber, resolve, sideOf } from './model.ts';
import type { OpeningProgress } from './store.ts';
import type { Line, MistakeTheme, ModelGame, Opening } from './types.ts';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Half-moves this line shares with the main line: where it leaves the main line. */
export function leavesMainAt(op: Opening, lineId: string): number {
  const main = resolve(op, op.lines[0].id).map((s) => s.san);
  const seq = resolve(op, lineId).map((s) => s.san);
  let i = 0;
  while (i < seq.length && seq[i] === main[i]) i++;
  return i;
}

/** The first move marked as a mistake by `who` after the line leaves the main line. */
function mistakeAt(op: Opening, lineId: string, who: 'you' | 'them'): number {
  const notes = fullNotes(op, lineId);
  const from = leavesMainAt(op, lineId);
  const i = notes.findIndex((n, j) => j >= from && n.note.mistake && (sideOf(j) === op.side) === (who === 'you'));
  return i >= 0 ? i : from;
}

/** Where a card opens its line: just before the line leaves the main line. */
export function cardStart(op: Opening, lineId: string): number {
  const at = leavesMainAt(op, lineId);
  return at >= resolve(op, lineId).length ? 0 : at; // the main line itself starts at move 1
}

export type CardKind = 'punish' | 'avoid' | 'defence';

function thumb(fen: string, last: string, arrow: string, brush = 'green') {
  return `<div class="thumb" data-fen="${fen}" data-last="${last}" data-arrow="${arrow}" data-brush="${brush}"></div>`;
}

function lineCard(op: Opening, line: Line, kind: CardKind, studied: boolean): string {
  const steps = resolve(op, line.id);
  // The board shows the key move: the mistake (with the punishment as an arrow), or the defence's first move.
  const at = kind === 'defence' ? leavesMainAt(op, line.id) : mistakeAt(op, line.id, kind === 'avoid' ? 'you' : 'them');
  const key = steps[at];
  const reply = steps[at + 1];
  const move = key ? `${moveNumber(at)}${esc(key.san)}${kind === 'defence' ? '' : '?'}` : '';
  // Names often start with the same move ("4...h6? Black ignores f7"): don't say it twice.
  const prefix = key ? `${moveNumber(at)}${key.san}` : '';
  const name = prefix && line.name.startsWith(prefix) ? line.name.slice(prefix.length).replace(/^[?!]*[\s:,]*/, '') : line.name;
  const arrow = kind !== 'defence' && reply ? reply.from + reply.to : '';
  return `<button class="sec-card ${kind}" data-line="${line.id}">
      ${thumb(key?.fenAfter ?? '', key ? key.from + key.to : '', arrow, kind === 'avoid' ? 'red' : 'green')}
      <div class="sec-text">
        <div class="sec-move">${move}${studied ? '<span class="sec-done" title="Studied">✓</span>' : ''}</div>
        <div class="sec-name">${esc(cap(name))}</div>
        <div class="sec-sum">${esc(line.summary ?? '')}</div>
      </div>
    </button>`;
}

/** "Punish their mistakes" or "Avoid these traps": themes with a card per line. */
export function themesHtml(op: Opening, themes: MistakeTheme[], kind: 'punish' | 'avoid', studied: Record<string, number>): string {
  const byId = new Map(op.lines.map((l) => [l.id, l]));
  const them = op.side === 'white' ? 'Black' : 'White';
  const intro =
    kind === 'punish'
      ? `Mistakes ${them} often makes in this opening, and how you punish them.`
      : `Natural-looking moves of yours that go wrong, and how ${them} punishes them. Learn the picture so you never fall for it.`;
  const body = themes
    .map((t) => {
      const lines = t.lines.map((id) => byId.get(id)).filter((l): l is Line => !!l);
      if (!lines.length) return '';
      const idea = t.idea && IDEA_BY_ID[t.idea];
      return `<section class="sec-theme">
        <h2>${esc(t.title)}</h2>
        <p>${esc(t.text)}${idea ? ` <button class="chip idea-chip" data-idea="${t.idea}">💡 ${esc(idea.title)}</button>` : ''}</p>
        <div class="sec-grid">${lines.map((l) => lineCard(op, l, kind, !!studied[l.id])).join('')}</div>
      </section>`;
    })
    .join('');
  return `<p class="sec-intro">${intro} Tap a card to play through it.</p>${body || '<p class="muted">Coming soon.</p>'}`;
}

/** "Their other defences", grouped by the move where the opponent leaves your main line. */
export function defencesHtml(op: Opening, studied: Record<string, number>): string {
  const byId = new Map(op.lines.map((l) => [l.id, l]));
  const them = op.side === 'white' ? 'Black' : 'White';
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
          <div class="sec-grid">${lines.map((l) => lineCard(op, l, 'defence', !!studied[l.id])).join('')}</div>
        </section>`;
      })
      .join('')}`;
}

/** The final position of a model game, for its card. */
function gameEnd(g: ModelGame): { fen: string; last: string } {
  const c = new Chess();
  let last = '';
  for (const n of g.moves) {
    const m = c.move(n.san);
    last = m.from + m.to;
  }
  return { fen: c.fen(), last };
}

export function gamesHtml(op: Opening, played: Record<string, number>): string {
  if (!op.modelGames.length) return `<p class="sec-intro">Master games are being prepared: real games by strong players, annotated move by move.</p>`;
  return `<p class="sec-intro">Real games by strong players that show this opening's plans from the first move to the end, with every move explained.</p>
    <div class="sec-grid games">${op.modelGames
      .map((g) => {
        const end = gameEnd(g);
        return `<button class="sec-card game" data-game="${g.id}">
          ${thumb(end.fen, end.last, '')}
          <div class="sec-text">
            <div class="sec-move">${esc(g.white)} – ${esc(g.black)}${played[g.id] ? '<span class="sec-done" title="Played through">✓</span>' : ''}</div>
            <div class="sec-name">${esc(g.event)}, ${g.year} · ${g.result} · ${Math.ceil(g.moves.length / 2)} moves</div>
            <div class="sec-sum">${esc(g.summary)}</div>
          </div>
        </button>`;
      })
      .join('')}</div>`;
}

/** Draw the small boards on the cards (after the html is in the DOM). */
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
        autoShapes: arrow ? [{ orig: arrow.slice(0, 2) as Key, dest: arrow.slice(2, 4) as Key, brush: el.dataset.brush || 'green' }] : [],
      },
    });
  });
}

// ---------------------------------------------------------------- the learning path

export interface PathStep {
  id: 'learn' | 'defences' | 'traps' | 'games' | 'train';
  title: string;
  /** What this step is, in a few words. */
  what: string;
  done: number;
  total: number;
  route: string;
}

/** Lines of the "Main line & branches" part: everything not listed in a section. */
export function coreLines(op: Opening): Line[] {
  const listed = new Set([...op.defences, ...op.mistakes.flatMap((t) => t.lines), ...op.trapsToAvoid.flatMap((t) => t.lines)]);
  return op.lines.filter((l) => !listed.has(l.id));
}

export function pathOf(op: Opening, p: OpeningProgress): PathStep[] {
  const count = (ids: string[]) => ids.filter((id) => p.studied[id]).length;
  const core = coreLines(op).map((l) => l.id);
  const traps = [...new Set([...op.mistakes.flatMap((t) => t.lines), ...op.trapsToAvoid.flatMap((t) => t.lines)])].filter((id) =>
    op.lines.some((l) => l.id === id),
  );
  const defences = op.defences.filter((id) => op.lines.some((l) => l.id === id));
  const keys = p.keys ?? {};
  return [
    { id: 'learn', title: 'Main line & branches', what: 'every move explained', done: count(core), total: core.length, route: 'learn' },
    { id: 'defences', title: 'Their other defences', what: 'when they don\'t play along', done: count(defences), total: defences.length, route: 'learn/defences' },
    { id: 'traps', title: 'Traps', what: 'punish theirs, avoid yours', done: count(traps), total: traps.length, route: 'traps' },
    { id: 'games', title: 'Master games', what: 'the plans in real games', done: op.modelGames.filter((g) => p.games?.[g.id]).length, total: op.modelGames.length, route: 'games' },
    { id: 'train', title: 'Key positions', what: 'find the move yourself', done: op.keyPositions.filter((k) => keys[k.id]?.lastRight).length, total: op.keyPositions.length, route: 'train' },
  ];
}

/** The first step of the path that isn't finished. */
export function nextStep(steps: PathStep[]): PathStep | null {
  return steps.find((s) => s.total > 0 && s.done < s.total) ?? null;
}
