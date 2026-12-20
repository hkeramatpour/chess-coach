// The engine's evaluation of the position on the board: "+0.4", "−1.2" or "#3",
// always from White's point of view, with a few plain words.
import { Chess } from 'chess.js';
import type { Engine, Score } from '../engine.ts';

const DEPTH = 14;
export interface EvalResult {
  score: Score; // for the side to move
  best?: string; // the engine's best move, uci
}
const cache = new Map<string, EvalResult>();
let wanted = '';

/** The score from White's point of view. */
function forWhite(s: Score, fen: string): Score {
  const blackToMove = fen.split(' ')[1] === 'b';
  if (!blackToMove) return s;
  return s.mate !== undefined ? { mate: -s.mate } : { cp: -s.cp };
}

function label(s: Score): { num: string; words: string; side: 'white' | 'black' | 'equal' } {
  if (s.mate !== undefined) {
    const side = s.mate > 0 ? 'white' : 'black';
    return { num: `${s.mate > 0 ? '' : '−'}#${Math.abs(s.mate)}`, words: `${side === 'white' ? 'White' : 'Black'} mates in ${Math.abs(s.mate)}`, side };
  }
  const p = s.cp / 100;
  const a = Math.abs(p);
  const side = a < 0.3 ? 'equal' : p > 0 ? 'white' : 'black';
  const who = p > 0 ? 'White' : 'Black';
  // The usual scale (as in chess books and engines): equal, a slight edge, a clear advantage, winning.
  const words = a < 0.3 ? 'about equal' : a < 0.7 ? `${who} is slightly better` : a < 1.5 ? `${who} is clearly better` : `${who} is winning`;
  const num = a < 0.05 ? '0.0' : `${p > 0 ? '+' : '−'}${a.toFixed(1)}`;
  return { num, words, side };
}

function render(el: HTMLElement, fen: string, s: Score | null) {
  const c = new Chess(fen);
  let html: string;
  if (c.isCheckmate()) html = `<b class="ev-num ev-${c.turn() === 'w' ? 'black' : 'white'}">#</b><span>checkmate</span>`;
  else if (c.isDraw() || c.isStalemate()) html = `<b class="ev-num ev-equal">0.0</b><span>draw</span>`;
  else if (!s) html = `<b class="ev-num ev-equal">…</b><span class="muted">engine thinking</span>`;
  else {
    const l = label(forWhite(s, fen));
    html = `<b class="ev-num ev-${l.side}">${l.num}</b><span>${l.words}</span>`;
  }
  el.innerHTML = html;
  el.title = 'The engine\'s evaluation: + means White is better, − means Black is better. 1.0 is about one pawn.';
}

/** Shows a stored evaluation (White's point of view), e.g. from a game review. */
export function showWhiteScore(el: HTMLElement | null, fen: string, s: Score) {
  if (el) render(el, fen, forWhite(s, fen)); // flipping twice is a no-op, so this turns White's view into the mover's
}

/**
 * Shows the evaluation of `fen` in `el`. Fast stepping only analyses the position you stop on.
 * Pass `hidden` to blank it (e.g. while you are guessing moves).
 * Resolves to the evaluation and the engine's best move, or null if the position was left
 * before the engine finished (or there is nothing to evaluate).
 */
export async function showEval(el: HTMLElement | null, fen: string, engine: Engine, engineReady: Promise<void>, hidden = false): Promise<EvalResult | null> {
  if (!el) return null;
  el.hidden = hidden;
  wanted = fen;
  if (hidden) return null;
  const hit = cache.get(fen);
  if (hit || new Chess(fen).isGameOver()) {
    render(el, fen, hit?.score ?? null);
    return hit ?? null;
  }
  render(el, fen, null);
  await new Promise((r) => setTimeout(r, 250));
  if (wanted !== fen) return null;
  await engineReady;
  if (wanted !== fen) return null;
  const a = await engine.analyse(fen, { depth: DEPTH });
  const line = a.lines[0];
  if (!line?.score) return null;
  const res: EvalResult = { score: line.score, best: line.pv[0] };
  cache.set(fen, res);
  if (wanted !== fen || !el.isConnected) return null;
  render(el, fen, res.score);
  return res;
}
