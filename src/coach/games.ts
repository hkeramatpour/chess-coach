// My games: Claude's reviews of your own games. A list with your strengths and weaknesses
// across all games, and for each game the story plus a comment on every move (and what your
// opponent was probably thinking), on a board you can step through. Plus any game you paste
// (a PGN): the engine reviews it in the browser, by rules (pasted.ts), with "Try it" stops.
import { Chess, type Move, type Square } from 'chess.js';
import { Board } from '../board.ts';
import type { Engine } from '../engine.ts';
import { gradeMove, type Shape } from '../fastmove.ts';
import { store } from '../store.ts';
import {
  addPasted,
  deletePasted,
  isDone,
  isReady,
  onPasteProgress,
  parsePgn,
  pastedGames,
  pastedReview,
  positionAt,
  progressOf,
  runPasteAnalysis,
  type ParsedGame,
  type PastedGame,
  type PastedReview,
} from './pasted.ts';
import { logEvent } from '../log.ts';
import { showWhiteScore } from '../openings/evalchip.ts';
import { coachCached, loadCoach } from './data.ts';
import { closeNoteEditor, openNoteEditor, renderNotes } from './notes.ts';
import { moveLabel, setSpot } from './spot.ts';
import type { GameMove, GameReview, MoveMark, Profile, WhiteScore } from './types.ts';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const list = (xs: string[]) => (xs.length ? `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
const RESULT = { win: 'Won', loss: 'Lost', draw: 'Draw', none: 'Game' } as const;
const MARK: Record<MoveMark, { sym: string; text: string; cls: string }> = {
  great: { sym: '!', text: 'Great move', cls: 'mk-great' },
  good: { sym: '', text: 'Good move', cls: 'mk-good' },
  inaccuracy: { sym: '?!', text: 'Inaccuracy', cls: 'mk-inacc' },
  mistake: { sym: '?', text: 'Mistake', cls: 'mk-mistake' },
  blunder: { sym: '??', text: 'Blunder', cls: 'mk-blunder' },
  missed: { sym: '', text: 'Missed chance', cls: 'mk-missed' },
};
const clockText = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const dateText = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export interface GamesContext {
  shell(body: string): void;
  engine: Engine;
  engineReady: Promise<void>;
}

let view: { g: GameReview; board: Board; ply: number; fens: string[]; ctx: GamesContext; trying: number } | null = null;
let unsubscribe: (() => void) | null = null;
let parsed: ParsedGame | null = null;

export function leaveGames() {
  if (view) setSpot(null);
  view = null;
  unsubscribe?.();
  unsubscribe = null;
  closeNoteEditor();
}

const pastedList = () => Object.values(pastedGames()).sort((a, b) => b.added - a.added);

/** #/games and #/games/<id>. */
export function routeGames(ctx: GamesContext, parts: string[], q: URLSearchParams) {
  leaveGames();
  const id = parts[1];
  if (id?.startsWith('pg')) return routePasted(ctx, id, Number(q.get('ply') ?? 0));
  const draw = (d = coachCached()) => {
    if (!d) return ctx.shell(`<div class="games-page"><p class="muted">Loading your games…</p></div>`);
    const g = id ? d.games.find((x) => x.id === id) : undefined;
    if (g) return renderGame(ctx, g, Number(q.get('ply') ?? 0));
    renderList(ctx, d.games, d.profile);
  };
  const had = coachCached();
  draw();
  void loadCoach().then((d) => {
    if (location.hash.split('?')[0] !== `#/games${id ? '/' + id : ''}`) return;
    if (!had || JSON.stringify(had.games.map((g) => g.id + g.headline)) !== JSON.stringify(d.games.map((g) => g.id + g.headline)) || JSON.stringify(had.profile) !== JSON.stringify(d.profile)) draw(d);
  });
}

// ---------------------------------------------------------------- the list

const oppName = (g: GameReview) => (g.me === 'white' ? g.black.name : g.white.name);

