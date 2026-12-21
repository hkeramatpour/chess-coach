// The Strategy pages and their addresses:
//   #/strategy                         the modules
//   #/s/<module>                       a module's overview: the ideas and your progress
//   #/s/<module>/learn/<topic>         one idea, with real examples
//   #/s/<module>/practice[/<topic>]    Spot it: tap what you see, checked at once
//                                      (Improve your worst piece: tap it, then play a move;
//                                      Converting an advantage: play a move that keeps the win)
//   #/s/<module>/use[/<topic>]         Use it: play a move that uses the idea (Weaknesses, Placement)
import { Chess, type Move, type Square } from 'chess.js';
import { Board } from '../board.ts';
import { lineToSan } from '../chesslib.ts';
import type { Engine } from '../engine.ts';
import { gradeMove, type AfterAnalysis, type DrillPosition, type Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { loadPool } from '../pool.ts';
import { store } from '../store.ts';
import { bindIdeas, closeIdea, esc, ideaChips, paras } from '../openings/ui.ts';
import { alsoRight, detect, type Finding } from './detect.ts';
import { useAsk, useKinds, useQuestion, usesIt, type UseQuestion } from './useit.ts';
import {
  CONV_DRILL,
  KEEP_CP,
  convAsk,
  convIdeas,
  convQuestion,
  ideaOf,
  loadConvert,
  pawnsText,
  quietText,
  type ConvIdea,
  type ConvQuestion,
} from './convert.ts';
import { spaceAsk, spaceCount, spaceIdeaText, spaceQuestion, type SpaceIdea } from './space.ts';
import { PLAN_KINDS, PLAN_LABEL, planQuestion, type PlanKind } from './plan.ts';
import { endgameAsk, endgamePositions, endgameRecord, goodMoves, kpkJudge, loadEndgames, squareAnswer } from './endgames.ts';
import { countQuestion, devAsk, devQuestion, ideaText as devIdeaText, type DevIdea } from './develop.ts';
import { howStopped, loadThreats, threatQuestion, type ThreatQuestion } from './threats.ts';
import { engineVerdict, loadTrades, tradeQuestion, type TradeQuestion } from './trades.ts';
import { breakQuestion, asBreak, type BreakQuestion } from './pawns.ts';
import { PIECE_NAME, bestEffect, engineText, planText, worstQuestion, type WorstQuestion } from './activity.ts';
import { MODULES, moduleById, topicsOf, type Drill, type Module, type Topic } from './topics.ts';
import { RECENT, markRead, recordAnswer, strategyProgress, topicStats } from './store.ts';

export interface StrategyContext {
  shell(body: string): void;
  /** Judges the moves you play in "Improve your worst piece". */
  engine: Engine;
  engineReady: Promise<void>;
}

let ctx: StrategyContext;
/** Bumped on every page change, so a late pool download doesn't draw on a page you left. */
let pageToken = 0;

export function leaveStrategy() {
  pageToken++;
  closeIdea();
}

export function routeStrategy(c: StrategyContext, parts: string[]) {
  ctx = c;
  leaveStrategy();
  if (parts[0] !== 's') return renderHub();
  const m = moduleById(parts[1] ?? '');
  if (!m) return renderHub();
  const [section = '', id = ''] = parts.slice(2);
  const topic = topicsOf(m).find((t) => t.id === id);
  if (section === 'learn' && topic) return renderLearn(m, topic);
  if (section === 'use' && hasUse(m)) return renderUsePractice(m, topic && useDrills(topic).length ? topic : null);
  if (section === 'practice' && m.id === 'space') return renderSpacePractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && m.id === 'plan') return renderPlanPractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && m.id === 'endgames') return renderEndgamePractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && m.id === 'development') return renderDevPractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && m.id === 'convert') return renderConvertPractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && m.id === 'worst-piece') return renderWorstPractice(m);
  if (section === 'practice' && m.id === 'opponent') return renderThreatPractice(m);
  if (section === 'practice' && m.id === 'trades') return renderTradePractice(m, topic && topic.drills.length ? topic : null);
  if (section === 'practice' && topic?.drills.some((d) => d.mode === 'play')) return renderBreakPractice(m, topic);
  if (section === 'practice') return renderPractice(m, topic && topic.drills.length ? topic : null);
  return renderModule(m);
}

// ---------------------------------------------------------------- progress in words

function moduleSummary(m: Module) {
  const topics = topicsOf(m);
  const p = strategyProgress();
  const read = topics.filter((t) => p.read[t.id]).length;
  const practisable = topics.filter((t) => t.drills.length);
  const practised = practisable.filter((t) => topicStats(t.drills.map((d) => d.id)).seen > 0).length;
  return { read, total: topics.length, practised, practisable: practisable.length };
}

/** "Read ✓ · 12 positions · 80% spotted lately" for a topic card. */
function topicStatus(t: Topic): string {
  const read = !!strategyProgress().read[t.id];
  const parts = [read ? '<span class="st-read">✓ read</span>' : '<span class="muted">not read yet</span>'];
  if (t.drills.length) {
    const s = topicStats(t.drills.map((d) => d.id));
    if (s.seen) {
      parts.push(`${s.seen} position${s.seen > 1 ? 's' : ''}`);
      // Tapping drills are "spotted"; the ones you answer by playing or choosing are "right".
      const word = t.drills.every((d) => !d.mode && !['worst', 'improve'].includes(d.id) && !/^(trade|opp|conv|dev|eg|plan|space)-/.test(d.id)) ? 'spotted' : 'right';
      if (s.rate !== null) parts.push(`<b class="${s.rate >= 0.8 ? 'st-good' : s.rate >= 0.5 ? 'st-ok' : 'st-low'}">${Math.round(100 * s.rate)}%</b> ${word} lately`);
    } else parts.push('<span class="muted">not practised yet</span>');
  } else parts.push('<span class="muted">reading only, for now</span>');
  return parts.join(' · ');
}

/** "Use it: 6 positions · 50% right lately" */
function useStatus(t: Topic): string {
  const s = topicStats(useDrills(t).map((d) => 'use-' + d.id));
  if (!s.seen) return '<span class="muted">Use it: not tried yet</span>';
  return `Use it: ${s.seen} position${s.seen > 1 ? 's' : ''}${
    s.rate !== null ? ` · <b class="${s.rate >= 0.8 ? 'st-good' : s.rate >= 0.5 ? 'st-ok' : 'st-low'}">${Math.round(100 * s.rate)}%</b> right lately` : ''
  }`;
}

function meter(t: Topic): string {
  if (!t.drills.length) return '';
  const s = topicStats(t.drills.map((d) => d.id));
  const pct = s.rate === null ? 0 : Math.round(100 * s.rate);
  return `<div class="mp-bar" title="Spotted completely in your last ${RECENT} answers per kind"><i style="width:${pct}%"></i></div>`;
}

// ---------------------------------------------------------------- the hub

const COMING: { name: string; text: string }[] = [
];

function renderHub() {
  ctx.shell(`
    <section class="page-head">
      <h1>Strategy</h1>
      <p class="muted">What to do when there is no tactic: find the weaknesses on both sides and put your pieces on their best squares. Each module has Learn (the ideas, with real examples) and Practice (spot them yourself, no clock).</p>
    </section>
    <div class="opening-list st-modules">${MODULES.map((m) => {
      const s = moduleSummary(m);
      return `<a class="opening-card" href="#/s/${m.id}">
        <span class="opening-name">${esc(m.name)}</span>
        <span class="muted small">${esc(m.tagline)}</span>
        <span class="small">${s.read} of ${s.total} ideas read · ${s.practised} of ${s.practisable} practised</span>
      </a>`;
    }).join('')}</div>
    ${
      COMING.length
        ? `<section class="card st-coming">
      <h2>Ideas for later modules</h2>
      <ul>${COMING.map((c) => `<li><b>${esc(c.name)}</b>: ${esc(c.text)}</li>`).join('')}</ul>
    </section>`
        : ''
    }`);
}

// ---------------------------------------------------------------- the module page frame

/** Topics practised by playing a move (on their own page), not by tapping. */
const playTopics = (m: Module) => topicsOf(m).filter((t) => t.drills.some((d) => d.mode === 'play'));
/** Modules with a "Use it" practice: play a move that uses what Spot it taught. */
const hasUse = (m: Module) => m.id === 'weaknesses' || m.id === 'placement';
/** A topic's drills that have "Use it" questions (the back rank: too few positions). */
const useDrills = (t: Topic) => t.drills.filter((d) => useKinds(d.id).length && d.id !== 'back-rank');

function frame(m: Module, active: string, content: string): HTMLElement {
  const p = strategyProgress();
  ctx.shell(`
    <div class="op-page st-page">
      <aside class="op-nav">
        <div class="op-nav-head">
          <a class="back" href="#/strategy">← Strategy</a>
          <h1>${esc(m.name)}</h1>
        </div>
        <nav class="op-sections">
          <a href="#/s/${m.id}" class="${active === 'overview' ? 'on' : ''}">Overview</a>
          <a href="#/s/${m.id}/practice" class="${active === 'practice' ? 'on' : ''}">${playTopics(m).length || hasUse(m) ? 'Practice: spot it' : 'Practice: everything'}</a>
          ${hasUse(m) ? `<a href="#/s/${m.id}/use" class="${active === 'use' ? 'on' : ''}">Practice: use it</a>` : ''}
          ${playTopics(m).map((t) => `<a href="#/s/${m.id}/practice/${t.id}" class="${active === 'play-' + t.id ? 'on' : ''}">${esc(t.drills[0].label)}</a>`).join('')}
          ${m.groups
            .map(
              (g) => `<div class="st-nav-group">${esc(g.title)}</div>${g.topics
                .map(
                  (t) =>
                    `<a href="#/s/${m.id}/learn/${t.id}" class="st-tl ${active === t.id ? 'on' : ''}">${esc(t.title)}${p.read[t.id] ? '<span class="op-count full">✓</span>' : ''}</a>`,
                )
                .join('')}`,
            )
            .join('')}
        </nav>
      </aside>
      <div class="op-main"><div id="st-content">${content}</div></div>
    </div>`);
  const el = document.getElementById('st-content')!;
  bindIdeas(el, `strategy/${m.id}`);
  return el;
}

function renderModule(m: Module) {
  logEvent('strategy_page', { module: m.id, page: 'overview' });
  frame(
    m,
    'overview',
    `<section class="card">
      ${paras(m.intro)}
      <p class="small muted">In every position, ask both questions:</p>
      <ol class="st-questions">${m.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ol>
      <div class="st-actions">
        <a class="button primary" href="#/s/${m.id}/practice">${playTopics(m).length || hasUse(m) ? 'Spot it: everything' : 'Practise everything'} (10 positions)</a>
        ${hasUse(m) ? `<a class="button primary" href="#/s/${m.id}/use">Use it: everything (10 positions)</a>` : ''}
        ${playTopics(m).map((t) => `<a class="button primary" href="#/s/${m.id}/practice/${t.id}">${esc(t.drills[0].label)} (10 positions)</a>`).join('')}
      </div>
    </section>
    ${m.groups
      .map(
        (g) => `<h2 class="st-group">${esc(g.title)}</h2>
        <div class="st-topics">${g.topics
          .map(
            (t) => `<div class="card st-topic">
              <a class="st-topic-title" href="#/s/${m.id}/learn/${t.id}">${esc(t.title)}</a>
              <p class="small">${esc(t.short)}</p>
              ${meter(t)}
              <p class="small">${topicStatus(t)}</p>
              ${hasUse(m) && useDrills(t).length ? `<p class="small">${useStatus(t)}</p>` : ''}
              <div class="st-actions">
                <a class="button" href="#/s/${m.id}/learn/${t.id}">Learn</a>
                ${t.drills.length ? `<a class="button" href="#/s/${m.id}/practice/${t.id}">${hasUse(m) ? 'Spot it' : 'Practise'}</a>` : ''}
                ${hasUse(m) && useDrills(t).length ? `<a class="button" href="#/s/${m.id}/use/${t.id}">Use it</a>` : ''}
              </div>
            </div>`,
          )
          .join('')}</div>`,
      )
      .join('')}`,
  );
}

// ---------------------------------------------------------------- positions

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

interface Item {
  pos: DrillPosition;
  drill: Drill;
  findings: Finding[];
}

