// How useful each piece is right now, measured the way a player can count it on the board:
// the squares it can go to without being chased away by a pawn, plus a few things everyone
// agrees on (a rook wants an open file, a knight an outpost, a bishop free diagonals).
// Used by the "Improve your worst piece" module: no engine for finding the worst piece, so
// the answer is always something you can check with your own eyes.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import type { DrillPosition } from '../fastmove.ts';

export type ActiveType = 'n' | 'b' | 'r';

export interface Activity {
  square: Square;
  type: ActiveType;
  color: Color;
  /** Squares it attacks that are not its own pieces and not covered by an enemy pawn. */
  reach: Square[];
  /** Own pieces and pawns that stand in its way. */
  blockers: Square[];
  /** Squares it would reach but an enemy pawn covers. */
  pawnCovered: Square[];
  /** The rating, roughly 0 (useless) to 1.5 (excellent). */
  score: number;
  /** Plain words: why it scores what it scores. */
  why: string;
}

export interface WorstPiece {
  side: Color;
  /** Your worst piece, and any other piece within a hair of it (tapping either is right). */
  worst: Activity[];
  /** Every piece rated, worst first: shown after you answer. */
  all: Activity[];
  /** The best place it can get to in one or two moves, if there is a clearly better one. */
  route: Square[] | null;
  routeScore: number;
  /** A pawn move that frees it, when that is the better plan (mostly for a shut-in bishop). */
  freeing: { san: string; from: Square; to: Square; score: number } | null;
}

const FILES = 'abcdefgh';
export const PIECE_NAME: Record<PieceSymbol, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
/** How many safe squares a piece of this kind usually has in a middlegame where it is doing fine. */
const TYPICAL: Record<ActiveType, number> = { n: 6, b: 7, r: 7 };
const sq = (f: number, r: number) => (FILES[f] + r) as Square;
const fileOf = (s: Square) => FILES.indexOf(s[0]);
const rankOf = (s: Square) => Number(s[1]);
const other = (c: Color): Color => (c === 'w' ? 'b' : 'w');
const rel = (c: Color, rank: number) => (c === 'w' ? rank : 9 - rank);
const lightSquare = (s: Square) => (fileOf(s) + rankOf(s)) % 2 === 0;
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

const KNIGHT = [
  [1, 2],
  [2, 1],
  [-1, 2],
  [-2, 1],
  [1, -2],
  [2, -1],
  [-1, -2],
  [-2, -1],
];
const DIAG = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const ORTHO = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

/** Squares covered by a pawn of this colour. */
function pawnCover(chess: Chess, color: Color): Set<Square> {
  const out = new Set<Square>();
  const fwd = color === 'w' ? 1 : -1;
  for (const row of chess.board())
    for (const p of row) {
      if (!p || p.color !== color || p.type !== 'p') continue;
      const f = fileOf(p.square);
      const r = rankOf(p.square) + fwd;
      if (r < 1 || r > 8) continue;
      if (f > 0) out.add(sq(f - 1, r));
      if (f < 7) out.add(sq(f + 1, r));
    }
  return out;
}

function pawnsOnFile(chess: Chess, color: Color, f: number) {
  let n = 0;
  for (let r = 1; r <= 8; r++) {
    const p = chess.get(sq(f, r));
    if (p && p.type === 'p' && p.color === color) n++;
  }
  return n;
}

