// The move tree shown beside the board in Learn: the current line as a trunk, and the other
// lines as lanes that branch off it. Time runs to the right, one column per half-move.
//
// Only the branches near the current move are drawn as lanes; branches further away are shown
// as a small "+n" badge on the trunk, so the tree grows as you step through the line.
import type { Line, Opening } from './types.ts';
import { annot, lineById, moveNumber, resolve, sideOf, type Step } from './model.ts';

export interface TreeNode {
  ply: number; // 1 = White's first move; 0 = the start position
  step: Step | null;
  /** The line that explains this move (the line whose own moves include it). */
  owner: string;
  children: TreeNode[];
}

const roots = new Map<string, TreeNode>();

/** All the lines of an opening, merged into one tree of moves. */
export function buildTree(op: Opening): TreeNode {
  const cached = roots.get(op.id);
  if (cached) return cached;
  const root: TreeNode = { ply: 0, step: null, owner: op.lines[0].id, children: [] };
  for (const l of op.lines) {
    let n = root;
    resolve(op, l.id).forEach((s, i) => {
      let c = n.children.find((x) => x.step!.san === s.san);
      if (!c) {
        c = { ply: i + 1, step: s, owner: s.lineId, children: [] };
        n.children.push(c);
      }
      n = c;
    });
  }
  roots.set(op.id, root);
  return root;
}

/** The nodes of a line, from the start position (index 0) to its last move. */
function pathOf(op: Opening, lineId: string): TreeNode[] {
  const path = [buildTree(op)];
  for (const s of resolve(op, lineId)) path.push(path[path.length - 1].children.find((c) => c.step!.san === s.san)!);
  return path;
}

interface Lane {
  line: Line;
  /** The half-move where it leaves the trunk. */
  start: number;
  nodes: TreeNode[];
}

/** Every line that leaves the current line, with its moves from the point where it leaves. */
function lanesOf(op: Opening, trunk: TreeNode[]): Lane[] {
  const lanes: Lane[] = [];
  trunk.forEach((parent, d) => {
    for (const ch of parent.children) {
      if (ch === trunk[d + 1]) continue;
      const line = lineById(op, ch.owner);
      const seq = resolve(op, line.id);
      const nodes = [ch];
      for (let k = d + 1; k < seq.length; k++) nodes.push(nodes[nodes.length - 1].children.find((c) => c.step!.san === seq[k].san)!);
      lanes.push({ line, start: d + 1, nodes });
    }
  });
  return lanes;
}

// ---------------------------------------------------------------- drawing

const W = 50; // one half-move
const PILL_W = 44;
const PILL_H = 26;
const LANE_H = 52;
const TOP = 22; // room for the move numbers
const LEFT = 8;
const AHEAD = 4; // lanes this many half-moves ahead are drawn
const BEHIND = 2; // and this many behind

const x = (ply: number) => LEFT + ply * W;
const KIND_SHORT: Record<Line['kind'], string> = { main: 'Main line', branch: 'Opponent deviates', alternative: 'Your alternative', trap: 'Trap' };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export interface TreeOptions {
  op: Opening;
  lineId: string;
  ply: number;
  /** Hide the moves of this side that are still ahead (guess mode). */
  hideAhead: 'white' | 'black' | null;
  /** The mouse is over a move (null: it left). */
  onHover(step: Step | null): void;
  /** Go to this point: `ply` half-moves into `lineId`. */
  onPick(lineId: string, ply: number): void;
}

let shownLanes = new Set<string>(); // lanes drawn last time, so only new ones fade in
let lastTrunk = '';

