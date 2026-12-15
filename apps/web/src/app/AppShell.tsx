import { Outlet } from 'react-router-dom';
import grenouille from '../assets/grenouille-magicienne.png';
import { Foliage } from '../components/Foliage';
import { Header } from '../components/Header';
import { PreviewBadge } from '../components/PreviewBadge';
import { Sidebar } from '../components/Sidebar';
import { at } from '../lib/position';
import './AppShell.css';

/** Coque commune : décor, en-tête, mascotte, navigation latérale. Le contenu de page s'affiche dans <Outlet />. */
export function AppShell() {
  return (
    <div className="ecran">
      <div className="scene">
        <Foliage />
        <Header />
        <img
          src={grenouille}
          alt="Grenouille magicienne, mascotte de MAGICDRIVE"
          className="mascotte abs"
          style={at(262, 92, 304, 420)}
        />
        <Sidebar />
        <main className="contenu">
          <Outlet />
        </main>
        <PreviewBadge />
      </div>
    </div>
  );
}
