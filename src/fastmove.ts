// The "Fast move" drill: a real position, you to move, no hint about what is going on.
// Positions are sorted (privately) into: a chance for you, a threat against you, or quiet.
// After you move, the verdict says what your move actually did, using exact board facts
// for the explanation and the engine only to decide how good the move was.
import { Chess, type Move, type Square } from 'chess.js';
import type { PvLine, Score } from './engine.ts';
import {
  NAME,
  VALUE,
  distance,
  exchangeOn,
  lineToSan,
  materialSwing,
  piecesInDanger,
  pieceLabel,
  pointsText,
  squareSafety,
  uciToMove,
  winPct,
  type Danger,
  type ExchangeStep,
} from './chesslib.ts';

export type PositionKind = 'opportunity' | 'threat' | 'quiet';
export type Theme = 'mate' | 'material';

export interface LastMove {
  from: Square;
  to: Square;
  san: string;
}

export type Source =
  | { type: 'pool' }
  | { type: 'mygame'; url: string; opponent: string; moveNo: number; played: string; date: number };

export interface CompactLine {
  uci: string;
  score: Score;
  pv: string[];
}

export interface DrillPosition {
  id: string;
  fen: string;
  last?: LastMove;
  source: Source;
  kind: PositionKind;
  theme?: Theme;
  lines: CompactLine[]; // engine lines for the side to move, best first
  /** Reached by following the engine's best line this many moves on from a real game position. */
  later?: number;
  /** A made-up training position (no game, no engine lines). */
  synthetic?: boolean;
}

const MATE_HORIZON = 3;

export function compactLines(lines: PvLine[]): CompactLine[] {
  return lines.map((l) => ({ uci: l.pv[0], score: l.score, pv: l.pv.slice(0, 10) }));
}

/**
 * Decide what a position is "about". Returns null for positions that would make a
 * confusing exercise (in check, only one sensible move, wildly lopsided, recapture-only).
 */
export function classifyPosition(
  fen: string,
  last: LastMove | undefined,
  lines: CompactLine[],
): { kind: PositionKind; theme?: Theme } | null {
  if (lines.length < 2) return null;
  const chess = new Chess(fen);
  if (chess.inCheck()) return null;
  const [best, second] = lines;
  const wpBest = winPct(best.score);
  const wpSecond = winPct(second.score);

  const bestMove = uciToMove(new Chess(fen), best.uci);
  if (!bestMove) return null;
  const lastWasCapture = last && last.san.includes('x');
  const isRecapture = Boolean(lastWasCapture && last && bestMove.to === last.to && bestMove.captured);

  if (best.score.mate !== undefined && best.score.mate > 0 && best.score.mate <= MATE_HORIZON) {
    return { kind: 'opportunity', theme: 'mate' };
  }
  // Already completely winning or lost: the exercise says little.
  if (wpBest > 92 || wpBest < 8) return null;

  const swing = materialSwing(fen, best.pv);
  if (swing >= 2 && wpBest - wpSecond >= 8 && !isRecapture) return { kind: 'opportunity', theme: 'material' };

  const dangers = piecesInDanger(fen) ?? [];
  const serious = dangers.filter((d) => d.gain >= 2);
  if (serious.length > 0 && swing < 2 && !isRecapture) {
    // The threat must be answerable: the best move keeps the balance.
    if (wpBest >= 25) return { kind: 'threat' };
    return null;
  }

  if (dangers.length === 0 && swing < 1 && wpBest - wpSecond < 10 && wpBest >= 20 && wpBest <= 80) {
    return { kind: 'quiet' };
  }
  return null;
}

export type Category =
  | 'allowed-mate'
  | 'hung-piece'
  | 'loosened-piece'
  | 'ignored-threat'
  | 'missed-mate'
  | 'missed-win'
  | 'inaccurate'
  | 'none';

