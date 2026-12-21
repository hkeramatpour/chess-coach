// Finds weaknesses and good or bad piece placement in a position, by simple rules that a
// player can check with their own eyes: who guards what, where the pawns are, which files
// are open. No engine: the answers to "Spot it" come from here, so every rule is kept
// strict, to report only what is really there.
import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';

export type DrillId =
  // weaknesses
  | 'loose'
  | 'hanging'
  | 'pinned'
  | 'king-centre'
  | 'shield'
  | 'back-rank'
  | 'isolated'
  | 'doubled'
  | 'backward'
  | 'hole'
  // piece placement
  | 'knight-outpost'
  | 'knight-rim'
  | 'bishop-active'
  | 'bishop-bad'
  | 'rook-open'
  | 'rook-seventh'
  | 'king-active'
  | 'king-passive'
  // improve your worst piece (found by activity.ts: they need the engine lines of a position)
  | 'worst'
  | 'improve'
  // pawn breaks and structures
  | 'passed'
  | 'chain-base'
  | 'majority'
  | 'break'
  // good and bad trades (found by trades.ts, from public/trades.json)
  | 'trade-material'
  | 'trade-activity'
  | 'trade-pair'
  | 'trade-structure'
  // what does my opponent want? (found by threats.ts, from public/threats.json)
  | 'opp-threat'
  | 'opp-stop'
  // converting an advantage (found by convert.ts: they need the engine lines of a position)
  | 'conv-keep'
  | 'conv-safe'
  | 'conv-trade'
  | 'conv-passer'
  | 'conv-king'
  // development and the initiative (found by develop.ts)
  | 'dev-count'
  | 'dev-develop'
  | 'dev-tempo'
  | 'dev-open'
  // simple endgames (exact answers from public/endgames.json, see endgames.ts)
  | 'eg-square'
  | 'eg-win'
  | 'eg-hold'
  // find the plan (plan.ts, from the other modules' rules)
  | 'plan-pick'
  // space (space.ts)
  | 'space-count'
  | 'space-gain'
  | 'space-free';

export interface Finding {
  drill: DrillId;
  /** Whose it is: the weakness or the piece belongs to this side. */
  side: Color;
  /** Tapping any of these squares finds it. The first is the one to circle. */
  squares: Square[];
  /** One plain sentence, written about "the knight on c3" (no "your" or "their"). */
  text: string;
  /** Arrows to draw with it: a route or a move. */
  arrows?: { orig: Square; dest: Square; brush?: 'green' | 'red' | 'blue' | 'yellow' }[];
  /** For alsoRight findings: why the drill doesn't ask for it. */
  extra?: 'attacked' | 'home';
}

const FILES = 'abcdefgh';
const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const NAME: Record<PieceSymbol, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const SIDE: Record<Color, string> = { w: 'White', b: 'Black' };

const sq = (f: number, r: number) => (FILES[f] + r) as Square;
const fileOf = (s: Square) => FILES.indexOf(s[0]);
const rankOf = (s: Square) => Number(s[1]);
const other = (c: Color): Color => (c === 'w' ? 'b' : 'w');
/** The rank counted from this side: 1 is its back rank. */
const rel = (c: Color, rank: number) => (c === 'w' ? rank : 9 - rank);
/** The real rank of a rank counted from this side. */
const abs = (c: Color, relRank: number) => (c === 'w' ? relRank : 9 - relRank);
// a1 is dark: file 0 + rank 1 is odd.
const lightSquare = (s: Square) => (fileOf(s) + rankOf(s)) % 2 === 0;
const list = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const pieceOn = (p: { type: PieceSymbol }, s: Square) => `the ${NAME[p.type]} on ${s}`;

interface Piece {
  square: Square;
  type: PieceSymbol;
  color: Color;
}

