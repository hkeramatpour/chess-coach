// "Simple endgames": king and pawn against king, with exact answers from public/endgames.json
// (built by scripts/find-endgames.ts, which solves this endgame completely). This file turns
// the answers into words: the rule of the square, the opposition, the key squares.
import { Chess, type Color, type Move, type Square } from 'chess.js';
import type { DrillPosition, Shape } from '../fastmove.ts';
import { uciToMove } from '../chesslib.ts';

export interface EndgameRecord {
  id: string;
  kind: 'square' | 'win' | 'hold';
  fen: string;
  catches?: boolean;
  moves?: { uci: string; good: boolean; refute?: string }[];
}

let loading: Promise<EndgameRecord[]> | null = null;
const byId = new Map<string, EndgameRecord>();

export function loadEndgames(): Promise<EndgameRecord[]> {
  loading ??= fetch(import.meta.env.BASE_URL + 'endgames.json')
    .then((r) => (r.ok ? (r.json() as Promise<EndgameRecord[]>) : []))
    .catch(() => [])
    .then((list) => {
      useEndgames(list);
      return list;
    });
  return loading;
}

export function useEndgames(list: EndgameRecord[]) {
  for (const r of list) byId.set(r.id, r);
}

/** The records as practice positions (made-up positions: no game, no engine lines). */
export const endgamePositions = (list: EndgameRecord[]): DrillPosition[] =>
  list.map((r) => ({ id: r.id, fen: r.fen, source: { type: 'pool' }, kind: 'quiet', lines: [], synthetic: true }));

export const endgameRecord = (pos: DrillPosition) => byId.get(pos.id) ?? null;

// ---------------------------------------------------------------- geometry

const F = 'abcdefgh';
const sq = (f: number, r: number) => (F[f] + r) as Square;
const fileOf = (s: string) => s.charCodeAt(0) - 97;
const rankOf = (s: string) => Number(s[1]);
const dist = (a: string, b: string) => Math.max(Math.abs(fileOf(a) - fileOf(b)), Math.abs(rankOf(a) - rankOf(b)));

function pieces(chess: Chess) {
  let pawn: Square | null = null;
  let pawnColor: Color = 'w';
  const kings: Partial<Record<Color, Square>> = {};
  for (const row of chess.board())
    for (const p of row) {
      if (!p) continue;
      if (p.type === 'p') {
        pawn = p.square;
        pawnColor = p.color;
      }
      if (p.type === 'k') kings[p.color] = p.square;
    }
  return { pawn, pawnColor, kings: kings as Record<Color, Square> };
}

/** The pawn's rank counted from its own side (2 to 7). */
const relRank = (s: string, c: Color) => (c === 'w' ? rankOf(s) : 9 - rankOf(s));
const absRank = (rel: number, c: Color) => (c === 'w' ? rel : 9 - rel);

/** The key squares of a (non-rook) pawn: with the attacking king on one, the pawn queens. */
export function keySquares(pawn: Square, c: Color): Square[] {
  const r = relRank(pawn, c);
  const f = fileOf(pawn);
  const ranks = r <= 4 ? [r + 2] : [r + 1, r + 2].filter((x) => x <= 8);
  const out: Square[] = [];
  for (const rr of ranks) for (let ff = f - 1; ff <= f + 1; ff++) if (ff >= 0 && ff < 8) out.push(sq(ff, absRank(rr, c)));
  return out;
}

/** Kings face each other with one square between them (on a file, rank or diagonal). */
function opposition(a: Square, b: Square): 'direct' | 'diagonal' | null {
  const df = Math.abs(fileOf(a) - fileOf(b));
  const dr = Math.abs(rankOf(a) - rankOf(b));
  if ((df === 0 && dr === 2) || (dr === 0 && df === 2)) return 'direct';
  if (df === 2 && dr === 2) return 'diagonal';
  return null;
}

const list = (s: string[]) => (s.length <= 1 ? s.join('') : `${s.slice(0, -1).join(', ')} or ${s[s.length - 1]}`);

// ---------------------------------------------------------------- the rule of the square

export interface SquareAnswer {
  catches: boolean;
  text: string[];
  shapes: Shape[];
}

export function squareAnswer(rec: EndgameRecord): SquareAnswer {
  const chess = new Chess(rec.fen);
  const { pawn, pawnColor, kings } = pieces(chess);
  const lone: Color = pawnColor === 'w' ? 'b' : 'w';
  const k = kings[lone];
  const p = pawn!;
  const jump = relRank(p, pawnColor) === 2;
  const pawnMoves = chess.turn() === pawnColor;
  // The square counts from the pawn's square (from the 3rd rank for a pawn that can still jump),
  // one step further if the pawn moves first.
  const start = Math.max(relRank(p, pawnColor), 3) + (pawnMoves ? 1 : 0);
  const side = Math.min(8 - start, 7);
  const f = fileOf(p);
  const toward = fileOf(k) >= f ? 1 : -1;
  const f2 = Math.max(0, Math.min(7, f + toward * side));
  const a = sq(f, absRank(start, pawnColor));
  const b = sq(f2, absRank(start, pawnColor));
  const c = sq(f2, absRank(8, pawnColor));
  const d = sq(f, absRank(8, pawnColor));
  const inside =
    (toward > 0 ? fileOf(k) >= f && fileOf(k) <= f2 : fileOf(k) <= f && fileOf(k) >= f2) &&
    relRank(k, pawnColor) >= start &&
    relRank(k, pawnColor) <= 8;
  const catches = rec.catches ?? inside;
  const queen = d;
  const text = [
    `Draw the square of the pawn: from the pawn to its queening square (${queen}), and just as wide towards the king: ${a}–${c} (the blue lines).${
      jump ? ' A pawn on its starting square can jump two squares, so count it from one square further.' : ''
    }${pawnMoves ? ' It is the pawn\'s move, so imagine it one step further: the square shrinks.' : ''}`,
    `The king on ${k} is ${inside ? 'inside' : 'outside'} the square, so it ${catches ? 'catches the pawn' : 'can\'t catch it: the pawn queens'}.`,
  ];
  const shapes: Shape[] = [
    { orig: a, dest: b, brush: 'blue' },
    { orig: b, dest: c, brush: 'blue' },
    { orig: c, dest: d, brush: 'blue' },
    { orig: d, dest: a, brush: 'blue' },
    { orig: k, brush: catches ? 'green' : 'red' },
  ];
  return { catches, text, shapes };
}

