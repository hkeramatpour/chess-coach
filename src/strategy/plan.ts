// "Find the plan": in a quiet position, what does it want? The answer is what the engine's own
// best move does, as the other modules' rules see it:
//   stop:    their idea (threats.ts: a null-move analysis says they have one), and the move stops it
//   fix:     a weakness of yours, and the move fixes it (useit.ts)
//   attack:  a weakness of theirs, and the move goes after it (useit.ts)
//   improve: your worst piece, and the move makes it better (activity.ts)
//   break:   a pawn break (pawns.ts)
//   trade:   a good trade (trades.ts)
// Several can be right at once (one move often does two things): any of them counts.
import { Chess } from 'chess.js';
import { uciToMove } from '../chesslib.ts';
import type { DrillPosition } from '../fastmove.ts';
import { engineText as worstEngineText, worstQuestion } from './activity.ts';
import type { DrillId } from './detect.ts';
import { breakQuestion } from './pawns.ts';
import { howStopped, threatQuestion } from './threats.ts';
import { engineVerdict, tradeQuestion } from './trades.ts';
import { useQuestion } from './useit.ts';

export type PlanKind = 'stop' | 'fix' | 'attack' | 'improve' | 'break' | 'trade';
export const PLAN_KINDS: PlanKind[] = ['stop', 'fix', 'attack', 'improve', 'break', 'trade'];
export const PLAN_LABEL: Record<PlanKind, string> = {
  stop: 'Stop their idea',
  fix: 'Fix your weakness',
  attack: 'Attack their weakness',
  improve: 'Improve your worst piece',
  break: 'Play a pawn break',
  trade: 'Trade pieces',
};

export interface PlanOption {
  kind: PlanKind;
  /** The engine's move that carries out this plan. */
  move: { san: string; from: string; to: string };
  text: string;
}

export interface PlanQuestion {
  options: PlanOption[];
}

// Positional weaknesses only: a loose piece guarded or attacked by the way is a tactic, not a plan.
const FIX: DrillId[] = ['pinned', 'king-centre', 'back-rank', 'knight-rim', 'bishop-bad', 'king-passive'];
const ATTACK: DrillId[] = ['pinned', 'king-centre', 'shield', 'back-rank', 'isolated', 'doubled', 'backward', 'hole'];

const asked = new Map<string, PlanQuestion | null>();

export function planQuestion(pos: DrillPosition): PlanQuestion | null {
  let q = asked.get(pos.id);
  if (q === undefined) {
    q = make(pos);
    asked.set(pos.id, q);
  }
  return q;
}

function make(pos: DrillPosition): PlanQuestion | null {
  if (pos.kind !== 'quiet' || !pos.lines[0] || pos.lines[0].score.mate !== undefined) return null;
  const options: PlanOption[] = [];
  const t = threatQuestion(pos);
  if (t) {
    const best = uciToMove(new Chess(pos.fen), pos.lines[0].uci);
    if (best) {
      const how = howStopped(pos.fen, best, t);
      options.push({ kind: 'stop', move: best, text: `Their idea: ${t.text} ${best.san} stops it${how.length ? `: ${how.join(' ')}` : '.'}` });
    }
  }
  const fix = useQuestion(pos, FIX, 0, ['fix']);
  if (fix) options.push({ kind: 'fix', move: fix.engine, text: `${fix.finding?.text ?? ''} That one is yours: ${fix.engineText}`.trim() });
  const attack = useQuestion(pos, ATTACK, 0, ['attack']);
  if (attack) options.push({ kind: 'attack', move: attack.engine, text: `${attack.finding?.text ?? ''} ${attack.engineText}`.trim() });
  const w = worstQuestion(pos);
  if (w?.engine) {
    const piece = w.w.worst.find((a) => a.square === w.engine!.from) ?? w.w.worst[0];
    options.push({ kind: 'improve', move: w.engine, text: `Your worst piece: ${piece.why} ${worstEngineText(w)}` });
  }
  const b = breakQuestion(pos);
  if (b) options.push({ kind: 'break', move: b.engine, text: b.engine.text.startsWith(b.engine.san) ? b.engine.text : `${b.engine.san}: ${b.engine.text}` });
  const tr = tradeQuestion(pos);
  if (tr?.good) options.push({ kind: 'trade', move: tr.move, text: `${tr.move.san} trades your ${tr.give} for their ${tr.take}. ${tr.reasons.filter((r) => r.sign > 0).map((r) => r.text).join(' ')} ${engineVerdict(tr)}` });
  return options.length ? { options } : null;
}