class Pos {
  readonly chess: Chess;
  readonly pieces: Piece[];
  constructor(fen: string) {
    this.chess = new Chess(fen);
    this.pieces = this.chess
      .board()
      .flat()
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => ({ square: p.square, type: p.type, color: p.color }));
  }
  at(s: Square) {
    return this.chess.get(s) ?? null;
  }
  of(color: Color, type?: PieceSymbol) {
    return this.pieces.filter((p) => p.color === color && (!type || p.type === type));
  }
  pawnsOnFile(color: Color, f: number) {
    return this.of(color, 'p').filter((p) => fileOf(p.square) === f);
  }
  /** Squares of `color`'s pieces that attack (or guard) square s. */
  attackers(s: Square, color: Color) {
    return this.chess.attackers(s, color);
  }
  get fullmove() {
    return Number(this.chess.fen().split(' ')[5] ?? 1);
  }
  heavy(color: Color) {
    return this.of(color).some((p) => p.type === 'q' || p.type === 'r');
  }
  /** Material without pawns and kings, both sides. */
  get pieceMaterial() {
    return this.pieces.filter((p) => p.type !== 'p' && p.type !== 'k').reduce((n, p) => n + VALUE[p.type], 0);
  }
}

// ---------------------------------------------------------------- pieces in danger

const HOME: Record<Color, Partial<Record<PieceSymbol, string[]>>> = {
  w: { n: ['b1', 'g1'], b: ['c1', 'f1'], r: ['a1', 'h1'], q: ['d1'] },
  b: { n: ['b8', 'g8'], b: ['c8', 'f8'], r: ['a8', 'h8'], q: ['d8'] },
};

/** Pieces nothing guards, and nothing attacks yet: loose pieces drop off (LPDO). */
function loose(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const p of pos.pieces) {
    if (!['n', 'b', 'r', 'q'].includes(p.type)) continue;
    // A piece still on its starting square (a rook in the corner) is undeveloped, not loose.
    if (HOME[p.color][p.type]?.includes(p.square)) continue;
    if (pos.attackers(p.square, p.color).length) continue;
    if (pos.attackers(p.square, other(p.color)).length) continue; // attacked: that's "hanging"
    out.push({ drill: 'loose', side: p.color, squares: [p.square], text: `${cap(pieceOn(p, p.square))} is loose: no piece or pawn guards it.` });
  }
  return out;
}

/**
 * Unguarded pieces the loose drill doesn't ask for, but that are not a wrong tap either:
 * ones already attacked (worse than loose: hanging) and ones still on their starting square.
 */
function looseToo(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const p of pos.pieces) {
    if (!['n', 'b', 'r', 'q'].includes(p.type)) continue;
    if (pos.attackers(p.square, p.color).length) continue;
    const att = pos.attackers(p.square, other(p.color));
    const name = pieceOn(p, p.square);
    if (att.length)
      out.push({ drill: 'loose', side: p.color, squares: [p.square], text: `${cap(name)} is loose, and ${pieceOn(pos.at(att[0])!, att[0])} already attacks it: that is worse than loose, it can be taken now (see "Attacked more than guarded").`, extra: 'attacked' });
    else if (HOME[p.color][p.type]?.includes(p.square))
      out.push({ drill: 'loose', side: p.color, squares: [p.square], text: `${cap(name)} is loose too. Pieces still on their starting square are not asked for here, but you are right to see it.`, extra: 'home' });
  }
  return out;
}

/** Findings that are right to tap in a drill without being required (only the loose drill has them). */
export function alsoRight(fen: string, drill: DrillId): Finding[] {
  return drill === 'loose' ? looseToo(new Pos(fen)) : [];
}

/** Pieces and pawns that are attacked and not guarded well enough. */
function hanging(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const p of pos.pieces) {
    if (p.type === 'k') continue;
    const att = pos.attackers(p.square, other(p.color));
    if (!att.length) continue;
    const def = pos.attackers(p.square, p.color);
    const cheapest = Math.min(...att.map((s) => VALUE[pos.at(s)!.type]));
    const cheapAttacker = att.find((s) => VALUE[pos.at(s)!.type] === cheapest)!;
    let why = '';
    if (!def.length) why = att.length === 1 ? `attacked by ${pieceOn(pos.at(cheapAttacker)!, cheapAttacker)} and not guarded` : `attacked ${times(att.length)} and not guarded`;
    else if (cheapest < VALUE[p.type] && p.type !== 'p')
      why = `attacked by ${pieceOn(pos.at(cheapAttacker)!, cheapAttacker)}, which is worth less: guarding it doesn't help`;
    else if (att.length > def.length) why = `attacked ${times(att.length)} and guarded only ${times(def.length)}`;
    if (!why) continue;
    out.push({ drill: 'hanging', side: p.color, squares: [p.square], text: `${cap(pieceOn(p, p.square))} is ${why}.` });
  }
  return out;
}

