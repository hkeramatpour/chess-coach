// Fetch a player's chess.com games and let Stockfish go through every move. The output is the
// skeleton of a game review (src/coach/types.ts) with the engine's numbers filled in and the
// words left empty, plus the engine lines a reviewer needs to write them.
//   node --experimental-strip-types scripts/analyse-games.ts <username> [outDir] [--depth N] [--only id1,id2]
// Writes <outDir>/<gameId>.json (default data/coach/raw) and a readable <gameId>.txt next to it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Chess } from 'chess.js';
import { Engine, type Score } from '../src/engine.ts';
import { winPct } from '../src/chesslib.ts';
import type { GameMove, GameReview, MoveMark, WhiteScore } from '../src/coach/types.ts';
import { nodeTransport } from './node-engine.ts';

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args.splice(i, 2)[1] : undefined;
};
const DEPTH = Number(flag('--depth') ?? 18);
const only = flag('--only')?.split(',');
const [user, outDir = 'data/coach/raw'] = args;
if (!user) throw new Error('usage: analyse-games.ts <username> [outDir]');
const UA = { headers: { 'user-agent': 'chess-coach (personal training app)' } };

interface CcGame {
  url: string;
  pgn: string;
  time_control: string;
  time_class: string;
  rules: string;
  end_time: number;
  white: { username: string; rating: number; result: string };
  black: { username: string; rating: number; result: string };
}

const archives = ((await (await fetch(`https://api.chess.com/pub/player/${user.toLowerCase()}/games/archives`, UA)).json()) as { archives: string[] }).archives;
const games: CcGame[] = [];
for (const a of archives) games.push(...((await (await fetch(a, UA)).json()) as { games: CcGame[] }).games);

const engine = new Engine(nodeTransport());
await engine.init({ Hash: 128 });
mkdirSync(outDir, { recursive: true });

const flip = (s: Score): Score => (s.mate !== undefined ? { mate: -s.mate } : { cp: -s.cp });
const forWhite = (s: Score, whiteToMove: boolean): WhiteScore => (whiteToMove ? s : flip(s)) as WhiteScore;
const fmt = (s: WhiteScore) => (s.mate !== undefined ? `#${s.mate}` : (s.cp / 100).toFixed(2));
const howOf: Record<string, string> = {
  checkmated: 'by checkmate',
  resigned: 'by resignation',
  timeout: 'on time',
  stalemate: 'by stalemate',
  agreed: 'by agreement',
  repetition: 'by repetition',
  insufficient: 'insufficient material',
  timevsinsufficient: 'on time vs insufficient material',
  '50move': 'by the 50-move rule',
};

function sanLine(fen: string, pv: string[], n = 8): string {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const u of pv.slice(0, n)) {
    try {
      out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san);
    } catch {
      break;
    }
  }
  return out.join(' ');
}

