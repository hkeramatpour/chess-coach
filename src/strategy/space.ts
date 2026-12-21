// "Space": who controls more of the board, and what to do about it.
// The count: squares in the opponent's half (ranks 5-8 for White, 1-4 for Black) that your pawns
// attack. Simple enough to do at the board, and it follows the usual feeling of "more space".
//   count: who has more space? (a choice: White, about equal, Black)
//   gain:  play a pawn move that gains space (your count goes up), safely
//   free:  you are cramped: free yourself with a trade of pieces or a pawn break
import { Chess, type Color, type Move, type Square } from 'chess.js';
import { attackersOf, squareSafety, uciToMove, VALUE } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { asBreak } from './pawns.ts';

const SIDE: Record<Color, string> = { w: 'White', b: 'Black' };
const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

/** The squares in the opponent's half that this side's pawns attack. */
export function spaceSquares(chess: Chess, color: Color): Square[] {
  const out = new Set<Square>();
  for (const row of chess.board())
    for (const p of row) {
      if (!p || p.type !== 'p' || p.color !== color) continue;
      const f = p.square.charCodeAt(0) - 97;
      const r = Number(p.square[1]) + (color === 'w' ? 1 : -1);
      for (const df of [-1, 1]) {
        const ff = f + df;
        if (ff < 0 || ff > 7 || r < 1 || r > 8) continue;
        if (color === 'w' ? r >= 5 : r <= 4) out.add((String.fromCharCode(97 + ff) + r) as Square);
      }
    }
  return [...out];
}

const fullmove = (fen: string) => Number(fen.split(' ')[5]);
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11);

export type SpaceAnswer = 'w' | 'equal' | 'b';

export interface SpaceCount {
  answer: SpaceAnswer;
  w: Square[];
  b: Square[];
  text: string[];
}

/** Who has more space (3 squares or more), or the same count. Null: unclear, or not a middlegame. */
export function spaceCount(pos: DrillPosition): SpaceCount | null {
  const f = fullmove(pos.fen);
  if (f < 8 || f > 35) return null;
  const chess = new Chess(pos.fen);
  const pieces = chess.board().flat().filter((p) => p && p.type !== 'p' && p.type !== 'k').length;
  if (pieces < 6) return null; // an endgame: space matters less
  const w = spaceSquares(chess, 'w');
  const b = spaceSquares(chess, 'b');
  const diff = w.length - b.length;
  if (diff !== 0 && Math.abs(diff) < 3) return null;
  if (diff === 0 && (w.length + b.length < 4 || hash(pos.id) % 3)) return null; // 0 against 0 says little
  const answer: SpaceAnswer = diff > 0 ? 'w' : diff < 0 ? 'b' : 'equal';
  const more = diff > 0 ? 'w' : 'b';
  const less = more === 'w' ? 'b' : 'w';
  const text = [
    `White's pawns control ${w.length} square${w.length === 1 ? '' : 's'} in Black's half${w.length ? ` (${w.sort().join(', ')})` : ''}.`,
    `Black's pawns control ${b.length} square${b.length === 1 ? '' : 's'} in White's half${b.length ? ` (${b.sort().join(', ')})` : ''}.`,
    answer === 'equal'
      ? 'About equal: neither side is cramped.'
      : `${SIDE[more]} has more space: more room to move pieces around behind the pawns. ${SIDE[more]} should keep pieces on; ${SIDE[less]} should look for trades and a pawn break to free the position.`,
  ];
  return { answer, w, b, text };
}

// ---------------------------------------------------------------- moves

/** A pawn move that gains space: your count goes up by 2 or more, and the pawn is safe. */
export function gainsText(fen: string, move: Move): string | null {
  if (move.piece !== 'p' || move.captured || move.promotion) return null;
  if (!squareSafety(fen, move).safe) return null;
  const before = spaceSquares(new Chess(fen), move.color).length;
  const after = spaceSquares(new Chess(move.after), move.color).length;
  if (after - before < 2) return null;
  return `${move.san} gains space: your pawns now control ${after} squares in their half instead of ${before}, and their pieces have fewer good squares.`;
}

/** A move that frees a cramped position: a trade of pieces, or a pawn break. */
export function freesText(fen: string, move: Move): string | null {
  const b = asBreak(fen, move);
  if (b) return `${move.san} is a pawn break: it makes room for your pieces. ${b.text.replace(/^\S+ /, 'It ')}`;
  if (move.captured && move.captured !== 'p' && move.piece !== 'p' && move.piece !== 'k') {
    const after = new Chess(move.after);
    const them: Color = move.color === 'w' ? 'b' : 'w';
    if (Math.abs(VALUE[move.captured] - VALUE[move.piece]) <= 1 && attackersOf(after, move.to as Square, them).length)
      return `${move.san} trades your ${NAME[move.piece]} for their ${NAME[move.captured]}: with fewer pieces, the ones you have left have room to move.`;
  }
  return null;
}

export type SpaceIdea = 'gain' | 'free';

export interface SpaceQuestion {
  idea: SpaceIdea;
  engine: Move;
  engineText: string;
  mine: number;
  theirs: number;
}

const asked = new Map<string, SpaceQuestion | null>();

export function spaceQuestion(pos: DrillPosition, idea: SpaceIdea): SpaceQuestion | null {
  const key = `${pos.id}:${idea}`;
  let q = asked.get(key);
  if (q === undefined) {
    q = make(pos, idea);
    asked.set(key, q);
  }
  return q;
}

function make(pos: DrillPosition, idea: SpaceIdea): SpaceQuestion | null {
  const top = pos.lines[0];
  if (!top || top.score.mate !== undefined || Math.abs(top.score.cp!) > 300 || pos.kind === 'opportunity') return null;
  const f = fullmove(pos.fen);
  if (f < 6 || f > 35) return null;
  const chess = new Chess(pos.fen);
  if (chess.inCheck()) return null;
  const me = chess.turn();
  const mine = spaceSquares(chess, me).length;
  const theirs = spaceSquares(chess, me === 'w' ? 'b' : 'w').length;
  if (idea === 'free' && theirs - mine < 3) return null; // only when you really are cramped
  for (const line of pos.lines.slice(0, 2)) {
    if (line !== top && (line.score.mate !== undefined || top.score.cp! - line.score.cp! > 40)) continue;
    const m = uciToMove(chess, line.uci);
    if (!m) continue;
    chess.undo();
    const text = idea === 'gain' ? gainsText(pos.fen, m) : freesText(pos.fen, m);
    if (text) return { idea, engine: m, engineText: text, mine, theirs };
  }
  return null;
}

export const spaceIdeaText = (idea: SpaceIdea, fen: string, m: Move) => (idea === 'gain' ? gainsText(fen, m) : freesText(fen, m));

export function spaceAsk(q: SpaceQuestion): string {
  if (q.idea === 'gain') return 'Gain space: play a pawn move that takes squares in their half away from them (safely).';
  return `You are cramped: your pawns control ${q.mine} squares in their half, theirs ${q.theirs} in yours. Free yourself: trade a pair of pieces or play a pawn break.`;
}
