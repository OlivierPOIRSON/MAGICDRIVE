#!/usr/bin/env node
/**
 * Test de démarrage de bout en bout (phase 0).
 * 1. Démarre l'API (wrangler dev) et le frontend (vite) en local.
 * 2. Vérifie que le frontend sert sa page.
 * 3. Vérifie que GET /api/health répond, que D1 local est joignable,
 *    et que le CORS accepte l'origine du frontend et refuse les autres.
 * 4. Arrête les deux serveurs.
 * Usage : npm run test:smoke (depuis la racine du dépôt)
 */
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const API = 'http://localhost:8787';
const WEB = 'http://localhost:5173';
const isWin = process.platform === 'win32';
const procs = [];

function start(name, args) {
  const p = spawn(isWin ? 'npm.cmd' : 'npm', args, { stdio: ['ignore', 'pipe', 'pipe'], shell: isWin, detached: !isWin });
  let log = '';
  p.stdout.on('data', (d) => (log += d));
  p.stderr.on('data', (d) => (log += d));
  procs.push({ name, p, log: () => log });
  return p;
}

async function waitFor(url, init, timeoutMs = 90_000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const res = await fetch(url, init);
      if (res.status < 500) return res;
    } catch {}
    await sleep(500);
  }
  throw new Error(`Délai dépassé en attendant ${url}`);
}

function stopAll() {
  for (const { p } of procs) {
    try {
      if (isWin) spawn('taskkill', ['/pid', String(p.pid), '/T', '/F']);
      else process.kill(-p.pid, 'SIGTERM');
    } catch {}
  }
}

let ok = true;
const check = (label, cond) => {
  console.log(`${cond ? '✔' : '✘'} ${label}`);
  if (!cond) ok = false;
};

try {
  start('api', ['run', 'dev:api']);
  start('web', ['run', 'dev:web']);

  const page = await waitFor(`${WEB}/`);
  const html = await page.text();
  check('Le frontend démarre et sert index.html', page.ok && html.includes('<div id="root">'));

  const health = await waitFor(`${API}/api/health`, { headers: { Origin: WEB } });
  const body = await health.json();
  check('GET /api/health répond 200', health.status === 200 && body.status === 'ok');
  check('La base D1 locale est joignable', body.database === 'ok');
  check('CORS autorise l’origine du frontend', health.headers.get('access-control-allow-origin') === WEB);

  const evil = await fetch(`${API}/api/health`, { headers: { Origin: 'https://exemple-malveillant.test' } });
  check('CORS refuse une origine inconnue (403)', evil.status === 403);

  const pre = await fetch(`${API}/api/health`, { method: 'OPTIONS', headers: { Origin: WEB, 'Access-Control-Request-Method': 'GET' } });
  check('Pré-vol CORS accepté pour le frontend (204)', pre.status === 204);

  const me = await fetch(`${API}/api/me`, { headers: { Origin: WEB } });
  check('Route protégée refusée sans session (401)', me.status === 401);
} catch (e) {
  ok = false;
  console.error('✘', e.message);
  for (const { name, log } of procs) console.error(`--- journal ${name} ---\n${log().slice(-2000)}`);
} finally {
  stopAll();
}

console.log(ok ? '\nTest de démarrage : RÉUSSI' : '\nTest de démarrage : ÉCHEC');
process.exit(ok ? 0 : 1);
