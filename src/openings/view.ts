// The Openings tab: a list of openings, and the "Learn" walkthrough for each one.
import type { Move, Square } from 'chess.js';
import { Chess } from 'chess.js';
import { Board } from '../board.ts';
import type { Engine } from '../engine.ts';
import { winPct } from '../chesslib.ts';
import type { Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { markDirty } from '../sync.ts';
import { IDEAS, IDEA_BY_ID } from './ideas.ts';
import { OPENINGS, lineById, moveNumber, resolve, sideOf, type Step } from './model.ts';
import type { Line, Opening } from './types.ts';
import { renderTree, resetTree } from './tree.ts';
import { cardStart, drawThumbs, sectionHtml, type SectionKind } from './sections.ts';

export interface OpeningsContext {
  /** Draws the page frame with this body and returns nothing; the body is in the DOM afterwards. */
  shell(body: string): void;
  engine: Engine;
  engineReady: Promise<void>;
}

// ---------------------------------------------------------------- progress (synced to the server)

const PROGRESS_KEY = 'cc.openings';
interface OpeningProgress {
  studied: Record<string, number>; // line id -> when it was last finished
  last?: { line: string; ply: number };
}
function progress(): Record<string, OpeningProgress> {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}');
  } catch {
    return {};
  }
}
function saveProgress(id: string, update: (p: OpeningProgress) => void) {
  const all = progress();
  const p = all[id] ?? { studied: {} };
  update(p);
  all[id] = p;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  markDirty();
}

// ---------------------------------------------------------------- small helpers

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const paras = (s: string) => s.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('');
const sideName = (s: 'white' | 'black') => (s === 'white' ? 'White' : 'Black');

function marksToShapes(marks: string[] = []): Shape[] {
  return marks.map((m) => {
    const [sq, brush = 'green'] = m.split(':');
    return { orig: sq.slice(0, 2), dest: sq.length > 2 ? sq.slice(2, 4) : undefined, brush } as Shape;
  });
}

// ---------------------------------------------------------------- state

let ctx: OpeningsContext;
let active = false; // is the Learn page on screen (for the keyboard)
interface LearnState {
  op: Opening;
  lineId: string;
  steps: Step[];
  ply: number; // how many moves have been played on the board
  board: Board;
  guess: boolean;
  guessing: boolean; // waiting for the user's move
  feedback: string; // result of the last guess, shown above the note
  altShown: number | null; // index of the open "why not" alternative
  tab: Tab;
}
type Tab = 'lines' | SectionKind;
let st: LearnState | null = null;

document.addEventListener('keydown', (e) => {
  if (!active || !st || st.tab !== 'lines' || (e.target as HTMLElement)?.tagName === 'SELECT') return;
  if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
});

// ---------------------------------------------------------------- list

export function renderOpenings(c: OpeningsContext) {
  ctx = c;
  active = false;
  st = null;
  resetTree();
  const prog = progress();
  const cards = OPENINGS.map((op) => {
    const studied = Object.keys(prog[op.id]?.studied ?? {}).filter((id) => op.lines.some((l) => l.id === id)).length;
    return `
      <div class="opening-card">
        <button class="opening-main" data-open="${op.id}">
          <span class="opening-name">${esc(op.name)}</span>
          <span class="tag side-${op.side}">You play ${sideName(op.side)}</span>
          <span class="muted small">${esc(op.tagline)}</span>
          <span class="small">${studied} of ${op.lines.length} lines studied</span>
        </button>
        <div class="opening-links">
          <button class="chip" data-open="${op.id}" data-tab="mistakes">⚡ Mistakes to exploit · ${op.mistakes.reduce((n, t) => n + t.lines.length, 0)}</button>
          <button class="chip" data-open="${op.id}" data-tab="defences">🛡 Other defences · ${op.defences.length}</button>
        </div>
      </div>`;
  }).join('');
  ctx.shell(`
    <section class="hero">
      <h1>Openings</h1>
      <p>Learn the ideas behind each move: what it's for, and what goes wrong with the natural alternatives.</p>
      <p class="muted small">More openings are coming: the Queen's Gambit, 1...e5 and the Caro-Kann for Black, the Queen's Gambit Declined, and how to meet unusual openings.</p>
    </section>
    <div class="opening-list">${cards}</div>
    <button class="big" id="ideas">Ideas library · ${IDEAS.length} ideas</button>`);
  document.querySelectorAll<HTMLButtonElement>('[data-open]').forEach((b) =>
    b.addEventListener('click', () => openOpening(OPENINGS.find((o) => o.id === b.dataset.open)!, (b.dataset.tab as Tab) ?? 'lines')),
  );
  document.getElementById('ideas')!.addEventListener('click', renderIdeasPage);
}

