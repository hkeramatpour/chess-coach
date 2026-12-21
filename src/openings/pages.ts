// The Openings pages and their addresses:
//   #/openings                       the list          #/openings/ideas         the ideas library
//   #/o/<id>                         Overview          #/o/<id>/learn[/defences]
//   #/o/<id>/traps[/avoid]           #/o/<id>/games[/<game>]
//   #/o/<id>/train[/lines|/explore]  #/o/<id>/line/<line>?ply=&from=<section>&drill=1
import type { Engine } from '../engine.ts';
import { logEvent } from '../log.ts';
import { IDEAS } from './ideas.ts';
import { OPENINGS, lineById, resolve } from './model.ts';
import { cardStart, choicesHtml, coreLines, defencesHtml, drawThumbs, gamesHtml, nextStep, pathOf, structuresHtml, theirName, themesHtml, type PathStep } from './sections.ts';
import { allProgress, progressOf, saveProgress } from './store.ts';
import { loadCoach } from '../coach/data.ts';
import { closeNoteEditor, newAnswers, notesWhere, openNoteEditor, renderNotes } from '../coach/notes.ts';
import { mountStudy, unmountStudy, type StudySource } from './study.ts';
import { mountExplore, mountQuiz, unmountExplore, unmountQuiz } from './train.ts';
import type { Line, Opening } from './types.ts';
import { bindIdeas, closeIdea, esc, paras, sideName } from './ui.ts';

export interface OpeningsContext {
  /** Draws the page frame with this body; the body is in the DOM afterwards. */
  shell(body: string): void;
  engine: Engine;
  engineReady: Promise<void>;
}

let ctx: OpeningsContext;

/** Go to an address (adds a history entry, so the phone's back button works). */
export function nav(path: string) {
  location.hash = '#/' + path;
}
/** Change the address without a new history entry or a redraw (stepping through a line). */
function replaceRoute(path: string) {
  history.replaceState(history.state, '', '#/' + path);
}

export function leaveOpenings() {
  noteOp = null;
  closeNoteEditor();
  unmountStudy();
  unmountQuiz();
  unmountExplore();
  closeIdea();
}

/** Draw the page for an address under #/openings or #/o/. */
export function routeOpenings(c: OpeningsContext, parts: string[], q: URLSearchParams) {
  ctx = c;
  leaveOpenings();
  if (parts[0] === 'openings') {
    if (parts[1] === 'ideas') return renderIdeas();
    return renderList();
  }
  const op = OPENINGS.find((o) => o.id === parts[1]);
  if (!op) return renderList();
  saveProgress(op.id, () => {});
  const [section = '', sub = ''] = parts.slice(2);
  if (section === 'line' && sub && op.lines.some((l) => l.id === sub)) return renderLine(op, sub, q);
  if (section === 'games' && sub) {
    const g = op.modelGames.find((x) => x.id === sub);
    if (g) return renderGame(op, g.id, q);
  }
  const route = [section, sub].filter(Boolean).join('/');
  if (route) saveProgress(op.id, (p) => (p.lastSection = route));
  logEvent('opening_page', { opening: op.id, page: route || 'overview' });
  if (section === 'learn' && sub === 'defences') return frame(op, 'learn', 'defences', defencesHtml(op, progressOf(op.id).studied), true);
  if (section === 'learn' && sub === 'structures' && op.structures?.length) return frame(op, 'learn', 'structures', structuresHtml(op), true);
  // As Black, the opponent picks the variation: Learn starts with White's choices.
  if (section === 'learn' && op.side === 'black') return frame(op, 'learn', 'main', choicesHtml(op, progressOf(op.id).studied), true);
  if (section === 'learn') return renderLearn(op);
  if (section === 'traps')
    return frame(op, 'traps', sub || 'punish', themesHtml(op, sub === 'avoid' ? op.trapsToAvoid : op.mistakes, sub === 'avoid' ? 'avoid' : 'punish', progressOf(op.id).studied), true);
  if (section === 'games') return frame(op, 'games', '', gamesHtml(op, progressOf(op.id).games ?? {}), true);
  if (section === 'train') return renderTrain(op, sub || 'positions', q);
  if (section === 'notes') return renderNotesPage(op);
  return renderOverview(op);
}

