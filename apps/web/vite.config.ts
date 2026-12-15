/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Chemin de base :
 *  - en local : « / »
 *  - sur GitHub Pages (site de projet) : « /<nom-du-dépôt>/ », fourni par VITE_BASE_PATH
 *    (le workflow de déploiement le calcule automatiquement à partir du nom du dépôt).
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const raw = env.VITE_BASE_PATH ?? '/';
  const base = raw.endsWith('/') ? raw : `${raw}/`;
  return {
    base,
    plugins: [react()],
    server: { port: 5173, strictPort: true },
    preview: { port: 4173, strictPort: true },
    build: { outDir: 'dist', sourcemap: false },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      css: false,
    },
  };
});
