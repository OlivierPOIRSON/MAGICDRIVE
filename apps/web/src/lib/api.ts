import type { HealthResponse } from '@magicdrive/shared';
import { config } from './config';

/** Appelle l'endpoint de test de l'API. Lève une erreur si l'API ne répond pas correctement. */
export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const res = await fetch(`${config.apiBaseUrl}/api/health`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`API indisponible (HTTP ${res.status})`);
  const body = (await res.json()) as HealthResponse;
  if (body.status !== 'ok') throw new Error('Réponse inattendue de l’API');
  return body;
}