// ---------------------------------------------------------------- the opening frame

type Tab = { id: string; title: string; route: string };

/** The sections of an opening. A light course has only Overview, Learn and notes; as Black, Traps opens on the traps to avoid. */
function sectionsOf(op: Opening): Tab[] {
  const all: Tab[] = [
    { id: 'overview', title: 'Overview', route: '' },
    { id: 'learn', title: 'Learn', route: 'learn' },
    { id: 'traps', title: 'Traps', route: op.side === 'black' ? 'traps/avoid' : 'traps' },
    { id: 'games', title: 'Master games', route: 'games' },
    { id: 'train', title: 'Train', route: 'train' },
    { id: 'notes', title: 'My notes', route: 'notes' },
  ];
  return op.light ? all.filter((s) => ['overview', 'learn', 'notes'].includes(s.id)) : all;
}

/** A section's tabs. As Black: White's choices, White's other tries and the pawn structures; the traps to avoid come first. */
function subsOf(op: Opening, section: string): Tab[] | undefined {
  const them = op.side === 'white' ? 'Black' : 'White';
  if (section === 'learn')
    return op.side === 'black'
      ? [
          { id: 'main', title: `${them}'s choices`, route: 'learn' },
          ...(op.defences.length ? [{ id: 'defences', title: `${them}'s other tries`, route: 'learn/defences' }] : []),
          ...(op.structures?.length ? [{ id: 'structures', title: 'Structures', route: 'learn/structures' }] : []),
        ]
      : [
          { id: 'main', title: 'Main line & branches', route: 'learn' },
          { id: 'defences', title: 'Their other defences', route: 'learn/defences' },
        ];
  if (section === 'traps') {
    const punish = { id: 'punish', title: 'Punish their mistakes', route: 'traps' };
    const avoid = { id: 'avoid', title: 'Avoid these traps', route: 'traps/avoid' };
    return op.side === 'black' ? [avoid, punish] : [punish, avoid];
  }
  if (section === 'train')
    return [
      { id: 'positions', title: 'Key positions', route: 'train' },
      { id: 'lines', title: 'Play the lines', route: 'train/lines' },
      { id: 'explore', title: 'Explore', route: 'train/explore' },
    ];
  return undefined;
}

function sectionProgress(op: Opening, steps: PathStep[], id: string): string {
  const pick = (ids: PathStep['id'][]) => steps.filter((s) => ids.includes(s.id));
  if (id === 'notes') {
    const n = notesWhere((x) => x.opening === op.id).length;
    const fresh = newAnswers((x) => x.opening === op.id);
    return fresh ? `<span class="op-count new">${fresh} new</span>` : n ? `<span class="op-count">${n}</span>` : '';
  }
  const parts = id === 'learn' ? pick(['learn', 'defences']) : id === 'traps' ? pick(['traps']) : id === 'games' ? pick(['games']) : id === 'train' ? pick(['train']) : [];
  const total = parts.reduce((n, s) => n + s.total, 0);
  if (!total) return '';
  const done = parts.reduce((n, s) => n + s.done, 0);
  return `<span class="op-count ${done === total ? 'full' : ''}">${done}/${total}</span>`;
}

/**
 * The opening page: a section bar (a sidebar on wide screens), the section's sub-tabs, and
 * `content`. Returns the content element.
 */
