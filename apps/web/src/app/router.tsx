import { createHashRouter, Navigate } from 'react-router-dom';
import { DashboardPage } from '../pages/DashboardPage';
import { ModulePage } from '../pages/ModulePage';
import { AppShell } from './AppShell';
import { NAV_ITEMS } from './navigation';

/**
 * Routage par hash (/#/analyse) : GitHub Pages ne sait pas réécrire les URL,
 * le hash évite donc les 404 au rafraîchissement d'une page interne.
 */
export const routes = [
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      ...NAV_ITEMS.filter((n) => n.path !== '/').map((n) => ({
        path: n.path.slice(1),
        element: <ModulePage titre={n.label} />,
      })),
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];

export const createAppRouter = () => createHashRouter(routes);
