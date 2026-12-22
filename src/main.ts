import './style.css';
import { Chess, type Move, type Square } from 'chess.js';
import { Board } from './board.ts';
import { Engine, workerTransport } from './engine.ts';
import { colorName, lineToSan, uciToMove } from './chesslib.ts';
import {
  CATEGORY_LABEL,
  TAG_LABEL,
  gradeMove,
  type AfterAnalysis,
  type Category,
  type DrillPosition,
  type Verdict,
} from './fastmove.ts';
import { GameAnalyzer, importGames } from './mygames.ts';
import { buildSession, loadPool, poolIfLoaded, poolStats, type QueuedItem } from './pool.ts';
import { store, type Attempt } from './store.ts';
import { logEvent } from './log.ts';
import { pullState } from './sync.ts';
import { DESTINATION, evaluatePath, type StageStatus } from './path.ts';
import { leaveGames, routeGames } from './coach/games.ts';
import { runPasteAnalysis, setPasteEngine } from './coach/pasted.ts';
import { setExperimentEngine } from './experiment.ts';
import { leaveOpenings, openingSummary, routeOpenings } from './openings/pages.ts';
import { OPENINGS } from './openings/model.ts';
import { allProgress } from './openings/store.ts';
import { leaveStrategy, routeStrategy, strategyHomeCard } from './strategy/pages.ts';
import { leavePlay, playHomeCard, routePlay } from './play/page.ts';


const ENGINE_URL = import.meta.env.BASE_URL + 'stockfish/stockfish-19-lite-single.js';
const app = document.getElementById('app')!;

// One engine judges your moves; a second one analyses your imported games in the background.
const judge = new Engine(workerTransport(ENGINE_URL));
const background = new Engine(workerTransport(ENGINE_URL));
const judgeReady = judge.init({ Hash: 32 });
setExperimentEngine(judge, judgeReady);
const analyzer = new GameAnalyzer(background);
analyzer.onProgress = () => updateAnalysisBadge();
let currentView: View | null = null;

type View = 'today' | 'fast' | 'session' | 'openings' | 'strategy' | 'play' | 'games' | 'progress' | 'settings';

// Any unexpected error goes to the log (so we can see it in the chat) and on screen.
function reportError(message: string, stack?: string) {
  logEvent('error', { message, stack: stack?.slice(0, 1500), view: currentView });
  let box = document.getElementById('errorbox');
  if (!box) {
    box = document.createElement('div');
    box.id = 'errorbox';
    box.style.cssText =
      'position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#5a1f1f;color:#fff;padding:12px;border-radius:8px;font:14px system-ui,sans-serif';
    document.body.append(box);
  }
  box.innerHTML = `Something went wrong: ${esc(message)}<br><button onclick="location.reload()" style="margin-top:8px">Reload</button>`;
}
window.addEventListener('error', (e) => reportError(e.message, e.error?.stack));
window.addEventListener('unhandledrejection', (e) =>
  reportError(String(e.reason?.message ?? e.reason), e.reason?.stack),
);

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const fmtSec = (ms: number) => (ms / 1000).toFixed(ms < 10000 ? 1 : 0) + 's';
const median = (xs: number[]) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

const NAV_ICONS: Record<string, string> = {
  today: '<path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4z"/>',
  fast: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  openings: '<path d="M3 5.5C6 4 9 4 12 6.5 15 4 18 4 21 5.5v13c-3-1.5-6-1.5-9 1-3-2.5-6-2.5-9-1z"/><path d="M12 6.5v13"/>',
  strategy: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  play: '<path d="M9.5 20h5M8 20.5h8"/><path d="M10 17.5c.3-2.4-.6-4.3-2.2-6 1.4-.8 2.3-2.4 2.3-4.2a2.5 2.5 0 0 1 3.8 0c0 1.8.9 3.4 2.3 4.2-1.6 1.7-2.5 3.6-2.2 6z"/>',
  games: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/><path d="M4 4h8v8H4zM12 12h8v8h-8z" fill="currentColor" stroke="none" opacity=".35"/>',
  progress: '<path d="M3 20h18"/><path d="m4.5 15.5 4.5-4.5 3.5 3 7-7.5"/><path d="M15 6.5h4.5V11"/>',
  settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
};
// On a phone the seven tabs share one row: two of them use a shorter label there.
const SHORT: Record<string, string> = { fast: 'Fast', games: 'Games' };
const navButton = (view: string, label: string, on: boolean) =>
  `<button data-nav="${view}" class="${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''} title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS[view]}</svg>${
    SHORT[view] ? `<span class="nl-long">${label}</span><span class="nl-short">${SHORT[view]}</span>` : `<span>${label}</span>`
  }</button>`;

function shell(view: View, body: string) {
  app.innerHTML = `
    <header class="top view-${view}">
      <div class="top-inner">
        <button class="brand" data-nav="home" aria-label="Chess Coach home"><span class="logo">♞</span><span class="brand-text">Chess Coach</span></button>
        <nav>
          ${navButton('today', 'Home', view === 'today')}
          ${navButton('fast', 'Fast move', view === 'fast' || view === 'session')}
          ${navButton('openings', 'Openings', view === 'openings')}
          ${navButton('strategy', 'Strategy', view === 'strategy')}
          ${navButton('play', 'Play', view === 'play')}
          ${navButton('games', 'My games', view === 'games')}
          ${navButton('progress', 'Progress', view === 'progress')}
        </nav>
        <button data-nav="settings" class="gear ${view === 'settings' ? 'on' : ''}" aria-label="Settings"><svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS.settings}</svg></button>
      </div>
    </header>
    <main class="view-${view}">${body}</main>`;
  app.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach((b) => b.addEventListener('click', () => go(b.dataset.nav as View)));
}