export const CATEGORY_LABEL: Record<Category, string> = {
  'allowed-mate': 'Allowed checkmate',
  'hung-piece': 'Moved a piece to where it can be taken',
  'loosened-piece': 'Left another piece unprotected',
  'ignored-threat': "Didn't see their threat",
  'missed-mate': 'Missed a checkmate',
  'missed-win': 'Missed winning material',
  inaccurate: 'Not the best move',
  none: '',
};

export interface Shape {
  orig: Square;
  dest?: Square;
  brush: 'green' | 'red' | 'blue' | 'yellow' | 'paleGrey';
}

export interface Verdict {
  outcome: 'good' | 'ok' | 'miss';
  category: Category; // the main lesson (none when good)
  categories: Category[]; // everything that applied
  headline: string;
  details: string[];
  shapes: Shape[];
  userSan: string;
  bestSan: string;
  bestLineSan: string[];
  loss: number; // drop in winning chances, 0-100
  tags: string[]; // blind-spot tags, e.g. "attacker:knight", "long-range"
}

/** What we learned from the engine after the user's move (score is for the opponent, who is to move). */
export interface AfterAnalysis {
  score: Score | null; // null when the user's move ended the game
  pv: string[];
  mated: boolean; // the user's move delivered checkmate
  stalemate: boolean;
}

