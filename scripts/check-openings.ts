// Checks opening lessons, so nothing in them is illegal or recommends a bad move.
//
//   node --experimental-strip-types scripts/check-openings.ts [openingId] [--engine] [--depth N] [--lines id1,id2]
//
// Without --engine: structure only (legal moves, branch points, idea ids, marks).
// With --engine: Stockfish rates every move and every "why not" alternative.
// Errors make the script fail; warnings are for a human to read and judge.
import { Chess } from 'chess.js';
import { Engine } from '../src/engine.ts';
import { winPct } from '../src/chesslib.ts';
import { IDEA_BY_ID } from '../src/openings/ideas.ts';
import { OPENINGS, fullNotes, resolve, moveNumber, sideOf } from '../src/openings/model.ts';
import type { Opening } from '../src/openings/types.ts';
import { nodeTransport } from './node-engine.ts';

const args = process.argv.slice(2);
const useEngine = args.includes('--engine');
const depthArg = args.indexOf('--depth');
const DEPTH = depthArg >= 0 ? Number(args[depthArg + 1]) : 14;
const linesArg = args.indexOf('--lines');
/** --lines a,b: check only these lines with the engine, and skip the section checks (for work in progress). */
const onlyLines = linesArg >= 0 ? new Set(args[linesArg + 1].split(',')) : null;
const only = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--depth' && args[i - 1] !== '--lines');

const errors: string[] = [];
const warnings: string[] = [];
const MARK = /^[a-h][1-8]([a-h][1-8])?(:(green|red|blue|yellow))?$/;

function checkStructure(op: Opening) {
  const ids = new Set<string>();
  op.lines.forEach((l, i) => {
    const where = `${op.id}/${l.id}`;
    if (ids.has(l.id)) errors.push(`${where}: duplicate line id`);
    ids.add(l.id);
    if (i === 0 && (l.kind !== 'main' || l.from)) errors.push(`${where}: the first line must be the main line, without "from"`);
    if (i > 0 && !l.from) errors.push(`${where}: needs "from"`);
    if (l.from) {
      const parent = op.lines.slice(0, i).find((p) => p.id === l.from!.line);
      if (!parent) errors.push(`${where}: parent "${l.from.line}" must exist and come earlier`);
      else {
        const plen = fullNotes(op, parent.id).length;
        if (l.from.ply > plen) errors.push(`${where}: branches at ply ${l.from.ply}, but "${parent.id}" has only ${plen} moves`);
        const pmove = fullNotes(op, parent.id)[l.from.ply]?.note.san;
        if (pmove === l.moves[0]?.san) errors.push(`${where}: starts with the same move as its parent (${pmove})`);
      }
    }
    if (!l.moves.length) errors.push(`${where}: no moves`);
    if (!l.plan?.trim()) errors.push(`${where}: no plan`);
    let steps;
    try {
      steps = resolve(op, l.id);
    } catch (e) {
      errors.push((e as Error).message);
      return;
    }
    const offset = steps.length - l.moves.length;
    l.moves.forEach((n, j) => {
      const s = steps[offset + j];
      const at = `${where} ${moveNumber(offset + j)}${n.san}`;
      if (s.san !== n.san) errors.push(`${at}: write it as "${s.san}"`);
      if (!n.why?.trim()) errors.push(`${at}: no "why"`);
      for (const id of n.ideas ?? []) if (!IDEA_BY_ID[id]) errors.push(`${at}: unknown idea "${id}"`);
      for (const m of n.marks ?? []) if (!MARK.test(m)) errors.push(`${at}: bad mark "${m}"`);
      for (const alt of n.whyNot ?? []) {
        try {
          const san = new Chess(s.fenBefore).move(alt.san).san;
          if (san !== alt.san) errors.push(`${at}: why-not "${alt.san}" should be written "${san}"`);
          if (san === s.san) errors.push(`${at}: why-not "${alt.san}" is the book move itself`);
        } catch {
          errors.push(`${at}: why-not "${alt.san}" is illegal here`);
        }
      }
    });
  });
}