// ---------------------------------------------------------------- addresses
//   #/  Home · #/fast  Fast move · #/openings, #/o/...  Openings · #/strategy, #/s/...  Strategy · #/play[/game]  Play · #/games[/<id>]  My games · #/progress · #/settings

const ROUTE: Record<string, string> = { today: '', fast: 'fast', openings: 'openings', strategy: 'strategy', play: 'play', games: 'games', progress: 'progress', settings: 'settings' };

/** Go to a top-level page (through the address, so the back button works). */
function go(view: View) {
  const hash = '#/' + (ROUTE[view] ?? '');
  if (location.hash === hash || (hash === '#/' && !location.hash)) route();
  else location.hash = hash;
}

let restoring = false; // putting the address back after "stay in the session"
let lastHash = location.hash;

function route() {
  const hash = location.hash || '#/';
  if (session && !restoring) {
    if (!confirm('Leave this session? Answers so far are kept.')) {
      restoring = true;
      history.pushState(null, '', lastHash || '#/fast');
      restoring = false;
      return;
    }
    endSession(false);
  }
  lastHash = hash;
  window.scrollTo(0, 0);
  const [path, query = ''] = hash.slice(2).split('?');
  const parts = path.split('/').filter(Boolean);
  const top = parts[0] ?? '';
  const view: View =
    top === 'fast' ? 'fast' : top === 'openings' || top === 'o' ? 'openings' : top === 'strategy' || top === 's' ? 'strategy' : top === 'play' ? 'play' : top === 'games' ? 'games' : top === 'progress' ? 'progress' : top === 'settings' ? 'settings' : 'today';
  if (view !== 'openings') leaveOpenings();
  if (view !== 'games') leaveGames();
  if (view !== 'strategy') leaveStrategy();
  if (view !== 'play') leavePlay();
  currentView = view;
  if (view === 'today') renderToday();
  else if (view === 'fast') renderHome();
  else if (view === 'openings')
    routeOpenings({ shell: (body) => shell('openings', body), engine: judge, engineReady: judgeReady }, parts, new URLSearchParams(query));
  else if (view === 'strategy') routeStrategy({ shell: (body) => shell('strategy', body), engine: judge, engineReady: judgeReady }, parts);
  else if (view === 'play')
    routePlay({ shell: (body) => shell('play', body), makeEngine: () => new Engine(workerTransport(ENGINE_URL)), pauseOthers: (p) => analyzer.pause(p), evalEngine: judge, evalReady: judgeReady }, parts);
  else if (view === 'games') routeGames({ shell: (body) => shell('games', body), engine: judge, engineReady: judgeReady }, parts, new URLSearchParams(query));
  else if (view === 'progress') renderProgress();
  else if (view === 'settings') renderSettings();
}
window.addEventListener('hashchange', () => {
  if (!restoring) route();
});

// ---------------------------------------------------------------- Today (the home page)

function renderToday() {
  const pool = poolIfLoaded();
  if (!pool) loadPool().then(() => currentView === 'today' && !session && renderToday(), () => {});
  const settings = store.settings();
  const due = Object.values(store.reviews()).filter((r) => r.due <= Date.now()).length;
  const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
  const week = store.attempts().filter((a) => a.ts >= weekAgo).length;
  const prog = allProgress();
  const linesWeek = Object.values(prog).reduce((n, p) => n + Object.values(p.studied ?? {}).filter((ts) => ts >= weekAgo).length, 0);
  // the opening you worked on last, or the first one
  const recent = [...OPENINGS].sort((a, b) => (prog[b.id]?.ts ?? 0) - (prog[a.id]?.ts ?? 0))[0];
  const sum = recent ? openingSummary(recent) : null;
  const keysOpen = OPENINGS.reduce((n, op) => n + op.keyPositions.filter((k) => !prog[op.id]?.keys?.[k.id]?.lastRight).length, 0);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  shell(
    'today',
    `
    <section class="page-head">
      <h1>${hello}</h1>
      <p class="muted">${new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })} · This week: ${week} Fast move positions, ${linesWeek} opening lines.</p>
    </section>
    <div class="today-grid">
      <section class="card today-card fast">
        <div class="tc-head"><span class="tc-icon">⚡</span><h2>Fast move</h2></div>
        <p>${settings.sessionLength} positions from real games, ${settings.seconds ? settings.seconds + ' seconds each' : 'at your own pace'}. See the danger, see the chance, decide.</p>
        <p class="small muted">${due ? `<b>${due}</b> misses are due for review today.` : 'No reviews due today.'}</p>
        <button class="primary big" id="today-fast" ${pool ? '' : 'disabled'}>${pool ? 'Start a session' : 'Loading positions…'}</button>
        ${pathMini()}
      </section>
      ${
        sum
          ? `<section class="card today-card opening">
              <div class="tc-head"><span class="tc-icon">📖</span><h2>${esc(sum.op.name)}</h2></div>
              ${sum.cont ? `<a class="button primary" href="#/${sum.cont.route}">Continue: ${esc(sum.cont.label)}</a>` : `<a class="button primary" href="#/o/${sum.op.id}">Start the ${esc(sum.op.name)}</a>`}
              ${sum.next ? `<a class="button" href="#/o/${sum.op.id}/${sum.next.route}">Next step: ${esc(sum.next.title)} (${sum.next.done}/${sum.next.total})</a>` : ''}
              <div class="today-steps">${sum.steps
                .map((st) => `<a href="#/o/${sum.op.id}/${st.route}" class="${st.total && st.done === st.total ? 'done' : ''}"><span>${esc(st.title)}</span><span class="mp-bar"><i style="width:${st.total ? Math.round((100 * st.done) / st.total) : 0}%"></i></span></a>`)
                .join('')}</div>
            </section>`
          : ''
      }
      ${strategyHomeCard()}
      ${playHomeCard()}
      ${
        keysOpen && sum
          ? `<section class="card today-card train">
              <div class="tc-head"><span class="tc-icon">🎯</span><h2>Key positions</h2></div>
              <p>${keysOpen} position${keysOpen > 1 ? 's' : ''} to solve: find the move, and say why.</p>
              <a class="button" href="#/o/${sum.op.id}/train">Train now</a>
            </section>`
          : ''
      }
    </div>`,
  );
  if (pool) document.getElementById('today-fast')!.addEventListener('click', () => startSession(pool));
}

