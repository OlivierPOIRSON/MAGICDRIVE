/**
 * Types et constantes partagés entre le frontend (apps/web) et l'API (apps/api).
 * Aucun secret ni aucune logique d'accès aux données ici.
 */

/** Les deux espaces Drive gérés, strictement séparés. */
export const DRIVE_SPACES = ['pro', 'perso'] as const;
export type DriveSpace = (typeof DRIVE_SPACES)[number];

export function isDriveSpace(value: unknown): value is DriveSpace {
  return typeof value === 'string' && (DRIVE_SPACES as readonly string[]).includes(value);
}

/** Version de l'API exposée par l'endpoint de santé. */
export const API_VERSION = '0.0.0';

/** Réponse de l'endpoint de test GET /api/health. */
export interface HealthResponse {
  status: 'ok';
  service: 'magicdrive-api';
  version: string;
  phase: 0;
  time: string;
  database: 'ok' | 'unavailable';
}

/** Format d'erreur uniforme renvoyé par l'API. */
export interface ApiError {
  error: { code: string; message: string };
}