export function renderTree(el: HTMLElement, o: TreeOptions) {
  const trunk = pathOf(o.op, o.lineId);
  const all = lanesOf(o.op, trunk);
  const near = (l: Lane) => l.start >= o.ply - BEHIND + 1 && l.start <= o.ply + AHEAD;
  // Lanes that branch latest sit nearest the trunk, so the connectors never cross a move.
  const lanes = all.filter(near).sort((a, b) => b.start - a.start);
  const folded = new Map<number, Lane[]>(); // trunk ply -> lanes shown only as a badge
  for (const l of all.filter((l) => !near(l))) folded.set(l.start, [...(folded.get(l.start) ?? []), l]);

  const last = Math.max(trunk.length - 1, ...lanes.map((l) => l.start + l.nodes.length - 1));
  const width = x(last) + PILL_W + 140; // room for the last lane label
  const height = TOP + PILL_H + lanes.length * LANE_H + 8;
  const yTrunk = TOP;
  const yLane = (i: number) => TOP + (i + 1) * LANE_H;

  const hidden = (n: TreeNode) => o.hideAhead !== null && n.ply > o.ply && sideOf(n.ply - 1) === o.hideAhead;
  const label = (n: TreeNode) => (hidden(n) ? '?' : esc(n.step!.san) + annot(n.step!.note));
  const sideCls = (n: TreeNode) => (sideOf(n.ply - 1) === 'white' ? 'w' : 'b');

  const svg: string[] = [];
  const html: string[] = [];

  // move numbers
  for (let p = 1; p <= last; p += 2) html.push(`<span class="t-num" style="left:${x(p)}px">${(p + 1) / 2}</span>`);

  // trunk
  const trunkLine = lineById(o.op, o.lineId);
  svg.push(`<line class="t-edge trunk" x1="${x(0) + PILL_W / 2}" y1="${yTrunk + PILL_H / 2}" x2="${x(trunk.length - 1) + PILL_W / 2}" y2="${yTrunk + PILL_H / 2}"/>`);
  html.push(
    `<button class="t-node t-start ${o.ply === 0 ? 'cur' : ''}" data-line="${o.lineId}" data-ply="0" style="left:${x(0)}px;top:${yTrunk}px" aria-label="Start position">●</button>`,
  );
  trunk.slice(1).forEach((n) => {
    const state = n.ply === o.ply ? 'cur' : n.ply < o.ply ? 'past' : 'ahead';
    html.push(
      `<button class="t-node ${sideCls(n)} ${state} ${n.step!.note.mistake ? 'miss' : ''}" data-line="${o.lineId}" data-ply="${n.ply}" ${hidden(n) ? 'data-hidden="1"' : ''} style="left:${x(n.ply)}px;top:${yTrunk}px">${label(n)}</button>`,
    );
  });
  for (const [start, ls] of folded) {
    html.push(
      `<button class="t-badge" data-fold="${start}" data-names="${esc(ls.map((l) => l.line.name).join('\n'))}" style="left:${x(start) + PILL_W - 12}px;top:${yTrunk + PILL_H - 10}px" aria-label="${ls.length} more">+${ls.length}</button>`,
    );
  }

  // lanes
  const fresh = new Set<string>();
  lanes.forEach((lane, i) => {
    const y = yLane(i);
    const key = `${lane.line.id}@${lane.start}`;
    fresh.add(key);
    const anim = trunkLine.id === lastTrunk && !shownLanes.has(key) ? 'grow' : '';
    const px = x(lane.start - 1) + PILL_W / 2;
    const py = yTrunk + PILL_H / 2;
    const qx = x(lane.start);
    const qy = y + PILL_H / 2;
    svg.push(
      `<path class="t-edge kind-${lane.line.kind} ${anim}" d="M${px} ${py + 6} C ${px} ${qy}, ${px} ${qy}, ${qx} ${qy} L ${x(lane.start + lane.nodes.length - 1) + PILL_W / 2} ${qy}"/>`,
    );
    html.push(`<span class="t-label kind-${lane.line.kind} ${anim}" style="left:${qx}px;top:${y - 16}px" title="${KIND_SHORT[lane.line.kind]}">${esc(lane.line.name)}</span>`);
    lane.nodes.forEach((n, j) => {
      const more = n.children.length - (j < lane.nodes.length - 1 ? 1 : 0);
      html.push(
        `<button class="t-node ${sideCls(n)} lane kind-${lane.line.kind} ${n.step!.note.mistake ? 'miss' : ''} ${anim}" data-line="${lane.line.id}" data-ply="${n.ply}" ${hidden(n) ? 'data-hidden="1"' : ''} style="left:${x(n.ply)}px;top:${y}px">${label(n)}</button>`,
      );
      if (more > 0)
        html.push(
          `<span class="t-badge static" style="left:${x(n.ply) + PILL_W - 12}px;top:${y + PILL_H - 9}px" title="${more} more branch${more > 1 ? 'es' : ''}: open this line to see them">+${more}</span>`,
        );
    });
  });
  shownLanes = fresh;
  lastTrunk = trunkLine.id;

  el.innerHTML = `<div class="t-canvas" style="width:${width}px;height:${height}px">
      <svg width="${width}" height="${height}" aria-hidden="true">${svg.join('')}</svg>
      ${html.join('')}
    </div>`;

  // keep the current move about a third of the way in
  const target = Math.max(0, x(o.ply) - el.clientWidth * 0.3);
  if (Math.abs(el.scrollLeft - target) > W / 2) el.scrollTo({ left: target, behavior: 'smooth' });

  bind(el, o, trunk);
}