function renderIdeasPage() {
  active = false;
  ctx.shell(`
    <button class="link back" id="back">← Openings</button>
    <h1>Ideas library</h1>
    <p class="muted">The theory behind the moves. Each idea is linked from the moves that use it.</p>
    <div class="ideas">${IDEAS.map(
      (i) => `<details class="card idea"><summary><b>${esc(i.title)}</b><br><span class="muted small">${esc(i.short)}</span></summary>${paras(i.body)}</details>`,
    ).join('')}</div>`);
  document.getElementById('back')!.addEventListener('click', () => renderOpenings(ctx));
  document.querySelectorAll<HTMLDetailsElement>('details.idea').forEach((d, n) =>
    d.addEventListener('toggle', () => d.open && logEvent('idea_open', { idea: IDEAS[n].id, from: 'library' })),
  );
}

// ---------------------------------------------------------------- Learn

/** The line picker, grouped the same way as the sections. */
function lineOptions(op: Opening): string {
  const inMistakes = new Set(op.mistakes.flatMap((t) => t.lines));
  const inDefences = new Set(op.defences);
  const opt = (l: Line) => `<option value="${l.id}">${esc(l.name)}</option>`;
  const group = (label: string, ls: Line[]) => (ls.length ? `<optgroup label="${esc(label)}">${ls.map(opt).join('')}</optgroup>` : '');
  const rest = op.lines.filter((l) => !inMistakes.has(l.id) && !inDefences.has(l.id));
  return (
    group('Main line and branches', rest.filter((l) => l.kind !== 'trap')) +
    group('Mistakes to exploit', op.lines.filter((l) => inMistakes.has(l.id))) +
    group('Other defences', op.lines.filter((l) => inDefences.has(l.id))) +
    group('More traps', rest.filter((l) => l.kind === 'trap'))
  );
}