/** The current Fast move stage, in one line. */
function pathMini(): string {
  const { stages } = evaluatePath(store.attempts());
  const cur = stages.find((x) => !x.passed);
  return cur ? `<p class="small muted">Your stage: <b>${esc(cur.title)}</b></p>` : '';
}

// ---------------------------------------------------------------- Home

function renderHome() {
  // Draw at once; the positions may still be downloading on a slow connection.
  const pool = poolIfLoaded();
  if (!pool) {
    loadPool().then(
      () => currentView === 'fast' && !session && renderHome(),
      (e) => {
        logEvent('error', { where: 'loadPool', message: String((e as Error)?.message ?? e) });
        const btn = document.getElementById('start') as HTMLButtonElement | null;
        if (btn && currentView === 'fast') {
          btn.disabled = false;
          btn.textContent = "Couldn't load positions · tap to retry";
          btn.onclick = () => renderHome();
        }
      },
    );
  }
  const settings = store.settings();
  const { unseen, total } = pool ? poolStats(pool) : { unseen: '…', total: '…' };
  const due = Object.values(store.reviews()).filter((r) => r.due <= Date.now()).length;
  const mine = store.myGames();
  shell(
    'fast',
    `
    <section class="hero">
      <h1>Fast move</h1>
      <p>A position from a real game. It's your move: play what you'd play in a game, within ${
        settings.seconds ? settings.seconds + ' seconds' : 'your own time'
      }.</p>
      <p class="muted">You won't be told what's going on. There may be a chance for you, a threat against you, or nothing at all, just like in a game.</p>
      <button class="primary big" id="start" ${pool ? '' : 'disabled'}>${
        pool ? `Start · ${settings.sessionLength} positions` : 'Loading positions…'
      }</button>
    </section>
    <section class="facts">
      <div><b>${due}</b><span>misses due for review</span></div>
      <div><b>${unseen}</b><span>new positions (of ${total})</span></div>
      <div><b>${mine.positions.length}</b><span>from your games${
        mine.pending.length ? ` · <em id="badge">analysing ${mine.pending.length} more</em>` : ''
      }</span></div>
    </section>
    ${pathCard()}
    ${
      mine.username
        ? ''
        : `<p class="muted center">Tip: add your chess.com username in <a href="#" data-nav-link="settings">Settings</a> to practise moments from your own games.</p>`
    }`,
  );
  if (pool) document.getElementById('start')!.addEventListener('click', () => startSession(pool));
  bind('clock10', () => {
    store.saveSettings({ ...store.settings(), seconds: 10 });
    logEvent('settings', { seconds: 10, reason: 'stage 3' });
    renderHome();
  });
  app.querySelector('[data-nav-link]')?.addEventListener('click', (e) => {
    e.preventDefault();
    go('settings');
  });
}

function pathCard(): string {
  const { stages, newlyPassed } = evaluatePath(store.attempts());
  for (const id of newlyPassed) logEvent('milestone', { stage: id });
  const current = stages.find((s) => !s.passed && !s.locked);
  const speedReady = stages[0].passed && stages[1].passed && store.settings().seconds !== 10 && !stages[2].passed;
  return `
    <section class="card path">
      <h2>Your path</h2>
      <p class="destination"><span class="muted small">Destination</span><br>${esc(DESTINATION)}</p>
      ${stages.map((s) => stageRow(s, s === current)).join('')}
      ${speedReady ? '<button class="primary" id="clock10">Stages 1 and 2 passed: switch to the 10-second clock</button>' : ''}
    </section>`;
}

