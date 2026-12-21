// Experiment: from any board in the app, try any moves for either side and let the engine judge
// them (the openings' Explore, without an opening). It opens in a layer over the page, so the
// page underneath (a practice round halfway through, a game at some move) is kept as it was.
import type { Engine } from './engine.ts';
import { logEvent } from './log.ts';
import { setSpot, spotProvider } from './coach/spot.ts';
import { mountExplore, unmountExplore } from './openings/train.ts';

let engine: { engine: Engine; ready: Promise<void> } | null = null;
let close: (() => void) | null = null;

/** The engine the experiments use (set once at boot). */
export function setExperimentEngine(e: Engine, ready: Promise<void>) {
  engine = { engine: e, ready };
}

export function openExperiment(fen: string, side: 'white' | 'black') {
  if (!engine) return;
  close?.();
  const before = spotProvider();
  const layer = document.createElement('div');
  layer.className = 'xp-layer';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-modal', 'true');
  layer.setAttribute('aria-label', 'Experiment');
  layer.innerHTML = `
    <div class="xp-sheet">
      <div class="xp-head">
        <span><b>🔬 Experiment</b> <span class="muted small">Nothing here changes the page behind it.</span></span>
        <button type="button" class="button" id="xp-close">Close ✕</button>
      </div>
      <div id="xp-body"></div>
    </div>`;
  document.body.append(layer);
  document.body.classList.add('xp-open');
  const done = () => {
    if (close !== done) return;
    close = null;
    unmountExplore();
    setSpot(before); // notes go back to the page's own position
    layer.remove();
    document.body.classList.remove('xp-open');
    window.removeEventListener('hashchange', done);
    document.removeEventListener('keydown', onKey, true);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      done();
    }
    // Arrow keys step through the experiment, not the page underneath.
    const id = ({ ArrowLeft: 'xprev', ArrowRight: 'xnext', Home: 'xfirst', End: 'xlast' } as Record<string, string>)[e.key];
    if (!id || (e.target as HTMLElement)?.tagName === 'INPUT') return;
    e.preventDefault();
    e.stopPropagation();
    const b = layer.querySelector<HTMLButtonElement>(`#${id}`);
    if (b && !b.disabled) b.click();
  };
  close = done;
  layer.querySelector('#xp-close')!.addEventListener('click', done);
  layer.addEventListener('click', (e) => {
    if (e.target === layer) done(); // a tap outside the sheet
  });
  window.addEventListener('hashchange', done);
  document.addEventListener('keydown', onKey, true);
  mountExplore(layer.querySelector('#xp-body')!, { fen, side, engine: engine.engine, engineReady: engine.ready });
  logEvent('experiment_open', { fen, from: location.hash.split('?')[0] });
}
