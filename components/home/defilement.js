import { useEffect } from 'react'

// Défilement animé de la page d'accueil : clics sur la navigation, ancres
// internes et retour en haut.

export const DEBUT = 'rpam:defilement'
export const FIN = 'rpam:defilement-fin'

const adoucir = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

let annulerEnCours = null

/**
 * Fait glisser la page jusqu'à `destination()`. La position est recalculée à
 * chaque image, au cas où la mise en page bouge pendant le trajet. Le visiteur
 * reprend la main dès qu'il touche la molette, l'écran ou le clavier.
 */
export function defilerVers(destination, { id = null, surArrivee } = {}) {
  annulerEnCours?.()

  const borner = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight))
  const aller = (y) => window.scrollTo({ top: y, behavior: 'instant' })
  const depart = window.scrollY
  const distance = borner(destination()) - depart

  window.dispatchEvent(new CustomEvent(DEBUT, { detail: { id } }))

  const terminer = (arrive) => {
    annulerEnCours = null
    window.dispatchEvent(new CustomEvent(FIN))
    if (arrive) surArrivee?.()
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distance) < 2) {
    aller(borner(destination()))
    terminer(true)
    return
  }

  const duree = Math.min(1100, 480 + Math.abs(distance) * 0.12)
  const gestes = ['wheel', 'touchstart', 'keydown', 'mousedown']
  let image = 0
  let debut = null

  const nettoyer = () => {
    cancelAnimationFrame(image)
    gestes.forEach((g) => window.removeEventListener(g, interrompre))
  }
  function interrompre() {
    nettoyer()
    terminer(false)
  }
  const avancer = (instant) => {
    debut ??= instant
    const t = Math.min(1, (instant - debut) / duree)
    aller(depart + (borner(destination()) - depart) * adoucir(t))
    if (t < 1) {
      image = requestAnimationFrame(avancer)
      return
    }
    nettoyer()
    terminer(true)
  }

  annulerEnCours = interrompre
  gestes.forEach((g) => window.addEventListener(g, interrompre, { passive: true }))
  image = requestAnimationFrame(avancer)
}

/** Remplace l'ancre de l'adresse sans recharger la page ni perturber le routeur. */
export function noterAncre(ancre) {
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${ancre}`)
}

/** Signale l'arrivée sur une section : son contenu remonte et un liseré la balaie. */
function saluer(section) {
  section.removeAttribute('data-arrivee')
  void section.offsetWidth
  section.setAttribute('data-arrivee', '')
  window.setTimeout(() => section.removeAttribute('data-arrivee'), 1300)
  section.setAttribute('tabindex', '-1')
  section.focus({ preventScroll: true })
}

export function allerASection(id) {
  const section = document.getElementById(id)
  if (!section) return false
  // Sur téléphone, on s'arrête un peu avant pour dégager la barre flottante.
  const marge = () => (window.innerWidth <= 760 ? 14 : 0)
  noterAncre(`#${id}`)
  defilerVers(() => section.getBoundingClientRect().top + window.scrollY - marge(), {
    id,
    surArrivee: () => saluer(section),
  })
  return true
}

/** Prend en charge tous les liens internes (`#section`) placés sous `racine`. */
export function useAncres(racine) {
  useEffect(() => {
    const element = racine.current
    if (!element) return undefined

    const surClic = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const lien = e.target.closest('a[href]')
      const href = lien?.getAttribute('href')
      if (!href) return
      if (href === '/' && window.location.pathname === '/') {
        e.preventDefault()
        noterAncre('')
        defilerVers(() => 0)
      } else if (href.startsWith('#') && href.length > 1 && allerASection(href.slice(1))) {
        e.preventDefault()
      }
    }

    element.addEventListener('click', surClic)
    return () => element.removeEventListener('click', surClic)
  }, [racine])
}