/** What a drill finds in a position. The worst-piece drills need the position's engine lines. */
function findingsFor(pos: DrillPosition, drill: Drill): Finding[] {
  if (drill.id === 'opp-threat' || drill.id === 'opp-stop') {
    const q = threatQuestion(pos);
    if (!q) return [];
    const best = pos.lines[0].uci;
    const bestSan = lineToSan(pos.fen, [best], 1)[0] ?? best;
    const threatArrow = { orig: q.threat.from as Square, dest: q.threat.to as Square, brush: 'red' as const };
    const bestArrow = { orig: best.slice(0, 2) as Square, dest: best.slice(2, 4) as Square, brush: 'green' as const };
    return [
      {
        drill: drill.id,
        side: turnOf(pos.fen) === 'w' ? 'b' : 'w',
        squares: [q.threat.from as Square],
        text:
          drill.id === 'opp-threat'
            ? `${q.text} (Red arrow.)`
            : `${q.text} The engine stops it with ${bestSan} (green arrow).`,
        arrows: drill.id === 'opp-threat' ? [threatArrow] : [threatArrow, bestArrow],
      },
    ];
  }
  if (drill.id.startsWith('trade-')) {
    const q = tradeQuestion(pos);
    if (!q || q.topic !== drill.id) return [];
    return [
      {
        drill: drill.id,
        side: turnOf(pos.fen),
        squares: [q.move.from as Square],
        text: `${q.move.san} trades your ${q.give} for their ${q.take}: ${q.good ? 'a good trade' : 'a bad trade'}. ${q.reasons
          .map((r) => r.text)
          .join(' ')} ${engineVerdict(q)}`,
        arrows: [{ orig: q.move.from as Square, dest: q.move.to as Square }],
      },
    ];
  }
  if (drill.id === 'space-count') {
    const q = spaceCount(pos);
    if (!q || q.answer === 'equal') return [];
    const sq = q.answer === 'w' ? q.w : q.b;
    return [{ drill: drill.id, side: q.answer, squares: sq.length ? sq : ['e4'], text: q.text.join(' ') }];
  }
  if (drill.id === 'space-gain' || drill.id === 'space-free') {
    const q = spaceQuestion(pos, drill.id.slice(6) as SpaceIdea);
    if (!q) return [];
    return [{ drill: drill.id, side: turnOf(pos.fen), squares: [q.engine.from], text: `The engine's move: ${q.engineText}`, arrows: [{ orig: q.engine.from, dest: q.engine.to }] }];
  }
  if (drill.id === 'plan-pick') {
    const q = planQuestion(pos);
    if (!q) return [];
    return q.options.map((o) => ({
      drill: drill.id,
      side: turnOf(pos.fen),
      squares: [o.move.from as Square],
      text: `${PLAN_LABEL[o.kind]}. ${o.text}`,
      arrows: [{ orig: o.move.from as Square, dest: o.move.to as Square }],
    }));
  }
  if (drill.id.startsWith('eg-')) {
    const rec = endgameRecord(pos);
    if (!rec || `eg-${rec.kind}` !== drill.id) return [];
    if (rec.kind === 'square') {
      const a = squareAnswer(rec);
      const k = a.shapes[a.shapes.length - 1].orig;
      return [{ drill: drill.id, side: turnOf(pos.fen), squares: [k], text: a.text.join(' '), arrows: a.shapes.filter((s) => s.dest).map((s) => ({ orig: s.orig, dest: s.dest!, brush: 'blue' as const })) }];
    }
    const best = goodMoves(rec);
    if (!best.length) return [];
    return [
      {
        drill: drill.id,
        side: turnOf(pos.fen),
        squares: [best[0].from],
        text: `${best.length > 1 ? `Two moves ${rec.kind === 'win' ? 'win' : 'hold'} here: ${best.map((b) => b.san).join(' and ')}. ` : ''}${kpkJudge(rec, best[0]).text}`,
        arrows: best.map((b) => ({ orig: b.from, dest: b.to })),
      },
    ];
  }
  if (drill.id === 'dev-count') {
    const q = countQuestion(pos);
    if (!q || q.answer === 'equal') return [];
    return [{ drill: drill.id, side: q.answer as 'w' | 'b', squares: q.home.length ? q.home : [pos.fen.includes(' w ') ? 'e1' : 'e8'], text: q.text.join(' ') }];
  }
  if (drill.id.startsWith('dev-')) {
    const q = devQuestion(pos, drill.id.slice(4) as DevIdea);
    if (!q) return [];
    return [
      {
        drill: drill.id,
        side: turnOf(pos.fen),
        squares: [q.engine.from],
        text: `${q.idea === 'open' ? `You are ${q.lead} moves ahead in development. ` : ''}The engine's move: ${q.engineText}`,
        arrows: [{ orig: q.engine.from, dest: q.engine.to }],
      },
    ];
  }
  if (drill.id.startsWith('conv-')) {
    const idea = ideaOf(drill.id);
    const q = idea ? convQuestion(pos, [idea]) : null;
    if (!q) return [];
    return [
      {
        drill: drill.id,
        side: turnOf(pos.fen),
        squares: [q.finding?.squares[0] ?? q.engine.from],
        text: `${q.material}, and the engine has it at +${(q.cp / 100).toFixed(1)}.${q.finding ? ` But: ${q.finding.text}` : ''} The engine's move: ${q.engineText}`,
        arrows: [{ orig: q.engine.from, dest: q.engine.to }],
      },
    ];
  }
  if (drill.id === 'break') {
    const q = breakQuestion(pos);
    if (!q) return [];
    const others = q.all.filter((b) => b.san !== q.engine.san).map((b) => b.san);
    return [
      {
        drill: 'break',
        side: turnOf(pos.fen),
        squares: [q.engine.to],
        text: `The engine's break: ${q.engine.text}${others.length ? ` (Other breaks here: ${others.join(', ')}.)` : ''}`,
        arrows: [{ orig: q.engine.from, dest: q.engine.to }],
      },
    ];
  }
  if (drill.id !== 'worst' && drill.id !== 'improve') return detect(pos.fen, drill.id);
  const q = worstQuestion(pos);
  if (!q) return [];
  if (drill.id === 'worst') return q.w.worst.map((a) => ({ drill: 'worst', side: a.color, squares: [a.square], text: a.why }));
  const a = q.w.worst[0];
  const route = q.w.route ?? [];
  const arrows = q.engine
    ? [{ orig: q.engine.from, dest: q.engine.to }]
    : route.slice(1).map((t, k) => ({ orig: route[k], dest: t }));
  return [{ drill: 'improve', side: a.color, squares: [a.square], text: `${a.why} ${planText(q)}`, arrows }];
}

/**
 * Up to n positions that show these drills, from your own games first (a third of them) and
 * the position pool. Each position asks about one drill; positions with 1–3 answers only, so a
 * question never needs ten taps.
 */
function pickPositions(pool: DrillPosition[], drills: Drill[], n: number, maxAnswers = 3): Item[] {
  const recent = new Set(strategyProgress().seen);
  const mine = shuffle(store.myGames().positions.filter((p) => !recent.has(p.id)));
  const fresh = shuffle(pool.filter((p) => !recent.has(p.id)));
  const items: Item[] = [];
  const used = new Set<string>();
  let turn = Math.floor(Math.random() * drills.length);
  const tryFrom = (list: DrillPosition[], quota: number, budget: number) => {
    let looked = 0;
    for (const pos of list) {
      if (items.length >= quota || looked++ > budget) break;
      if (used.has(pos.id)) continue;
      // Try each drill once for this position, starting with the next one in turn.
      for (let k = 0; k < drills.length; k++) {
        const drill = drills[(turn + k) % drills.length];
        const findings = findingsFor(pos, drill);
        if (findings.length >= 1 && findings.length <= maxAnswers) {
          items.push({ pos, drill, findings });
          used.add(pos.id);
          turn = (turn + k + 1) % drills.length;
          break;
        }
      }
    }
  };
  tryFrom(mine, Math.ceil(n / 3), 400);
  tryFrom(fresh, n, 4000);
  return shuffle(items);
}

const turnOf = (fen: string) => (fen.split(' ')[1] === 'b' ? 'b' : 'w');
const whose = (f: Finding, fen: string) => (f.drill === 'dev-count' || f.drill === 'space-count' ? 'The count' : f.side === turnOf(fen) ? 'Yours' : 'Theirs');
const brushOf = (d: Drill): Shape['brush'] => (d.kind === 'good' ? 'green' : 'red');

function showPosition(board: Board, pos: DrillPosition) {
  board.show(pos.fen, {
    interactive: false,
    lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined,
    orientation: turnOf(pos.fen) === 'w' ? 'white' : 'black',
  });
}

function positionLabel(pos: DrillPosition) {
  const side = turnOf(pos.fen) === 'w' ? 'White' : 'Black';
  const from =
    pos.source.type === 'mygame'
      ? `from your game against ${esc(pos.source.opponent)}`
      : pos.synthetic
        ? 'a training position (made up, not from a game)'
        : pos.later
        ? `from a real game, ${pos.later} move${pos.later > 1 ? 's' : ''} on in the engine's best line`
        : 'from a real game';
  return `You are ${side} (${side} to move), ${from}${pos.last ? `, after ${esc(pos.last.san)}` : ''}.`;
}

// ---------------------------------------------------------------- Learn

function renderLearn(m: Module, t: Topic) {
  markRead(t.id);
  logEvent('strategy_page', { module: m.id, page: 'learn', topic: t.id });
  const el = frame(
    m,
    t.id,
    `<section class="card st-learn">
      <h1>${esc(t.title)}</h1>
      <p class="lead">${esc(t.short)}</p>
      <h3>What it is</h3>${paras(t.what)}
      <h3>How to spot it</h3>${paras(t.spot)}
      <div class="st-two">
        <div><h3>${t.heads?.[0] ?? (t.drills.some((d) => d.kind !== 'weak') ? 'Their pieces' : 'When it\'s theirs')}</h3>${paras(t.theirs)}</div>
        <div><h3>${t.heads?.[1] ?? (t.drills.some((d) => d.kind !== 'weak') ? 'Your pieces' : 'When it\'s yours')}</h3>${paras(t.yours)}</div>
      </div>
      ${t.ideas?.length ? `<div class="st-ideas">${ideaChips(t.ideas)}</div>` : ''}
    </section>
    ${
      t.drills.length
        ? `<section class="card st-examples">
            <h2>Examples from real games</h2>
            ${t.drills.length > 1 ? `<div class="op-tabs st-ex-tabs">${t.drills.map((d, i) => `<a href="#" data-ex="${i}" class="${i ? '' : 'on'}">${esc(d.label)}</a>`).join('')}</div>` : ''}
            <div class="study st-board">
              <div class="board-wrap"><div id="st-board" class="board"></div></div>
              <div class="study-side">
                <p class="small muted" id="st-ex-pos">Loading positions…</p>
                <ul class="st-findings" id="st-ex-list"></ul>
                <div class="st-actions">
                  <button class="button" id="st-ex-next" disabled>Another example</button>
                  <a class="button primary" href="#/s/${m.id}/practice/${t.id}">${['worst-piece', 'opponent', 'trades', 'convert', 'development', 'endgames', 'plan', 'space'].includes(m.id) ? 'Practise this' : 'Spot it'}</a>
                  ${hasUse(m) && useDrills(t).length ? `<a class="button primary" href="#/s/${m.id}/use/${t.id}">Use it</a>` : ''}
                </div>
              </div>
            </div>
          </section>`
        : ''
    }`,
  );
  if (!t.drills.length) return;
  const board = new Board(document.getElementById('st-board')!);
  let drill = t.drills[0];
  const token = pageToken;
  Promise.all([loadPool(), m.id === 'trades' || m.id === 'plan' ? loadTrades() : null, m.id === 'opponent' || m.id === 'plan' ? loadThreats() : null, m.id === 'convert' ? loadConvert() : null, m.id === 'endgames' ? loadEndgames() : null]).then(([base, , , extra, eg]) => {
    const pool = eg ? endgamePositions(eg) : extra ? [...base, ...extra] : base;
    if (token !== pageToken) return;
    const next = () => {
      const [item] = pickPositions(pool, [drill], 1, 2);
      const pos = document.getElementById('st-ex-pos')!;
      const ul = document.getElementById('st-ex-list')!;
      if (!item) {
        pos.textContent = 'No example found right now: try again.';
        ul.innerHTML = '';
        return;
      }
      showPosition(board, item.pos);
      board.shapes([
        ...item.findings.map((f) => ({ orig: f.squares[0], brush: drill.id === 'improve' ? ('red' as const) : brushOf(drill) })),
        ...item.findings.flatMap((f) => (f.arrows ?? []).map((a) => ({ ...a, brush: a.brush ?? ('green' as const) }))),
      ]);
      pos.innerHTML = positionLabel(item.pos);
      ul.innerHTML = item.findings.map((f) => `<li class="st-f ${drill.kind}"><b>${whose(f, item.pos.fen)}:</b> ${esc(f.text)}</li>`).join('');
    };
    const btn = document.getElementById('st-ex-next') as HTMLButtonElement;
    btn.disabled = false;
    btn.addEventListener('click', next);
    el.querySelectorAll<HTMLAnchorElement>('[data-ex]').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        drill = t.drills[Number(a.dataset.ex)];
        el.querySelectorAll('[data-ex]').forEach((x) => x.classList.toggle('on', x === a));
        next();
      }),
    );
    next();
  });
}