// ---------------------------------------------------------------- win / hold

export interface KpkJudged {
  good: boolean;
  text: string;
  /** Their answer to a bad move. */
  refute: Move | null;
}

/** Your move in a "win" or "hold" position, judged exactly and explained. */
export function kpkJudge(rec: EndgameRecord, move: Move): KpkJudged {
  const entry = rec.moves?.find((m) => m.uci === move.from + move.to + (move.promotion ?? '') || m.uci === move.from + move.to);
  const good = !!entry?.good;
  const after = new Chess(move.after);
  const { pawn, pawnColor, kings } = pieces(after);
  const me = move.color;
  const them: Color = me === 'w' ? 'b' : 'w';
  const attacker = pawnColor === me;
  let refute: Move | null = null;
  if (!good && entry?.refute) refute = uciToMove(new Chess(move.after), entry.refute);
  const opp = opposition(kings[me], kings[them]);
  const keys = pawn ? keySquares(pawn, pawnColor) : [];
  const attackerKing = kings[pawnColor];

  if (!pawn) return { good: true, text: `${move.san} takes the pawn: a draw.`, refute };
  if (move.promotion) return { good, text: good ? `${move.san}: the pawn queens safely.` : `${move.san}: the new queen is lost or it is stalemate.`, refute };

  if (attacker) {
    if (good) {
      if (keys.includes(attackerKing) && move.piece === 'k')
        return { good, text: `${move.san}: your king reaches a key square (the key squares here are ${list(keys)}). With the king there, the pawn queens whatever they do.`, refute };
      if (opp === 'direct')
        return { good, text: `${move.san} takes the opposition: the kings face each other with one square between, and it is their move. Their king has to give way, and yours gets through.`, refute };
      if (move.piece === 'p') return { good, text: `${move.san}: now the pawn can go, because your king controls the squares in front of it.`, refute };
      return { good, text: `${move.san} is the way: your king heads for the key squares (${list(keys)}), and their king can't stop it.`, refute };
    }
    const rOpp = refute ? opposition(kings[me], refute.to as Square) : null;
    if (move.piece === 'p')
      return {
        good,
        text: `${move.san} pushes the pawn too early: after ${refute?.san ?? 'their reply'}, their king gets in front of it, and it is a draw. First bring your king to a key square (${list(keys)}).`,
        refute,
      };
    return {
      good,
      text: `After ${move.san}, they answer ${refute?.san ?? '…'}${rOpp === 'direct' ? ' and take the opposition' : ''}: your king can't get to the key squares (${list(keys)}) any more, and it is a draw.`,
      refute,
    };
  }

  // The lone king: hold the draw.
  if (good) {
    if (opp === 'direct') return { good, text: `${move.san} takes the opposition: their king can't get past yours. Keep doing it, and it is a draw.`, refute };
    if (fileOf(kings[me]) === fileOf(pawn) && relRank(kings[me], pawnColor) > relRank(pawn, pawnColor))
      return { good, text: `${move.san} keeps your king in front of the pawn. When their king comes up, you will take the opposition: a draw.`, refute };
    return { good, text: `${move.san} keeps their king away from the key squares (${list(keys)}). That is all you need for a draw.`, refute };
  }
  return {
    good,
    text: `After ${move.san}, they play ${refute?.san ?? '…'}${refute && opposition(refute.to as Square, kings[me]) === 'direct' ? ', taking the opposition' : ''}: their king gets through to the key squares (${list(keys)}), and the pawn queens.`,
    refute,
  };
}

/** The good moves of a "win" or "hold" position. */
export function goodMoves(rec: EndgameRecord): Move[] {
  const chess = new Chess(rec.fen);
  return (rec.moves ?? [])
    .filter((m) => m.good)
    .map((m) => {
      const mv = uciToMove(chess, m.uci);
      if (mv) chess.undo();
      return mv;
    })
    .filter((m): m is Move => !!m);
}

export function endgameAsk(rec: EndgameRecord): string {
  const chess = new Chess(rec.fen);
  const { pawnColor } = pieces(chess);
  const pawnSide = pawnColor === 'w' ? 'White' : 'Black';
  if (rec.kind === 'square')
    return `${pawnSide}'s king is too far away to help. Can the lone king catch the pawn? (${chess.turn() === 'w' ? 'White' : 'Black'} to move.)`;
  if (rec.kind === 'win') return 'You have the pawn. Play the move that wins (only one or two moves do).';
  return 'You have only the king. Play the move that holds the draw (only one or two moves do).';
}