for (const g of games.filter((g) => g.rules === 'chess')) {
  const id = g.url.split('/').pop()!;
  if (only && !only.includes(id)) continue;
  const me = g.white.username.toLowerCase() === user.toLowerCase() ? 'white' : 'black';
  const mine = g[me];
  const theirs = g[me === 'white' ? 'black' : 'white'];
  const result = mine.result === 'win' ? 'win' : ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient'].includes(mine.result) ? 'draw' : 'loss';
  const how =
    (result === 'win' ? theirs.result : mine.result) === 'abandoned'
      ? result === 'win' ? 'when your opponent left' : 'by leaving the game'
      : (howOf[result === 'win' ? theirs.result : mine.result] ?? (result === 'win' ? theirs.result : mine.result));

  const c = new Chess();
  c.loadPgn(g.pgn);
  const clocks = [...g.pgn.matchAll(/\[%clk (\d+):(\d+):(\d+(?:\.\d+)?)\]/g)].map((m) => Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]));
  const history = c.history({ verbose: true });
  const [base, inc] = g.time_control.split('+').map(Number);
  const opening = /\[ECOUrl "[^"]*\/openings\/([^"]+)"\]/.exec(g.pgn)?.[1]?.replace(/-/g, ' ') ?? '';

  const moves: (GameMove & { engine: { bestLine: string; replyLine: string; evalBefore: string } })[] = [];
  const text: string[] = [];
  for (let i = 0; i < history.length; i++) {
    const m = history[i];
    const whiteMoved = m.color === 'w';
    const before = await engine.analyse(m.before, { depth: DEPTH });
    const after = new Chess(m.after);
    const end = after.isGameOver();
    const afterA = end ? null : await engine.analyse(m.after, { depth: DEPTH });
    const bestUci = before.lines[0].pv[0];
    const scoreBefore = before.lines[0].score; // mover's view
    const scoreAfter: Score = after.isCheckmate() ? { mate: 0 } : end ? { cp: 0 } : flip(afterA!.lines[0].score); // mover's view
    const lossRaw = after.isCheckmate() ? 0 : Math.max(0, winPct(scoreBefore) - winPct(scoreAfter));
    const loss = Math.round(lossRaw * 10) / 10;
    const uci = m.from + m.to + (m.promotion ?? '');
    const evalW: WhiteScore = after.isCheckmate() ? { mate: whiteMoved ? 1 : -1 } : forWhite(scoreAfter, whiteMoved);
    const mark: MoveMark | undefined = loss >= 20 ? 'blunder' : loss >= 10 ? 'mistake' : loss >= 5 ? 'inaccuracy' : undefined;
    const clock = clocks[i];
    const prevOwn = i >= 2 ? clocks[i - 2] : base;
    const spent = clock !== undefined && prevOwn !== undefined ? Math.max(0, Math.round((prevOwn - clock + (inc || 0)) * 10) / 10) : undefined;
    const bestSan = sanLine(m.before, [bestUci], 1);
    moves.push({
      ply: i + 1,
      san: m.san,
      uci,
      clock,
      spent,
      eval: evalW,
      best: bestUci !== uci ? { san: bestSan, uci: bestUci } : undefined,
      loss,
      mark,
      comment: '',
      ...(m.color !== me[0] ? { thinking: '' } : {}),
      engine: {
        evalBefore: fmt(forWhite(scoreBefore, whiteMoved)),
        bestLine: sanLine(m.before, before.lines[0].pv),
        replyLine: afterA ? sanLine(m.after, afterA.lines[0].pv) : '',
      },
    });
    const num = `${Math.ceil((i + 1) / 2)}${whiteMoved ? '.' : '...'}`;
    text.push(
      `${String(i + 1).padStart(3)} ${(num + m.san).padEnd(14)} ${m.color === me[0] ? 'ME ' : 'OPP'} eval ${fmt(evalW).padStart(6)} loss ${loss.toFixed(1).padStart(5)}% ${mark ?? ''}`.padEnd(70) +
        ` clk ${clock?.toFixed(0) ?? '?'}s spent ${spent ?? '?'}s | best: ${bestUci !== uci ? bestSan : '='} [${sanLine(m.before, before.lines[0].pv)}] | reply: [${afterA ? sanLine(m.after, afterA.lines[0].pv) : 'game over'}]`,
    );
    process.stdout.write('.');
  }
  const review: GameReview & { pgn: string } = {
    id,
    url: g.url,
    date: new Date(g.end_time * 1000).toISOString().slice(0, 10),
    timeControl: `${base / 60} min${inc ? ` + ${inc}` : ''}`,
    me,
    white: { name: g.white.username, rating: g.white.rating },
    black: { name: g.black.username, rating: g.black.rating },
    result,
    how,
    opening,
    headline: '',
    story: [],
    strengths: [],
    weaknesses: [],
    lessons: [],
    moves,
    pgn: g.pgn,
  };
  writeFileSync(join(outDir, `${id}.json`), JSON.stringify(review, null, 1));
  writeFileSync(
    join(outDir, `${id}.txt`),
    `${review.white.name} (${review.white.rating}) – ${review.black.name} (${review.black.rating}), ${review.date}, ${review.timeControl}\n` +
      `I am ${me}. Result for me: ${result} ${how}. Opening: ${opening}\nEngine depth ${DEPTH}. eval = after the move, White's view. loss = winning chances the mover gave away.\n\n` +
      text.join('\n') +
      '\n',
  );
  console.log(` ${id}: ${moves.length} plies`);
}
engine.terminate();