function profileHtml(p: Profile, games: GameReview[]): string {
  // "vs name", with the date when you played that opponent more than once
  const twice = (g: GameReview) => games.filter((x) => oppName(x) === oppName(g)).length > 1;
  const gameRef = (ids: string[]) =>
    ids
      .map((id) => games.find((g) => g.id === id))
      .filter((g): g is GameReview => !!g)
      .map((g) => `<a href="#/games/${g.id}">vs ${esc(oppName(g))}${twice(g) ? ` (${new Date(g.date + 'T12:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' })})` : ''}</a>`)
      .join(', ');
  const items = (xs: Profile['strengths']) =>
    `<ul class="pf-items">${xs.map((x) => `<li><b>${esc(x.title)}</b> ${esc(x.detail)}${x.games.length ? ` <span class="small muted">(${gameRef(x.games)})</span>` : ''}</li>`).join('')}</ul>`;
  return `<section class="card profile-card">
      <h2>You as a player <span class="small muted">from ${p.games} game${p.games === 1 ? '' : 's'}, ${dateText(p.updated)}</span></h2>
      <p class="lead">${esc(p.summary)}</p>
      <div class="pf-grid">
        <div class="pf-col pf-good"><h3>Strengths</h3>${items(p.strengths)}</div>
        <div class="pf-col pf-bad"><h3>Weaknesses</h3>${items(p.weaknesses)}</div>
      </div>
      ${p.focus.length ? `<div class="pf-focus"><h3>What to work on next</h3><ol>${p.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ol></div>` : ''}
    </section>`;
}

function renderList(ctx: GamesContext, games: GameReview[], profile: Profile | null) {
  const mine = (g: GameReview, m: GameMove) => (m.ply % 2 === 1) === (g.me === 'white');
  ctx.shell(`
    <div class="games-page">
      <h1>My games</h1>
      <p class="muted">Your games against people on chess.com, reviewed by Claude: the story of each game, every move explained, and what your opponent was probably thinking. Ask for new reviews in the chat. Or paste any game below and the engine reviews it here.</p>
      ${pasteCardHtml()}
      ${pastedListHtml()}
      ${profile ? profileHtml(profile, games) : ''}
      ${
        games.length
          ? `<div class="game-list">${games
              .map((g) => {
                const opp = g.me === 'white' ? g.black : g.white;
                const errs = g.moves.filter((m) => mine(g, m) && (m.mark === 'blunder' || m.mark === 'mistake')).length;
                return `<a class="card game-card" href="#/games/${g.id}">
                  <div class="gc-head"><span class="tag res-${g.result}">${RESULT[g.result]} ${esc(g.how)}</span><span class="small muted">${dateText(g.date)} · ${esc(g.timeControl)}</span></div>
                  <div class="gc-vs">You (${g.me === 'white' ? 'White' : 'Black'}) vs <b>${esc(opp.name)}</b> <span class="muted">${opp.rating}</span></div>
                  <div class="small muted">${esc(g.opening)} · ${Math.ceil(g.moves.length / 2)} moves${errs ? ` · ${errs} big mistake${errs === 1 ? '' : 's'} by you` : ''}</div>
                  <p class="gc-headline">${esc(g.headline)}</p>
                </a>`;
              })
              .join('')}</div>`
          : `<div class="card"><p>No reviewed games yet.</p><p class="small muted">Play a game against a person on chess.com, then ask Claude in the chat to review it.</p></div>`
      }
      <h2 class="games-notes-h">Your notes on games</h2>
      <div id="games-notes"></div>
    </div>`);
  renderNotes(
    document.getElementById('games-notes')!,
    { name: 'your games' },
    (n) => !!n.game,
    `<p class="small muted">None yet. In a game review, stop at a position and press <b>✎ Note</b> to write what you think.</p>`,
  );
  wirePaste();
  unsubscribe = onPasteProgress((pid) => {
    const g = pastedGames()[pid];
    const el = document.getElementById(`pgp-${pid}`);
    if (!g || !el) return;
    if (isReady(g)) return routeGames(ctx, ['games'], new URLSearchParams());
    el.innerHTML = progressHtml(g);
  });
}

// ---------------------------------------------------------------- pasting a game

function pasteCardHtml(): string {
  return `<section class="card paste-card">
      <h2>Review any game</h2>
      <p class="small muted">Paste a game as PGN, from chess.com, lichess or anywhere (both sites have it under Share or Export). The engine in this browser goes through every move (a minute or two for a whole game) and explains each one with the same rules as Fast move. No AI: the words come from the engine's numbers.</p>
      <textarea id="pg-text" rows="4" placeholder="[White &quot;…&quot;]
1. e4 e5 2. Nf3 Nc6 …"></textarea>
      <div class="pg-actions"><button id="pg-read" class="primary">Read the game</button></div>
      <div id="pg-step"></div>
    </section>`;
}

