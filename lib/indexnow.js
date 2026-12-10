// Notification IndexNow : prévient Bing (et les moteurs qui adhèrent au protocole) qu'une
// URL vient d'être publiée, modifiée ou supprimée, au lieu d'attendre le prochain passage
// de leur robot.
//
// Pourquoi : ChatGPT Search et Copilot s'appuient en partie sur l'index Bing ; un article
// qui y entre en minutes plutôt qu'en jours est cité plus tôt. Google n'utilise pas IndexNow
// (il lit le sitemap et la Search Console).
//
// Fonctionnement : la clé (INDEXNOW_KEY) est servie telle quelle à /indexnow-key.txt
// (pages/indexnow-key.txt.js), ce qui prouve que le site nous appartient. Sans clé
// configurée, tout est inerte : aucune requête sortante, aucune route exposée.
//
// Cette notification ne doit jamais faire échouer l'appelant : elle ne lève donc jamais.

import { SITE_URL } from './site'

const ENDPOINT_PAR_DEFAUT = 'https://api.indexnow.org/indexnow'
const DELAI_MAX_MS = 4000

export const CLE_CHEMIN = '/indexnow-key.txt'

// Spécification IndexNow : 8 à 128 caractères parmi lettres, chiffres et tirets.
const FORMAT_CLE = /^[A-Za-z0-9-]{8,128}$/

/** La clé configurée, ou null si absente ou invalide. */
export function cleIndexNow() {
  const cle = process.env.INDEXNOW_KEY
  return cle && FORMAT_CLE.test(cle) ? cle : null
}

/**
 * Notifie IndexNow des chemins donnés (ex. ['/blog/mon-article', '/blogs']).
 * Retourne 'sent', 'skipped' (non configuré ou rien à envoyer) ou 'failed'.
 */
export async function notifierIndexNow(chemins) {
  const cle = cleIndexNow()
  if (!cle || chemins.length === 0) return 'skipped'

  try {
    const reponse = await fetch(process.env.INDEXNOW_ENDPOINT || ENDPOINT_PAR_DEFAUT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: cle,
        keyLocation: `${SITE_URL}${CLE_CHEMIN}`,
        urlList: chemins.map((chemin) => `${SITE_URL}${chemin}`),
      }),
      signal: AbortSignal.timeout(DELAI_MAX_MS),
    })
    // 200 et 202 : accepté (202 = clé en cours de validation côté moteur).
    if (reponse.status === 200 || reponse.status === 202) return 'sent'
    console.error(`IndexNow : réponse HTTP ${reponse.status}`)
    return 'failed'
  } catch (error) {
    console.error(`IndexNow : notification échouée : ${error.message}`)
    return 'failed'
  }
}