/** A piece standing between an enemy bishop, rook or queen and something worth more behind it. */
function pinned(pos: Pos): Finding[] {
  const out: Finding[] = [];
  const seen = new Set<string>();
  for (const slider of pos.pieces) {
    const dirs =
      slider.type === 'b' ? DIAG : slider.type === 'r' ? ORTHO : slider.type === 'q' ? [...DIAG, ...ORTHO] : [];
    for (const [df, dr] of dirs) {
      let f = fileOf(slider.square) + df;
      let r = rankOf(slider.square) + dr;
      let first: Piece | null = null;
      while (f >= 0 && f < 8 && r >= 1 && r <= 8) {
        const s = sq(f, r);
        const p = pos.at(s);
        if (p) {
          const piece = { square: s, type: p.type, color: p.color };
          if (!first) {
            if (p.color === slider.color || p.type === 'k') break;
            first = piece;
          } else {
            if (p.color !== first.color) break;
            const toKing = p.type === 'k';
            const worthMore = VALUE[p.type] > VALUE[first.type] && VALUE[p.type] > VALUE[slider.type] && p.type !== 'p';
            if (toKing || worthMore) {
              const key = first.square;
              if (!seen.has(key)) {
                seen.add(key);
                const what = toKing
                  ? `pinned to its king by ${pieceOn(slider, slider.square)}: it can't move at all`
                  : `pinned to the ${NAME[p.type]} on ${s} by ${pieceOn(slider, slider.square)}: if it moves, the ${NAME[p.type]} is lost`;
                out.push({ drill: 'pinned', side: first.color, squares: [first.square], text: `${cap(pieceOn(first, first.square))} is ${what}.` });
              }
            }
            break;
          }
        }
        f += df;
        r += dr;
      }
    }
  }
  return out;
}

const DIAG = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const ORTHO = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

// ---------------------------------------------------------------- the king

function king(pos: Pos, c: Color) {
  return pos.of(c, 'k')[0];
}

/** The king still in the middle while a central file is open for the enemy rooks and queen. */
function kingCentre(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (pos.fullmove < 10) return out;
  for (const c of ['w', 'b'] as Color[]) {
    const k = king(pos, c);
    if (!k || !pos.of(other(c), 'q').length) continue;
    const f = fileOf(k.square);
    if (f < 3 || f > 4 || rel(c, rankOf(k.square)) > 2) continue;
    const open = [3, 4].filter((ff) => !pos.pawnsOnFile(other(c), ff).length);
    if (!open.length) continue;
    const files = open.map((ff) => `the ${FILES[ff]}-file`);
    out.push({
      drill: 'king-centre',
      side: c,
      squares: [k.square],
      text: `The ${SIDE[c]} king is still in the centre on ${k.square}, and there is no ${SIDE[other(c)]} pawn on ${list(files)}, so ${SIDE[other(c)]}'s rooks and queen can use ${open.length > 1 ? 'those files' : 'that file'} to attack it.`,
    });
  }
  return out;
}

/** A castled king whose pawn cover has gone. */
function shield(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    const k = king(pos, c);
    if (!k || !pos.of(other(c), 'q').length || rel(c, rankOf(k.square)) !== 1) continue;
    const kf = fileOf(k.square);
    const files = kf >= 6 ? [5, 6, 7] : kf <= 2 ? [0, 1, 2] : null;
    if (!files) continue;
    const missing = files.filter((f) => !pos.pawnsOnFile(c, f).some((p) => rel(c, rankOf(p.square)) <= 3));
    // f-pawn gone alone is common and fine after castling short with ...f5 ideas: need g or h (b or a) too.
    if (!missing.length || (missing.length === 1 && (missing[0] === 5 || missing[0] === 2))) continue;
    const holes = missing.map((f) => sq(f, abs(c, 2)));
    out.push({
      drill: 'shield',
      side: c,
      squares: [...holes, k.square],
      text: `The ${SIDE[c]} king on ${k.square} has lost its pawn cover on ${list(missing.map((f) => `the ${FILES[f]}-file`))}: lines and squares next to it (${list(holes)}) are open to the enemy pieces.`,
    });
  }
  return out;
}

