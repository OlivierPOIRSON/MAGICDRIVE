import { API_VERSION, type HealthResponse } from '@magicdrive/shared';
import type { Env } from '../env';
import { json } from '../lib/http';

/** Endpoint de test public : vérifie que l'API répond et que D1 est joignable. */
export async function health(env: Env): Promise<Response> {
  let database: HealthResponse['database'] = 'unavailable';
  try {
    const row = await env.DB.prepare('SELECT 1 AS ok').first<{ ok: number }>();
    if (row?.ok === 1) database = 'ok';
  } catch {
    database = 'unavailable';
  }
  const body: HealthResponse = {
    status: 'ok',
    service: 'magicdrive-api',
    version: API_VERSION,
    phase: 0,
    time: new Date().toISOString(),
    database,
  };
  return json(body);
}
