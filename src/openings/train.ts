// Train: key-position quizzes, and Explore (play any move; the engine shows how a bad move gets punished).
import type { Move, Square } from 'chess.js';
import { Chess } from 'chess.js';
import { Board } from '../board.ts';
import { NAME, VALUE, colorName, material, other, pointsText, squareSafety, uciToMove, winPct } from '../chesslib.ts';
import type { Analysis, Engine } from '../engine.ts';
import type { Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { showEval } from './evalchip.ts';
import { setSpot } from '../coach/spot.ts';
import { lineById, resolve } from './model.ts';
import { progressOf, saveProgress } from './store.ts';
import type { KeyPosition, Opening } from './types.ts';
import { bindIdeas, esc, ideaChips, marksToShapes } from './ui.ts';

interface EngineCtx {
  engine: Engine;
  engineReady: Promise<void>;
}

// ---------------------------------------------------------------- engine helpers

const cache = new Map<string, Analysis>();
async function analyse(e: EngineCtx, fen: string, depth = 14): Promise<Analysis> {
  const key = `${depth}|${fen}`;
  const hit = cache.get(key);
  if (hit) return hit;
  await e.engineReady;
  const a = await e.engine.analyse(fen, { depth });
  cache.set(key, a);
  return a;
}

/** Winning chances the mover gives away with this move (0 = as good as the engine's best). */
async function lossOf(e: EngineCtx, before: string, after: string): Promise<{ loss: number; best: Analysis; reply: Analysis | null }> {
  const best = await analyse(e, before);
  if (new Chess(after).isCheckmate()) return { loss: 0, best, reply: null };
  const reply = await analyse(e, after);
  return { loss: Math.max(0, winPct(best.lines[0].score) - (100 - winPct(reply.lines[0].score))), best, reply };
}

const sanOf = (fen: string, uci: string) => {
  const c = new Chess(fen);
  return uciToMove(c, uci)?.san ?? uci;
};

/** In plain words, why a move is bad: mate, a piece left en prise, or material lost by force. */
function reasonFor(beforeFen: string, move: Move, reply: Analysis | null): string {
  const them = colorName(other(move.color));
  const score = reply?.lines[0].score;
  if (score?.mate !== undefined && score.mate > 0) return `It allows mate: ${them} mates in ${score.mate}.`;
  const safety = squareSafety(beforeFen, move);
  if (!safety.safe && move.piece !== 'p') {
    return `Your ${NAME[move.piece]} on ${move.to} can be taken: ${them} wins ${pointsText(-safety.net)}.`;
  }
  if (reply) {
    const pv = reply.lines[0].pv;
    const c = new Chess(move.after);
    const me = move.color;
    const start = material(c, me);
    let worst = start;
    for (const u of pv.slice(0, 8)) {
      if (!uciToMove(c, u)) break;
      worst = Math.min(worst, material(c, me));
    }
    const lost = start - material(c, me);
    if (lost >= 2) return `${them} wins material by force: about ${pointsText(Math.round(lost))} after the line the engine shows.`;
    const first = new Chess(move.after);
    const m = uciToMove(first, pv[0]);
    if (m?.san.includes('+')) return `It lets ${them} start with a check (${m.san}) and take over.`;
    void worst;
  }
  return `No piece is lost at once, but ${them} gets a clearly better position: more active pieces, a weakness to attack, or a safer king.`;
}

/** One move of an engine line, in words. */
function caption(fenBefore: string, m: Move): string {
  const who = colorName(m.color);
  let s = m.captured ? `${who} takes the ${NAME[m.captured]} on ${m.to}` : `${who} plays ${m.san}`;
  const c = new Chess(m.after);
  if (c.isCheckmate()) return s + ': checkmate.';
  if (m.san.includes('+')) s += ', with check';
  if (m.promotion) s += `, and promotes to a ${NAME[m.promotion]}`;
  void fenBefore;
  return s + '.';
}

function materialText(fen: string): string {
  const d = material(new Chess(fen), 'w');
  if (d === 0) return 'Material is level.';
  return `${d > 0 ? 'White' : 'Black'} is up ${pointsText(Math.abs(d))}.`;
}

// ---------------------------------------------------------------- Explore

interface ExploreNode {
  fen: string;
  move?: Move;
  verdict?: string; // html, filled in when the engine has judged the move
  /** The engine's choice instead of this move (uci), when it differs. */
  best?: string;
}

export interface ExploreOptions extends EngineCtx {
  /** The opening it belongs to (its Explore page). Without one: a free experiment on any position. */
  op?: Opening;
  /** Board orientation without an opening (default: the side to move). */
  side?: 'white' | 'black';
  fen: string;
  /** Play this move at once (it came from a guess): judge it and offer the punishment. */
  san?: string;
}

const orientationOf = (o: ExploreOptions): 'white' | 'black' =>
  o.op?.side ?? o.side ?? (new Chess(o.fen).turn() === 'w' ? 'white' : 'black');

let ex: {
  o: ExploreOptions;
  board: Board;
  nodes: ExploreNode[];
  at: number;
  replay: { fen: string; moves: Move[]; i: number } | null;
} | null = null;

// The engine arrow: the best move for the side to move, before you play. Remembered on this device.
const HINT_KEY = 'cc.engineArrow';
let hintOn = localStorage.getItem(HINT_KEY) !== 'off';

function drawHintToggle() {
  const b = document.getElementById('xhint');
  if (!b) return;
  b.textContent = `Engine arrow: ${hintOn ? 'on' : 'off'}`;
  b.setAttribute('aria-pressed', String(hintOn));
  b.title = 'Show the engine\'s best move as a green arrow, for whoever is to move';
}

export function mountExplore(el: HTMLElement, o: ExploreOptions) {
  el.innerHTML = `
    <div class="study explore" id="explore-root">
      <div class="board-wrap"><div id="xboard" class="board"></div></div>
      <div class="study-side">
        <div class="study-title"><b>Explore</b> <span class="muted">play any move, for either side</span></div>
        <div class="controls">
          <button id="xfirst" aria-label="Start">|◀</button>
          <button id="xprev" aria-label="Back">◀</button>
          <span id="xcount" class="muted small"></span>
          <button id="xnext" aria-label="Forward">▶</button>
          <button id="xlast" aria-label="End">▶|</button>
        </div>
        <div class="evalrow">
          <div id="evalchip" class="evalchip"></div>
          <button id="xhint" class="chip hint-toggle"></button>
        </div>
        <div id="xhintline" class="hintline small"></div>
        <div id="xmoves" class="xmoves"></div>
        <div id="xnote"></div>
      </div>
    </div>`;
  ex = { o, board: new Board(document.getElementById('xboard')!, { experiment: false }), nodes: [{ fen: o.fen }], at: 0, replay: null };
  const nav = (f: () => void) => () => {
    if (!ex) return;
    f();
    drawExplore();
  };
  document.getElementById('xfirst')!.addEventListener('click', nav(() => (ex!.replay ? (ex!.replay.i = 0) : (ex!.at = 0))));
  document.getElementById('xprev')!.addEventListener('click', nav(() => (ex!.replay ? (ex!.replay.i = Math.max(0, ex!.replay.i - 1)) : (ex!.at = Math.max(0, ex!.at - 1)))));
  document.getElementById('xnext')!.addEventListener('click', nav(() => (ex!.replay ? (ex!.replay.i = Math.min(ex!.replay.moves.length, ex!.replay.i + 1)) : (ex!.at = Math.min(ex!.nodes.length - 1, ex!.at + 1)))));
  document.getElementById('xhint')!.addEventListener('click', () => {
    hintOn = !hintOn;
    localStorage.setItem(HINT_KEY, hintOn ? 'on' : 'off');
    logEvent('explore_hint', { on: hintOn });
    if (ex) drawExplore();
  });
  document.getElementById('xlast')!.addEventListener('click', nav(() => (ex!.replay ? (ex!.replay.i = ex!.replay.moves.length) : (ex!.at = ex!.nodes.length - 1))));
  logEvent('explore_open', { opening: o.op?.id ?? null, fen: o.fen, san: o.san ?? null });
  const mine = ex;
  setSpot(() => {
    if (ex !== mine || !ex) return null;
    const node = ex.nodes[ex.at];
    const m = node.move;
    const label = m ? `Explore, after ${m.before.split(' ')[5]}${m.color === 'w' ? '.' : '...'}${m.san}` : 'Explore, start position';
    return {
      fen: node.fen,
      label,
      route: o.op ? `#/o/${o.op.id}/train/explore?fen=${encodeURIComponent(node.fen)}` : location.hash,
      orientation: orientationOf(o),
      arrows: ex.board.drawn(),
      lastMove: m ? m.from + m.to : undefined,
    };
  });
  if (o.san) {
    const c = new Chess(o.fen);
    try {
      const m = c.move(o.san);
      void playExplore(m);
      return;
    } catch {
      /* fall through */
    }
  }
  drawExplore();
}

export function unmountExplore() {
  if (ex) setSpot(null);
  ex = null;
}

async function playExplore(m: Move) {
  const x = ex!;
  x.nodes = x.nodes.slice(0, x.at + 1);
  const node: ExploreNode = { fen: m.after, move: m };
  x.nodes.push(node);
  x.at = x.nodes.length - 1;
  x.replay = null;
  drawExplore();
  const { loss, best, reply } = await lossOf(x.o, m.before, m.after);
  if (ex !== x) return;
  const bestSan = sanOf(m.before, best.lines[0].pv[0]);
  const isBest = bestSan === m.san;
  const cls = loss < 5 ? 'good' : loss < 15 ? 'ok' : 'miss';
  const head =
    loss < 5
      ? `✓ ${esc(m.san)} is a good move${isBest ? ': the engine\'s first choice' : ''}.`
      : loss < 15
        ? `! ${esc(m.san)} is an inaccuracy (about ${Math.round(loss)}% of the winning chances).`
        : `✗ ${esc(m.san)} is a mistake (about ${Math.round(loss)}% of the winning chances).`;
  node.verdict = `<div class="verdict ${cls}">
      <div class="headline">${head}</div>
      ${loss >= 5 ? `<p>${esc(reasonFor(m.before, m, reply))}</p>` : ''}
      ${!isBest ? `<p class="small">The engine's choice: <b>${esc(bestSan)}</b>. <button class="chip" id="compare">Compare on the board</button></p>` : ''}
      ${loss >= 5 && reply ? `<button class="primary" id="punish">Show the punishment</button>` : ''}
    </div>`;
  if (!isBest) node.best = best.lines[0].pv[0];
  logEvent('explore_move', { opening: x.o.op?.id ?? null, san: m.san, loss: Math.round(loss), best: bestSan });
  if (x.nodes[x.at] === node) drawExplore();
}

function drawExplore() {
  const x = ex!;
  const node = x.nodes[x.at];
  const r = x.replay;
  drawHintToggle();
  html('xhintline', '');
  if (r) {
    // Replaying the engine's punishment line
    const c = new Chess(r.fen);
    for (const m of r.moves.slice(0, r.i)) c.move(m.san);
    const last = r.i > 0 ? r.moves[r.i - 1] : null;
    x.board.showStatic(c.fen(), last ? [last.from as Square, last.to as Square] : undefined);
    void showEval(document.getElementById('evalchip'), c.fen(), x.o.engine, x.o.engineReady);
    const next = r.moves[r.i];
    x.board.shapes(next ? [{ orig: next.from, dest: next.to, brush: 'blue' } as Shape] : []);
    text('xcount', `${r.i} / ${r.moves.length}`);
    const steps = r.moves
      .map((m, i) => `<li class="${i === r.i - 1 ? 'cur' : i < r.i ? 'past' : ''}">${esc(caption(m.before, m))}</li>`)
      .join('');
    html('xnote', `<div class="note theirs">
        <p class="note-head"><b>How it gets punished</b></p>
        <p class="small muted">The engine plays both sides. Step through with ▶; the blue arrow is the next move.</p>
        <ol class="punish">${steps}</ol>
        ${r.i === r.moves.length ? `<p><b>${esc(materialText(c.fen()))}</b></p>` : ''}
        <button id="back-explore">← Back to my move</button>
      </div>`);
    document.getElementById('back-explore')!.addEventListener('click', () => {
      x.replay = null;
      drawExplore();
    });
    setDisabled(r.i === 0, r.i === r.moves.length);
    drawMoves();
    return;
  }
  const lastMove = node.move ? ([node.move.from, node.move.to] as [Square, Square]) : undefined;
  const evaluated = showEval(document.getElementById('evalchip'), node.fen, x.o.engine, x.o.engineReady);
  x.board.show(node.fen, { lastMove, orientation: orientationOf(x.o), interactive: !new Chess(node.fen).isGameOver(), onMove: (m) => void playExplore(m) });
  text('xcount', `${x.at} / ${x.nodes.length - 1}`);
  setDisabled(x.at === 0, x.at === x.nodes.length - 1);
  drawMoves();
  const turn = colorName(new Chess(node.fen).turn());
  // Stepped back before a judged move that wasn't the engine's choice: show both moves.
  const next = x.nodes[x.at + 1];
  const compare = next?.move && next.best ? { mine: next.move, best: next.best } : null;
  html(
    'xnote',
    `${
      compare
        ? `<div class="note"><p><span class="key-red">Red</span>: your move <b>${esc(compare.mine.san)}</b>. <span class="key-blue">Blue</span>: the engine's choice <b>${esc(sanOf(node.fen, compare.best))}</b>.</p><p class="small muted">Press ▶ to go back to your move.</p></div>`
        : ''
    }${node.move ? node.verdict ?? `<div class="note"><p class="muted">Checking ${esc(node.move.san)} with the engine…</p></div>` : ''}
     <div class="note">
       <p class="small">${turn} to move: play any move on the board and the engine judges it. Try the moves you would really consider, good or bad.</p>
       ${x.at > 0 ? '<button id="xreset" class="chip">Start over</button>' : ''}
     </div>`,
  );
  document.getElementById('xreset')?.addEventListener('click', () => {
    x.nodes = [x.nodes[0]];
    x.at = 0;
    drawExplore();
  });
  document.getElementById('punish')?.addEventListener('click', () => void showPunishment());
  document.getElementById('compare')?.addEventListener('click', () => {
    x.at = Math.max(0, x.at - 1);
    drawExplore();
  });
  x.board.shapes(
    compare
      ? [
          { orig: compare.mine.from, dest: compare.mine.to, brush: 'red' } as Shape,
          { orig: compare.best.slice(0, 2), dest: compare.best.slice(2, 4), brush: 'blue' } as Shape,
        ]
      : [],
  );
  // The engine arrow (not while comparing: the blue arrow already is the engine's move there).
  if (!hintOn || compare) return;
  void evaluated.then((res) => {
    if (ex !== x || x.replay || x.nodes[x.at] !== node || !hintOn || !res?.best) return;
    x.board.shapes([{ orig: res.best.slice(0, 2), dest: res.best.slice(2, 4), brush: 'green' } as Shape]);
    html('xhintline', `<span class="key-green">Green arrow</span>: the engine's best move for ${colorName(new Chess(node.fen).turn())}, <b>${esc(sanOf(node.fen, res.best))}</b>.`);
  });
}