/** The king on its back rank, boxed in by its own pawns, with enemy rooks or queen around. */
function backRank(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (pos.fullmove < 18) return out;
  for (const c of ['w', 'b'] as Color[]) {
    const k = king(pos, c);
    if (!k || rel(c, rankOf(k.square)) !== 1 || !pos.heavy(other(c))) continue;
    const kf = fileOf(k.square);
    const front = [kf - 1, kf, kf + 1].filter((f) => f >= 0 && f < 8).map((f) => sq(f, abs(c, 2)));
    const side = [kf - 1, kf + 1].filter((f) => f >= 0 && f < 8).map((f) => sq(f, abs(c, 1)));
    const blocked = front.every((s) => pos.at(s)?.color === c);
    const pawnsInFront = front.filter((s) => pos.at(s)?.type === 'p' && pos.at(s)?.color === c);
    const sideFree = side.some((s) => !pos.at(s) && !pos.attackers(s, other(c)).length);
    // A rook or queen of its own still guarding the back rank makes it less urgent, but it is
    // still the weakness that ties that piece down: report it either way.
    if (!blocked || pawnsInFront.length < 2 || sideFree) continue;
    out.push({
      drill: 'back-rank',
      side: c,
      squares: [k.square],
      text: `The ${SIDE[c]} king on ${k.square} has no escape square: its own pawns on ${list(pawnsInFront)} box it in, so a rook or queen check on the back rank could be mate.`,
    });
  }
  return out;
}

// ---------------------------------------------------------------- pawns and the squares they leave

function isolated(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    for (let f = 0; f < 8; f++) {
      const here = pos.pawnsOnFile(c, f);
      if (!here.length) continue;
      if (pos.pawnsOnFile(c, f - 1).length || pos.pawnsOnFile(c, f + 1).length) continue;
      const sqs = here.map((p) => p.square);
      out.push({
        drill: 'isolated',
        side: c,
        squares: sqs,
        text: `The ${SIDE[c]} ${list(sqs)}-pawn${sqs.length > 1 ? 's are' : ' is'} isolated: there is no ${SIDE[c]} pawn on the ${neighbours(f)}, so no pawn can ever guard ${sqs.length > 1 ? 'them' : 'it'}.`,
      });
    }
  }
  return out;
}

function doubled(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    for (let f = 0; f < 8; f++) {
      const here = pos.pawnsOnFile(c, f);
      if (here.length < 2) continue;
      const sqs = here.map((p) => p.square).sort();
      out.push({
        drill: 'doubled',
        side: c,
        squares: sqs,
        text: `${SIDE[c]} has doubled pawns on the ${FILES[f]}-file (${list(sqs)}): they can't guard each other, and the front one is in the way of the one behind.`,
      });
    }
  }
  return out;
}

/** A pawn left behind by its neighbours, on a file the enemy can use, that can't safely advance. */
function backward(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    const e = other(c);
    for (const p of pos.of(c, 'p')) {
      const f = fileOf(p.square);
      const r = rel(c, rankOf(p.square));
      if (r >= 6) continue;
      const near = [...pos.pawnsOnFile(c, f - 1), ...pos.pawnsOnFile(c, f + 1)];
      if (!near.length) continue; // isolated, not backward
      if (near.some((n) => rel(c, rankOf(n.square)) <= r)) continue; // a neighbour can still come up and guard it
      const stop = sq(f, abs(c, r + 1));
      const stopAttackers = pos.attackers(stop, e).filter((s) => pos.at(s)?.type === 'p');
      if (!stopAttackers.length) continue;
      const ahead = pos.pawnsOnFile(e, f).some((ep) => rel(c, rankOf(ep.square)) > r);
      if (ahead) continue; // the file is closed in front of it: harder for the enemy to attack
      out.push({
        drill: 'backward',
        side: c,
        squares: [p.square],
        text: `The ${SIDE[c]} pawn on ${p.square} is backward: its neighbours have moved on, so no pawn can guard it, and if it moves to ${stop} ${stopAttackers.length > 1 ? 'the pawns' : 'the pawn'} on ${list(stopAttackers)} can take it.`,
      });
    }
  }
  return out;
}

