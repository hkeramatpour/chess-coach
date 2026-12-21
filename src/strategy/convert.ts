// "Converting an advantage": you are winning (ahead in material, and the engine agrees), so win it.
// Positions are real ones where the side to move is clearly better and really ahead in material
// (still ahead once the captures in the engine's line are over). The questions:
//   keep:   play any move that keeps the advantage (the engine judges it)
//   safe:   one of your pieces is loose or attacked: keep it safe before anything else
//   trade:  trade a pair of pieces (with fewer pieces left, the extra material counts for more)
//   passer: push your passed pawn
//   king:   in the endgame, bring your king into the game
// What a move does is decided by plain rules (this file, detect.ts and useit.ts); the engine
// checks that the advantage is still there after it.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { attackersOf, material, materialSwing, uciToMove, VALUE } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { rate } from './activity.ts';
import { detect, type DrillId, type Finding } from './detect.ts';
import { usesIt } from './useit.ts';

export type ConvIdea = 'keep' | 'safe' | 'trade' | 'passer' | 'king';
export const CONV_DRILL: Record<ConvIdea, DrillId> = {
  keep: 'conv-keep',
  safe: 'conv-safe',
  trade: 'conv-trade',
  passer: 'conv-passer',
  king: 'conv-king',
};
export const ideaOf = (drill: DrillId): ConvIdea | null =>
  (Object.keys(CONV_DRILL) as ConvIdea[]).find((k) => CONV_DRILL[k] === drill) ?? null;

/** Winning: at least this much (centipawns, for the side to move)... */
export const WIN_CP = 200;
/** ...and still clearly better after your move (the engine must not call it a mistake, either). */
export const KEEP_CP = 100;

const NAME: Record<PieceSymbol, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const PLURAL: Record<PieceSymbol, string> = { p: 'pawns', n: 'knights', b: 'bishops', r: 'rooks', q: 'queens', k: 'kings' };
const ORDER: PieceSymbol[] = ['q', 'r', 'b', 'n', 'p'];

function count(chess: Chess, color: Color, type: PieceSymbol): number {
  let n = 0;
  for (const row of chess.board()) for (const p of row) if (p && p.color === color && p.type === type) n++;
  return n;
}

const pieces = (list: [PieceSymbol, number][]) =>
  list
    .map(([t, n]) => (n === 1 ? `a ${NAME[t]}` : `${n === 2 ? 'two' : n === 3 ? 'three' : n} ${PLURAL[t]}`))
    .join(' and ');

/** "You are a knight up", "You have a rook for a bishop (2 points ahead)". */
export function materialText(fen: string): string {
  const chess = new Chess(fen);
  const me = chess.turn();
  const them: Color = me === 'w' ? 'b' : 'w';
  const plus: [PieceSymbol, number][] = [];
  const minus: [PieceSymbol, number][] = [];
  const d: Record<string, number> = {};
  for (const t of ORDER) d[t] = count(chess, me, t) - count(chess, them, t);
  // A bishop for a knight is an even trade: leave it out.
  const even = Math.min(Math.abs(d.b), Math.abs(d.n));
  if (d.b * d.n < 0) {
    d.b -= Math.sign(d.b) * even;
    d.n -= Math.sign(d.n) * even;
  }
  for (const t of ORDER) {
    if (d[t] > 0) plus.push([t, d[t]]);
    if (d[t] < 0) minus.push([t, -d[t]]);
  }
  const diff = material(chess, me);
  if (!minus.length) return `You are ${pieces(plus)} up`;
  if (plus.length === 1 && plus[0][0] === 'r' && plus[0][1] === 1 && minus.length === 1 && minus[0][1] === 1 && 'bn'.includes(minus[0][0]))
    return `You are the exchange up (a rook for a ${NAME[minus[0][0]]})`;
  return `You have ${pieces(plus)} for ${pieces(minus)}: ${diff} point${diff === 1 ? '' : 's'} ahead`;
}

