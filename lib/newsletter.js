// Point d'envoi unique des inscriptions (newsletter, liste d'attente RPAM Connect).
// Formspree attend un identifiant de formulaire après /f/ : une adresse email à
// cette place renvoie une erreur et l'inscription est perdue.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojpjpwq'

/**
 * Envoie une inscription à Formspree.
 * `source` indique d'où vient l'inscription, pour la retrouver dans Formspree.
 * Retourne true si l'inscription est enregistrée, false sinon.
 */
export async function subscribeEmail(email, source) {
  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, source }),
    })
    return response.ok
  } catch {
    return false
  }
}