/** A square in a side's own half that none of its pawns can ever attack, with an enemy piece or pawn ready to use it. */
function hole(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    const e = other(c);
    for (let f = 2; f <= 5; f++) {
      for (const r of [3, 4]) {
        const s = sq(f, abs(c, r));
        const occ = pos.at(s);
        if (occ?.type === 'p') continue;
        // Can a pawn of this side ever attack s? Only a pawn on a neighbouring file, below rank r.
        const canCover = [f - 1, f + 1].some((ff) => pos.pawnsOnFile(c, ff).some((p) => rel(c, rankOf(p.square)) < r));
        if (canCover) continue;
        const supported = pos.attackers(s, e).some((a) => pos.at(a)?.type === 'p');
        const usedBy = occ && occ.color === e && (occ.type === 'n' || occ.type === 'b') ? occ : null;
        if (!supported && !usedBy) continue;
        // Only holes the enemy can really use: an enemy knight or bishop is on it, or a pawn
        // supports it and an enemy knight is near.
        const knightNear = pos.of(e, 'n').some((n) => Math.abs(fileOf(n.square) - f) + Math.abs(rankOf(n.square) - abs(c, r)) <= 4);
        if (!usedBy && !knightNear) continue;
        out.push({
          drill: 'hole',
          side: c,
          squares: [s],
          text: usedBy
            ? `${s} is a hole in ${SIDE[c]}'s camp: no ${SIDE[c]} pawn can ever attack it, and ${pieceOn(usedBy, s)} already sits there.`
            : `${s} is a hole in ${SIDE[c]}'s camp: no ${SIDE[c]} pawn can ever attack it, and a ${SIDE[e]} pawn guards it, ready for a ${SIDE[e]} knight.`,
        });
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------- piece placement

function knightOutpost(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const n of pos.pieces.filter((p) => p.type === 'n')) {
    const c = n.color;
    const e = other(c);
    const f = fileOf(n.square);
    const r = rel(c, rankOf(n.square));
    if (r < 4 || r > 6 || f === 0 || f === 7) continue;
    const chaser = [f - 1, f + 1].some((ff) => pos.pawnsOnFile(e, ff).some((p) => rel(c, rankOf(p.square)) > r));
    if (chaser) continue;
    const guards = pos.attackers(n.square, c).filter((s) => pos.at(s)?.type === 'p');
    if (!guards.length) continue;
    out.push({
      drill: 'knight-outpost',
      side: c,
      squares: [n.square],
      text: `The ${SIDE[c]} knight on ${n.square} sits on an outpost: no ${SIDE[e]} pawn can ever chase it away, and ${guards.length > 1 ? 'the pawns' : 'the pawn'} on ${list(guards)} ${guards.length > 1 ? 'guard' : 'guards'} it.`,
    });
  }
  return out;
}

const knightReach = (s: Square) =>
  [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ].filter(([df, dr]) => {
    const f = fileOf(s) + df;
    const r = rankOf(s) + dr;
    return f >= 0 && f < 8 && r >= 1 && r <= 8;
  }).length;

function knightRim(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (pos.fullmove < 8) return out;
  for (const n of pos.pieces.filter((p) => p.type === 'n')) {
    const f = fileOf(n.square);
    if (f !== 0 && f !== 7) continue;
    out.push({
      drill: 'knight-rim',
      side: n.color,
      squares: [n.square],
      text: `The ${SIDE[n.color]} knight on ${n.square} is on the rim: from the edge it reaches only ${knightReach(n.square)} squares instead of 8 in the centre.`,
    });
  }
  return out;
}

/** Empty squares a bishop sees along its longest diagonal, and in all. */
function bishopRays(pos: Pos, s: Square) {
  const lens = DIAG.map(([df, dr]) => {
    let n = 0;
    let f = fileOf(s) + df;
    let r = rankOf(s) + dr;
    while (f >= 0 && f < 8 && r >= 1 && r <= 8 && !pos.at(sq(f, r))) {
      n++;
      f += df;
      r += dr;
    }
    return n;
  });
  return { longest: Math.max(...lens), total: lens.reduce((a, b) => a + b, 0) };
}

function bishopActive(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const b of pos.pieces.filter((p) => p.type === 'b')) {
    const { longest, total } = bishopRays(pos, b.square);
    if (longest < 5 || total < 8) continue;
    out.push({
      drill: 'bishop-active',
      side: b.color,
      squares: [b.square],
      text: `The ${SIDE[b.color]} bishop on ${b.square} is active: it looks down an open diagonal ${longest} squares long and reaches ${total} squares in all.`,
    });
  }
  return out;
}

function bishopBad(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const b of pos.pieces.filter((p) => p.type === 'b')) {
    const c = b.color;
    const light = lightSquare(b.square);
    const pawns = pos.of(c, 'p');
    const same = pawns.filter((p) => lightSquare(p.square) === light);
    const otherColour = pawns.length - same.length;
    const fwd = c === 'w' ? 1 : -1;
    // Fixed: a pawn stands right in front of it, so it can't move off the bishop's colour.
    const blocked = same.filter((p) => {
      const r = rankOf(p.square) + fwd;
      return r >= 1 && r <= 8 && pos.at(sq(fileOf(p.square), r))?.type === 'p';
    });
    const central = blocked.filter((p) => fileOf(p.square) >= 2 && fileOf(p.square) <= 5);
    if (same.length < 3 || same.length <= otherColour || central.length < 2) continue;
    if (bishopRays(pos, b.square).total > 5) continue; // still has room to work
    out.push({
      drill: 'bishop-bad',
      side: c,
      squares: [b.square],
      text: `The ${SIDE[c]} bishop on ${b.square} is bad: the ${SIDE[c]} pawns on ${list(blocked.map((p) => p.square))} are fixed on ${light ? 'light' : 'dark'} squares, the bishop's own colour, and block it.`,
    });
  }
  return out;
}

