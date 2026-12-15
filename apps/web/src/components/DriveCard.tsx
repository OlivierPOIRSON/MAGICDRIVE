import type { DriveExemple } from '../data/maquette';
import { at } from '../lib/position';
import { BriefcaseIcon, CopyIcon, DatabaseIcon, DriveLogo, FolderIcon, HouseFilledIcon, WarningIcon } from './Icons';
import { ScoreRing } from './ScoreRing';
import './DriveCard.css';

interface Props {
  variante: 'pro' | 'perso';
  drive: DriveExemple;
  position: [number, number, number, number];
}

export function DriveCard({ variante, drive, position }: Props) {
  return (
    <section className={`drive-card glass abs drive-card--${variante}`} style={at(...position)} aria-label={drive.titre}>
      <header className="drive-card__tete">
        <DriveLogo className="drive-card__logo" />
        <div>
          <h2>{drive.titre}</h2>
          <p>{drive.sousTitre}</p>
        </div>
        <span className="drive-card__pastille" aria-hidden>
          {variante === 'pro' ? <BriefcaseIcon /> : <HouseFilledIcon />}
        </span>
      </header>
      <ScoreRing score={drive.score} variante={variante} />
      <ul className="drive-card__stats">
        <li>
          <DatabaseIcon className="ic ic--cyan" />
          <span>
            {drive.utiliseGo} Go utilisés
            <small>/ {drive.totalGo} Go</small>
          </span>
        </li>
        <li>
          <FolderIcon className="ic ic--or" />
          <span>{drive.fichiers} fichiers</span>
        </li>
        <li>
          <CopyIcon className="ic ic--cyan" />
          <span>{drive.doublons} doublons</span>
        </li>
        <li>
          <WarningIcon className="ic" />
          <span>{drive.alerte}</span>
        </li>
      </ul>
    </section>
  );
}