function progressHtml(g: PastedGame): string {
  const p = progressOf(g);
  if (isDone(g)) return `<div class="pg-bar"><i style="width:100%"></i></div><span class="small muted">Writing the review…</span>`;
  return `<div class="pg-bar"><i style="width:${Math.round((100 * p.done) / p.total)}%"></i></div><span class="small muted">The engine is going through the moves: ${p.done} of ${p.total} positions.</span>`;
}

function pastedCardHtml(g: PastedGame): string {
  const opp = g.me === 'white' ? g.black : g.white;
  const r = pastedReview(g);
  const mine = (m: GameMove) => (m.ply % 2 === 1) === (g.me === 'white');
  const errs = r ? r.moves.filter((m) => mine(m) && (m.mark === 'blunder' || m.mark === 'mistake' || m.mark === 'missed')).length : 0;
  return `<a class="card game-card pasted" href="#/games/${g.id}">
      <div class="gc-head"><span class="tag res-${g.result}">${RESULT[g.result]}${g.result === 'none' ? '' : ` ${esc(g.how)}`}</span><span class="small muted">${dateText(g.date)}${g.timeControl ? ` · ${esc(g.timeControl)}` : ''} · ${g.bot ? 'played here' : 'pasted'}</span></div>
      <div class="gc-vs">You (${g.me === 'white' ? 'White' : 'Black'}) vs <b>${esc(opp.name)}</b> ${opp.rating ? `<span class="muted">${opp.rating}</span>` : ''}</div>
      ${r ? `<div class="small muted">${g.opening ? `${esc(g.opening)} · ` : ''}${Math.ceil(r.moves.length / 2)} moves${errs ? ` · ${errs} big mistake${errs === 1 ? '' : 's'} by you` : ''}</div><p class="gc-headline">${esc(r.headline)}</p>` : `<div id="pgp-${g.id}" class="pg-progress">${progressHtml(g)}</div>`}
    </a>`;
}

function pastedListHtml(): string {
  const xs = pastedList();
  if (!xs.length) return '';
  return `<h2 class="games-notes-h">Games you pasted</h2><div class="game-list">${xs.map(pastedCardHtml).join('')}</div>${coachCached()?.games.length ? '<h2 class="games-notes-h">Reviewed by Claude</h2>' : ''}`;
}

function wirePaste() {
  const text = document.getElementById('pg-text') as HTMLTextAreaElement | null;
  const step = document.getElementById('pg-step');
  if (!text || !step) return;
  const read = () => {
    try {
      parsed = parsePgn(text.value);
    } catch (e) {
      parsed = null;
      step.innerHTML = `<p class="pg-error">${esc((e as Error).message)}</p>`;
      return;
    }
    const p = parsed;
    const n = Math.ceil(p.sans.length / 2);
    const res = p.resultTag === '*' ? 'no result' : p.resultTag.replace('1/2-1/2', '½–½');
    step.innerHTML = `<div class="pg-found">
        <p><b>${esc(p.white.name)}</b>${p.white.rating ? ` <span class="muted">${p.white.rating}</span>` : ''} (White) vs <b>${esc(p.black.name)}</b>${p.black.rating ? ` <span class="muted">${p.black.rating}</span>` : ''} (Black) · ${n} moves · ${res}${p.opening ? ` · ${esc(p.opening)}` : ''}</p>
        <p class="small">Which side were you?${p.guess ? ' (Guessed from your chess.com name.)' : ''}</p>
        <div class="pg-actions">
          <button class="${p.guess === 'white' ? 'primary' : ''}" data-side="white">I was White</button>
          <button class="${p.guess === 'black' ? 'primary' : ''}" data-side="black">I was Black</button>
        </div>
      </div>`;
    step.querySelectorAll<HTMLButtonElement>('[data-side]').forEach((b) =>
      b.addEventListener('click', () => {
        const id = addPasted(p, b.dataset.side as 'white' | 'black');
        logEvent('game_paste', { moves: p.sans.length, side: b.dataset.side });
        parsed = null;
        void runPasteAnalysis();
        location.hash = `#/games/${id}`;
      }),
    );
  };
  document.getElementById('pg-read')!.addEventListener('click', read);
  text.addEventListener('paste', () => window.setTimeout(read, 0));
}