/** Rate one piece where it stands (the board may be a "what if" with the piece moved). */
export function rate(chess: Chess, s: Square, cover = pawnCover(chess, other(chess.get(s)!.color))): Activity {
  const piece = chess.get(s)!;
  const type = piece.type as ActiveType;
  const c = piece.color;
  const reach: Square[] = [];
  const blockers: Square[] = [];
  const pawnCovered: Square[] = [];
  const look = (t: Square) => {
    const p = chess.get(t);
    if (p && p.color === c) {
      blockers.push(t);
      return false;
    }
    if (cover.has(t)) pawnCovered.push(t);
    else reach.push(t);
    return !p;
  };
  const f0 = fileOf(s);
  const r0 = rankOf(s);
  if (type === 'n') {
    for (const [df, dr] of KNIGHT) {
      const f = f0 + df;
      const r = r0 + dr;
      if (f >= 0 && f < 8 && r >= 1 && r <= 8) look(sq(f, r));
    }
  } else {
    for (const [df, dr] of type === 'b' ? DIAG : ORTHO) {
      let f = f0 + df;
      let r = r0 + dr;
      while (f >= 0 && f < 8 && r >= 1 && r <= 8 && look(sq(f, r))) {
        f += df;
        r += dr;
      }
    }
  }

  // Squares an enemy pawn covers still count for half: the piece controls them, it just can't go there.
  let score = Math.min(1.5, (reach.length + pawnCovered.length / 2) / TYPICAL[type]);
  const notes: string[] = [];
  const pawnBlockers = blockers.filter((b) => chess.get(b)!.type === 'p');
  if (type === 'r') {
    // A rook's worth is mostly its file: behind its own pawn it waits, on an open file it works.
    score = 0.3 + (reach.length + pawnCovered.length / 2) / 14;
    const own = pawnsOnFile(chess, c, f0);
    const theirs = pawnsOnFile(chess, other(c), f0);
    if (!own && !theirs) {
      score += 0.5;
      notes.push('it is on an open file');
    } else if (!own) {
      score += 0.3;
      notes.push('it is on a half-open file');
    }
    if (rel(c, r0) === 7) {
      score += 0.3;
      notes.push('it is on the 7th rank');
    }
  } else if (type === 'n') {
    const r = rel(c, r0);
    const guarded = chess.attackers(s, c).some((a) => chess.get(a)?.type === 'p');
    const chaser = [f0 - 1, f0 + 1].some((ff) => {
      if (ff < 0 || ff > 7) return false;
      for (let rr = 1; rr <= 8; rr++) {
        const p = chess.get(sq(ff, rr));
        if (p && p.type === 'p' && p.color === other(c) && rel(c, rr) > r) return true;
      }
      return false;
    });
    if (r >= 4 && r <= 6 && f0 > 0 && f0 < 7 && guarded && !chaser) {
      score += 0.3;
      notes.push('it sits on an outpost no pawn can chase it from');
    }
    if (f0 === 0 || f0 === 7) {
      score -= 0.1;
      notes.push('it is on the edge of the board');
    }
  } else {
    const light = lightSquare(s);
    const fwd = c === 'w' ? 1 : -1;
    let same = 0;
    let fixed = 0;
    for (const row of chess.board())
      for (const p of row) {
        if (!p || p.type !== 'p' || p.color !== c || lightSquare(p.square) !== light) continue;
        same++;
        const r = rankOf(p.square) + fwd;
        const f = fileOf(p.square);
        if (f >= 2 && f <= 5 && r >= 1 && r <= 8 && chess.get(sq(f, r))?.type === 'p') fixed++;
      }
    if (same >= 3 && fixed >= 2) {
      score -= 0.2;
      notes.push(`its own pawns are fixed on its colour (${light ? 'light' : 'dark'} squares)`);
    }
  }

  const name = `${PIECE_NAME[type]} on ${s}`;
  const parts = [`${plural(reach.length, 'safe square')}`];
  if (pawnBlockers.length)
    parts.push(`its own ${pawnBlockers.length > 1 ? 'pawns' : 'pawn'} on ${list(pawnBlockers)} ${pawnBlockers.length > 1 ? 'are' : 'is'} in the way`);
  else if (blockers.length >= 2 && reach.length <= 3) parts.push(`its own pieces on ${list(blockers)} are in the way`);
  if (pawnCovered.length >= 2) parts.push(`${pawnCovered.length} more squares are covered by enemy pawns`);
  const why = `The ${name}: ${[...parts, ...notes].join('; ')}.`;
  return { square: s, type, color: c, reach, blockers, pawnCovered, score: Math.round(score * 100) / 100, why };
}

