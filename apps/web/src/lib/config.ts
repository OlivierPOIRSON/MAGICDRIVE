/** Configuration publique du frontend (aucun secret : tout ici est visible dans le navigateur). */
export const config = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8787').replace(/\/+$/, ''),
} as const;
