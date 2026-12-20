// Your notes: what you understand about a position (or an opening, or a game), in your own
// words. Claude reads them in the chat and answers in the app: ✓ correct, ~ partly, ✗ not quite,
// with a comment. You can reply with your take, and the conversation goes on under the note.
import { Chessground } from '@lichess-org/chessground';
import type { Key } from '@lichess-org/chessground/types';
import type { Shape } from '../fastmove.ts';
import { logEvent } from '../log.ts';
import { markDirty } from '../sync.ts';
import { coachCached, loadCoach } from './data.ts';
import { currentSpot, type Spot } from './spot.ts';
import type { NoteReview, Verdict } from './types.ts';

export interface Note {
  id: string;
  ts: number; // written
  edited?: number;
  text: string;
  opening?: string; // opening id
  game?: string; // reviewed game id
  /** The position, when the note is about one (a general note has none). */
  spot?: Omit<Spot, 'route'> & { route: string };
  replies?: { ts: number; text: string }[];
  /** The time of the newest coach answer you have seen. */
  seen?: string;
  deleted?: boolean;
}

const KEY = 'cc.notes';

export function allNotes(): Record<string, Note> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}
function saveNote(n: Note) {
  const all = allNotes();
  all[n.id] = n;
  localStorage.setItem(KEY, JSON.stringify(all));
  markDirty();
}

export function notesWhere(f: (n: Note) => boolean): Note[] {
  return Object.values(allNotes())
    .filter((n) => !n.deleted && f(n))
    .sort((a, b) => b.ts - a.ts);
}

// ---------------------------------------------------------------- status

type Status = 'waiting' | Verdict | 'answered';

function reviewsOf(id: string): NoteReview[] {
  return coachCached()?.noteReviews[id] ?? [];
}

/** Waiting for an answer, or the coach's latest verdict. */
function statusOf(n: Note): Status {
  const rs = reviewsOf(n.id);
  const last = rs.at(-1);
  const yours = Math.max(n.edited ?? n.ts, n.replies?.at(-1)?.ts ?? 0);
  if (!last || Date.parse(last.at) < yours) return 'waiting';
  return [...rs].reverse().find((r) => r.verdict)?.verdict ?? 'answered';
}

/** An answer you haven't opened yet. */
function isNew(n: Note): boolean {
  const last = reviewsOf(n.id).at(-1);
  return !!last && (!n.seen || last.at > n.seen);
}
/** New when this page was opened: the badge stays for this visit, even after it's marked seen. */
let newThisVisit = new Set<string>();
const shownNew = (n: Note) => isNew(n) || newThisVisit.has(n.id);

export function newAnswers(f: (n: Note) => boolean): number {
  return notesWhere(f).filter(isNew).length;
}

const STATUS: Record<Status, { text: string; cls: string }> = {
  waiting: { text: 'Waiting for review', cls: 'st-wait' },
  correct: { text: '✓ Correct', cls: 'st-good' },
  partly: { text: '~ Partly right', cls: 'st-partly' },
  incorrect: { text: '✗ Not quite', cls: 'st-bad' },
  answered: { text: 'Answered', cls: 'st-good' },
};

// ---------------------------------------------------------------- the editor

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const textHtml = (s: string) => esc(s).replace(/\n/g, '<br>');

export interface NoteContext {
  opening?: string;
  game?: string;
  /** "the Queen's Gambit", for "A general note about …". */
  name: string;
}

/**
 * Open the note editor over the page: for the position on the board (with your arrows),
 * or a general note when there is no board. Pass `note` to edit one.
 */
