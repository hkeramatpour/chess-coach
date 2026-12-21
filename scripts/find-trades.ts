// Builds public/trades.json for the Strategy module "Good and bad trades": in the quiet pool
// positions, every capture that is a clean trade (a piece for a piece of the same kind, taken
// back at once), with the engine's verdict on it.
//
//   nice -n 19 node --experimental-strip-types scripts/find-trades.ts [depth] [limit] [minCp] [maxCp]
//
// minCp/maxCp pick positions by the engine's score (default 0-400: roughly level). A second run
// with 400 900 adds positions where one side is clearly ahead (for "ahead? trade pieces"): runs
// with a minCp above 0 add to the file instead of replacing it.
//
// One engine process, so it can run next to the live site. Takes a while: run it in the background.
import { readFileSync, writeFileSync } from 'node:fs';
import { Chess, type Move, type PieceSymbol } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { winPct } from '../src/chesslib.ts';
import type { DrillPosition } from '../src/fastmove.ts';
import { nodeTransport } from './node-engine.ts';

const DEPTH = Number(process.argv[2] ?? 13);
const LIMIT = Number(process.argv[3]) || Infinity; // 0 or missing: no limit
const MIN_CP = Number(process.argv[4] ?? 0);
const MAX_CP = Number(process.argv[5] ?? 400);

export interface TradeRecord {
  /** The pool position's id. */
  id: string;
  uci: string;
  san: string;
  /** How much winning chance the trade gives away against the engine's best move (0-100). */
  loss: number;
  /** Their recapture, the engine's reply. */
  recapture: string;
  /** The engine's best move in the position, and its line, when it isn't the trade. */
  best: string;
  bestPv: string[];
}

const CLASS: Record<PieceSymbol, string> = { n: 'minor', b: 'minor', r: 'rook', q: 'queen', p: 'pawn', k: 'king' };

/** Captures of a piece by a piece of the same class, on a square they guard: trade offers you make. */
function candidates(fen: string): Move[] {
  const c = new Chess(fen);
  return (c.moves({ verbose: true }) as Move[]).filter((m) => {
    if (!m.captured || m.piece === 'p' || m.piece === 'k' || m.captured === 'p' || m.promotion) return false;
    if (CLASS[m.piece] !== CLASS[m.captured]) return false;
    const after = new Chess(m.after);
    return after.attackers(m.to, after.turn()).length > 0;
  });
}

async function main() {
  const pool = JSON.parse(readFileSync('public/positions.json', 'utf8')) as DrillPosition[];
  const engine = new Engine(nodeTransport());
  await engine.init({ Hash: 32 });
  const out: TradeRecord[] = MIN_CP > 0 ? (JSON.parse(readFileSync('public/trades.json', 'utf8')) as TradeRecord[]) : [];
  let looked = 0;
  const t0 = Date.now();
  for (const pos of pool) {
    if (looked >= LIMIT) break;
    const top = pos.lines[0];
    if (pos.kind !== 'quiet' || !top || top.score.mate !== undefined || Math.abs(top.score.cp) > MAX_CP || Math.abs(top.score.cp) < MIN_CP) continue;
    if (new Chess(pos.fen).inCheck()) continue;
    const cands = candidates(pos.fen).slice(0, 2);
    if (!cands.length) continue;
    looked++;
    const root = await engine.analyse(pos.fen, { depth: DEPTH });
    const wpBest = winPct(root.lines[0].score);
    for (const m of cands) {
      const a = await engine.analyse(m.after, { depth: DEPTH });
      const reply = a.lines[0]?.pv[0];
      // Not a trade unless they take back on the same square.
      if (!reply || reply.slice(2, 4) !== m.to) continue;
      const loss = Math.max(0, wpBest - (100 - winPct(a.lines[0].score)));
      out.push({
        id: pos.id,
        uci: m.from + m.to,
        san: m.san,
        loss: Math.round(loss * 10) / 10,
        recapture: reply,
        best: root.lines[0].pv[0],
        bestPv: root.lines[0].pv.slice(0, 6),
      });
    }
    if (looked % 50 === 0) {
      console.log(`${looked} positions, ${out.length} trades, ${Math.round((Date.now() - t0) / 1000)} s`);
      writeFileSync('public/trades.json', JSON.stringify(out));
    }
  }
  writeFileSync('public/trades.json', JSON.stringify(out));
  console.log(`done: ${looked} positions, ${out.length} trades`);
  engine.terminate?.();
  process.exit(0);
}

main();
