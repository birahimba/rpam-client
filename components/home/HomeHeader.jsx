import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Logo, Icone } from './brand'
import { DEBUT, FIN } from './defilement'

// Dans l'ordre des sections de la page, pour que le repère avance avec elle.
const LIENS = [
  { href: '#rpam', label: 'Qui sommes-nous' },
  { href: '#accompagnements', label: 'Accompagnements' },
  { href: '#methode', label: 'Notre méthode' },
  { href: '#connect', label: 'RPAM Connect' },
  { href: '/blogs', label: 'Blog' },
]

/** Les ancres restent de simples liens : le routeur Next rechargerait la page. */
function Lien({ href, children, ...props }) {
  if (href.startsWith('#')) return <a href={href} {...props}>{children}</a>
  return <Link href={href} {...props}>{children}</Link>
}

/**
 * Suit le défilement : la barre reste-t-elle accrochée en haut, et quelle
 * section est à l'écran ?
 */
function useSuivi(zone) {
  const [flottant, setFlottant] = useState(false)
  const [actif, setActif] = useState(null)

  useEffect(() => {
    let image = 0
    let verrou = false

    const mesurer = () => {
      image = 0
      const element = zone.current
      if (!element) return
      const marge = parseFloat(getComputedStyle(element).paddingTop)
      setFlottant(element.getBoundingClientRect().top + marge <= 12)
      // Pendant un trajet déclenché par un clic, le repère vise déjà l'arrivée.
      if (verrou) return
      const repere = window.innerHeight * 0.4
      const courant = LIENS.find(({ href }) => {
        if (!href.startsWith('#')) return false
        const cadre = document.getElementById(href.slice(1))?.getBoundingClientRect()
        return cadre && cadre.top <= repere && cadre.bottom > repere
      })
      setActif(courant?.href ?? null)
    }
    const planifier = () => { image ||= requestAnimationFrame(mesurer) }
    const depart = (e) => {
      verrou = true
      setActif(e.detail.id ? `#${e.detail.id}` : null)
    }
    const arrivee = () => { verrou = false; planifier() }

    mesurer()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    window.addEventListener(DEBUT, depart)
    window.addEventListener(FIN, arrivee)
    return () => {
      cancelAnimationFrame(image)
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
      window.removeEventListener(DEBUT, depart)
      window.removeEventListener(FIN, arrivee)
    }
  }, [zone])

  return { flottant, actif }
}

/** Place le repère qui glisse sous le lien visé. */
function useRepere(liste, cible) {
  const [place, setPlace] = useState(null)

  useEffect(() => {
    const placer = () => {
      const lien = cible && liste.current?.querySelector(`[href="${cible}"]`)
      // Sans cible, le repère s'efface là où il est.
      setPlace((avant) => (lien ? { x: lien.offsetLeft, largeur: lien.offsetWidth, visible: true } : avant && { ...avant, visible: false }))
    }
    placer()
    document.fonts?.ready.then(placer)
    window.addEventListener('resize', placer)
    return () => window.removeEventListener('resize', placer)
  }, [liste, cible])

  return place
}

export function Annonce({ styles }) {
  return (
    <div className={styles.annonce}>
      <a href="https://connect.rpam.fr/" className={styles.annonceLien}>
        <span className={styles.etiquetteAmbre}>Nouveau</span>
        <span className={styles.siLarge}>RPAM Connect, notre plateforme d’accompagnement en ligne, est ouverte à tous.</span>
        <span className={styles.siEtroit}>RPAM Connect est ouvert à tous</span>
        <strong className={styles.siLarge}>Découvrir RPAM Connect</strong>
        <Icone nom="fleche" taille={15} epaisseur={2.2} />
      </a>
    </div>
  )
}

/** `base` précède les ancres : vide sur l'accueil, « / » depuis les autres pages. */
export default function HomeHeader({ styles, base = '' }) {
  const [ouvert, setOuvert] = useState(false)
  const [survol, setSurvol] = useState(null)
  const zone = useRef(null)
  const liste = useRef(null)
  const { flottant, actif } = useSuivi(zone)
  const repere = useRepere(liste, survol ?? actif)
  const fermer = () => setOuvert(false)
  const liens = LIENS.map((lien) => (lien.href.startsWith('#') ? { ...lien, href: base + lien.href } : lien))

  useEffect(() => {
    if (!ouvert) return undefined
    const surTouche = (e) => { if (e.key === 'Escape') setOuvert(false) }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [ouvert])

  return (
    <div ref={zone} className={styles.navZone} data-flottant={flottant ? '' : undefined}>
      <nav aria-label="Navigation principale" className={styles.nav}>
        <Link href="/" className={styles.navLogo} aria-label="RPAM, accueil">
          <Logo styles={styles} />
        </Link>

        <div ref={liste} className={styles.navLiens} onMouseLeave={() => setSurvol(null)}>
          <i
            aria-hidden="true"
            className={styles.repere}
            data-visible={repere?.visible ? '' : undefined}
            style={repere ? { translate: `${repere.x}px 0`, width: repere.largeur } : undefined}
          />
          {liens.map((lien) => (
            <Lien
              key={lien.href}
              href={lien.href}
              className={styles.navLien}
              aria-current={actif === lien.href ? 'location' : undefined}
              onMouseEnter={() => setSurvol(lien.href)}
              onFocus={() => setSurvol(lien.href)}
              onBlur={() => setSurvol(null)}
              onClick={() => { if (lien.href.startsWith('#')) setSurvol(null) }}
            >
              {lien.label}
            </Lien>
          ))}
        </div>

        <div className={styles.navActions}>
          <a href="https://connect.rpam.fr/login" className={styles.navConnexion}>Se connecter</a>
          <Link href="/booking" className={styles.navBouton}>
            Nous parler
            <Icone nom="fleche" taille={15} epaisseur={2.2} />
          </Link>
          <a href="https://connect.rpam.fr/login" className={styles.navRond} aria-label="Se connecter à RPAM Connect">
            <Icone nom="compte" taille={19} epaisseur={1.8} />
          </a>
          <button
            type="button"
            className={styles.navMenu}
            onClick={() => setOuvert((v) => !v)}
            aria-expanded={ouvert}
            aria-controls="menu-accueil"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            <Icone nom={ouvert ? 'fermer' : 'menu'} taille={20} />
          </button>
        </div>
      </nav>

      <div id="menu-accueil" className={styles.menuPanneau} hidden={!ouvert}>
        {liens.map((lien) => (
          <Lien
            key={lien.href}
            href={lien.href}
            onClick={fermer}
            className={styles.menuLien}
            aria-current={actif === lien.href ? 'location' : undefined}
          >
            {lien.label}
          </Lien>
        ))}
        <Link href="/news" onClick={fermer} className={styles.menuLien}>Actualités</Link>
        <a href="https://connect.rpam.fr/login" className={styles.menuLien}>Se connecter</a>
        <Link href="/booking" onClick={fermer} className={styles.boutonSombre}>
          Réserver un appel
        </Link>
      </div>
    </div>
  )
}
