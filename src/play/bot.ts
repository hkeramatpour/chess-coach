// The engine opponent at a chosen strength. Stockfish's own strength setting only goes down to
// about 1320, and it plays weak moves the way an engine does, not the way a person does. So every
// level here uses the full engine to see every move, then chooses the way a player of that rating
// chooses:
//   - most of the time it picks among the good moves: the lower the level, the more often it is
//     happy with a worse one;
//   - sometimes it plays "careless": it looks only at its own move and doesn't check what can be
//     taken afterwards: it leaves pieces hanging and ignores your threats;
//   - sometimes it plays "shallow": it checks what can be taken, but misses tactics two moves deep
//     (forks, pins, mating ideas).
// The mix for each level was tuned (scripts/tune-bot.ts) so that the bot's average loss per move
// and its rate of big blunders match human players of about that rating.
import { Chess, type Move } from 'chess.js';
import type { Engine, PvLine, Score } from '../engine.ts';
import { flipTurn, piecesInDanger } from '../chesslib.ts';

export const LEVELS = [300, 500, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500] as const;
export type Level = (typeof LEVELS)[number];

export interface LevelParams {
  /** Depth of the engine search the bot sees moves with. */
  depth: number;
  /** How many of the engine's moves it looks at: 0 = all of them. */
  multipv: number;
  /** Spread of its choice among the engine's moves, in centipawns: higher = happier with worse moves. */
  T: number;
  /** Chance per move of a careless move (hangs pieces, ignores threats). */
  careless: number;
  /** Chance per move of a shallow move (misses two-move tactics). */
  shallow: number;
  /** Only the engine's best few moves are considered (the opening: everyone knows the usual moves). */
  top?: number;
}

// Tuned by scripts/tune-bot.ts (targets there).
export const PARAMS: Record<Level, LevelParams> = {
  300: { depth: 9, multipv: 0, T: 115, careless: 0.32, shallow: 0.25 },
  500: { depth: 9, multipv: 0, T: 115, careless: 0.22, shallow: 0.18 },
  800: { depth: 9, multipv: 0, T: 110, careless: 0.125, shallow: 0.11 },
  1000: { depth: 9, multipv: 0, T: 90, careless: 0.115, shallow: 0.105 },
  1200: { depth: 9, multipv: 0, T: 66, careless: 0.11, shallow: 0.1 },
  1400: { depth: 10, multipv: 0, T: 58, careless: 0.09, shallow: 0.082 },
  1600: { depth: 10, multipv: 0, T: 49, careless: 0.07, shallow: 0.066 },
  1800: { depth: 12, multipv: 6, T: 60, careless: 0.045, shallow: 0.046 },
  2000: { depth: 13, multipv: 5, T: 45, careless: 0.03, shallow: 0.034 },
  2200: { depth: 15, multipv: 4, T: 35, careless: 0.02, shallow: 0.026 },
  2500: { depth: 17, multipv: 3, T: 25, careless: 0.01, shallow: 0.018 },
};

/** One legal move as the bot sees it, scores in centipawns from the bot's side. */
export interface MoveView {
  uci: string;
  /** The full engine's score (undefined: not among the moves the deep search looked at). */
  deep?: number;
  /** A one-move-deep look: sees what can be taken at once, not tactics. */
  shallow: number;
  /** The careless look: the shallow score, but without what it leaves hanging. */
  careless: number;
}

const MATE = 2000;
/** A score as one number: mates beyond every material score, a faster mate higher. */
export function scoreCp(s: Score): number {
  if (s.mate !== undefined) return s.mate > 0 ? MATE - 20 * s.mate : -MATE - 20 * s.mate;
  return s.cp;
}

/** Pick from scores with a softmax: the best always most likely, worse ones less so by `T`. */
function soft(xs: { v: number; uci: string }[], T: number, rnd: () => number): string {
  const best = Math.max(...xs.map((x) => x.v));
  const w = xs.map((x) => Math.exp(-Math.min(1200, best - x.v) / Math.max(1, T)));
  let r = rnd() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < xs.length; i++) if ((r -= w[i]) <= 0) return xs[i].uci;
  return xs[0].uci;
}

export type PickMode = 'deep' | 'shallow' | 'careless';

/** Choose the bot's move from its views of every legal move. */
export function pickMove(views: MoveView[], p: LevelParams, rnd: () => number = Math.random): { uci: string; mode: PickMode } {
  const r = rnd();
  // (Every look finds a mate in one, so all levels nearly always play it.)
  if (r < p.careless) return { uci: soft(views.map((v) => ({ v: v.careless, uci: v.uci })), 25, rnd), mode: 'careless' };
  if (r < p.careless + p.shallow) return { uci: soft(views.map((v) => ({ v: v.shallow, uci: v.uci })), 25, rnd), mode: 'shallow' };
  const deep = views
    .filter((v) => v.deep !== undefined)
    .map((v) => ({ v: v.deep!, uci: v.uci }))
    .sort((a, b) => b.v - a.v)
    .slice(0, p.top || undefined);
  return { uci: soft(deep, p.T, rnd), mode: 'deep' };
}

/** What the careless look adds back: the most the opponent can win at once after this move, in centipawns. */
export function hangingAfter(fenAfter: string): number {
  // After the move it is the opponent's turn: flip it back to see our pieces at risk.
  const mine = flipTurn(fenAfter);
  if (!mine) return 0;
  const d = piecesInDanger(mine);
  return d && d.length ? 100 * Math.max(...d.map((x) => x.gain)) : 0;
}

/** Build the views from a deep and a one-move-deep analysis of the same position. */
export function buildViews(fen: string, deep: PvLine[], shallow: PvLine[]): MoveView[] {
  const chess = new Chess(fen);
  const legal: Move[] = chess.moves({ verbose: true });
  const deepBy = new Map(deep.map((l) => [l.pv[0], scoreCp(l.score)]));
  const shallowBy = new Map(shallow.map((l) => [l.pv[0], scoreCp(l.score)]));
  const worstShallow = Math.min(0, ...shallowBy.values()) - 100;
  return legal.map((m) => {
    const uci = m.from + m.to + (m.promotion ?? '');
    const sh = shallowBy.get(uci) ?? worstShallow;
    // A mate (for or against) isn't something a careless look adds back.
    const back = Math.abs(sh) >= MATE - 400 ? 0 : hangingAfter(m.after);
    return { uci, deep: deepBy.get(uci), shallow: sh, careless: sh + back };
  });
}

/** The bot's move in this position: asks the engine, then chooses like a player of `level`. */
export async function botMove(engine: Engine, fen: string, level: Level, rnd: () => number = Math.random): Promise<{ uci: string; mode: PickMode; eval: number | null }> {
  // The first moves: every level plays one of the usual moves (the engine's best five), and the
  // strongest levels vary a little, so the games don't all start the same way.
  const opening = Number(fen.split(' ')[5] ?? 1) <= 6;
  const base = PARAMS[level];
  const p = opening ? { ...base, T: Math.min(15, Math.max(8, base.T)), top: 5 } : base;
  const legal = new Chess(fen).moves().length;
  const shallow = await engine.analyse(fen, { depth: 1, multipv: legal });
  const deep = await engine.analyse(fen, { depth: p.depth, multipv: p.multipv ? Math.min(p.multipv, legal) : legal });
  const views = buildViews(fen, deep.lines, shallow.lines);
  const choice = pickMove(views, p, rnd);
  return { ...choice, eval: deep.lines[0] ? scoreCp(deep.lines[0].score) : null };
}
