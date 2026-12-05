import Link from 'next/link'
import Couverture from './Couverture'
import { formatDate, insecables } from './outils'
import { Icone } from '../home/brand'
import styles from '../home/home.module.css'
import blog from './blog.module.css'

const FORMATS = {
  // Dernier article, mis en avant en haut du blog.
  une: { classe: blog.une, sizes: '(max-width: 900px) 100vw, 660px' },
  carte: { classe: blog.carte, sizes: '(max-width: 760px) 100vw, 400px' },
  // Quand il y a trop peu d'articles pour remplir une grille.
  ligne: { classe: blog.ligne, sizes: '(max-width: 760px) 100vw, 420px' },
}

export default function CarteArticle({ article, format = 'carte', niveau: Titre = 'h2', delai }) {
  const { classe, sizes } = FORMATS[format]
  const alaUne = format === 'une'
  const apparition = delai === undefined ? {} : { 'data-reveal': '', style: { '--delai': `${delai}ms` } }

  return (
    <article className={blog.enveloppe} {...apparition}>
      <Link href={`/blog/${article.slug}`} className={classe}>
        <div className={blog.vignette}>
          <Couverture src={article.coverImage} alt="" sizes={sizes} prioritaire={alaUne} />
        </div>
        <div className={blog.carteTexte}>
          <div className={blog.etiquettes}>
            {alaUne && <em className={styles.etiquetteAmbre}>À la une</em>}
            {article.tags?.[0] && <em className={styles.etiquetteVerte}>{article.tags[0]}</em>}
          </div>
          <Titre className={blog.carteTitre}>{insecables(article.title)}</Titre>
          {article.excerpt && <p className={blog.resume}>{insecables(article.excerpt)}</p>}
          <div className={blog.carteBas}>
            <span className={blog.meta}>
              {formatDate(article.date)}
              {article.readTime ? ` · ${article.readTime} min de lecture` : ''}
            </span>
            <span className={blog.lire}>Lire l’article <Icone nom="fleche" taille={16} epaisseur={2.2} /></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
