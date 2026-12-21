// "What does my opponent want?": what they would play if it were their move (from
// public/threats.json, built by scripts/find-threats.ts), in words, and how a move of yours
// deals with it. Only concrete ideas are asked about: a checkmate, or winning material.
import { Chess, type Move, type PieceSymbol, type Square } from 'chess.js';
import { NAME, VALUE, flipTurn, lineToSan, material, materialSwing, pointsText, uciToMove } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';

export interface ThreatRecord {
  id: string;
  lines: { uci: string; pv: string[]; wp: number }[];
  gain: number;
}

export interface ThreatQuestion {
  rec: ThreatRecord;
  /** The position with them to move. */
  flipped: string;
  /** Their move, played in `flipped`. */
  threat: Move;
  kind: 'mate' | 'material';
  /** Material they win (0 for mate). */
  wins: number;
  /** Their line, in SAN. */
  line: string[];
  /** What they want, in one sentence. */
  text: string;
  /** Their moves that count as finding the idea (uci). */
  accept: string[];
  /** Your piece or pawn they would win, if any. */
  target: Square | null;
}

let records: Map<string, ThreatRecord> | null = null;
let loading: Promise<void> | null = null;
const asked = new Map<string, ThreatQuestion | null>();

export function loadThreats(): Promise<void> {
  if (records) return Promise.resolve();
  loading ??= (async () => {
    const res = await fetch(import.meta.env.BASE_URL + 'threats.json');
    if (!res.ok) throw new Error(`threats.json: HTTP ${res.status}`);
    useThreats((await res.json()) as ThreatRecord[]);
  })().finally(() => {
    loading = null;
  });
  return loading;
}

/** Index the records (loadThreats does this; scripts call it directly). */
export function useThreats(list: ThreatRecord[]) {
  records = new Map(list.map((r) => [r.id, r]));
  asked.clear();
}

/** Does this line end in checkmate (for the side that starts it)? */
function matesIn(fen: string, pv: string[]): boolean {
  const c = new Chess(fen);
  for (const u of pv) {
    if (!uciToMove(c, u)) return false;
    if (c.isCheckmate()) return true;
  }
  return false;
}

/** The most valuable piece of yours they take along the line (what they are really after). */
function mainTarget(fen: string, pv: string[]): { sq: Square; type: PieceSymbol } | null {
  const c = new Chess(fen);
  let best: { sq: Square; type: PieceSymbol } | null = null;
  for (let i = 0; i < pv.length; i++) {
    const m = uciToMove(c, pv[i]);
    if (!m) break;
    if (i % 2 === 0 && m.captured && (!best || VALUE[m.captured] > VALUE[best.type])) best = { sq: m.to as Square, type: m.captured };
  }
  return best;
}

function describe(fen: string, pv: string[]): { kind: 'mate' | 'material'; wins: number } | null {
  if (matesIn(fen, pv)) return { kind: 'mate', wins: 0 };
  // The swing where the captures stop, but never more than the material at the end of the
  // line we show: later moves can win something back (a piece taken back two moves on).
  const c = new Chess(fen);
  const me = c.turn();
  const start = material(c, me);
  for (const u of pv) if (!uciToMove(c, u)) break;
  const wins = Math.min(materialSwing(fen, pv), material(c, me) - start);
  return wins >= 2 ? { kind: 'material', wins } : null;
}

export function threatQuestion(pos: DrillPosition): ThreatQuestion | null {
  if (!records) return null;
  let q = asked.get(pos.id);
  if (q === undefined) {
    q = makeQuestion(pos);
    asked.set(pos.id, q);
  }
  return q;
}

function makeQuestion(pos: DrillPosition): ThreatQuestion | null {
  const rec = records!.get(pos.id);
  if (!rec || rec.gain < 15) return null;
  const flipped = flipTurn(pos.fen);
  if (!flipped) return null;
  const best = rec.lines[0];
  const d = describe(flipped, best.pv);
  if (!d) return null;
  const threat = uciToMove(new Chess(flipped), best.uci);
  if (!threat) return null;
  // Other moves of theirs that do the same job (as strong, same kind of gain) also count.
  const accept = rec.lines
    .filter((l) => l.wp >= best.wp - 4)
    .filter((l) => {
      const o = describe(flipped, l.pv);
      return o && o.kind === d.kind;
    })
    .map((l) => l.uci);
  const line = lineToSan(flipped, best.pv, 8);
  const hit = d.kind === 'material' ? mainTarget(flipped, best.pv) : null;
  // Name the piece only if it stands there now (it may get there later in the line).
  const now = hit ? new Chess(pos.fen).get(hit.sq) : null;
  // And only if the gain is really about that piece (not a queen trade on the way to winning a pawn).
  const about = hit && VALUE[hit.type] <= d.wins + 1;
  const target = about && now && now.type === hit!.type ? hit!.sq : null;
  const targetName = target ? `${NAME[hit!.type]} on ${target}` : about ? NAME[hit!.type] : '';
  const text =
    d.kind === 'mate'
      ? `If it were their move, they would play ${threat.san} and give checkmate: ${line.join(' ')}.`
      : `If it were their move, they would play ${threat.san} and win ${pointsText(d.wins)}.${targetName ? ` They are after your ${targetName}.` : ''} Their line: ${line.join(' ')}.`;
  return { rec, flipped, threat, kind: d.kind, wins: d.wins, line, text, accept, target };
}

/** How your move dealt with their idea, in plain words (empty if no simple reason applies). */
export function howStopped(fen: string, move: Move, q: ThreatQuestion): string[] {
  const out: string[] = [];
  const after = new Chess(move.after);
  const me = move.color;
  const t = q.threat;
  if (move.captured && move.to === t.from) out.push(`You took the ${NAME[t.piece]} that wanted to play ${t.san}.`);
  if (q.target && move.from === q.target) out.push(`You moved your ${NAME[move.piece]} away from ${q.target}, where they wanted to take it.`);
  const before = new Chess(fen);
  if (q.target && move.from !== q.target && after.attackers(q.target, me).length > before.attackers(q.target, me).length)
    out.push(`You added a guard to ${q.target}.`);
  if (move.to === t.to) out.push(`You put your ${NAME[move.piece]} on ${t.to}, the square they needed.`);
  else if (after.attackers(t.to as Square, me).length > before.attackers(t.to as Square, me).length && t.piece !== 'p')
    out.push(`You now cover ${t.to}, the square they wanted for their ${NAME[t.piece]}.`);
  // Their move may not even be possible any more (blocked, or the piece is gone).
  if (!uciToMove(new Chess(after.fen()), t.from + t.to)) {
    if (!out.length) out.push(`${t.san} isn't possible any more.`);
  }
  return out;
}
