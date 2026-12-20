// Your path: stages with clear pass marks, measured on your most recent answers.
// Passing a stage is permanent; the bars always show your current form.
import type { Attempt } from './store.ts';
import { markDirty } from './sync.ts';

export const DESTINATION =
  'Play a 10-minute game where you never leave a piece hanging, take everything they give you, and still have time on your clock.';

export interface StageStatus {
  id: string;
  title: string;
  goal: string; // the pass mark in words
  why: string;
  value: number | null; // current form, 0-100 (null: not enough data yet)
  target: number;
  sample: number; // answers counted
  needed: number; // answers needed before it can be judged
  passed: boolean; // passed now or at some point before
  locked: boolean;
  extra?: string;
}

const MILESTONES_KEY = 'cc.milestones';

export function passedMilestones(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(MILESTONES_KEY) ?? '{}');
  } catch {
    return {};
  }
}

const pct = (xs: Attempt[]) => (xs.length ? (100 * xs.filter((a) => a.outcome !== 'miss').length) / xs.length : 0);
const median = (xs: number[]) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

/** Compute every stage. Returns the stages plus the ids that were passed just now. */
export function evaluatePath(all: Attempt[]): { stages: StageStatus[]; newlyPassed: string[] } {
  const fresh = all.filter((a) => !a.review);
  const done = passedMilestones();

  const safety = fresh.filter((a) => a.kind !== 'opportunity').slice(-60);
  const chances = fresh.filter((a) => a.kind === 'opportunity').slice(-40);
  const fast = fresh.filter((a) => a.clock > 0 && a.clock <= 10).slice(-50);

  const s1: StageStatus = {
    id: 'safe',
    title: "1. Don't give pieces away",
    goal: '85% safe moves in threat and quiet positions (last 60)',
    why: 'Most of your games were decided by a piece left where it could be taken.',
    value: safety.length >= 40 ? pct(safety) : null,
    target: 85,
    sample: safety.length,
    needed: 40,
    passed: false,
    locked: false,
  };
  s1.passed = Boolean(done.safe) || (s1.value !== null && s1.value >= s1.target);

  const s2: StageStatus = {
    id: 'chances',
    title: '2. Take what they give',
    goal: 'Find 75% of free pieces and mates (last 40)',
    why: 'You missed a mate in 1 twice in one game, and free pieces in others.',
    value: chances.length >= 25 ? pct(chances) : null,
    target: 75,
    sample: chances.length,
    needed: 25,
    passed: false,
    locked: false,
  };
  s2.passed = Boolean(done.chances) || (s2.value !== null && s2.value >= s2.target);

  const fastPct = fast.length >= 40 ? pct(fast) : null;
  const fastMedian = median(fast.map((a) => a.ms));
  const overTime = fast.length ? (100 * fast.filter((a) => a.overTime).length) / fast.length : 0;
  const s3: StageStatus = {
    id: 'speed',
    title: '3. At game speed',
    goal: 'With a 10-second clock: 80% overall, a typical move in 8 seconds or less, rarely over time (last 50)',
    why: 'Three of your four losses were on time. Seeing fast matters as much as seeing right.',
    value: fastPct,
    target: 80,
    sample: fast.length,
    needed: 40,
    passed: false,
    locked: !(s1.passed && s2.passed),
    extra: fast.length ? `typical move ${(fastMedian / 1000).toFixed(1)}s · over time ${Math.round(overTime)}%` : undefined,
  };
  s3.passed =
    Boolean(done.speed) || (!s3.locked && fastPct !== null && fastPct >= 80 && fastMedian <= 8000 && overTime <= 10);

  const s4: StageStatus = {
    id: 'next',
    title: '4. Next exercise: weaknesses, theirs and yours',
    goal: 'Find the weak spots on both sides, then attack theirs or protect yours. Unlocks after stages 1–3; we design it together from your results.',
    why: 'Positional play and planning, built on the board vision from stages 1–3.',
    value: null,
    target: 100,
    sample: 0,
    needed: 0,
    passed: false,
    locked: !s3.passed,
  };

  const stages = [s1, s2, s3, s4];
  const newlyPassed: string[] = [];
  for (const s of [s1, s2, s3]) {
    if (s.passed && !done[s.id]) {
      done[s.id] = Date.now();
      newlyPassed.push(s.id);
    }
  }
  if (newlyPassed.length) {
    localStorage.setItem(MILESTONES_KEY, JSON.stringify(done));
    markDirty();
  }
  return { stages, newlyPassed };
}