/** Every knight, bishop and rook of one side, rated. The queen and king are left out on purpose. */
export function rateAll(chess: Chess, color: Color): Activity[] {
  const cover = pawnCover(chess, other(color));
  const out: Activity[] = [];
  for (const row of chess.board())
    for (const p of row) if (p && p.color === color && (p.type === 'n' || p.type === 'b' || p.type === 'r')) out.push(rate(chess, p.square, cover));
  return out.sort((a, b) => a.score - b.score);
}

/** Within this much of the worst counts as "also the worst". */
const TIE = 0.12;
/** The worst must be at least this far below the next piece for the question to be fair. */
const GAP = 0.25;

/** Is this square somewhere the piece can stand: no pawn takes it, and it isn't simply lost? */
function safeSquare(chess: Chess, t: Square, color: Color, type: ActiveType, cover: Set<Square>) {
  if (cover.has(t)) return false;
  const value = { n: 3, b: 3, r: 5 }[type];
  const VAL: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
  const att = chess.attackers(t, other(color));
  if (!att.length) return true;
  if (att.some((a) => VAL[chess.get(a)!.type] < value)) return false;
  return chess.attackers(t, color).length > att.length - 1; // it will be guarded where it lands
}

/** The best square this piece can reach in one or two of its own moves. */
export function bestRoute(chess: Chess, from: Square): { route: Square[]; score: number } | null {
  const piece = chess.get(from)!;
  const c = piece.color;
  const type = piece.type as ActiveType;
  const cover = pawnCover(chess, other(c));
  // Its moves on this board, as if it were its turn and nothing else moved.
  const stepsFrom = (board: Chess, s: Square): Square[] => {
    const out: Square[] = [];
    const add = (t: Square) => {
      const p = board.get(t);
      if (p && p.color === c) return false;
      if (!p) out.push(t);
      return !p;
    };
    const f0 = fileOf(s);
    const r0 = rankOf(s);
    if (type === 'n') {
      for (const [df, dr] of KNIGHT) {
        const f = f0 + df;
        const r = r0 + dr;
        if (f >= 0 && f < 8 && r >= 1 && r <= 8) add(sq(f, r));
      }
    } else
      for (const [df, dr] of type === 'b' ? DIAG : ORTHO) {
        let f = f0 + df;
        let r = r0 + dr;
        while (f >= 0 && f < 8 && r >= 1 && r <= 8 && add(sq(f, r))) {
          f += df;
          r += dr;
        }
      }
    return out;
  };
  const scoreAt = (t: Square) => {
    const b = new Chess(chess.fen(), { skipValidation: true });
    b.remove(from);
    b.put(piece, t);
    return rate(b, t, cover).score;
  };
  let best: { route: Square[]; score: number } | null = null;
  const consider = (route: Square[]) => {
    const t = route[route.length - 1];
    if (!safeSquare(chess, t, c, type, cover)) return;
    const s = scoreAt(t) - (route.length - 2) * 0.1; // one move is better than two
    if (!best || s > best.score) best = { route, score: s };
  };
  const first = stepsFrom(chess, from);
  for (const a of first) {
    consider([from, a]);
    if (!safeSquare(chess, a, c, type, cover)) continue; // it must survive the stop on the way
    const b = new Chess(chess.fen(), { skipValidation: true });
    b.remove(from);
    b.put(piece, a);
    for (const t of stepsFrom(b, a)) if (t !== from && !first.includes(t)) consider([from, a, t]);
  }
  return best;
}

/** Legal pawn moves of the side to move that free this piece the most. */
function freeingPawnMove(chess: Chess, s: Square, before: number) {
  let best: WorstPiece['freeing'] = null;
  for (const m of chess.moves({ verbose: true }) as Move[]) {
    if (m.piece !== 'p' || m.captured) continue;
    const after = new Chess(m.after);
    if (!safePawn(after, m.to as Square, m.color)) continue;
    const score = rate(after, s).score;
    if (score - before >= 0.3 && (!best || score > best.score)) best = { san: m.san, from: m.from as Square, to: m.to as Square, score };
  }
  return best;
}

function safePawn(chess: Chess, s: Square, color: Color) {
  return chess.attackers(s, other(color)).length <= chess.attackers(s, color).length;
}