export function openNoteEditor(ctx: NoteContext, note?: Note, onSaved?: () => void) {
  closeNoteEditor();
  const spot = note ? note.spot : (currentSpot() ?? undefined);
  const host = document.querySelector('main') ?? document.body;
  const el = document.createElement('div');
  el.id = 'note-editor';
  el.className = 'ovp';
  const same = spot && !note ? notesWhere((n) => n.spot?.fen === spot.fen) : [];
  el.innerHTML = `
    <div class="ovp-back" data-close></div>
    <aside class="ovp-panel" role="dialog" aria-label="Note">
      <div class="ovp-head"><b>${note ? 'Edit note' : 'New note'}</b><button class="ovp-x" data-close aria-label="Close">✕</button></div>
      <div class="ovp-body">
        ${
          spot
            ? `<div class="ne-where">
                 <div class="thumb ne-thumb"></div>
                 <div><b>${esc(spot.label)}</b>
                 <p class="small muted">${spot.arrows.length ? `Your ${spot.arrows.length === 1 ? 'arrow is' : `${spot.arrows.length} arrows are`} saved with the note.` : matchMedia('(pointer: fine)').matches ? 'Tip: draw arrows on the board first (right-click and drag) and they are saved with the note.' : 'The position is saved with the note.'}</p></div>
               </div>`
            : `<p class="small muted">A general note about ${esc(ctx.name)}.</p>`
        }
        <textarea id="ne-text" rows="7" placeholder="What do you understand here? The plan, the threat, why a move works or fails… Write it in your own words: Claude reviews it.">${note ? esc(note.text) : ''}</textarea>
        <div class="ne-actions">
          <button class="primary" id="ne-save">Save note</button>
          <button data-close>Cancel</button>
        </div>
        ${same.length ? `<h3 class="ne-sub">Your other notes on this position</h3>${same.map((n) => `<div class="ne-old"><span class="tag ${STATUS[statusOf(n)].cls}">${STATUS[statusOf(n)].text}</span> ${textHtml(n.text)}</div>`).join('')}` : ''}
      </div>
    </aside>`;
  host.append(el);
  const thumb = el.querySelector<HTMLElement>('.ne-thumb');
  if (thumb && spot) drawThumb(thumb, spot);
  const ta = el.querySelector<HTMLTextAreaElement>('#ne-text')!;
  ta.focus();
  el.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeNoteEditor));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNoteEditor();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) el.querySelector<HTMLButtonElement>('#ne-save')!.click();
    e.stopPropagation(); // typing doesn't step through moves or open panels
  });
  el.querySelector('#ne-save')!.addEventListener('click', () => {
    const text = ta.value.trim();
    if (!text) return ta.focus();
    const n: Note = note
      ? { ...note, text, edited: Date.now() }
      : { id: `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, ts: Date.now(), text, opening: ctx.opening, game: ctx.game, spot };
    saveNote(n);
    logEvent(note ? 'note_edit' : 'note_add', { id: n.id, opening: n.opening, game: n.game, label: n.spot?.label, length: text.length });
    closeNoteEditor();
    toast(note ? 'Note saved.' : 'Note saved. Claude reviews it next time you talk in the chat.');
    onSaved?.();
  });
}

export function closeNoteEditor() {
  document.getElementById('note-editor')?.remove();
}

function toast(text: string) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

function drawThumb(el: HTMLElement, spot: NonNullable<Note['spot']>) {
  Chessground(el, {
    fen: spot.fen,
    orientation: spot.orientation,
    viewOnly: true,
    coordinates: false,
    animation: { enabled: false },
    lastMove: spot.lastMove ? ([spot.lastMove.slice(0, 2), spot.lastMove.slice(2, 4)] as Key[]) : undefined,
    drawable: {
      enabled: false,
      visible: true,
      autoShapes: spot.arrows.map((a: Shape) => ({ orig: a.orig as Key, dest: a.dest as Key | undefined, brush: a.brush })),
    },
  });
}

// ---------------------------------------------------------------- the list

/** The notes as cards: the position, your words, the coach's answers and your replies. */
export function notesListHtml(notes: Note[]): string {
  if (!notes.length) return '';
  return `<div class="notes-list">${notes
    .map((n) => {
      const st = STATUS[statusOf(n)];
      const thread = [
        ...reviewsOf(n.id).map((r) => ({ t: Date.parse(r.at), html: `<div class="nt-coach"><b>Claude</b>${r.verdict ? ` <span class="tag ${STATUS[r.verdict].cls}">${STATUS[r.verdict].text}</span>` : ''}<div>${textHtml(r.comment)}</div></div>` })),
        ...(n.replies ?? []).map((r) => ({ t: r.ts, html: `<div class="nt-you"><b>You</b><div>${textHtml(r.text)}</div></div>` })),
      ].sort((a, b) => a.t - b.t);
      const answered = reviewsOf(n.id).length > 0;
      return `<article class="card note-card ${shownNew(n) ? 'is-new' : ''}" data-note="${n.id}">
        ${n.spot ? `<a class="nc-thumb" href="${esc(n.spot.route)}" title="Go to this position"><div class="thumb" data-note-thumb="${n.id}"></div></a>` : ''}
        <div class="nc-body">
          <div class="nc-head">
            <span class="tag ${st.cls}">${st.text}</span>${shownNew(n) ? ' <span class="tag new-tag">New answer</span>' : ''}
            <span class="small muted">${n.spot ? `<a href="${esc(n.spot.route)}">${esc(n.spot.label)}</a>` : 'General note'} · ${new Date(n.ts).toLocaleDateString()}</span>
          </div>
          <div class="nc-text">${textHtml(n.text)}</div>
          ${thread.length ? `<div class="nc-thread">${thread.map((x) => x.html).join('')}</div>` : ''}
          <div class="nc-actions">
            ${answered ? `<button class="chip" data-reply="${n.id}">Reply with your take</button>` : ''}
            <button class="chip soft" data-edit="${n.id}">Edit</button>
            <button class="chip soft" data-del="${n.id}">Delete</button>
          </div>
          <div class="nc-reply" id="reply-${n.id}" hidden>
            <textarea rows="3" placeholder="Do you agree? What do you think now?"></textarea>
            <button class="primary" data-send="${n.id}">Send</button>
          </div>
        </div>
      </article>`;
    })
    .join('')}</div>`;
}

/** Make the list work; `redraw` draws it again after a change. Marks the answers as seen. */
export function bindNotesList(root: HTMLElement, ctx: NoteContext, redraw: () => void) {
  const all = allNotes();
  root.querySelectorAll<HTMLElement>('[data-note-thumb]').forEach((el) => {
    const n = all[el.dataset.noteThumb!];
    if (n?.spot) drawThumb(el, n.spot);
  });
  root.querySelectorAll<HTMLButtonElement>('[data-edit]').forEach((b) => b.addEventListener('click', () => openNoteEditor(ctx, all[b.dataset.edit!], redraw)));
  root.querySelectorAll<HTMLButtonElement>('[data-del]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!confirm('Delete this note?')) return;
      saveNote({ ...all[b.dataset.del!], deleted: true, text: '', replies: [], edited: Date.now() });
      logEvent('note_delete', { id: b.dataset.del });
      redraw();
    }),
  );
  root.querySelectorAll<HTMLButtonElement>('[data-reply]').forEach((b) =>
    b.addEventListener('click', () => {
      const box = document.getElementById(`reply-${b.dataset.reply}`)!;
      box.hidden = false;
      box.querySelector('textarea')!.focus();
    }),
  );
  root.querySelectorAll<HTMLButtonElement>('[data-send]').forEach((b) =>
    b.addEventListener('click', () => {
      const ta = document.querySelector<HTMLTextAreaElement>(`#reply-${b.dataset.send} textarea`)!;
      const text = ta.value.trim();
      if (!text) return ta.focus();
      const n = all[b.dataset.send!];
      saveNote({ ...n, replies: [...(n.replies ?? []), { ts: Date.now(), text }] });
      logEvent('note_reply', { id: n.id, length: text.length });
      redraw();
    }),
  );
  root.querySelectorAll<HTMLTextAreaElement>('.nc-reply textarea').forEach((t) => t.addEventListener('keydown', (e) => e.stopPropagation()));
  // Seen: the "New answer" badge stays for this visit and is gone next time.
  for (const el of root.querySelectorAll<HTMLElement>('.note-card.is-new')) {
    const n = all[el.dataset.note!];
    const last = reviewsOf(n.id).at(-1);
    newThisVisit.add(n.id);
    if (last && isNew(n)) saveNote({ ...n, seen: last.at });
  }
}

/** Draw `notes` into `el`, fetching the coach's answers first (shows what's cached meanwhile). */
export function renderNotes(el: HTMLElement, ctx: NoteContext, pick: (n: Note) => boolean, empty: string) {
  newThisVisit = new Set();
  const draw = () => {
    if (!el.isConnected) return;
    const notes = notesWhere(pick);
    el.innerHTML = notes.length ? notesListHtml(notes) : empty;
    bindNotesList(el, ctx, draw);
  };
  draw();
  const before = JSON.stringify(coachCached()?.noteReviews ?? null);
  void loadCoach().then((d) => {
    if (JSON.stringify(d.noteReviews) !== before) draw();
  });
}
