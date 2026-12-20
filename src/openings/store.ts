// What you've done in each opening, saved locally and synced to the server ('cc.openings').
import { markDirty } from '../sync.ts';

export interface KeyResult {
  /** How many times you answered it, and how many of those were right. */
  seen: number;
  right: number;
  /** Your last answer was right. */
  lastRight: boolean;
  ts: number;
}

export interface OpeningProgress {
  /** line id -> when you last reached its end */
  studied: Record<string, number>;
  /** Where you were last in the study board. */
  last?: { line: string; ply: number };
  /** The section you visited last, as a route ("learn", "traps/avoid", ...). */
  lastSection?: string;
  /** key position id -> your answers */
  keys?: Record<string, KeyResult>;
  /** model game id -> when you played it through to the end */
  games?: Record<string, number>;
  /** When you last opened this opening. */
  ts?: number;
}

const KEY = 'cc.openings';

export function allProgress(): Record<string, OpeningProgress> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

export function progressOf(id: string): OpeningProgress {
  return allProgress()[id] ?? { studied: {} };
}

export function saveProgress(id: string, update: (p: OpeningProgress) => void) {
  const all = allProgress();
  const p = all[id] ?? { studied: {} };
  update(p);
  p.ts = Date.now();
  all[id] = p;
  localStorage.setItem(KEY, JSON.stringify(all));
  markDirty();
}
