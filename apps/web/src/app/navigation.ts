import type { ComponentType, SVGProps } from 'react';
import {
  BarsIcon, BellIcon, DriveLogo, FoldersIcon, GearIcon, HomeIcon, SearchIcon, ShieldCheckIcon, WandIcon,
} from '../components/Icons';

export interface NavItem {
  path: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: number;
  separatorBefore?: boolean;
}

/** Navigation latérale (ordre et libellés de la maquette). Routage par hash : /#/analyse, etc. */
export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Tableau de bord', Icon: HomeIcon },
  { path: '/drives', label: 'Mes Drives', Icon: DriveLogo },
  { path: '/analyse', label: 'Analyse', Icon: SearchIcon },
  { path: '/nettoyage', label: 'Nettoyage', Icon: WandIcon },
  { path: '/classement', label: 'Classement', Icon: FoldersIcon },
  { path: '/protection', label: 'Protection', Icon: ShieldCheckIcon },
  { path: '/automatisations', label: 'Automatisations', Icon: GearIcon },
  { path: '/rapports', label: 'Rapports', Icon: BarsIcon },
  { path: '/notifications', label: 'Notifications', Icon: BellIcon, badge: 3 },
  { path: '/parametres', label: 'Paramètres', Icon: GearIcon, separatorBefore: true },
];
