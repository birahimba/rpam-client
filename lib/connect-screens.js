// Captures d'écran de RPAM Connect, affichées sur l'accueil et la page JobGetting.
//
// Elles viennent de l'espace client réel, rempli avec une cliente fictive : ne
// jamais publier la capture d'un vrai compte.
//
// Pour remplacer ou ajouter une capture : déposer l'image dans
// public/images/connect/ puis indiquer ici son chemin et ses dimensions réelles.
// Changer le nom du fichier avec l'image : les navigateurs gardent l'ancienne en cache.

export const CAPTURES_CONNECT = {
  // Écrans complets, sur ordinateur
  accueil: { src: '/images/connect/accueil.webp', largeur: 2000, hauteur: 1250 },
  offres: { src: '/images/connect/mes-offres.webp', largeur: 2000, hauteur: 1250 },
  // Écrans de téléphone, sans la barre du système (le cadre lui laisse sa place)
  coachTelephone: { src: '/images/connect/compte-rendu-telephone.webp', largeur: 780, hauteur: 1560 },
  parcoursTelephone: { src: '/images/connect/mon-parcours-telephone.webp', largeur: 780, hauteur: 1560 },
  // Carte « À faire maintenant », en petit dans le haut de page
  aFaire: { src: '/images/connect/a-faire-maintenant.webp', largeur: 1098, hauteur: 666 },
  // Vues rapprochées, au format 4/3
  parcours: { src: '/images/connect/mon-parcours.webp', largeur: 1200, hauteur: 900 },
  coach: { src: '/images/connect/compte-rendu.webp', largeur: 1200, hauteur: 900 },
  ressources: { src: '/images/connect/mon-fil.webp', largeur: 1200, hauteur: 900 },
}
