// The study board: one screen for every line (main line, branches, defences, traps) and for
// master games. Board, ◀ ▶ controls, the move tree (or the game's moves), and the explanation.
import type { Move, Square } from 'chess.js';
import { Chess } from 'chess.js';
import { Board } from '../board.ts';
import { winPct } from '../chesslib.ts';
import type { Engine } from '../engine.ts';
import { showEval } from './evalchip.ts';
import type { Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { annot, lineById, moveNumber, resolve, sideOf, type Step } from './model.ts';
import { progressOf, saveProgress } from './store.ts';
import { renderTree, resetTree } from './tree.ts';
import { moveLabel, setSpot } from '../coach/spot.ts';
import type { ModelGame, Opening } from './types.ts';
import { bindIdeas, esc, ideaChips, marksToShapes, paras } from './ui.ts';

export type StudySource = { kind: 'line'; lineId: string } | { kind: 'game'; game: ModelGame };

export interface StudyOptions {
  op: Opening;
  source: StudySource;
  ply: number;
  engine: Engine;
  engineReady: Promise<void>;
  /** Ask for your moves before showing them (Train › Play the lines). */
  drill?: boolean;
  /** The line or point changed: update the address bar (no redraw). */
  onRoute(source: StudySource, ply: number): void;
  /** "Experiment here": open Explore from this position (and play `san` there at once). */
  onExplore(fen: string, san?: string): void;
}

interface StudyState {
  o: StudyOptions;
  source: StudySource;
  steps: Step[];
  ply: number;
  board: Board;
  guess: boolean;
  guessing: boolean; // waiting for your move
  feedback: string; // the verdict on your last guess, shown above the note
  altShown: number | null; // the open "why not" alternative
}

let st: StudyState | null = null;

document.addEventListener('keydown', (e) => {
  if (!st || !document.getElementById('study') || (e.target as HTMLElement)?.tagName === 'INPUT') return;
  if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
});

function gameSteps(g: ModelGame): Step[] {
  const c = new Chess();
  return g.moves.map((note) => {
    const fenBefore = c.fen();
    const m = c.move(note.san);
    return { note, lineId: g.id, san: m.san, from: m.from, to: m.to, fenBefore, fenAfter: c.fen() };
  });
}

const stepsOf = (op: Opening, src: StudySource) => (src.kind === 'line' ? resolve(op, src.lineId) : gameSteps(src.game));

export function mountStudy(el: HTMLElement, o: StudyOptions) {
  resetTree();
  const isGame = o.source.kind === 'game';
  el.innerHTML = `
    <div class="study" id="study">
      <div class="board-wrap"><div id="board" class="board"></div></div>
      <div class="study-side">
        <div id="study-title" class="study-title"></div>
        <div class="controls">
          <button id="first" aria-label="Start">|◀</button>
          <button id="prev" aria-label="Back">◀</button>
          <span id="count" class="muted small"></span>
          <button id="next" class="primary" aria-label="Forward">▶</button>
          <button id="last" aria-label="End">▶|</button>
        </div>
        <div id="evalchip" class="evalchip"></div>
        ${
          isGame
            ? `<div class="tree-card"><div class="tree-head"><span>Moves</span></div><div id="gmoves" class="gmoves"></div></div>`
            : `<div class="tree-card">
                <div class="tree-head"><span>Move tree</span><span class="tree-key"><i class="k-w"></i>White <i class="k-b"></i>Black <i class="k-trap"></i>Trap</span></div>
                <div id="tree" class="tree"></div>
              </div>`
        }
        <div id="note"></div>
        <div class="study-tools">
          ${o.drill || isGame ? `<label class="guess"><input type="checkbox" id="guess" ${o.drill ? 'checked' : ''}> ${isGame ? `Guess ${o.op.side === 'white' ? 'White' : 'Black'}'s moves` : 'Guess your moves first'}</label>` : ''}
          <button id="explore" class="explore-btn">🔬 Experiment here</button>
        </div>
      </div>
    </div>`;
  const steps = stepsOf(o.op, o.source);
  st = {
    o,
    source: o.source,
    steps,
    ply: Math.max(0, Math.min(o.ply, steps.length)),
    board: new Board(document.getElementById('board')!, { experiment: false }),
    guess: !!o.drill,
    guessing: false,
    feedback: '',
    altShown: null,
  };
  const s = st;
  document.getElementById('first')!.addEventListener('click', () => goTo(0));
  document.getElementById('prev')!.addEventListener('click', () => step(-1));
  document.getElementById('next')!.addEventListener('click', () => step(1));
  document.getElementById('last')!.addEventListener('click', () => goTo(s.steps.length));
  document.getElementById('guess')?.addEventListener('change', (e) => {
    s.guess = (e.target as HTMLInputElement).checked;
    s.guessing = false;
    s.feedback = '';
    logEvent('opening_guess_mode', { opening: o.op.id, on: s.guess, game: isGame });
    draw();
  });
  document.getElementById('explore')!.addEventListener('click', () => {
    logEvent('opening_explore_from', { opening: o.op.id, ply: s.ply });
    o.onExplore(fenAt(s.ply));
  });
  setSpot(() => {
    if (st !== s) return null;
    const prev = s.ply > 0 ? s.steps[s.ply - 1] : null;
    const where = s.source.kind === 'line' ? lineById(o.op, s.source.lineId).name : `${s.source.game.white} – ${s.source.game.black}, ${s.source.game.year}`;
    return {
      fen: fenAt(s.ply),
      label: `${where}, ${prev ? `after ${moveLabel(s.ply, prev.san)}` : 'start'}`,
      route: location.hash,
      orientation: o.op.side,
      arrows: s.board.drawn(),
      lastMove: prev ? prev.from + prev.to : undefined,
    };
  });
  draw(true);
}

export function unmountStudy() {
  if (st) setSpot(null);
  st = null;
  resetTree();
}

function switchLine(lineId: string, ply: number) {
  const s = st!;
  s.source = { kind: 'line', lineId };
  s.feedback = '';
  s.steps = resolve(s.o.op, lineId);
  logEvent('opening_line', { opening: s.o.op.id, line: lineId, ply });
  goTo(ply, true);
}

function step(d: number) {
  const s = st!;
  if (d > 0 && s.guess && !s.guessing && s.ply < s.steps.length && sideOf(s.ply) === s.o.op.side) {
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
  const op = s.o.op;
  const src = s.source;
  const atEnd = s.ply === s.steps.length;
  saveProgress(op.id, (p) => {
    if (src.kind === 'line') {
      p.last = { line: src.lineId, ply: s.ply };
      if (atEnd && !p.studied[src.lineId]) {
        p.studied[src.lineId] = Date.now();
        logEvent('opening_line_done', { opening: op.id, line: src.lineId });
      }
    } else if (atEnd && !p.games?.[src.game.id]) {
      p.games = { ...p.games, [src.game.id]: Date.now() };
      logEvent('opening_game_done', { opening: op.id, game: src.game.id });
    }
  });
  s.o.onRoute(src, s.ply);
  draw(fresh);
}

function fenAt(ply: number): string {
  const s = st!;
  return ply === 0 ? new Chess().fen() : s.steps[ply - 1].fenAfter;
}

/** Show the current position, with the arrows of the last move's note. */
function drawBoard(fresh = false) {
  const s = st!;
  const fen = fenAt(s.ply);
  const prev = s.ply > 0 ? s.steps[s.ply - 1] : null;
  const lastMove = prev ? ([prev.from, prev.to] as [Square, Square]) : undefined;
  if (fresh || s.guessing) {
    s.board.show(fen, { lastMove, orientation: s.o.op.side, interactive: s.guessing, onMove: (m) => void judgeGuess(m) });
  } else {
    s.board.showStatic(fen, lastMove);
  }
  s.board.shapes(s.guessing ? [] : marksToShapes(prev?.note.marks));
}

function draw(fresh = false) {
  const s = st!;
  drawBoard(fresh);
  void showEval(document.getElementById('evalchip'), fenAt(s.ply), s.o.engine, s.o.engineReady, s.guess);
  setText('count', `${s.ply} / ${s.steps.length}`);
  disable('prev', s.ply === 0);
  disable('first', s.ply === 0);
  disable('next', s.ply === s.steps.length || s.guessing);
  disable('last', s.ply === s.steps.length);

  const title = document.getElementById('study-title')!;
  if (s.source.kind === 'line') {
    const line = lineById(s.o.op, s.source.lineId);
    title.innerHTML = `<span class="kind-dot kind-${line.kind}"></span>${esc(line.name)}`;
    renderTree(document.getElementById('tree')!, {
      op: s.o.op,
      lineId: s.source.lineId,
      ply: s.ply,
      hideAhead: s.guess ? s.o.op.side : null,
      onHover: (h) => {
        if (st !== s || s.guessing) return;
        if (!h) return drawBoard();
        s.board.showStatic(h.fenAfter, [h.from as Square, h.to as Square]);
        s.board.shapes([{ orig: h.from, dest: h.to, brush: 'blue' } as Shape]);
      },
      onPick: (lineId, ply) => {
        if (s.source.kind === 'line' && lineId === s.source.lineId) goTo(ply);
        else switchLine(lineId, ply);
      },
    });
  } else {
    const g = s.source.game;
    title.innerHTML = `<b>${esc(g.white)} – ${esc(g.black)}</b> <span class="muted">${esc(g.event)}, ${g.year} · ${g.result}</span>`;
    drawGameMoves();
  }
  document.getElementById('note')!.innerHTML = noteHtml();
  bindNote();
}

/** A master game's moves as a compact, clickable list. */
function drawGameMoves() {
  const s = st!;
  const box = document.getElementById('gmoves')!;
  const hide = (i: number) => s.guess && i >= s.ply && sideOf(i) === s.o.op.side;
  box.innerHTML = s.steps
    .map((x, i) => {
      const num = i % 2 === 0 ? `<span class="gnum">${moveNumber(i)}</span>` : '';
      const cls = i === s.ply - 1 ? 'cur' : i < s.ply ? 'past' : 'ahead';
      return `${num}<button class="gmove ${cls} ${x.note.mistake ? 'miss' : ''}" data-ply="${i + 1}">${hide(i) ? '?' : esc(x.san) + annot(x.note)}</button>`;
    })
    .join('');
  box.querySelectorAll<HTMLButtonElement>('[data-ply]').forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.ply))));
  const cur = box.querySelector<HTMLElement>('.cur');
  if (cur) {
    const top = cur.offsetTop - box.offsetTop;
    if (top < box.scrollTop || top + cur.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top - box.clientHeight / 2;
  }
}

