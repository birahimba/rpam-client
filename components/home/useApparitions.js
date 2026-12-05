import { useEffect, useRef } from 'react'

/**
 * Fait apparaître au défilement les éléments marqués `data-reveal`.
 *
 * La page reste entièrement visible sans JavaScript et quand le visiteur
 * demande moins d'animations : rien n'est masqué tant que `data-apparitions` n'est
 * pas posé sur la racine. Ce qui est déjà à l'écran n'est pas rejoué.
 */
export default function useApparitions() {
  const ref = useRef(null)

  useEffect(() => {
    const racine = ref.current
    if (!racine || !('IntersectionObserver' in window)) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (!entree.isIntersecting) return
          entree.target.setAttribute('data-vu', '')
          observateur.unobserve(entree.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    racine.querySelectorAll('[data-reveal]').forEach((cible) => {
      if (cible.getBoundingClientRect().top < window.innerHeight) cible.setAttribute('data-deja', '')
      else observateur.observe(cible)
    })
    racine.setAttribute('data-apparitions', '')

    return () => {
      observateur.disconnect()
      racine.removeAttribute('data-apparitions')
    }
  }, [])

  return ref
}