/** #/games/pg…: the review, or its progress while the engine is still at work. */
function routePasted(ctx: GamesContext, id: string, ply: number) {
  const g = pastedGames()[id];
  if (!g) {
    return ctx.shell(`<div class="games-page"><a class="back" href="#/games">← My games</a><div class="card"><p>This game isn't here any more.</p></div></div>`);
  }
  const r = pastedReview(g);
  if (r) return renderGame(ctx, r, ply);
  const opp = g.me === 'white' ? g.black : g.white;
  ctx.shell(`<div class="games-page">
      <a class="back" href="#/games">← My games</a>
      <h1>You vs ${esc(opp.name)}</h1>
      <div class="card"><div id="pgp-${g.id}" class="pg-progress">${progressHtml(g)}</div>
      <p class="small muted">You can leave this page: the engine carries on while the app is open, and the review appears in My games when it's done.</p></div>
    </div>`);
  void runPasteAnalysis();
  unsubscribe = onPasteProgress((pid) => {
    if (pid !== id) return;
    const fresh = pastedGames()[id];
    if (!fresh) return;
    if (isReady(fresh)) return routeGames(ctx, ['games', id], new URLSearchParams());
    const el = document.getElementById(`pgp-${id}`);
    if (el) el.innerHTML = progressHtml(fresh);
  });
}

// ---------------------------------------------------------------- one game

function renderGame(ctx: GamesContext, g: GameReview, ply: number) {
  const opp = g.me === 'white' ? g.black : g.white;
  ctx.shell(`
    <div class="games-page game-review">
      <div class="gr-top">
        <a class="back" href="#/games">← My games</a>
        <span>${'pasted' in g ? '<button id="gdelete" class="chip">Delete</button> ' : ''}<button id="gnote-open" class="chip note-open" title="Write down what you understand here (key: N)">✎ Note</button></span>
      </div>
      <div class="gr-title">
        <h1>You vs ${esc(opp.name)} ${opp.rating ? `<span class="muted">${opp.rating}</span>` : ''}</h1>
        <span class="tag res-${g.result}">${RESULT[g.result]}${g.result === 'none' ? '' : ` ${esc(g.how)}`}</span>
        <span class="small muted">${[dateText(g.date), g.timeControl, g.opening].filter(Boolean).map(esc).join(' · ')}${g.url ? ` · <a href="${esc(g.url)}" target="_blank" rel="noopener">on ${g.url.includes('lichess') ? 'lichess' : 'chess.com'}</a>` : ''}${'pasted' in g ? ' · reviewed by the engine' : ''}</span>
      </div>
      <div class="gr-main">
        <div class="study" id="game-study">
          <div class="board-wrap"><div id="gboard" class="board"></div></div>
          <div class="study-side">
            <div class="controls">
              <button id="gfirst" aria-label="Start">|◀</button>
              <button id="gprev" aria-label="Back">◀</button>
              <span id="gcount" class="muted small"></span>
              <button id="gnext" class="primary" aria-label="Forward">▶</button>
              <button id="glast" aria-label="End">▶|</button>
            </div>
            <div id="gevalchip" class="evalchip"></div>
            <div id="ggraph" class="ggraph"></div>
            <div class="tree-card"><div class="tree-head"><span>Moves</span><span class="tree-key small">${(['blunder', 'mistake', 'inaccuracy'] as MoveMark[]).map((m) => `<i class="${MARK[m].cls}">${MARK[m].sym}</i> ${MARK[m].text.toLowerCase()}`).join(' ')}</span></div><div id="grmoves" class="gmoves"></div></div>
            <div id="gnote"></div>
          </div>
        </div>
      </div>
    </div>`);
  const c = new Chess();
  const fens = [c.fen()];
  for (const m of g.moves) {
    c.move(m.san);
    fens.push(c.fen());
  }
  view = { g, board: new Board(document.getElementById('gboard')!), ply: Math.max(0, Math.min(ply, g.moves.length)), fens, ctx, trying: 0 };
  const v = view;
  v.board.show(fens[v.ply], { interactive: false, orientation: g.me });
  const to = (p: number) => () => goTo(Math.max(0, Math.min(g.moves.length, p)));
  document.getElementById('gfirst')!.addEventListener('click', () => to(0)());
  document.getElementById('gprev')!.addEventListener('click', () => to(v.ply - 1)());
  document.getElementById('gnext')!.addEventListener('click', () => to(v.ply + 1)());
  document.getElementById('glast')!.addEventListener('click', () => to(g.moves.length)());
  document.getElementById('gnote-open')!.addEventListener('click', openNote);
  document.getElementById('gdelete')?.addEventListener('click', () => {
    if (!confirm('Delete this game and its review?')) return;
    deletePasted(g.id);
    location.hash = '#/games';
  });
  setSpot(() =>
    view === v
      ? {
          fen: v.fens[v.ply],
          label: `vs ${opp.name}, ${v.ply ? `after ${moveLabel(v.ply, g.moves[v.ply - 1].san)}` : 'start'}`,
          route: `#/games/${g.id}?ply=${v.ply}`,
          orientation: g.me,
          arrows: v.board.drawn(),
          lastMove: v.ply ? g.moves[v.ply - 1].uci : undefined,
        }
      : null,
  );
  drawGraph();
  logEvent('game_review_open', { game: g.id });
  drawGame();
}

