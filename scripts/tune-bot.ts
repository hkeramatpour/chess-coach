// Calibrates the engine opponent's levels (src/play/bot.ts).
//   node --experimental-strip-types scripts/tune-bot.ts gather <cache.json> [count]   (slow: runs the engine)
//   node --experimental-strip-types scripts/tune-bot.ts tune <cache.json>
// gather: for sample positions from the pool, every legal move's deep score (depth 10) and the
// bot's shallow and careless looks. tune: for each level, the mix (T, careless, shallow) whose
// average loss per move and blunder rate come closest to human players of that rating. The
// targets are rough figures for online rapid players (chess.com scale): average centipawn loss
// per move (scores capped at ±10 pawns) and the share of moves that lose 3 pawns or more.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { Chess } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { nodeTransport } from './node-engine.ts';
import { buildViews, LEVELS, PARAMS, type Level, type MoveView } from '../src/play/bot.ts';

const TARGET: Record<Level, { acpl: number; blunder: number }> = {
  300: { acpl: 160, blunder: 0.15 },
  500: { acpl: 135, blunder: 0.12 },
  800: { acpl: 105, blunder: 0.09 },
  1000: { acpl: 88, blunder: 0.07 },
  1200: { acpl: 74, blunder: 0.055 },
  1400: { acpl: 62, blunder: 0.042 },
  1600: { acpl: 52, blunder: 0.032 },
  1800: { acpl: 43, blunder: 0.023 },
  2000: { acpl: 35, blunder: 0.016 },
  2200: { acpl: 27, blunder: 0.01 },
  2500: { acpl: 18, blunder: 0.005 },
};

type Sample = { fen: string; views: MoveView[] };
const [cmd, cache, countArg] = process.argv.slice(2);

