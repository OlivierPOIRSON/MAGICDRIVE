import { useState } from 'react';
import { at } from '../lib/position';
import { PlayIcon } from './Icons';
import './LaunchButton.css';

/** Bouton principal. Phase 0 : il n'exécute AUCUNE analyse, il l'indique simplement. */
export function LaunchButton() {
  const [info, setInfo] = useState(false);
  return (
    <div className="lancer-zone abs" style={at(1326, 772, 322, 136)}>
      <span className="lancer__etincelles" aria-hidden />
      <button type="button" className="lancer" onClick={() => setInfo(true)}>
        <PlayIcon className="lancer__ic" />
        <span className="lancer__texte">
          <strong>Lancer</strong>
          <span>l’analyse complète</span>
        </span>
      </button>
      <p className="lancer__info" role="status">
        {info ? 'Phase 0 : aucune analyse n’est exécutée, aucun Drive n’est connecté.' : ''}
      </p>
    </div>
  );
}