function stageRow(s: StageStatus, isCurrent: boolean): string {
  const state = s.passed ? 'passed' : s.locked ? 'locked' : isCurrent ? 'current' : 'open';
  const icon = s.passed ? '✓' : s.locked ? '○' : '→';
  const value =
    s.value === null
      ? `<span class="muted small">${s.sample}/${s.needed} answers so far</span>`
      : `<span class="small"><b>${Math.round(s.value)}%</b> now · pass at ${s.target}%${s.extra ? ` · ${esc(s.extra)}` : ''}</span>`;
  const bar = s.locked
    ? ''
    : `<div class="bar target" style="--target:${s.target}%"><div style="width:${s.value === null ? (100 * s.sample) / Math.max(1, s.needed) : s.value}%" class="${
        s.value === null ? 'warming' : ''
      }"></div></div>`;
  return `<div class="stage ${state}">
      <div class="stage-head"><span class="stage-icon">${icon}</span><b>${esc(s.title)}</b></div>
      <div class="stage-body">
        <p class="small">${esc(s.goal)}</p>
        ${bar}
        ${value}
        ${isCurrent ? `<p class="muted small">${esc(s.why)}</p>` : ''}
      </div>
    </div>`;
}

function updateAnalysisBadge() {
  const el = document.getElementById('badge');
  if (!el) return;
  const left = store.myGames().pending.length;
  el.textContent = left ? `analysing ${left} more` : 'all analysed';
}

// ---------------------------------------------------------------- Session

interface SessionState {
  id: string;
  queue: QueuedItem[];
  index: number;
  results: { item: QueuedItem; verdict: Verdict; ms: number; overTime: boolean }[];
  board: Board;
  startedAt: number;
  timerHandle: number;
  answered: boolean;
  overTime: boolean;
  retrying: boolean;
  animating: number;
}
let session: SessionState | null = null;

async function startSession(pool: DrillPosition[]) {
  const settings = store.settings();
  const queue = buildSession(pool, settings.sessionLength);
  if (queue.length === 0) {
    alert('No positions available yet. Try again in a moment.');
    return;
  }
  shell(
    'session',
    `
    <div class="session">
      <div class="statusbar">
        <span id="count"></span>
        <span id="side"></span>
        <span id="clock"></span>
      </div>
      <div class="timer"><div id="timerbar"></div></div>
      <div class="board-wrap"><div id="board" class="board"></div></div>
      <div id="panel" class="panel"></div>
    </div>`,
  );
  session = {
    id: 's' + Date.now(),
    queue,
    index: 0,
    results: [],
    board: new Board(document.getElementById('board')!),
    startedAt: 0,
    timerHandle: 0,
    answered: false,
    overTime: false,
    retrying: false,
    animating: 0,
  };
  analyzer.pause(true); // keep the CPU for judging your moves
  logEvent('session_start', {
    session: session.id,
    settings,
    size: queue.length,
    mix: {
      review: queue.filter((q) => q.review).length,
      mygame: queue.filter((q) => q.pos.source.type === 'mygame').length,
      opportunity: queue.filter((q) => q.pos.kind === 'opportunity').length,
      threat: queue.filter((q) => q.pos.kind === 'threat').length,
      quiet: queue.filter((q) => q.pos.kind === 'quiet').length,
    },
    screen: `${window.innerWidth}x${window.innerHeight}`,
    touch: 'ontouchstart' in window,
    localHour: new Date().getHours(),
  });
  await judgeReady;
  showPosition();
}

function current(): QueuedItem {
  return session!.queue[session!.index];
}

function showPosition() {
  const s = session!;
  const { pos } = current();
  s.answered = false;
  s.retrying = false;
  s.overTime = false;
  window.clearTimeout(s.animating);
  const turn = new Chess(pos.fen).turn();
  setText('count', `${s.index + 1} / ${s.queue.length}`);
  setText('side', `You play ${colorName(turn)}`);
  s.board.show(pos.fen, {
    lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined,
    interactive: true,
    onMove: (m) => onUserMove(m),
  });
  panel(`
    <p class="prompt">Your move${pos.last ? ` <span class="muted">· they just played ${esc(pos.last.san)}</span>` : ''}</p>
    ${current().review ? '<p class="tag">Review: you missed this one before</p>' : ''}
    <p class="muted small">Tap a piece, then tap where it should go.</p>`);
  startClock();
}

function startClock() {
  const s = session!;
  const seconds = store.settings().seconds;
  s.startedAt = performance.now();
  const bar = document.getElementById('timerbar')!;
  const tick = () => {
    if (!session || s.answered || s.retrying) return;
    const elapsed = performance.now() - s.startedAt;
    setText('clock', fmtSec(elapsed));
    if (seconds) {
      const frac = Math.min(1, elapsed / (seconds * 1000));
      bar.style.width = `${(1 - frac) * 100}%`;
      bar.classList.toggle('low', frac > 0.66);
      if (frac >= 1 && !s.overTime) {
        s.overTime = true;
        bar.classList.add('out');
        setText('clock', 'Time! Move anyway');
      }
    } else {
      bar.style.width = '100%';
    }
    s.timerHandle = requestAnimationFrame(tick);
  };
  bar.className = '';
  cancelAnimationFrame(s.timerHandle);
  s.timerHandle = requestAnimationFrame(tick);
}