function frame(op: Opening, section: string, sub: string, content: string, cards = false, crumb = ''): HTMLElement {
  noteOp = op;
  const steps = pathOf(op, progressOf(op.id));
  const subs = subsOf(op, section);
  ctx.shell(`
    <div class="op-page">
      <aside class="op-nav">
        <div class="op-nav-head">
          <a class="back" href="#/openings">← Openings</a>
          <h1>${esc(op.name)}</h1>
          <span class="tag side-${op.side}">You play ${sideName(op.side)}</span>
          <span class="op-quick">
            ${section !== 'overview' ? `<button id="ovp-open" class="chip ovp-open" title="The opening's plans, without leaving this page (key: O)">📋 Overview</button>` : ''}
            <button id="note-open" class="chip note-open" title="Write down what you understand here (key: N)">✎ Note</button>
          </span>
        </div>
        <nav class="op-sections">${sectionsOf(op).map(
          (s) => `<a href="#/o/${op.id}${s.route ? '/' + s.route : ''}" class="${s.id === section ? 'on' : ''}">${s.title}${sectionProgress(op, steps, s.id)}</a>`,
        ).join('')}</nav>
      </aside>
      <div class="op-main">
        ${crumb}
        ${
          subs && !crumb
            ? `<div class="op-tabs">${subs.map((t) => `<a href="#/o/${op.id}/${t.route}" class="${t.id === sub ? 'on' : ''}">${t.title}</a>`).join('')}</div>`
            : ''
        }
        <div id="op-content" class="${cards ? 'sections' : ''}">${content}</div>
      </div>
      ${section !== 'overview' ? panelHtml(op) : ''}
    </div>`);
  const el = document.getElementById('op-content')!;
  bindPanel(op);
  if (cards) bindCards(op, el, subs?.find((t) => t.id === sub)?.route ?? section);
  return el;
}

function bindCards(op: Opening, el: HTMLElement, from: string) {
  drawThumbs(el, op.side);
  bindIdeas(el, `${op.id}/${from}`);
  el.querySelectorAll<HTMLButtonElement>('[data-line]').forEach((b) =>
    b.addEventListener('click', () => {
      const id = b.dataset.line!;
      logEvent('opening_card', { opening: op.id, from, line: id });
      nav(`o/${op.id}/line/${id}?ply=${b.dataset.ply ?? cardStart(op, id)}&from=${from}`);
    }),
  );
  el.querySelectorAll<HTMLButtonElement>('[data-game]').forEach((b) => b.addEventListener('click', () => nav(`o/${op.id}/games/${b.dataset.game}`)));
}

// ---------------------------------------------------------------- list and ideas

function miniPath(steps: PathStep[]): string {
  return `<div class="mini-path">${steps
    .map((s) => {
      const pct = s.total ? Math.round((100 * s.done) / s.total) : 0;
      return `<div class="mp-step" title="${esc(s.title)}: ${s.done} of ${s.total}"><div class="mp-bar"><i style="width:${pct}%"></i></div><span>${esc(s.title)}</span></div>`;
    })
    .join('')}</div>`;
}

const COMING: { name: string; side: 'white' | 'black'; tagline: string }[] = [];

/** The first moves an opening answers: "1.e4" for the Caro-Kann, the list for a light course. */
function coversOf(op: Opening): string[] {
  if (op.covers?.length) return op.covers;
  const first = resolve(op, op.lines[0].id)[0];
  return first ? [`1.${first.san}`] : [];
}

/** As Black you answer whatever White plays first: which of your openings covers which first move. */
function repertoireMap(): string {
  const ops = OPENINGS.filter((o) => o.side === 'black');
  if (!ops.length) return '';
  return `<div class="repertoire card">
      <h3>Your Black repertoire</h3>
      <p class="small muted">White moves first, so as Black you need an answer to every first move. Here is yours:</p>
      <ul>${ops
        .map((op) => {
          const c = coversOf(op);
          const shown = c.length > 4 ? `${c.slice(0, 3).join(', ')} and everything else` : c.join(', ');
          return `<li><span class="rep-move">${esc(shown)}</span><span class="rep-arrow">→</span><a href="#/o/${op.id}">${esc(op.name)}</a>${op.light ? ' <span class="tag light-tag">short course</span>' : ''}</li>`;
        })
        .join('')}</ul>
    </div>`;
}

/** The openings of one side next to each other: style, theory, the main strength and weakness. */
function compareHtml(side: 'white' | 'black'): string {
  const ops = OPENINGS.filter((o) => o.side === side);
  if (ops.length < 2) return '';
  return `<details class="compare card">
      <summary><b>⚖️ Compare your ${sideName(side)} openings</b> <span class="muted small">strengths and weaknesses side by side</span></summary>
      <div class="cmp-list">${ops
        .map(
          (op) => `<a class="cmp-item" href="#/o/${op.id}">
            <span class="cmp-head"><b>${esc(op.name)}</b> <span class="cmp-moves">${esc(op.profile.moves)}</span></span>
            <span class="small">${esc(op.profile.style)} · ${theoryMeter(op.profile.theory)}</span>
            <span class="small cmp-plus">${esc(op.profile.strengths[0])}</span>
            <span class="small cmp-minus">${esc(op.profile.weaknesses[0])}</span>
            <span class="small muted">Suits: ${esc(op.profile.suits)}</span>
          </a>`,
        )
        .join('')}</div>
    </details>`;
}

