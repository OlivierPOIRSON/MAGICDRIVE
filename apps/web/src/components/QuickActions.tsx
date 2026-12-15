import type { ComponentType, SVGProps } from 'react';
import { Link } from 'react-router-dom';
import { at } from '../lib/position';
import { BarsIcon, FolderFilledIcon, RobotIcon, SearchIcon, ShieldFilledIcon, SparklesIcon, WandIcon } from './Icons';
import './QuickActions.css';

interface Action {
  to: string;
  titre: string;
  sousTitre: string;
  couleur: 'bleu' | 'vert' | 'jaune' | 'rouge' | 'violet' | 'turquoise';
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

/** Les actions rapides mènent aux modules correspondants (aucune opération exécutée). */
const ACTIONS: Action[] = [
  { to: '/analyse', titre: 'Analyser', sousTitre: 'mes Drives', couleur: 'bleu', Icon: SearchIcon },
  { to: '/nettoyage', titre: 'Nettoyer', sousTitre: '(doublons, anciens)', couleur: 'vert', Icon: WandIcon },
  { to: '/classement', titre: 'Classer', sousTitre: 'automatiquement', couleur: 'jaune', Icon: FolderFilledIcon },
  { to: '/protection', titre: 'Protéger', sousTitre: 'mes fichiers', couleur: 'rouge', Icon: ShieldFilledIcon },
  { to: '/automatisations', titre: 'Automatiser', sousTitre: '(règles et rappels)', couleur: 'violet', Icon: RobotIcon },
  { to: '/rapports', titre: 'Voir mon', sousTitre: 'rapport', couleur: 'turquoise', Icon: BarsIcon },
];

export function QuickActions() {
  return (
    <section className="actions glass abs" style={at(276, 712, 1034, 194)} aria-labelledby="actions-titre">
      <h2 id="actions-titre" className="actions__titre">
        <SparklesIcon className="actions__etincelle" /> Actions rapides
      </h2>
      <ul className="actions__liste">
        {ACTIONS.map(({ to, titre, sousTitre, couleur, Icon }) => (
          <li key={to}>
            <Link to={to} className={`tuile tuile--${couleur}`}>
              <Icon className="tuile__ic" />
              <strong>{titre}</strong>
              <span>{sousTitre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