function rookOpen(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const r of pos.pieces.filter((p) => p.type === 'r')) {
    const f = fileOf(r.square);
    const own = pos.pawnsOnFile(r.color, f).length;
    if (own) continue;
    const theirs = pos.pawnsOnFile(other(r.color), f);
    out.push({
      drill: 'rook-open',
      side: r.color,
      squares: [r.square],
      text: theirs.length
        ? `The ${SIDE[r.color]} rook on ${r.square} is on a half-open file: no pawn of its own blocks it, and it presses on the ${SIDE[other(r.color)]} pawn on ${theirs[0].square}.`
        : `The ${SIDE[r.color]} rook on ${r.square} is on an open file: no pawns at all on the ${FILES[f]}-file, so it can go all the way down the board.`,
    });
  }
  return out;
}

function rookSeventh(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const r of pos.pieces.filter((p) => p.type === 'r')) {
    const c = r.color;
    const e = other(c);
    if (rel(c, rankOf(r.square)) !== 7) continue;
    const pawns = pos.of(e, 'p').filter((p) => rankOf(p.square) === rankOf(r.square));
    const k = king(pos, e);
    const kingBack = k && rel(c, rankOf(k.square)) === 8;
    if (!pawns.length && !kingBack) continue;
    out.push({
      drill: 'rook-seventh',
      side: c,
      squares: [r.square],
      text: `The ${SIDE[c]} rook on ${r.square} is on the 7th rank${pawns.length ? `, attacking the pawns there (${list(pawns.map((p) => p.square))})` : ''}${kingBack ? ' and cutting the enemy king off on its back rank' : ''}.`,
    });
  }
  return out;
}

/** Endgame: no queens and few pieces left. */
const isEndgame = (pos: Pos) => !pos.pieces.some((p) => p.type === 'q') && pos.pieceMaterial <= 16;

function kingActive(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (!isEndgame(pos)) return out;
  for (const c of ['w', 'b'] as Color[]) {
    const k = king(pos, c);
    if (!k) continue;
    const f = fileOf(k.square);
    const r = rel(c, rankOf(k.square));
    if (f < 2 || f > 5 || r < 3 || r > 6) continue;
    out.push({
      drill: 'king-active',
      side: c,
      squares: [k.square],
      text: `The ${SIDE[c]} king on ${k.square} is active: in the endgame the king is a strong piece, and from the centre it supports its pawns and attacks the enemy's.`,
    });
  }
  return out;
}

