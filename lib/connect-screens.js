// Captures d'écran de RPAM Connect affichées sur la page d'accueil.
//
// Pour remplacer ou ajouter une capture : déposer l'image dans
// public/images/connect/ puis indiquer ici son chemin et ses dimensions réelles.

export const CAPTURES_CONNECT = {
  // Écran d'accueil complet, repris en petit dans le haut de page
  tableauDeBord: { src: '/images/connect/tableau-de-bord.webp', largeur: 2000, hauteur: 1088 },
  // Vues rapprochées, au format 4/3
  parcours: { src: '/images/connect/parcours.webp', largeur: 784, hauteur: 588 },
  taches: { src: '/images/connect/taches.webp', largeur: 860, hauteur: 645 },
  coach: { src: '/images/connect/coach.webp', largeur: 560, hauteur: 420 },
  // Capture de téléphone (environ 1170 × 2532 px). Le téléphone ne s'affiche
  // que lorsqu'elle est renseignée.
  mobile: null,
}