function setText(id: string, t: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = t;
}
function disable(id: string, on: boolean) {
  const el = document.getElementById(id) as HTMLButtonElement | null;
  if (el) el.disabled = on;
}

function noteHtml(): string {
  const s = st!;
  const op = s.o.op;
  const parts: string[] = [];
  if (s.feedback) parts.push(s.feedback);
  const game = s.source.kind === 'game' ? s.source.game : null;

  if (s.guessing) {
    parts.push(`<div class="note guess-prompt">
      <p class="prompt">${game ? `What did ${esc(op.side === 'white' ? game.white : game.black)} play here` : 'Your move'} (${moveNumber(s.ply)})? And why?</p>
      <p class="muted small">Play it on the board. Any move is fine: you'll see the real move and what the engine thinks of yours.</p>
      <button id="reveal">Show me the move</button>
    </div>`);
    return parts.join('');
  }

  if (s.ply === 0) {
    if (game) {
      parts.push(`<div class="note card-intro">
        <p class="lead">${esc(game.white)} – ${esc(game.black)}</p>
        <p class="muted small">${esc(game.event)}, ${game.year} · ${game.result}</p>
        <p>${esc(game.summary)}</p>
        <p class="muted small">Press ▶ to play through it. Source: ${/^https?:/.test(game.source) ? `<a href="${esc(game.source)}" target="_blank" rel="noopener">${esc(new URL(game.source).hostname)}</a>` : esc(game.source)}</p>
      </div>`);
    } else {
      const line = lineById(op, (s.source as { lineId: string }).lineId);
      parts.push(`<div class="note card-intro">
        <p class="lead">${esc(line.name)}</p>
        ${line.summary ? `<p>${esc(line.summary)}</p>` : `<p>${esc(op.tagline)}</p>`}
        <p class="muted small">Press ▶ to start${s.guess ? ': you\'ll be asked to find your own moves' : ''}.</p>
      </div>`);
    }
  } else {
    const x = s.steps[s.ply - 1];
    const i = s.ply - 1;
    const mine = sideOf(i) === op.side;
    const who = game ? `${esc(sideOf(i) === 'white' ? game.white : game.black)}` : mine ? 'You' : 'Opponent';
    const alts = (x.note.whyNot ?? [])
      .map(
        (a, n) => `<div class="alt ${s.altShown === n ? 'open' : ''}">
          <button class="alt-q" data-alt="${n}">${a.alsoGood ? 'What about' : 'Why not'} ${moveNumber(i)}${esc(a.san)}?</button>
          ${s.altShown === n ? `<p>${a.alsoGood ? '<span class="tag good-tag">also good</span> ' : ''}${esc(a.text)}</p><p class="muted small">The board shows ${esc(a.san)} with a yellow arrow, in the position before ${esc(x.san)}.</p>` : ''}
        </div>`,
      )
      .join('');
    const ideas = ideaChips(x.note.ideas);
    parts.push(`<div class="note ${mine ? 'mine' : 'theirs'} ${x.note.mistake ? 'mistake' : ''}">
      <div class="note-head"><b>${moveNumber(i)}${esc(x.san)}</b><span class="who">${who}</span>${
        x.note.mistake ? '<span class="tag miss-tag">mistake</span>' : x.note.dubious ? '<span class="tag dub-tag">dubious</span>' : ''
      }</div>
      <p>${esc(x.note.why)}</p>
      ${ideas ? `<div class="chips">${ideas}</div>` : ''}
      ${x.note.deeper ? `<details class="deeper"><summary>Deeper</summary>${paras(x.note.deeper)}</details>` : ''}
      ${alts}
    </div>`);
  }

  if (s.ply === s.steps.length && s.steps.length) {
    if (game) {
      parts.push(`<div class="note plan"><p class="note-head"><b>Result: ${game.result}</b></p><p class="small">✓ Game played through.</p></div>`);
    } else {
      const lineId = (s.source as { lineId: string }).lineId;
      const line = lineById(op, lineId);
      const studied = progressOf(op.id).studied;
      // Other lines that start from this one, or share its start
      const related = op.lines.filter((l) => l.id !== lineId && (l.from?.line === lineId || l.from?.line === line.from?.line)).slice(0, 8);
      parts.push(`<div class="note plan">
        <p class="note-head"><b>The plan from here</b></p>
        <p>${esc(line.plan)}</p>
        <p class="small">✓ Line studied.${related.length ? ' Related lines:' : ''}</p>
        ${related.length ? `<div class="chips">${related.map((l) => `<button class="chip ${studied[l.id] ? 'soft' : ''}" data-goline="${l.id}">${studied[l.id] ? '✓ ' : ''}${esc(l.name)}</button>`).join('')}</div>` : ''}
      </div>`);
    }
  }
  return parts.join('');
}