async function analyseAfter(move: Move): Promise<AfterAnalysis> {
  const c = new Chess(move.after);
  if (c.isCheckmate()) return { score: null, pv: [], mated: true, stalemate: false };
  if (c.isDraw()) return { score: null, pv: [], mated: false, stalemate: true };
  const a = await judge.analyse(move.after, { depth: 12 });
  const top = a.lines[0];
  return { score: top?.score ?? { cp: 0 }, pv: top?.pv ?? [], mated: false, stalemate: false };
}

async function onUserMove(move: Move) {
  const s = session!;
  const item = current();
  const ms = performance.now() - s.startedAt;
  if (s.retrying) return onRetryMove(move);
  s.answered = true;
  cancelAnimationFrame(s.timerHandle);
  setText('clock', fmtSec(ms));
  panel(`<p class="prompt">Checking ${esc(move.san)}…</p>`);
  const after = await analyseAfter(move);
  if (session !== s) return;
  const verdict = gradeMove(item.pos, move, after);
  const overTime = s.overTime;
  s.results.push({ item, verdict, ms, overTime });

  const attempt: Attempt = {
    id: item.pos.id,
    ts: Date.now(),
    session: s.id,
    kind: item.pos.kind,
    theme: item.pos.theme,
    outcome: verdict.outcome,
    category: verdict.category,
    tags: verdict.tags,
    ms: Math.round(ms),
    overTime,
    clock: store.settings().seconds,
    fromMyGame: item.pos.source.type === 'mygame',
    review: item.review,
  };
  store.addAttempt(attempt);
  store.markSeen(item.pos.id);
  logEvent('attempt', {
    session: s.id,
    index: s.index,
    ...positionInfo(item),
    move: { san: move.san, uci: move.lan, piece: move.piece, captured: move.captured ?? null },
    ms: Math.round(ms),
    overTime,
    clockSeconds: store.settings().seconds,
    after: { score: after.score, pv: lineToSan(move.after, after.pv, 6), mated: after.mated, draw: after.stalemate },
    verdict: {
      outcome: verdict.outcome,
      category: verdict.category,
      categories: verdict.categories,
      tags: verdict.tags,
      loss: Math.round(verdict.loss * 10) / 10,
      headline: verdict.headline,
      details: verdict.details,
    },
  });
  if (verdict.outcome === 'miss') store.recordReview(item.pos, false);
  else if (item.review) store.recordReview(item.pos, true);

  // A miss comes back once more later in the same session.
  if (verdict.outcome === 'miss' && !item.review && s.queue.length - s.index > 3) {
    const at = Math.min(s.queue.length, s.index + 5);
    s.queue.splice(at, 0, { pos: item.pos, review: true });
  }
  showVerdict(verdict, move, ms, overTime);
}