function openOpening(op: Opening, tab: Tab = 'lines') {
  const last = progress()[op.id]?.last;
  const lineId = last && op.lines.some((l) => l.id === last.line) ? last.line : op.lines[0].id;
  logEvent('opening_open', { opening: op.id, line: lineId });
  ctx.shell(`
    <div class="learn">
      <div class="learn-head">
        <button class="link back" id="back">← Openings</button>
        <h1>${esc(op.name)} <span class="tag side-${op.side}">You play ${sideName(op.side)}</span></h1>
        <select id="line" aria-label="Line">${lineOptions(op)}</select>
        <div class="op-tabs" role="tablist">
          <button role="tab" data-tab="lines">Lines</button>
          <button role="tab" data-tab="mistakes">Mistakes to exploit</button>
          <button role="tab" data-tab="defences">Other defences</button>
        </div>
      </div>
      <div id="sections" class="sections"></div>
      <div class="board-wrap"><div id="board" class="board"></div></div>
      <div class="learn-side">
        <div class="controls">
          <button id="first" aria-label="Start">|◀</button>
          <button id="prev" aria-label="Back">◀</button>
          <span id="count" class="muted small"></span>
          <button id="next" class="primary" aria-label="Forward">▶</button>
          <button id="last" aria-label="End">▶|</button>
        </div>
        <div class="tree-card">
          <div class="tree-head"><span>Move tree</span><span class="tree-key"><i class="k-w"></i>White <i class="k-b"></i>Black <i class="k-trap"></i>Trap</span></div>
          <div id="tree" class="tree"></div>
        </div>
        <div id="note"></div>
        <label class="guess"><input type="checkbox" id="guess"> Guess your moves first</label>
      </div>
    </div>`);
  st = {
    op,
    lineId,
    steps: resolve(op, lineId),
    ply: 0,
    board: new Board(document.getElementById('board')!),
    guess: false,
    guessing: false,
    feedback: '',
    altShown: null,
    tab: 'lines',
  };
  active = true;
  st.ply = Math.min(last?.line === lineId ? last.ply : 0, st.steps.length);
  (document.getElementById('line') as HTMLSelectElement).value = lineId;
  document.getElementById('back')!.addEventListener('click', () => renderOpenings(ctx));
  document.getElementById('line')!.addEventListener('change', (e) => switchLine((e.target as HTMLSelectElement).value, 0));
  document.getElementById('first')!.addEventListener('click', () => goTo(0));
  document.getElementById('prev')!.addEventListener('click', () => step(-1));
  document.getElementById('next')!.addEventListener('click', () => step(1));
  document.getElementById('last')!.addEventListener('click', () => goTo(st!.steps.length));
  document.getElementById('guess')!.addEventListener('change', (e) => {
    st!.guess = (e.target as HTMLInputElement).checked;
    st!.guessing = false;
    st!.feedback = '';
    logEvent('opening_guess_mode', { opening: op.id, on: st!.guess });
    draw();
  });
  document.querySelectorAll<HTMLButtonElement>('.op-tabs [data-tab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab as Tab)));
  draw(true);
  showTab(tab);
}

/** Switch between the Learn board and the two overview sections. */
function showTab(tab: Tab) {
  const s = st!;
  s.tab = tab;
  document.querySelector('.learn')!.classList.toggle('show-sections', tab !== 'lines');
  document.querySelectorAll<HTMLButtonElement>('.op-tabs [data-tab]').forEach((b) => {
    b.classList.toggle('on', b.dataset.tab === tab);
    b.setAttribute('aria-selected', String(b.dataset.tab === tab));
  });
  (document.getElementById('line') as HTMLSelectElement).hidden = tab !== 'lines';
  const box = document.getElementById('sections')!;
  if (tab === 'lines') {
    box.innerHTML = '';
    s.board.api.redrawAll();
    return;
  }
  logEvent('opening_section', { opening: s.op.id, section: tab });
  box.innerHTML = sectionHtml(s.op, tab, progress()[s.op.id]?.studied ?? {});
  drawThumbs(box, s.op.side);
  box.querySelectorAll<HTMLButtonElement>('[data-card]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.card!;
      logEvent('opening_card', { opening: s.op.id, section: tab, line: id });
      showTab('lines');
      switchLine(id, cardStart(s.op, id));
      window.scrollTo(0, 0);
    }),
  );
  box.querySelectorAll<HTMLButtonElement>('[data-idea]').forEach((b) => b.addEventListener('click', () => showIdea(b.dataset.idea!)));
}

function switchLine(lineId: string, ply: number) {
  const s = st!;
  s.lineId = lineId;
  s.feedback = '';
  s.steps = resolve(s.op, lineId);
  (document.getElementById('line') as HTMLSelectElement).value = lineId;
  logEvent('opening_line', { opening: s.op.id, line: lineId, ply });
  goTo(ply, true);
}

function step(d: number) {
  const s = st!;
  if (d > 0 && s.guess && !s.guessing && s.ply < s.steps.length && sideOf(s.ply) === s.op.side) {
    // Your move is next: ask for it before revealing it.
    s.guessing = true;
    s.feedback = '';
    draw();
    return;
  }
  goTo(s.ply + d);
}

function goTo(ply: number, fresh = false) {
  const s = st!;
  s.ply = Math.max(0, Math.min(ply, s.steps.length));
  s.guessing = false;
  s.altShown = null;
  if (!fresh) s.feedback = '';
  saveProgress(s.op.id, (p) => {
    p.last = { line: s.lineId, ply: s.ply };
    if (s.ply === s.steps.length && !p.studied[s.lineId]) {
      p.studied[s.lineId] = Date.now();
      logEvent('opening_line_done', { opening: s.op.id, line: s.lineId });
    }
  });
  draw(fresh);
}