/**
 * The side to move's worst piece, when there is a clear one. Null when the question would be
 * unfair: too early in the game, too few pieces, or no piece clearly worse than the rest.
 */
export function worstPiece(fen: string): WorstPiece | null {
  const chess = new Chess(fen);
  if (chess.inCheck()) return null;
  const fullmove = Number(fen.split(' ')[5] ?? 1);
  if (fullmove < 12) return null; // before that, "worst" just means "not developed yet"
  const side = chess.turn();
  const all = rateAll(chess, side);
  if (all.length < 3) return null;
  const min = all[0].score;
  if (min > 0.5) return null;
  const worst = all.filter((a) => a.score <= min + TIE);
  if (worst.length > 2) return null;
  const next = all[worst.length];
  if (!next || next.score < min + GAP) return null;
  const main = worst[0];
  const r = bestRoute(chess, main.square);
  const route = r && r.score >= main.score + 0.3 ? r.route : null;
  const freeing = freeingPawnMove(chess, main.square, main.score);
  return { side, worst, all, route, routeScore: route ? r!.score : main.score, freeing };
}

export interface MoveEffect {
  /** The move helps the worst piece: it went to a better square, is on its way, or was set free. */
  improves: boolean;
  kind: 'moved' | 'on-its-way' | 'freed' | 'traded' | 'none';
  before: number;
  after: number;
  text: string;
}

/** What a move does for the piece on `worst`. */
export function moveEffect(fen: string, move: Move, worst: Square): MoveEffect {
  const chess = new Chess(fen);
  const a0 = rate(chess, worst);
  const after = new Chess(move.after);
  const name = `${PIECE_NAME[a0.type]} on ${worst}`;
  // Castling moves the rook too: treat it as a rook move.
  const castle = move.flags.includes('k') ? 'k' : move.flags.includes('q') ? 'q' : null;
  const rank = move.color === 'w' ? '1' : '8';
  const rookFrom = castle ? ((castle === 'k' ? 'h' : 'a') + rank) as Square : null;
  const from = rookFrom === worst ? worst : move.from;
  const to = rookFrom === worst ? (((castle === 'k' ? 'f' : 'd') + rank) as Square) : (move.to as Square);
  if (from === worst) {
    if (move.captured && move.captured !== 'p') {
      return {
        improves: true,
        kind: 'traded',
        before: a0.score,
        after: a0.score,
        text: `You give your worst piece for one of theirs: trading a bad piece is also a way to get rid of it.`,
      };
    }
    // Rate it on its new square, as if it were our move again (the opponent's turn doesn't matter for this).
    const flipped = flipTurn(move.after);
    const a1 = rate(flipped, to);
    if (a1.score >= a0.score + 0.15)
      return {
        improves: true,
        kind: 'moved',
        before: a0.score,
        after: a1.score,
        text: `The ${PIECE_NAME[a0.type]} went from ${plural(a0.reach.length, 'safe square')} on ${worst} to ${plural(a1.reach.length, 'safe square')} on ${to}.`,
      };
    const onward = bestRoute(flipped, to);
    if (onward && onward.route.length === 2 && onward.score >= a0.score + 0.3)
      return {
        improves: true,
        kind: 'on-its-way',
        before: a0.score,
        after: onward.score,
        text: `${to} itself is no better, but from there the ${PIECE_NAME[a0.type]} goes to ${onward.route[1]} next, a much better square.`,
      };
    return {
      improves: false,
      kind: 'none',
      before: a0.score,
      after: a1.score,
      text: `The ${PIECE_NAME[a0.type]} moved, but on ${to} it is no better off (${plural(a1.reach.length, 'safe square')}).`,
    };
  }
  const still = after.get(worst);
  if (!still || still.color !== move.color) {
    return { improves: false, kind: 'none', before: a0.score, after: 0, text: `Your ${name} can be taken now.` };
  }
  const a1 = rate(flipTurn(move.after), worst);
  if (a1.score >= a0.score + 0.25)
    return {
      improves: true,
      kind: 'freed',
      before: a0.score,
      after: a1.score,
      text: `${move.san} sets the ${name} free: it now has ${plural(a1.reach.length, 'safe square')} instead of ${a0.reach.length}.`,
    };
  return {
    improves: false,
    kind: 'none',
    before: a0.score,
    after: a1.score,
    text: `${move.san} doesn't change much for your ${name}: it still has ${plural(a1.reach.length, 'safe square')}.`,
  };
}