function openNote() {
  const v = view;
  if (!v) return;
  const opp = v.g.me === 'white' ? v.g.black : v.g.white;
  openNoteEditor({ game: v.g.id, name: `your game against ${opp.name}` });
}

function goTo(ply: number) {
  const v = view!;
  v.ply = ply;
  v.trying = 0;
  history.replaceState(null, '', `#/games/${v.g.id}${ply ? `?ply=${ply}` : ''}`);
  drawGame();
}

const isMine = (g: GameReview, m: GameMove) => (m.ply % 2 === 1) === (g.me === 'white');

function drawGame() {
  const v = view!;
  const { g, ply } = v;
  const m = ply ? g.moves[ply - 1] : null;
  v.board.showStatic(v.fens[ply], m ? [m.uci.slice(0, 2) as Square, m.uci.slice(2, 4) as Square] : undefined);
  // A move that cost something: the engine's choice in blue, where it should have gone.
  const showBest = m?.best && m.loss >= 5;
  v.board.shapes(showBest ? [{ orig: m!.best!.uci.slice(0, 2), dest: m!.best!.uci.slice(2, 4), brush: 'blue' } as Shape] : []);
  if (m) showWhiteScore(document.getElementById('gevalchip'), v.fens[ply], m.eval);
  else document.getElementById('gevalchip')!.innerHTML = '<b class="ev-num ev-equal">0.0</b><span>the start</span>';
  document.getElementById('gcount')!.textContent = `${ply} / ${g.moves.length}`;
  for (const [id, off] of [['gfirst', ply === 0], ['gprev', ply === 0], ['gnext', ply === g.moves.length], ['glast', ply === g.moves.length]] as const)
    (document.getElementById(id) as HTMLButtonElement).disabled = off;

  const box = document.getElementById('grmoves')!;
  box.innerHTML = g.moves
    .map((x, i) => {
      const num = i % 2 === 0 ? `<span class="gnum">${i / 2 + 1}.</span>` : '';
      const mk = x.mark ? MARK[x.mark] : null;
      return `${num}<button class="gmove ${i === ply - 1 ? 'cur' : ''} ${mk?.cls ?? ''} ${isMine(g, x) ? 'mine' : ''}" data-ply="${i + 1}" title="${mk ? mk.text : ''}">${esc(x.san)}${mk?.sym ?? ''}${x.key ? '<sup>★</sup>' : ''}</button>`;
    })
    .join('');
  box.querySelectorAll<HTMLButtonElement>('[data-ply]').forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.ply))));
  box.querySelector('.cur')?.scrollIntoView({ block: 'nearest' });
  document.querySelectorAll<SVGElement>('#ggraph .gg-cur').forEach((el) => {
    el.setAttribute('x1', String(ply));
    el.setAttribute('x2', String(ply));
  });

  const note = document.getElementById('gnote')!;
  if (!m) {
    note.innerHTML = summaryHtml(g);
    note.querySelectorAll<HTMLButtonElement>('[data-goto]').forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.goto))));
    return;
  }
  const mk = m.mark ? MARK[m.mark] : null;
  const who = isMine(g, m) ? 'You' : 'Your opponent';
  const time = m.spent !== undefined && m.clock !== undefined ? `${who === 'You' ? 'You' : 'They'} used ${m.spent < 10 ? m.spent.toFixed(1) : Math.round(m.spent)}s · ${clockText(m.clock)} left` : '';
  note.innerHTML = `
    <div class="note ${isMine(g, m) ? '' : 'theirs'} gr-note">
      <p class="note-head"><b>${moveLabel(m.ply, m.san)}</b> <span class="muted">${who}</span> ${mk ? `<span class="tag ${mk.cls}">${mk.text}</span>` : ''}${m.key ? ' <span class="tag key-tag">★ Key moment</span>' : ''}</p>
      <p>${esc(m.comment)}</p>
      ${m.thinking ? `<p class="gr-thinking"><b>What they were probably thinking:</b> ${esc(m.thinking)}</p>` : ''}
      ${showBest ? `<p class="small">Better: <b class="key-blue">${esc(m.best!.san)}</b> (the blue arrow).</p>` : ''}
      ${time ? `<p class="small muted gr-clock ${m.clock !== undefined && m.clock < 60 && isMine(g, m) ? 'low' : ''}">⏱ ${time}</p>` : ''}
      ${'pasted' in g && isMine(g, m) && (m.mark === 'blunder' || m.mark === 'mistake' || m.mark === 'missed') ? `<p><button id="gtry" class="chip try-chip">↺ Try it: what would you play here?</button></p>` : ''}
    </div>
    ${ply === g.moves.length ? `<div class="note"><p><b>${RESULT[g.result]} ${esc(g.how)}.</b> <button class="chip" id="gsum">Read the summary</button></p></div>` : ''}`;
  document.getElementById('gsum')?.addEventListener('click', () => goTo(0));
  document.getElementById('gtry')?.addEventListener('click', () => startTry(ply));
}

