import type { Env } from '../env';

/**
 * Authentification des requêtes backend.
 *
 * Phase 0 : le mécanisme de session n'existe pas encore (il arrivera avec OAuth Google).
 * Toute route protégée renvoie donc 401. Le point d'extension est ici : une fois les
 * sessions en place, cette fonction validera le jeton « Authorization: Bearer … »
 * (signé avec SESSION_SIGNING_KEY) et renverra l'identité de l'utilisateur.
 */
export interface AuthContext {
  userId: string;
}

export async function authenticate(request: Request, _env: Env): Promise<AuthContext | null> {
  const header = request.headers.get('Authorization');
  if (!header?.startsWith('Bearer ')) return null;
  // Aucun jeton n'est accepté tant que les sessions ne sont pas implémentées.
  return null;
}
