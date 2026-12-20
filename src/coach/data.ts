// The coach's files from the server (/api/coach): game reviews, the strengths-and-weaknesses
// profile, and the answers to your notes. Written by Claude in the chat; the app only reads them.
import type { CoachData } from './types.ts';

const URL_COACH = import.meta.env.BASE_URL + 'api/coach';
const EMPTY: CoachData = { games: [], profile: null, noteReviews: {} };
let cache: CoachData | null = null;
let inflight: Promise<CoachData> | null = null;

/** What we have so far, without waiting (null before the first answer). */
export function coachCached(): CoachData | null {
  return cache;
}

/** Fetch a fresh copy (one request at a time); falls back to the last copy when offline. */
export function loadCoach(): Promise<CoachData> {
  inflight ??= fetch(URL_COACH, { cache: 'no-store' })
    .then(async (r) => (r.ok ? ({ ...EMPTY, ...((await r.json()) as Partial<CoachData>) } as CoachData) : (cache ?? EMPTY)))
    .catch(() => cache ?? EMPTY)
    .then((d) => {
      cache = d;
      inflight = null;
      return d;
    });
  return inflight;
}