function fenAt(ply: number): string {
  const s = st!;
  return ply === 0 ? new Chess().fen() : s.steps[ply - 1].fenAfter;
}

/** Show the current position on the board, with the arrows of the last move's note. */
function drawBoard(fresh = false) {
  const s = st!;
  const fen = fenAt(s.ply);
  const prev = s.ply > 0 ? s.steps[s.ply - 1] : null;
  const lastMove = prev ? ([prev.from, prev.to] as [Square, Square]) : undefined;
  if (fresh || s.guessing) {
    s.board.show(fen, {
      lastMove,
      orientation: s.op.side,
      interactive: s.guessing,
      onMove: (m) => void judgeGuess(m),
    });
  } else {
    s.board.showStatic(fen, lastMove);
  }
  s.board.shapes(s.guessing ? [] : marksToShapes(prev?.note.marks));
}

/** Redraw the board, controls, move tree and explanation for the current point. */
function draw(fresh = false) {
  const s = st!;
  drawBoard(fresh);

  setText('count', `${s.ply} / ${s.steps.length}`);
  (document.getElementById('prev') as HTMLButtonElement).disabled = s.ply === 0;
  (document.getElementById('first') as HTMLButtonElement).disabled = s.ply === 0;
  (document.getElementById('next') as HTMLButtonElement).disabled = s.ply === s.steps.length || s.guessing;
  (document.getElementById('last') as HTMLButtonElement).disabled = s.ply === s.steps.length;

  renderTree(document.getElementById('tree')!, {
    op: s.op,
    lineId: s.lineId,
    ply: s.ply,
    hideAhead: s.guess ? s.op.side : null,
    onHover: (step) => {
      if (st !== s || s.guessing) return;
      if (!step) return drawBoard();
      s.board.showStatic(step.fenAfter, [step.from as Square, step.to as Square]);
      s.board.shapes([{ orig: step.from, dest: step.to, brush: 'blue' } as Shape]);
    },
    onPick: (lineId, ply) => {
      if (lineId === s.lineId) goTo(ply);
      else switchLine(lineId, ply);
    },
  });

  document.getElementById('note')!.innerHTML = noteHtml();
  bindNote();
}

function setText(id: string, t: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = t;
}

