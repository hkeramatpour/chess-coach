// Board facts that can be computed exactly, without an engine: who attacks what,
// whether a piece can be won on its square (static exchange evaluation), material.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import type { Score } from './engine.ts';

export const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
export const NAME: Record<PieceSymbol, string> = {
  p: 'pawn',
  n: 'knight',
  b: 'bishop',
  r: 'rook',
  q: 'queen',
  k: 'king',
};

export const other = (c: Color): Color => (c === 'w' ? 'b' : 'w');
export const colorName = (c: Color) => (c === 'w' ? 'White' : 'Black');

export function pieceLabel(chess: Chess, sq: Square): string {
  const p = chess.get(sq);
  return p ? `${NAME[p.type]} on ${sq}` : sq;
}

/** Same position, other side to move. Returns null when that would be illegal (side to move is in check). */
export function flipTurn(fen: string): string | null {
  const c = new Chess(fen);
  if (c.inCheck()) return null;
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  try {
    return new Chess(parts.join(' ')).fen();
  } catch {
    return null;
  }
}

export interface ExchangeStep {
  san: string;
  from: Square;
  piece: PieceSymbol;
  captured: PieceSymbol;
}

export interface Exchange {
  /** Material the side to move wins by starting captures on the square (0 = better not to start). */
  gain: number;
  /** The capture sequence under best play (empty when gain is 0). */
  line: ExchangeStep[];
}

/**
 * Static exchange evaluation on `sq` for the side to move, using only legal captures
 * (so pins are respected) and always recapturing with the least valuable piece.
 */
export function exchangeOn(chess: Chess, sq: Square): Exchange {
  const target = chess.get(sq);
  if (!target) return { gain: 0, line: [] };
  // Only the moves of the pieces that attack the square (the full move list is slow).
  const from = chess.attackers(sq, chess.turn());
  if (from.length === 0) return { gain: 0, line: [] };
  const captures = from.flatMap((f) => chess.moves({ square: f, verbose: true }) as Move[]).filter(
    (m) => m.to === sq && m.captured && (!m.promotion || m.promotion === 'q'),
  );
  if (captures.length === 0) return { gain: 0, line: [] };
  captures.sort((a, b) => VALUE[a.piece] - VALUE[b.piece]);
  const m = captures[0];
  chess.move(m);
  const reply = exchangeOn(chess, sq);
  chess.undo();
  const promoBonus = m.promotion ? VALUE.q - VALUE.p : 0;
  const capturedValue = target.type === 'k' ? 0 : VALUE[target.type];
  const gain = capturedValue + promoBonus - reply.gain;
  if (gain <= 0) return { gain: 0, line: [] };
  return { gain, line: [{ san: m.san, from: m.from, piece: m.piece, captured: target.type }, ...reply.line] };
}

export function attackersOf(chess: Chess, sq: Square, by: Color): Square[] {
  return chess.attackers(sq, by);
}

export function squaresOf(chess: Chess, color: Color): Square[] {
  const out: Square[] = [];
  for (const row of chess.board()) for (const p of row) if (p && p.color === color) out.push(p.square);
  return out;
}

export interface Danger {
  square: Square;
  piece: PieceSymbol;
  gain: number; // what the opponent wins
  attackers: Square[];
  defenders: Square[];
  line: ExchangeStep[];
}

/** Pieces of `color` (the side to move) that the opponent could win if it were their move. */
export function piecesInDanger(fen: string): Danger[] | null {
  const me = new Chess(fen).turn();
  const flipped = flipTurn(fen);
  if (!flipped) return null;
  const opp = new Chess(flipped);
  const out: Danger[] = [];
  for (const sq of squaresOf(opp, me)) {
    const piece = opp.get(sq)!;
    if (piece.type === 'k') continue;
    const ex = exchangeOn(opp, sq);
    if (ex.gain > 0) {
      out.push({
        square: sq,
        piece: piece.type,
        gain: ex.gain,
        attackers: opp.attackers(sq, other(me)),
        defenders: opp.attackers(sq, me),
        line: ex.line,
      });
    }
  }
  return out;
}