export function gradeMove(pos: DrillPosition, move: Move, after: AfterAnalysis): Verdict {
  const best = pos.lines[0];
  const wpBest = winPct(best.score);
  const wpUser = after.mated ? 100 : after.stalemate ? 50 : 100 - winPct(after.score!);
  const loss = Math.max(0, wpBest - wpUser);
  const bestLineSan = lineToSan(pos.fen, best.pv, 6);
  const bestSan = bestLineSan[0] ?? best.uci;
  const playedBest = move.lan === best.uci || move.from + move.to + (move.promotion ?? '') === best.uci;

  const details: string[] = [];
  const notes: [Category, string][] = []; // explanations, tagged by the lesson they belong to
  const shapes: Shape[] = [{ orig: move.from, dest: move.to, brush: 'blue' }];
  const tags: string[] = [];
  const cats: Category[] = [];

  const afterChess = new Chess(move.after);
  const oppMate = after.score?.mate !== undefined && after.score.mate > 0;

  // 1. Allowed mate.
  if (oppMate && !(best.score.mate !== undefined && best.score.mate < 0)) {
    cats.push('allowed-mate');
    const line = lineToSan(move.after, after.pv, 6);
    notes.push(['allowed-mate', `After ${move.san}, they have checkmate: ${line.join(' ')}.`]);
    const first = after.pv[0];
    if (first) shapes.push({ orig: first.slice(0, 2) as Square, dest: first.slice(2, 4) as Square, brush: 'red' });
    tags.push('allowed-mate');
  }

  // 2. The moved piece can be taken on its new square.
  const safety = squareSafety(pos.fen, move);
  if (!safety.safe && move.piece !== 'k') {
    cats.push('hung-piece');
    notes.push(['hung-piece', explainHung(pos.fen, move, safety.attackers, safety.defenders, safety.line, -safety.net)]);
    for (const a of safety.attackers) shapes.push({ orig: a, dest: move.to, brush: 'red' });
    for (const d of safety.defenders) shapes.push({ orig: d, dest: move.to, brush: 'green' });
    tags.push(...attackerTags(safety.line, move.to));
  }

  // 3. A threat that was already there and is still there.
  const before = piecesInDanger(pos.fen) ?? [];
  for (const d of before) {
    if (d.square === move.from) continue; // the threatened piece moved away (judged above)
    const piece = afterChess.get(d.square);
    if (!piece || piece.color !== move.color) continue; // it's gone / was traded off
    const still = exchangeOn(afterChess, d.square);
    if (still.gain >= Math.min(2, d.gain) && (oppCaptures(after.pv[0], d.square) || still.gain >= 2)) {
      cats.push('ignored-threat');
      notes.push(['ignored-threat', explainThreat(pos, d)]);
      for (const a of d.attackers) shapes.push({ orig: a, dest: d.square, brush: 'red' });
      tags.push(...attackerTags(d.line, d.square));
      break;
    }
  }

  // 4. The move removed protection from another piece.
  if (!cats.includes('hung-piece') && !cats.includes('ignored-threat')) {
    const beforeSquares = new Set(before.map((d) => d.square));
    for (const row of afterChess.board()) {
      for (const p of row) {
        if (!p || p.color !== move.color || p.type === 'k' || p.square === move.to || beforeSquares.has(p.square)) continue;
        const ex = exchangeOn(afterChess, p.square);
        if (ex.gain >= 2 && oppCaptures(after.pv[0], p.square)) {
          cats.push('loosened-piece');
          notes.push([
            'loosened-piece',
            `Moving the ${NAME[move.piece]} away from ${move.from} left your ${pieceLabel(afterChess, p.square)} unprotected. ` +
              `${ex.line[0]?.san ?? 'A capture'} wins ${pointsText(ex.gain)}.`,
          ]);
          for (const a of afterChess.attackers(p.square, afterChess.turn())) shapes.push({ orig: a, dest: p.square, brush: 'red' });
          tags.push(...attackerTags(ex.line, p.square));
          break;
        }
      }
      if (cats.includes('loosened-piece')) break;
    }
  }

  // 5. Chances the user did not take.
  const userMated = after.mated;
  const bestMate = best.score.mate !== undefined && best.score.mate > 0 ? best.score.mate : null;
  // After the user's move it's the opponent's turn: a negative mate score means they get mated.
  const userMateIn = after.score?.mate !== undefined && after.score.mate < 0 ? -after.score.mate : null;
  const mateMissed =
    bestMate !== null && !playedBest && !userMated && (bestMate === 1 || userMateIn === null || userMateIn > bestMate + 1);
  const winSwing = bestMate === null ? materialSwing(pos.fen, best.pv) : 0;
  const winMissed = bestMate === null && !playedBest && !userMated && loss >= 8 && winSwing >= 2 && !isRecaptureOf(pos, best.uci);
  if (mateMissed) {
    cats.push('missed-mate');
    notes.push(['missed-mate', `${bestSan} was checkmate${bestMate! > 1 ? ` in ${bestMate}` : ''}: ${bestLineSan.join(' ')}.`]);
    tags.push('missed-mate');
    shapes.push({ orig: best.uci.slice(0, 2) as Square, dest: best.uci.slice(2, 4) as Square, brush: 'green' });
  } else if (winMissed) {
    cats.push('missed-win');
    notes.push(['missed-win', explainMissedWin(pos, bestSan, bestLineSan)]);
    tags.push('missed-win');
    shapes.push({ orig: best.uci.slice(0, 2) as Square, dest: best.uci.slice(2, 4) as Square, brush: 'green' });
  }

  let outcome: Verdict['outcome'];
  if (userMated || playedBest || loss < 5) outcome = 'good';
  else if (loss < 12 && cats.length === 0) outcome = 'ok';
  else outcome = 'miss';
  // A loose move that the engine shrugs off is not a miss.
  if (outcome === 'miss' && loss < 8 && !mateMissed) outcome = 'ok';
  // A chance counts only if you took it.
  if (mateMissed || winMissed) outcome = 'miss';

  if (outcome === 'miss' && cats.length === 0) {
    cats.push('inaccurate');
    const reply = lineToSan(move.after, after.pv, 4);
    notes.push([
      'inaccurate',
      `The engine prefers ${bestSan}. After ${move.san}, their best answer is ${reply[0] ?? '…'}` +
        (reply.length > 1 ? ` (${reply.join(' ')})` : '') +
        '.',
    ]);
    shapes.push({ orig: best.uci.slice(0, 2) as Square, dest: best.uci.slice(2, 4) as Square, brush: 'green' });
  }

  // The main lesson: the most serious thing that happened.
  const PRIORITY: Category[] = ['allowed-mate', 'missed-mate', 'hung-piece', 'ignored-threat', 'loosened-piece', 'missed-win', 'inaccurate'];
  cats.sort((a, b) => PRIORITY.indexOf(a) - PRIORITY.indexOf(b));
  notes.sort((a, b) => PRIORITY.indexOf(a[0]) - PRIORITY.indexOf(b[0]));
  details.push(...notes.map((n) => n[1]));
  const category: Category = outcome === 'good' ? 'none' : (cats[0] ?? 'none');
  const userMates = after.score?.mate !== undefined && after.score.mate < 0;
  const headline = makeHeadline(pos, outcome, category, move, bestSan, playedBest || userMated, userMates);
  if (outcome !== 'miss') {
    // The engine is fine with the move: whatever looked loose doesn't matter here.
    const looseNote =
      cats.includes('hung-piece') || cats.includes('ignored-threat') || cats.includes('loosened-piece')
        ? ["Something of yours can be taken after this move, but it doesn't matter here: your move is strong enough to allow it."]
        : [];
    details.length = 0;
    details.push(...praise(pos, move, outcome, bestSan, bestLineSan, after), ...looseNote);
    if (outcome === 'ok' && !playedBest) details.push(`Slightly better was ${bestSan}: ${bestLineSan.join(' ')}.`);
  }

  return {
    outcome,
    category,
    categories: cats,
    headline,
    details,
    shapes: outcome === 'good' ? shapes.filter((s) => s.brush !== 'red' || cats.length > 0) : shapes,
    userSan: move.san,
    bestSan,
    bestLineSan,
    loss,
    tags,
  };
}