/** The same position with the other side to move (en passant cleared): for "what if" ratings. */
function flipTurn(fen: string): Chess {
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  return new Chess(parts.join(' '), { skipValidation: true });
}

// ---------------------------------------------------------------- practice questions

/** A practice position: the worst piece, and the engine's own move when it improves that piece. */
export interface WorstQuestion {
  w: WorstPiece;
  engine: { san: string; from: Square; to: Square; effect: MoveEffect } | null;
}

const asked = new Map<string, WorstQuestion | null>();

/**
 * A quiet, roughly level position with a clear worst piece. With needEngine, only positions
 * where one of the engine's two best moves improves that piece: then there is always a good
 * answer, and improving the piece really is the plan, not just a nice idea.
 */
export function worstQuestion(pos: DrillPosition, needEngine = true): WorstQuestion | null {
  let q = asked.get(pos.id);
  if (q === undefined) {
    q = makeQuestion(pos);
    asked.set(pos.id, q);
  }
  return q && (!needEngine || q.engine) ? q : null;
}

function makeQuestion(pos: DrillPosition): WorstQuestion | null {
  const top = pos.lines[0];
  if (pos.kind !== 'quiet' || !top || top.score.mate !== undefined || Math.abs(top.score.cp) > 300) return null;
  const w = worstPiece(pos.fen);
  if (!w) return null;
  const chess = new Chess(pos.fen);
  for (const line of pos.lines.slice(0, 2)) {
    // The second line counts only if it is nearly as good as the first.
    if (line !== top && (line.score.mate !== undefined || top.score.cp - line.score.cp > 40)) continue;
    let m: Move;
    try {
      m = chess.move({ from: line.uci.slice(0, 2), to: line.uci.slice(2, 4), promotion: line.uci[4] });
      chess.undo();
    } catch {
      continue;
    }
    for (const a of w.worst) {
      // A capture by another piece is tactics, not "improving a piece".
      if (m.captured && m.from !== a.square) continue;
      const effect = moveEffect(pos.fen, m, a.square);
      if (effect.improves) return { w, engine: { san: m.san, from: m.from as Square, to: m.to as Square, effect } };
    }
  }
  return { w, engine: null };
}

/** Best effect of a move on any of the worst pieces (there can be two). */
export function bestEffect(fen: string, move: Move, w: WorstPiece): MoveEffect & { square: Square } {
  const all = w.worst.map((a) => ({ ...moveEffect(fen, move, a.square), square: a.square }));
  return all.find((e) => e.improves) ?? all[0];
}

/** The engine's move and what it does for the piece, without saying the move twice. */
export function engineText(q: WorstQuestion): string {
  const e = q.engine!;
  return e.effect.text.startsWith(e.san) ? e.effect.text : `${e.san}. ${e.effect.text}`;
}

/** One sentence on how to improve it, for the examples and the "show me" button. */
export function planText(q: WorstQuestion): string {
  const a = q.w.worst[0];
  const name = `${PIECE_NAME[a.type]} on ${a.square}`;
  const bits: string[] = [];
  if (q.engine) bits.push(`The engine's choice: ${engineText(q)}`);
  if (q.w.route && !(q.engine && q.engine.from === a.square && q.engine.to === q.w.route[1]))
    bits.push(
      `${bits.length ? 'Another route' : 'A route'} for the ${name}: ${q.w.route.join('–')}, where it would have ${q.w.route.length > 2 ? 'much ' : ''}more room.`,
    );
  if (q.w.freeing && !(q.engine && q.engine.san === q.w.freeing.san)) bits.push(`The pawn move ${q.w.freeing.san} would also free it.`);
  if (!bits.length) bits.push(`No quick fix here: plan a pawn move that frees the ${name}, or trade it for one of their pieces.`);
  return bits.join(' ');
}
