// Sends every practice event to the server, which appends it to data/log.jsonl.
// That log is what we look at together later to find strengths and weaknesses.
// Events that can't be sent (offline, server down) wait in localStorage and are retried.

const QUEUE_KEY = 'cc.logQueue';
const DEVICE_KEY = 'cc.device';

function device(): string {
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = Math.random().toString(36).slice(2, 10);
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

function queue(): unknown[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

let flushing = false;

async function flush() {
  if (flushing) return;
  flushing = true;
  try {
    let q = queue();
    while (q.length) {
      const batch = q.slice(0, 50);
      const res = await fetch(import.meta.env.BASE_URL + 'api/log', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(batch),
        keepalive: true,
      });
      if (!res.ok) break;
      q = queue().slice(batch.length);
      localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
    }
  } catch {
    // offline or no server (e.g. the Vite dev server): keep the queue for later
  } finally {
    flushing = false;
  }
}

export function logEvent(type: string, data: Record<string, unknown>) {
  const q = queue();
  q.push({ type, at: new Date().toISOString(), device: device(), ...data });
  localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-5000)));
  void flush();
}

window.addEventListener('online', () => void flush());
void flush();
