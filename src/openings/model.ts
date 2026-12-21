// Helpers for walking through opening lessons: resolve a line into its full move list,
// find the branches at a point, and get positions.
import { Chess } from 'chess.js';
import type { Line, MoveNote, Opening } from './types.ts';
import { italian } from './italian.ts';
import { queensGambit } from './queens-gambit.ts';
import { caroKann } from './caro-kann.ts';
import { blackSetup } from './black-setup.ts';
import { slav } from './slav.ts';
import { alapin } from './alapin.ts';
import { london } from './london.ts';
import { ruyLopez } from './ruy-lopez.ts';
import { english } from './english.ts';

export const OPENINGS: Opening[] = [italian, ruyLopez, alapin, queensGambit, london, english, caroKann, slav, blackSetup];

export interface Step {
  note: MoveNote;
  /** The line this move's explanation comes from. */
  lineId: string;
  san: string;
  from: string;
  to: string;
  /** Position before and after the move. */
  fenBefore: string;
  fenAfter: string;
}

export function lineById(op: Opening, id: string): Line {
  const l = op.lines.find((x) => x.id === id);
  if (!l) throw new Error(`${op.id}: no line "${id}"`);
  return l;
}

/** The notes of a line from the first move, including the moves inherited from its parents. */
export function fullNotes(op: Opening, lineId: string): { note: MoveNote; lineId: string }[] {
  const line = lineById(op, lineId);
  const own = line.moves.map((note) => ({ note, lineId }));
  if (!line.from) return own;
  return [...fullNotes(op, line.from.line).slice(0, line.from.ply), ...own];
}

/** Plays a line through. Throws on an illegal move, naming the line and move. */
export function resolve(op: Opening, lineId: string): Step[] {
  const chess = new Chess();
  return fullNotes(op, lineId).map(({ note, lineId: owner }, i) => {
    const fenBefore = chess.fen();
    let m;
    try {
      m = chess.move(note.san);
    } catch {
      throw new Error(`${op.id}/${owner}: move ${i + 1} "${note.san}" is illegal`);
    }
    return { note, lineId: owner, san: m.san, from: m.from, to: m.to, fenBefore, fenAfter: chess.fen() };
  });
}

/**
 * Other continuations at this point: lines that share the first `ply` moves with `lineId`
 * but play a different move next. One line per different move: the line that owns it.
 */
export function branchesAt(op: Opening, lineId: string, ply: number): Line[] {
  const seq = (id: string) => fullNotes(op, id).map((n) => n.note.san);
  const mine = seq(lineId);
  const byMove = new Map<string, Line>();
  for (const l of op.lines) {
    if (l.id === lineId) continue;
    const s = seq(l.id);
    if (s.length <= ply || s[ply] === mine[ply]) continue;
    if (s.slice(0, ply).some((m, i) => m !== mine[i])) continue;
    if ((l.from?.ply ?? 0) > ply) continue; // this line only inherits that move from its parent
    const prev = byMove.get(s[ply]);
    if (!prev || (l.from?.ply ?? 0) < (prev.from?.ply ?? 0)) byMove.set(s[ply], l);
  }
  return [...byMove.values()];
}

/** The annotation shown after a move: "?" for a mistake, "?!" for a dubious move. */
export function annot(note: MoveNote): string {
  return note.mistake ? '?' : note.dubious ? '?!' : '';
}

/** "3." or "3..." for a move at this half-move index (0-based). */
export function moveNumber(i: number): string {
  return `${Math.floor(i / 2) + 1}${i % 2 === 0 ? '.' : '...'}`;
}

/** Which side plays the move at half-move index i (0-based) from the start position. */
export function sideOf(i: number): 'white' | 'black' {
  return i % 2 === 0 ? 'white' : 'black';
}
