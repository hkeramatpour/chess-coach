// Builds public/positions.json: practice positions taken from low-level engine games
// (the kind of positions beginners actually reach), each analysed and sorted into
// opportunity / threat / quiet.
//
//   node --experimental-strip-types scripts/generate-positions.ts [games] [maxPerKind]
//
// Re-running adds new positions to the existing file instead of replacing it.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { Chess } from 'chess.js';
import { Engine, type UciTransport } from '../src/engine.ts';
import { classifyPosition, compactLines, type DrillPosition, type PositionKind } from '../src/fastmove.ts';

const require = createRequire(import.meta.url);
const GAMES = Number(process.argv[2] ?? 160);
const MAX_PER_KIND = Number(process.argv[3] ?? 350);
const PER_GAME = 40; // positions analysed per game

// Each engine runs in its own process (the stockfish module holds one engine per process).
function nodeTransport(): UciTransport {
  const listeners: ((l: string) => void)[] = [];
  const path = require('stockfish').findEngine('lite-single');
  const child = spawn(process.execPath, [path], { stdio: ['pipe', 'pipe', 'inherit'] });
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

const OPENINGS = [
  'e4 e5 Nf3 Nc6 Bc4 Bc5',
  'e4 e5 Nf3 Nc6 Bc4 Nf6',
  'e4 e5 Nf3 Nc6 Bb5 a6',
  'e4 e5 Nf3 d6 d4',
  'e4 e5 Nf3 Nf6 Nc3',
  'e4 e5 d4 exd4 Qxd4',
  'e4 e5 Bc4 Nf6',
  'e4 e5 Qh5 Nc6 Bc4',
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4',
  'e4 c5 Nc3 Nc6',
  'e4 e6 d4 d5 Nc3',
  'e4 c6 d4 d5',
  'e4 d5 exd5 Qxd5 Nc3',
  'e4 Nc6 Nf3',
  'e4 d6 d4 Nf6 Nc3',
  'd4 d5 c4 e6 Nc3 Nf6',
  'd4 d5 Bf4 Nf6 e3',
  'd4 Nf6 c4 g6 Nc3 Bg7',
  'd4 d5 Nf3 Nf6 e3',
  'c4 e5 Nc3 Nf6',
  'Nf3 d5 g3',
  'e4 e5 Nc3 Nf6 f4',
  'e4 g6 d4 Bg7',
  'd4 e5 dxe5 Nc6',
];

// Weak settings so the games contain the loose pieces and missed chances beginners see.
const LEVELS = [
  { skill: 0, depth: 1 },
  { skill: 1, depth: 2 },
  { skill: 3, depth: 3 },
  { skill: 5, depth: 4 },
  { skill: 8, depth: 6 },
];

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

async function main() {
  const player = new Engine(nodeTransport());
  const analyst = new Engine(nodeTransport());
  await player.init({ 'Skill Level': 0 });
  await analyst.init({ Hash: 32 });

  const file = new URL('../public/positions.json', import.meta.url);
  const existing: DrillPosition[] = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : [];
  const out: Record<PositionKind, DrillPosition[]> = { opportunity: [], threat: [], quiet: [] };
  const seen = new Set<string>(existing.map((p) => p.fen.split(' ').slice(0, 4).join(' ')));
  const save = () => {
    const all = [...existing, ...out.opportunity, ...out.threat, ...out.quiet];
    mkdirSync(new URL('../public/', import.meta.url), { recursive: true });
    writeFileSync(file, JSON.stringify(all));
    return all;
  };
  const status = () => Object.entries(out).map(([k, v]) => `${k} ${v.length}`).join(', ');

  // Play a game, then analyse a random sample of its positions; repeat until full.
  let analysed = 0;
  for (let g = 0; g < GAMES; g++) {
    if (Object.values(out).every((l) => l.length >= MAX_PER_KIND)) break;
    const white = pick(LEVELS);
    const black = pick(LEVELS);
    const chess = new Chess();
    const opening = pick(OPENINGS).split(' ');
    const take = 2 + Math.floor(Math.random() * (opening.length - 1));
    for (const san of opening.slice(0, take)) chess.move(san);
    await player.newGame();
    const candidates: { fen: string; last: DrillPosition['last'] }[] = [];
    while (!chess.isGameOver() && chess.history().length < 110) {
      const lvl = chess.turn() === 'w' ? white : black;
      await player.setOptions({ 'Skill Level': lvl.skill });
      const res = await player.analyse(chess.fen(), { depth: lvl.depth });
      if (!res.bestmove) break;
      const m = chess.move({ from: res.bestmove.slice(0, 2), to: res.bestmove.slice(2, 4), promotion: res.bestmove[4] ? 'q' : undefined }); // always promote to a queen
      const ply = chess.history().length;
      if (ply >= 10 && !chess.isGameOver()) candidates.push({ fen: chess.fen(), last: { from: m.from, to: m.to, san: m.san } });
    }
    candidates.sort(() => Math.random() - 0.5);
    for (const c of candidates.slice(0, PER_GAME)) {
      const key = c.fen.split(' ').slice(0, 4).join(' ');
      if (seen.has(key)) continue;
      seen.add(key);
      const a = await analyst.analyse(c.fen, { depth: 12, multipv: 2 });
      analysed++;
      const lines = compactLines(a.lines);
      const cls = classifyPosition(c.fen, c.last, lines);
      if (!cls || out[cls.kind].length >= MAX_PER_KIND) continue;
      out[cls.kind].push({ id: 'p' + hash(key), fen: c.fen, last: c.last, source: { type: 'pool' }, kind: cls.kind, theme: cls.theme, lines });
    }
    if ((g + 1) % 5 === 0) {
      save();
      console.log(`game ${g + 1}/${GAMES}, analysed ${analysed}: ${status()}`);
    }
  }

  const all = save();
  console.log(`added ${all.length - existing.length}, file now has ${all.length} positions`);
  player.terminate();
  analyst.terminate();
  process.exit(0);
}

function hash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

main();