async function showPunishment() {
  const x = ex!;
  const node = x.nodes[x.at];
  html('xnote', `<div class="note"><p class="muted">The engine is working out the best punishment…</p></div>`);
  const a = await analyse(x.o, node.fen, 16);
  if (ex !== x) return;
  const c = new Chess(node.fen);
  const moves: Move[] = [];
  for (const u of a.lines[0].pv.slice(0, 10)) {
    const m = uciToMove(c, u);
    if (!m) break;
    moves.push(m);
  }
  x.replay = { fen: node.fen, moves, i: 0 };
  logEvent('explore_punish', { opening: x.o.op?.id ?? null, san: node.move?.san, line: moves.map((m) => m.san).join(' ') });
  drawExplore();
}

function drawMoves() {
  const x = ex!;
  const box = document.getElementById('xmoves')!;
  if (x.nodes.length < 2) {
    box.innerHTML = '';
    return;
  }
  box.innerHTML = x.nodes
    .slice(1)
    .map((n, i) => `<button class="gmove ${i + 1 === x.at ? 'cur' : ''}" data-at="${i + 1}">${esc(n.move!.san)}</button>`)
    .join(' ');
  box.querySelectorAll<HTMLButtonElement>('[data-at]').forEach((b) =>
    b.addEventListener('click', () => {
      x.at = Number(b.dataset.at);
      x.replay = null;
      drawExplore();
    }),
  );
}

