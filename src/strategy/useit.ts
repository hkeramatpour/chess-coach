// "Use it": after spotting weaknesses and good squares, play a move that does something with
// them. Three kinds of question:
//   attack: their weakness, go after it (take it, attack it, put a piece on the hole, check the king)
//   fix:    your weakness, make it go away (move or guard the piece, castle, make luft)
//   place:  put one of your pieces on a great square (outpost, open file, 7th rank, ...)
// Positions are the ones where one of the engine's two best moves does exactly that, so the
// idea is really the right one there. Whether a move "uses it" is decided by the same rules
// (detect.ts), and the engine checks that it doesn't lose anything.
import { Chess, type Color, type Move, type Square } from 'chess.js';
import { VALUE, exchangeOn } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { detect, type DrillId, type Finding } from './detect.ts';

export type UseKind = 'attack' | 'fix' | 'place';

export interface UseQuestion {
  drill: DrillId;
  kind: UseKind;
  /** The weakness or piece the question is about (for 'place': none until the move is played). */
  finding: Finding | null;
  /** The engine's move that does it. */
  engine: Move;
  /** What the engine's move does with it, in words. */
  engineText: string;
}

/** What a move does with the idea: null if it doesn't use it. */
export interface UseResult {
  text: string;
}

const ATTACK: DrillId[] = ['loose', 'hanging', 'pinned', 'king-centre', 'shield', 'back-rank', 'isolated', 'doubled', 'backward', 'hole'];
const FIX: DrillId[] = ['loose', 'hanging', 'pinned', 'king-centre', 'back-rank', 'knight-rim', 'bishop-bad', 'king-passive'];
const PLACE: DrillId[] = ['knight-outpost', 'bishop-active', 'rook-open', 'rook-seventh', 'king-active'];
const KING_DRILLS: DrillId[] = ['king-centre', 'shield', 'back-rank'];
const NAME: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

/** The kinds of "Use it" question a drill can have. */
export function useKinds(drill: DrillId): UseKind[] {
  return [...(ATTACK.includes(drill) ? ['attack' as const] : []), ...(FIX.includes(drill) ? ['fix' as const] : []), ...(PLACE.includes(drill) ? ['place' as const] : [])];
}

const kingOf = (chess: Chess, c: Color) => chess.board().flat().find((p) => p && p.type === 'k' && p.color === c)?.square as Square | undefined;

function kingZone(s: Square): Square[] {
  const f = s.charCodeAt(0) - 97;
  const r = Number(s[1]);
  const out: Square[] = [];
  for (let df = -1; df <= 1; df++)
    for (let dr = -1; dr <= 1; dr++) {
      const ff = f + df;
      const rr = r + dr;
      if ((df || dr) && ff >= 0 && ff < 8 && rr >= 1 && rr <= 8) out.push((String.fromCharCode(97 + ff) + rr) as Square);
    }
  return out;
}

/** Does `move` (by the side to move in `fen`) use this idea? */
export function usesIt(fen: string, move: Move, drill: DrillId, kind: UseKind, finding: Finding | null): UseResult | null {
  const before = new Chess(fen);
  const after = new Chess(move.after);
  const me = move.color;
  if (kind === 'attack') {
    if (!finding) return null;
    if (KING_DRILLS.includes(drill)) {
      const k = kingOf(after, finding.side);
      if (!k) return null;
      if (after.inCheck()) return { text: `${move.san} goes straight at the exposed king: check.` };
      const zone = kingZone(k);
      const hits = (c: Chess) => zone.filter((z) => c.attackers(z, me).length).length;
      if (hits(after) > hits(before)) return { text: `${move.san} brings more of your force to the squares around their king.` };
      return null;
    }
    const t = finding.squares[0];
    if (drill === 'hole') {
      if (move.to === t) return { text: `${move.san} puts your ${NAME[move.piece]} on the hole: no pawn can ever chase it away.` };
      if (move.piece === 'n' && after.attackers(t, me).includes(move.to as Square))
        return { text: `${move.san} heads for the hole: from ${move.to} the knight can jump to ${t} next.` };
      return null;
    }
    const targets = finding.squares;
    const hit = targets.find((s) => move.to === s && move.captured);
    if (hit) return { text: `${move.san} takes it.` };
    for (const s of targets) {
      const piece = after.get(s);
      if (!piece || piece.color === me) continue;
      const a0 = before.attackers(s, me).length;
      const a1 = after.attackers(s, me).length;
      if (a1 > a0) return { text: `${move.san} attacks it: now ${a1 === 1 ? 'one of your pieces attacks' : `${a1} of your pieces attack`} ${s}.` };
    }
    return null;
  }
  if (kind === 'fix') {
    if (!finding) return null;
    // Same drill, same square (or the piece that moved away from it): gone?
    const still = detect(move.after, drill).filter((f) => f.side === me);
    const sq = finding.squares[0];
    const movedPiece = move.from === sq ? (move.to as Square) : null;
    const gone = !still.some((f) => f.squares.includes(sq) || (movedPiece && f.squares.includes(movedPiece)));
    if (!gone) return null;
    const castled = move.flags.includes('k') || move.flags.includes('q');
    const name = NAME[before.get(sq)?.type ?? move.piece];
    if (drill === 'king-centre') return { text: castled ? `${move.san}: castling takes the king out of the centre.` : `After ${move.san}, the king is no longer stuck in the open centre.` };
    if (drill === 'back-rank') return { text: `${move.san} gives the king an escape square: no more back-rank mate.` };
    if (drill === 'king-passive') return { text: `${move.san}: the king steps up and joins the game.` };
    if (drill === 'knight-rim') return { text: `${move.san}: the knight leaves the rim for a square where it does more.` };
    if (drill === 'bishop-bad')
      return { text: move.from === sq && move.captured ? `${move.san} trades the bad bishop off.` : `${move.san} frees the bishop: it is no longer shut in by its own pawns.` };
    if (move.captured && move.from === sq) return { text: `${move.san} trades the ${name} off, so it can't be lost.` };
    if (move.from === sq) return { text: `${move.san} moves the ${name} to a safe square.` };
    if (drill === 'pinned') return { text: `After ${move.san}, the ${name} on ${sq} is no longer pinned.` };
    if (move.captured) return { text: `${move.san} takes the attacker: the ${name} on ${sq} is safe now.` };
    if (after.attackers(sq, me).length > before.attackers(sq, me).length) return { text: `${move.san} guards the ${name} on ${sq}.` };
    return { text: `After ${move.san}, the ${name} on ${sq} is safe.` };
  }
  // place
  const now = detect(move.after, drill).filter((f) => f.side === me && f.squares.includes(move.to as Square));
  if (!now.length) return null;
  const was = detect(fen, drill).some((f) => f.side === me && f.squares.includes(move.from as Square));
  if (was) return null;
  return { text: now[0].text };
}

