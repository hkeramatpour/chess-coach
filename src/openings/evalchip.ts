// The engine's evaluation of the position on the board: "+0.4", "−1.2" or "#3",
// always from White's point of view, with a few plain words.
import { Chess } from 'chess.js';
import type { Engine, Score } from '../engine.ts';

const DEPTH = 14;
const cache = new Map<string, Score>(); // fen -> score for the side to move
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
  const words = a < 0.3 ? 'about equal' : a < 1 ? `${who} is a little better` : a < 2 ? `${who} is clearly better` : `${who} is winning`;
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

/**
 * Shows the evaluation of `fen` in `el`. Fast stepping only analyses the position you stop on.
 * Pass `hidden` to blank it (e.g. while you are guessing moves).
 */
export async function showEval(el: HTMLElement | null, fen: string, engine: Engine, engineReady: Promise<void>, hidden = false) {
  if (!el) return;
  el.hidden = hidden;
  wanted = fen;
  if (hidden) return;
  const hit = cache.get(fen);
  if (hit || new Chess(fen).isGameOver()) return render(el, fen, hit ?? null);
  render(el, fen, null);
  await new Promise((r) => setTimeout(r, 250));
  if (wanted !== fen) return;
  await engineReady;
  if (wanted !== fen) return;
  const a = await engine.analyse(fen, { depth: DEPTH });
  const score = a.lines[0]?.score;
  if (!score) return;
  cache.set(fen, score);
  if (wanted === fen && el.isConnected) render(el, fen, score);
}
