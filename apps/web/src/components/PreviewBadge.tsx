import { useEffect, useState } from 'react';
import { fetchHealth } from '../lib/api';
import { at } from '../lib/position';
import './PreviewBadge.css';

type Etat = 'verification' | 'ok' | 'hors-ligne';

/**
 * Bandeau d'honnêteté : rappelle que les chiffres affichés sont ceux de la maquette
 * et indique l'état réel de l'API (endpoint de test /api/health).
 */
export function PreviewBadge() {
  const [etat, setEtat] = useState<Etat>('verification');

  useEffect(() => {
    const ctrl = new AbortController();
    fetchHealth(ctrl.signal)
      .then(() => setEtat('ok'))
      .catch((e: unknown) => {
        if (!(e instanceof DOMException && e.name === 'AbortError')) setEtat('hors-ligne');
      });
    return () => ctrl.abort();
  }, []);

  const libelle = { verification: 'API : vérification…', ok: 'API : connectée', 'hors-ligne': 'API : injoignable' }[etat];

  return (
    <p className="apercu abs" style={at(470, 912, 760, 24)} data-testid="apercu">
      <span>Aperçu · données d’exemple de la maquette · aucun Drive connecté</span>
      <span className={`apercu__api apercu__api--${etat}`} data-testid="etat-api">{libelle}</span>
    </p>
  );
}