function renderList() {
  const prog = allProgress();
  const group = (side: 'white' | 'black') => {
    const ops = OPENINGS.filter((o) => o.side === side)
      .map((op) => {
        const steps = pathOf(op, prog[op.id] ?? { studied: {} });
        return `<a class="opening-card" href="#/o/${op.id}">
          <span class="opening-name">${esc(op.name)}${op.light ? ' <span class="tag light-tag">short course</span>' : ''}</span>
          <span class="muted small">${op.side === 'black' ? `Against ${esc(coversOf(op).length > 4 ? coversOf(op).slice(0, 3).join(', ') + '…' : coversOf(op).join(', '))}. ` : ''}${esc(op.tagline)}</span>
          ${miniPath(steps)}
        </a>`;
      })
      .join('');
    const soon = COMING.filter((c) => c.side === side)
      .map((c) => `<div class="opening-card soon"><span class="opening-name">${esc(c.name)}</span><span class="muted small">${esc(c.tagline)}</span><span class="tag">Coming soon</span></div>`)
      .join('');
    return `<section class="op-group"><h2>You play ${sideName(side)}</h2>${side === 'black' ? repertoireMap() : ''}${compareHtml(side)}<div class="opening-list">${ops}${soon}</div></section>`;
  };
  ctx.shell(`
    <section class="page-head">
      <h1>Openings</h1>
      <p class="muted">Each opening follows the same path: learn every move and its purpose, the traps on both sides, how masters played it, then train it yourself.</p>
    </section>
    ${group('white')}
    ${group('black')}
    <a class="ideas-link" href="#/openings/ideas"><b>💡 Ideas library</b><span class="muted">${IDEAS.length} ideas behind the moves: the centre, tempo, pins, pawn chains, the isolated pawn…</span></a>`);
}

function renderIdeas() {
  ctx.shell(`
    <a class="back" href="#/openings">← Openings</a>
    <h1>Ideas library</h1>
    <p class="muted">The theory behind the moves. Each idea is linked from the moves that use it.</p>
    <div class="ideas">${IDEAS.map(
      (i) => `<details class="card idea"><summary><b>${esc(i.title)}</b><br><span class="muted small">${esc(i.short)}</span></summary>${paras(i.body)}</details>`,
    ).join('')}</div>`);
  document.querySelectorAll<HTMLDetailsElement>('details.idea').forEach((d, n) =>
    d.addEventListener('toggle', () => d.open && logEvent('idea_open', { idea: IDEAS[n].id, from: 'library' })),
  );
}

// ---------------------------------------------------------------- Overview

/** Where "Continue" takes you in this opening, and how to say it. */
export function continueOf(op: Opening): { route: string; label: string } | null {
  const p = progressOf(op.id);
  if (p.last && op.lines.some((l) => l.id === p.last!.line)) {
    const line = lineById(op, p.last.line);
    return { route: `o/${op.id}/line/${line.id}?ply=${p.last.ply}&from=${sectionOfLine(op, line)}`, label: line.name };
  }
  return null;
}

/** The section a line belongs to, for the breadcrumb. */
function sectionOfLine(op: Opening, line: Line): string {
  if (op.defences.includes(line.id)) return 'learn/defences';
  if (op.mistakes.some((t) => t.lines.includes(line.id))) return 'traps';
  if (op.trapsToAvoid.some((t) => t.lines.includes(line.id))) return 'traps/avoid';
  return 'learn';
}

export function openingSummary(op: Opening) {
  const steps = pathOf(op, progressOf(op.id));
  return { op, steps, next: nextStep(steps), cont: continueOf(op) };
}