// ← and → step through the moves (and the punishment replay), Home and End jump.
document.addEventListener('keydown', (e) => {
  if (!ex || !document.getElementById('explore-root') || (e.target as HTMLElement)?.tagName === 'INPUT') return;
  const id = ({ ArrowLeft: 'xprev', ArrowRight: 'xnext', Home: 'xfirst', End: 'xlast' } as Record<string, string>)[e.key];
  const b = id ? (document.getElementById(id) as HTMLButtonElement | null) : null;
  if (!b || b.disabled) return;
  e.preventDefault();
  b.click();
});

function setDisabled(atStart: boolean, atEnd: boolean) {
  for (const [id, off] of [['xfirst', atStart], ['xprev', atStart], ['xnext', atEnd], ['xlast', atEnd]] as const)
    (document.getElementById(id) as HTMLButtonElement).disabled = off;
}
const text = (id: string, t: string) => {
  const el = document.getElementById(id);
  if (el) el.textContent = t;
};
const html = (id: string, h: string) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = h;
};

// ---------------------------------------------------------------- Key positions

export interface QuizOptions extends EngineCtx {
  op: Opening;
  onExplore(fen: string, san?: string): void;
}

let quiz: { o: QuizOptions; board: Board; queue: KeyPosition[]; i: number; answered: boolean } | null = null;

