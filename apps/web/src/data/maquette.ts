/**
 * ⚠️ DONNÉES D'EXEMPLE — reprises telles quelles de la maquette officielle MAGICDRIVE.
 *
 * Elles servent uniquement à reproduire fidèlement l'interface en phase 0.
 * Aucun Drive n'est connecté : ces chiffres ne décrivent AUCUN espace réel.
 * L'interface affiche en permanence un badge « Aperçu · données d'exemple ».
 * Elles seront remplacées par les données de l'API dans les phases suivantes.
 */
export const EXEMPLE = {
  utilisateur: { prenom: 'Olivier' },
  notifications: 3,
  drives: {
    pro: {
      titre: 'Drive PRO',
      sousTitre: 'CFA Neven Skale',
      score: 86,
      utiliseGo: '402,3',
      totalGo: '500',
      fichiers: '12 846',
      doublons: '1 278',
      alerte: '56 fichiers obsolètes',
    },
    perso: {
      titre: 'Drive PERSO',
      sousTitre: 'Olivier',
      score: 72,
      utiliseGo: '186,7',
      totalGo: '200',
      fichiers: '6 914',
      doublons: '843',
      alerte: '128 fichiers anciens',
    },
  },
  synthese: { total: '700 Go', utilise: '589 Go', utilisePct: '84 %', recuperable: '42,9 Go', gain: '+ 6,1 %' },
  recommandations: [
    { titre: 'Supprimer 1 278 doublons', detail: '(≈ 14,6 Go)' },
    { titre: 'Archiver 184 fichiers inactifs', detail: '(> 2 ans)' },
    { titre: 'Libérer 28,3 Go d’espace' },
    { titre: 'Classer 56 fichiers non rangés' },
  ],
  automatisation: { titre: 'Nettoyage hebdomadaire', detail: '(Drive PRO et PERSO)', active: true },
  repartition: {
    total: '19 760',
    parts: [
      { cle: 'images', libelle: 'Images', pct: 34 },
      { cle: 'documents', libelle: 'Documents', pct: 28 },
      { cle: 'videos', libelle: 'Vidéos', pct: 12 },
      { cle: 'archives', libelle: 'Archives', pct: 9 },
      { cle: 'autres', libelle: 'Autres', pct: 17 },
    ],
  },
  evolution: {
    semaines: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'],
    pro: [82, 85, 88.5, 92, 93.5, 96],
    perso: [71, 72, 77.5, 81, 83, 85],
  },
} as const;

export type DriveExemple = (typeof EXEMPLE.drives)[keyof typeof EXEMPLE.drives];
