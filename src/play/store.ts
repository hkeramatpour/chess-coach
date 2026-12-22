// Games against the engine: the one in progress (so a reload or another device can carry on),
// a record of the finished ones, and the choices you made last time. Stored as 'cc.play' (synced).
import { markDirty } from '../sync.ts';
import { LEVELS, type Level } from './bot.ts';

const KEY = 'cc.play';

export type ClockId = 'none' | '10+0' | '15+10' | '30+0';
export const CLOCKS: { id: ClockId; label: string; base: number; inc: number }[] = [
  { id: 'none', label: 'No clock', base: 0, inc: 0 },
  { id: '10+0', label: '10 min', base: 600, inc: 0 },
  { id: '15+10', label: '15 | 10', base: 900, inc: 10 },
  { id: '30+0', label: '30 min', base: 1800, inc: 0 },
];

export interface PlayGame {
  id: string;
  level: Level;
  me: 'white' | 'black';
  clock: ClockId;
  moves: string[]; // uci
  /** Timed games: what the mover had left after each move (ms), for the review. */
  times: number[];
  /** Time left now (ms): white, black. */
  left: [number, number];
  started: number;
  takebacks: number;
  /** You turned the engine's evaluation on during the game. */
  evalUsed?: boolean;
  result?: 'win' | 'loss' | 'draw';
  how?: string; // "by checkmate"
  ended?: number;
  /** The game's id in My games, once it is saved for review. */
  reviewId?: string;
}

export interface PlayRecord {
  id: string;
  level: Level;
  me: 'white' | 'black';
  result: 'win' | 'loss' | 'draw';
  how: string;
  moves: number;
  clock: ClockId;
  date: number;
  takebacks: number;
  evalUsed?: boolean;
  reviewId?: string;
}

export interface PlayState {
  current: PlayGame | null;
  history: PlayRecord[];
  prefs: { level: Level; color: 'white' | 'black' | 'random'; clock: ClockId; showEval?: boolean };
}

const FRESH: PlayState = { current: null, history: [], prefs: { level: 300, color: 'random', clock: 'none' } };

export function playState(): PlayState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as PlayState | null;
    return s ? { ...FRESH, ...s, prefs: { ...FRESH.prefs, ...s.prefs } } : structuredClone(FRESH);
  } catch {
    return structuredClone(FRESH);
  }
}

export function savePlay(s: PlayState) {
  localStorage.setItem(KEY, JSON.stringify(s));
  markDirty();
}

/** Your results at each level: wins, draws, losses. */
export function recordAt(s: PlayState, level: Level): { w: number; d: number; l: number } {
  const xs = s.history.filter((r) => r.level === level);
  return { w: xs.filter((r) => r.result === 'win').length, d: xs.filter((r) => r.result === 'draw').length, l: xs.filter((r) => r.result === 'loss').length };
}

/** Three wins in a row at a level (games without takebacks or the evaluation): time to try the next one. */
export function suggestUp(s: PlayState): { from: Level; to: Level } | null {
  const last = s.history[0];
  if (!last || last.result !== 'win') return null;
  const lv = last.level;
  const i = LEVELS.indexOf(lv);
  if (i < 0 || i === LEVELS.length - 1) return null;
  const clean = s.history.filter((r) => r.level === lv && !r.takebacks && !r.evalUsed).slice(0, 3);
  if (clean.length < 3 || clean.some((r) => r.result !== 'win')) return null;
  // Already moved up since then: nothing to suggest.
  if (s.history.some((r, k) => k < s.history.indexOf(clean[0]) && r.level > lv)) return null;
  return { from: lv, to: LEVELS[i + 1] };
}
