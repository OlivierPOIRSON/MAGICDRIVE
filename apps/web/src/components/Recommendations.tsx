import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import { CheckBadgeIcon, ChevronRightIcon, SparklesIcon } from './Icons';
import './Recommendations.css';

/** Recommandations : affichage seulement. Aucune action n'est exécutée en phase 0. */
export function Recommendations() {
  return (
    <section className="reco abs" style={at(1322, 174, 337, 318)} aria-labelledby="reco-titre">
      <h2 id="reco-titre" className="reco__titre">
        <SparklesIcon className="reco__etincelle" />
        <span>
          Mes recommandations
          <em>MagicDrive ✨</em>
        </span>
      </h2>
      <ul className="creme reco__liste">
        {EXEMPLE.recommandations.map((r) => (
          <li key={r.titre}>
            <CheckBadgeIcon className="reco__check" />
            <span className="reco__texte">
              {r.titre}
              {'detail' in r ? <small>{r.detail}</small> : null}
            </span>
            <ChevronRightIcon className="reco__chevron" />
          </li>
        ))}
      </ul>
    </section>
  );
}