// ---------------------------------------------------------------- Try it

/** Back to the position before your mistake: play a better move, judged by the engine. */
function startTry(ply: number) {
  const v = view!;
  const r = v.g as PastedReview;
  const m = r.moves[ply - 1];
  v.trying = ply;
  document.getElementById('gevalchip')!.innerHTML = '<span class="muted">Your move: no numbers until you play.</span>';
  v.board.show(v.fens[ply - 1], { interactive: true, orientation: r.me, onMove: (mv) => void judgeTry(ply, mv) });
  const note = document.getElementById('gnote')!;
  note.innerHTML = `<div class="note gr-note try-note">
      <p class="note-head"><b>Your move, ${Math.ceil(ply / 2)}${ply % 2 ? '.' : '…'}</b> <span class="muted">In the game you played ${esc(m.san)}.</span></p>
      <p>What does their last move attack? Can you take something for free? Then play the move you think is best.</p>
      <p><button id="gtry-back" class="chip">Back to the game</button></p>
    </div>`;
  document.getElementById('gtry-back')!.addEventListener('click', () => goTo(ply));
}

async function judgeTry(ply: number, mv: Move) {
  const v = view!;
  const r = v.g as PastedReview;
  const stored = pastedGames()[r.id];
  if (!stored) return;
  const pos = positionAt(stored, ply);
  v.board.freeze();
  const note = document.getElementById('gnote')!;
  note.innerHTML = `<div class="note gr-note try-note"><p class="muted">Checking ${esc(mv.san)}…</p></div>`;
  const after = new Chess(mv.after);
  let score = null;
  let pv: string[] = [];
  if (!after.isGameOver()) {
    await v.ctx.engineReady;
    const a = await v.ctx.engine.analyse(mv.after, { depth: 12 });
    score = a.lines[0]?.score ?? null;
    pv = a.lines[0]?.pv ?? [];
  }
  if (view !== v || v.trying !== ply) return; // left meanwhile
  const verdict = gradeMove(pos, mv, { score, pv, mated: after.isCheckmate(), stalemate: after.isStalemate() });
  v.board.shapes(verdict.shapes);
  const ok = verdict.outcome !== 'miss';
  store.recordReview(pos, ok);
  logEvent('game_try', { game: r.id, ply, outcome: verdict.outcome });
  note.innerHTML = `<div class="note gr-note try-note ${ok ? 'try-good' : 'try-miss'}">
      <p class="note-head"><b>${ok ? '✓' : '✗'} ${esc(verdict.headline)}</b></p>
      ${verdict.details.map((d) => `<p>${esc(d)}</p>`).join('')}
      ${ok ? '' : '<p class="small muted">This position comes back in your Fast move review tomorrow.</p>'}
      <p><button id="gtry-again" class="chip">Try again</button> <button id="gtry-back" class="chip">Back to the game</button></p>
    </div>`;
  document.getElementById('gtry-again')!.addEventListener('click', () => startTry(ply));
  document.getElementById('gtry-back')!.addEventListener('click', () => goTo(ply));
}

