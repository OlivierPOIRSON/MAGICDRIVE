import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import { CalendarIcon, SparklesIcon } from './Icons';
import './NextAutomation.css';

/** Prochaine automatisation : affichage seulement (interrupteur non actionnable en phase 0). */
export function NextAutomation() {
  const a = EXEMPLE.automatisation;
  return (
    <section className="auto glass abs" style={at(1322, 509, 337, 137)} aria-labelledby="auto-titre">
      <h2 id="auto-titre" className="auto__titre">
        <SparklesIcon className="auto__etincelle" /> Prochaine automatisation
      </h2>
      <div className="creme auto__carte">
        <CalendarIcon className="auto__cal" />
        <span className="auto__texte">
          {a.titre}
          <small>{a.detail}</small>
        </span>
        <span
          className={`interrupteur${a.active ? ' is-on' : ''}`}
          role="switch"
          aria-checked={a.active}
          aria-disabled="true"
          aria-label="Activer l’automatisation (indisponible en phase 0)"
        />
      </div>
    </section>
  );
}