export interface SquareSafety {
  safe: boolean;
  net: number; // material result of the move for the mover (captured value minus what is lost)
  attackers: Square[]; // enemy pieces hitting the destination after the move
  defenders: Square[]; // own pieces covering the destination after the move
  line: ExchangeStep[]; // how the opponent wins material there
}

/** Is the destination of `move` safe for the moved piece? */
export function squareSafety(fen: string, move: Move): SquareSafety {
  const c = new Chess(fen);
  c.move(move);
  const ex = exchangeOn(c, move.to);
  const captured = move.captured ? VALUE[move.captured] : 0;
  const net = captured - ex.gain;
  return {
    safe: net >= 0,
    net,
    attackers: c.attackers(move.to, other(move.color)),
    defenders: c.attackers(move.to, move.color).filter((s) => s !== move.to),
    line: ex.line,
  };
}

export function material(chess: Chess, color: Color): number {
  let sum = 0;
  for (const row of chess.board()) for (const p of row) if (p && p.type !== 'k') sum += p.color === color ? VALUE[p.type] : -VALUE[p.type];
  return sum;
}

export function uciToMove(chess: Chess, uci: string): Move | null {
  try {
    return chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || undefined });
  } catch {
    return null;
  }
}

/** SAN list for a UCI line from `fen` (stops at the first illegal move). */
export function lineToSan(fen: string, uci: string[], max = 8): string[] {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const u of uci.slice(0, max)) {
    const m = uciToMove(c, u);
    if (!m) break;
    out.push(m.san);
  }
  return out;
}

/** Material change for the side to move along a line, stopping once the captures are over. */
export function materialSwing(fen: string, uci: string[], maxPlies = 10): number {
  const c = new Chess(fen);
  const me = c.turn();
  const start = material(c, me);
  let settled = start;
  for (let i = 0; i < Math.min(uci.length, maxPlies); i++) {
    const m = uciToMove(c, uci[i]);
    if (!m) break;
    const next = uci[i + 1] ? peekCapture(c, uci[i + 1]) : false;
    if (!next) settled = material(c, me);
    if (i >= 3 && !m.captured && !next) break;
  }
  return settled - start;
}

function peekCapture(c: Chess, uci: string): boolean {
  const m = uciToMove(c, uci);
  if (!m) return false;
  c.undo();
  return Boolean(m.captured);
}

/** Fen of the position before every move of a game, with the move played there. */
export function gamePositions(pgn: string): { fen: string; move: Move; ply: number }[] {
  const c = new Chess();
  c.loadPgn(pgn);
  const moves = c.history({ verbose: true }) as Move[];
  return moves.map((m, i) => ({ fen: m.before, move: m, ply: i }));
}

export const moveNumber = (ply: number) => Math.floor(ply / 2) + 1;

/** Winning chances (0-100) for the side the score belongs to; same curve lichess uses. */
export function winPct(score: Score): number {
  const cp = score.mate !== undefined ? (score.mate > 0 ? 1000 : -1000) : Math.max(-1000, Math.min(1000, score.cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}

export function pointsText(n: number): string {
  if (n >= 9) return n === 9 ? 'a queen\'s worth (9 points)' : `${n} points`;
  if (n === 1) return 'a pawn';
  if (n === 2) return 'two pawns\' worth';
  if (n === 3) return 'a piece (3 points)';
  if (n === 5) return 'a rook\'s worth (5 points)';
  return `${n} points`;
}

export function distance(a: Square, b: Square): number {
  const dx = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
  const dy = Math.abs(Number(a[1]) - Number(b[1]));
  return Math.max(dx, dy);
}

/**
 * False for positions with pieces you only get by promoting to something other than a
 * queen (two same-coloured bishops, three knights or rooks). Legal, but confusing to practise on.
 */
export function looksNatural(fen: string): boolean {
  const pieces = new Chess(fen).board().flat().filter((p) => p !== null);
  for (const color of ['w', 'b'] as const) {
    const mine = pieces.filter((p) => p.color === color);
    const bishopShades = mine.filter((p) => p.type === 'b').map((p) => (p.square.charCodeAt(0) + Number(p.square[1])) % 2);
    if (new Set(bishopShades).size !== bishopShades.length) return false;
    if (mine.filter((p) => p.type === 'n').length > 2 || mine.filter((p) => p.type === 'r').length > 2) return false;
  }
  return true;
}
