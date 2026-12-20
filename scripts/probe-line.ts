// Quick look at opening lines with Stockfish: for each move, the eval (White's view),
// the engine's best move and how much the played move gives away.
//   node --experimental-strip-types scripts/probe-line.ts "e4 e5 Nf3 ..." ["..."]
import { Chess } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { winPct } from '../src/chesslib.ts';
import { nodeTransport } from './node-engine.ts';

const DEPTH = Number(process.env.DEPTH ?? 16);
const engine = new Engine(nodeTransport());
await engine.init({ Hash: 64 });

const white = (fen: string, s: { cp?: number; mate?: number }) => {
  const sign = fen.split(' ')[1] === 'w' ? 1 : -1;
  return s.mate !== undefined ? { mate: sign * s.mate } : { cp: sign * (s.cp ?? 0) };
};
const fmt = (s: { cp?: number; mate?: number }) => (s.mate !== undefined ? `#${s.mate}` : ((s.cp! >= 0 ? '+' : '') + (s.cp! / 100).toFixed(2)));

for (const arg of process.argv.slice(2)) {
  const chess = new Chess();
  console.log('\n== ' + arg);
  for (const san of arg.split(/\s+/)) {
    const before = chess.fen();
    const a = await engine.analyse(before, { depth: DEPTH });
    const best = a.lines[0];
    const bestSan = new Chess(before).move(best.pv[0])?.san ?? best.pv[0];
    let m;
    try {
      m = chess.move(san);
    } catch {
      console.log(`  ILLEGAL: ${san}`);
      break;
    }
    const after = chess.fen();
    const b = chess.isCheckmate() ? null : await engine.analyse(after, { depth: DEPTH });
    const loss = b ? winPct(best.score) - (100 - winPct(b.lines[0].score)) : 0;
    const ply = chess.history().length;
    const num = Math.ceil(ply / 2) + (ply % 2 ? '.' : '...');
    const evalAfter = b ? fmt(white(after, b.lines[0].score)) : 'mate';
    console.log(`  ${num.padEnd(5)}${m.san.padEnd(7)} eval ${evalAfter.padEnd(7)} best ${bestSan.padEnd(6)} loss ${loss.toFixed(1)}${loss >= 8 ? '  <<<' : ''}`);
  }
}
engine.terminate();