/** The pawn-structure pictures: a real position, valid marks and ideas, and words for both plans. */
function checkStructures(op: Opening) {
  const byId = new Map(op.lines.map((l) => [l.id, l]));
  for (const st of op.structures ?? []) {
    const at = `${op.id}/structures/${st.id}`;
    const l = byId.get(st.at.line);
    if (!l) errors.push(`${at}: no line "${st.at.line}"`);
    else if (st.at.ply !== undefined && (st.at.ply < 1 || st.at.ply > resolve(op, l.id).length)) errors.push(`${at}: ply ${st.at.ply} is outside "${l.id}"`);
    if (!st.name?.trim() || !st.howYouGetThere?.trim() || !st.yourPlan?.trim() || !st.theirPlan?.trim()) errors.push(`${at}: needs a name, howYouGetThere, yourPlan and theirPlan`);
    for (const id of st.ideas ?? []) if (!IDEA_BY_ID[id]) errors.push(`${at}: unknown idea "${id}"`);
    for (const m of st.marks ?? []) if (!MARK.test(m)) errors.push(`${at}: bad mark "${m}"`);
  }
}

/** "Mistakes to exploit" and "Other defences": every opening needs both. */
function checkSections(op: Opening) {
  checkStructures(op);
  if (op.light) {
    // A short course: lines, an overview and a cheat sheet are enough.
    const cs = op.cheatSheet ?? [];
    if (cs.length < 3 || cs.length > 6) errors.push(`${op.id}: the cheat sheet needs 3–6 points (has ${cs.length})`);
    return;
  }
  const byId = new Map(op.lines.map((l) => [l.id, l]));
  const listed = (id: string, where: string) => {
    const l = byId.get(id);
    if (!l) errors.push(`${op.id}/${where}: no line "${id}"`);
    else if (!l.summary?.trim()) errors.push(`${op.id}/${id}: listed in ${where}, so it needs a "summary"`);
    return l;
  };
  if (!op.mistakes?.length) errors.push(`${op.id}: no "mistakes" (mistakes to exploit)`);
  if (!op.defences?.length) errors.push(`${op.id}: no "defences" (the opponent's other replies)`);
  for (const t of op.mistakes ?? []) {
    if (!t.title?.trim() || !t.text?.trim()) errors.push(`${op.id}/mistakes/${t.id}: needs a title and text`);
    if (t.idea && !IDEA_BY_ID[t.idea]) errors.push(`${op.id}/mistakes/${t.id}: unknown idea "${t.idea}"`);
    for (const id of t.lines) {
      if (!listed(id, `mistakes/${t.id}`)) continue;
      const theirs = fullNotes(op, id).some((n, i) => n.note.mistake && sideOf(i) !== op.side);
      if (!theirs) errors.push(`${op.id}/${id}: listed as a mistake to exploit, but no opponent move in it is marked "mistake"`);
    }
  }
  if (!op.trapsToAvoid?.length) errors.push(`${op.id}: no "trapsToAvoid" (your own common mistakes)`);
  for (const t of op.trapsToAvoid ?? []) {
    if (!t.title?.trim() || !t.text?.trim()) errors.push(`${op.id}/trapsToAvoid/${t.id}: needs a title and text`);
    if (t.idea && !IDEA_BY_ID[t.idea]) errors.push(`${op.id}/trapsToAvoid/${t.id}: unknown idea "${t.idea}"`);
    for (const id of t.lines) {
      if (!listed(id, `trapsToAvoid/${t.id}`)) continue;
      const yours = fullNotes(op, id).some((n, i) => n.note.mistake && sideOf(i) === op.side);
      if (!yours) errors.push(`${op.id}/${id}: listed as a trap to avoid, but none of your moves in it is marked "mistake"`);
    }
  }
  const cs = op.cheatSheet ?? [];
  if (cs.length < 3 || cs.length > 6) errors.push(`${op.id}: the cheat sheet needs 3–6 points (has ${cs.length})`);
  if (!op.keyPositions?.length) errors.push(`${op.id}: no "keyPositions"`);
  for (const k of op.keyPositions ?? []) {
    const at = `${op.id}/keyPositions/${k.id}`;
    const l = byId.get(k.at.line);
    if (!l) {
      errors.push(`${at}: no line "${k.at.line}"`);
      continue;
    }
    const steps = resolve(op, l.id);
    if (k.at.ply < 0 || k.at.ply > steps.length) errors.push(`${at}: ply ${k.at.ply} is outside "${l.id}" (${steps.length} moves)`);
    else if (sideOf(k.at.ply) !== op.side) errors.push(`${at}: it must be your move in the position (ply ${k.at.ply} is the opponent's)`);
    else {
      const fen = k.at.ply === 0 ? new Chess().fen() : steps[k.at.ply - 1].fenAfter;
      if (!k.answers.length) errors.push(`${at}: no answers`);
      for (const a of k.answers) {
        try {
          const san = new Chess(fen).move(a).san;
          if (san !== a) errors.push(`${at}: answer "${a}" should be written "${san}"`);
        } catch {
          errors.push(`${at}: answer "${a}" is illegal`);
        }
      }
    }
    if (!k.question?.trim() || !k.explain?.trim()) errors.push(`${at}: needs a question and an explanation`);
    for (const id of k.ideas ?? []) if (!IDEA_BY_ID[id]) errors.push(`${at}: unknown idea "${id}"`);
    for (const m of k.marks ?? []) if (!MARK.test(m)) errors.push(`${at}: bad mark "${m}"`);
  }
  if (!op.modelGames?.length) errors.push(`${op.id}: no "modelGames"`);
  for (const g of op.modelGames ?? []) {
    const at = `${op.id}/modelGames/${g.id}`;
    if (!g.source?.trim()) errors.push(`${at}: needs a source`);
    const c = new Chess();
    g.moves.forEach((n, i) => {
      try {
        const san = c.move(n.san).san;
        if (san !== n.san) errors.push(`${at} ${moveNumber(i)}${n.san}: write it as "${san}"`);
      } catch {
        errors.push(`${at} ${moveNumber(i)}${n.san}: illegal`);
      }
      if (!n.why?.trim()) errors.push(`${at} ${moveNumber(i)}${n.san}: no "why"`);
      for (const id of n.ideas ?? []) if (!IDEA_BY_ID[id]) errors.push(`${at} ${moveNumber(i)}${n.san}: unknown idea "${id}"`);
      for (const m of n.marks ?? []) if (!MARK.test(m)) errors.push(`${at} ${moveNumber(i)}${n.san}: bad mark "${m}"`);
    });
  }
  for (const id of op.defences ?? []) {
    const l = listed(id, 'defences');
    if (!l?.from) continue;
    if (sideOf(l.from.ply) === op.side) errors.push(`${op.id}/${id}: listed as a defence, but its first move is yours, not the opponent's`);
  }
}