function noteHtml(): string {
  const s = st!;
  const op = s.op;
  const parts: string[] = [];
  if (s.feedback) parts.push(s.feedback);

  if (s.guessing) {
    const i = s.ply;
    parts.push(`<div class="note guess-prompt">
      <p class="prompt">Your move (${moveNumber(i)}): what would you play here, and why?</p>
      <p class="muted small">Play it on the board. Any move is fine: you'll see the lesson move and what the engine thinks of yours.</p>
      <button id="reveal">Show me the move</button>
    </div>`);
    return parts.join('');
  }

  if (s.ply === 0) {
    const line = lineById(op, s.lineId);
    parts.push(`<div class="note card-intro">
      <p class="lead">${esc(op.tagline)}</p>
      <dl>
        <dt>Pawn structure</dt><dd>${esc(op.card.structure)}</dd>
        <dt>Your plan</dt><dd>${esc(op.card.yourPlan)}</dd>
        <dt>Their plan</dt><dd>${esc(op.card.theirPlan)}</dd>
        <dt>Strong when</dt><dd>${esc(op.card.strongWhen)}</dd>
        <dt>Not so strong when</dt><dd>${esc(op.card.weakWhen)}</dd>
      </dl>
      <p class="muted small">Line: <b>${esc(line.name)}</b>. Press ▶ to start${s.guess ? ': you\'ll be asked to find your own moves' : ''}.</p>
    </div>`);
  } else {
    const x = s.steps[s.ply - 1];
    const i = s.ply - 1;
    const mine = sideOf(i) === op.side;
    const who = mine ? 'You' : 'Opponent';
    const ideas = (x.note.ideas ?? [])
      .map((id) => `<button class="chip idea-chip" data-idea="${id}">💡 ${esc(IDEA_BY_ID[id]?.title ?? id)}</button>`)
      .join('');
    const alts = (x.note.whyNot ?? [])
      .map(
        (a, n) => `<div class="alt ${s.altShown === n ? 'open' : ''}">
          <button class="alt-q" data-alt="${n}">${a.alsoGood ? 'What about' : 'Why not'} ${moveNumber(i)}${esc(a.san)}?</button>
          ${s.altShown === n ? `<p>${a.alsoGood ? '<span class="tag good-tag">also good</span> ' : ''}${esc(a.text)}</p><p class="muted small">The board shows ${esc(a.san)} with a yellow arrow, in the position before ${esc(x.san)}.</p>` : ''}
        </div>`,
      )
      .join('');
    parts.push(`<div class="note ${mine ? 'mine' : 'theirs'} ${x.note.mistake ? 'mistake' : ''}">
      <div class="note-head"><b>${moveNumber(i)}${esc(x.san)}</b><span class="who">${who}</span>${
        x.note.mistake ? '<span class="tag miss-tag">mistake</span>' : ''
      }</div>
      <p>${esc(x.note.why)}</p>
      ${ideas ? `<div class="chips">${ideas}</div>` : ''}
      ${x.note.deeper ? `<details class="deeper"><summary>Deeper</summary>${paras(x.note.deeper)}</details>` : ''}
      ${alts}
    </div>`);
  }

  if (s.ply === s.steps.length) {
    const line = lineById(op, s.lineId);
    const others = op.lines.filter((l) => l.id !== s.lineId);
    const studied = progress()[op.id]?.studied ?? {};
    parts.push(`<div class="note plan">
      <p class="note-head"><b>The plan from here</b></p>
      <p>${esc(line.plan)}</p>
      <p class="small">✓ Line studied. Other lines:</p>
      <div class="chips">${others
        .map((l) => `<button class="chip ${studied[l.id] ? 'soft' : ''}" data-goline="${l.id}">${studied[l.id] ? '✓ ' : ''}${esc(l.name)}</button>`)
        .join('')}</div>
    </div>`);
  }
  return parts.join('');
}

function bindNote() {
  const s = st!;
  document.getElementById('reveal')?.addEventListener('click', () => {
    logEvent('opening_guess', { opening: s.op.id, line: s.lineId, ply: s.ply, expected: s.steps[s.ply].san, played: null });
    s.feedback = '';
    goTo(s.ply + 1);
  });
  document.querySelectorAll<HTMLButtonElement>('[data-idea]').forEach((b) => b.addEventListener('click', () => showIdea(b.dataset.idea!)));
  document.querySelectorAll<HTMLButtonElement>('[data-alt]').forEach((b) =>
    b.addEventListener('click', () => {
      const n = Number(b.dataset.alt);
      s.altShown = s.altShown === n ? null : n;
      if (s.altShown !== null) {
        const x = s.steps[s.ply - 1];
        const alt = x.note.whyNot![n];
        const m = new Chess(x.fenBefore).move(alt.san);
        const prev = s.ply > 1 ? s.steps[s.ply - 2] : null;
        s.board.showStatic(x.fenBefore, prev ? [prev.from as Square, prev.to as Square] : undefined);
        s.board.shapes([{ orig: m.from, dest: m.to, brush: 'yellow' } as Shape]);
        logEvent('opening_whynot', { opening: s.op.id, line: s.lineId, ply: s.ply, alt: alt.san });
        document.getElementById('note')!.innerHTML = noteHtml();
        bindNote();
      } else draw();
    }),
  );
  document.querySelectorAll<HTMLButtonElement>('[data-goline]').forEach((b) =>
    b.addEventListener('click', () => {
      const l = lineById(s.op, b.dataset.goline!);
      switchLine(l.id, l.from ? l.from.ply : 0);
    }),
  );
}