const asked = new Map<string, UseQuestion | null>();
/** Below this (centipawns, for the side to move), the position is lost and makes no question. */
const LOST_CP = -150;

/**
 * A "Use it" question for one of these drills: a position where the engine's own move uses a
 * weakness or a good square. Null if there is none.
 */
export function useQuestion(pos: DrillPosition, drills: DrillId[], turn = 0, kinds?: UseKind[]): UseQuestion | null {
  const key = `${pos.id}:${drills.join(',')}:${turn}:${kinds?.join(',') ?? ''}`;
  let q = asked.get(key);
  if (q === undefined) {
    q = makeQuestion(pos, drills, turn, kinds);
    asked.set(key, q);
  }
  return q;
}

function makeQuestion(pos: DrillPosition, drills: DrillId[], turn: number, kinds?: UseKind[]): UseQuestion | null {
  const top = pos.lines[0];
  if (!top || top.score.mate !== undefined) return null; // a mate is a tactic, not this idea
  // Already lost: using a weakness is not the lesson there, and no move feels right.
  if ((top.score.cp ?? 0) < LOST_CP) return null;
  const chess = new Chess(pos.fen);
  if (chess.inCheck()) return null;
  const me = chess.turn();
  const moves: Move[] = [];
  for (const line of pos.lines.slice(0, 2)) {
    if (line !== top && (line.score.mate !== undefined || top.score.mate !== undefined || top.score.cp - line.score.cp > 40)) continue;
    try {
      const m = chess.move({ from: line.uci.slice(0, 2), to: line.uci.slice(2, 4), promotion: line.uci[4] });
      // A move that leaves the piece (or pawn) to be taken for nothing is a sacrifice: a
      // different idea, and a confusing answer ("attack the queen" with a pawn that just drops).
      const gives = exchangeOn(chess, m.to as Square).gain;
      chess.undo();
      if (gives === 0 || (m.captured && gives <= VALUE[m.captured])) moves.push(m);
    } catch {
      /* skip */
    }
  }
  // Start at a different drill each time, so a round mixes them.
  const order = drills.map((_, k) => drills[(k + turn) % drills.length]);
  for (const drill of order) {
    const found = detect(pos.fen, drill);
    if (found.length > 3) continue; // too busy to be a clear question
    for (const kind of useKinds(drill).filter((k) => !kinds || kinds.includes(k))) {
      const candidates: (Finding | null)[] =
        kind === 'place' ? [null] : found.filter((f) => (kind === 'attack' ? f.side !== me : f.side === me));
      for (const f of candidates) {
        for (const m of moves) {
          // Taking something else is a different idea (a tactic), even if it also hits the target.
          if (kind === 'attack' && m.captured && f && !f.squares.includes(m.to as Square) && !KING_DRILLS.includes(drill)) continue;
          const r = usesIt(pos.fen, m, drill, kind, f);
          if (r) return { drill, kind, finding: f, engine: m, engineText: r.text };
        }
      }
    }
  }
  return null;
}

const PLACE_ASK: Partial<Record<DrillId, string>> = {
  'knight-outpost': 'a knight on an outpost (a square in their half no pawn can attack, guarded by your pawn)',
  'bishop-active': 'a bishop on a long open diagonal',
  'rook-open': 'a rook on an open or half-open file',
  'rook-seventh': 'a rook on the 7th rank (their 2nd)',
  'king-active': 'your king up towards the centre (it is an endgame)',
};

/** The question, in words. */
export function useAsk(q: UseQuestion): string {
  if (q.kind === 'place') return `Put one of your pieces on a great square: ${PLACE_ASK[q.drill]}.`;
  const t = q.finding!.text;
  return q.kind === 'attack' ? `${t} Play a move that goes after it.` : `${t} That one is yours: play a move that fixes it.`;
}