// ---------------------------------------------------------------- Practice: Spot it

const ROUND = 10;

function renderPractice(m: Module, t: Topic | null) {
  const drills = (t ? t.drills : topicsOf(m).flatMap((x) => x.drills)).filter((d) => d.mode !== 'play');
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  frame(
    m,
    t ? t.id : 'practice',
    `<div class="op-tabs"><span class="st-practice-title"><b>Spot it</b> · ${esc(t ? t.title : 'everything in this module')}</span>${
      t ? `<a href="#/s/${m.id}/learn/${t.id}">Learn this first</a>` : ''
    }</div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Loading positions…</p>
        <p class="small muted" id="st-pos"></p>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button primary" id="st-check" disabled>Check</button>
          <button class="button" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  board.api.set({ draggable: { enabled: false } });
  const token = pageToken;
  loadPool().then((pool) => {
    if (token !== pageToken) return;
    const items = pickPositions(pool, drills, ROUND);
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runRound(m, t, board, items, token);
  });
}

function runRound(m: Module, t: Topic | null, board: Board, items: Item[], token: number) {
  let i = 0;
  let tapped = new Set<Square>();
  let checked = false;
  let solvedCount = 0;
  let lastTap = { key: '', at: 0 };
  const $ = (id: string) => document.getElementById(id)!;
  const checkBtn = $('st-check') as HTMLButtonElement;
  const nextBtn = $('st-next') as HTMLButtonElement;

  const drawTaps = () => board.shapes([...tapped].map((s) => ({ orig: s, brush: 'blue' as const })));

  board.api.set({
    events: {
      select: (key) => {
        if (token !== pageToken || checked) return;
        const now = Date.now();
        // A tap can reach us twice (pointer down and up): ignore the echo.
        if (lastTap.key === key && now - lastTap.at < 350) return;
        lastTap = { key, at: now };
        const s = key as Square;
        if (tapped.has(s)) tapped.delete(s);
        else tapped.add(s);
        board.api.selectSquare(null);
        drawTaps();
      },
    },
  });

  const show = () => {
    const it = items[i];
    tapped = new Set();
    checked = false;
    showPosition(board, it.pos);
    board.api.set({ draggable: { enabled: false } });
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = `${esc(it.drill.ask)}, <b>yours and theirs</b>.`;
    $('st-pos').innerHTML = `${positionLabel(it.pos)} Tap a square to mark it, tap again to unmark.`;
    $('st-list').innerHTML = '';
    checkBtn.hidden = false;
    checkBtn.disabled = false;
    checkBtn.textContent = 'Check';
    nextBtn.hidden = true;
  };

  const check = () => {
    const it = items[i];
    checked = true;
    const found = it.findings.filter((f) => f.squares.some((s) => tapped.has(s)));
    const missed = it.findings.filter((f) => !found.includes(f));
    const answerSquares = new Set(it.findings.flatMap((f) => f.squares));
    // Right to tap, but not asked for: not wrong when tapped, not missed when left.
    const extras = alsoRight(it.pos.fen, it.drill.id).filter((f) => !f.squares.some((s) => answerSquares.has(s)));
    const extraTapped = extras.filter((f) => f.squares.some((s) => tapped.has(s)));
    const extraShown = [...extraTapped, ...extras.filter((f) => !extraTapped.includes(f) && f.extra === 'attacked')];
    const extraSquares = new Set(extras.flatMap((f) => f.squares));
    const wrong = [...tapped].filter((s) => !answerSquares.has(s) && !extraSquares.has(s));
    const solved = !missed.length && !wrong.length;
    if (solved) solvedCount++;
    recordAnswer(it.drill.id, it.pos.id, solved);
    logEvent('strategy_answer', { drill: it.drill.id, pos: it.pos.id, found: found.length, missed: missed.length, wrong: wrong.length });
    board.shapes([
      ...found.map((f) => ({ orig: f.squares.find((s) => tapped.has(s))!, brush: 'green' as const })),
      ...extraTapped.map((f) => ({ orig: f.squares[0], brush: 'green' as const })),
      ...missed.map((f) => ({ orig: f.squares[0], brush: 'yellow' as const })),
      ...wrong.map((s) => ({ orig: s, brush: 'red' as const })),
    ]);
    const line = (f: Finding, ok: boolean) =>
      `<li class="st-f ${ok ? 'found' : 'missed'}">${ok ? '✓' : '○'} <b>${whose(f, it.pos.fen)}:</b> ${esc(f.text)}</li>`;
    $('st-list').innerHTML = `
      <li class="st-verdict ${solved ? 'ok' : ''}">${
        solved ? 'All spotted.' : `${found.length} of ${it.findings.length} spotted${wrong.length ? `, ${wrong.length} square${wrong.length > 1 ? 's' : ''} marked that ${wrong.length > 1 ? "aren't" : "isn't"} one (red)` : ''}.`
      }</li>
      ${found.map((f) => line(f, true)).join('')}
      ${missed.map((f) => line(f, false)).join('')}
      ${extraShown
        .map(
          (f) =>
            `<li class="st-f ${extraTapped.includes(f) ? 'found' : ''}">${extraTapped.includes(f) ? '✓ Also right.' : 'Also:'} <b>${whose(f, it.pos.fen)}:</b> ${esc(f.text)}</li>`,
        )
        .join('')}
      ${missed.length ? '<li class="small muted">Yellow: the ones you missed. Green: the ones you found.</li>' : ''}`;
    checkBtn.hidden = true;
    nextBtn.hidden = false;
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    nextBtn.focus();
  };

  const finish = () => {
    const el = $('st-content');
    el.innerHTML = `<section class="card st-done">
        <h2>Round done: ${solvedCount} of ${items.length} spotted completely</h2>
        <p>${
          solvedCount >= items.length * 0.8
            ? 'Very good: you see these at a glance. Try another kind, or the mixed practice.'
            : solvedCount >= items.length * 0.5
              ? 'Good progress. Another round will make it faster.'
              : 'These take time to see. Read the idea again and look at a few examples, then try another round.'
        }</p>
        <div class="st-actions">
          <a class="button primary" href="#/s/${m.id}/practice${t ? '/' + t.id : ''}" id="st-again">Another round</a>
          ${t ? `<a class="button" href="#/s/${m.id}/learn/${t.id}">Back to the idea</a>` : ''}
          <a class="button" href="#/s/${m.id}">All ideas</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, ['s', m.id, 'practice', ...(t ? [t.id] : [])]);
    });
  };

  checkBtn.addEventListener('click', check);
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

// ---------------------------------------------------------------- Practice: Improve your worst piece

interface WorstItem {
  pos: DrillPosition;
  q: WorstQuestion;
}

/** Positions with a clear worst piece that the engine also wants to improve: a third from your games. */
function pickWorst(pool: DrillPosition[], n: number): WorstItem[] {
  const recent = new Set(strategyProgress().seen);
  const items: WorstItem[] = [];
  const perType: Record<string, number> = {};
  const take = (list: DrillPosition[], quota: number, skipRecent: boolean) => {
    for (const pos of list) {
      if (items.length >= quota) break;
      if ((skipRecent && recent.has(pos.id)) || items.some((i) => i.pos.id === pos.id)) continue;
      const q = worstQuestion(pos);
      if (!q) continue;
      const t = q.w.worst[0].type;
      if ((perType[t] ?? 0) >= Math.ceil(n / 2)) continue; // a mix of bishops, knights and rooks
      perType[t] = (perType[t] ?? 0) + 1;
      items.push({ pos, q });
    }
  };
  take(shuffle(store.myGames().positions), Math.ceil(n / 3), true);
  take(shuffle(pool), n, true);
  if (items.length < n) take(shuffle(pool), n, false); // seen them all lately: repeats are better than nothing
  return shuffle(items);
}

const pieceName = (fen: string, s: Square) => `${PIECE_NAME[new Chess(fen).get(s)!.type]} on ${s}`;

async function analyseAfter(move: Move): Promise<AfterAnalysis> {
  const c = new Chess(move.after);
  if (c.isCheckmate()) return { score: null, pv: [], mated: true, stalemate: false };
  if (c.isDraw()) return { score: null, pv: [], mated: false, stalemate: true };
  await ctx.engineReady;
  const a = await ctx.engine.analyse(move.after, { depth: 12 });
  const top = a.lines[0];
  return { score: top?.score ?? { cp: 0 }, pv: top?.pv ?? [], mated: false, stalemate: false };
}

