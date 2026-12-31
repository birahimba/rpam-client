import Link from 'next/link'
import BlogCadre from '../blog/BlogCadre'
import CarteArticle from '../blog/CarteArticle'
import AppelBlog from '../blog/AppelBlog'
import Texte from '../blog/Texte'
import CartesGuides from './CartesGuides'
import { insecables } from '../blog/outils'
import { Anneau, Ponctuation, Icone } from '../home/brand'
import styles from '../home/home.module.css'
import blog from '../blog/blog.module.css'
import guide from './guide.module.css'

const apparition = (rang, pas = 90) => ({ 'data-reveal': '', style: { '--delai': `${rang * pas}ms` } })

/** Le titre, dont le dernier mot reste solidaire de l'anneau qui le ponctue. */
function Titre({ texte, arc }) {
  const mots = insecables(texte).split(' ')
  const dernier = mots.pop()
  return (
    <h1 className={guide.titre}>
      {mots.join(' ')}{' '}
      <span className={styles.insecable}>
        {dernier}
        <Ponctuation arc={arc} className={styles.ponctuation} />
      </span>
    </h1>
  )
}

function Entete({ id, surtitre, titre, texte }) {
  return (
    <div className={styles.entete}>
      <div className={styles.enteteTitre}>
        <p className={styles.surtitre}>{surtitre}</p>
        <h2 id={id} className={styles.titreMoyen}>{insecables(titre)}</h2>
      </div>
      {texte && <p className={styles.enteteTexte}>{insecables(texte)}</p>}
    </div>
  )
}

