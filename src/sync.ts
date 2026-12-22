// Keeps a copy of your progress on the server. The browser's storage belongs to one
// address, and the tunnel address can change; with this, a new address (or another
// device) picks up where you left off. Last write wins.
const KEYS = ['cc.attempts', 'cc.reviews', 'cc.sessions', 'cc.settings', 'cc.seen', 'cc.mygames', 'cc.milestones', 'cc.openings', 'cc.notes', 'cc.strategy', 'cc.pasted', 'cc.play'];
const SYNCED_AT = 'cc.syncedAt';
const URL_STATE = import.meta.env.BASE_URL + 'api/state';

let timer = 0;
let localChanged = false; // something was saved here since the page opened
let pullSettled = false; // no upload until we know what the server has
let pushWaiting = false;

/**
 * On startup: take the server copy if it is newer than what this browser last synced.
 * Resolves true if the server copy replaced the local one. The app doesn't wait for this
 * on a slow connection, so a late answer never overwrites answers given in the meantime.
 */
export async function pullState(): Promise<boolean> {
  try {
    const res = await fetch(URL_STATE, { cache: 'no-store' });
    if (res.status !== 200) {
      if (res.status === 204 && KEYS.some((k) => localStorage.getItem(k))) markDirty(); // first upload
      return false;
    }
    const remote = (await res.json()) as { savedAt: number; data: Record<string, string | null> };
    const local = Number(localStorage.getItem(SYNCED_AT) ?? 0);
    if (remote.savedAt > local) {
      if (localChanged) {
        // Answers given here while the server copy was on its way: keep both.
        for (const k of KEYS) {
          const v = merge(k, remote.data[k] ?? null, localStorage.getItem(k));
          if (v === null) localStorage.removeItem(k);
          else localStorage.setItem(k, v);
        }
        markDirty();
        return true;
      }
      for (const k of KEYS) {
        const v = remote.data[k];
        if (v === null || v === undefined) localStorage.removeItem(k);
        else localStorage.setItem(k, v);
      }
      localStorage.setItem(SYNCED_AT, String(remote.savedAt));
      return true;
    } else if (remote.savedAt < local || KEYS.some((k) => localStorage.getItem(k) !== (remote.data[k] ?? null))) {
      markDirty();
    }
  } catch {
    // offline: keep working locally and upload later
  } finally {
    pullSettled = true;
    if (pushWaiting) void push();
  }
  return false;
}

/** Combine the server's and this browser's copy of one key. */
function merge(key: string, remote: string | null, local: string | null): string | null {
  if (remote === null || local === null) return local ?? remote;
  try {
    const r = JSON.parse(remote);
    const l = JSON.parse(local);
    if (Array.isArray(r) && Array.isArray(l)) {
      // attempts, sessions: everything from both, once, in time order
      const byKey = new Map<string, { ts?: number }>();
      for (const e of [...r, ...l]) byKey.set(`${e?.id}|${e?.ts}`, e);
      return JSON.stringify([...byKey.values()].sort((a, b) => (a.ts ?? 0) - (b.ts ?? 0)));
    }
    if (key === 'cc.settings' || key === 'cc.mygames') return local;
    if (key === 'cc.play' && r && l) {
      // games against the engine: every finished game from both copies
      const hist = new Map<string, { date: number }>();
      for (const e of [...(r.history ?? []), ...(l.history ?? [])]) hist.set(e.id, e);
      return JSON.stringify({ ...r, ...l, history: [...hist.values()].sort((a, b) => b.date - a.date) });
    }
    if (r && l && typeof r === 'object' && typeof l === 'object') return JSON.stringify({ ...r, ...l });
  } catch {
    // unreadable: fall through
  }
  return local;
}

/** Something changed: upload a fresh copy shortly. */
export function markDirty() {
  localChanged = true;
  window.clearTimeout(timer);
  timer = window.setTimeout(push, 1500);
}

async function push() {
  if (!pullSettled) {
    pushWaiting = true;
    return;
  }
  pushWaiting = false;
  const savedAt = Date.now();
  const data: Record<string, string | null> = {};
  for (const k of KEYS) data[k] = localStorage.getItem(k);
  try {
    const res = await fetch(URL_STATE, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ savedAt, data }),
      keepalive: savedAt > 0 && JSON.stringify(data).length < 60000,
    });
    if (res.ok) localStorage.setItem(SYNCED_AT, String(savedAt));
  } catch {
    // try again on the next change or when back online
  }
}

window.addEventListener('online', () => markDirty());
