// Builds public/threats.json for the Strategy module "What does my opponent want?": for each
// quiet pool position, what the opponent would play if it were their move (a "null move"), and
// how much that would gain them. Only positions where it gains them a lot are kept: there,
// spotting their idea and stopping it is the whole point of the position.
//
//   nice -n 19 node --experimental-strip-types scripts/find-threats.ts [depth] [limit] [resume]
//
// With "resume", it keeps the records already in public/threats.json and carries on after the
// last position kept there (for a run that was stopped half-way).
//
// One engine process, so it can run next to the live site. Takes a while: run it in the background.
import { readFileSync, writeFileSync } from 'node:fs';
import { Engine } from '../src/engine.ts';
import { flipTurn, winPct } from '../src/chesslib.ts';
import type { DrillPosition } from '../src/fastmove.ts';
import { nodeTransport } from './node-engine.ts';

const DEPTH = Number(process.argv[2] ?? 14);
const LIMIT = Number(process.argv[3]) || Infinity; // 0 or missing: no limit
/** Winning chances (0-100) a free move must gain them for the position to be kept. */
const MIN_GAIN = 12;
const RESUME = process.argv[4] === 'resume';

export interface ThreatRecord {
  /** The pool position's id. */
  id: string;
  /** Their best moves if it were their turn, best first: the move, its line, their winning chances. */
  lines: { uci: string; pv: string[]; wp: number }[];
  /** How much their best free move gains them against the real position (winning chances, 0-100). */
  gain: number;
}

async function main() {
  const pool = JSON.parse(readFileSync('public/positions.json', 'utf8')) as DrillPosition[];
  const engine = new Engine(nodeTransport());
  await engine.init({ Hash: 32 });
  const out: ThreatRecord[] = RESUME ? (JSON.parse(readFileSync('public/threats.json', 'utf8')) as ThreatRecord[]) : [];
  // Positions up to the last one kept were looked at already.
  let skipUntil = RESUME && out.length ? out[out.length - 1].id : null;
  let looked = 0;
  const t0 = Date.now();
  for (const pos of pool) {
    if (looked >= LIMIT) break;
    const top = pos.lines[0];
    if (pos.kind !== 'quiet' || !top || top.score.mate !== undefined) continue;
    if (skipUntil) {
      if (pos.id === skipUntil) skipUntil = null;
      continue;
    }
    const flipped = flipTurn(pos.fen);
    if (!flipped) continue;
    looked++;
    const a = await engine.analyse(flipped, { depth: DEPTH, multipv: 3 });
    const lines = a.lines.filter((l) => l.pv.length).map((l) => ({ uci: l.pv[0], pv: l.pv.slice(0, 8), wp: Math.round(winPct(l.score) * 10) / 10 }));
    if (!lines.length) continue;
    // Our winning chances in the real position are winPct(top.score); theirs are 100 minus that.
    const gain = Math.round((lines[0].wp - (100 - winPct(top.score))) * 10) / 10;
    if (gain >= MIN_GAIN) out.push({ id: pos.id, lines, gain });
    if (looked % 100 === 0) {
      console.log(`${looked} positions, ${out.length} kept, ${Math.round((Date.now() - t0) / 1000)} s`);
      writeFileSync('public/threats.json', JSON.stringify(out));
    }
  }
  writeFileSync('public/threats.json', JSON.stringify(out));
  console.log(`done: ${looked} positions, ${out.length} kept`);
  engine.terminate();
  process.exit(0);
}

main();
