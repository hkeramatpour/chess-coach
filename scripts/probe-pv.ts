// Print the engine's main line (and two alternatives) after a sequence of moves.
//   node --experimental-strip-types scripts/probe-pv.ts "e4 e5 Nf3 ..." ["..."]
import { Chess } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { nodeTransport } from './node-engine.ts';

const DEPTH = Number(process.env.DEPTH ?? 18);
const engine = new Engine(nodeTransport());
await engine.init({ Hash: 64 });
for (const arg of process.argv.slice(2)) {
  const chess = new Chess();
  for (const san of arg.split(/\s+/)) chess.move(san);
  const fen = chess.fen();
  const a = await engine.analyse(fen, { depth: DEPTH, multipv: 3 });
  console.log('\n== ' + arg);
  for (const l of a.lines) {
    const c = new Chess(fen);
    const sans = l.pv.slice(0, 12).map((u) => c.move(u)?.san);
    const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
    const sc = l.score.mate !== undefined ? `#${sign * l.score.mate}` : ((sign * (l.score.cp ?? 0)) / 100).toFixed(2);
    console.log(`  ${sc.padStart(6)}  ${sans.join(' ')}`);
  }
}
engine.terminate();
