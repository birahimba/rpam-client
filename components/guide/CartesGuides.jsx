import Link from 'next/link'
import { GUIDES } from './liste'
import { Anneau, Icone, COULEURS } from '../home/brand'
import styles from '../home/home.module.css'
import blog from '../blog/blog.module.css'

const ARC_ESTOMPE = '#dbe6e4'

/** Les guides en cartes ; `sauf` retire celui qu'on est en train de lire. */
export default function CartesGuides({ titre, sauf, className = '' }) {
  const guides = GUIDES.filter((guide) => guide.href !== sauf)

  return (
    <section aria-labelledby="guides-titre" className={`${blog.bloc} ${className}`}>
      <div className={`${blog.large} ${blog.pile}`}>
        <h2 id="guides-titre" className={styles.titreMoyen}>{titre}</h2>
        <ul className={blog.guides} data-nombre={guides.length}>
          {guides.map((guide, i) => (
            <li key={guide.href} data-reveal="" style={{ '--delai': `${i * 90}ms` }}>
              <Link href={guide.href} className={blog.guide}>
                <Anneau width="44" height="44" couleurs={{ cyan: ARC_ESTOMPE, sarcelle: ARC_ESTOMPE, ambre: ARC_ESTOMPE, [guide.arc]: COULEURS[guide.arc] }} />
                <h3>{guide.titre}</h3>
                <p>{guide.texte}</p>
                <span className={blog.lire}>Lire le guide <Icone nom="fleche" taille={16} epaisseur={2.2} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
