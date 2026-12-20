// Everything is kept in this browser's localStorage, with a copy on the server (sync.ts).
import { markDirty } from './sync.ts';
import type { Category, DrillPosition, PositionKind, Theme } from './fastmove.ts';

export interface Attempt {
  id: string;
  ts: number;
  session: string;
  kind: PositionKind;
  theme?: Theme;
  outcome: 'good' | 'ok' | 'miss';
  category: Category;
  tags: string[];
  ms: number;
  overTime: boolean;
  clock: number; // seconds allowed per move (0 = no clock)
  fromMyGame: boolean;
  review: boolean;
}

export interface ReviewEntry {
  pos: DrillPosition;
  due: number;
  streak: number; // correct answers in a row since the last miss
  misses: number;
}

export interface SessionRecord {
  id: string;
  ts: number;
  n: number;
  good: number;
  ok: number;
  miss: number;
  medianMs: number;
}

export interface Settings {
  seconds: number; // 0 = no clock
  sessionLength: number;
  username: string;
}

export interface MyGames {
  username: string;
  importedGames: string[]; // game URLs already turned into positions
  pending: Omit<DrillPosition, 'kind' | 'theme' | 'lines'>[]; // waiting for engine analysis
  positions: DrillPosition[]; // analysed and usable
  checked: number; // analysed so far (including positions that were not usable)
}

const KEY = {
  attempts: 'cc.attempts',
  reviews: 'cc.reviews',
  sessions: 'cc.sessions',
  settings: 'cc.settings',
  seen: 'cc.seen',
  mygames: 'cc.mygames',
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  markDirty();
}

export const store = {
  settings(): Settings {
    return { seconds: 15, sessionLength: 20, username: '', ...load<Partial<Settings>>(KEY.settings, {}) };
  },
  saveSettings(s: Settings) {
    save(KEY.settings, s);
  },

  attempts(): Attempt[] {
    return load<Attempt[]>(KEY.attempts, []);
  },
  addAttempt(a: Attempt) {
    const all = this.attempts();
    all.push(a);
    save(KEY.attempts, all.slice(-5000));
  },

  sessions(): SessionRecord[] {
    return load<SessionRecord[]>(KEY.sessions, []);
  },
  addSession(s: SessionRecord) {
    const all = this.sessions();
    all.push(s);
    save(KEY.sessions, all.slice(-500));
  },

  /** Positions answered recently, id -> last time seen. */
  seen(): Record<string, number> {
    return load<Record<string, number>>(KEY.seen, {});
  },
  markSeen(id: string) {
    const s = this.seen();
    s[id] = Date.now();
    save(KEY.seen, s);
  },

  reviews(): Record<string, ReviewEntry> {
    return load<Record<string, ReviewEntry>>(KEY.reviews, {});
  },
  /** Spaced review: a miss comes back tomorrow; each later success pushes it further out. */
  recordReview(pos: DrillPosition, correct: boolean) {
    const all = this.reviews();
    const day = 24 * 3600 * 1000;
    const entry = all[pos.id];
    if (!correct) {
      all[pos.id] = { pos, due: Date.now() + day * 0.9, streak: 0, misses: (entry?.misses ?? 0) + 1 };
    } else if (entry) {
      const streak = entry.streak + 1;
      if (streak >= 3) delete all[pos.id];
      else all[pos.id] = { ...entry, streak, due: Date.now() + day * [0, 3, 7][streak] };
    }
    save(KEY.reviews, all);
  },

  myGames(): MyGames {
    return load<MyGames>(KEY.mygames, { username: '', importedGames: [], pending: [], positions: [], checked: 0 });
  },
  saveMyGames(m: MyGames) {
    save(KEY.mygames, m);
  },

  resetProgress() {
    for (const k of [KEY.attempts, KEY.reviews, KEY.sessions, KEY.seen, 'cc.milestones']) localStorage.removeItem(k);
    markDirty();
  },
};
