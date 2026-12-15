import { render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { routes } from './app/router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

afterEach(() => vi.unstubAllGlobals());

describe('Démarrage de l’application', () => {
  it('affiche le tableau de bord de la maquette', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Drive PRO' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Drive PERSO' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Lancer/ })).toBeInTheDocument();
  });

  it('signale toujours que les chiffres sont des données d’exemple', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
    renderAt('/');
    expect(screen.getByTestId('apercu')).toHaveTextContent('données d’exemple');
    expect(screen.getByTestId('apercu')).toHaveTextContent('aucun Drive connecté');
  });

  it('affiche « API : connectée » quand /api/health répond', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ status: 'ok' }), { status: 200 })),
    );
    renderAt('/');
    await waitFor(() => expect(screen.getByTestId('etat-api')).toHaveTextContent('API : connectée'));
  });

  it('affiche « API : injoignable » quand l’API ne répond pas', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('réseau'); }));
    renderAt('/');
    await waitFor(() => expect(screen.getByTestId('etat-api')).toHaveTextContent('API : injoignable'));
  });

  it('navigue vers un module sans afficher de données', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
    renderAt('/protection');
    const module = screen.getByRole('region', { name: 'Protection' });
    expect(within(module).getByText(/aucune opération n’est exécutée/)).toBeInTheDocument();
  });
});
