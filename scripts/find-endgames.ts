// Builds public/endgames.json for the Strategy module "Simple endgames": training positions
// with exact answers, no engine needed.
//   square: king and pawn against king, the pawn's own king far away. Can the lone king catch
//           the pawn? Answered by the rule of the square.
//   win:    king and pawn against king, the side with the pawn to move. Only one or two moves win.
//   hold:   the same endgame, the lone king to move. Only one or two moves draw.
// "win" and "hold" are solved exactly: this script works out every king-and-pawn-against-king
// position (a few hundred thousand) and keeps the result of every legal move.
//
//   node --experimental-strip-types scripts/find-endgames.ts
//
// Positions are made up (no game in them), so the file is fine for the public repo.
import { writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';

const FILES = 'abcdefgh';
const sqName = (s: number) => FILES[s & 7] + ((s >> 3) + 1);
const file = (s: number) => s & 7;
const rank = (s: number) => s >> 3;
const dist = (a: number, b: number) => Math.max(Math.abs(file(a) - file(b)), Math.abs(rank(a) - rank(b)));
const adj = (a: number, b: number) => a !== b && dist(a, b) === 1;

const KING_STEPS: number[][] = [];
for (let s = 0; s < 64; s++) {
  KING_STEPS[s] = [];
  for (let df = -1; df <= 1; df++)
    for (let dr = -1; dr <= 1; dr++) {
      if (!df && !dr) continue;
      const f = file(s) + df;
      const r = rank(s) + dr;
      if (f >= 0 && f < 8 && r >= 0 && r < 8) KING_STEPS[s].push(r * 8 + f);
    }
}

// White has the pawn (ranks 2-7, so square 8..55); the table is for White to move (0) or Black (1).
const idx = (stm: number, wk: number, bk: number, wp: number) => ((stm * 64 + wk) * 64 + bk) * 48 + (wp - 8);
const N = 2 * 64 * 64 * 48;
const WIN = new Uint8Array(N); // 1: White wins
const LEGAL = new Uint8Array(N);

const pawnAttacks = (wp: number, s: number) => rank(s) === rank(wp) + 1 && Math.abs(file(s) - file(wp)) === 1;

for (let stm = 0; stm < 2; stm++)
  for (let wk = 0; wk < 64; wk++)
    for (let bk = 0; bk < 64; bk++)
      for (let wp = 8; wp < 56; wp++) {
        if (wk === bk || wk === wp || bk === wp || adj(wk, bk)) continue;
        if (stm === 0 && pawnAttacks(wp, bk)) continue; // Black in check with White to move: impossible
        LEGAL[idx(stm, wk, bk, wp)] = 1;
      }

/** After a promotion on q (Black to move): does White win? */
function promotionWins(wk: number, bk: number, q: number): boolean {
  if (adj(bk, q) && !adj(wk, q)) return false; // the new queen is taken
  const attackedByQueen = (s: number, from: number) => {
    const df = Math.sign(file(s) - file(from));
    const dr = Math.sign(rank(s) - rank(from));
    if (s === from) return false;
    if (df && dr && Math.abs(file(s) - file(from)) !== Math.abs(rank(s) - rank(from))) return false;
    let f = file(from) + df;
    let r = rank(from) + dr;
    while (r * 8 + f !== s) {
      if (r * 8 + f === wk) return false;
      f += df;
      r += dr;
    }
    return true;
  };
  const inCheck = attackedByQueen(bk, q);
  const escapes = KING_STEPS[bk].filter((s) => s !== wk && !adj(s, wk) && (s === q ? !adj(wk, q) : !attackedByQueen(s, q)));
  if (!escapes.length) return inCheck; // mate wins, stalemate draws
  return true;
}

function whiteMoves(wk: number, bk: number, wp: number): { to: [number, number]; promo?: number; uci: string }[] {
  const out: { to: [number, number]; promo?: number; uci: string }[] = [];
  for (const s of KING_STEPS[wk]) if (s !== wp && !adj(s, bk)) out.push({ to: [s, wp], uci: sqName(wk) + sqName(s) });
  const one = wp + 8;
  if (one !== wk && one !== bk) {
    if (rank(one) === 7) out.push({ to: [wk, wp], promo: one, uci: sqName(wp) + sqName(one) + 'q' });
    else {
      out.push({ to: [wk, one], uci: sqName(wp) + sqName(one) });
      const two = wp + 16;
      if (rank(wp) === 1 && two !== wk && two !== bk) out.push({ to: [wk, two], uci: sqName(wp) + sqName(two) });
    }
  }
  return out;
}

function blackMoves(wk: number, bk: number, wp: number): { bk: number; capture: boolean; uci: string }[] {
  const out: { bk: number; capture: boolean; uci: string }[] = [];
  for (const s of KING_STEPS[bk]) {
    if (adj(s, wk) || pawnAttacks(wp, s)) continue;
    if (s === wp) {
      if (!adj(wk, wp)) out.push({ bk: s, capture: true, uci: sqName(bk) + sqName(s) });
      continue;
    }
    out.push({ bk: s, capture: false, uci: sqName(bk) + sqName(s) });
  }
  return out;
}

const whiteToMoveWins = (wk: number, bk: number, wp: number) =>
  whiteMoves(wk, bk, wp).some((m) => (m.promo !== undefined ? promotionWins(wk, bk, m.promo) : WIN[idx(1, m.to[0], bk, m.to[1])]));
const blackToMoveLoses = (wk: number, bk: number, wp: number) => {
  const ms = blackMoves(wk, bk, wp);
  return ms.length > 0 && ms.every((m) => !m.capture && WIN[idx(0, wk, m.bk, wp)]);
};

let changed = true;
let rounds = 0;
while (changed) {
  changed = false;
  rounds++;
  for (let wk = 0; wk < 64; wk++)
    for (let bk = 0; bk < 64; bk++)
      for (let wp = 8; wp < 56; wp++) {
        const w = idx(0, wk, bk, wp);
        if (LEGAL[w] && !WIN[w] && whiteToMoveWins(wk, bk, wp)) {
          WIN[w] = 1;
          changed = true;
        }
        const b = idx(1, wk, bk, wp);
        if (LEGAL[b] && !WIN[b] && blackToMoveLoses(wk, bk, wp)) {
          WIN[b] = 1;
          changed = true;
        }
      }
}
console.log(`solved in ${rounds} rounds`);

// ---------------------------------------------------------------- questions

let seed = 12345;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const shuffle = <T>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** FEN for the position, from White's side or flipped so that Black has the pawn. */
function fen(stm: number, wk: number, bk: number, wp: number, flip: boolean): string {
  const c = new Chess();
  c.clear();
  const sq = (s: number) => (flip ? FILES[file(s)] + (8 - rank(s)) : sqName(s)) as never;
  c.put({ type: 'k', color: flip ? 'b' : 'w' }, sq(wk));
  c.put({ type: 'k', color: flip ? 'w' : 'b' }, sq(bk));
  c.put({ type: 'p', color: flip ? 'b' : 'w' }, sq(wp));
  const side = stm === 0 ? (flip ? 'b' : 'w') : flip ? 'w' : 'b';
  return `${c.fen().split(' ')[0]} ${side} - - 0 60`;
}
const flipUci = (u: string, flip: boolean) => (flip ? u.replace(/[1-8]/g, (d) => String(9 - Number(d))) : u);

interface Question {
  id: string;
  kind: 'square' | 'win' | 'hold';
  fen: string;
  /** square: can the lone king catch the pawn? */
  catches?: boolean;
  /** win/hold: every legal move (uci), good or not, and for a bad one their answer that refutes it. */
  moves?: { uci: string; good: boolean; refute?: string }[];
}

const out: Question[] = [];
const legalW = (wk: number, bk: number, wp: number) => whiteMoves(wk, bk, wp);

const cand: { kind: 'win' | 'hold'; wk: number; bk: number; wp: number }[] = [];
for (let wk = 0; wk < 64; wk++)
  for (let bk = 0; bk < 64; bk++)
    for (let wp = 9; wp < 47; wp++) {
      if (file(wp) === 0 || file(wp) === 7) continue; // rook pawns follow other rules
      if (dist(wk, wp) > 2 || dist(bk, wp) > 3) continue; // the kings near the pawn: a real fight
      if (rank(wk) < rank(wp) - 1) continue; // White's king behind its pawn is rarely instructive
      if (LEGAL[idx(0, wk, bk, wp)] && WIN[idx(0, wk, bk, wp)]) {
        const ms = legalW(wk, bk, wp);
        const good = ms.filter((m) => (m.promo !== undefined ? promotionWins(wk, bk, m.promo) : WIN[idx(1, m.to[0], bk, m.to[1])]));
        if (good.length >= 1 && good.length <= 2 && ms.length >= 4) cand.push({ kind: 'win', wk, bk, wp });
      }
      if (LEGAL[idx(1, wk, bk, wp)] && !WIN[idx(1, wk, bk, wp)]) {
        const ms = blackMoves(wk, bk, wp);
        if (ms.some((m) => m.capture)) continue; // the pawn just hangs: nothing to learn
        const good = ms.filter((m) => !WIN[idx(0, wk, m.bk, wp)]);
        if (good.length >= 1 && good.length <= 2 && ms.length - good.length >= 2) cand.push({ kind: 'hold', wk, bk, wp });
      }
    }
shuffle(cand);
const per: Record<string, number> = { win: 0, hold: 0 };
for (const c of cand) {
  if (per[c.kind] >= 160) continue;
  per[c.kind]++;
  const flip = rnd() < 0.5;
  const { wk, bk, wp } = c;
  let moves: Question['moves'];
  if (c.kind === 'win') {
    moves = legalW(wk, bk, wp).map((m) => {
      const good = m.promo !== undefined ? promotionWins(wk, bk, m.promo) : !!WIN[idx(1, m.to[0], bk, m.to[1])];
      const refute = good || m.promo !== undefined ? undefined : blackMoves(m.to[0], bk, m.to[1]).find((r) => r.capture || !WIN[idx(0, m.to[0], r.bk, m.to[1])])?.uci;
      return { uci: flipUci(m.uci, flip), good, refute: refute && flipUci(refute, flip) };
    });
  } else {
    moves = blackMoves(wk, bk, wp).map((m) => {
      const good = m.capture || !WIN[idx(0, wk, m.bk, wp)];
      const refute = good
        ? undefined
        : whiteMoves(wk, m.bk, wp).find((r) => (r.promo !== undefined ? promotionWins(wk, m.bk, r.promo) : WIN[idx(1, r.to[0], m.bk, r.to[1])]))?.uci;
      return { uci: flipUci(m.uci, flip), good, refute: refute && flipUci(refute, flip) };
    });
  }
  out.push({ id: `eg-${c.kind}-${out.length}`, kind: c.kind, fen: fen(c.kind === 'win' ? 0 : 1, wk, bk, wp, flip), moves });
}

// The rule of the square: the pawn's king far away, the lone king near the edge of the square.
let squares = 0;
const want = { yes: 0, no: 0 };
for (let tries = 0; squares < 200 && tries < 200000; tries++) {
  const wp = 8 + Math.floor(rnd() * 40); // ranks 2-6
  const bk = Math.floor(rnd() * 64);
  const wk = Math.floor(rnd() * 64);
  const stm = rnd() < 0.5 ? 0 : 1;
  if (!LEGAL[idx(stm, wk, bk, wp)] || rank(bk) <= rank(wp) - 1 && dist(bk, wp) > 1) continue;
  const n = 7 - Math.max(rank(wp), 2); // moves to queen (a pawn on the 2nd rank can jump)
  const queen = 56 + file(wp);
  const d = dist(bk, queen);
  if (Math.abs(d - n) > 1 || d === 0) continue; // only the close calls teach anything
  // White's king far from the pawn's path and from the black king: it can't help or get in the way.
  if (dist(wk, wp) < 4 || dist(wk, bk) < 3 || Math.abs(file(wk) - file(wp)) < 3) continue;
  if (file(bk) === file(wp) && rank(bk) > rank(wp)) continue; // already in front: too easy
  const catches = stm === 1 ? d <= n : d <= n - 1;
  if (want[catches ? 'yes' : 'no'] >= 100) continue;
  want[catches ? 'yes' : 'no']++;
  squares++;
  const flip = rnd() < 0.5;
  out.push({ id: `eg-square-${squares}`, kind: 'square', fen: fen(stm, wk, bk, wp, flip), catches });
}

writeFileSync('public/endgames.json', JSON.stringify(out));
console.log(`win ${per.win}, hold ${per.hold}, square ${squares} (${want.yes} yes, ${want.no} no)`);