function cheatHtml(op: Opening) {
  return `<section class="card ov-cheat">
      <h2>Remember</h2>
      ${op.cheatSheet.length ? `<ol>${op.cheatSheet.map((c) => `<li>${esc(c)}</li>`).join('')}</ol>` : '<p class="muted">Coming soon.</p>'}
    </section>`;
}

function shortHtml(op: Opening) {
  return `<section class="card ov-card">
      <h2>The opening in short</h2>
      <p class="lead">${esc(op.tagline)}</p>
      <dl>
        <dt>Pawn structure</dt><dd>${esc(op.card.structure)}</dd>
        <dt>Your plan</dt><dd>${esc(op.card.yourPlan)}</dd>
        <dt>Their plan</dt><dd>${esc(op.card.theirPlan)}</dd>
        <dt>Strong when</dt><dd>${esc(op.card.strongWhen)}</dd>
        <dt>Not so strong when</dt><dd>${esc(op.card.weakWhen)}</dd>
      </dl>
    </section>`;
}

const THEORY = { little: 1, some: 2, 'a lot': 3 } as const;

function theoryMeter(t: Opening['profile']['theory']) {
  const n = THEORY[t];
  return `<span class="theory" title="How much theory you need: ${esc(t)}"><span class="dots" aria-hidden="true">${'●'.repeat(n)}${'○'.repeat(3 - n)}</span> ${esc(t)} theory</span>`;
}

/** What the opening is good and bad at, to compare it with the others. */
function profileHtml(op: Opening) {
  const p = op.profile;
  return `<section class="card ov-profile">
      <h2>Strengths and weaknesses</h2>
      <p class="pf-style"><b>${esc(p.style)}</b> · ${theoryMeter(p.theory)}</p>
      <div class="pf-cols">
        <div class="pf-col pf-plus"><h3>Strengths</h3><ul>${p.strengths.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="pf-col pf-minus"><h3>Weaknesses</h3><ul>${p.weaknesses.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <p class="pf-suits"><b>Suits:</b> ${esc(p.suits)}</p>
    </section>`;
}

// ---------------------------------------------------------------- the Overview panel
// "📋 Overview" on every page of an opening opens the plans over the page, so you can
// look them up in the middle of a line or in Explore and come back to the same spot.

function panelHtml(op: Opening) {
  return `<div id="ovp" class="ovp" hidden>
      <div class="ovp-back" data-close></div>
      <aside class="ovp-panel" role="dialog" aria-modal="false" aria-label="${esc(op.name)}: overview">
        <div class="ovp-head">
          <b>${esc(op.name)}: overview</b>
          <button class="ovp-x" data-close aria-label="Close">✕</button>
        </div>
        <div class="ovp-body">
          ${cheatHtml(op)}
          ${shortHtml(op)}
          ${profileHtml(op)}
          <p class="small muted">Close with ✕, Esc or O. <a href="#/o/${op.id}">The full Overview page</a></p>
        </div>
      </aside>
    </div>`;
}

function panelOpen(open: boolean) {
  const p = document.getElementById('ovp');
  if (!p || p.hidden === !open) return;
  p.hidden = !open;
  document.getElementById('ovp-open')?.setAttribute('aria-expanded', String(open));
  if (open) {
    (p.querySelector('.ovp-body') as HTMLElement).scrollTop = 0;
    logEvent('overview_panel', { page: location.hash });
  }
}

function bindPanel(op: Opening) {
  document.getElementById('note-open')?.addEventListener('click', () => openNote(op));
  document.getElementById('ovp-open')?.addEventListener('click', () => panelOpen(Boolean(document.getElementById('ovp')!.hidden)));
  document.querySelectorAll('#ovp [data-close]').forEach((b) => b.addEventListener('click', () => panelOpen(false)));
}

document.addEventListener('keydown', (e) => {
  const p = document.getElementById('ovp');
  const t = e.target as HTMLElement;
  if (!p || e.ctrlKey || e.metaKey || e.altKey || t?.tagName === 'INPUT' || t?.tagName === 'TEXTAREA') return;
  if (e.key === 'Escape' && !p.hidden) panelOpen(false);
  else if (e.key === 'o' || e.key === 'O') panelOpen(Boolean(p.hidden));
  else if ((e.key === 'n' || e.key === 'N') && noteOp && !document.getElementById('note-editor')) {
    e.preventDefault();
    openNote(noteOp);
  }
});

