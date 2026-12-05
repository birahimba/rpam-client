// Origine canonique du site. Point unique : toute URL absolue émise dans les
// métadonnées, le sitemap ou les données structurées en dérive.
export const SITE_URL = 'https://www.rpam.fr'

/** Adresse absolue d'une image : les couvertures de rpam-connect le sont déjà. */
export function urlAbsolue(chemin) {
  return /^https?:\/\//i.test(chemin) ? chemin : `${SITE_URL}${chemin}`
}
