import Link from 'next/link'
import { Anneau, Icone } from './brand'
import styles from './home.module.css'

/** Carte d'un accompagnement (voir lib/accompagnements.js). */
export default function CarteAccompagnement({ offre: a, ...attributs }) {
  return (
    <article className={`${styles.carte} ${styles[a.ton]}`} {...attributs}>
      <div className={styles.carteVisuel}>
        <span className={styles.carteFormat}>{a.format}</span>
        <Anneau width="150" height="150" couleurs={a.arcs} />
      </div>
      <div className={styles.carteCorps}>
        <span className={styles.carteNom}>
          {a.nom}
          {a.disponible && <em className={styles.etiquetteVerte}>Disponible</em>}
        </span>
        <h3>{a.titre}</h3>
        <p>{a.texte}</p>
        <ul>
          {a.points.map((point) => (
            <li key={point}><Icone nom="coche" epaisseur={2.2} /> {point}</li>
          ))}
        </ul>
        <div className={styles.carteActions}>
          <Link href={a.action.href} className={styles.carteAction}>
            {a.action.label} <Icone nom="fleche" taille={16} epaisseur={2.2} />
          </Link>
          {a.plus && <Link href={a.plus.href} className={styles.carteSecondaire}>{a.plus.label}</Link>}
        </div>
      </div>
    </article>
  )
}