function summaryHtml(g: GameReview): string {
  const keys = g.moves.filter((m) => m.key);
  return `<div class="note gr-summary">
      <p class="note-head"><b>The game in short</b></p>
      <p class="lead">${esc(g.headline)}</p>
      ${g.story.map((p) => `<p>${esc(p)}</p>`).join('')}
      ${keys.length ? `<h3>Key moments</h3><div class="chips">${keys.map((m) => `<button class="chip" data-goto="${m.ply}">${moveLabel(m.ply, m.san)}${m.mark ? MARK[m.mark].sym : ''}</button>`).join('')}</div>` : ''}
      ${g.strengths.length ? `<h3>What went well</h3>${list(g.strengths)}` : ''}
      ${g.weaknesses.length ? `<h3>What went wrong</h3>${list(g.weaknesses)}` : ''}
      ${g.lessons.length ? `<h3>For your next game</h3>${list(g.lessons)}` : ''}
      <p class="small muted">Press ▶ (or →) to go through the game move by move.</p>
    </div>`;
}

/** The evaluation over the game (White up, Black down), your clock as a dotted line; click to jump. */
function drawGraph() {
  const v = view!;
  const { g } = v;
  const n = g.moves.length;
  if (!n) return;
  const W = n;
  const H = 40;
  const y = (s: WhiteScore) => {
    const cp = s.mate !== undefined ? (s.mate > 0 ? 1000 : -1000) : Math.max(-1000, Math.min(1000, s.cp));
    const w = 2 / (1 + Math.exp(-0.00368208 * cp)) - 1; // -1 … 1
    return (H / 2) * (1 - w);
  };
  const pts = [`0,${H / 2}`, ...g.moves.map((m, i) => `${i + 1},${y(m.eval).toFixed(2)}`)];
  const area = `M0,${H} L${pts.join(' L')} L${W},${H} Z`; // white below the curve: the higher, the better for White
  const start = Number(g.timeControl.split(' ')[0]) * 60 || 600;
  const clocks = g.moves
    .filter((m) => isMine(g, m) && m.clock !== undefined)
    .map((m) => `${m.ply},${(H - (H * m.clock!) / start).toFixed(2)}`);
  const marks = g.moves
    .filter((m) => isMine(g, m) && (m.mark === 'blunder' || m.mark === 'mistake'))
    .map((m) => `<circle cx="${m.ply}" cy="${y(m.eval).toFixed(2)}" r="0.9" class="gg-err"/>`)
    .join('');
  const el = document.getElementById('ggraph')!;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="How the game went">
      <rect width="${W}" height="${H}" class="gg-black"/>
      <path d="${area}" class="gg-area"/>
      <line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" class="gg-mid"/>
      ${clocks.length ? `<polyline points="${clocks.join(' ')}" class="gg-clock"/>` : ''}
      ${marks}
      <line class="gg-cur" x1="${v.ply}" x2="${v.ply}" y1="0" y2="${H}"/>
    </svg>
    <div class="gg-key small muted"><span>More white: White is better. More dark: Black is better.</span>${clocks.length ? '<span><i class="gg-dot"></i> your clock</span>' : ''}</div>`;
  const svg = el.querySelector('svg')!;
  svg.addEventListener('click', (e) => {
    const r = svg.getBoundingClientRect();
    goTo(Math.max(0, Math.min(n, Math.round(((e.clientX - r.left) / r.width) * W))));
  });
}

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement;
  if (!view || !document.getElementById('game-study') || t?.tagName === 'INPUT' || t?.tagName === 'TEXTAREA' || document.getElementById('note-editor')) return;
  const v = view;
  const next = ({ ArrowLeft: v.ply - 1, ArrowRight: v.ply + 1, Home: 0, End: v.g.moves.length } as Record<string, number>)[e.key];
  if (next !== undefined) {
    e.preventDefault();
    goTo(Math.max(0, Math.min(v.g.moves.length, next)));
  } else if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    openNote();
  }
});