function showVerdict(v: Verdict, move: Move, ms: number, overTime: boolean) {
  const s = session!;
  const { pos } = current();
  s.board.shapes(v.shapes);
  const cls = v.outcome === 'good' ? 'good' : v.outcome === 'ok' ? 'ok' : 'miss';
  const icon = v.outcome === 'good' ? '✓' : v.outcome === 'ok' ? '~' : '✗';
  const src =
    pos.source.type === 'mygame'
      ? `<p class="source">From your game vs ${esc(pos.source.opponent)}, move ${pos.source.moveNo}. In the game you played <b>${esc(
          pos.source.played,
        )}</b>.</p>`
      : '';
  const time = overTime ? `<span class="slow">${fmtSec(ms)}: over time</span>` : `<span class="muted">${fmtSec(ms)}</span>`;
  panel(`
    <div class="verdict ${cls}">
      <div class="headline"><span class="icon">${icon}</span><span>${esc(v.headline)}</span></div>
      ${v.details.map((d) => `<p>${esc(d)}</p>`).join('')}
      ${src}
      <p class="meta">${time}${v.outcome !== 'good' ? ` · engine's move: <b>${esc(v.bestSan)}</b>` : ''}</p>
    </div>
    <div class="actions">
      <button class="primary" id="next">${s.index + 1 < s.queue.length ? 'Next' : 'Finish'}</button>
      ${v.outcome !== 'good' ? '<button id="retry">Try again</button>' : ''}
      <button id="line">▶ Best moves</button>
    </div>
    ${legend(v)}`);
  bind('next', nextPosition);
  bind('retry', () => startRetry());
  bind('line', () => playLine(pos, v, move));
}

function legend(v: Verdict): string {
  const has = (b: string) => v.shapes.some((s) => s.brush === b);
  const parts = [
    has('blue') ? '<span><i class="sw blue"></i>the move you played</span>' : '',
    has('red') ? '<span><i class="sw red"></i>an attack on your piece</span>' : '',
    has('green') ? '<span><i class="sw green"></i>a defender, or the better move</span>' : '',
  ].filter(Boolean);
  return parts.length ? `<p class="legend"><b>Arrows:</b>${parts.join('')}</p>` : '';
}

function startRetry() {
  const s = session!;
  const { pos } = current();
  s.retrying = true;
  window.clearTimeout(s.animating);
  s.board.show(pos.fen, {
    lastMove: pos.last ? [pos.last.from, pos.last.to] : undefined,
    interactive: true,
    onMove: (m) => onUserMove(m),
  });
  panel(`<p class="prompt">Try again. Find a better move.</p><p class="muted small">This try isn't scored.</p>
    <div class="actions"><button id="skip">Skip</button></div>`);
  bind('skip', () => {
    logEvent('retry_skip', { session: s.id, index: s.index, id: pos.id });
    nextPosition();
  });
}

async function onRetryMove(move: Move) {
  const s = session!;
  const item = current();
  panel(`<p class="prompt">Checking ${esc(move.san)}…</p>`);
  const after = await analyseAfter(move);
  if (session !== s) return;
  const v = gradeMove(item.pos, move, after);
  s.board.shapes(v.shapes);
  const ok = v.outcome !== 'miss';
  logEvent('retry', {
    session: s.id,
    index: s.index,
    id: item.pos.id,
    move: { san: move.san, uci: move.lan },
    outcome: v.outcome,
    category: v.category,
    loss: Math.round(v.loss * 10) / 10,
  });
  panel(`
    <div class="verdict ${ok ? 'good' : 'miss'}">
      <div class="headline"><span class="icon">${ok ? '✓' : '✗'}</span><span>${esc(ok ? `${move.san} works.` : v.headline)}</span></div>
      ${(ok ? v.details.slice(0, 1) : v.details).map((d) => `<p>${esc(d)}</p>`).join('')}
    </div>
    <div class="actions">
      <button class="primary" id="next">${s.index + 1 < s.queue.length ? 'Next' : 'Finish'}</button>
      ${ok ? '' : '<button id="retry">Try again</button>'}
      <button id="line">▶ Best moves</button>
    </div>`);
  bind('next', nextPosition);
  bind('retry', () => startRetry());
  bind('line', () => playLine(item.pos, v, move));
}

/** Replay the engine's best moves from the starting position, then return to the verdict view. */
function playLine(pos: DrillPosition, v: Verdict, userMove: Move) {
  const s = session!;
  window.clearTimeout(s.animating);
  logEvent('show_line', { session: s.id, index: s.index, id: pos.id });
  const c = new Chess(pos.fen);
  const moves = pos.lines[0].pv.slice(0, 8);
  const labels = numberedLine(pos.fen, lineToSan(pos.fen, moves));
  const view = lineView();
  const render = (current: number, done = false) => {
    view.innerHTML =
      `<p class="small"><b>The engine's best moves from the starting position</b>${done ? ' · back to your move' : ''}</p>` +
      `<p class="line">${labels.map((l, k) => `<span class="${k === current ? 'cur' : k < current ? 'past' : ''}">${esc(l)}</span>`).join(' ')}</p>`;
  };
  s.board.shapes([]);
  s.board.showStatic(pos.fen, pos.last ? [pos.last.from, pos.last.to] : undefined);
  render(-1);
  let i = 0;
  const step = () => {
    if (!session || session !== s) return;
    if (i >= labels.length) {
      s.animating = window.setTimeout(() => {
        s.board.showStatic(userMove.after, [userMove.from, userMove.to]);
        s.board.shapes(v.shapes);
        render(labels.length, true);
      }, 1600);
      return;
    }
    const m = uciToMove(c, moves[i]);
    if (!m) return;
    s.board.showStatic(c.fen(), [m.from as Square, m.to as Square]);
    render(i);
    i++;
    s.animating = window.setTimeout(step, 1100);
  };
  s.animating = window.setTimeout(step, 600);
}

/** "12. Nf3 Nc6 13. Bb5" style labels for a list of SAN moves starting at `fen`. */
function numberedLine(fen: string, sans: string[]): string[] {
  const [, side, , , , full] = fen.split(' ');
  let n = Number(full) || 1;
  let white = side === 'w';
  return sans.map((san, k) => {
    const label = white ? `${n}. ${san}` : k === 0 ? `${n}… ${san}` : san;
    if (!white) n++;
    white = !white;
    return label;
  });
}

function lineView(): HTMLElement {
  let el = document.getElementById('lineview');
  if (!el) {
    el = document.createElement('div');
    el.id = 'lineview';
    el.className = 'lineview';
    document.querySelector('#panel .actions')?.before(el);
  }
  return el;
}

function nextPosition() {
  const s = session!;
  window.clearTimeout(s.animating);
  s.index++;
  if (s.index >= s.queue.length) return finishSession();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showPosition();
}

function endSession(record: boolean) {
  if (!session) return;
  const s = session;
  cancelAnimationFrame(s.timerHandle);
  window.clearTimeout(s.animating);
  logEvent('session_end', {
    session: s.id,
    completed: record,
    answered: s.results.length,
    planned: s.queue.length,
    good: s.results.filter((r) => r.verdict.outcome === 'good').length,
    ok: s.results.filter((r) => r.verdict.outcome === 'ok').length,
    miss: s.results.filter((r) => r.verdict.outcome === 'miss').length,
    medianMs: median(s.results.map((r) => r.ms)),
    minutes: Math.round((Date.now() - Number(s.id.slice(1))) / 6000) / 10,
  });
  if (record && s.results.length) {
    store.addSession({
      id: s.id,
      ts: Date.now(),
      n: s.results.length,
      good: s.results.filter((r) => r.verdict.outcome === 'good').length,
      ok: s.results.filter((r) => r.verdict.outcome === 'ok').length,
      miss: s.results.filter((r) => r.verdict.outcome === 'miss').length,
      medianMs: median(s.results.map((r) => r.ms)),
    });
  }
  session = null;
  analyzer.pause(false);
  analyzer.run();
}