async function checkWithEngine(op: Opening, engine: Engine) {
  const cache = new Map<string, number>(); // depth|fen -> win% for the side to move
  const evalFen = async (fen: string, depth = DEPTH): Promise<number> => {
    const c = new Chess(fen);
    if (c.isCheckmate()) return 0;
    if (c.isDraw() || c.isStalemate()) return 50;
    const key = `${depth}|${fen}`;
    if (!cache.has(key)) cache.set(key, winPct((await engine.analyse(fen, { depth })).lines[0].score));
    return cache.get(key)!;
  };
  // win% the mover gives away with this move, compared with the engine's best.
  // Near the 5% and 8% lines a shallow search flips from run to run, so borderline
  // results are searched 4 plies deeper and the deeper answer counts.
  const lossOf = async (before: string, after: string) => {
    const loss = (await evalFen(before)) - (100 - (await evalFen(after)));
    if (loss < 4.5 || loss > 10.5) return loss;
    return (await evalFen(before, DEPTH + 4)) - (100 - (await evalFen(after, DEPTH + 4)));
  };

  for (const l of op.lines) {
    if (onlyLines && !onlyLines.has(l.id)) continue;
    const steps = resolve(op, l.id);
    const offset = steps.length - l.moves.length;
    for (let j = 0; j < l.moves.length; j++) {
      const i = offset + j;
      const s = steps[i];
      const n = l.moves[j];
      const at = `${op.id}/${l.id} ${moveNumber(i)}${n.san}`;
      const loss = await lossOf(s.fenBefore, s.fenAfter);
      const mine = sideOf(i) === op.side;
      if (n.mistake && n.dubious) errors.push(`${at}: marked both mistake and dubious`);
      if (n.dubious) {
        // "?!": worse than the best move, but not a blunder
        if (loss < 3) warnings.push(`${at}: marked dubious, but it only loses ${loss.toFixed(1)}%`);
        if (loss >= 15) warnings.push(`${at}: marked dubious, but it loses ${loss.toFixed(1)}%: mark it as a mistake?`);
      } else if (n.mistake && loss < 8) warnings.push(`${at}: marked as a mistake, but it only loses ${loss.toFixed(1)}% (the engine doesn't think it's a mistake)`);
      if (n.dubious) {
        // checked above
      } else if (!n.mistake && loss >= 8) {
        (mine ? errors : warnings).push(`${at}: loses ${loss.toFixed(1)}%: ${mine ? 'a recommended move must not' : 'mark it as a mistake?'}`);
      } else if (!n.mistake && mine && loss >= 5) warnings.push(`${at}: loses ${loss.toFixed(1)}%: is it really the move to teach?`);
      for (const alt of n.whyNot ?? []) {
        const c = new Chess(s.fenBefore);
        c.move(alt.san);
        const altLoss = await lossOf(s.fenBefore, c.fen());
        const tag = `${at}, why-not ${alt.san}`;
        if (alt.alsoGood && altLoss >= 8) warnings.push(`${tag}: called "also good" but loses ${altLoss.toFixed(1)}%`);
        if (!alt.alsoGood && altLoss - loss < 4) warnings.push(`${tag}: said to be worse, but it is only ${(altLoss - loss).toFixed(1)}% worse than the book move`);
      }
    }
    process.stdout.write('.');
  }
  if (!onlyLines || onlyLines.has('keyPositions'))
    for (const k of op.keyPositions ?? []) {
      const steps = resolve(op, k.at.line);
      const fen = k.at.ply === 0 ? new Chess().fen() : steps[k.at.ply - 1].fenAfter;
      for (const [n, a] of k.answers.entries()) {
        const c = new Chess(fen);
        c.move(a);
        const loss = await lossOf(fen, c.fen());
        const at = `${op.id}/keyPositions/${k.id} ${a}`;
        if (loss >= 8) errors.push(`${at}: an accepted answer must not lose (it loses ${loss.toFixed(1)}%)`);
        else if (n === 0 && loss >= 5) warnings.push(`${at}: the main answer loses ${loss.toFixed(1)}%: is it the move to teach?`);
      }
      process.stdout.write('k');
    }
  process.stdout.write('\n');
}

const targets = OPENINGS.filter((o) => !only || o.id === only);
if (!targets.length) {
  console.error(`No opening "${only}". Known: ${OPENINGS.map((o) => o.id).join(', ')}`);
  process.exit(2);
}
for (const op of targets) {
  checkStructure(op);
  if (!onlyLines) checkSections(op);
}
if (useEngine && !errors.length) {
  const engine = new Engine(nodeTransport());
  await engine.init({ Hash: 64 });
  for (const op of targets) await checkWithEngine(op, engine);
  engine.terminate();
}
for (const w of warnings) console.log('warning: ' + w);
for (const e of errors) console.log('ERROR:   ' + e);
const lines = targets.reduce((n, o) => n + o.lines.length, 0);
const moves = targets.reduce((n, o) => n + o.lines.reduce((m, l) => m + l.moves.length, 0), 0);
console.log(`${targets.length} opening(s), ${lines} lines, ${moves} explained moves: ${errors.length} errors, ${warnings.length} warnings${useEngine ? ` (engine depth ${DEPTH})` : ''}`);
process.exit(errors.length ? 1 : 0);
