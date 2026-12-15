import type { ComponentType, SVGProps } from 'react';
import { EXEMPLE } from '../data/maquette';
import { at } from '../lib/position';
import { ArchiveIcon, DocIcon, DotsIcon, ImageIcon, VideoIcon } from './Icons';
import './Charts.css';

const ICONES: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  images: ImageIcon, documents: DocIcon, videos: VideoIcon, archives: ArchiveIcon, autres: DotsIcon,
};
/** Couleurs de l'anneau, relevées sur la maquette (dans le sens horaire depuis midi). */
const COULEURS: Record<string, [string, string]> = {
  images: ['#1aa9ef', '#21c8f5'],
  documents: ['#2fe2f4', '#4ff0f2'],
  videos: ['#8a4de8', '#a35cf0'],
  archives: ['#d45cf0', '#ee7af2'],
  autres: ['#ff9f1a', '#ffd22a'],
};

export function FileDistribution() {
  const { total, parts } = EXEMPLE.repartition;
  let cumul = 0;
  const stops = parts
    .map((p) => {
      const [a, b] = COULEURS[p.cle] ?? ['#888', '#888'];
      const debut = cumul;
      cumul += p.pct;
      return `${a} ${debut}%, ${b} ${cumul}%`;
    })
    .join(', ');

  return (
    <section className="graph glass abs" style={at(333, 505, 428, 189)} aria-labelledby="rep-titre">
      <h2 id="rep-titre" className="graph__titre">Répartition des fichiers</h2>
      <div className="donut" style={{ background: `conic-gradient(${stops})` }} role="img" aria-label={`${total} fichiers (exemple)`}>
        <div className="donut__centre">
          <strong>{total}</strong>
          <span>fichiers</span>
        </div>
      </div>
      <ul className="legende">
        {parts.map((p) => {
          const Icone = ICONES[p.cle] ?? DotsIcon;
          return (
            <li key={p.cle}>
              <Icone className="legende__ic" />
              <span>{p.libelle}</span>
              <span className="legende__pct">{p.pct} %</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
