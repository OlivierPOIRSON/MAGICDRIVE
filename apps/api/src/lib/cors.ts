/**
 * CORS strict : seules les origines listées dans ALLOWED_ORIGINS (correspondance exacte)
 * reçoivent les en-têtes CORS. Aucune valeur générique « * ».
 */
export function parseAllowedOrigins(raw: string | undefined): Set<string> {
  return new Set(
    (raw ?? '')
      .split(',')
      .map((o) => o.trim())
      .filter((o) => o.length > 0 && o !== '*'),
  );
}

export function isOriginAllowed(origin: string | null, allowed: Set<string>): origin is string {
  return origin !== null && allowed.has(origin);
}

export function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

/** Ajoute les en-têtes CORS à une réponse si l'origine est autorisée. */
export function withCors(response: Response, origin: string | null, allowed: Set<string>): Response {
  const headers = new Headers(response.headers);
  headers.append('Vary', 'Origin');
  if (isOriginAllowed(origin, allowed)) {
    for (const [k, v] of Object.entries(corsHeaders(origin))) headers.set(k, v);
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