function renderWorstPractice(m: Module) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: 'all' });
  frame(
    m,
    'practice',
    `<div class="op-tabs"><span class="st-practice-title"><b>Improve your worst piece</b> · find it, then make it better</span><a href="#/s/${m.id}/learn/worst-find">Learn this first</a></div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Loading positions…</p>
        <p class="small muted" id="st-pos"></p>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button" id="st-retry" hidden>Try another move</button>
          <button class="button" id="st-idea" hidden>Show the idea</button>
          <button class="button primary" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  board.api.set({ draggable: { enabled: false } });
  const token = pageToken;
  loadPool().then((pool) => {
    if (token !== pageToken) return;
    const items = pickWorst(pool, ROUND);
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runWorstRound(m, board, items, token);
  });
}

function runWorstRound(m: Module, board: Board, items: WorstItem[], token: number) {
  let i = 0;
  let stage: 'tap' | 'move' | 'judging' | 'done' = 'tap';
  let target: Square = items[0].q.w.worst[0].square;
  let tries = 0;
  let found = 0;
  let improved = 0;
  let lastTap = { key: '', at: 0 };
  const $ = (id: string) => document.getElementById(id)!;
  const retryBtn = $('st-retry') as HTMLButtonElement;
  const ideaBtn = $('st-idea') as HTMLButtonElement;
  const nextBtn = $('st-next') as HTMLButtonElement;
  const live = () => token === pageToken;
  const orientation = (fen: string) => (turnOf(fen) === 'w' ? 'white' : 'black');

  const show = () => {
    const { pos } = items[i];
    stage = 'tap';
    tries = 0;
    showPosition(board, pos);
    board.api.set({ draggable: { enabled: false } });
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = '<b>Step 1.</b> Which is your worst piece? Tap it.';
    $('st-pos').innerHTML = `${positionLabel(pos)} Count the safe squares of your knights, bishops and rooks: squares they can go to that your own pieces don't block and no enemy pawn covers.`;
    $('st-list').innerHTML = '';
    retryBtn.hidden = ideaBtn.hidden = nextBtn.hidden = true;
  };

  const onTap = (s: Square) => {
    const { pos, q } = items[i];
    const piece = new Chess(pos.fen).get(s);
    const side = turnOf(pos.fen);
    if (!piece || piece.color !== side) {
      $('st-list').innerHTML = '<li class="small muted">Tap one of your own pieces.</li>';
      return;
    }
    if (piece.type === 'q' || piece.type === 'k' || piece.type === 'p') {
      $('st-list').innerHTML =
        '<li class="small muted">Only knights, bishops and rooks count here: the queen moves easily anyway, and the king and the pawns have other jobs.</li>';
      return;
    }
    const right = q.w.worst.some((a) => a.square === s);
    if (right) found++;
    recordAnswer('worst', pos.id, right);
    logEvent('strategy_answer', { drill: 'worst', pos: pos.id, right });
    target = right ? s : q.w.worst[0].square;
    const tapped = q.w.all.find((a) => a.square === s)!;
    const summary = q.w.all.map((a) => `${PIECE_NAME[a.type]} ${a.square} (${a.reach.length})`).join(', ');
    $('st-list').innerHTML = `
      <li class="st-verdict ${right ? 'ok' : ''}">${right ? 'Yes, that is your worst piece.' : 'Not quite: there is a worse one (yellow).'}</li>
      ${q.w.worst.map((a) => `<li class="st-f ${right ? 'found' : 'missed'}">${esc(a.why)}</li>`).join('')}
      ${right ? '' : `<li class="st-f wrong">${esc(tapped.why)}</li>`}
      <li class="small muted">Your pieces from worst to best, with their safe squares: ${esc(summary)}.</li>`;
    stage = 'move';
    startMove(right ? [] : [{ orig: s, brush: 'red' as const }]);
  };

  const startMove = (extra: Shape[] = []) => {
    const { pos } = items[i];
    stage = 'move';
    board.show(pos.fen, { interactive: true, onMove: (mv) => void onMove(mv), orientation: orientation(pos.fen), lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined });
    board.api.set({ draggable: { enabled: true } });
    board.shapes([{ orig: target, brush: 'yellow' }, ...extra]);
    const also = items[i].q.w.worst.filter((a) => a.square !== target).map((a) => pieceName(pos.fen, a.square));
    $('st-ask').innerHTML = `<b>Step 2.</b> Play a move that makes your ${esc(pieceName(pos.fen, target))}${
      also.length ? ` (or your ${esc(also[0])}, just as bad)` : ''
    } better: a better square, a pawn move that frees it, or a trade.`;
    retryBtn.hidden = ideaBtn.hidden = true;
    nextBtn.hidden = true;
    // Stuck before the first move: the answer, or the next position, are always there.
    if (!tries) {
      ideaBtn.hidden = nextBtn.hidden = false;
      ideaBtn.textContent = 'Show me the idea';
      nextBtn.textContent = 'Skip';
      nextBtn.classList.remove('primary');
    }
  };

  const onMove = async (move: Move) => {
    if (!live() || stage !== 'move') return;
    const { pos, q } = items[i];
    stage = 'judging';
    tries++;
    board.freeze();
    const note = document.createElement('li');
    note.className = 'small muted';
    note.textContent = 'Checking your move with the engine…';
    $('st-list').append(note);
    const after = await analyseAfter(move);
    if (!live() || items[i].pos !== pos) return;
    const verdict = gradeMove(pos, move, after);
    const effect = bestEffect(pos.fen, move, q.w);
    const safe = verdict.outcome !== 'miss';
    const solved = effect.improves && safe;
    if (tries === 1) {
      if (solved) improved++;
      recordAnswer('improve', pos.id, solved);
      logEvent('strategy_answer', { drill: 'improve', pos: pos.id, move: move.san, improves: effect.improves, loss: Math.round(verdict.loss) });
    }
    const piece = pieceName(pos.fen, effect.square);
    const engineNote = q.engine
      ? q.engine.san === move.san
        ? 'That is the engine\'s choice too.'
        : `The engine's choice: ${engineText(q)}`
      : '';
    let head: string;
    let lines: string[];
    if (solved) {
      head = `✓ ${move.san}: good, your ${piece} is better.`;
      lines = [effect.text, ...(engineNote ? [engineNote] : [])];
    } else if (effect.improves) {
      head = `${move.san} helps the ${piece}, but it costs too much.`;
      lines = [effect.text, ...verdict.details];
    } else if (safe) {
      head = `${move.san} is a fine move, but it doesn't help your worst piece.`;
      lines = [effect.text];
    } else {
      head = `${move.san} doesn't help the piece, and the engine doesn't like it.`;
      lines = [effect.text, ...verdict.details];
    }
    note.remove();
    $('st-list').insertAdjacentHTML(
      'beforeend',
      `<li class="st-verdict ${solved ? 'ok' : ''}">${esc(head)}</li>${lines.map((l) => `<li class="st-f ${solved ? 'found' : 'missed'}">${esc(l)}</li>`).join('')}`,
    );
    board.shapes([
      { orig: move.from as Square, dest: move.to as Square, brush: solved ? 'green' : 'blue' },
      ...(safe ? [] : verdict.shapes.filter((x) => x.brush === 'red')),
    ]);
    stage = 'done';
    retryBtn.hidden = solved;
    ideaBtn.hidden = solved;
    ideaBtn.textContent = 'Show the idea';
    nextBtn.hidden = false;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
  };

  const showIdea = () => {
    const { pos, q } = items[i];
    if (!tries) {
      // Shown before trying: counts as not found, and a move played after it doesn't count.
      tries = 1;
      recordAnswer('improve', pos.id, false);
      logEvent('strategy_answer', { drill: 'improve', pos: pos.id, shown: true, solved: false });
    }
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    board.show(pos.fen, { interactive: false, orientation: orientation(pos.fen), lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined });
    const route = q.w.route ?? [];
    board.shapes([
      { orig: q.w.worst[0].square, brush: 'yellow' },
      ...(q.engine ? [{ orig: q.engine.from, dest: q.engine.to, brush: 'green' as const }] : []),
      ...route.slice(1).map((t, k) => ({ orig: route[k], dest: t, brush: 'blue' as const })),
    ]);
    $('st-list').insertAdjacentHTML(
      'beforeend',
      `<li class="st-f found">${esc(planText(q))}${q.engine && route.length ? ' (Green: the engine\'s move. Blue: the route.)' : ''}</li>`,
    );
    ideaBtn.hidden = true;
    retryBtn.hidden = false;
  };

  const finish = () => {
    $('st-content').innerHTML = `<section class="card st-done">
        <h2>Round done</h2>
        <p>Worst piece found: <b>${found} of ${items.length}</b> · improved on the first try: <b>${improved} of ${items.length}</b></p>
        <p>${
          improved >= items.length * 0.8
            ? 'Very good: you see which piece needs help, and how. Use the same question in your own games when you don\'t know what to do.'
            : improved >= items.length * 0.5
              ? 'Good progress. Another round will make it quicker to see.'
              : 'This takes practice. Count the safe squares of each piece slowly, and look at the idea when you miss one.'
        }</p>
        <div class="st-actions">
          <a class="button primary" href="#/s/${m.id}/practice" id="st-again">Another round</a>
          <a class="button" href="#/s/${m.id}">Back to the module</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, ['s', m.id, 'practice']);
    });
  };

  board.api.set({
    events: {
      select: (key) => {
        if (!live() || stage !== 'tap') return;
        const now = Date.now();
        if (lastTap.key === key && now - lastTap.at < 350) return; // the same tap, reported twice
        lastTap = { key, at: now };
        board.api.selectSquare(null);
        onTap(key as Square);
      },
    },
  });
  retryBtn.addEventListener('click', () => {
    const lis = [...$('st-list').children];
    // Keep the step 1 answer, drop the last move's verdict.
    const firstVerdict = lis.findIndex((li, k) => k > 0 && li.classList.contains('st-verdict'));
    if (firstVerdict > 0) lis.slice(firstVerdict).forEach((li) => li.remove());
    startMove();
    nextBtn.hidden = false; // you can always move on
  });
  ideaBtn.addEventListener('click', showIdea);
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

// ---------------------------------------------------------------- Practice: Find the break

interface BreakItem {
  pos: DrillPosition;
  q: BreakQuestion;
}

/** Quiet positions where one of the engine's two best moves is a pawn break: a third from your games. */
function pickBreaks(pool: DrillPosition[], n: number): BreakItem[] {
  const recent = new Set(strategyProgress().seen);
  const items: BreakItem[] = [];
  const take = (list: DrillPosition[], quota: number, skipRecent: boolean) => {
    for (const pos of list) {
      if (items.length >= quota) break;
      if ((skipRecent && recent.has(pos.id)) || items.some((i) => i.pos.id === pos.id)) continue;
      const q = breakQuestion(pos);
      if (q) items.push({ pos, q });
    }
  };
  take(shuffle(store.myGames().positions), Math.ceil(n / 3), true);
  take(shuffle(pool), n, true);
  if (items.length < n) take(shuffle(pool), n, false);
  return shuffle(items);
}

function renderBreakPractice(m: Module, t: Topic) {
  const drill = t.drills.find((d) => d.mode === 'play')!;
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t.id });
  frame(
    m,
    'play-' + t.id,
    `<div class="op-tabs"><span class="st-practice-title"><b>${esc(drill.label)}</b> · play the pawn move that opens the game</span><a href="#/s/${m.id}/learn/${t.id}">Learn this first</a></div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Loading positions…</p>
        <p class="small muted" id="st-pos"></p>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button" id="st-retry" hidden>Try another move</button>
          <button class="button" id="st-idea" hidden>Show the idea</button>
          <button class="button primary" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  const token = pageToken;
  loadPool().then((pool) => {
    if (token !== pageToken) return;
    const items = pickBreaks(pool, ROUND);
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runBreakRound(m, t, board, items, token);
  });
}