let noteOp: Opening | null = null;
function openNote(op: Opening) {
  panelOpen(false);
  openNoteEditor({ opening: op.id, name: `the ${op.name}` }, undefined, () => {
    if (location.hash.endsWith(`/o/${op.id}/notes`)) renderNotesPage(op);
    else refreshNotesCount(op);
  });
}

function refreshNotesCount(op: Opening) {
  const a = document.querySelector<HTMLElement>(`.op-sections a[href="#/o/${op.id}/notes"]`);
  if (a) a.innerHTML = `My notes${sectionProgress(op, [], 'notes')}`;
}

// ---------------------------------------------------------------- My notes

function renderNotesPage(op: Opening) {
  const el = frame(
    op,
    'notes',
    '',
    `<p class="muted notes-intro">Your notes on the ${esc(op.name)}: what you understood, in your own words. Write one with <b>✎ Note</b> on any page (it keeps the position and your arrows). Claude reviews them when you come back to the chat and answers here.</p>
     <div id="notes-root"></div>`,
  );
  renderNotes(
    el.querySelector('#notes-root')!,
    { opening: op.id, name: `the ${op.name}` },
    (n) => n.opening === op.id,
    `<div class="card"><p>No notes yet.</p><p class="small muted">Open a line, stop at a position you want to understand, draw your arrows, and press <b>✎ Note</b>.</p></div>`,
  );
  void loadCoach().then(() => refreshNotesCount(op));
}

function renderOverview(op: Opening) {
  const { steps, next, cont } = openingSummary(op);
  const route = (s: PathStep) => `#/o/${op.id}/${s.route}`;
  const content = `
    <div class="ov-grid">
      ${cheatHtml(op)}
      <section class="card ov-path">
        <h2>Your path</h2>
        ${
          cont || next
            ? `<div class="ov-actions">
                ${cont ? `<a class="button primary" href="#/${cont.route}">Continue: ${esc(cont.label)}</a>` : ''}
                ${next ? `<a class="button" href="${route(next)}">Next step: ${esc(next.title)}</a>` : ''}
              </div>`
            : ''
        }
        <ol class="path-steps">${steps
          .map((s, i) => {
            const pct = s.total ? Math.round((100 * s.done) / s.total) : 0;
            return `<li class="${s.total && s.done === s.total ? 'done' : ''} ${next?.id === s.id ? 'next' : ''}">
              <a href="${route(s)}">
                <span class="ps-num">${s.total && s.done === s.total ? '✓' : i + 1}</span>
                <span class="ps-text"><b>${esc(s.title)}</b><span class="muted small">${esc(s.what)}</span></span>
                <span class="ps-prog"><span class="mp-bar"><i style="width:${pct}%"></i></span><span class="small muted">${s.done}/${s.total}</span></span>
              </a>
            </li>`;
          })
          .join('')}</ol>
      </section>
      ${shortHtml(op)}
      ${profileHtml(op)}
    </div>`;
  frame(op, 'overview', '', content);
}

// ---------------------------------------------------------------- Learn and the study board

function renderLearn(op: Opening) {
  // Pick up where you were if that was a main-line/branch line; otherwise start the main line.
  const core = coreLines(op).map((l) => l.id);
  const p = progressOf(op.id);
  const lineId = p.last && core.includes(p.last.line) ? p.last.line : op.lines[0].id;
  const ply = p.last?.line === lineId ? p.last.ply : 0;
  const el = frame(op, 'learn', 'main', '');
  study(op, el, { kind: 'line', lineId }, ply, 'learn', false);
}

function renderLine(op: Opening, lineId: string, q: URLSearchParams) {
  const from = q.get('from') || sectionOfLine(op, lineById(op, lineId));
  const drill = q.get('drill') === '1';
  const [section, sub = ''] = from.split('/');
  const subTitle = subsOf(op, section)?.find((t) => t.route === from)?.title ?? sectionsOf(op).find((s) => s.id === section)?.title ?? '';
  const crumb = `<div class="crumb"><a href="#/o/${op.id}/${from}">← ${esc(subTitle)}</a></div>`;
  const el = frame(op, section, sub, '', false, crumb);
  study(op, el, { kind: 'line', lineId }, Number(q.get('ply') ?? 0), from, drill);
}

