// Good and bad trades. The trades and the engine's verdict on each come from public/trades.json
// (scripts/find-trades.ts); the reasons, the things a player weighs before trading, come from
// plain rules here: material, which piece is the better one, the bishop pair, and what the
// recapture does to the pawns. A position is used only when the reasons point the same way as
// the engine, so the lesson is never "the engine says so" alone.
import { Chess, type Color, type Move, type PieceSymbol, type Square } from 'chess.js';
import { lineToSan, pointsText } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { PIECE_NAME, rate } from './activity.ts';
import { detect } from './detect.ts';

export interface TradeRecord {
  id: string;
  uci: string;
  san: string;
  /** Winning chances (0-100) the trade gives away against the engine's best move. */
  loss: number;
  recapture: string;
  best: string;
  bestPv: string[];
}

export type TradeTopic = 'trade-material' | 'trade-activity' | 'trade-pair' | 'trade-structure';

export interface Reason {
  topic: TradeTopic;
  /** +1: a reason to trade. -1: a reason not to. */
  sign: 1 | -1;
  text: string;
}

export interface TradeQuestion {
  rec: TradeRecord;
  move: Move;
  good: boolean;
  reasons: Reason[];
  /** The idea this position teaches best: the strongest reason that agrees with the engine. */
  topic: TradeTopic;
  give: string;
  take: string;
  recaptureSan: string;
  bestSan: string;
  bestLine: string[];
}

/** At most this much lost: a good trade. At least BAD: a bad one. In between: not asked. */
const GOOD = 3;
const BAD = 10;
const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
// Rarest first, so every idea gets its share of positions.
const ORDER: TradeTopic[] = ['trade-pair', 'trade-material', 'trade-activity', 'trade-structure'];

let records: Map<string, TradeRecord[]> | null = null;
const asked = new Map<string, TradeQuestion | null>();
let loading: Promise<void> | null = null;

export function loadTrades(): Promise<void> {
  if (records) return Promise.resolve();
  loading ??= (async () => {
    const res = await fetch(import.meta.env.BASE_URL + 'trades.json');
    if (!res.ok) throw new Error(`trades.json: HTTP ${res.status}`);
    useTrades((await res.json()) as TradeRecord[]);
  })().finally(() => {
    loading = null;
  });
  return loading;
}

/** Index the trades (loadTrades does this; scripts call it directly). */
export function useTrades(list: TradeRecord[]) {
  const map = new Map<string, TradeRecord[]>();
  for (const r of list) map.set(r.id, [...(map.get(r.id) ?? []), r]);
  records = map;
  asked.clear();
}

function material(chess: Chess, c: Color) {
  return chess
    .board()
    .flat()
    .reduce((n, p) => n + (p && p.color === c ? VALUE[p.type] : 0), 0);
}

const squares = (n: number) => `${n} safe square${n === 1 ? '' : 's'}`;

/** Pawn squares of one side that are doubled or isolated. */
function badPawns(fen: string, c: Color): Set<string> {
  return new Set(
    [...detect(fen, 'doubled'), ...detect(fen, 'isolated')].filter((f) => f.side === c).flatMap((f) => f.squares),
  );
}