function isRecaptureOf(pos: DrillPosition, uci: string): boolean {
  return Boolean(pos.last && pos.last.san.includes('x') && uci.slice(2, 4) === pos.last.to);
}

function oppCaptures(uci: string | undefined, sq: Square): boolean {
  return Boolean(uci && uci.slice(2, 4) === sq);
}

function attackerTags(line: ExchangeStep[], target: Square): string[] {
  const first = line[0];
  if (!first) return [];
  const tags = [`attacker:${first.piece}`];
  if ('brq'.includes(first.piece) && distance(first.from, target) >= 3) tags.push('long-range');
  return tags;
}

function list(chess: Chess, squares: Square[]): string {
  const names = squares.map((s) => `${NAME[chess.get(s)!.type]} on ${s}`);
  if (names.length <= 1) return names.join('');
  return names.slice(0, -1).join(', ') + ' and ' + names.at(-1);
}

function explainHung(
  fen: string,
  move: Move,
  attackers: Square[],
  defenders: Square[],
  line: ExchangeStep[],
  lost: number,
): string {
  const c = new Chess(fen);
  c.move(move);
  const piece = NAME[move.piece];
  const first = line[0];
  if (line.length === 1) {
    return `Nothing protects ${move.to}, and their ${list(c, attackers)} can take your ${piece} (${first?.san ?? ''}). You lose ${pointsText(lost)}.`;
  }
  if (first && VALUE[first.piece] < VALUE[move.piece]) {
    return `${move.to} is protected, but their ${NAME[first.piece]} on ${first.from} is worth less than your ${piece}. After ${line.map((s) => s.san).join(' ')} you're down ${pointsText(lost)}.`;
  }
  return `${move.to} is attacked ${attackers.length} time${attackers.length > 1 ? 's' : ''} and protected only ${defenders.length} time${defenders.length > 1 ? 's' : ''}. After ${line.map((s) => s.san).join(' ')} you're down ${pointsText(lost)}.`;
}

function explainThreat(pos: DrillPosition, d: Danger): string {
  const c = new Chess(pos.fen);
  const by = pos.last && d.attackers.includes(pos.last.to) ? ` Their last move ${pos.last.san} created this threat.` : '';
  const defended = d.defenders.length === 0 ? 'and nothing protects it' : `and protecting it with the ${list(c, d.defenders)} isn't enough`;
  return `Your ${pieceLabel(c, d.square)} was attacked by the ${list(c, d.attackers)}, ${defended}.${by} It needed to move or be protected.`;
}

