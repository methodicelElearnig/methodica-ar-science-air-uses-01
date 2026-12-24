/* NOT DEPLOYED. Plays round files three at a time: node run-rounds.mjs <out folder> [round prefix such as 02-K, ...]. Env: see make-rounds.js. */
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const H = dirname(fileURLToPath(import.meta.url)), [out, ...only] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const q = readdirSync(join(H, 'rounds')).filter(f => f.endsWith('.txt') && (!only.length || only.some(o => f.replace(/^ar-sau01-/, '').startsWith(o))));
let fail = 0; const total = q.length;
const one = f => new Promise(res => { const n = f.replace('.txt', ''); let t = '';
  const p = spawn(process.execPath, [join(H, '..', 'kata-probe.mjs'), join(H, 'rounds', f), join(out, n + '.json')]);
  p.stdout.on('data', d => t += d); p.stderr.on('data', d => t += d);
  p.on('close', c => { writeFileSync(join(out, n + '.log'), t); if (c) fail++; const g = r => (t.match(r) || [])[1] || '?';
    console.log(`${c ? 'FAIL' : 'PASS'} ${n} | ${g(/component completed: (.*)/)} | Hebrew ${g(/Hebrew on the page: (\d+)/)}` + (c ? '\n' + t.split('RESULT FAIL')[1] || t.slice(-400) : '')); res(); }); });
await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(q.shift()); }));
console.log(`${total - fail}/${total} passed`); process.exit(fail ? 1 : 0);
