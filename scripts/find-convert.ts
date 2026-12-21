// Builds public/convert.json for the Strategy module "Converting an advantage": more positions
// where one side is winning, especially endgames (pushing a passed pawn, bringing the king).
// The pool has few of those, so this follows the engine's best line from each winning pool
// position a few moves on (2, 4, 6 and 8 plies: the same side to move) and analyses the
// positions it reaches. Only the ones that are still a "conversion" position are kept.
//
//   nice -n 19 node --experimental-strip-types scripts/find-convert.ts [depth] [limit] [resume]
//
// Pool positions only (never the user's own games): the repo is public.
// One engine process, so it can run next to the live site. Takes a while: run it in the
// background; with "resume" it goes on after the last pool position it finished.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { Chess } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { uciToMove } from '../src/chesslib.ts';
import { classifyPosition, compactLines, type DrillPosition } from '../src/fastmove.ts';
import { convQuestion, isWinning } from '../src/strategy/convert.ts';
import { nodeTransport } from './node-engine.ts';

const DEPTH = Number(process.argv[2] ?? 14);
const LIMIT = Number(process.argv[3]) || Infinity; // 0 or missing: no limit
const RESUME = process.argv[4] === 'resume';
const OUT = 'public/convert.json';

async function main() {
  const pool = JSON.parse(readFileSync('public/positions.json', 'utf8')) as DrillPosition[];
  const out: DrillPosition[] = RESUME && existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : [];
  const done = new Set(out.map((p) => p.id.split('+')[0]));
  const lastDone = RESUME && out.length ? out[out.length - 1].id.split('+')[0] : null;
  let skipping = !!lastDone;
  const engine = new Engine(nodeTransport());
  await engine.init({ Hash: 32 });
  let looked = 0;
  const t0 = Date.now();
  for (const pos of pool) {
    if (skipping) {
      if (pos.id === lastDone) skipping = false;
      continue;
    }
    if (looked >= LIMIT) break;
    if (done.has(pos.id) || !isWinning(pos)) continue;
    looked++;
    const pv = pos.lines[0].pv;
    const c = new Chess(pos.fen);
    for (let ply = 0; ply < Math.min(pv.length, 8); ply++) {
      const m = uciToMove(c, pv[ply]);
      if (!m) break;
      const n = ply + 1;
      if (n % 2 || c.isGameOver() || c.inCheck()) continue;
      const a = await engine.analyse(c.fen(), { depth: DEPTH, multipv: 2 });
      if (a.lines.length < 2) continue;
      const last = { from: m.from, to: m.to, san: m.san };
      const lines = compactLines(a.lines);
      const kind = classifyPosition(c.fen(), last, lines)?.kind ?? 'quiet';
      const next: DrillPosition = {
        id: `${pos.id}+${n}`,
        fen: c.fen(),
        last,
        source: { type: 'pool' },
        kind,
        lines,
        later: n / 2,
      };
      if (!isWinning(next)) break; // the advantage is gone or turned into mate: stop following
      if (convQuestion(next, ['keep', 'safe', 'trade', 'passer', 'king'])) out.push(next);
    }
    if (looked % 20 === 0) {
      console.log(`${looked} positions, ${out.length} kept, ${Math.round((Date.now() - t0) / 1000)} s`);
      writeFileSync(OUT, JSON.stringify(out));
    }
  }
  writeFileSync(OUT, JSON.stringify(out));
  console.log(`done: ${looked} positions, ${out.length} kept`);
  engine.terminate?.();
}

main();
