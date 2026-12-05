import { useEffect, useRef, useState } from 'react'
import { Icone } from './brand'
import { defilerVers, noterAncre } from './defilement'

/** Flèche de retour en haut, cerclée de la progression de lecture. */
export default function RetourHaut({ styles }) {
  const bouton = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let image = 0
    const mesurer = () => {
      image = 0
      const course = document.documentElement.scrollHeight - window.innerHeight
      setVisible(window.scrollY > window.innerHeight * 0.8)
      // Écrit directement dans le style : inutile de redessiner à chaque pixel.
      bouton.current?.style.setProperty('--progres', course > 0 ? Math.min(1, window.scrollY / course).toFixed(3) : '0')
    }
    const planifier = () => { image ||= requestAnimationFrame(mesurer) }

    mesurer()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
    }
  }, [])

  function remonter() {
    noterAncre('')
    defilerVers(() => 0, { surArrivee: () => document.getElementById('contenu')?.focus({ preventScroll: true }) })
  }

  return (
    <button
      ref={bouton}
      type="button"
      className={styles.retourHaut}
      data-visible={visible ? '' : undefined}
      onClick={remonter}
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
    >
      <svg viewBox="0 0 52 52" aria-hidden="true" className={styles.retourAnneau}>
        <circle cx="26" cy="26" r="23" />
        <circle cx="26" cy="26" r="23" />
      </svg>
      <Icone nom="haut" taille={20} epaisseur={2.4} className={styles.retourFleche} />
    </button>
  )
}
