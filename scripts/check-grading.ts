// Sanity check for the move judge: for sample positions of each kind, grade the engine's
// move and a careless alternative, and print the verdicts for a human to read.
//   node --experimental-strip-types scripts/check-grading.ts [count]
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { Chess, type Move } from 'chess.js';
import { Engine, type UciTransport } from '../src/engine.ts';
import { gradeMove, type AfterAnalysis, type DrillPosition } from '../src/fastmove.ts';
import { squareSafety } from '../src/chesslib.ts';

const require = createRequire(import.meta.url);
function nodeTransport(): UciTransport {
  const listeners: ((l: string) => void)[] = [];
  const child = spawn(process.execPath, [require('stockfish').findEngine('lite-single')], { stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '';
  child.stdout.on('data', (d: Buffer) => {
    buf += d.toString();
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line) listeners.forEach((cb) => cb(line));
    }
  });
  return { post: (c) => child.stdin.write(c + '\n'), onLine: (cb) => listeners.push(cb), terminate: () => child.kill() };
}

const N = Number(process.argv[2] ?? 3);
const pool: DrillPosition[] = JSON.parse(readFileSync(new URL('../public/positions.json', import.meta.url), 'utf8'));
const engine = new Engine(nodeTransport());
await engine.init();

async function after(m: Move): Promise<AfterAnalysis> {
  const c = new Chess(m.after);
  if (c.isCheckmate()) return { score: null, pv: [], mated: true, stalemate: false };
  if (c.isDraw()) return { score: null, pv: [], mated: false, stalemate: true };
  const a = await engine.analyse(m.after, { depth: 12 });
  return { score: a.lines[0].score, pv: a.lines[0].pv, mated: false, stalemate: false };
}

for (const kind of ['opportunity', 'threat', 'quiet'] as const) {
  for (const pos of pool.filter((p) => p.kind === kind).slice(0, N)) {
    console.log(`\n### ${kind}${pos.theme ? '/' + pos.theme : ''}  ${pos.fen}  (they played ${pos.last?.san})`);
    const c = new Chess(pos.fen);
    const moves = c.moves({ verbose: true });
    const best = moves.find((m) => m.lan === pos.lines[0].uci)!;
    // A "careless" move: a piece move to a square where it can be taken, else any non-best move.
    const careless = moves.find((m) => m.lan !== best.lan && m.piece !== 'p' && !squareSafety(pos.fen, m).safe) ?? moves.find((m) => m.lan !== best.lan)!;
    for (const m of [best, careless]) {
      const v = gradeMove(pos, m, await after(m));
      console.log(`  ${m.san.padEnd(7)} → ${v.outcome.toUpperCase()} [${v.categories.join(', ')}] loss ${v.loss.toFixed(0)}  "${v.headline}"`);
      for (const d of v.details) console.log(`      ${d}`);
    }
  }
}
engine.terminate();
process.exit(0);