/** Ahead in material, and the engine says it's winning; null when it isn't a conversion position. */
export function isWinning(pos: DrillPosition): boolean {
  const top = pos.lines[0];
  if (!top || top.score.mate !== undefined || top.score.cp < WIN_CP || top.score.cp > 900) return false;
  if (pos.kind === 'opportunity') return false; // there is a tactic to find first: that's Fast move
  const chess = new Chess(pos.fen);
  if (chess.inCheck()) return false;
  const now = material(chess, chess.turn());
  // Still ahead once the captures in the engine's line are over (not in the middle of a trade).
  return now >= 1 && now + materialSwing(pos.fen, top.pv) >= 1;
}

export interface ConvResult {
  idea: ConvIdea;
  text: string;
}

const isEndgame = (chess: Chess) => count(chess, 'w', 'q') + count(chess, 'b', 'q') === 0;

/** What a move does for converting: every idea it uses, in words. */
export function convIdeas(fen: string, move: Move): ConvResult[] {
  const chess = new Chess(fen);
  const me = chess.turn();
  const after = new Chess(move.after);
  const out: ConvResult[] = [];

  // safe: a loose or attacked piece of yours is safe after it.
  for (const drill of ['hanging', 'loose'] as DrillId[]) {
    const mine = detect(fen, drill).filter((f) => f.side === me);
    for (const f of mine) {
      if (VALUE[chess.get(f.squares[0])?.type ?? 'p'] < 3 && drill === 'loose') continue; // a loose pawn is less urgent
      const r = usesIt(fen, move, drill, 'fix', f);
      if (r) {
        out.push({ idea: 'safe', text: r.text });
        break;
      }
    }
    if (out.length) break;
  }

  // trade: takes a piece (not a pawn) of about the same value, and they can take back.
  if (move.captured && move.captured !== 'p' && move.piece !== 'p' && move.piece !== 'k') {
    const close = Math.abs(VALUE[move.captured] - VALUE[move.piece]) <= 1;
    if (close && attackersOf(after, move.to as Square, me === 'w' ? 'b' : 'w').length) {
      const same = move.captured === move.piece || 'bn'.includes(move.captured) && 'bn'.includes(move.piece);
      out.push({
        idea: 'trade',
        text: `${move.san} trades ${same ? `a pair of ${'bn'.includes(move.piece) && move.captured !== move.piece ? 'minor pieces' : PLURAL[move.piece]}` : `your ${NAME[move.piece]} for their ${NAME[move.captured]}`}: with fewer pieces on the board, your extra material counts for more, and they have less to attack you with.`,
      });
    }
  }

  // passer: pushes a passed pawn.
  if (move.piece === 'p' && detect(fen, 'passed').some((f) => f.side === me && f.squares.includes(move.from as Square))) {
    const rank = me === 'w' ? Number(move.to[1]) : 9 - Number(move.to[1]);
    out.push({
      idea: 'passer',
      text: `${move.san} pushes your passed pawn${rank >= 6 ? `: it is only ${8 - rank} step${8 - rank === 1 ? '' : 's'} from queening` : ''}. Every step forward makes it harder to stop, and ties down more of their pieces.`,
    });
  }

  // king: in the endgame, the king steps up.
  if (move.piece === 'k' && !move.san.startsWith('O-') && isEndgame(chess)) {
    const centre = (s: string) => Math.max(Math.abs(s.charCodeAt(0) - 100.5), Math.abs(Number(s[1]) - 4.5));
    const fwd = me === 'w' ? Number(move.to[1]) > Number(move.from[1]) : Number(move.to[1]) < Number(move.from[1]);
    if (centre(move.to) < centre(move.from) || (fwd && centre(move.to) <= centre(move.from))) {
      const r = usesIt(fen, move, 'king-active', 'place', null);
      out.push({
        idea: 'king',
        text: r?.text ?? `${move.san} brings your king closer to the action: with the queens gone, the king is a strong piece that supports your pawns and attacks theirs.`,
      });
    }
  }
  return out;
}