let tip: HTMLDivElement | null = null;
function showTip(target: HTMLElement, html: string) {
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 't-tip';
    document.body.append(tip);
  }
  tip.innerHTML = html;
  tip.style.display = 'block';
  const r = target.getBoundingClientRect();
  const w = tip.offsetWidth;
  const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
  const below = r.bottom + 8 + tip.offsetHeight < window.innerHeight;
  tip.style.left = `${left}px`;
  tip.style.top = `${below ? r.bottom + 8 : r.top - 8 - tip.offsetHeight}px`;
}
export function hideTip() {
  if (tip) tip.style.display = 'none';
}

function firstSentence(s: string): string {
  const m = s.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : s).trim();
}

function bind(el: HTMLElement, o: TreeOptions, trunk: TreeNode[]) {
  const nodeAt = (lineId: string, ply: number) => pathOf(o.op, lineId)[ply];
  el.querySelectorAll<HTMLButtonElement>('.t-node').forEach((b) => {
    const lineId = b.dataset.line!;
    const ply = Number(b.dataset.ply);
    b.addEventListener('click', () => {
      hideTip();
      o.onPick(lineId, ply);
    });
    b.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (b.dataset.hidden) {
        showTip(b, `<p class="muted">Your move: guess it first.</p>`);
        return;
      }
      const n = nodeAt(lineId, ply);
      if (!n.step) {
        showTip(b, '<b>Start position</b>');
        o.onHover(null);
        return;
      }
      const line = lineById(o.op, lineId);
      const onTrunk = trunk[ply] === n;
      showTip(
        b,
        `<div class="t-tip-head"><b>${moveNumber(ply - 1)}${esc(n.step.san)}</b>${n.step.note.mistake ? ' <span class="tag miss-tag">mistake</span>' : n.step.note.dubious ? ' <span class="tag dub-tag">dubious</span>' : ''}</div>
         ${onTrunk ? '' : `<div class="small muted">${esc(line.name)}</div>`}
         <p>${esc(firstSentence(n.step.note.why))}</p>
         <div class="small muted">Click to go here</div>`,
      );
      o.onHover(n.step);
    });
    b.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      hideTip();
      o.onHover(null);
    });
  });
  el.querySelectorAll<HTMLButtonElement>('.t-badge[data-fold]').forEach((b) => {
    const start = Number(b.dataset.fold);
    b.addEventListener('pointerenter', () =>
      showTip(b, `<b>Other moves here</b><p>${b.dataset.names!.split('\n').map(esc).join('<br>')}</p><div class="small muted">Click to show them</div>`),
    );
    b.addEventListener('pointerleave', hideTip);
    b.addEventListener('click', () => {
      hideTip();
      o.onPick(o.lineId, start - 1);
    });
  });
}

/** Forget the tree's animation memory (when leaving the Learn page). */
export function resetTree() {
  shownLanes = new Set();
  lastTrunk = '';
  hideTip();
}