function fenOf(op: Opening, k: KeyPosition): { fen: string; last?: [Square, Square] } {
  const steps = resolve(op, k.at.line);
  if (k.at.ply === 0) return { fen: new Chess().fen() };
  const s = steps[k.at.ply - 1];
  return { fen: s.fenAfter, last: [s.from as Square, s.to as Square] };
}

/** Positions you haven't solved yet come first, then the ones you got wrong, then the rest. */
function order(op: Opening): KeyPosition[] {
  const keys = progressOf(op.id).keys ?? {};
  const rank = (k: KeyPosition) => (!keys[k.id] ? 0 : !keys[k.id].lastRight ? 1 : 2);
  return [...op.keyPositions].sort((a, b) => rank(a) - rank(b) || (keys[a.id]?.ts ?? 0) - (keys[b.id]?.ts ?? 0));
}

export function mountQuiz(el: HTMLElement, o: QuizOptions) {
  if (!o.op.keyPositions.length) {
    el.innerHTML = `<p class="sec-intro">Key positions for this opening are being prepared.</p>`;
    return;
  }
  el.innerHTML = `
    <div class="study quiz" id="quiz-root">
      <div class="board-wrap"><div id="qboard" class="board"></div></div>
      <div class="study-side">
        <div class="study-title" id="qtitle"></div>
        <div id="qnote"></div>
      </div>
    </div>`;
  quiz = { o, board: new Board(document.getElementById('qboard')!, { experiment: false }), queue: order(o.op), i: 0, answered: false };
  const mine = quiz;
  setSpot(() => {
    if (quiz !== mine || !quiz) return null;
    const k = quiz.queue[quiz.i];
    const { fen, last } = fenOf(o.op, k);
    return {
      fen,
      label: `Key position: ${k.question}`,
      route: `#/o/${o.op.id}/line/${k.at.line}?ply=${k.at.ply}&from=train`,
      orientation: o.op.side,
      arrows: quiz.board.drawn(),
      lastMove: last ? last[0] + last[1] : undefined,
    };
  });
  showQuiz();
}