function kingPassive(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (!isEndgame(pos)) return out;
  for (const c of ['w', 'b'] as Color[]) {
    const k = king(pos, c);
    if (!k) continue;
    if (rel(c, rankOf(k.square)) !== 1) continue;
    out.push({
      drill: 'king-passive',
      side: c,
      squares: [k.square],
      text: `The ${SIDE[c]} king on ${k.square} is still on its back rank in the endgame: with the queens gone it is safe, and it should walk towards the centre.`,
    });
  }
  return out;
}

// ---------------------------------------------------------------- pawn structures

/** No enemy pawn ahead of it on its own file or the files next to it: nothing but pieces can stop it. */
function passed(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const p of pos.pieces.filter((x) => x.type === 'p')) {
    const c = p.color;
    const f = fileOf(p.square);
    const r = rel(c, rankOf(p.square));
    const stoppers = [f - 1, f, f + 1].flatMap((ff) => pos.pawnsOnFile(other(c), ff)).filter((e) => rel(c, rankOf(e.square)) > r);
    if (stoppers.length) continue;
    // A pawn behind another of its own on the same file isn't the passed pawn: the front one is.
    if (pos.pawnsOnFile(c, f).some((o) => rel(c, rankOf(o.square)) > r)) continue;
    const guarded = pos.attackers(p.square, c).some((s) => pos.at(s)?.type === 'p');
    const toGo = 8 - r;
    out.push({
      drill: 'passed',
      side: c,
      squares: [p.square],
      text: `The ${SIDE[c]} pawn on ${p.square} is passed: no ${SIDE[other(c)]} pawn can stop it on the way to ${FILES[f]}${abs(c, 8)}, ${toGo} square${toGo > 1 ? 's' : ''} away${guarded ? ', and a pawn guards it' : ''}.`,
    });
  }
  return out;
}

/**
 * The base of a locked pawn chain: pawns guarding each other on a diagonal, the front one blocked
 * by an enemy pawn. The base is the one no pawn guards, so that's where the chain is attacked.
 */
function chainBase(pos: Pos): Finding[] {
  const out: Finding[] = [];
  for (const c of ['w', 'b'] as Color[]) {
    const mine = new Set(pos.of(c, 'p').map((p) => p.square));
    const fwd = c === 'w' ? 1 : -1;
    const guardedBy = (s: Square) =>
      [-1, 1].map((df) => sq(fileOf(s) + df, rankOf(s) - fwd)).filter((t) => fileOf(t) >= 0 && fileOf(t) < 8 && mine.has(t));
    const guards = (s: Square) =>
      [-1, 1]
        .map((df) => [fileOf(s) + df, rankOf(s) + fwd] as const)
        .filter(([f, r]) => f >= 0 && f < 8 && r >= 1 && r <= 8)
        .map(([f, r]) => sq(f, r))
        .filter((t) => mine.has(t));
    for (const base of mine) {
      if (guardedBy(base).length) continue;
      // Walk forward along the chain; it counts if it is at least 2 long and its head is blocked by an enemy pawn.
      let best: Square[] = [];
      const walk = (path: Square[]) => {
        const next = guards(path[path.length - 1]);
        if (!next.length && path.length > best.length) {
          const head = path[path.length - 1];
          const front = pos.at(sq(fileOf(head), rankOf(head) + fwd));
          if (front?.type === 'p' && front.color === other(c)) best = path;
        }
        for (const n of next) walk([...path, n]);
      };
      walk([base]);
      // Short chains count only in the middle of the board, where they shape the whole game.
      const head = best[best.length - 1];
      if (best.length < 2 || (best.length === 2 && (fileOf(head) < 2 || fileOf(head) > 5))) continue;
      // A pawn still on its starting square is not yet a base, and a chain whose pawns are
      // still being attacked by enemy pawns isn't locked: the fight there is still open.
      if (rel(c, rankOf(base)) === 2) continue;
      const attacked = (s: Square) => pos.attackers(s, other(c)).some((a) => pos.at(a)?.type === 'p');
      if (best.slice(1).some(attacked)) continue;
      out.push({
        drill: 'chain-base',
        side: c,
        squares: [base],
        text: `The ${SIDE[c]} chain ${best.join('–')} is locked by the pawn on ${sq(fileOf(best[best.length - 1]), rankOf(best[best.length - 1]) + fwd)}. Its base is ${base}: no pawn guards it, so that is where the chain can be attacked.`,
      });
    }
  }
  return out;
}

