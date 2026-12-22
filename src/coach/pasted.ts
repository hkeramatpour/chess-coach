// Any game, pasted as a PGN: the engine in this browser goes through every move, and the review
// (comments, marks, key moments, a summary) is written from the engine's numbers by plain rules:
// the same rules that explain your moves in Fast move. No AI. Stored as 'cc.pasted' (synced).
import { Chess, type Move, type Square } from 'chess.js';
import type { Engine, Score } from '../engine.ts';
import { classifyPosition, compactLines, gradeMove, type CompactLine, type Category, type DrillPosition, type Verdict } from '../fastmove.ts';
import { lineToSan, NAME, pieceLabel, piecesInDanger, pointsText, squareSafety, winPct } from '../chesslib.ts';
import { markDirty } from '../sync.ts';
import { store } from '../store.ts';
import type { GameMove, GameReview, MoveMark, WhiteScore } from './types.ts';

const KEY = 'cc.pasted';
export const PASTE_DEPTH = 12;

export interface PastedGame {
  id: string;
  added: number; // ms
  pgn: string;
  me: 'white' | 'black';
  white: { name: string; rating: number };
  black: { name: string; rating: number };
  result: GameReview['result'];
  how: string;
  date: string; // YYYY-MM-DD
  timeControl: string;
  opening: string;
  url: string;
  /** A game played here against the engine at this level. */
  bot?: number;
  /** Engine lines (best two) for the position before each move, and the final position: null when the game was over. */
  analysis: (CompactLine[] | null)[];
  /** The review, written once the analysis is complete (it takes a few seconds, so it is kept). */
  review?: StoredReview;
}

export type StoredReview = Pick<GameReview, 'me' | 'headline' | 'story' | 'strengths' | 'weaknesses' | 'lessons' | 'moves'>;

/** What a pasted text holds, before you say which side you were. */
export interface ParsedGame {
  pgn: string;
  sans: string[];
  white: { name: string; rating: number };
  black: { name: string; rating: number };
  resultTag: string; // 1-0, 0-1, 1/2-1/2, *
  termination: string;
  date: string;
  timeControl: string;
  opening: string;
  url: string;
  guess: 'white' | 'black' | null; // from your chess.com username in Settings
}

// ---------------------------------------------------------------- storage

export function pastedGames(): Record<string, PastedGame> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, PastedGame>;
  } catch {
    return {};
  }
}
function saveAll(all: Record<string, PastedGame>) {
  localStorage.setItem(KEY, JSON.stringify(all));
  markDirty();
}
function savePasted(g: PastedGame) {
  const all = pastedGames();
  all[g.id] = g;
  saveAll(all);
}
export function deletePasted(id: string) {
  const all = pastedGames();
  delete all[id];
  saveAll(all);
}
export function historyOf(pgn: string): Move[] {
  const c = new Chess();
  c.loadPgn(pgn);
  return c.history({ verbose: true });
}
/** Positions analysed so far, out of how many (moves + the final position). */
export function progressOf(g: PastedGame): { done: number; total: number } {
  return { done: g.analysis.length, total: historyOf(g.pgn).length + 1 };
}
export const isDone = (g: PastedGame) => {
  const p = progressOf(g);
  return p.done >= p.total;
};
/** Analysed and reviewed: ready to open. */
export const isReady = (g: PastedGame) => !!g.review && g.review.me === g.me;

// ---------------------------------------------------------------- reading a PGN

const tag = (pgn: string, name: string) => new RegExp(`\\[${name} "([^"]*)"\\]`).exec(pgn)?.[1]?.trim() ?? '';

function hash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