function renderGame(op: Opening, gameId: string, q: URLSearchParams) {
  const g = op.modelGames.find((x) => x.id === gameId)!;
  const crumb = `<div class="crumb"><a href="#/o/${op.id}/games">← Master games</a></div>`;
  const el = frame(op, 'games', '', '', false, crumb);
  study(op, el, { kind: 'game', game: g }, Number(q.get('ply') ?? 0), 'games', false);
}

function study(op: Opening, el: HTMLElement, source: StudySource, ply: number, from: string, drill: boolean) {
  mountStudy(el, {
    op,
    source,
    ply,
    drill,
    engine: ctx.engine,
    engineReady: ctx.engineReady,
    onRoute: (src, p) => {
      const extra = `from=${from}${drill ? '&drill=1' : ''}`;
      if (src.kind === 'line') replaceRoute(from === 'learn' && !drill ? `o/${op.id}/learn` : `o/${op.id}/line/${src.lineId}?ply=${p}&${extra}`);
      else replaceRoute(`o/${op.id}/games/${src.game.id}?ply=${p}`);
    },
    onExplore: (fen, san) => nav(`o/${op.id}/train/explore?fen=${encodeURIComponent(fen)}${san ? `&san=${encodeURIComponent(san)}` : ''}`),
  });
}

// ---------------------------------------------------------------- Train

function renderTrain(op: Opening, sub: string, q: URLSearchParams) {
  if (sub === 'lines') {
    const studied = progressOf(op.id).studied;
    const row = (l: Line, from: string) =>
      `<a class="drill-row" href="#/o/${op.id}/line/${l.id}?ply=${cardStart(op, l.id)}&from=train/lines&drill=1"><span class="kind-dot kind-${l.kind}"></span><span>${esc(l.name)}</span>${studied[l.id] ? '<span class="sec-done">✓</span>' : ''}<span class="muted small">${from}</span></a>`;
    const byId = new Map(op.lines.map((l) => [l.id, l]));
    const ids = (xs: string[]) => [...new Set(xs)].map((id) => byId.get(id)).filter((l): l is Line => !!l);
    const content = `
      <p class="sec-intro">Play through a line and find your own moves before they are shown. The engine judges anything you try.</p>
      <section class="sec-theme"><h2>${op.side === 'black' ? `${theirName(op)}'s choices` : 'Main line & branches'}</h2><div class="drill-list">${coreLines(op).map((l) => row(l, '')).join('')}</div></section>
      <section class="sec-theme"><h2>${op.side === 'black' ? `${theirName(op)}'s other tries` : 'Their other defences'}</h2><div class="drill-list">${ids(op.defences).map((l) => row(l, '')).join('')}</div></section>
      <section class="sec-theme"><h2>Traps</h2><div class="drill-list">${ids([...op.mistakes.flatMap((t) => t.lines), ...op.trapsToAvoid.flatMap((t) => t.lines)]).map((l) => row(l, '')).join('')}</div></section>`;
    frame(op, 'train', 'lines', content);
    return;
  }
  if (sub === 'explore') {
    const el = frame(op, 'train', 'explore', '');
    const fen = q.get('fen');
    // As Black, start after White's first move of the main line, so it's your move.
    const from = op.exploreFrom ?? (op.side === 'black' ? 1 : 0);
    const start = from ? resolve(op, op.lines[0].id)[from - 1]?.fenAfter : undefined;
    mountExplore(el, { op, fen: fen || start || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', san: q.get('san') ?? undefined, engine: ctx.engine, engineReady: ctx.engineReady });
    return;
  }
  const el = frame(op, 'train', 'positions', '');
  mountQuiz(el, {
    op,
    engine: ctx.engine,
    engineReady: ctx.engineReady,
    onExplore: (fen, san) => nav(`o/${op.id}/train/explore?fen=${encodeURIComponent(fen)}${san ? `&san=${encodeURIComponent(san)}` : ''}`),
  });
}