const WINGS = [
  { name: 'queenside', files: [0, 1, 2], label: 'a–c' },
  { name: 'kingside', files: [5, 6, 7], label: 'f–h' },
];

/** More pawns than the enemy on one wing: pushed together, they make a passed pawn. */
function majority(pos: Pos): Finding[] {
  const out: Finding[] = [];
  if (pos.fullmove < 20) return out; // a plan for later in the game, once pawns have been traded
  for (const w of WINGS) {
    const count = (c: Color) => w.files.flatMap((f) => pos.pawnsOnFile(c, f));
    for (const c of ['w', 'b'] as Color[]) {
      const mine = count(c);
      const theirs = count(other(c));
      if (mine.length <= theirs.length || mine.length < 2) continue;
      // Doubled pawns don't make a real majority: one of them can't become passed.
      const files = new Set(mine.map((p) => fileOf(p.square)));
      if (files.size <= theirs.length) continue;
      const k = king(pos, c);
      const kingThere = k && w.files.includes(fileOf(k.square)) && !isEndgame(pos);
      out.push({
        drill: 'majority',
        side: c,
        squares: mine.map((p) => p.square),
        text: `${SIDE[c]} has ${mine.length} pawns against ${theirs.length} on the ${w.name} (${w.label}-files): pushed together, they can make a passed pawn${
          kingThere ? '. The king lives there, so push them carefully' : ''
        }.`,
      });
    }
  }
  return out;
}

// ---------------------------------------------------------------- all together

const DETECTORS: Record<DrillId, (pos: Pos) => Finding[]> = {
  loose,
  hanging,
  pinned,
  'king-centre': kingCentre,
  shield,
  'back-rank': backRank,
  isolated,
  doubled,
  backward,
  hole,
  'knight-outpost': knightOutpost,
  'knight-rim': knightRim,
  'bishop-active': bishopActive,
  'bishop-bad': bishopBad,
  'rook-open': rookOpen,
  'rook-seventh': rookSeventh,
  'king-active': kingActive,
  'king-passive': kingPassive,
  worst: () => [],
  improve: () => [],
  passed,
  'chain-base': chainBase,
  majority,
  break: () => [], // found by pawns.ts with the position's engine lines
  'trade-material': () => [],
  'trade-activity': () => [],
  'trade-pair': () => [],
  'trade-structure': () => [],
  'opp-threat': () => [],
  'opp-stop': () => [],
  'conv-keep': () => [],
  'conv-safe': () => [],
  'conv-trade': () => [],
  'conv-passer': () => [],
  'conv-king': () => [],
  'dev-count': () => [],
  'dev-develop': () => [],
  'dev-tempo': () => [],
  'dev-open': () => [],
  'eg-square': () => [],
  'eg-win': () => [],
  'eg-hold': () => [],
  'plan-pick': () => [],
  'space-count': () => [],
  'space-gain': () => [],
  'space-free': () => [],
};

/** Everything one drill finds in a position. */
export function detect(fen: string, drill: DrillId): Finding[] {
  return DETECTORS[drill](new Pos(fen));
}

/** Every drill at once. */
export function detectAll(fen: string, drills: DrillId[] = Object.keys(DETECTORS) as DrillId[]): Finding[] {
  const pos = new Pos(fen);
  return drills.flatMap((d) => DETECTORS[d](pos));
}

function cap(s: string) {
  return s[0].toUpperCase() + s.slice(1);
}
function times(n: number) {
  return n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`;
}
function neighbours(f: number) {
  const n = [f - 1, f + 1].filter((x) => x >= 0 && x < 8).map((x) => `${FILES[x]}-file`);
  return n.length > 1 ? `${n[0].replace('-file', '')}- or ${n[1]}` : n[0];
}
