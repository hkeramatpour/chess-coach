// Chooses which positions go into a session.
import type { DrillPosition, PositionKind } from './fastmove.ts';
import { looksNatural } from './chesslib.ts';
import { playedBest } from './mygames.ts';
import { store } from './store.ts';

let poolCache: DrillPosition[] | null = null;

let poolLoading: Promise<DrillPosition[]> | null = null;

/** The practice positions, downloaded once. Rejects if the download fails, so it can be retried. */
export function loadPool(): Promise<DrillPosition[]> {
  if (poolCache) return Promise.resolve(poolCache);
  poolLoading ??= (async () => {
    const res = await fetch(import.meta.env.BASE_URL + 'positions.json');
    if (!res.ok) throw new Error(`positions.json: HTTP ${res.status}`);
    poolCache = ((await res.json()) as DrillPosition[]).filter((p) => looksNatural(p.fen));
    return poolCache;
  })().finally(() => {
    poolLoading = null;
  });
  return poolLoading;
}

/** The positions if they have already been downloaded, without waiting. */
export function poolIfLoaded(): DrillPosition[] | null {
  return poolCache;
}

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

export interface QueuedItem {
  pos: DrillPosition;
  review: boolean;
}

/**
 * A session mixes: positions due for review, moments from your own games
 * (especially ones you got wrong in the game), and fresh positions, with the
 * three kinds (chance / threat / quiet) in roughly equal shares.
 */
export function buildSession(pool: DrillPosition[], n: number): QueuedItem[] {
  const now = Date.now();
  const seen = store.seen();
  const recentlySeen = (id: string) => (seen[id] ?? 0) > now - 21 * 24 * 3600 * 1000;
  const picked = new Map<string, QueuedItem>();

  const due = Object.values(store.reviews())
    .filter((r) => r.due <= now)
    .sort((a, b) => a.due - b.due)
    .slice(0, Math.ceil(n * 0.3));
  for (const r of due) picked.set(r.pos.id, { pos: r.pos, review: true });

  const mine = store.myGames().positions.filter((p) => !recentlySeen(p.id) && !picked.has(p.id));
  const mistakesInGame = shuffle(mine.filter((p) => p.kind !== 'quiet' && !playedBest(p)));
  const otherMine = shuffle(mine.filter((p) => !mistakesInGame.includes(p)));
  const mineQuota = Math.ceil(n * 0.3);
  for (const p of [...mistakesInGame, ...otherMine].slice(0, mineQuota)) picked.set(p.id, { pos: p, review: false });

  // Fill the rest from the pool, balancing kinds.
  const counts: Record<PositionKind, number> = { opportunity: 0, threat: 0, quiet: 0 };
  for (const it of picked.values()) counts[it.pos.kind]++;
  const fresh = shuffle(pool.filter((p) => !picked.has(p.id) && !recentlySeen(p.id)));
  const stale = shuffle(pool.filter((p) => !picked.has(p.id) && recentlySeen(p.id)));
  const byKind = (k: PositionKind) => [...fresh.filter((p) => p.kind === k), ...stale.filter((p) => p.kind === k)];
  const queues: Record<PositionKind, DrillPosition[]> = {
    opportunity: byKind('opportunity'),
    threat: byKind('threat'),
    quiet: byKind('quiet'),
  };
  while (picked.size < n) {
    const kinds = (Object.keys(counts) as PositionKind[]).filter((k) => queues[k].length > 0);
    if (kinds.length === 0) break;
    kinds.sort((a, b) => counts[a] - counts[b]);
    const p = queues[kinds[0]].shift()!;
    if (picked.has(p.id)) continue;
    picked.set(p.id, { pos: p, review: false });
    counts[p.kind]++;
  }
  return shuffle([...picked.values()]);
}

export function poolStats(pool: DrillPosition[]) {
  const seen = store.seen();
  const unseen = pool.filter((p) => !seen[p.id]).length;
  return { total: pool.length, unseen };
}