/** Une rubrique en cartes : pictogramme, titre et court texte. */
function Blocs({ id, className, blocs, ...entete }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={className}>
      <div className={`${blog.large} ${guide.pile}`}>
        <Entete id={`${id}-titre`} {...entete} />
        <ul className={guide.blocs} data-nombre={blocs.length}>
          {blocs.map((bloc, i) => (
            <li key={bloc.title} {...apparition(i)}>
              <span className={guide.pictogramme} aria-hidden="true"><i className={`fas ${bloc.icon}`} /></span>
              <h3>{insecables(bloc.title)}</h3>
              <p><Texte>{bloc.text}</Texte></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/**
 * Gabarit commun aux guides. Chaque page fournit ses textes ; les ancres des
 * sections évitent « methode », « connect » et les autres rubriques de l'accueil,
 * que la barre de navigation surveille. `pratique` (en tête) et `cibles` (après les
 * points) sont facultatives.
 */
export default function PageGuide({
  adresse, rubrique, icone, arc, titre, chapo, action, service, chiffres,
  pratique, comprendre, etapes, points, cibles, articles = [], services, faqTitre, faqs, appel,
}) {
  const plan = [
    ...(pratique ? [{ id: 'pratique', texte: pratique.titre }] : []),
    { id: 'comprendre', texte: comprendre.titre },
    { id: 'etapes', texte: etapes.titre },
    { id: 'points', texte: points.titre },
    ...(cibles ? [{ id: 'cibles', texte: cibles.titre }] : []),
    { id: 'ressources', texte: 'Articles pour aller plus loin' },
    { id: 'questions', texte: 'Questions fréquentes' },
  ]
  // Un fond sur deux : la rubrique « pratique », en tête, décale l'alternance des suivantes.
  const impaire = pratique ? `${guide.section} ${guide.brume}` : guide.section
  const paire = pratique ? guide.section : `${guide.section} ${guide.brume}`
  const sansTexte = points.liste.every((point) => !point.texte)

  return (
    <BlogCadre>
      <div className={guide.page}>
        <header className={guide.accroche}>
          <div className={styles.heroGrille} aria-hidden="true" />
          <div className={`${blog.large} ${guide.accrocheInterieur}`}>
            <div className={guide.accrocheHaut}>
              <div className={guide.accrocheTexte}>
                <p className={styles.signature}>
                  <span className={styles.points} aria-hidden="true"><i /><i /><i /></span>
                  Guide RPAM · {rubrique}
                </p>
                <Titre texte={titre} arc={arc} />
                <p className={styles.chapo}>{insecables(chapo)}</p>
                <div className={styles.heroBoutons}>
                  <Link href="/booking" className={`${styles.boutonAmbre} ${styles.ombreAmbre}`}>
                    {action} <Icone nom="fleche" epaisseur={2.2} />
                  </Link>
                  <Link href={service.href} className={styles.boutonClair}>{service.label}</Link>
                </div>
              </div>

              <nav aria-label="Dans ce guide" className={guide.plan}>
                <div className={guide.planTete}>
                  <span className={guide.embleme} aria-hidden="true">
                    <Anneau width="66" height="66" epaisseur={11} />
                    <i className={icone} />
                  </span>
                  <span>Dans ce guide</span>
                </div>
                <ol>
                  {plan.map((entree, i) => (
                    <li key={entree.id}>
                      <a href={`#${entree.id}`}>
                        <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                        {insecables(entree.texte)}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <ul className={guide.chiffres}>
              {chiffres.map((chiffre) => (
                <li key={chiffre.label}>
                  <strong>{chiffre.value}</strong>
                  <span>{insecables(chiffre.label)}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {pratique && <Blocs id="pratique" className={guide.section} {...pratique} />}

        <Blocs id="comprendre" className={impaire} {...comprendre} />

        <section id="etapes" aria-labelledby="etapes-titre" className={paire}>
          <div className={`${blog.large} ${guide.deux}`}>
            <div className={guide.deuxTitre}>
              <p className={styles.surtitre}>{etapes.surtitre}</p>
              <h2 id="etapes-titre" className={styles.titreMoyen}>{insecables(etapes.titre)}</h2>
              <p>{insecables(etapes.texte)}</p>
            </div>
            <ol className={guide.etapes}>
              {etapes.liste.map((etape, i) => (
                <li key={etape.title} {...apparition(i, 70)}>
                  <span className={guide.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{insecables(etape.title)}</h3>
                    <p><Texte>{etape.desc}</Texte></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="points" aria-labelledby="points-titre" className={impaire}>
          <div className={`${blog.large} ${guide.pile}`}>
            <Entete id="points-titre" {...points} />
            <ul className={sansTexte ? guide.tuiles : guide.points}>
              {points.liste.map((point, i) => (
                <li key={point.titre} className={points.alerte ? guide.alerte : undefined} {...apparition(i % 2)}>
                  <span className={guide.pictogramme} aria-hidden="true"><i className={`fas ${point.icon}`} /></span>
                  <div>
                    <h3>{insecables(point.titre)}</h3>
                    {point.texte && <p><Texte>{point.texte}</Texte></p>}
                  </div>
                </li>
              ))}
            </ul>
            {points.conclusion && <p className={guide.conclusion}>{insecables(points.conclusion)}</p>}
          </div>
        </section>

        {cibles && <Blocs id="cibles" className={guide.section} {...cibles} />}

        <section id="ressources" aria-labelledby="ressources-titre" className={`${guide.section} ${guide.brume}`}>
          <div className={`${blog.large} ${guide.pile}`}>
            <div className={styles.entete}>
              <h2 id="ressources-titre" className={styles.titreMoyen}>Articles pour aller plus loin</h2>
              <Link href="/blogs" className={styles.lienFleche}>Voir tous les articles du blog <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
            </div>
            <div className={guide.articles}>
              {articles.map((article, i) => <CarteArticle key={article.slug} article={article} niveau="h3" delai={i * 110} />)}
            </div>
            <h2 className={guide.sousTitre}>Nos services</h2>
            <div className={guide.services}>
              {services.map((s) => (
                <Link key={s.href} href={s.href} className={s.href === '/booking' ? guide.consultation : guide.service}>
                  <span className={guide.pictogramme} aria-hidden="true"><i className={`fas ${s.icon}`} /></span>
                  <span>
                    <strong>{s.titre}</strong>
                    <small>{insecables(s.texte)}</small>
                  </span>
                  <Icone nom="fleche" taille={17} epaisseur={2.2} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-titre" className={guide.section}>
          <div className={`${blog.large} ${styles.questions}`}>
            <div className={styles.questionsTexte}>
              <p className={styles.surtitre}>Questions fréquentes</p>
              <h2 id="questions-titre" className={styles.titreMoyen}>{insecables(faqTitre)}</h2>
            </div>
            <div className={styles.questionsListe}>
              {faqs.map((faq, i) => (
                <details key={faq.q} open={i === 0}>
                  <summary>{insecables(faq.q)}<Icone nom="plus" taille={20} className={styles.plus} /></summary>
                  <p>{insecables(faq.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <CartesGuides titre="Nos autres guides" sauf={adresse} className={blog.blocFin} />
      </div>

      <AppelBlog {...appel} />
    </BlogCadre>
  )
}
