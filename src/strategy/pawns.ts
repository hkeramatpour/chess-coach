// Pawn breaks: a pawn move that touches an enemy pawn, so that pawns can be traded and lines
// open. Found by a plain rule (the pawn lands next to an enemy pawn on a diagonal); the
// practice positions are the ones where the engine's own move is such a break.
import { Chess, type Color, type Move, type Square } from 'chess.js';
import type { DrillPosition } from '../fastmove.ts';

const FILES = 'abcdefgh';
const fileOf = (s: Square) => FILES.indexOf(s[0]);
const rankOf = (s: Square) => Number(s[1]);
const sq = (f: number, r: number) => (FILES[f] + r) as Square;
const other = (c: Color): Color => (c === 'w' ? 'b' : 'w');

export interface Break {
  san: string;
  from: Square;
  to: Square;
  /** The enemy pawns it touches (it attacks them, and they attack it). */
  targets: Square[];
  /** Plain words: what the break does. */
  text: string;
}

function pawnsOnFile(chess: Chess, color: Color, f: number, except?: Square) {
  let n = 0;
  for (let r = 1; r <= 8; r++) {
    const s = sq(f, r);
    if (s === except) continue;
    const p = chess.get(s);
    if (p && p.type === 'p' && p.color === color) n++;
  }
  return n;
}

/** Is this pawn the base of a locked chain (guards a pawn of its own, no pawn guards it)? */
function isChainBase(chess: Chess, s: Square) {
  const p = chess.get(s);
  if (!p || p.type !== 'p') return false;
  const fwd = p.color === 'w' ? 1 : -1;
  const own = (f: number, r: number) => {
    if (f < 0 || f > 7 || r < 1 || r > 8) return false;
    const q = chess.get(sq(f, r));
    return !!q && q.type === 'p' && q.color === p.color;
  };
  const f = fileOf(s);
  const r = rankOf(s);
  const guardsOne = own(f - 1, r + fwd) || own(f + 1, r + fwd);
  const guarded = own(f - 1, r - fwd) || own(f + 1, r - fwd);
  return guardsOne && !guarded;
}

/** What a pawn move does, if it is a break; null if it touches no enemy pawn. */
export function asBreak(fen: string, m: Move): Break | null {
  if (m.piece !== 'p' || m.captured || m.promotion) return null;
  const chess = new Chess(fen);
  const c = m.color;
  const fwd = c === 'w' ? 1 : -1;
  const to = m.to as Square;
  const targets = [-1, 1]
    .map((df) => [fileOf(to) + df, rankOf(to) + fwd] as const)
    .filter(([f, r]) => f >= 0 && f < 8 && r >= 1 && r <= 8)
    .map(([f, r]) => sq(f, r))
    .filter((t) => {
      const p = chess.get(t);
      return !!p && p.type === 'p' && p.color === other(c);
    });
  if (!targets.length) return null;
  const parts: string[] = [`${m.san} attacks the pawn${targets.length > 1 ? 's' : ''} on ${targets.join(' and ')}`];
  const base = targets.find((t) => isChainBase(chess, t));
  if (base) parts[0] += `, the base of their pawn chain`;
  // After a trade on `to` (either way), our pawn has left this file.
  const f = fileOf(to);
  if (!pawnsOnFile(chess, c, f, m.from as Square)) {
    parts.push(`if the pawns are traded, the ${FILES[f]}-file opens for your rooks`);
  }
  if (targets.some((t) => fileOf(t) === 3 || fileOf(t) === 4)) parts.push('it fights for the centre');
  parts.push(`if they leave it, you can take on ${targets[0]} next`);
  return { san: m.san, from: m.from as Square, to, targets, text: parts.join('; ') + '.' };
}

/** Every pawn break the side to move has right now. */
export function pawnBreaks(fen: string): Break[] {
  const chess = new Chess(fen);
  return (chess.moves({ verbose: true }) as Move[]).map((m) => asBreak(fen, m)).filter((b): b is Break => !!b);
}

export interface BreakQuestion {
  /** The engine's break: one of its two best moves. */
  engine: Break;
  /** All the breaks you have here (most are fine to try; the engine judges). */
  all: Break[];
}

const asked = new Map<string, BreakQuestion | null>();

/** A quiet, roughly level position where one of the engine's two best moves is a pawn break. */
export function breakQuestion(pos: DrillPosition): BreakQuestion | null {
  let q = asked.get(pos.id);
  if (q === undefined) {
    q = makeQuestion(pos);
    asked.set(pos.id, q);
  }
  return q;
}

function makeQuestion(pos: DrillPosition): BreakQuestion | null {
  const top = pos.lines[0];
  if (pos.kind !== 'quiet' || !top || top.score.mate !== undefined || Math.abs(top.score.cp) > 300) return null;
  const fullmove = Number(pos.fen.split(' ')[5] ?? 1);
  if (fullmove < 8) return null; // opening moves like c4 and d4 are theory, not a plan
  const chess = new Chess(pos.fen);
  if (chess.inCheck()) return null;
  for (const line of pos.lines.slice(0, 2)) {
    if (line !== top && (line.score.mate !== undefined || top.score.cp - line.score.cp > 40)) continue;
    let m: Move;
    try {
      m = chess.move({ from: line.uci.slice(0, 2), to: line.uci.slice(2, 4), promotion: line.uci[4] });
      chess.undo();
    } catch {
      continue;
    }
    const b = asBreak(pos.fen, m);
    if (b) return { engine: b, all: pawnBreaks(pos.fen) };
  }
  return null;
}