/** Plain words for a move that keeps the advantage without one of the named ideas. */
export function quietText(fen: string, move: Move): string {
  if (move.piece === 'n' || move.piece === 'b' || move.piece === 'r') {
    const chess = new Chess(fen);
    const after = new Chess(move.after);
    const a = rate(chess, move.from as Square).score;
    const b = rate(after, move.to as Square).score;
    if (b - a >= 0.3) return `${move.san} puts your ${NAME[move.piece]} on a better square, and nothing is left loose.`;
  }
  if (move.captured) return `${move.san} takes more material, safely.`;
  return `${move.san} keeps everything safe: the advantage stays, and they get nothing to play for.`;
}

export interface ConvQuestion {
  idea: ConvIdea;
  /** For 'safe': your piece that is in danger. */
  finding: Finding | null;
  engine: Move;
  engineText: string;
  material: string;
  cp: number;
}

const asked = new Map<string, ConvQuestion | null>();

/** A question about this position for one of these ideas (rotated by `turn`), or null. */
export function convQuestion(pos: DrillPosition, ideas: ConvIdea[], turn = 0): ConvQuestion | null {
  const key = `${pos.id}:${ideas.join(',')}:${turn}`;
  let q = asked.get(key);
  if (q === undefined) {
    q = make(pos, ideas, turn);
    asked.set(key, q);
  }
  return q;
}

function make(pos: DrillPosition, ideas: ConvIdea[], turn: number): ConvQuestion | null {
  if (!isWinning(pos)) return null;
  const top = pos.lines[0];
  const chess = new Chess(pos.fen);
  const moves: Move[] = [];
  for (const line of pos.lines.slice(0, 2)) {
    if (line !== top && (line.score.mate !== undefined || top.score.cp! - line.score.cp! > 40 || line.score.cp! < WIN_CP)) continue;
    const m = uciToMove(chess, line.uci);
    if (m) {
      moves.push(m);
      chess.undo();
    }
  }
  const order = ideas.map((_, k) => ideas[(k + turn) % ideas.length]);
  for (const idea of order) {
    for (const m of moves) {
      const found = convIdeas(pos.fen, m);
      const hit = idea === 'keep' ? null : found.find((r) => r.idea === idea);
      if (idea !== 'keep' && !hit) continue;
      let finding: Finding | null = null;
      if (idea === 'safe') {
        const me = chess.turn();
        finding = [...detect(pos.fen, 'hanging'), ...detect(pos.fen, 'loose')].find((f) => f.side === me && usesIt(pos.fen, m, f.drill, 'fix', f)) ?? null;
        if (!finding) continue;
      }
      // "Keep it winning" is about quiet technique: skip positions where something is hanging.
      if (idea === 'keep' && found.some((r) => r.idea === 'safe')) continue;
      const text = hit?.text ?? found[0]?.text ?? quietText(pos.fen, m);
      return { idea, finding, engine: m, engineText: text, material: materialText(pos.fen), cp: top.score.cp! };
    }
  }
  return null;
}

const ASK: Record<ConvIdea, string> = {
  keep: 'Play a safe move that keeps it.',
  safe: 'Keep it safe: play a move that saves it without giving anything back.',
  trade: 'Trade a pair of pieces, without giving anything back.',
  passer: 'Push your passed pawn, safely.',
  king: 'It is an endgame: bring your king into the game.',
};

/** The question, in words. */
export function convAsk(q: ConvQuestion): string {
  const ahead = `${q.material}, and the engine agrees you are winning (+${(q.cp / 100).toFixed(1)}).`;
  if (q.idea === 'safe' && q.finding) return `${ahead} But: ${q.finding.text} ${ASK.safe}`;
  return `${ahead} ${ASK[q.idea]}`;
}

/** "+4.2" for the side that moved, from the engine's view after the move. */
export function pawnsText(cp: number): string {
  return `${cp >= 0 ? '+' : '−'}${Math.abs(cp / 100).toFixed(1)}`;
}

let extra: Promise<DrillPosition[]> | null = null;

/** More conversion positions (public/convert.json, built by scripts/find-convert.ts). */
export function loadConvert(): Promise<DrillPosition[]> {
  extra ??= fetch(import.meta.env.BASE_URL + 'convert.json')
    .then((r) => (r.ok ? (r.json() as Promise<DrillPosition[]>) : []))
    .catch(() => []);
  return extra;
}
