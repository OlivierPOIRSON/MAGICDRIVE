import type { Env } from './env';
import { authenticate } from './lib/auth';
import { corsHeaders, isOriginAllowed, parseAllowedOrigins, withCors } from './lib/cors';
import { error, json } from './lib/http';
import { health } from './routes/health';

/** Routes publiques (pas d'authentification). Tout le reste sous /api exige une session. */
const PUBLIC_ROUTES = new Set(['GET /api/health']);

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const key = `${request.method} ${url.pathname}`;

  if (key === 'GET /api/health') return health(env);

  if (!url.pathname.startsWith('/api/')) return error(404, 'not_found', 'Ressource introuvable.');

  if (!PUBLIC_ROUTES.has(key)) {
    const auth = await authenticate(request, env);
    if (!auth) return error(401, 'unauthorized', 'Authentification requise.');
    // Phase 0 : aucune route protégée n'est encore implémentée.
    if (key === 'GET /api/me') return json({ userId: auth.userId });
  }

  return error(404, 'not_found', 'Ressource introuvable.');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const allowed = parseAllowedOrigins(env.ALLOWED_ORIGINS);
    const origin = request.headers.get('Origin');

    // Pré-vol CORS : refusé si l'origine n'est pas explicitement autorisée.
    if (request.method === 'OPTIONS') {
      if (!isOriginAllowed(origin, allowed)) return error(403, 'origin_not_allowed', 'Origine non autorisée.');
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    // Requête navigateur depuis une origine inconnue : refusée côté serveur aussi.
    if (origin !== null && !isOriginAllowed(origin, allowed)) {
      return error(403, 'origin_not_allowed', 'Origine non autorisée.');
    }

    let response: Response;
    try {
      response = await route(request, env);
    } catch {
      response = error(500, 'internal_error', 'Erreur interne.');
    }
    return withCors(response, origin, allowed);
  },
} satisfies ExportedHandler<Env>;