if (cmd === 'gather') {
  const pool = JSON.parse(readFileSync('public/positions.json', 'utf8')) as { fen: string; kind: string }[];
  const n = Number(countArg ?? 300);
  // Mostly quiet positions, like a real game; some with something to see.
  const pick = (kind: string, k: number) => {
    const xs = pool.filter((p) => p.kind === kind);
    return Array.from({ length: k }, (_, i) => xs[Math.floor((i * xs.length) / k)]);
  };
  const sample = [...pick('quiet', Math.round(n * 0.6)), ...pick('threat', Math.round(n * 0.2)), ...pick('opportunity', Math.round(n * 0.2))];
  const out: Sample[] = existsSync(cache) ? JSON.parse(readFileSync(cache, 'utf8')) : [];
  const done = new Set(out.map((s) => s.fen));
  const engine = new Engine(nodeTransport());
  await engine.init({ Hash: 32 });
  const t0 = Date.now();
  for (const p of sample) {
    if (done.has(p.fen)) continue;
    const legal = new Chess(p.fen).moves().length;
    if (legal < 2) continue;
    const shallow = await engine.analyse(p.fen, { depth: 1, multipv: legal });
    const deep = await engine.analyse(p.fen, { depth: 10, multipv: legal });
    out.push({ fen: p.fen, views: buildViews(p.fen, deep.lines, shallow.lines) });
    if (out.length % 10 === 0) {
      writeFileSync(cache, JSON.stringify(out));
      console.log(out.length, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }
  writeFileSync(cache, JSON.stringify(out));
  engine.terminate();
  process.exit(0);
}

// ---------------------------------------------------------------- tune
const samples = (JSON.parse(readFileSync(cache, 'utf8')) as Sample[]).filter((s) => s.views.every((v) => v.deep !== undefined));
const cap = (x: number) => Math.max(-1000, Math.min(1000, x));

/** The softmax the bot uses, as probabilities. */
function probs(vals: number[], T: number): number[] {
  const best = Math.max(...vals);
  const w = vals.map((v) => Math.exp(-Math.min(1200, best - v) / Math.max(1, T)));
  const s = w.reduce((a, b) => a + b, 0);
  return w.map((x) => x / s);
}
/** Expected loss and blunder chance of one way of choosing, over all samples. */
function stats(choose: (s: Sample) => number[]): { loss: number; blunder: number } {
  let loss = 0;
  let bl = 0;
  for (const s of samples) {
    const best = cap(Math.max(...s.views.map((v) => v.deep!)));
    const p = choose(s);
    s.views.forEach((v, i) => {
      const l = Math.max(0, best - cap(v.deep!));
      loss += p[i] * l;
      if (l >= 300) bl += p[i];
    });
  }
  return { loss: loss / samples.length, blunder: bl / samples.length };
}
const careless = stats((s) => probs(s.views.map((v) => v.careless), 25));
const shallow = stats((s) => probs(s.views.map((v) => v.shallow), 25));
/** Deep choice at spread T among the best k moves (0 = all). */
function deepStats(T: number, k: number) {
  return stats((s) => {
    const order = s.views.map((v, i) => [v.deep!, i] as const).sort((a, b) => b[0] - a[0]);
    const keep = new Set(order.slice(0, k || order.length).map((x) => x[1]));
    const p = probs(s.views.map((v, i) => (keep.has(i) ? v.deep! : -1e9)), T);
    return p;
  });
}
console.log(`${samples.length} positions. careless look: loss ${careless.loss.toFixed(0)}, blunders ${(careless.blunder * 100).toFixed(1)}%; shallow look: loss ${shallow.loss.toFixed(0)}, blunders ${(shallow.blunder * 100).toFixed(1)}%`);
for (const T of [5, 10, 20, 30, 45, 60, 90]) {
  const d = deepStats(T, 0);
  console.log(`  deep T=${T}: loss ${d.loss.toFixed(0)}, blunders ${(d.blunder * 100).toFixed(1)}%`);
}

const cacheDeep = new Map<string, { loss: number; blunder: number }>();
const deepAt = (T: number, k: number) => {
  const key = `${T}/${k}`;
  if (!cacheDeep.has(key)) cacheDeep.set(key, deepStats(T, k));
  return cacheDeep.get(key)!;
};
console.log('\nlevel  now: loss blunder%   best fit: T careless shallow -> loss blunder%   (target)');
for (const lv of LEVELS) {
  const t = TARGET[lv];
  const cur = PARAMS[lv];
  const mix = (T: number, c: number, sh: number, k: number) => {
    const d = deepAt(T, k);
    return { loss: c * careless.loss + sh * shallow.loss + (1 - c - sh) * d.loss, blunder: c * careless.blunder + sh * shallow.blunder + (1 - c - sh) * d.blunder };
  };
  const now = mix(cur.T, cur.careless, cur.shallow, cur.multipv);
  // Shallow mistakes are the common kind; careless ones (hanging pieces) fade out faster with rating.
  let best = { err: Infinity, T: 0, c: 0, sh: 0, r: now };
  for (let T = 4; T <= 120; T += lv >= 1800 ? 1 : 3)
    for (let c = 0; c <= 0.5; c += 0.005) {
      const sh = Math.min(0.25, c * 0.8 + 0.01);
      const r = mix(T, c, sh, cur.multipv);
      const err = ((r.loss - t.acpl) / t.acpl) ** 2 + ((r.blunder - t.blunder) / t.blunder) ** 2;
      if (err < best.err) best = { err, T, c, sh, r };
    }
  console.log(
    `${String(lv).padEnd(5)}  ${now.loss.toFixed(0).padStart(4)} ${(now.blunder * 100).toFixed(1).padStart(5)}    ${String(best.T).padStart(4)} ${best.c.toFixed(3)} ${best.sh.toFixed(3)} -> ${best.r.loss.toFixed(0).padStart(4)} ${(best.r.blunder * 100).toFixed(1).padStart(5)}   (${t.acpl}, ${(t.blunder * 100).toFixed(1)})`,
  );
}
