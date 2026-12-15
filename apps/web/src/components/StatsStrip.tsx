import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import { DatabaseIcon, LeafIcon, SparklesIcon } from './Icons';
import './StatsStrip.css';

export function StatsStrip() {
  const s = EXEMPLE.synthese;
  return (
    <section className="bandeau glass abs" style={at(497, 424, 811, 71)} aria-label="Synthèse des espaces">
      <div className="bandeau__cell">
        <DatabaseIcon className="bandeau__ic ic--cyan" />
        <div><span>Espace total</span><strong>{s.total}</strong></div>
      </div>
      <div className="bandeau__cell">
        <DatabaseIcon className="bandeau__ic ic--cyan" />
        <div><span>Espace utilisé</span><strong>{s.utilise} <small>({s.utilisePct})</small></strong></div>
      </div>
      <div className="bandeau__cell">
        <LeafIcon className="bandeau__ic" />
        <div><span>Espace récupérable</span><strong className="txt-lime">{s.recuperable}</strong></div>
      </div>
      <div className="bandeau__cell">
        <SparklesIcon className="bandeau__ic bandeau__ic--or" />
        <div><span>Gain potentiel</span><strong className="txt-lime">{s.gain}</strong></div>
      </div>
    </section>
  );
}
