// Reads the current Cloudflare tunnel address from data/tunnel.log and writes the
// private phone link to data/phone-link.txt plus a QR code to data/phone-link-qr.png.
//   node scripts/tunnel-link.mjs        (waits up to a minute for the tunnel)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import QRCode from 'qrcode';

const data = new URL('../data/', import.meta.url);
const key = readFileSync(new URL('access-key', data), 'utf8').trim();

let base = null;
for (let i = 0; i < 60 && !base; i++) {
  const log = existsSync(new URL('tunnel.log', data)) ? readFileSync(new URL('tunnel.log', data), 'utf8') : '';
  const all = [...log.matchAll(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/g)];
  base = all.at(-1)?.[0] ?? null;
  if (!base) await new Promise((r) => setTimeout(r, 1000));
}
if (!base) {
  console.error('No tunnel address found in data/tunnel.log');
  process.exit(1);
}
const link = `${base}/?key=${key}`;
writeFileSync(new URL('phone-link.txt', data), link + '\n');
await QRCode.toFile(new URL('phone-link-qr.png', data).pathname, link, { width: 600, margin: 3 });
console.log(link);