/** You played a move in guess mode: compare it with the lesson move. */
async function judgeGuess(m: Move) {
  const s = st!;
  const i = s.ply;
  const book = s.steps[i];
  const alt = book.note.whyNot?.find((a) => a.san === m.san);
  let verdict: 'book' | 'alt' | 'fine' | 'weaker';
  let html: string;
  if (m.san === book.san) {
    verdict = 'book';
    html = `<div class="verdict good"><div class="headline"><span class="icon">✓</span> ${esc(m.san)}: exactly the lesson move.</div></div>`;
  } else {
    s.board.freeze();
    document.getElementById('note')!.innerHTML = `<div class="note"><p class="muted">Checking ${esc(m.san)} with the engine…</p></div>`;
    await ctx.engineReady;
    const before = await ctx.engine.analyse(book.fenBefore, { depth: 12 });
    const afterFen = new Chess(book.fenBefore).move(m.san).after;
    const c = new Chess(afterFen);
    const lossYou = c.isCheckmate() ? 0 : winPct(before.lines[0].score) - (100 - winPct((await ctx.engine.analyse(afterFen, { depth: 12 })).lines[0].score));
    if (st !== s || s.ply !== i) return; // the user moved on meanwhile
    if (alt) {
      verdict = 'alt';
      html = `<div class="verdict ${alt.alsoGood ? 'good' : 'ok'}"><div class="headline"><span class="icon">${alt.alsoGood ? '✓' : '!'}</span> You played ${esc(m.san)}.</div><p>${esc(alt.text)}</p><p class="small">The lesson plays ${esc(book.san)}, explained below.</p></div>`;
    } else if (lossYou < 5) {
      verdict = 'fine';
      html = `<div class="verdict good"><div class="headline"><span class="icon">✓</span> ${esc(m.san)} is fine too: the engine rates it about as good.</div><p class="small">The lesson plays ${esc(book.san)}. Compare the ideas below.</p></div>`;
    } else {
      verdict = 'weaker';
      html = `<div class="verdict ${lossYou >= 15 ? 'miss' : 'ok'}"><div class="headline"><span class="icon">!</span> ${esc(m.san)} is ${lossYou >= 15 ? 'a clear mistake' : 'weaker'}.</div><p class="small">The engine says it gives away about ${Math.round(lossYou)}% of your winning chances. The lesson plays ${esc(book.san)}: read why below. (Soon, Explore will show you how ${esc(m.san)} gets punished.)</p></div>`;
    }
    logEvent('opening_guess', { opening: s.op.id, line: s.lineId, ply: i, expected: book.san, played: m.san, verdict, loss: Math.round(lossYou) });
    s.feedback = html;
    goTo(i + 1, true);
    return;
  }
  logEvent('opening_guess', { opening: s.op.id, line: s.lineId, ply: i, expected: book.san, played: m.san, verdict });
  s.feedback = html;
  goTo(i + 1, true);
}

function showIdea(id: string) {
  const idea = IDEA_BY_ID[id];
  if (!idea) return;
  logEvent('idea_open', { idea: id, from: st ? `${st.op.id}/${st.lineId}/${st.ply}` : 'list' });
  document.getElementById('sheet')?.remove();
  const el = document.createElement('div');
  el.id = 'sheet';
  el.className = 'sheet-backdrop';
  el.innerHTML = `<div class="sheet" role="dialog" aria-label="${esc(idea.title)}">
      <div class="sheet-head"><b>💡 ${esc(idea.title)}</b><button id="sheet-close" aria-label="Close">✕</button></div>
      <p class="lead">${esc(idea.short)}</p>
      ${paras(idea.body)}
    </div>`;
  document.body.append(el);
  const close = () => el.remove();
  el.addEventListener('click', (e) => e.target === el && close());
  document.getElementById('sheet-close')!.addEventListener('click', close);
}

/** Leaving the Openings tab. */
export function leaveOpenings() {
  active = false;
  st = null;
  resetTree();
  document.getElementById('sheet')?.remove();
}
