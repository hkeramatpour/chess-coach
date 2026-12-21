// What you've done in the Strategy modules, saved locally and synced to the server ('cc.strategy').
import { markDirty } from '../sync.ts';

export interface DrillStats {
  /** Positions answered, and how many of them you spotted completely (nothing missed, nothing wrong). */
  seen: number;
  solved: number;
  /** The last answers, oldest first: 1 = spotted completely. At most RECENT long. */
  recent: number[];
  ts: number;
}

export interface StrategyProgress {
  /** topic id -> when you last opened its Learn page */
  read: Record<string, number>;
  drills: Record<string, DrillStats>;
  /** Position ids practised lately, newest last (so a round doesn't repeat them). */
  seen: string[];
}

const KEY = 'cc.strategy';
export const RECENT = 10;

export function strategyProgress(): StrategyProgress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { read: p.read ?? {}, drills: p.drills ?? {}, seen: p.seen ?? [] };
  } catch {
    return { read: {}, drills: {}, seen: [] };
  }
}

function save(p: StrategyProgress) {
  localStorage.setItem(KEY, JSON.stringify(p));
  markDirty();
}

export function markRead(topic: string) {
  const p = strategyProgress();
  p.read[topic] = Date.now();
  save(p);
}

export function recordAnswer(drill: string, positionId: string, solved: boolean) {
  const p = strategyProgress();
  const s = p.drills[drill] ?? { seen: 0, solved: 0, recent: [], ts: 0 };
  s.seen++;
  if (solved) s.solved++;
  s.recent = [...s.recent, solved ? 1 : 0].slice(-RECENT);
  s.ts = Date.now();
  p.drills[drill] = s;
  p.seen = [...p.seen.filter((x) => x !== positionId), positionId].slice(-400);
  save(p);
}

/** A topic's practice: positions answered, and the share spotted completely lately (null: none yet). */
export function topicStats(drills: string[]) {
  const p = strategyProgress();
  const all = drills.map((d) => p.drills[d]).filter((s): s is DrillStats => !!s);
  const seen = all.reduce((n, s) => n + s.seen, 0);
  const recent = all.flatMap((s) => s.recent);
  return { seen, rate: recent.length ? recent.reduce((a, b) => a + b, 0) / recent.length : null, recentCount: recent.length };
}
