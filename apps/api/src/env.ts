/** Liaisons (bindings) et variables disponibles dans le Worker. */
export interface Env {
  DB: D1Database;
  /** Origines autorisées par CORS, séparées par des virgules. */
  ALLOWED_ORIGINS: string;
  APP_ENV?: string;
  // Secrets préparés pour la phase OAuth (absents en phase 0) :
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_REDIRECT_URI?: string;
  TOKEN_ENCRYPTION_KEY?: string;
  SESSION_SIGNING_KEY?: string;
}