function finishSession() {
  const s = session!;
  const results = s.results;
  endSession(true);
  const good = results.filter((r) => r.verdict.outcome !== 'miss').length;
  const misses = results.filter((r) => r.verdict.outcome === 'miss');
  const byCat = new Map<Category, number>();
  for (const r of misses) byCat.set(r.verdict.category, (byCat.get(r.verdict.category) ?? 0) + 1);
  const topCat = [...byCat.entries()].sort((a, b) => b[1] - a[1])[0];
  const path = evaluatePath(store.attempts());
  for (const id of path.newlyPassed) logEvent('milestone', { stage: id });
  const newly = path.stages.filter((st) => path.newlyPassed.includes(st.id)).map((st) => st.title);
  shell(
    'fast',
    `
    <section class="hero">
      <h1>${good} / ${results.length}</h1>
      <p>moves that kept you safe or took your chance · median time ${fmtSec(median(results.map((r) => r.ms)))}</p>
      ${newly.length ? `<p class="milestone">🎉 Stage passed: <b>${esc(newly.join(', '))}</b></p>` : ''}
      ${topCat ? `<p>Most common miss today: <b>${esc(CATEGORY_LABEL[topCat[0]])}</b> (${topCat[1]}×)</p>` : '<p>No misses. Excellent.</p>'}
      <button class="primary big" id="again">Another session</button>
      <button class="link" data-goto="progress">See progress</button>
    </section>
    ${
      misses.length
        ? `<section class="list"><h2>Your misses</h2>${misses
            .map(
              (r) =>
                `<div class="row"><b>${esc(r.verdict.userSan)}</b> ${esc(CATEGORY_LABEL[r.verdict.category])}<span class="muted"> · better: ${esc(
                  r.verdict.bestSan,
                )}</span></div>`,
            )
            .join('')}<p class="muted small">They'll come back for review tomorrow.</p></section>`
        : ''
    }`,
  );
  document.getElementById('again')!.addEventListener('click', async () => startSession(await loadPool()));
  app.querySelector('[data-goto]')!.addEventListener('click', () => go('progress'));
}

// ---------------------------------------------------------------- Progress

function renderProgress() {
  const attempts = store.attempts().filter((a) => !a.review);
  const all = store.attempts();
  const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
  const recent = attempts.filter((a) => a.ts >= weekAgo);
  const older = attempts.filter((a) => a.ts < weekAgo);

  const rate = (xs: Attempt[]) => (xs.length ? Math.round((100 * xs.filter((a) => a.outcome !== 'miss').length) / xs.length) : null);
  const kindRow = (label: string, f: (a: Attempt) => boolean) => {
    const r = recent.filter(f);
    const o = older.filter(f);
    const rr = rate(r);
    return `<div class="stat">
      <div class="stat-label">${label}</div>
      <div class="bar"><div style="width:${rr ?? 0}%"></div></div>
      <div class="stat-num">${rr === null ? '–' : rr + '%'} <span class="muted small">${r.length ? `(${r.length})` : ''}${
        rate(o) !== null ? ` · before: ${rate(o)}%` : ''
      }</span></div>
    </div>`;
  };

  const missTags = new Map<string, number>();
  const missCats = new Map<Category, number>();
  for (const a of all.slice(-300).filter((x) => x.outcome === 'miss')) {
    missCats.set(a.category, (missCats.get(a.category) ?? 0) + 1);
    for (const t of new Set(a.tags)) missTags.set(t, (missTags.get(t) ?? 0) + 1);
  }
  const top = <K,>(m: Map<K, number>) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const sessions = store.sessions().slice(-12).reverse();
  const dueCount = Object.values(store.reviews()).length;

  shell(
    'progress',
    attempts.length === 0
      ? `<section class="hero"><h1>No data yet</h1><p>Do a session first. This page shows where your eye is reliable and where it isn't.</p></section>`
      : `
    <section class="card">
      <h2>Last 7 days</h2>
      ${kindRow('Chances you took', (a) => a.kind === 'opportunity')}
      ${kindRow('Threats you handled', (a) => a.kind === 'threat')}
      ${kindRow('Quiet positions: safe move', (a) => a.kind === 'quiet')}
      ${kindRow('Overall', () => true)}
      <p class="muted small">Median time per move: ${fmtSec(median(recent.map((a) => a.ms)))} · over the clock: ${
        recent.length ? Math.round((100 * recent.filter((a) => a.overTime).length) / recent.length) : 0
      }%</p>
    </section>
    <section class="card">
      <h2>Your blind spots</h2>
      ${
        missCats.size
          ? `<div class="chips">${top(missCats)
              .map(([c, n]) => `<span class="chip">${esc(CATEGORY_LABEL[c])} <b>${n}</b></span>`)
              .join('')}</div>
            ${
              missTags.size
                ? `<p class="muted small">Pieces or patterns involved in your misses:</p><div class="chips">${top(missTags)
                    .map(([t, n]) => `<span class="chip soft">${esc(TAG_LABEL[t] ?? t)} <b>${n}</b></span>`)
                    .join('')}</div>`
                : ''
            }`
          : '<p>No misses recorded.</p>'
      }
      <p class="muted small">${dueCount} position${dueCount === 1 ? '' : 's'} in your review queue.</p>
    </section>
    <section class="card">
      <h2>Sessions</h2>
      ${sessions
        .map(
          (s) =>
            `<div class="row"><span>${new Date(s.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} ${new Date(
              s.ts,
            ).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span><span><b>${s.good + s.ok}/${s.n}</b> <span class="muted">· ${fmtSec(
              s.medianMs,
            )}</span></span></div>`,
        )
        .join('')}
    </section>`,
  );
}

// ---------------------------------------------------------------- Settings

function renderSettings() {
  const s = store.settings();
  const mine = store.myGames();
  const opt = (vals: number[], cur: number, fmt: (v: number) => string) =>
    vals.map((v) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${fmt(v)}</option>`).join('');
  shell(
    'settings',
    `
    <section class="card">
      <h2>Practice</h2>
      <label>Time per move
        <select id="seconds">${opt([8, 10, 15, 20, 30, 0], s.seconds, (v) => (v ? `${v} seconds` : 'No clock'))}</select>
      </label>
      <label>Positions per session
        <select id="len">${opt([10, 15, 20, 30, 40], s.sessionLength, (v) => String(v))}</select>
      </label>
    </section>
    <section class="card">
      <h2>Your games</h2>
      <p class="muted small">Your public chess.com games become practice positions, especially the moments you got wrong.</p>
      <label>chess.com username
        <input id="user" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(s.username)}" placeholder="username" />
      </label>
      <button class="primary" id="import">Import / update games</button>
      <p id="importStatus" class="muted small">${
        mine.username
          ? `${mine.importedGames.length} games imported · ${mine.positions.length} usable positions${
              mine.pending.length ? ` · ${mine.pending.length} still being analysed` : ''
            }`
          : ''
      }</p>
    </section>
    <section class="card">
      <h2>Data</h2>
      <p class="muted small">Progress is stored in this browser only. A phone and a laptop each keep their own.</p>
      <button id="reset" class="danger">Reset progress</button>
    </section>`,
  );
  const persist = () =>
    store.saveSettings({
      seconds: Number((document.getElementById('seconds') as HTMLSelectElement).value),
      sessionLength: Number((document.getElementById('len') as HTMLSelectElement).value),
      username: (document.getElementById('user') as HTMLInputElement).value.trim(),
    });
  document.getElementById('seconds')!.addEventListener('change', persist);
  document.getElementById('len')!.addEventListener('change', persist);
  document.getElementById('user')!.addEventListener('change', persist);
  bind('import', async () => {
    persist();
    const status = document.getElementById('importStatus')!;
    const btn = document.getElementById('import') as HTMLButtonElement;
    btn.disabled = true;
    try {
      const added = await importGames(store.settings().username, (m) => (status.textContent = m));
      const mg = store.myGames();
      logEvent('import', { username: store.settings().username, added, games: mg.importedGames.length });
      status.textContent = `${added} new positions from ${mg.importedGames.length} games. Analysing them in the background (about a second each). They'll show up in sessions as they're ready.`;
      analyzer.pause(false);
      analyzer.run();
    } catch (e) {
      status.textContent = (e as Error).message;
    } finally {
      btn.disabled = false;
    }
  });
  bind('reset', () => {
    if (confirm('Delete all your answers, sessions and review queue on this device?')) {
      store.resetProgress();
      go('progress');
    }
  });
}

// ---------------------------------------------------------------- helpers

/** Everything about a position that matters when reading the log later. */
function positionInfo(item: QueuedItem) {
  const p = item.pos;
  return {
    id: p.id,
    fen: p.fen,
    sideToMove: p.fen.split(' ')[1],
    last: p.last?.san ?? null,
    kind: p.kind,
    theme: p.theme ?? null,
    review: item.review,
    source: p.source,
    engine: p.lines.map((l) => ({ score: l.score, line: lineToSan(p.fen, l.pv, 6) })),
  };
}

function panel(html: string) {
  const el = document.getElementById('panel');
  if (el) el.innerHTML = html;
}
function setText(id: string, text: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
function bind(id: string, fn: () => void) {
  document.getElementById(id)?.addEventListener('click', fn);
}

document.addEventListener('keydown', (e) => {
  if (!session || !session.answered) return;
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    document.getElementById('next')?.click();
  }
});

logEvent('app_open', { screen: `${window.innerWidth}x${window.innerHeight}`, touch: 'ontouchstart' in window, ua: navigator.userAgent });
// Startup. Draw the home screen straight away: on a slow connection, waiting for the
// saved progress or the positions would leave a blank page.
const bootStart = performance.now();
const pulled = pullState();
let bootDone = false;
const boot = (how: string) => {
  if (bootDone) return;
  bootDone = true;
  route();
  logEvent('boot', { how, ms: Math.round(performance.now() - bootStart) });
  // The background engine (your imported games) starts once the screen is up.
  // Pasted games (My games) go first: the imported-games analysis waits while one is analysed.
  window.setTimeout(() => {
    const ready = background.init({ Hash: 16 });
    setPasteEngine(background, ready, (p) => analyzer.pause(p));
    void ready.then(() => {
      void runPasteAnalysis();
      void analyzer.run();
    });
  }, 3000);
};
pulled.then((applied) => {
  if (!bootDone) boot('synced');
  else if (applied && !session && (currentView === 'fast' || currentView === 'today')) route(); // late copy from the server
});
window.setTimeout(() => boot('timeout'), 2500);
