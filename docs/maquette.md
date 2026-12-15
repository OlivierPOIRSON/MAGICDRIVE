# Fidélité à la maquette

Référence officielle : [`maquette/maquette-officielle.png`](maquette/maquette-officielle.png) (1672 × 941).
Rendu actuel : [`maquette/rendu-phase-0-bureau.png`](maquette/rendu-phase-0-bureau.png)
et [`maquette/rendu-phase-0-mobile.png`](maquette/rendu-phase-0-mobile.png).

## Principe

La maquette n’est **pas** utilisée comme image de fond. Chaque élément est reconstruit en
HTML/CSS/SVG, aux coordonnées relevées sur la maquette (base 1672 × 941), puis mis à l’échelle.

| Élément | Réalisation |
| --- | --- |
| Fond bleu pétrole profond, halos | CSS (dégradés radiaux) |
| Logo nuage + MAGICDRIVE doré + slogan | SVG + CSS |
| Bulle « Bonjour Olivier ! » dorée | SVG |
| Cloche + badge, profil | CSS + icônes SVG |
| Navigation latérale (élément actif doré) | Composant React, liens réels |
| Cartes Drive PRO / PERSO, anneaux de score | CSS vitré + SVG |
| Bandeau Espace total / utilisé / récupérable / gain | CSS |
| Recommandations (cadre doré, carte crème) | CSS |
| Prochaine automatisation + interrupteur | CSS |
| Répartition (anneau) | `conic-gradient` CSS |
| Évolution de la santé (courbes) | SVG |
| Actions rapides (6 tuiles colorées) | CSS, liens vers les modules |
| Bouton « Lancer l’analyse complète » | CSS + SVG |
| Icônes | SVG dessinés pour le projet (`components/Icons.tsx`) |
| **Grenouille magicienne** | **Illustration extraite de la maquette** |
| **Photo de profil** | **Extraite de la maquette** |
| **Feuillage (3 coins)** | **Extrait de la maquette** ; autres feuilles en SVG |

## Limites connues

1. **Illustrations extraites** : elles ont la résolution de la maquette. Pour un rendu net sur
   grand écran, fournir la grenouille (et idéalement le feuillage) en **PNG transparent haute
   définition** : il suffira de remplacer les fichiers de `apps/web/src/assets/`.
2. **Polices** : la maquette semble utiliser une police condensée proche de Myriad ;
   Roboto Condensed (libre, auto-hébergée) est la plus proche disponible. Montserrat pour le titre.
3. **Photo de profil** : en phase OAuth, elle viendra du compte Google.
4. **Badge d’honnêteté** : une ligne discrète en bas de l’écran indique « Aperçu · données d’exemple
   de la maquette · aucun Drive connecté » et l’état de l’API. C’est le seul ajout visuel, imposé par
   la règle « ne pas présenter de données fictives comme réelles ».