function runBreakRound(m: Module, t: Topic, board: Board, items: BreakItem[], token: number) {
  let i = 0;
  let tries = 0;
  let solvedCount = 0;
  let busy = false;
  const $ = (id: string) => document.getElementById(id)!;
  const retryBtn = $('st-retry') as HTMLButtonElement;
  const ideaBtn = $('st-idea') as HTMLButtonElement;
  const nextBtn = $('st-next') as HTMLButtonElement;
  const live = () => token === pageToken;
  const orientation = (fen: string) => (turnOf(fen) === 'w' ? 'white' : 'black');

  const play = () => {
    const { pos } = items[i];
    board.show(pos.fen, {
      interactive: true,
      onMove: (mv) => void onMove(mv),
      orientation: orientation(pos.fen),
      lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined,
    });
    retryBtn.hidden = ideaBtn.hidden = nextBtn.hidden = true;
    // Stuck before the first move: the answer, or the next position, are always there.
    if (!tries) {
      ideaBtn.hidden = nextBtn.hidden = false;
      ideaBtn.textContent = 'Show me the answer';
      nextBtn.textContent = 'Skip';
      nextBtn.classList.remove('primary');
    }
  };

  const show = () => {
    const { pos } = items[i];
    tries = 0;
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = 'Find a <b>pawn break</b>: play a pawn move that attacks one of their pawns and opens lines for your pieces.';
    $('st-pos').innerHTML = positionLabel(pos);
    $('st-list').innerHTML = '';
    play();
  };

  const onMove = async (move: Move) => {
    if (!live() || busy) return;
    busy = true;
    const { pos, q } = items[i];
    tries++;
    board.freeze();
    $('st-list').innerHTML = '<li class="small muted">Checking your move with the engine…</li>';
    const after = await analyseAfter(move);
    busy = false;
    if (!live() || items[i].pos !== pos) return;
    const verdict = gradeMove(pos, move, after);
    const b = asBreak(pos.fen, move);
    const safe = verdict.outcome !== 'miss';
    const solved = !!b && safe;
    if (tries === 1) {
      if (solved) solvedCount++;
      recordAnswer('break', pos.id, solved);
      logEvent('strategy_answer', { drill: 'break', pos: pos.id, move: move.san, isBreak: !!b, loss: Math.round(verdict.loss) });
    }
    const engineNote = q.engine.san === move.san ? 'That is the engine\'s choice too.' : `The engine's break: ${q.engine.text}`;
    let head: string;
    let lines: string[];
    if (solved) {
      head = `✓ ${move.san}: a good break.`;
      lines = [b!.text, engineNote];
    } else if (b) {
      head = `${move.san} is a break, but it doesn't work here.`;
      lines = [b.text, ...verdict.details];
    } else {
      head =
        move.piece === 'p'
          ? move.captured
            ? `${move.san} takes a pawn: that is a trade, not a break. A break steps up to an enemy pawn first.`
            : `${move.san} is a pawn move, but it doesn't touch any of their pawns, so it opens nothing yet.`
          : `${move.san} is a piece move: here, look for a pawn move that attacks one of their pawns.`;
      lines = safe ? [] : verdict.details;
    }
    $('st-list').innerHTML = `<li class="st-verdict ${solved ? 'ok' : ''}">${esc(head)}</li>${lines
      .map((l) => `<li class="st-f ${solved ? 'found' : 'missed'}">${esc(l)}</li>`)
      .join('')}`;
    board.shapes([
      { orig: move.from as Square, dest: move.to as Square, brush: solved ? 'green' : 'blue' },
      ...(b ? b.targets.map((s) => ({ orig: s, brush: 'yellow' as const })) : []),
      ...(safe ? [] : verdict.shapes.filter((x) => x.brush === 'red')),
    ]);
    retryBtn.hidden = ideaBtn.hidden = solved;
    ideaBtn.textContent = "Show the engine's move";
    nextBtn.hidden = false;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
  };

  const showIdea = () => {
    const { pos, q } = items[i];
    if (busy) return;
    if (!tries) {
      // Shown before trying: counts as not found, and a move played after it doesn't count.
      tries = 1;
      recordAnswer('break', pos.id, false);
      logEvent('strategy_answer', { drill: 'break', pos: pos.id, shown: true, solved: false });
    }
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    board.show(pos.fen, { interactive: false, orientation: orientation(pos.fen), lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined });
    board.shapes([
      { orig: q.engine.from, dest: q.engine.to, brush: 'green' },
      ...q.engine.targets.map((s) => ({ orig: s, brush: 'yellow' as const })),
    ]);
    const others = q.all.filter((x) => x.san !== q.engine.san).map((x) => x.san);
    $('st-list').insertAdjacentHTML(
      'beforeend',
      `<li class="st-f found">The engine's break: ${esc(q.engine.text)}${others.length ? ` Your other breaks here: ${esc(others.join(', '))}.` : ''}</li>`,
    );
    ideaBtn.hidden = true;
    retryBtn.hidden = false;
  };

  const finish = () => {
    $('st-content').innerHTML = `<section class="card st-done">
        <h2>Round done: ${solvedCount} of ${items.length} breaks found on the first try</h2>
        <p>${
          solvedCount >= items.length * 0.8
            ? 'Very good: you see where the position opens. In your games, ask the same question when nothing is happening.'
            : solvedCount >= items.length * 0.5
              ? 'Good progress. Another round will make it quicker to see.'
              : 'Breaks take practice. Look for pawns that can step up to touch an enemy pawn, then ask which file would open.'
        }</p>
        <div class="st-actions">
          <a class="button primary" href="#/s/${m.id}/practice/${t.id}" id="st-again">Another round</a>
          <a class="button" href="#/s/${m.id}/learn/${t.id}">Back to the idea</a>
          <a class="button" href="#/s/${m.id}">All ideas</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, ['s', m.id, 'practice', t.id]);
    });
  };

  retryBtn.addEventListener('click', () => {
    $('st-list').innerHTML = '';
    play();
    nextBtn.hidden = false; // you can always move on
  });
  ideaBtn.addEventListener('click', showIdea);
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

// ---------------------------------------------------------------- Practice: Trade or not?

interface TradeItem {
  pos: DrillPosition;
  q: TradeQuestion;
}

/** Trade positions, about half good trades and half bad ones; only one idea's when a topic is given. */
function pickTrades(pool: DrillPosition[], n: number, topic: string | null): TradeItem[] {
  const recent = new Set(strategyProgress().seen);
  const items: TradeItem[] = [];
  const count = { good: 0, bad: 0 };
  const take = (skipRecent: boolean) => {
    for (const pos of shuffle(pool)) {
      if (items.length >= n) break;
      if ((skipRecent && recent.has(pos.id)) || items.some((i) => i.pos.id === pos.id)) continue;
      const q = tradeQuestion(pos);
      if (!q || (topic && q.topic !== topic)) continue;
      const k = q.good ? 'good' : 'bad';
      if (count[k] >= Math.ceil(n * 0.6)) continue; // a mix, so "always trade" or "never trade" doesn't work
      count[k]++;
      items.push({ pos, q });
    }
  };
  take(true);
  if (items.length < n) take(false);
  return shuffle(items);
}

function renderTradePractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  frame(
    m,
    t ? t.id : 'practice',
    `<div class="op-tabs"><span class="st-practice-title"><b>Trade or not?</b> · ${esc(t ? t.title : 'all the ideas')}</span>${
      t ? `<a href="#/s/${m.id}/learn/${t.id}">Learn this first</a>` : ''
    }</div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Loading positions…</p>
        <p class="small muted" id="st-pos"></p>
        <div class="st-actions" id="st-choose" hidden>
          <button class="button primary" id="st-yes">Good trade: take</button>
          <button class="button" id="st-no">Bad trade: don't</button>
        </div>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button primary" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  board.api.set({ draggable: { enabled: false } });
  const token = pageToken;
  Promise.all([loadPool(), loadTrades()]).then(([pool]) => {
    if (token !== pageToken) return;
    const items = pickTrades(pool, ROUND, t ? t.drills[0].id : null);
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runTradeRound(m, t, board, items, token);
  });
}

function runTradeRound(m: Module, t: Topic | null, board: Board, items: TradeItem[], token: number) {
  let i = 0;
  let right = 0;
  let answered = false;
  const $ = (id: string) => document.getElementById(id)!;
  const choose = $('st-choose');
  const nextBtn = $('st-next') as HTMLButtonElement;

  const show = () => {
    const { pos, q } = items[i];
    answered = false;
    showPosition(board, pos);
    board.shapes([{ orig: q.move.from as Square, dest: q.move.to as Square, brush: 'blue' }]);
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = `<b>${esc(q.move.san)}</b> (blue arrow) trades your ${esc(q.give)} for their ${esc(q.take)}; they take back with ${esc(q.recaptureSan)}. Is it a good trade for you?`;
    $('st-pos').innerHTML = positionLabel(pos);
    $('st-list').innerHTML = '';
    choose.hidden = false;
    nextBtn.hidden = true;
  };

  const answer = (trade: boolean) => {
    if (answered || token !== pageToken) return;
    answered = true;
    const { pos, q } = items[i];
    const ok = trade === q.good;
    if (ok) right++;
    recordAnswer(q.topic, pos.id, ok);
    logEvent('strategy_answer', { drill: q.topic, pos: pos.id, trade, good: q.good });
    const head = ok
      ? `✓ Right: ${q.good ? 'a good trade' : 'a bad trade'}.`
      : `Not this time: it is ${q.good ? 'a good trade' : 'a bad trade'}.`;
    const reasonLi = (r: TradeQuestion['reasons'][number]) =>
      `<li class="st-f ${r.sign > 0 ? 'found' : 'wrong'}"><b>${r.sign > 0 ? 'For trading' : 'Against trading'}:</b> ${esc(r.text)}</li>`;
    $('st-list').innerHTML = `<li class="st-verdict ${ok ? 'ok' : ''}">${esc(head)}</li>
      ${q.reasons.map(reasonLi).join('')}
      <li class="st-f ${q.good ? 'found' : 'missed'}">${esc(engineVerdict(q))}</li>`;
    const best = q.rec.bestPv[0];
    board.shapes([
      { orig: q.move.from as Square, dest: q.move.to as Square, brush: q.good ? 'green' : 'red' },
      ...(!q.good && best ? [{ orig: best.slice(0, 2) as Square, dest: best.slice(2, 4) as Square, brush: 'green' as const }] : []),
    ]);
    choose.hidden = true;
    nextBtn.hidden = false;
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    nextBtn.focus();
  };

  const finish = () => {
    $('st-content').innerHTML = `<section class="card st-done">
        <h2>Round done: ${right} of ${items.length} right</h2>
        <p>${
          right >= items.length * 0.8
            ? 'Very good: you weigh trades like a strong player. Ask the same questions in your games before you take.'
            : right >= items.length * 0.5
              ? 'Good progress. Read the reasons on the ones you missed: they repeat from game to game.'
              : 'Trades are tricky. Before answering, ask the questions of each idea: material, which piece is better, the bishops, the pawns after.'
        }</p>
        <div class="st-actions">
          <a class="button primary" href="#/s/${m.id}/practice${t ? '/' + t.id : ''}" id="st-again">Another round</a>
          ${t ? `<a class="button" href="#/s/${m.id}/learn/${t.id}">Back to the idea</a>` : ''}
          <a class="button" href="#/s/${m.id}">All ideas</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, ['s', m.id, 'practice', ...(t ? [t.id] : [])]);
    });
  };

  $('st-yes').addEventListener('click', () => answer(true));
  $('st-no').addEventListener('click', () => answer(false));
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

// ---------------------------------------------------------------- Practice: What do they want?

interface ThreatItem {
  pos: DrillPosition;
  q: ThreatQuestion;
}

function pickThreats(pool: DrillPosition[], n: number): ThreatItem[] {
  const recent = new Set(strategyProgress().seen);
  const items: ThreatItem[] = [];
  const take = (skipRecent: boolean) => {
    for (const pos of shuffle(pool)) {
      if (items.length >= n) break;
      if ((skipRecent && recent.has(pos.id)) || items.some((i) => i.pos.id === pos.id)) continue;
      const q = threatQuestion(pos);
      if (q) items.push({ pos, q });
    }
  };
  take(true);
  if (items.length < n) take(false);
  return items;
}

function renderThreatPractice(m: Module) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: 'all' });
  frame(
    m,
    'practice',
    `<div class="op-tabs"><span class="st-practice-title"><b>What do they want?</b> · find their idea, then stop it</span><a href="#/s/${m.id}/learn/their-idea">Learn this first</a></div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Loading positions…</p>
        <p class="small muted" id="st-pos"></p>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button" id="st-skip" hidden>I don't see it: show me</button>
          <button class="button" id="st-retry" hidden>Try another move</button>
          <button class="button" id="st-idea" hidden>Show the engine's move</button>
          <button class="button primary" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  const token = pageToken;
  Promise.all([loadPool(), loadThreats()]).then(([pool]) => {
    if (token !== pageToken) return;
    const items = pickThreats(pool, ROUND);
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runThreatRound(m, board, items, token);
  });
}

function runThreatRound(m: Module, board: Board, items: ThreatItem[], token: number) {
  let i = 0;
  let tries = 0;
  let found = 0;
  let stopped = 0;
  let busy = false;
  const $ = (id: string) => document.getElementById(id)!;
  const skipBtn = $('st-skip') as HTMLButtonElement;
  const retryBtn = $('st-retry') as HTMLButtonElement;
  const ideaBtn = $('st-idea') as HTMLButtonElement;
  const nextBtn = $('st-next') as HTMLButtonElement;
  const live = () => token === pageToken;
  const mine = (fen: string) => (turnOf(fen) === 'w' ? 'white' : 'black');
  const last = (pos: DrillPosition): [Square, Square] | undefined => (pos.last ? [pos.last.from, pos.last.to] : undefined);
  const hide = () => (skipBtn.hidden = retryBtn.hidden = ideaBtn.hidden = nextBtn.hidden = true);

  const show = () => {
    const { pos, q } = items[i];
    tries = 0;
    hide();
    // Step 1: the same position, but it is their move. You play it for them.
    board.show(q.flipped, { interactive: true, onMove: (mv) => void onTheirMove(mv), orientation: mine(pos.fen), lastMove: last(pos) });
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = `<b>Step 1.</b> Imagine it is <b>their</b> move. What would they play? Move one of their pieces.`;
    $('st-pos').innerHTML = `${positionLabel(pos)} Nothing of yours is attacked yet, but they have an idea.`;
    $('st-list').innerHTML = '';
    skipBtn.hidden = false;
  };

  const explainThreat = (right: boolean, played?: Move) => {
    const { q } = items[i];
    $('st-list').innerHTML = `
      <li class="st-verdict ${right ? 'ok' : ''}">${
        right ? `✓ Yes: ${esc(played!.san)} is their idea.` : played ? `${esc(played.san)} isn't their most dangerous idea.` : 'Their idea:'
      }</li>
      <li class="st-f ${right ? 'found' : 'missed'}">${esc(q.text)}</li>`;
  };

  const startStop = () => {
    const { pos, q } = items[i];
    board.show(pos.fen, { interactive: true, onMove: (mv) => void onMyMove(mv), orientation: mine(pos.fen), lastMove: last(pos) });
    board.shapes([{ orig: q.threat.from as Square, dest: q.threat.to as Square, brush: 'red' }]);
    $('st-ask').innerHTML = `<b>Step 2.</b> Now it is your move: stop ${q.kind === 'mate' ? 'the mate' : `${esc(q.threat.san)}`} (red arrow).`;
    skipBtn.hidden = retryBtn.hidden = ideaBtn.hidden = nextBtn.hidden = true;
    // Stuck before the first move: the answer, or the next position, are always there.
    if (!tries) {
      ideaBtn.hidden = nextBtn.hidden = false;
      ideaBtn.textContent = 'Show me the answer';
      nextBtn.textContent = 'Skip';
      nextBtn.classList.remove('primary');
    }
  };

  const onTheirMove = (move: Move) => {
    if (!live()) return;
    const { pos, q } = items[i];
    const uci = move.from + move.to + (move.promotion ?? '');
    const right = q.accept.includes(uci);
    if (right) found++;
    recordAnswer('opp-threat', pos.id, right);
    logEvent('strategy_answer', { drill: 'opp-threat', pos: pos.id, move: move.san, right });
    explainThreat(right, move);
    startStop();
  };

  const onMyMove = async (move: Move) => {
    if (!live() || busy) return;
    busy = true;
    const { pos, q } = items[i];
    tries++;
    board.freeze();
    const note = document.createElement('li');
    note.className = 'small muted';
    note.textContent = 'Checking your move with the engine…';
    $('st-list').append(note);
    const after = await analyseAfter(move);
    busy = false;
    if (!live() || items[i].pos !== pos) return;
    note.remove();
    const verdict = gradeMove(pos, move, after);
    const ok = verdict.outcome !== 'miss';
    if (tries === 1) {
      if (ok) stopped++;
      recordAnswer('opp-stop', pos.id, ok);
      logEvent('strategy_answer', { drill: 'opp-stop', pos: pos.id, move: move.san, loss: Math.round(verdict.loss) });
    }
    const how = howStopped(pos.fen, move, q);
    const stillThere = !ok && after.pv[0] === q.threat.from + q.threat.to;
    const head = ok
      ? `✓ ${move.san} works: their idea is stopped.`
      : stillThere
        ? `${move.san} doesn't stop it: they still play ${q.threat.san}.`
        : `${move.san} doesn't work: it allows something else.`;
    const lines = ok ? (how.length ? how : ['The engine is happy with your move: their idea no longer works.']) : verdict.details;
    $('st-list').insertAdjacentHTML(
      'beforeend',
      `<li class="st-verdict ${ok ? 'ok' : ''}">${esc(head)}</li>${lines.map((l) => `<li class="st-f ${ok ? 'found' : 'missed'}">${esc(l)}</li>`).join('')}`,
    );
    board.shapes([
      { orig: move.from as Square, dest: move.to as Square, brush: ok ? 'green' : 'blue' },
      ...(ok ? [] : verdict.shapes.filter((x) => x.brush === 'red')),
    ]);
    retryBtn.hidden = ideaBtn.hidden = ok;
    ideaBtn.textContent = "Show the engine's move";
    nextBtn.hidden = false;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
  };

  const showIdea = () => {
    const { pos, q } = items[i];
    if (busy) return;
    if (!tries) {
      // Shown before trying: counts as not found, and a move played after it doesn't count.
      tries = 1;
      recordAnswer('opp-stop', pos.id, false);
      logEvent('strategy_answer', { drill: 'opp-stop', pos: pos.id, shown: true, solved: false });
    }
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    const best = pos.lines[0];
    const bestLine = lineToSan(pos.fen, best.pv, 5);
    board.show(pos.fen, { interactive: false, orientation: mine(pos.fen), lastMove: last(pos) });
    board.shapes([
      { orig: q.threat.from as Square, dest: q.threat.to as Square, brush: 'red' },
      { orig: best.uci.slice(0, 2) as Square, dest: best.uci.slice(2, 4) as Square, brush: 'green' },
    ]);
    const m0 = uciToMoveSafe(pos.fen, best.uci);
    const how = m0 ? howStopped(pos.fen, m0, q) : [];
    $('st-list').insertAdjacentHTML(
      'beforeend',
      `<li class="st-f found">The engine's move: ${esc(bestLine[0] ?? best.uci)} (green arrow).${how.length ? ` ${esc(how.join(' '))}` : ''} Its line: ${esc(bestLine.join(' '))}.</li>`,
    );
    ideaBtn.hidden = true;
    retryBtn.hidden = false;
  };

  const finish = () => {
    $('st-content').innerHTML = `<section class="card st-done">
        <h2>Round done</h2>
        <p>Their idea found: <b>${found} of ${items.length}</b> · stopped on the first try: <b>${stopped} of ${items.length}</b></p>
        <p>${
          found >= items.length * 0.8
            ? 'Very good: you see what they want. Keep asking the same question in every game, before every move.'
            : found >= items.length * 0.5
              ? 'Good progress. Their ideas are usually checks, captures, or an attack on something of yours that is loose.'
              : 'This is the hardest habit and the most useful one. Before each answer, look at what their last move attacks, then at your loose pieces and your king.'
        }</p>
        <div class="st-actions">
          <a class="button primary" href="#/s/${m.id}/practice" id="st-again">Another round</a>
          <a class="button" href="#/s/${m.id}">All ideas</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, ['s', m.id, 'practice']);
    });
  };

  skipBtn.addEventListener('click', () => {
    const { pos } = items[i];
    recordAnswer('opp-threat', pos.id, false);
    explainThreat(false);
    startStop();
  });
  retryBtn.addEventListener('click', () => {
    // Keep the step 1 answer, drop the last move's verdict.
    const lis = [...$('st-list').children];
    const k = lis.findIndex((li, n) => n > 0 && li.classList.contains('st-verdict'));
    if (k > 0) lis.slice(k).forEach((li) => li.remove());
    startStop();
    nextBtn.hidden = false; // you can always move on
  });
  ideaBtn.addEventListener('click', showIdea);
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

function uciToMoveSafe(fen: string, uci: string): Move | null {
  try {
    return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- play-a-move practice

/** One position of a play-a-move round (Use it, Converting an advantage). */
interface MoveItem {
  pos: DrillPosition;
  /** The question, as HTML-safe text. */
  ask: string;
  /** Marks on the board while you think (the weakness, the piece in danger). */
  marks: Shape[];
  /** Where the answer is recorded. */
  record: Drill['id'];
  /** The engine's move that does it, and what it does, in words (play questions). */
  engine?: Move;
  engineText?: string;
  /** Your move, judged: the engine's verdict and `after` (its view after your move) are given. */
  judge?(move: Move, verdict: ReturnType<typeof gradeMove>, after: AfterAnalysis): Judged;
  /** Judged exactly, without the engine (made-up endgames): used instead of `judge`. */
  judgeExact?(move: Move): Judged & { shapes?: Shape[] };
  /** A question answered with buttons instead of a move: the labels, and the answer judged. */
  choices?: string[];
  choose?(index: number): Judged & { shapes?: Shape[] };
}

interface Judged {
  solved: boolean;
  head: string;
  lines: string[];
}

interface MoveRound {
  title: string;
  /** Learn link shown next to the title, when practising one idea. */
  learn?: { href: string; text: string };
  again: string[];
  summary(right: number, n: number): string;
}

function renderMoveRound(m: Module, active: string, round: MoveRound, pick: (token: number) => Promise<MoveItem[]>) {
  frame(
    m,
    active,
    `<div class="op-tabs"><span class="st-practice-title">${round.title}</span>${round.learn ? `<a href="${round.learn.href}">${esc(round.learn.text)}</a>` : ''}</div>
    <div class="study st-board">
      <div class="board-wrap"><div id="st-board" class="board"></div></div>
      <div class="study-side">
        <div class="st-count small muted" id="st-count"></div>
        <p class="st-ask" id="st-ask">Finding positions…</p>
        <p class="small muted" id="st-pos"></p>
        <div class="st-actions" id="st-choose" hidden></div>
        <ul class="st-findings" id="st-list"></ul>
        <div class="st-actions">
          <button class="button" id="st-hint" hidden>Hint</button>
          <button class="button" id="st-retry" hidden>Try another move</button>
          <button class="button" id="st-idea" hidden>Show the engine's move</button>
          <button class="button primary" id="st-next" hidden>Next position</button>
        </div>
      </div>
    </div>`,
  );
  const board = new Board(document.getElementById('st-board')!);
  const token = pageToken;
  pick(token).then((items) => {
    if (token !== pageToken) return;
    if (!items.length) {
      document.getElementById('st-ask')!.textContent = 'No positions found right now: try again later.';
      return;
    }
    runMoveRound(m, round, board, items, token);
  });
}

function runMoveRound(m: Module, round: MoveRound, board: Board, items: MoveItem[], token: number) {
  let i = 0;
  let tries = 0;
  let right = 0;
  let busy = false;
  // A hint or the answer shown before the first move: the position doesn't count as right.
  let hinted = false;
  let revealed = false;
  const $ = (id: string) => document.getElementById(id)!;
  const hintBtn = $('st-hint') as HTMLButtonElement;
  const retryBtn = $('st-retry') as HTMLButtonElement;
  const ideaBtn = $('st-idea') as HTMLButtonElement;
  const nextBtn = $('st-next') as HTMLButtonElement;
  const live = () => token === pageToken;
  const orientation = (fen: string) => (turnOf(fen) === 'w' ? 'white' : 'black');

  const choose = $('st-choose');
  const play = () => {
    const { pos, marks, choices } = items[i];
    board.show(pos.fen, {
      interactive: !choices,
      onMove: (mv) => void onMove(mv),
      orientation: orientation(pos.fen),
      lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined,
    });
    board.shapes([...marks, ...hintShapes()]);
    // Stuck? A hint, the answer, or the next position are always there.
    retryBtn.hidden = true;
    hintBtn.hidden = !items[i].engine || !!choices || hinted || tries > 0 || revealed;
    ideaBtn.hidden = !items[i].engine || !!choices;
    ideaBtn.textContent = tries || revealed ? "Show the engine's move" : 'Show me the answer';
    nextBtn.hidden = false;
    nextBtn.classList.toggle('primary', tries > 0 || revealed);
    nextBtn.textContent = tries || revealed ? (i + 1 < items.length ? 'Next position' : 'See your round') : 'Skip';
    choose.hidden = !choices;
    choose.innerHTML = (choices ?? []).map((c, k) => `<button class="button${k ? '' : ' primary'}" data-choice="${k}">${esc(c)}</button>`).join('');
  };

  const shown = (r: Judged) =>
    `<li class="st-verdict ${r.solved ? 'ok' : ''}">${esc(r.head)}</li>${r.lines
      .map((l) => `<li class="st-f ${r.solved ? 'found' : 'missed'}">${esc(l)}</li>`)
      .join('')}`;

  const onChoice = (k: number) => {
    const item = items[i];
    if (!live() || !item.choose || choose.hidden) return;
    const r = item.choose(k);
    if (r.solved) right++;
    recordAnswer(item.record, item.pos.id, r.solved);
    logEvent('strategy_answer', { drill: item.record, pos: item.pos.id, choice: k, solved: r.solved });
    $('st-list').innerHTML = shown(r);
    board.shapes([...item.marks, ...(r.shapes ?? [])]);
    choose.hidden = true;
    nextBtn.hidden = false;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
  };
  choose.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-choice]');
    if (b) onChoice(Number(b.dataset.choice));
  });

  /** The hint: a circle on the piece the engine's move starts from. */
  const hintShapes = (): Shape[] => {
    const e = items[i].engine;
    return hinted && e ? [{ orig: e.from as Square, brush: 'blue' }] : [];
  };

  const show = () => {
    const { pos, ask } = items[i];
    tries = 0;
    hinted = false;
    revealed = false;
    $('st-count').textContent = `Position ${i + 1} of ${items.length}`;
    $('st-ask').innerHTML = esc(ask);
    $('st-pos').innerHTML = positionLabel(pos);
    $('st-list').innerHTML = '';
    play();
  };

  const onMove = async (move: Move) => {
    if (!live() || busy) return;
    busy = true;
    const item = items[i];
    if (item.judgeExact) {
      busy = false; // answered at once: nothing to wait for
      tries++;
      const r = item.judgeExact(move);
      if (tries === 1 && !revealed) {
        const counts = r.solved && !hinted;
        if (counts) right++;
        recordAnswer(item.record, item.pos.id, counts);
        logEvent('strategy_answer', { drill: item.record, pos: item.pos.id, move: move.san, solved: r.solved, hinted });
      }
      board.freeze();
      $('st-list').innerHTML = shown(r);
      board.shapes([...item.marks, { orig: move.from as Square, dest: move.to as Square, brush: r.solved ? 'green' : 'blue' }, ...(r.shapes ?? [])]);
      afterAnswer(r.solved);
      return;
    }
    if (!item.judge) return;
    tries++;
    board.freeze();
    $('st-list').innerHTML = '<li class="small muted">Checking your move with the engine…</li>';
    const after = await analyseAfter(move);
    busy = false;
    if (!live() || items[i] !== item) return;
    const verdict = gradeMove(item.pos, move, after);
    const { solved, head, lines } = item.judge(move, verdict, after);
    if (tries === 1 && !revealed) {
      const counts = solved && !hinted;
      if (counts) right++;
      recordAnswer(item.record, item.pos.id, counts);
      logEvent('strategy_answer', { drill: item.record, pos: item.pos.id, move: move.san, solved, hinted, loss: Math.round(verdict.loss) });
    }
    $('st-list').innerHTML = shown({ solved, head, lines });
    board.shapes([
      ...item.marks,
      { orig: move.from as Square, dest: move.to as Square, brush: solved ? 'green' : 'blue' },
      ...(verdict.outcome !== 'miss' ? [] : verdict.shapes.filter((x) => x.brush === 'red')),
    ]);
    afterAnswer(solved);
  };

  const afterAnswer = (solved: boolean) => {
    hintBtn.hidden = true;
    retryBtn.hidden = solved;
    ideaBtn.hidden = solved || !items[i].engine;
    ideaBtn.textContent = "Show the engine's move";
    nextBtn.hidden = false;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
  };

  const showHint = () => {
    const { engine } = items[i];
    if (!engine || busy) return;
    hinted = true;
    hintBtn.hidden = true;
    board.shapes([...items[i].marks, ...hintShapes()]);
    $('st-list').innerHTML = `<li class="st-f">Hint: the move starts with your ${esc(PIECE_NAME[engine.piece])} on ${engine.from} (blue circle). Where can it go that does the job and is safe?</li>`;
    logEvent('strategy_hint', { drill: items[i].record, pos: items[i].pos.id });
  };

  const showIdea = () => {
    const { pos, marks, engine, engineText } = items[i];
    if (!engine || busy) return;
    if (!tries && !revealed) {
      // Shown before trying: counts as not found, so the idea comes back.
      recordAnswer(items[i].record, pos.id, false);
      logEvent('strategy_answer', { drill: items[i].record, pos: pos.id, shown: true, solved: false });
    }
    revealed = true;
    hintBtn.hidden = true;
    nextBtn.classList.add('primary');
    nextBtn.textContent = i + 1 < items.length ? 'Next position' : 'See your round';
    board.show(pos.fen, { interactive: false, orientation: orientation(pos.fen), lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined });
    board.shapes([...marks, { orig: engine.from as Square, dest: engine.to as Square, brush: 'green' }]);
    $('st-list').insertAdjacentHTML('beforeend', `<li class="st-f found">The engine's move (green arrow): ${esc(engineText ?? engine.san)}</li>`);
    ideaBtn.hidden = true;
    retryBtn.hidden = false;
    retryBtn.textContent = tries ? 'Try another move' : 'Play it myself';
  };

  const finish = () => {
    $('st-content').innerHTML = `<section class="card st-done">
        <h2>Round done: ${right} of ${items.length} on the first try</h2>
        <p>${esc(round.summary(right, items.length))}</p>
        <div class="st-actions">
          <a class="button primary" href="#/${round.again.join('/')}" id="st-again">Another round</a>
          ${round.learn ? `<a class="button" href="${round.learn.href}">Back to the idea</a>` : ''}
          <a class="button" href="#/s/${m.id}">All ideas</a>
        </div>
      </section>`;
    document.getElementById('st-again')!.addEventListener('click', (e) => {
      e.preventDefault();
      routeStrategy(ctx, round.again);
    });
  };

  retryBtn.addEventListener('click', () => {
    $('st-list').innerHTML = '';
    play();
  });
  hintBtn.addEventListener('click', showHint);
  ideaBtn.addEventListener('click', showIdea);
  nextBtn.addEventListener('click', () => {
    i++;
    if (i < items.length) show();
    else finish();
  });
  show();
}

/**
 * Up to n items from your games (a third) and the pool, made by `make` (null: no question there),
 * at most `cap` per record so a round mixes the ideas. Done in small steps, so the page stays
 * responsive while it looks (the rules take a moment per position).
 */
async function pickMoveItems(
  pool: DrillPosition[],
  n: number,
  cap: number,
  token: number,
  make: (pos: DrillPosition, turn: number) => MoveItem | null,
): Promise<MoveItem[]> {
  const recent = new Set(strategyProgress().seen);
  const items: MoveItem[] = [];
  const per: Record<string, number> = {};
  const take = async (list: DrillPosition[], quota: number, budget: number) => {
    let looked = 0;
    for (const pos of list) {
      if (items.length >= quota || looked++ > budget || token !== pageToken) break;
      if (looked % 40 === 0) await new Promise((r) => setTimeout(r, 0));
      if (items.some((x) => x.pos.id === pos.id)) continue;
      const item = make(pos, items.length);
      if (!item || (per[item.record] ?? 0) >= cap) continue;
      per[item.record] = (per[item.record] ?? 0) + 1;
      items.push(item);
    }
  };
  const fresh = (list: DrillPosition[]) => shuffle(list.filter((p) => !recent.has(p.id)));
  await take(fresh(store.myGames().positions), Math.ceil(n / 3), 300);
  await take(fresh(pool), n, 3000);
  // Few positions for this idea: seen ones are better than a short round.
  if (items.length < n) await take(shuffle(pool.filter((p) => recent.has(p.id))), n, 3000);
  return shuffle(items);
}

// ---------------------------------------------------------------- Practice: Use it

function useItem(pos: DrillPosition, q: UseQuestion): MoveItem {
  const goal = q.kind === 'attack' ? 'go after it' : q.kind === 'fix' ? 'fix it' : 'put a piece on that kind of square';
  return {
    pos,
    ask: useAsk(q),
    marks: q.finding ? [{ orig: q.finding.squares[0], brush: q.kind === 'attack' ? 'red' : 'yellow' }] : [],
    record: ('use-' + q.drill) as Drill['id'],
    engine: q.engine,
    engineText: q.engineText,
    judge(move, verdict) {
      const used = usesIt(pos.fen, move, q.drill, q.kind, q.finding);
      const safe = verdict.outcome !== 'miss';
      const engineNote = q.engine.san === move.san ? 'That is the engine\'s move too.' : `The engine's way: ${q.engineText}`;
      if (used && safe) return { solved: true, head: `✓ ${move.san}: good.`, lines: [used.text, engineNote] };
      if (used) return { solved: false, head: `${move.san} has the right idea, but it doesn't work here.`, lines: [used.text, ...verdict.details] };
      return safe
        ? { solved: false, head: `${move.san} is a fine move, but it doesn't ${goal}.`, lines: [] }
        : { solved: false, head: `${move.san} doesn't ${goal}, and the engine doesn't like it.`, lines: verdict.details };
    },
  };
}

function renderUsePractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'use', topic: t?.id ?? 'all' });
  const drills = (t ? useDrills(t) : topicsOf(m).flatMap(useDrills)).map((d) => d.id);
  renderMoveRound(
    m,
    'use',
    {
      title: `<b>Use it</b> · ${esc(t ? t.title : 'everything in this module')}`,
      learn: t ? { href: `#/s/${m.id}/practice/${t.id}`, text: 'Spot it first' } : undefined,
      again: ['s', m.id, 'use', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: you don\'t just see weaknesses and good squares, you use them.'
          : right >= n * 0.5
            ? 'Good progress. Seeing it is half the work; the other half is finding the move that uses it safely.'
            : 'Using an idea is harder than spotting it. Before you move, check that the move is safe: what can they take after it?',
    },
    (token) =>
      loadPool().then((pool) =>
        pickMoveItems(pool, ROUND, drills.length > 3 ? 3 : drills.length > 1 ? Math.ceil(ROUND / 2) : ROUND, token, (pos, turn) => {
          const q = useQuestion(pos, drills, turn);
          return q ? useItem(pos, q) : null;
        }),
      ),
  );
}