/** Read the first game in a pasted text. Throws an Error with a plain message if it can't. */
export function parsePgn(text: string): ParsedGame {
  let pgn = text.replace(/\r/g, '').trim();
  if (!pgn) throw new Error('Paste a game first.');
  // Only the first game when several were pasted.
  const second = pgn.search(/\n\s*\n\[Event /);
  if (second > 0) pgn = pgn.slice(0, second).trim();
  const c = new Chess();
  try {
    c.loadPgn(pgn);
  } catch (e) {
    void e;
    throw new Error('This doesn\'t read as a chess game. Copy the game\'s PGN (the text with [White "…"] and the moves, like 1. e4 e5 2. Nf3) and paste all of it here.');
  }
  if (tag(pgn, 'SetUp') === '1' || tag(pgn, 'FEN')) throw new Error('Only games from the normal starting position can be reviewed.');
  const sans = c.history();
  if (sans.length < 2) throw new Error('The game has no moves. Paste the whole PGN, with the moves.');
  const num = (s: string) => Number(s) || 0;
  const white = { name: tag(pgn, 'White') || 'White', rating: num(tag(pgn, 'WhiteElo')) };
  const black = { name: tag(pgn, 'Black') || 'Black', rating: num(tag(pgn, 'BlackElo')) };
  const d = (tag(pgn, 'UTCDate') || tag(pgn, 'Date')).replace(/\./g, '-');
  const date = /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : new Date().toISOString().slice(0, 10);
  const tc = /^(\d+)(?:\+(\d+))?$/.exec(tag(pgn, 'TimeControl'));
  const timeControl = tc ? `${Math.round(num(tc[1]) / 6) / 10} min${num(tc[2]) ? ` + ${tc[2]}` : ''}` : '';
  const eco = /\/openings\/([^"?]+)/.exec(tag(pgn, 'ECOUrl'))?.[1]?.replace(/-/g, ' ') ?? '';
  const opening = tag(pgn, 'Opening') || eco;
  const link = [tag(pgn, 'Link'), tag(pgn, 'Site')].find((s) => /^https:\/\/(www\.)?(chess\.com|lichess\.org)\//.test(s)) ?? '';
  const user = store.settings().username.trim().toLowerCase();
  const guess = user && white.name.toLowerCase() === user ? 'white' : user && black.name.toLowerCase() === user ? 'black' : null;
  return { pgn, sans, white, black, resultTag: tag(pgn, 'Result') || '*', termination: tag(pgn, 'Termination'), date, timeControl, opening, url: link, guess };
}

function resultFor(p: ParsedGame, me: 'white' | 'black', mated: boolean): { result: GameReview['result']; how: string } {
  const r = p.resultTag;
  const result: GameReview['result'] = r === '1/2-1/2' ? 'draw' : r === '1-0' ? (me === 'white' ? 'win' : 'loss') : r === '0-1' ? (me === 'black' ? 'win' : 'loss') : 'none';
  const t = p.termination.toLowerCase();
  const how = mated
    ? 'by checkmate'
    : /time|timeout/.test(t)
      ? 'on time'
      : /resign/.test(t)
        ? 'by resignation'
        : /abandon/.test(t)
          ? 'by leaving the game'
          : /repetition/.test(t)
            ? 'by repetition'
            : /stalemate/.test(t)
              ? 'by stalemate'
              : /agree/.test(t)
                ? 'by agreement'
                : /insufficient/.test(t)
                  ? 'insufficient material'
                  : result === 'none'
                    ? '(no result in the game)'
                    : '';
  return { result, how };
}

/** Keep the game (it is analysed next). Returns its id. */
export function addPasted(p: ParsedGame, me: 'white' | 'black', extra: { bot?: number; salt?: string } = {}): string {
  const c = new Chess();
  c.loadPgn(p.pgn);
  const id = 'pg' + hash(p.sans.join(' ') + p.white.name + p.black.name + p.date + (extra.salt ?? ''));
  const old = pastedGames()[id];
  const { result, how } = resultFor(p, me, c.isCheckmate());
  savePasted({
    id,
    added: old?.added ?? Date.now(),
    pgn: p.pgn,
    me,
    white: p.white,
    black: p.black,
    result,
    how,
    date: p.date,
    timeControl: p.timeControl,
    opening: p.opening,
    url: p.url,
    bot: extra.bot,
    analysis: old?.analysis ?? [],
    review: old?.me === me ? old.review : undefined,
  });
  return id;
}

// ---------------------------------------------------------------- the analysis

let engineRef: { engine: Engine; ready: Promise<void>; pauseOthers: (p: boolean) => void } | null = null;
let running = false;
const listeners = new Set<(id: string) => void>();

export function setPasteEngine(engine: Engine, ready: Promise<void>, pauseOthers: (p: boolean) => void) {
  engineRef = { engine, ready, pauseOthers };
}
/** Called after every analysed position (with the game's id). Returns the unsubscribe. */
export function onPasteProgress(fn: (id: string) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Analyse every pasted game that isn't finished, oldest first. Safe to call often. */
export async function runPasteAnalysis() {
  if (running || !engineRef) return;
  running = true;
  const { engine, ready, pauseOthers } = engineRef;
  try {
    await ready;
    for (;;) {
      const g = Object.values(pastedGames())
        .sort((a, b) => a.added - b.added)
        .find((x) => !isReady(x));
      if (!g) break;
      if (isDone(g)) {
        const review = await buildReview(g);
        const fresh = pastedGames()[g.id];
        if (fresh && fresh.me === g.me) {
          fresh.review = review;
          savePasted(fresh);
        }
        for (const fn of listeners) fn(g.id);
        continue;
      }
      pauseOthers(true);
      const history = historyOf(g.pgn);
      const fens = [history[0]?.before ?? new Chess().fen(), ...history.map((m) => m.after)];
      const i = g.analysis.length;
      const chess = new Chess(fens[i]);
      let lines: CompactLine[] | null = null;
      if (!chess.isGameOver()) {
        const a = await engine.analyse(fens[i], { depth: PASTE_DEPTH, multipv: 2 });
        lines = compactLines(a.lines).map((l) => ({ ...l, pv: l.pv.slice(0, 8) }));
      }
      const fresh = pastedGames()[g.id];
      if (!fresh) continue; // deleted meanwhile
      if (fresh.analysis.length === i) {
        fresh.analysis.push(lines);
        // Save often enough to resume after a reload, not on every position.
        const all = pastedGames();
        all[g.id] = fresh;
        localStorage.setItem(KEY, JSON.stringify(all));
        if (i % 10 === 0 || isDone(fresh)) markDirty();
      }
      for (const fn of listeners) fn(g.id);
    }
  } finally {
    running = false;
    pauseOthers(false);
  }
}

// ---------------------------------------------------------------- the review

const flip = (s: Score): Score => (s.mate !== undefined ? { mate: -s.mate } : { cp: -s.cp });
const clockRe = /\[%clk (\d+):(\d+):(\d+(?:\.\d+)?)\]/g;

/** A pasted game's review, in the same shape as Claude's. */
export interface PastedReview extends GameReview {
  pasted: true;
}

const LESSON: Partial<Record<Category, string>> = {
  'hung-piece': 'Before you let go of a piece, look at its new square: can they take it there, and is it protected enough?',
  'ignored-threat': 'After each of their moves, ask first: what does it attack? Many of the points you lost were already attacked before you moved.',
  'loosened-piece': 'When a piece moves away, look at what it was protecting: that piece may be left alone.',
  'allowed-mate': 'Before every move, look at the checks they could give next: some of them were mate.',
  'missed-mate': 'Look at your checks first: some of them were mate.',
  'missed-win': 'After each of their moves, ask: can I take something for free? They left material you could have won.',
  inaccurate: 'Several moves gave a little away without losing anything at once: in quiet positions, improve your worst piece or make a plan before you move.',
};
const WEAK: Partial<Record<Category, (n: number) => string>> = {
  'hung-piece': (n) => `${n === 1 ? 'Once' : `${n} times`} you moved a piece to a square where it could be taken`,
  'ignored-threat': (n) => `${n === 1 ? 'Once' : `${n} times`} a piece of yours was attacked and you didn't save it`,
  'loosened-piece': (n) => `${n === 1 ? 'Once' : `${n} times`} a move took protection away from another piece`,
  'allowed-mate': (n) => `${n === 1 ? 'Once' : `${n} times`} you allowed a checkmate`,
  'missed-mate': (n) => `${n === 1 ? 'Once' : `${n} times`} you missed a checkmate`,
  'missed-win': (n) => `${n === 1 ? 'Once' : `${n} times`} you missed a chance to win material`,
  inaccurate: (n) => `${n === 1 ? 'One move' : `${n} moves`} gave away a lot without an obvious reason`,
};

const markOf = (loss: number): MoveMark | undefined => (loss >= 20 ? 'blunder' : loss >= 10 ? 'mistake' : loss >= 5 ? 'inaccuracy' : undefined);
const label = (ply: number, san: string) => `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '…'} ${san}`;
const pawnsText = (cp: number) => {
  const p = Math.abs(cp) / 100;
  return p >= 1.5 ? `about ${Math.round(p)} pawn${Math.round(p) === 1 ? '' : 's'}` : 'a little';
};

export function pastedReview(g: PastedGame): PastedReview | null {
  if (!isReady(g)) return null;
  const { me, headline, story, strengths, weaknesses, lessons, moves } = g.review!;
  return { id: g.id, url: g.url, date: g.date, timeControl: g.timeControl, me, white: g.white, black: g.black, result: g.result, how: g.how, opening: g.opening, headline, story, strengths, weaknesses, lessons, moves, pasted: true };
}

/** The position before move `ply` (1 = White's first), as a practice position: for "Try it". */
export function positionAt(g: PastedGame, ply: number, history = historyOf(g.pgn)): DrillPosition {
  const m = history[ply - 1];
  const before = g.analysis[ply - 1] ?? [];
  const prev = history[ply - 2];
  const last = prev ? { from: prev.from, to: prev.to, san: prev.san } : undefined;
  const cls = before.length >= 2 ? classifyPosition(m.before, last, before) : null;
  return {
    id: `${g.id}-${ply}`,
    fen: m.before,
    last,
    source: { type: 'mygame', url: g.url, opponent: g.me === 'white' ? g.black.name : g.white.name, moveNo: Math.ceil(ply / 2), played: m.san, date: Date.parse(g.date + 'T12:00:00Z') },
    kind: cls?.kind ?? (new Chess(m.before).inCheck() ? 'threat' : 'quiet'),
    theme: cls?.theme,
    lines: before.length ? before : [{ uci: m.lan, score: { cp: 0 }, pv: [m.lan] }],
  };
}

const breathe = () => new Promise((r) => setTimeout(r, 0));

/** Write the review from the analysis: a comment on every move, the marks, the summary. */
export async function buildReview(g: PastedGame): Promise<StoredReview> {
  const history = historyOf(g.pgn);
  const A = g.analysis;
  const myColor = g.me[0] as 'w' | 'b';
  const clocks = [...g.pgn.matchAll(clockRe)].map((m) => Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]));
  const hasClocks = clocks.length === history.length;
  const tc = /^(\d+(?:\.\d+)?) min(?: \+ (\d+))?/.exec(g.timeControl);
  const base = tc ? Number(tc[1]) * 60 : undefined;
  const inc = tc?.[2] ? Number(tc[2]) : 0;

  const moves: GameMove[] = [];
  const verdicts: (Verdict | null)[] = [];
  for (let i = 0; i < history.length; i++) {
    if (i % 4 === 3) await breathe(); // keep the page responsive
    const m = history[i];
    const ply = i + 1;
    const mine = m.color === myColor;
    const before = A[i] ?? [];
    const afterLines = A[i + 1];
    const afterChess = new Chess(m.after);
    const mated = afterChess.isCheckmate();
    const after = { score: afterLines?.[0]?.score ?? null, pv: afterLines?.[0]?.pv ?? [], mated, stalemate: afterChess.isStalemate() };
    // Your moves get the full explanation; for theirs, the loss is enough (and much quicker).
    const verdict = mine ? gradeMove(positionAt(g, ply, history), m, after) : null;
    const best = before[0]?.score;
    const rawLoss = verdict ? verdict.loss : best ? Math.max(0, winPct(best) - (mated ? 100 : after.stalemate ? 50 : after.score ? 100 - winPct(after.score) : 50)) : 0;
    const scoreAfterMover: Score = mated ? { mate: 1 } : afterLines?.[0] ? flip(afterLines[0].score) : { cp: 0 };
    const evalW = (m.color === 'w' ? scoreAfterMover : flip(scoreAfterMover)) as WhiteScore;
    const loss = Math.round(rawLoss * 10) / 10;
    const bestUci = before[0]?.uci;
    const bestSan = bestUci ? (lineToSan(m.before, [bestUci], 1)[0] ?? bestUci) : '';
    let mark = markOf(loss);
    if (verdict && mark && (verdict.category === 'missed-mate' || verdict.category === 'missed-win')) mark = 'missed';
    const clock = hasClocks ? clocks[i] : undefined;
    const prevOwn = hasClocks ? (i >= 2 ? clocks[i - 2] : base) : undefined;
    const spent = clock !== undefined && prevOwn !== undefined ? Math.max(0, Math.round((prevOwn - clock + inc) * 10) / 10) : undefined;
    moves.push({
      ply,
      san: m.san,
      uci: m.lan,
      clock,
      spent,
      eval: evalW,
      best: bestUci && bestUci !== m.lan ? { san: bestSan, uci: bestUci } : undefined,
      loss,
      mark,
      comment: verdict ? myComment(verdict, m.lan === bestUci) : theirComment(m, loss, bestSan, afterLines?.[0] ? lineToSan(m.after, afterLines[0].pv, 3) : []),
    });
    verdicts.push(verdict);
  }

  // Key moments: your big mistakes and missed chances, and their blunders; at most six, biggest first.
  const keyPlies = moves
    .filter((x) => ((x.ply % 2 === 1) === (g.me === 'white') ? x.loss >= 10 : x.loss >= 20))
    .sort((a, b) => b.loss - a.loss)
    .slice(0, 6)
    .map((x) => x.ply);
  for (const x of moves) if (keyPlies.includes(x.ply)) x.key = true;

  return { me: g.me, ...summary(g, moves, verdicts, hasClocks), moves };
}

function myComment(v: Verdict, exact: boolean): string {
  if (v.outcome === 'good') {
    const extra = v.details.filter((d) => !/^Nothing urgent here/.test(d));
    return [v.headline, ...extra, exact ? 'The engine\'s choice too.' : ''].filter(Boolean).join(' ');
  }
  return [v.headline, ...v.details].join(' ');
}

/** Their move: was it a mistake, and what does it attack? (The question to ask after every move of theirs.) */
function theirComment(m: Move, loss: number, bestSan: string, reply: string[]): string {
  const out: string[] = [];
  if (m.captured) out.push(`They take your ${NAME[m.captured]}.`);
  if (m.promotion) out.push(`Their pawn becomes a ${NAME[m.promotion]}.`);
  const after = new Chess(m.after);
  if (after.isCheckmate()) return [...out, 'Checkmate.'].join(' ');
  if (loss >= 10) {
    out.push(`${loss >= 20 ? 'A big mistake' : 'A mistake'} by your opponent${bestSan && bestSan !== m.san ? ` (${bestSan} was better)` : ''}.`);
    const safety = squareSafety(m.before, m);
    if (!safety.safe && m.piece !== 'k') out.push(`Their ${NAME[m.piece]} on ${m.to} can be taken.`);
    if (reply.length) out.push(`Your best answer was ${reply[0]}${reply.length > 1 ? ` (${reply.join(' ')})` : ''}.`);
  }
  if (after.inCheck()) out.push('Check: you have to deal with it first.');
  const beforeDanger = new Set((piecesInDanger(flipFen(m.before)) ?? []).map((d) => d.square as string));
  const danger = (piecesInDanger(m.after) ?? []).filter((d) => !beforeDanger.has(d.square)).sort((a, b) => b.gain - a.gain)[0];
  if (danger) {
    out.push(`What does it attack? Your ${pieceLabel(after, danger.square as Square)}: ${danger.line[0]?.san ?? 'a capture'} would win ${pointsText(danger.gain)}.`);
  } else if (!after.inCheck() && loss < 10) {
    out.push('What does it attack? Nothing new of yours is in danger.');
  }
  return out.join(' ');
}

/** The same position with you to move (to compare what was attacked before their move). */
function flipFen(fen: string): string {
  const p = fen.split(' ');
  p[1] = p[1] === 'w' ? 'b' : 'w';
  p[3] = '-';
  return p.join(' ');
}

function summary(g: PastedGame, moves: GameMove[], verdicts: (Verdict | null)[], hasClocks: boolean) {
  const isMine = (x: GameMove) => (x.ply % 2 === 1) === (g.me === 'white');
  const mine = moves.filter(isMine);
  const theirs = moves.filter((x) => !isMine(x));
  const big = (xs: GameMove[]) => xs.filter((x) => x.loss >= 10).length;
  const myView = (s: WhiteScore) => {
    const cp = s.mate !== undefined ? (s.mate > 0 ? 10000 : -10000) : s.cp;
    return g.me === 'white' ? cp : -cp;
  };
  const RES = { win: 'You won', loss: 'You lost', draw: 'A draw', none: 'The game ended' } as const;
  const side = g.me === 'white' ? 'White' : 'Black';
  const n = Math.ceil(moves.length / 2);

  const worst = [...mine].sort((a, b) => b.loss - a.loss)[0];
  const worstV = worst ? verdicts[worst.ply - 1] : null;
  let headline = `${RES[g.result]}${g.how && g.result !== 'none' ? ` ${g.how}` : ''}, with ${side}, in ${n} moves.`;
  if (worst && worst.loss >= 20 && worstV) headline += ` The turning point was ${label(worst.ply, worst.san)}: ${worstV.headline.replace(/^[^:]*: /, '').replace(/\.$/, '').toLowerCase()}.`;
  else if (big(mine) === 0) headline += ' A clean game from you: no big mistakes.';

  const story: string[] = [];
  const at = moves[Math.min(moves.length, 20) - 1];
  if (at) {
    const cp = myView(at.eval);
    story.push(
      `The opening: after move ${Math.ceil(at.ply / 2)}, ${Math.abs(cp) < 60 ? 'the game was about equal' : cp > 0 ? `you were better (by ${pawnsText(cp)})` : `you were worse (by ${pawnsText(cp)})`}.`,
    );
  }
  const peak = [...moves].sort((a, b) => myView(b.eval) - myView(a.eval))[0];
  if (peak && myView(peak.eval) >= 200) story.push(`Your best moment: after ${label(peak.ply, peak.san)} you were ahead by ${myView(peak.eval) >= 10000 ? 'a forced mate' : pawnsText(myView(peak.eval))}.`);
  story.push(
    `You made ${big(mine) || 'no'} big mistake${big(mine) === 1 ? '' : 's'} (marked ? and ??) and ${mine.filter((x) => x.loss >= 5 && x.loss < 10).length} smaller ones; your opponent made ${big(theirs) || 'no'} big mistake${big(theirs) === 1 ? '' : 's'}.`,
  );
  if (hasClocks) {
    const slow = [...mine].filter((x) => x.spent !== undefined).sort((a, b) => b.spent! - a.spent!)[0];
    const low = mine.find((x) => x.clock !== undefined && x.clock < 60);
    const parts: string[] = [];
    if (slow && slow.spent! >= 30) parts.push(`Your longest think was ${label(slow.ply, slow.san)} (${Math.round(slow.spent!)} seconds).`);
    if (low) parts.push(`From ${label(low.ply, low.san)} you had less than a minute left${mine.filter((x) => x.ply >= low.ply && x.loss >= 10).length ? `, and ${mine.filter((x) => x.ply >= low.ply && x.loss >= 10).length} of your big mistakes came after that` : ''}.`);
    if (parts.length) story.push(parts.join(' '));
  }

  // What went wrong: the lessons the rules found, most frequent first.
  const counts = new Map<Category, number[]>();
  for (const v of verdicts) if (v && v.outcome === 'miss') counts.set(v.category, [...(counts.get(v.category) ?? []), verdicts.indexOf(v) + 1]);
  const sorted = [...counts.entries()].filter(([c]) => WEAK[c]).sort((a, b) => b[1].length - a[1].length);
  const weaknesses = sorted.map(([c, plies]) => `${WEAK[c]!(plies.length)} (${plies.map((p) => label(p, moves[p - 1].san)).join(', ')}).`);
  const lessons = sorted.slice(0, 2).map(([c]) => LESSON[c]!);
  if (hasClocks && mine.some((x) => x.clock !== undefined && x.clock < 60) && g.result === 'loss') lessons.push('Keep time for the end: spend it on the moves where something is attacked, and play quickly when nothing is.');

  const strengths: string[] = [];
  const clean = mine.filter((x) => x.loss < 5).length;
  if (mine.length) strengths.push(`${Math.round((clean / mine.length) * 100)}% of your moves were as good as the engine's or close to it (${clean} of ${mine.length}).`);
  const chances = theirs.filter((x) => x.loss >= 10);
  const punished = chances.filter((x) => {
    const reply = moves[x.ply];
    return reply && reply.loss < 5;
  }).length;
  if (chances.length) strengths.push(`Your opponent made ${chances.length} big mistake${chances.length === 1 ? '' : 's'}; you answered ${punished === chances.length ? 'every one' : `${punished}`} with a good move.`);
  if (!counts.has('hung-piece') && mine.length >= 10) strengths.push('You never moved a piece to a square where it could simply be taken.');

  return { headline, story, strengths, weaknesses, lessons };
}
