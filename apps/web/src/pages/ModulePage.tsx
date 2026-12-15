import { at } from '../lib/position';
import './ModulePage.css';

interface Props {
  titre: string;
}

/** Page d'un module pas encore développé : on l'annonce clairement, sans données inventées. */
export function ModulePage({ titre }: Props) {
  return (
    <section className="module glass abs" style={at(567, 180, 1091, 726)} aria-labelledby="module-titre">
      <h1 id="module-titre">{titre}</h1>
      <p>Ce module sera développé dans une phase ultérieure, après validation d’Olivier.</p>
      <p className="module__note">Aucune donnée n’est affichée ici et aucune opération n’est exécutée sur les Drives.</p>
    </section>
  );
}