// ---------------------------------------------------------------- Practice: Converting an advantage

/** The engine's score for the side that just moved, in centipawns (mate: ±10000). */
function cpForMover(after: AfterAnalysis): number {
  if (after.mated) return 10000;
  if (after.stalemate || !after.score) return 0;
  if (after.score.mate !== undefined) return after.score.mate > 0 ? -10000 : 10000;
  return -(after.score.cp ?? 0);
}

function convItem(pos: DrillPosition, q: ConvQuestion): MoveItem {
  const goal: Record<ConvIdea, string> = {
    keep: '',
    safe: 'keep your piece safe',
    trade: 'trade a pair of pieces',
    passer: 'push your passed pawn',
    king: 'bring your king up',
  };
  return {
    pos,
    ask: convAsk(q),
    marks: q.finding ? [{ orig: q.finding.squares[0], brush: 'yellow' }] : [],
    record: CONV_DRILL[q.idea],
    engine: q.engine,
    engineText: q.engineText,
    judge(move, verdict, after) {
      const cp = cpForMover(after);
      // The engine's own move always keeps it (the check in the browser is a little shallower).
      const keeps = move.san === q.engine.san || (verdict.outcome !== 'miss' && cp >= KEEP_CP);
      const score = cp >= 10000 ? 'checkmate' : `${pawnsText(cp)}`;
      const was = pawnsText(q.cp);
      const ideas = convIdeas(pos.fen, move);
      const hit = q.idea === 'keep' ? null : ideas.find((r) => r.idea === q.idea);
      const what = hit?.text ?? ideas[0]?.text ?? quietText(pos.fen, move);
      const engineNote = q.engine.san === move.san ? 'That is the engine\'s move too.' : `The engine's way: ${q.engineText}`;
      if (cp >= 10000) return { solved: true, head: `✓ ${move.san} is checkmate!`, lines: [] };
      if (keeps && (q.idea === 'keep' || hit))
        return { solved: true, head: `✓ ${move.san}: good, you keep the advantage (${was} before, ${score} after).`, lines: [what, engineNote] };
      if (keeps)
        return {
          solved: false,
          head: `${move.san} keeps the advantage (${score}), but it doesn't ${goal[q.idea]}.`,
          lines: ideas.length ? [ideas[0].text] : [],
        };
      return {
        solved: false,
        head:
          cp <= 50
            ? `${move.san} gives the advantage away: the engine had you at ${was}, after it ${score}.`
            : `${move.san} gives back a big part of your advantage: ${was} before, ${score} after.`,
        lines: verdict.details,
      };
    },
  };
}

function renderConvertPractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  const ideas = (t ? t.drills : topicsOf(m).flatMap((x) => x.drills)).map((d) => ideaOf(d.id)).filter((x): x is ConvIdea => !!x);
  renderMoveRound(
    m,
    t ? t.id : 'practice',
    {
      title: `<b>${esc(t ? t.drills[0].label : 'Keep it winning')}</b> · ${t ? esc(t.title) : 'you are ahead: win it'}`,
      learn: t ? { href: `#/s/${m.id}/learn/${t.id}`, text: 'Learn this first' } : undefined,
      again: ['s', m.id, 'practice', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: you turn an advantage into more advantage, safely.'
          : right >= n * 0.5
            ? 'Good. When a move gave something back, it was usually a piece left loose or a threat not seen: check those before every move.'
            : 'Winning positions are where games are thrown away. Before each move: is anything of mine loose, and what can they do after my move?',
    },
    (token) =>
      Promise.all([loadPool(), loadConvert()]).then(([pool, extra]) =>
        pickMoveItems([...pool, ...extra], ROUND, ideas.length > 1 ? 3 : ROUND, token, (pos, turn) => {
          const q = convQuestion(pos, ideas, turn);
          return q ? convItem(pos, q) : null;
        }),
      ),
  );
}

// ---------------------------------------------------------------- Practice: Development and the initiative

const SIDE_NAME = { w: 'White', b: 'Black' } as const;

function devCountItem(pos: DrillPosition): MoveItem | null {
  const q = countQuestion(pos);
  if (!q) return null;
  const answers = ['w', 'equal', 'b'] as const;
  return {
    pos,
    ask: 'Count the knights and bishops that are out, and castling. Who is ahead in development (by two moves or more)?',
    marks: [],
    record: 'dev-count',
    choices: ['White is ahead', 'About equal', 'Black is ahead'],
    choose(k) {
      const ok = answers[k] === q.answer;
      const right = q.answer === 'equal' ? 'about equal' : `${SIDE_NAME[q.answer]} is ahead`;
      return {
        solved: ok,
        head: ok ? `✓ Right: ${right}.` : `Not this time: ${right}.`,
        lines: q.text,
        shapes: q.home.map((s) => ({ orig: s, brush: 'yellow' as const })),
      };
    },
  };
}

function devPlayItem(pos: DrillPosition, idea: DevIdea): MoveItem | null {
  const q = devQuestion(pos, idea);
  if (!q) return null;
  const goal: Record<DevIdea, string> = { develop: 'develop a piece or castle', tempo: 'make a threat', open: 'open the position' };
  return {
    pos,
    ask: devAsk(q),
    marks: [],
    record: `dev-${idea}` as Drill['id'],
    engine: q.engine,
    engineText: q.engineText,
    judge(move, verdict) {
      const text = devIdeaText(idea, pos.fen, move);
      const safe = verdict.outcome !== 'miss' || move.san === q.engine.san;
      const engineNote = q.engine.san === move.san ? 'That is the engine\'s move too.' : `The engine's way: ${q.engineText}`;
      if (text && safe) return { solved: true, head: `✓ ${move.san}: good.`, lines: [text, engineNote] };
      if (text) return { solved: false, head: `${move.san} has the right idea, but it doesn't work here.`, lines: [text, ...verdict.details] };
      return safe
        ? { solved: false, head: `${move.san} is a fine move, but it doesn't ${goal[idea]}.`, lines: [] }
        : { solved: false, head: `${move.san} doesn't ${goal[idea]}, and the engine doesn't like it.`, lines: verdict.details };
    },
  };
}

function renderDevPractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  const drills = (t ? t.drills : topicsOf(m).flatMap((x) => x.drills)).map((d) => d.id);
  renderMoveRound(
    m,
    t ? t.id : 'practice',
    {
      title: `<b>${esc(t ? t.drills[0].label : 'Development and the initiative')}</b> · ${t ? esc(t.title) : 'everything in this module'}`,
      learn: t ? { href: `#/s/${m.id}/learn/${t.id}`, text: 'Learn this first' } : undefined,
      again: ['s', m.id, 'practice', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: you count time like a strong player, and use it.'
          : right >= n * 0.5
            ? 'Good progress. In your games, count development every few moves in the opening: it tells you whether to open or keep it closed.'
            : 'Time is hard to see at first. Count the pieces at home on both sides, every time: it soon becomes automatic.',
    },
    (token) =>
      loadPool().then((pool) =>
        pickMoveItems(pool, ROUND, drills.length > 1 ? 3 : ROUND, token, (pos, turn) => {
          for (let k = 0; k < drills.length; k++) {
            const d = drills[(k + turn) % drills.length];
            const item = d === 'dev-count' ? devCountItem(pos) : devPlayItem(pos, d.slice(4) as DevIdea);
            if (item) return item;
          }
          return null;
        }),
      ),
  );
}

// ---------------------------------------------------------------- Practice: Simple endgames

function endgameItem(pos: DrillPosition): MoveItem | null {
  const rec = endgameRecord(pos);
  if (!rec) return null;
  if (rec.kind === 'square') {
    const a = squareAnswer(rec);
    return {
      pos,
      ask: endgameAsk(rec),
      marks: [],
      record: 'eg-square',
      choices: ['Yes, it catches the pawn', 'No, the pawn queens'],
      choose(k) {
        const ok = (k === 0) === a.catches;
        return {
          solved: ok,
          head: ok ? `✓ Right: ${a.catches ? 'the king catches it' : 'the pawn queens'}.` : `Not this time: ${a.catches ? 'the king catches it' : 'the pawn queens'}.`,
          lines: a.text,
          shapes: a.shapes,
        };
      },
    };
  }
  const best = goodMoves(rec);
  if (!best.length) return null;
  return {
    pos,
    ask: endgameAsk(rec),
    marks: [],
    record: rec.kind === 'win' ? 'eg-win' : 'eg-hold',
    engine: best[0],
    engineText: `${kpkJudge(rec, best[0]).text}${best.length > 1 ? ` (${best[1].san} works too.)` : ''}`,
    judgeExact(move) {
      const j = kpkJudge(rec, move);
      const goal = rec.kind === 'win' ? 'wins' : 'holds the draw';
      return {
        solved: j.good,
        head: j.good ? `✓ ${move.san} ${goal}.` : `${move.san} ${rec.kind === 'win' ? 'only draws' : 'loses'}.`,
        lines: [j.text],
        shapes: j.refute ? [{ orig: j.refute.from as Square, dest: j.refute.to as Square, brush: 'red' }] : [],
      };
    },
  };
}

function renderEndgamePractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  const drills = new Set((t ? t.drills : topicsOf(m).flatMap((x) => x.drills)).map((d) => d.id));
  renderMoveRound(
    m,
    t ? t.id : 'practice',
    {
      title: `<b>${esc(t ? t.drills[0].label : 'Simple endgames')}</b> · ${t ? esc(t.title) : 'king and pawn against king'}`,
      learn: t ? { href: `#/s/${m.id}/learn/${t.id}`, text: 'Learn this first' } : undefined,
      again: ['s', m.id, 'practice', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: these positions come up again and again, and you know them now.'
          : right >= n * 0.5
            ? 'Good progress. The ideas are few: the square, the opposition, the key squares. Read the explanations on the ones you missed.'
            : 'These need a few rounds to sink in. Read the idea again: the rule of the square first, then the opposition.',
    },
    (token) =>
      loadEndgames().then((list) =>
        pickMoveItems(
          endgamePositions(list.filter((r) => drills.has(`eg-${r.kind}` as Drill['id']))),
          ROUND,
          drills.size > 1 ? 4 : ROUND,
          token,
          (pos) => endgameItem(pos),
        ),
      ),
  );
}

// ---------------------------------------------------------------- Practice: Find the plan

function planItem(pos: DrillPosition, turn: number): MoveItem | null {
  const q = planQuestion(pos);
  if (!q) return null;
  // Take turns at which plan a position is chosen for, so a round has all of them.
  const want = PLAN_KINDS[turn % PLAN_KINDS.length];
  if (!q.options.some((o) => o.kind === want)) return null;
  return {
    pos,
    ask: 'A quiet position: what does it want? Choose the plan (the engine\'s best move carries it out).',
    marks: [],
    record: 'plan-pick',
    choices: PLAN_KINDS.map((k) => PLAN_LABEL[k]),
    choose(k) {
      const kind: PlanKind = PLAN_KINDS[k];
      const ok = q.options.some((o) => o.kind === kind);
      const names = q.options.map((o) => PLAN_LABEL[o.kind].toLowerCase());
      return {
        solved: ok,
        head: ok
          ? `✓ Right: ${PLAN_LABEL[kind].toLowerCase()}.${q.options.length > 1 ? ` (Also right here: ${names.filter((n) => n !== PLAN_LABEL[kind].toLowerCase()).join(', ')}.)` : ''}`
          : `Not this time: the plan here is to ${names.join(' or ')}.`,
        lines: q.options.map((o) => `${PLAN_LABEL[o.kind]}: ${o.text}`),
        shapes: q.options.map((o) => ({ orig: o.move.from as Square, dest: o.move.to as Square, brush: 'green' as const })),
      };
    },
  };
}

function renderPlanPractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  renderMoveRound(
    m,
    t ? t.id : 'practice',
    {
      title: `<b>What's the plan?</b> · read the position`,
      learn: { href: `#/s/${m.id}/learn/plan-pick`, text: 'Learn this first' },
      again: ['s', m.id, 'practice', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: you read positions like a strong player. Use the same eye in your games.'
          : right >= n * 0.5
            ? 'Good progress. Read the explanations of the ones you missed: the same kinds of positions come back.'
            : 'Reading a position takes many examples. Look first for what is urgent (their idea, your weakness), then for your best idea.',
    },
    (token) =>
      Promise.all([loadPool(), loadTrades(), loadThreats()]).then(([pool]) =>
        pickMoveItems(pool, ROUND, ROUND, token, (pos, turn) => planItem(pos, turn)),
      ),
  );
}

// ---------------------------------------------------------------- Practice: Space

function spaceCountItem(pos: DrillPosition): MoveItem | null {
  const q = spaceCount(pos);
  if (!q) return null;
  const answers = ['w', 'equal', 'b'] as const;
  return {
    pos,
    ask: 'Count the squares in the other half of the board that each side\'s pawns attack. Who has more space (by three or more)?',
    marks: [],
    record: 'space-count',
    choices: ['White has more', 'About equal', 'Black has more'],
    choose(k) {
      const ok = answers[k] === q.answer;
      const right = q.answer === 'equal' ? 'about equal' : `${SIDE_NAME[q.answer]} has more space`;
      return {
        solved: ok,
        head: ok ? `✓ Right: ${right}.` : `Not this time: ${right}.`,
        lines: q.text,
        shapes: [...q.w.map((s) => ({ orig: s, brush: 'green' as const })), ...q.b.map((s) => ({ orig: s, brush: 'red' as const }))],
      };
    },
  };
}

function spacePlayItem(pos: DrillPosition, idea: SpaceIdea): MoveItem | null {
  const q = spaceQuestion(pos, idea);
  if (!q) return null;
  const goal = idea === 'gain' ? 'gain space' : 'free your position (a trade of pieces or a pawn break)';
  return {
    pos,
    ask: spaceAsk(q),
    marks: [],
    record: `space-${idea}` as Drill['id'],
    engine: q.engine,
    engineText: q.engineText,
    judge(move, verdict) {
      const text = spaceIdeaText(idea, pos.fen, move);
      const safe = verdict.outcome !== 'miss' || move.san === q.engine.san;
      const engineNote = q.engine.san === move.san ? 'That is the engine\'s move too.' : `The engine's way: ${q.engineText}`;
      if (text && safe) return { solved: true, head: `✓ ${move.san}: good.`, lines: [text, engineNote] };
      if (text) return { solved: false, head: `${move.san} has the right idea, but it doesn't work here.`, lines: [text, ...verdict.details] };
      return safe
        ? { solved: false, head: `${move.san} is a fine move, but it doesn't ${goal}.`, lines: [] }
        : { solved: false, head: `${move.san} doesn't work here: the engine doesn't like it.`, lines: verdict.details };
    },
  };
}

function renderSpacePractice(m: Module, t: Topic | null) {
  logEvent('strategy_page', { module: m.id, page: 'practice', topic: t?.id ?? 'all' });
  const drills = (t ? t.drills : topicsOf(m).flatMap((x) => x.drills)).map((d) => d.id);
  renderMoveRound(
    m,
    t ? t.id : 'practice',
    {
      title: `<b>${esc(t ? t.drills[0].label : 'Space')}</b> · ${t ? esc(t.title) : 'everything in this module'}`,
      learn: t ? { href: `#/s/${m.id}/learn/${t.id}`, text: 'Learn this first' } : undefined,
      again: ['s', m.id, 'practice', ...(t ? [t.id] : [])],
      summary: (right, n) =>
        right >= n * 0.8
          ? 'Very good: you see who has room and what to do about it.'
          : right >= n * 0.5
            ? 'Good progress. Count the pawns\' squares in the other half: after a few rounds you will see it at a glance.'
            : 'Space takes practice to see. Count it every time: the squares in the other half that the pawns attack.',
    },
    (token) =>
      loadPool().then((pool) =>
        pickMoveItems(pool, ROUND, drills.length > 1 ? 4 : ROUND, token, (pos, turn) => {
          for (let k = 0; k < drills.length; k++) {
            const d = drills[(k + turn) % drills.length];
            const item = d === 'space-count' ? spaceCountItem(pos) : spacePlayItem(pos, d.slice(6) as SpaceIdea);
            if (item) return item;
          }
          return null;
        }),
      ),
  );
}

/** The Strategy card on the Home page: the next idea to read, or a practice round. */
export function strategyHomeCard(): string {
  const p = strategyProgress();
  const next = MODULES.flatMap((m) => topicsOf(m).map((t) => ({ m, t }))).find(({ t }) => !p.read[t.id]);
  const read = MODULES.reduce((n, m) => n + topicsOf(m).filter((t) => p.read[t.id]).length, 0);
  const total = MODULES.reduce((n, m) => n + topicsOf(m).length, 0);
  const practised = Object.values(p.drills).reduce((n, s) => n + s.seen, 0);
  return `<section class="card today-card strategy">
      <div class="tc-head"><span class="tc-icon">🧭</span><h2>Strategy</h2></div>
      <p>Weaknesses on both sides, the best squares for your pieces, pawn structures and breaks, good and bad trades, what your opponent wants, what to do when nothing is happening, how to win a won game, how to use time in the opening, simple endgames, finding the plan, and space. ${read} of ${total} ideas read${practised ? `, ${practised} positions practised` : ''}.</p>
      ${next ? `<a class="button primary" href="#/s/${next.m.id}/learn/${next.t.id}">Next idea: ${esc(next.t.title)}</a>` : ''}
      <a class="button" href="#/s/weaknesses/practice">Spot the weaknesses</a>
      <a class="button" href="#/s/placement/practice">Spot good and bad pieces</a>
      <a class="button" href="#/s/worst-piece/practice">Improve your worst piece</a>
      <a class="button" href="#/s/pawns/practice/breaks">Find the break</a>
      <a class="button" href="#/s/trades/practice">Trade or not?</a>
      <a class="button" href="#/s/opponent/practice">What do they want?</a>
      <a class="button" href="#/s/convert/practice">Keep it winning</a>
      <a class="button" href="#/s/development/practice">Development and the initiative</a>
      <a class="button" href="#/s/endgames/practice">Simple endgames</a>
      <a class="button" href="#/s/plan/practice">What's the plan?</a>
      <a class="button" href="#/s/space/practice">Who has more space?</a>
    </section>`;
}
