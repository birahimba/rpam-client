import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Logo, Icone } from './brand'

const LIENS = [
  { href: '#accompagnements', label: 'Accompagnements' },
  { href: '#methode', label: 'Notre méthode' },
  { href: '#connect', label: 'RPAM Connect' },
  { href: '#rpam', label: 'Qui sommes-nous' },
  { href: '/blogs', label: 'Blog' },
]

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

export default function HomeHeader({ styles }) {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)

  useEffect(() => {
    if (!ouvert) return undefined
    const surTouche = (e) => { if (e.key === 'Escape') setOuvert(false) }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [ouvert])

  return (
    <div className={styles.navZone}>
      <nav aria-label="Navigation principale" className={styles.nav}>
        <Link href="/" className={styles.navLogo} aria-label="RPAM, accueil">
          <Logo styles={styles} />
        </Link>

        <div className={styles.navLiens}>
          {LIENS.map((lien) => (
            <Link key={lien.href} href={lien.href} className={styles.navLien}>
              {lien.label}
            </Link>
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
        {LIENS.map((lien) => (
          <Link key={lien.href} href={lien.href} onClick={fermer} className={styles.menuLien}>
            {lien.label}
          </Link>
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
