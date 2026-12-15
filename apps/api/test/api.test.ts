import { describe, expect, it } from 'vitest';
import worker from '../src/index';
import type { Env } from '../src/env';

const LOCAL = 'http://localhost:5173';

function makeEnv(dbOk = true): Env {
  const db = {
    prepare: () => ({
      first: async () => {
        if (!dbOk) throw new Error('D1 indisponible');
        return { ok: 1 };
      },
    }),
  } as unknown as D1Database;
  return { DB: db, ALLOWED_ORIGINS: LOCAL };
}

const call = (path: string, init?: RequestInit, env = makeEnv()) =>
  worker.fetch(new Request(`http://api.test${path}`, init), env);

describe('GET /api/health', () => {
  it('répond 200 avec le statut et l’état de D1', async () => {
    const res = await call('/api/health');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ status: 'ok', service: 'magicdrive-api', phase: 0, database: 'ok' });
  });

  it('signale une base indisponible sans planter', async () => {
    const res = await call('/api/health', undefined, makeEnv(false));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ database: 'unavailable' });
  });
});

describe('CORS strict', () => {
  it('renvoie les en-têtes CORS pour l’origine autorisée', async () => {
    const res = await call('/api/health', { headers: { Origin: LOCAL } });
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(LOCAL);
  });

  it('refuse une origine inconnue', async () => {
    const res = await call('/api/health', { headers: { Origin: 'https://evil.example' } });
    expect(res.status).toBe(403);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });

  it('accepte le pré-vol de l’origine autorisée et refuse les autres', async () => {
    const ok = await call('/api/health', { method: 'OPTIONS', headers: { Origin: LOCAL } });
    expect(ok.status).toBe(204);
    const ko = await call('/api/health', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } });
    expect(ko.status).toBe(403);
  });

  it('ignore un joker « * » dans la configuration', async () => {
    const env = { ...makeEnv(), ALLOWED_ORIGINS: '*' };
    const res = await call('/api/health', { headers: { Origin: 'https://evil.example' } }, env);
    expect(res.status).toBe(403);
  });
});

describe('Authentification', () => {
  it('protège les routes non publiques', async () => {
    const res = await call('/api/me');
    expect(res.status).toBe(401);
  });

  it('refuse tout jeton tant que les sessions ne sont pas implémentées', async () => {
    const res = await call('/api/me', { headers: { Authorization: 'Bearer nimportequoi' } });
    expect(res.status).toBe(401);
  });

  it('renvoie 404 hors de /api', async () => {
    const res = await call('/');
    expect(res.status).toBe(404);
  });
});