export function unmountQuiz() {
  if (quiz) setSpot(null);
  quiz = null;
}

function solvedCount(op: Opening) {
  const keys = progressOf(op.id).keys ?? {};
  return op.keyPositions.filter((k) => keys[k.id]?.lastRight).length;
}

function showQuiz() {
  const q = quiz!;
  const k = q.queue[q.i];
  q.answered = false;
  const { fen, last } = fenOf(q.o.op, k);
  q.board.show(fen, { lastMove: last, orientation: q.o.op.side, interactive: true, onMove: (m) => void answer(m) });
  q.board.shapes([]);
  const line = lineById(q.o.op, k.at.line);
  document.getElementById('qtitle')!.innerHTML = `<b>Key position ${q.i + 1} of ${q.queue.length}</b> <span class="muted">· ${solvedCount(q.o.op)} solved</span>`;
  html(
    'qnote',
    `<div class="note guess-prompt">
      <p class="prompt">${esc(k.question)}</p>
      <p class="muted small">From: ${esc(line.name)}. Play your move on the board.</p>
      <button id="qreveal">I don't know: show me</button>
    </div>`,
  );
  document.getElementById('qreveal')!.addEventListener('click', () => void answer(null));
}

async function answer(m: Move | null) {
  const q = quiz!;
  if (q.answered) return;
  q.answered = true;
  const k = q.queue[q.i];
  const op = q.o.op;
  q.board.freeze();
  let right = false;
  let verdict = '';
  if (m && k.answers.includes(m.san)) {
    right = true;
    verdict = `<div class="verdict good"><div class="headline">✓ ${esc(m.san)}: right!</div></div>`;
  } else if (m) {
    html('qnote', `<div class="note"><p class="muted">Checking ${esc(m.san)} with the engine…</p></div>`);
    const { loss } = await lossOf(q.o, m.before, m.after);
    if (quiz !== q) return;
    if (loss < 5) {
      right = true;
      verdict = `<div class="verdict good"><div class="headline">✓ ${esc(m.san)} is fine too.</div><p class="small">The engine rates it about as good. The idea this position teaches is ${esc(k.answers[0])}:</p></div>`;
    } else {
      verdict = `<div class="verdict ${loss >= 15 ? 'miss' : 'ok'}"><div class="headline">✗ ${esc(m.san)} isn't it (it gives away about ${Math.round(loss)}%).</div>
        <button class="chip" id="qpunish">🔬 Show how ${esc(m.san)} gets punished</button></div>`;
    }
  } else {
    verdict = `<div class="verdict ok"><div class="headline">The answer: ${esc(k.answers[0])}</div></div>`;
  }
  const { fen, last } = fenOf(op, k);
  const main = new Chess(fen).move(k.answers[0]);
  q.board.showStatic(fen, last);
  q.board.shapes([{ orig: main.from, dest: main.to, brush: 'green' } as Shape, ...marksToShapes(k.marks)]);
  saveProgress(op.id, (p) => {
    const prev = p.keys?.[k.id] ?? { seen: 0, right: 0, lastRight: false, ts: 0 };
    p.keys = { ...p.keys, [k.id]: { seen: prev.seen + 1, right: prev.right + (right ? 1 : 0), lastRight: right, ts: Date.now() } };
  });
  logEvent('opening_key', { opening: op.id, key: k.id, played: m?.san ?? null, right });
  const ideas = ideaChips(k.ideas);
  const more = k.answers.length > 1 ? `<p class="small muted">Also accepted: ${k.answers.slice(1).map(esc).join(', ')}.</p>` : '';
  html(
    'qnote',
    `${verdict}
     <div class="note mine">
       <div class="note-head"><b>${esc(k.answers[0])}</b><span class="who">the idea</span></div>
       <p>${esc(k.explain)}</p>
       ${ideas ? `<div class="chips">${ideas}</div>` : ''}
       ${more}
     </div>
     <div class="quiz-next">
       ${right ? '' : '<button id="qagain">Try again</button>'}
       <button class="primary" id="qnext">${q.i + 1 < q.queue.length ? 'Next position ▶' : 'Start again ▶'}</button>
     </div>`,
  );
  bindIdeas(document.getElementById('qnote')!, `${op.id}/key/${k.id}`);
  document.getElementById('qnext')!.addEventListener('click', () => {
    if (q.i + 1 < q.queue.length) q.i++;
    else {
      q.queue = order(op);
      q.i = 0;
    }
    showQuiz();
  });
  document.getElementById('qagain')?.addEventListener('click', showQuiz);
  document.getElementById('qpunish')?.addEventListener('click', () => q.o.onExplore(m!.before, m!.san));
  void VALUE;
}
