// "Development and the initiative": who has more pieces in play, how to finish developing,
// how to gain time with threats, and when to open the position.
//   count:  who is ahead in development? (a choice: White, about equal, Black)
//   develop: play a move that develops a piece or castles
//   tempo:  play a move that develops or improves a piece AND makes a threat they must answer
//   open:   you are ahead in development: open the position (a pawn break or a pawn capture)
// All judged by plain rules here; the moves you play are also checked by the engine.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { attackersOf, squareSafety, uciToMove, VALUE } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { asBreak } from './pawns.ts';

const NAME: Record<PieceSymbol, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const SIDE: Record<Color, string> = { w: 'White', b: 'Black' };
const HOME: Record<Color, Record<'n' | 'b', Square[]>> = {
  w: { n: ['b1', 'g1'], b: ['c1', 'f1'] },
  b: { n: ['b8', 'g8'], b: ['c8', 'f8'] },
};

export interface Development {
  /** Knights and bishops still on their starting squares. */
  home: Square[];
  /** Knights and bishops out (moved, or already traded). */
  out: number;
  castled: boolean;
  /** The king has moved without castling: it can't castle any more. */
  kingMoved: boolean;
  score: number;
}

export function development(chess: Chess, color: Color): Development {
  const home: Square[] = [];
  for (const t of ['n', 'b'] as const)
    for (const s of HOME[color][t]) {
      const p = chess.get(s);
      if (p && p.type === t && p.color === color) home.push(s);
    }
  const back = color === 'w' ? '1' : '8';
  const king = chess
    .board()
    .flat()
    .find((p) => p && p.type === 'k' && p.color === color)?.square as Square | undefined;
  const castled = !!king && king[1] === back && 'abgh'.includes(king[0]) && !(chess.getCastlingRights(color).k || chess.getCastlingRights(color).q);
  const kingMoved = !!king && king !== `e${back}` && !castled;
  const out = 4 - home.length;
  return { home, out, castled, kingMoved, score: out + (castled ? 1 : 0) };
}

const fullmove = (fen: string) => Number(fen.split(' ')[5]);

function devText(color: Color, d: Development): string {
  return `${SIDE[color]}: ${d.out} of 4 knights and bishops out${d.castled ? ', castled' : d.kingMoved ? ', king moved without castling' : ', not castled yet'} (${d.score} point${d.score === 1 ? '' : 's'})`;
}

// ---------------------------------------------------------------- who is ahead?

export type DevAnswer = 'w' | 'equal' | 'b';

export interface CountQuestion {
  answer: DevAnswer;
  lead: number;
  text: string[];
  /** Undeveloped knights and bishops, to circle after the answer. */
  home: Square[];
}

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Who is ahead in development (by 2 or more), or about equal (the same count). Null: unclear. */
export function countQuestion(pos: DrillPosition): CountQuestion | null {
  const f = fullmove(pos.fen);
  if (f < 6 || f > 15) return null;
  const chess = new Chess(pos.fen);
  const w = development(chess, 'w');
  const b = development(chess, 'b');
  const diff = w.score - b.score;
  if (Math.abs(diff) === 1 || Math.abs(diff) > 5) return null;
  if (diff === 0 && hash(pos.id) % 3) return null; // fewer "equal" ones, so the answers vary
  const answer: DevAnswer = diff > 0 ? 'w' : diff < 0 ? 'b' : 'equal';
  const ahead = diff > 0 ? 'w' : 'b';
  const text = [
    `${devText('w', w)}.`,
    `${devText('b', b)}.`,
    answer === 'equal'
      ? 'About equal: neither side has a lead to use. The fight is about who gets the better squares.'
      : `${SIDE[ahead]} is ${Math.abs(diff)} moves ahead. ${SIDE[ahead]} should look to open the position (a pawn break, a capture in the centre) while the lead lasts; ${SIDE[ahead === 'w' ? 'b' : 'w']} should keep it closed and catch up.`,
  ];
  return { answer, lead: Math.abs(diff), text, home: [...w.home, ...b.home] };
}

// ---------------------------------------------------------------- moves

/** A developing move: a knight or bishop leaves its starting square, or castling. */
export function developsText(fen: string, move: Move): string | null {
  const chess = new Chess(fen);
  const me = chess.turn();
  if (move.san.startsWith('O-O')) return `${move.san}: castling puts your king in safety and brings a rook towards the centre, in one move.`;
  if ((move.piece === 'n' || move.piece === 'b') && HOME[me][move.piece].includes(move.from as Square)) {
    const after = development(new Chess(move.after), me);
    return `${move.san} develops your ${NAME[move.piece]}: ${after.out} of your 4 knights and bishops are out now.`;
  }
  return null;
}