/** The things to weigh before making this trade, for the side making it. */
export function tradeReasons(fen: string, move: Move, recapture: string, evalCp = 0): Reason[] {
  const chess = new Chess(fen);
  const me = move.color;
  const them: Color = me === 'w' ? 'b' : 'w';
  const out: Reason[] = [];
  const mine = `${PIECE_NAME[move.piece]} on ${move.from}`;
  const theirs = `${PIECE_NAME[move.captured!]} on ${move.to}`;

  // 1. Material: ahead, trade pieces; behind, keep them. Only when the engine also sees the
  // extra material as an advantage (evalCp, for the side to move): otherwise there is compensation.
  const diff = material(chess, me) - material(chess, them);
  if (diff >= 1 && evalCp >= 60)
    out.push({
      topic: 'trade-material',
      sign: 1,
      text: `You are ahead by ${pointsText(diff)}: every trade of pieces brings you closer to an endgame where the extra material wins.`,
    });
  else if (diff <= -1 && evalCp <= -60)
    out.push({
      topic: 'trade-material',
      sign: -1,
      text: `You are behind by ${pointsText(-diff)}: trading pieces makes their win easier. Keep pieces on and look for chances.`,
    });

  // 2. The bishop pair.
  const bishops = (c: Color) => chess.board().flat().filter((p) => p && p.color === c && p.type === 'b').length;
  if (move.piece === 'b' && move.captured === 'n' && bishops(me) === 2 && bishops(them) < 2)
    out.push({ topic: 'trade-pair', sign: -1, text: `You give up the bishop pair: two bishops together are strong, especially as the position opens.` });
  if (move.piece === 'n' && move.captured === 'b' && bishops(them) === 2 && bishops(me) < 2)
    out.push({ topic: 'trade-pair', sign: 1, text: `You take away their bishop pair: their two bishops together were stronger than any of your pieces.` });

  // 3. What the recapture does to the pawns.
  const after = new Chess(move.after);
  let recapSan = '';
  try {
    recapSan = after.move({ from: recapture.slice(0, 2), to: recapture.slice(2, 4), promotion: recapture[4] }).san;
  } catch {
    /* the record's recapture is always legal; be safe anyway */
  }
  if (recapSan) {
    const fen2 = after.fen();
    for (const [c, sign] of [
      [them, 1],
      [me, -1],
    ] as const) {
      const before = badPawns(fen, c);
      const now = badPawns(fen2, c);
      const worse = [...now].filter((s) => !before.has(s));
      // The other way round: the recapture repairs pawns that were weak (a pawn still on the board, no longer doubled or isolated).
      const pieceAt = (sq: string) => after.get(sq as Square);
      const fixed = [...before].filter((s) => !now.has(s) && pieceAt(s)?.type === 'p' && pieceAt(s)?.color === c);
      if (!worse.length && fixed.length) {
        out.push({
          topic: 'trade-structure',
          sign: sign === 1 ? -1 : 1,
          text:
            sign === 1
              ? `Their recapture (${recapSan}) repairs their pawns: the weak pawn${fixed.length > 1 ? 's' : ''} on ${fixed.join(' and ')} ${fixed.length > 1 ? 'are' : 'is'} no longer doubled or isolated. You help them.`
              : `After ${recapSan}, your weak pawn${fixed.length > 1 ? 's' : ''} on ${fixed.join(' and ')} ${fixed.length > 1 ? 'are' : 'is'} no longer doubled or isolated.`,
        });
        continue;
      }
      if (!worse.length) continue;
      const doubledNow = new Set<string>(detect(fen2, 'doubled').filter((f) => f.side === c).flatMap((f) => f.squares));
      const doubled = worse.filter((s) => doubledNow.has(s));
      const isolated = worse.filter((s) => !doubledNow.has(s));
      const what = [
        doubled.length ? `${doubled.join(' and ')} ${doubled.length > 1 ? 'are' : 'is'} doubled` : '',
        isolated.length ? `${isolated.join(' and ')} ${isolated.length > 1 ? 'are' : 'is'} isolated` : '',
      ]
        .filter(Boolean)
        .join(', and ');
      out.push({
        topic: 'trade-structure',
        sign,
        text:
          sign === 1
            ? `After they take back (${recapSan}), their pawns get weaker: ${what}. A target for the rest of the game.`
            : `After they take back (${recapSan}), your pawns get weaker: ${what}. You create a weakness for yourself.`,
      });
    }
  }

  // 4. Which piece was doing more.
  if (move.piece !== 'q' && move.captured !== 'q') {
    const a = rate(chess, move.from as Square);
    const b = rate(chess, move.to as Square);
    const d = a.score - b.score;
    if (d <= -0.35)
      out.push({
        topic: 'trade-activity',
        sign: 1,
        text: `Your ${mine} has ${squares(a.reach.length)}, their ${theirs} has ${b.reach.length}: you give your worse piece for their better one.`,
      });
    else if (d >= 0.35)
      out.push({
        topic: 'trade-activity',
        sign: -1,
        text: `Your ${mine} has ${squares(a.reach.length)}, their ${theirs} only ${b.reach.length}: you give one of your best pieces for one that wasn't doing much.`,
      });
  }
  return out;
}

/** A position with a clean trade whose verdict is clear, and reasons that agree with it. */
export function tradeQuestion(pos: DrillPosition): TradeQuestion | null {
  if (!records) return null;
  let q = asked.get(pos.id);
  if (q === undefined) {
    q = makeQuestion(pos);
    asked.set(pos.id, q);
  }
  return q;
}

function makeQuestion(pos: DrillPosition): TradeQuestion | null {
  for (const rec of records!.get(pos.id) ?? []) {
    if (rec.loss > GOOD && rec.loss < BAD) continue;
    const chess = new Chess(pos.fen);
    let move: Move;
    try {
      move = chess.move({ from: rec.uci.slice(0, 2), to: rec.uci.slice(2, 4) });
    } catch {
      continue;
    }
    const good = rec.loss <= GOOD;
    const top = pos.lines[0].score;
    const reasons = tradeReasons(pos.fen, move, rec.recapture, top.mate !== undefined ? (top.mate > 0 ? 1000 : -1000) : top.cp);
    const sum = reasons.reduce((n, r) => n + r.sign, 0);
    if (!sum || sum > 0 !== good) continue;
    const want = good ? 1 : -1;
    const topic = ORDER.find((t) => reasons.some((r) => r.topic === t && r.sign === want))!;
    const after = new Chess(move.after);
    const recaptureSan = lineToSan(after.fen(), [rec.recapture], 1)[0] ?? rec.recapture;
    const bestLine = lineToSan(pos.fen, rec.bestPv, 6);
    return {
      rec,
      move,
      good,
      reasons,
      topic,
      give: `${PIECE_NAME[move.piece]} on ${move.from}`,
      take: `${PIECE_NAME[move.captured!]} on ${move.to}`,
      recaptureSan,
      bestSan: bestLine[0] ?? rec.best,
      bestLine,
    };
  }
  return null;
}

/** The engine's verdict, in words. */
export function engineVerdict(q: TradeQuestion): string {
  if (q.good)
    return q.rec.best === q.rec.uci
      ? `The engine agrees: ${q.move.san} is its first choice.`
      : `The engine agrees: ${q.move.san} is as good as its best move.`;
  const size = q.rec.loss >= 25 ? 'a lot' : 'a clear part';
  return `The engine says don't: ${q.move.san} gives away ${size} of your winning chances (about ${Math.round(q.rec.loss)}%). Better was ${q.bestSan}${
    q.bestLine.length > 1 ? ` (${q.bestLine.join(' ')})` : ''
  }.`;
}