function explainMissedWin(pos: DrillPosition, bestSan: string, line: string[]): string {
  const best = pos.lines[0];
  const swing = materialSwing(pos.fen, best.pv);
  const c = new Chess(pos.fen);
  const m = uciToMove(c, best.uci)!;
  if (m.captured) {
    const target = new Chess(pos.fen);
    const ex = exchangeOn(target, m.to);
    if (ex.gain > 0 && target.attackers(m.to, c.turn()).length === 0) {
      return `${bestSan} wins ${pointsText(swing)}: their ${NAME[m.captured]} on ${m.to} wasn't protected.`;
    }
  }
  return `${bestSan} wins ${pointsText(swing)}: ${line.join(' ')}.`;
}

function makeHeadline(
  pos: DrillPosition,
  outcome: Verdict['outcome'],
  cat: Category,
  move: Move,
  bestSan: string,
  exact: boolean,
  userMates: boolean,
): string {
  if (outcome === 'good') {
    if (pos.kind === 'opportunity' && pos.theme === 'mate') {
      if (exact) return 'You found the mate.';
      return userMates ? `${move.san} still mates, but ${bestSan} was quicker.` : `Good. ${bestSan} was mate, though.`;
    }
    if (pos.kind === 'opportunity') return exact ? 'You took your chance.' : 'Good: you keep the advantage.';
    if (pos.kind === 'threat') return 'Threat handled.';
    return 'Good, safe move.';
  }
  if (outcome === 'ok') {
    if (pos.kind === 'threat') return 'Threat handled. There was a slightly better move.';
    return `Fine. ${bestSan} was a little better.`;
  }
  return `${move.san}: ${CATEGORY_LABEL[cat]}.`;
}

function praise(
  pos: DrillPosition,
  move: Move,
  outcome: Verdict['outcome'],
  bestSan: string,
  line: string[],
  after: AfterAnalysis,
): string[] {
  if (pos.kind === 'opportunity') {
    if (move.san === bestSan) return [line.join(' ')];
    return [`The quickest was ${bestSan}: ${line.join(' ')}.`];
  }
  if (pos.kind === 'threat') {
    const d = [...(piecesInDanger(pos.fen) ?? [])].sort((a, b) => b.gain - a.gain)[0];
    if (!d) return [];
    const c = new Chess(pos.fen);
    const afterChess = new Chess(move.after);
    const still = d.square !== move.from && afterChess.get(d.square)?.color === move.color && exchangeOn(afterChess, d.square).gain > 0;
    if (still) {
      const reply = lineToSan(move.after, after.pv, 4);
      return [
        `Your ${pieceLabel(c, d.square)} is still attacked, but ${move.san} is strong enough to allow that${
          reply.length ? ` (likely: ${reply.join(' ')})` : ''
        }.`,
      ];
    }
    return [`Your ${pieceLabel(c, d.square)} was under attack, and ${move.san} dealt with it.`];
  }
  return outcome === 'good' ? ['Nothing urgent here, and you didn\'t give anything away.'] : [];
}

/** Short summary for the review queue and progress page. */
export function kindLabel(kind: PositionKind, theme?: Theme): string {
  if (kind === 'opportunity') return theme === 'mate' ? 'chance: mate' : 'chance: win material';
  if (kind === 'threat') return 'threat against you';
  return 'quiet';
}

export const TAG_LABEL: Record<string, string> = {
  'attacker:p': 'pawn attacks',
  'attacker:n': 'knight attacks',
  'attacker:b': 'bishop attacks',
  'attacker:r': 'rook attacks',
  'attacker:q': 'queen attacks',
  'attacker:k': 'king attacks',
  'long-range': 'long-range attacks (3+ squares away)',
  'allowed-mate': 'checkmate threats against you',
  'missed-mate': 'mates you could give',
  'missed-win': 'free material you could take',
};

export { VALUE };