/** A move that makes a threat they must answer: it attacks a piece worth more, or a piece nobody guards. */
export function threatText(fen: string, move: Move): string | null {
  if (move.captured || move.piece === 'k' || move.piece === 'q') return null; // a queen chasing pieces early is no gain
  if (!squareSafety(fen, move).safe) return null;
  const before = new Chess(fen);
  const after = new Chess(move.after);
  const me = move.color;
  const them: Color = me === 'w' ? 'b' : 'w';
  if (after.inCheck()) return null; // checks are a different story (see "Checks that do nothing")
  for (const row of after.board())
    for (const p of row) {
      if (!p || p.color !== them || p.type === 'k' || p.type === 'p') continue;
      const sq = p.square as Square;
      if (!attackersOf(after, sq, me).includes(move.to as Square)) continue;
      if (attackersOf(before, sq, me).length) continue; // it was attacked already
      const guarded = attackersOf(after, sq, them).length > 0;
      if (VALUE[p.type] > VALUE[move.piece] || !guarded) {
        const why = VALUE[p.type] > VALUE[move.piece] ? `worth more than your ${NAME[move.piece]}` : 'not guarded';
        return `${move.san} attacks their ${NAME[p.type]} on ${sq} (${why}): they have to spend a move saving it, and you gain time.`;
      }
    }
  return null;
}

/** A move that opens the position: a pawn break, or a pawn capture in the centre. */
export function opensText(fen: string, move: Move): string | null {
  if (move.piece !== 'p') return null;
  const b = asBreak(fen, move);
  if (b) return `${move.san} opens the position: ${b.text.replace(/^\S+ /, 'it ')}`;
  if (move.captured && 'cdef'.includes(move.from[0])) return `${move.san} opens lines in the centre for your pieces, which are already out.`;
  return null;
}

// ---------------------------------------------------------------- play questions

export type DevIdea = 'develop' | 'tempo' | 'open';

export interface DevQuestion {
  idea: DevIdea;
  engine: Move;
  engineText: string;
  /** For 'open': your lead. */
  lead: number;
}

const IDEA_TEXT: Record<DevIdea, (fen: string, m: Move) => string | null> = { develop: developsText, tempo: threatText, open: opensText };
export const ideaText = (idea: DevIdea, fen: string, m: Move) => IDEA_TEXT[idea](fen, m);

const asked = new Map<string, DevQuestion | null>();

export function devQuestion(pos: DrillPosition, idea: DevIdea): DevQuestion | null {
  const key = `${pos.id}:${idea}`;
  let q = asked.get(key);
  if (q === undefined) {
    q = make(pos, idea);
    asked.set(key, q);
  }
  return q;
}

function make(pos: DrillPosition, idea: DevIdea): DevQuestion | null {
  const f = fullmove(pos.fen);
  const top = pos.lines[0];
  if (!top || top.score.mate !== undefined || Math.abs(top.score.cp!) > 300) return null;
  if (pos.kind === 'opportunity') return null; // a tactic first
  if (idea === 'develop' && (f < 3 || f > 14)) return null;
  if (idea !== 'develop' && f > 20) return null;
  const chess = new Chess(pos.fen);
  if (chess.inCheck()) return null;
  const me = chess.turn();
  let lead = 0;
  if (idea === 'open') {
    lead = development(chess, me).score - development(chess, me === 'w' ? 'b' : 'w').score;
    if (lead < 2) return null;
  }
  if (idea === 'develop') {
    const d = development(chess, me);
    if (!d.home.length && (d.castled || d.kingMoved)) return null;
  }
  for (const line of pos.lines.slice(0, 2)) {
    if (line !== top && (line.score.mate !== undefined || top.score.cp! - line.score.cp! > 40)) continue;
    const m = uciToMove(chess, line.uci);
    if (!m) continue;
    chess.undo();
    const text = IDEA_TEXT[idea](pos.fen, m);
    if (text) return { idea, engine: m, engineText: text, lead };
  }
  return null;
}

const ASK: Record<DevIdea, string> = {
  develop: 'Develop: bring out a knight or bishop, or castle, with a safe move.',
  tempo: 'Gain time: play a move that attacks one of their pieces (worth more than yours, or unguarded), so they have to answer it.',
  open: '',
};

export function devAsk(q: DevQuestion): string {
  if (q.idea === 'open') return `You are ${q.lead} moves ahead in development. Use it: open the position with a pawn break or a pawn capture.`;
  return ASK[q.idea];
}
