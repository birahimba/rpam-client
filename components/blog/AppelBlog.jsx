import Link from 'next/link'
import { Anneau, Icone, COULEURS } from '../home/brand'
import styles from '../home/home.module.css'

const SERVICES = [
  { href: '/guidance', label: 'Guidance : orientation professionnelle' },
  { href: '/up-training', label: 'Up Training : développement de compétences' },
  { href: '/job-getting', label: 'JobGetting : recherche d’emploi' },
]

/** Appel final, repris de l'accueil, après la lecture. */
export default function AppelBlog({ titre, accent, texte, connectDabord = false, avecLiens = true }) {
  return (
    <section aria-labelledby="appel-titre" className={styles.final}>
      <Anneau couleurs={{ ...COULEURS, sarcelle: '#1f7d7a' }} className={styles.finalAnneau} />
      <div className={styles.contenu}>
        <div className={styles.finalTexte}>
          <h2 id="appel-titre">{titre} <span>{accent}</span></h2>
          <p>{texte}</p>
          <div className={styles.heroBoutons}>
            {connectDabord ? (
              <>
                <a href="https://connect.rpam.fr/register" className={styles.boutonAmbre}>
                  Commencer sur RPAM Connect <Icone nom="fleche" epaisseur={2.2} />
                </a>
                <Link href="/booking" className={styles.boutonContour}><Icone nom="agenda" epaisseur={1.9} /> Réserver un appel</Link>
              </>
            ) : (
              <>
                <Link href="/booking" className={styles.boutonAmbre}>
                  <Icone nom="agenda" epaisseur={1.9} /> Réserver une consultation gratuite
                </Link>
                <a href="https://connect.rpam.fr/register" className={styles.boutonContour}>
                  Faire mon diagnostic en ligne <Icone nom="fleche" epaisseur={2.2} />
                </a>
              </>
            )}
          </div>
          {avecLiens && (
            <p className={styles.coordonnees}>
              {SERVICES.map((s) => <Link key={s.href} href={s.href}>{s.label}</Link>)}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
