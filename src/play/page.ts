// Play the engine: whole games at a strength you choose (#/play, #/play/game). The engine runs
// in this browser, in its own worker while you are on the page. A finished game goes to
// My games, where the engine reviews it like a pasted game.
import { Chess, type Move, type Square } from 'chess.js';
import { Board } from '../board.ts';
import type { Engine } from '../engine.ts';
import { logEvent } from '../log.ts';
import { store } from '../store.ts';
import { addPasted, parsePgn, runPasteAnalysis } from '../coach/pasted.ts';
import { showEval } from '../openings/evalchip.ts';
import { botMove, LEVELS, scoreCp, type Level } from './bot.ts';
import { CLOCKS, playState, recordAt, savePlay, suggestUp, type ClockId, type PlayGame, type PlayRecord, type PlayState } from './store.ts';

export interface PlayContext {
  shell(body: string): void;
  /** A fresh engine worker for the bot (terminated when you leave the page). */
  makeEngine(): Engine;
  /** Pause the background analysis of your chess.com games while a game is on. */
  pauseOthers(p: boolean): void;
  /** The engine that shows the evaluation, when you turn it on (not the bot's: it would slow its moves). */
  evalEngine: Engine;
  evalReady: Promise<void>;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const LEVEL_TEXT: Record<Level, string> = {
  300: 'Leaves pieces hanging often and doesn\'t see your threats. Takes whatever you leave loose.',
  500: 'Still hangs a piece now and then, and misses most tactics two moves deep.',
  800: 'Plays sensible moves, but a loose piece or a simple fork is a normal part of its games.',
  1000: 'Rarely hangs a piece outright; still falls for forks and pins.',
  1200: 'Sees most simple tactics. A clear mistake every few moves.',
  1400: 'A solid club player: punishes loose pieces, makes a few mistakes a game.',
  1600: 'Few outright blunders: anything you leave loose gets taken.',
  1800: 'A strong club player. Its mistakes are small and come rarely.',
  2000: 'Expert strength: sharp tactics, careful defence.',
  2200: 'Master strength: very few mistakes.',
  2500: 'Grandmaster strength: almost no mistakes.',
};

const botName = (lv: Level) => `Engine ${lv}`;
const clockOf = (id: ClockId) => CLOCKS.find((c) => c.id === id) ?? CLOCKS[0];
const RESULT_WORD = { win: 'You won', loss: 'You lost', draw: 'Draw' } as const;

// ---------------------------------------------------------------- the page's state

interface Live {
  ctx: PlayContext;
  g: PlayGame;
  chess: Chess;
  board: Board;
  engine: Engine | null;
  /** When the side to move started thinking (performance.now()). */
  turnStart: number;
  tick: number;
  /** Bumped to cancel a bot move that is on its way (takeback, leaving the page). */
  token: number;
  thinking: boolean;
  /** The bot's own score of its last positions: it resigns a hopeless game at the higher levels. */
  botEvals: number[];
  drawOffered: boolean;
}
let live: Live | null = null;
let engineRef: Engine | null = null;
let engineReady: Promise<Engine> | null = null;

/** The bot's own engine worker, started on first use. */
function getEngine(ctx: PlayContext): Promise<Engine> {
  if (!engineReady) {
    const e = ctx.makeEngine();
    engineRef = e;
    engineReady = e.init({ Hash: 16 }).then(() => e);
  }
  return engineReady;
}

export function leavePlay() {
  if (!live) return;
  const L = live;
  live = null;
  L.token++;
  window.clearInterval(L.tick);
  if (!L.g.result) {
    chargeClock(L);
    saveCurrent(L.g);
  }
  L.ctx.pauseOthers(false);
  engineRef?.terminate();
  engineRef = null;
  engineReady = null;
}

/** #/play and #/play/game. */
export function routePlay(ctx: PlayContext, parts: string[]) {
  leavePlay();
  const s = playState();
  if (parts[1] === 'game' && s.current) return renderGame(ctx, s.current);
  if (parts[1] === 'game') {
    location.replace('#/play');
    return;
  }
  renderSetup(ctx, s);
}

/** The card on the Home page. */
export function playHomeCard(): string {
  const s = playState();
  const cur = s.current && !s.current.result ? s.current : null;
  const sug = suggestUp(s);
  const last = s.history[0];
  return `<section class="card today-card play">
      <div class="tc-head"><span class="tc-icon">♟</span><h2>Play the engine</h2></div>
      <p>Whole games at the strength you choose, from 300 to 2500. The engine reviews every game afterwards.</p>
      ${last ? `<p class="small muted">Last game: ${RESULT_WORD[last.result].toLowerCase()} against ${botName(last.level)}.${sug ? ` <b>Ready for ${sug.to}?</b>` : ''}</p>` : ''}
      <a class="button primary" href="#/play${cur ? '/game' : ''}">${cur ? `Continue your game vs ${botName(cur.level)}` : 'Play a game'}</a>
    </section>`;
}

// ---------------------------------------------------------------- choosing a game

function renderSetup(ctx: PlayContext, s: PlayState) {
  const cur = s.current && !s.current.result ? s.current : null;
  const sug = suggestUp(s);
  const p = s.prefs;
  const levelBtn = (lv: Level) => {
    const r = recordAt(s, lv);
    const n = r.w + r.d + r.l;
    return `<button class="pl-level ${lv === p.level ? 'on' : ''}" data-level="${lv}"><b>${lv}</b><span>${n ? `${r.w}–${r.d}–${r.l}` : '&nbsp;'}</span></button>`;
  };
  const seg = (name: string, items: { id: string; label: string }[], on: string) =>
    `<div class="pl-seg" data-seg="${name}">${items.map((x) => `<button data-v="${x.id}" class="${x.id === on ? 'on' : ''}">${esc(x.label)}</button>`).join('')}</div>`;
  ctx.shell(`
    <div class="play-page">
      <section class="page-head">
        <h1>Play the engine</h1>
        <p class="muted">A whole game against the engine at the strength you choose. When it's over, the engine goes through it with you in My games.</p>
      </section>
      ${
        cur
          ? `<section class="card pl-continue"><p><b>Your game against ${botName(cur.level)} isn't finished</b> (${Math.ceil(cur.moves.length / 2)} moves so far).</p><a class="button primary" href="#/play/game">Continue it</a></section>`
          : ''
      }
      ${sug ? `<section class="card pl-suggest"><p>🎉 <b>Three wins in a row against ${botName(sug.from)}.</b> Ready to try ${sug.to}?</p><button class="primary" id="pl-up">Play ${sug.to}</button></section>` : ''}
      <section class="card pl-setup">
        <h2>Strength</h2>
        <div class="pl-levels">${LEVELS.map(levelBtn).join('')}</div>
        <p class="small muted pl-level-note" id="pl-level-note">${esc(LEVEL_TEXT[p.level])}</p>
        <p class="small muted pl-legend">Under each number: your wins–draws–losses against it.</p>
        <h2>Your pieces</h2>
        ${seg('color', [{ id: 'white', label: 'White' }, { id: 'random', label: 'Either' }, { id: 'black', label: 'Black' }], p.color)}
        <h2>Clock</h2>
        ${seg('clock', CLOCKS, p.clock)}
        <p class="small muted" id="pl-clock-note"></p>
        <button class="primary big" id="pl-start">Play</button>
        <p class="small muted">You can take a move back, and turn on the engine's evaluation (+/−) if you want it. There are no hints: the review afterwards shows what you missed.</p>
      </section>
      ${historyHtml(s.history)}
    </div>`);
  const note = () => {
    const c = clockOf(playState().prefs.clock);
    document.getElementById('pl-clock-note')!.textContent = c.base
      ? `${c.base / 60} minutes each${c.inc ? `, plus ${c.inc} seconds after every move` : ''}. The engine's clock runs too: it takes its time like a person would.`
      : 'Think as long as you like.';
  };
  note();
  const setPrefs = (f: (x: PlayState['prefs']) => void) => {
    const st = playState();
    f(st.prefs);
    savePlay(st);
  };
  document.querySelectorAll<HTMLButtonElement>('.pl-level').forEach((b) =>
    b.addEventListener('click', () => {
      const lv = Number(b.dataset.level) as Level;
      setPrefs((x) => (x.level = lv));
      document.querySelectorAll('.pl-level').forEach((x) => x.classList.toggle('on', x === b));
      document.getElementById('pl-level-note')!.textContent = LEVEL_TEXT[lv];
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-seg]').forEach((segEl) =>
    segEl.querySelectorAll<HTMLButtonElement>('button').forEach((b) =>
      b.addEventListener('click', () => {
        const v = b.dataset.v!;
        setPrefs((x) => {
          if (segEl.dataset.seg === 'color') x.color = v as PlayState['prefs']['color'];
          else x.clock = v as ClockId;
        });
        segEl.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        note();
      }),
    ),
  );
  document.getElementById('pl-start')!.addEventListener('click', () => startGame(ctx));
  document.getElementById('pl-up')?.addEventListener('click', () => {
    setPrefs((x) => (x.level = sug!.to));
    startGame(ctx);
  });
}

function historyHtml(h: PlayRecord[]): string {
  if (!h.length) return '';
  const row = (r: PlayRecord) => {
    const d = new Date(r.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    const extra = [clockOf(r.clock).base ? clockOf(r.clock).label : '', r.takebacks ? `${r.takebacks} takeback${r.takebacks > 1 ? 's' : ''}` : '', r.evalUsed ? 'evaluation on' : ''].filter(Boolean).join(' · ');
    return `<li><span class="tag res-${r.result}">${RESULT_WORD[r.result]}</span> <span>vs <b>${botName(r.level)}</b> with ${r.me === 'white' ? 'White' : 'Black'}, ${esc(r.how)}, ${Math.ceil(r.moves / 2)} moves</span> <span class="small muted">${d}${extra ? ` · ${esc(extra)}` : ''}</span>${r.reviewId ? ` <a href="#/games/${r.reviewId}">Review</a>` : ''}</li>`;
  };
  return `<section class="card pl-history"><h2>Your games</h2><ul>${h.slice(0, 12).map(row).join('')}</ul></section>`;
}

function startGame(ctx: PlayContext) {
  const s = playState();
  const cur = s.current && !s.current.result ? s.current : null;
  if (cur) {
    if (cur.moves.length >= 2 && !confirm(`Your game against ${botName(cur.level)} isn't finished. Resign it and start a new one?`)) return;
    if (cur.moves.length >= 2) finish(cur, 'loss', 'by resignation', s);
  }
  const p = s.prefs;
  const me = p.color === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : p.color;
  const c = clockOf(p.clock);
  s.current = {
    id: 'bg' + Date.now().toString(36),
    level: p.level,
    me,
    clock: p.clock,
    moves: [],
    times: [],
    left: [c.base * 1000, c.base * 1000],
    started: Date.now(),
    takebacks: 0,
  };
  savePlay(s);
  logEvent('play_start', { level: p.level, me, clock: p.clock });
  if (location.hash === '#/play/game') routePlay(ctx, ['play', 'game']);
  else location.hash = '#/play/game';
}

// ---------------------------------------------------------------- the game

function saveCurrent(g: PlayGame) {
  const s = playState();
  if (s.current?.id !== g.id) return; // replaced meanwhile (another tab or device)
  s.current = g;
  savePlay(s);
}

function renderGame(ctx: PlayContext, g: PlayGame) {
  const timed = clockOf(g.clock).base > 0;
  ctx.shell(`
    <div class="play-page pl-game">
      <div class="pl-top">
        <a class="back" href="#/play">← Play</a>
        <span class="small muted">${botName(g.level)} · ${esc(clockOf(g.clock).label)}</span>
      </div>
      <div class="pl-main">
        <div class="pl-boardcol">
          <div class="pl-bar opp"><span class="pl-who">${botName(g.level)}</span><span class="pl-think" id="pl-think" hidden>thinking…</span>${timed ? '<span class="pl-clock" id="clk-opp"></span>' : ''}</div>
          <div class="board-wrap"><div id="pl-board" class="board"></div></div>
          <div class="pl-bar me"><span class="pl-who">You</span>${timed ? '<span class="pl-clock" id="clk-me"></span>' : ''}</div>
        </div>
        <div class="pl-side">
          <div class="card pl-status-card">
            <p id="pl-status" class="pl-status"></p>
            <div class="pl-actions" id="pl-actions">
              <button id="pl-back">↶ Take back</button>
              <button id="pl-draw">½ Offer a draw</button>
              <button id="pl-resign">⚑ Resign</button>
            </div>
            <div id="pl-end"></div>
          </div>
          <div class="card pl-eval-card">
            <label class="pl-eval-toggle"><input type="checkbox" id="pl-eval"> <span>± Show the evaluation</span></label>
            <div id="pl-evalchip" class="evalchip" hidden></div>
            <p class="small muted" id="pl-eval-note">The engine's score after every move: + is good for White, − for Black, 1.0 is about a pawn. A game with it on doesn't count toward moving up a level.</p>
          </div>
          <div class="card pl-moves-card"><div class="tree-head"><span>Moves</span></div><div id="pl-moves" class="gmoves"></div></div>
        </div>
      </div>
    </div>`);
  const chess = new Chess();
  for (const u of g.moves) chess.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  const L: Live = {
    ctx,
    g,
    chess,
    board: new Board(document.getElementById('pl-board')!, { experiment: false }),
    engine: null,
    turnStart: performance.now(),
    tick: 0,
    token: 0,
    thinking: false,
    botEvals: [],
    drawOffered: false,
  };
  live = L;
  if (!g.result) ctx.pauseOthers(true);
  document.getElementById('pl-back')!.addEventListener('click', () => takeBack(L));
  const evalBox = document.getElementById('pl-eval') as HTMLInputElement;
  evalBox.checked = !!playState().prefs.showEval;
  evalBox.addEventListener('change', () => {
    const st = playState();
    st.prefs.showEval = evalBox.checked;
    savePlay(st);
    drawEval(L);
  });
  document.getElementById('pl-draw')!.addEventListener('click', () => void offerDraw(L));
  document.getElementById('pl-resign')!.addEventListener('click', () => {
    if (!confirm('Resign this game?')) return;
    endGame(L, 'loss', 'by resignation');
  });
  if (timed) L.tick = window.setInterval(() => drawClocks(L), 100);
  const last = g.moves[g.moves.length - 1];
  L.board.show(chess.fen(), { interactive: false, orientation: g.me, lastMove: last ? [last.slice(0, 2) as Square, last.slice(2, 4) as Square] : undefined });
  if (g.result) return drawEnd(L);
  nextTurn(L);
}

const myTurn = (L: Live) => (L.chess.turn() === 'w') === (L.g.me === 'white');
const sideIdx = (c: 'w' | 'b') => (c === 'w' ? 0 : 1);

/** Whose move it is decides what happens next: your board unlocks, or the engine thinks. */
function nextTurn(L: Live) {
  if (live !== L || L.g.result) return;
  L.turnStart = performance.now();
  drawMoves(L);
  drawClocks(L);
  drawEval(L);
  if (myTurn(L)) {
    const last = L.g.moves[L.g.moves.length - 1];
    L.board.next(L.chess.fen(), last ? [last.slice(0, 2) as Square, last.slice(2, 4) as Square] : undefined, { interactive: true, onMove: (m) => onMyMove(L, m) });
    setStatus(L, L.chess.inCheck() ? 'Check! Your move.' : L.g.moves.length < 2 ? `Your move. You have ${L.g.me === 'white' ? 'White' : 'Black'}.` : 'Your move.');
  } else {
    void engineTurn(L);
  }
  drawButtons(L);
}

/** The evaluation, if you turned it on (from then on the game counts as one with help). */
function drawEval(L: Live) {
  if (live !== L) return;
  const on = !!playState().prefs.showEval;
  const el = document.getElementById('pl-evalchip');
  document.getElementById('pl-eval-note')!.hidden = on;
  if (!on) {
    if (el) el.hidden = true;
    return;
  }
  if (!L.g.result && !L.g.evalUsed) {
    L.g.evalUsed = true;
    saveCurrent(L.g);
  }
  void showEval(el, L.chess.fen(), L.ctx.evalEngine, L.ctx.evalReady);
}

function setStatus(L: Live, text: string) {
  if (live !== L) return;
  document.getElementById('pl-status')!.textContent = text;
}

function drawButtons(L: Live) {
  const over = !!L.g.result;
  document.getElementById('pl-actions')!.hidden = over;
  const myMoves = L.g.moves.filter((_, i) => (i % 2 === 0) === (L.g.me === 'white')).length;
  (document.getElementById('pl-back') as HTMLButtonElement).disabled = myMoves === 0;
  (document.getElementById('pl-draw') as HTMLButtonElement).disabled = L.thinking || L.drawOffered || L.g.moves.length < 10;
}

/** Take the time the side to move has used off its clock (and start counting again from now). */
function chargeClock(L: Live): number {
  const now = performance.now();
  const used = now - L.turnStart;
  L.turnStart = now;
  if (!clockOf(L.g.clock).base) return used;
  L.g.left[sideIdx(L.chess.turn())] -= used;
  return used;
}

function onMyMove(L: Live, m: Move) {
  if (live !== L || L.g.result) return;
  chargeClock(L);
  if (flagged(L)) return;
  played(L, L.chess.move({ from: m.from, to: m.to, promotion: m.promotion }));
}

/** A move was made on the board (yours or the engine's): record it, then check the end. */
function played(L: Live, m: Move) {
  const c = clockOf(L.g.clock);
  const i = sideIdx(m.color);
  if (c.base) {
    L.g.left[i] += c.inc * 1000;
    L.g.times.push(Math.max(0, L.g.left[i]));
  }
  L.g.moves.push(m.from + m.to + (m.promotion ?? ''));
  saveCurrent(L.g);
  if (checkEnd(L)) return;
  nextTurn(L);
}

/** Checkmate, stalemate and the draws chess.js knows. */
function checkEnd(L: Live): boolean {
  const c = L.chess;
  if (c.isCheckmate()) {
    const iWon = c.turn() !== L.g.me[0];
    endGame(L, iWon ? 'win' : 'loss', 'by checkmate');
    return true;
  }
  if (c.isStalemate()) return endGame(L, 'draw', 'by stalemate'), true;
  if (c.isInsufficientMaterial()) return endGame(L, 'draw', 'by insufficient material'), true;
  if (c.isThreefoldRepetition()) return endGame(L, 'draw', 'by repetition'), true;
  if (c.isDrawByFiftyMoves()) return endGame(L, 'draw', 'by the 50-move rule'), true;
  return false;
}

/** Only a king, or a king and one bishop or knight: can't mate, so running out of time against it is a draw. */
function cantMate(c: Chess, color: 'w' | 'b'): boolean {
  const pieces = c.board().flat().filter((p) => p && p.color === color && p.type !== 'k');
  return pieces.length === 0 || (pieces.length === 1 && (pieces[0]!.type === 'n' || pieces[0]!.type === 'b'));
}

/** Out of time? Then the game is over. */
function flagged(L: Live): boolean {
  if (!clockOf(L.g.clock).base) return false;
  const side = L.chess.turn();
  if (L.g.left[sideIdx(side)] > 0) return false;
  L.g.left[sideIdx(side)] = 0;
  const other = side === 'w' ? 'b' : 'w';
  const mine = side === L.g.me[0];
  if (cantMate(L.chess, other)) endGame(L, 'draw', 'on time, but the other side couldn\'t mate');
  else endGame(L, mine ? 'loss' : 'win', 'on time');
  return true;
}

function fmtClock(ms: number): string {
  const s = Math.max(0, ms) / 1000;
  if (s < 20) return `0:${s.toFixed(1).padStart(4, '0')}`;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

function drawClocks(L: Live) {
  if (live !== L || !clockOf(L.g.clock).base) return;
  const turn = L.chess.turn();
  const running = !L.g.result;
  const shown = (side: 'w' | 'b') => L.g.left[sideIdx(side)] - (running && side === turn ? performance.now() - L.turnStart : 0);
  const meSide = L.g.me[0] as 'w' | 'b';
  const oppSide = meSide === 'w' ? 'b' : 'w';
  const put = (id: string, side: 'w' | 'b') => {
    const el = document.getElementById(id);
    if (!el) return;
    const ms = shown(side);
    el.textContent = fmtClock(ms);
    el.classList.toggle('run', running && side === turn);
    el.classList.toggle('low', ms < 30000);
  };
  put('clk-me', meSide);
  put('clk-opp', oppSide);
  // Your flag falls while you think: the engine's is checked when it moves.
  if (running && turn === meSide && shown(meSide) <= 0) {
    chargeClock(L);
    flagged(L);
  }
}

function drawMoves(L: Live) {
  const box = document.getElementById('pl-moves');
  if (!box) return;
  const sans = L.chess.history();
  box.innerHTML = sans.length
    ? sans.map((san, i) => `${i % 2 === 0 ? `<span class="gnum">${i / 2 + 1}.</span>` : ''}<span class="gmove-text ${i === sans.length - 1 ? 'cur' : ''}">${esc(san)}</span>`).join(' ')
    : '<span class="muted small">No moves yet.</span>';
  box.scrollTop = box.scrollHeight;
}

/** How long the engine "thinks", like a person with this much time. */
function thinkTime(L: Live): number {
  const c = clockOf(L.g.clock);
  const r = 0.6 + Math.random() * 0.8;
  const early = L.g.moves.length < 8;
  if (!c.base) return (early ? 500 : 900) * r;
  const left = L.g.left[sideIdx(L.chess.turn())] / 1000;
  if (left < 20) return 400 * r;
  const t = (left / 90 + c.inc * 0.5) * r;
  return 1000 * Math.min(early ? 2 : 8, Math.max(0.8, t));
}

async function engineTurn(L: Live) {
  const token = ++L.token;
  L.thinking = true;
  document.getElementById('pl-think')!.hidden = false;
  setStatus(L, 'The engine is thinking…');
  L.board.next(L.chess.fen(), lastMoveOf(L), { interactive: false });
  const wait = new Promise((r) => window.setTimeout(r, thinkTime(L)));
  const fen = L.chess.fen();
  const engine = await getEngine(L.ctx);
  const [res] = await Promise.all([botMove(engine, fen, L.g.level), wait]);
  if (live !== L || token !== L.token || L.g.result || L.chess.fen() !== fen) return;
  L.thinking = false;
  document.getElementById('pl-think')!.hidden = true;
  chargeClock(L);
  if (flagged(L)) return;
  if (res.eval !== null) {
    L.botEvals.push(res.eval);
    // From 1600 up, a hopeless game is resigned, as a player of that strength would.
    if (L.g.level >= 1600 && L.botEvals.length >= 3 && L.botEvals.slice(-3).every((e) => e <= -800)) {
      endGame(L, 'win', 'by resignation (the engine resigned)');
      return;
    }
  }
  const m = L.chess.move({ from: res.uci.slice(0, 2), to: res.uci.slice(2, 4), promotion: res.uci[4] });
  played(L, m);
}

const lastMoveOf = (L: Live): [Square, Square] | undefined => {
  const u = L.g.moves[L.g.moves.length - 1];
  return u ? [u.slice(0, 2) as Square, u.slice(2, 4) as Square] : undefined;
};

/** Undo your last move (and the engine's answer to it). */
function takeBack(L: Live) {
  if (L.g.result) return;
  const mine = (i: number) => (i % 2 === 0) === (L.g.me === 'white');
  if (!L.g.moves.some((_, i) => mine(i))) return;
  chargeClock(L);
  L.token++; // the engine's answer, if it's still thinking, is dropped
  L.thinking = false;
  document.getElementById('pl-think')!.hidden = true;
  const timed = clockOf(L.g.clock).base > 0;
  // the engine's answers after your last move, then your move
  while (L.g.moves.length && !mine(L.g.moves.length - 1)) {
    L.chess.undo();
    L.g.moves.pop();
    if (timed) L.g.times.pop();
  }
  L.chess.undo();
  L.g.moves.pop();
  if (timed) L.g.times.pop();
  L.g.takebacks++;
  L.botEvals = [];
  saveCurrent(L.g);
  logEvent('play_takeback', { level: L.g.level, ply: L.g.moves.length });
  nextTurn(L);
}

async function offerDraw(L: Live) {
  if (L.g.result || L.thinking || L.drawOffered) return;
  L.drawOffered = true;
  drawButtons(L);
  setStatus(L, 'You offered a draw…');
  const fen = L.chess.fen();
  const a = await (await getEngine(L.ctx)).analyse(fen, { depth: 12 });
  if (live !== L || L.g.result || L.chess.fen() !== fen) return;
  // The score is yours (you are to move): the engine takes a draw when it isn't better.
  const mine = a.lines[0] ? scoreCp(a.lines[0].score) : 0;
  if (mine >= -30) endGame(L, 'draw', 'by agreement');
  else {
    setStatus(L, 'The engine declines: it thinks it is better, and plays on. Your move.');
    window.setTimeout(() => {
      if (live === L && !L.g.result) L.drawOffered = false;
      if (live === L) drawButtons(L);
    }, 30000);
  }
}

// ---------------------------------------------------------------- the end

/** Record a finished game, and keep it for review in My games. Returns the record. */
function finish(g: PlayGame, result: 'win' | 'loss' | 'draw', how: string, s = playState()): PlayRecord {
  g.result = result;
  g.how = how;
  g.ended = Date.now();
  g.reviewId = saveForReview(g) ?? undefined;
  const rec: PlayRecord = { id: g.id, level: g.level, me: g.me, result, how, moves: g.moves.length, clock: g.clock, date: g.ended, takebacks: g.takebacks, evalUsed: g.evalUsed, reviewId: g.reviewId };
  s.history = [rec, ...s.history.filter((r) => r.id !== g.id)].slice(0, 300);
  s.current = g;
  savePlay(s);
  logEvent('play_end', { level: g.level, me: g.me, result, how, moves: g.moves.length, takebacks: g.takebacks, evalUsed: !!g.evalUsed, clock: g.clock });
  return rec;
}

function endGame(L: Live, result: 'win' | 'loss' | 'draw', how: string) {
  if (L.g.result) return;
  L.token++;
  L.thinking = false;
  finish(L.g, result, how);
  L.ctx.pauseOthers(false);
  if (L.g.reviewId) void runPasteAnalysis();
  drawEnd(L);
}

function drawEnd(L: Live) {
  const g = L.g;
  document.getElementById('pl-think')!.hidden = true;
  L.board.freeze();
  drawEval(L);
  drawMoves(L);
  drawClocks(L);
  drawButtons(L);
  const word = g.result === 'win' ? 'You won' : g.result === 'loss' ? 'You lost' : 'Draw';
  setStatus(L, `${word} ${g.how}.`);
  const sug = suggestUp(playState());
  document.getElementById('pl-end')!.innerHTML = `
    ${g.result === 'win' ? `<p class="pl-cheer">${g.level >= 1000 ? '🏆' : '🎉'} Well played.</p>` : ''}
    ${sug && sug.from === g.level ? `<p>Three wins in a row against ${botName(g.level)}: <b>ready to try ${sug.to}?</b></p>` : ''}
    ${g.reviewId ? '<p class="small muted">The engine is going through the game now. The review shows your mistakes, what you missed and what was better.</p>' : '<p class="small muted">Too short to review.</p>'}
    <div class="pl-actions">
      ${g.reviewId ? `<a class="button primary" href="#/games/${g.reviewId}">Review this game</a>` : ''}
      ${sug && sug.from === g.level ? `<button id="pl-up2" class="${g.reviewId ? '' : 'primary'}">Play ${sug.to}</button>` : ''}
      <button id="pl-again" class="${g.reviewId || sug ? '' : 'primary'}">Play again</button>
      <a class="button" href="#/play">Change the level</a>
    </div>`;
  document.getElementById('pl-again')!.addEventListener('click', () => startGame(L.ctx));
  document.getElementById('pl-up2')?.addEventListener('click', () => {
    const s = playState();
    s.prefs.level = sug!.to;
    savePlay(s);
    startGame(L.ctx);
  });
}

/** The game as a PGN, with the clocks, into My games. Null when there's nothing to review. */
function saveForReview(g: PlayGame): string | null {
  const c = new Chess();
  const timed = clockOf(g.clock).base > 0;
  const hms = (ms: number) => {
    const s = Math.max(0, Math.round(ms / 100) / 10);
    return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${(s % 60).toFixed(1).padStart(4, '0')}`;
  };
  g.moves.forEach((u, i) => {
    c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    if (timed && g.times[i] !== undefined) c.setComment(`[%clk ${hms(g.times[i])}]`);
  });
  if (c.history().length < 2) return null;
  const you = store.settings().username.trim() || 'You';
  const bot = 'Engine'; // with its level as the rating: "Engine 800"
  const d = new Date(g.started);
  const tag = g.result === 'draw' ? '1/2-1/2' : (g.result === 'win') === (g.me === 'white') ? '1-0' : '0-1';
  const term = (g.how ?? '').replace(/^by /, '').replace(/ \(.*\)$/, '');
  const cl = clockOf(g.clock);
  c.setHeader('Event', `Play the engine: ${botName(g.level)}`);
  c.setHeader('Site', 'Chess Coach');
  c.setHeader('Date', `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`);
  c.setHeader('Round', g.id);
  c.setHeader('White', g.me === 'white' ? you : bot);
  c.setHeader('Black', g.me === 'black' ? you : bot);
  c.setHeader(g.me === 'white' ? 'BlackElo' : 'WhiteElo', String(g.level));
  c.setHeader('Result', tag);
  if (cl.base) c.setHeader('TimeControl', `${cl.base}${cl.inc ? '+' + cl.inc : ''}`);
  c.setHeader('Termination', term);
  try {
    const p = parsePgn(c.pgn());
    return addPasted(p, g.me, { bot: g.level, salt: g.id });
  } catch (e) {
    logEvent('error', { where: 'play saveForReview', message: String((e as Error)?.message ?? e) });
    return null;
  }
}
