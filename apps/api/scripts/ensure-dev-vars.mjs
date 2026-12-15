// Crée apps/api/.dev.vars à partir du modèle s'il n'existe pas encore.
// .dev.vars est ignoré par Git : c'est là (et seulement là) que vont les secrets locaux.
import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, '.dev.vars');
if (!existsSync(target)) {
  copyFileSync(join(root, '.dev.vars.example'), target);
  console.log('[magicdrive] .dev.vars créé depuis .dev.vars.example');
}