function bindNote() {
  const s = st!;
  const note = document.getElementById('note')!;
  document.getElementById('reveal')?.addEventListener('click', () => {
    logEvent('opening_guess', { opening: s.o.op.id, src: srcId(), ply: s.ply, expected: s.steps[s.ply].san, played: null });
    s.feedback = '';
    goTo(s.ply + 1);
  });
  bindIdeas(note, `${s.o.op.id}/${srcId()}/${s.ply}`);
  note.querySelectorAll<HTMLButtonElement>('[data-alt]').forEach((b) =>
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
        logEvent('opening_whynot', { opening: s.o.op.id, src: srcId(), ply: s.ply, alt: alt.san });
        note.innerHTML = noteHtml();
        bindNote();
      } else draw();
    }),
  );
  note.querySelectorAll<HTMLButtonElement>('[data-goline]').forEach((b) =>
    b.addEventListener('click', () => {
      const l = lineById(s.o.op, b.dataset.goline!);
      switchLine(l.id, l.from ? l.from.ply : 0);
    }),
  );
}

const srcId = () => (st!.source.kind === 'line' ? st!.source.lineId : `game:${st!.source.game.id}`);

/** You played a move while guessing: compare it with the lesson (or master's) move. */
async function judgeGuess(m: Move) {
  const s = st!;
  const i = s.ply;
  const book = s.steps[i];
  const alt = book.note.whyNot?.find((a) => a.san === m.san);
  const real = s.source.kind === 'game' ? 'the game move' : 'the lesson move';
  let verdict: 'book' | 'alt' | 'fine' | 'weaker';
  let html: string;
  let loss: number | undefined;
  if (m.san === book.san) {
    verdict = 'book';
    html = `<div class="verdict good"><div class="headline"><span class="icon">✓</span> ${esc(m.san)}: exactly ${real}.</div></div>`;
  } else {
    s.board.freeze();
    document.getElementById('note')!.innerHTML = `<div class="note"><p class="muted">Checking ${esc(m.san)} with the engine…</p></div>`;
    await s.o.engineReady;
    const before = await s.o.engine.analyse(book.fenBefore, { depth: 12 });
    const afterFen = new Chess(book.fenBefore).move(m.san).after;
    loss = new Chess(afterFen).isCheckmate()
      ? 0
      : winPct(before.lines[0].score) - (100 - winPct((await s.o.engine.analyse(afterFen, { depth: 12 })).lines[0].score));
    if (st !== s || s.ply !== i) return; // you moved on meanwhile
    if (alt) {
      verdict = 'alt';
      html = `<div class="verdict ${alt.alsoGood ? 'good' : 'ok'}"><div class="headline"><span class="icon">${alt.alsoGood ? '✓' : '!'}</span> You played ${esc(m.san)}.</div><p>${esc(alt.text)}</p><p class="small">${real === 'the game move' ? 'The game went' : 'The lesson plays'} ${esc(book.san)}, explained below.</p></div>`;
    } else if (loss < 5) {
      verdict = 'fine';
      html = `<div class="verdict good"><div class="headline"><span class="icon">✓</span> ${esc(m.san)} is fine too: the engine rates it about as good.</div><p class="small">${real === 'the game move' ? 'The game went' : 'The lesson plays'} ${esc(book.san)}. Compare the ideas below.</p></div>`;
    } else {
      verdict = 'weaker';
      const fen = book.fenBefore;
      html = `<div class="verdict ${loss >= 15 ? 'miss' : 'ok'}"><div class="headline"><span class="icon">!</span> ${esc(m.san)} is ${loss >= 15 ? 'a clear mistake' : 'weaker'}.</div><p class="small">The engine says it gives away about ${Math.round(loss)}% of your winning chances. ${real === 'the game move' ? 'The game went' : 'The lesson plays'} ${esc(book.san)}: read why below.</p><button class="chip" data-punish="${esc(m.san)}" data-fen="${esc(fen)}">🔬 Show how ${esc(m.san)} gets punished</button></div>`;
    }
  }
  logEvent('opening_guess', { opening: s.o.op.id, src: srcId(), ply: i, expected: book.san, played: m.san, verdict, loss: loss === undefined ? undefined : Math.round(loss) });
  s.feedback = html;
  goTo(i + 1, true);
  document.querySelector<HTMLButtonElement>('[data-punish]')?.addEventListener('click', (e) => {
    const b = e.currentTarget as HTMLButtonElement;
    s.o.onExplore(b.dataset.fen!, b.dataset.punish!);
  });
}
