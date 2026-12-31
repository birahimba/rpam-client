import Link from 'next/link'
import BlogCadre from '../blog/BlogCadre'
import AppelBlog from '../blog/AppelBlog'
import Appareils from '../home/Appareils'
import CarteAccompagnement from '../home/CarteAccompagnement'
import Texte from '../blog/Texte'
import { insecables } from '../blog/outils'
import { Anneau, Icone } from '../home/brand'
import { ACCOMPAGNEMENTS } from '../../lib/accompagnements'
import styles from '../home/home.module.css'
import blog from '../blog/blog.module.css'
import guide from '../guide/guide.module.css'
import css from './accompagnement.module.css'

// Les questions que se pose un visiteur, dans l'ordre. Les ancres évitent les
// rubriques de l'accueil que la barre de navigation surveille.
const RUBRIQUES = [
  { id: 'pour-vous', label: 'Est-ce pour vous ?' },
  { id: 'deroulement', label: 'Comment ça se passe' },
  { id: 'resultats', label: 'Ce que vous obtenez' },
  { id: 'formats', label: 'Les formats' },
  { id: 'questions', label: 'Vos questions' },
]

const apparition = (rang, pas = 80) => ({ 'data-reveal': '', style: { '--delai': `${rang * pas}ms` } })

/** Lien interne, ancre ou adresse externe : seul le premier passe par le routeur. */
function Lien({ href, children, ...props }) {
  if (href.startsWith('/')) return <Link href={href} {...props}>{children}</Link>
  return <a href={href} {...props}>{children}</a>
}

function Titre({ id, surtitre, titre, children }) {
  return (
    <div className={css.titre}>
      <p className={styles.surtitre}>{insecables(surtitre)}</p>
      <h2 id={id} className={styles.titreMoyen}>{insecables(titre)}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

export default function PageAccompagnement({
  nom, format, titre, accroche, principale, secondaire, bref,
  pourVous, etapes, enLigne, resultats, formats, faqs, ressources, appel,
}) {
  const offre = ACCOMPAGNEMENTS.find((a) => a.nom === nom)
  const autres = ACCOMPAGNEMENTS.filter((a) => a.nom !== nom)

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
                  Accompagnement RPAM · {nom}
                </p>
                <h1 className={guide.titre}>{insecables(titre)}</h1>
                <p className={styles.chapo}>{insecables(accroche)}</p>
                <div className={styles.heroBoutons}>
                  <Lien href={principale.href} className={`${styles.boutonAmbre} ${styles.ombreAmbre}`}>
                    {principale.label} <Icone nom="fleche" epaisseur={2.2} />
                  </Lien>
                  <Lien href={secondaire.href} className={styles.boutonClair}>{secondaire.label}</Lien>
                </div>
              </div>

              <aside aria-label="En bref" className={`${css.bref} ${styles[offre.ton]}`}>
                <div className={css.brefTete}>
                  <Anneau width="62" height="62" couleurs={offre.arcs} />
                  <span>
                    <strong>En bref</strong>
                    <em>{format}</em>
                  </span>
                </div>
                <dl>
                  {bref.map((ligne) => (
                    <div key={ligne.libelle}>
                      <dt>{ligne.libelle}</dt>
                      <dd>{insecables(ligne.texte)}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>

            <nav aria-label="Sur cette page" className={css.rubriques}>
              {RUBRIQUES.map((r) => <a key={r.id} href={`#${r.id}`}>{insecables(r.label)}</a>)}
            </nav>
          </div>
        </header>

        <section id="pour-vous" aria-labelledby="pour-vous-titre" className={guide.section}>
          <div className={`${blog.large} ${guide.pile}`}>
            <Titre id="pour-vous-titre" surtitre="Est-ce pour vous ?" titre="Vous vous reconnaissez ?">
              <strong>{insecables(pourVous.titre)}.</strong> {insecables(pourVous.intro)}
            </Titre>
            <ul className={css.situations}>
              {pourVous.situations.map((s, i) => (
                <li key={s.titre} {...apparition(i % 2)}>
                  <span className={guide.pictogramme} aria-hidden="true"><i className={s.icone} /></span>
                  <div>
                    <h3>{insecables(s.titre)}</h3>
                    <ul>
                      {s.points.map((p) => <li key={p}><Texte>{p}</Texte></li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="deroulement" aria-labelledby="deroulement-titre" className={`${guide.section} ${guide.brume}`}>
          <div className={`${blog.large} ${guide.deux}`}>
            <div className={guide.deuxTitre}>
              <p className={styles.surtitre}>Notre méthode</p>
              <h2 id="deroulement-titre" className={styles.titreMoyen}>Comment ça se passe</h2>
              <p>{etapes.length} étapes, dans l’ordre, avec votre coach.</p>
              <Lien href={principale.href} className={`${styles.lienFleche} ${css.suite}`}>
                {principale.label} <Icone nom="fleche" taille={16} epaisseur={2.2} />
              </Lien>
            </div>
            <ol className={css.etapes}>
              {etapes.map((etape, i) => (
                <li key={etape.titre} {...apparition(i, 60)}>
                  <span className={css.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{insecables(etape.titre)}</h3>
                    <ul>
                      {etape.points.map((p) => <li key={p}><Texte>{p}</Texte></li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Seulement pour un accompagnement suivi sur RPAM Connect. */}
        {enLigne && (
          <section aria-labelledby="en-ligne-titre" className={guide.section}>
            <div className={`${blog.large} ${css.enLigne}`}>
              <div className={css.titre}>
                <p className={styles.surtitre}>RPAM Connect</p>
                <h2 id="en-ligne-titre" className={styles.titreMoyen}>{insecables(enLigne.titre)}</h2>
                <p>{insecables(enLigne.texte)}</p>
              </div>
              <Appareils {...enLigne.captures} className={css.enLigneEcrans} {...apparition(1)} />
            </div>
          </section>
        )}

        <section id="resultats" aria-labelledby="resultats-titre" className={css.resultats}>
          <Anneau r={40} epaisseur={1.4} trait="76 175" couleurs={{ cyan: '#12c5d6', ambre: '#ecab23' }} className={css.resultatsAnneau} />
          <div className={`${blog.large} ${css.resultatsGrille}`}>
            <div className={css.titre}>
              <p className={styles.surtitreAmbre}>Ce que vous obtenez</p>
              <h2 id="resultats-titre" className={styles.titreMoyen}>À la fin de l’accompagnement</h2>
            </div>
            <ul>
              {resultats.map((r, i) => (
                <li key={r} {...apparition(i, 70)}>
                  <span aria-hidden="true"><Icone nom="coche" taille={17} epaisseur={2.6} /></span>
                  {insecables(r)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="formats" aria-labelledby="formats-titre" className={guide.section}>
          <div className={`${blog.large} ${guide.pile}`}>
            <Titre id="formats-titre" surtitre="Sous quelle forme ?" titre="Les formats disponibles" />
            <ul className={css.formats}>
              {formats.map((f, i) => (
                <li key={f.titre} {...apparition(i)}>
                  <span className={guide.pictogramme} aria-hidden="true"><i className={f.icone} /></span>
                  <h3>{insecables(f.titre)}</h3>
                  <p>{insecables(f.texte)}</p>
                  <em>{f.etiquette}</em>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-titre" className={`${guide.section} ${guide.brume}`}>
          <div className={`${blog.large} ${styles.questions}`}>
            <div className={styles.questionsTexte}>
              <p className={styles.surtitre}>Vos questions</p>
              <h2 id="questions-titre" className={styles.titreMoyen}>Questions fréquentes</h2>
              <p>Une autre question ? Écrivez-nous à <a href="mailto:contact@rpam.fr">contact@rpam.fr</a>.</p>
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

        <section aria-labelledby="loin-titre" className={guide.section}>
          <div className={`${blog.large} ${guide.pile}`}>
            <Titre id="loin-titre" surtitre="Ressources" titre="Pour aller plus loin">{insecables(ressources.intro)}</Titre>
            <div className={css.lectures}>
              {ressources.cartes.map((c) => (
                <Link key={c.href} href={c.href} className={css.lecture}>
                  <span className={guide.pictogramme} aria-hidden="true"><i className={c.icone} /></span>
                  <span>
                    <small>{c.etiquette}</small>
                    <strong>{insecables(c.titre)}</strong>
                    <span>{insecables(c.texte)}</span>
                    <span className={blog.lire}>{c.action} <Icone nom="fleche" taille={16} epaisseur={2.2} /></span>
                  </span>
                </Link>
              ))}
            </div>
            <p className={css.autresLiens}>
              {ressources.liens.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </p>
          </div>
        </section>

        <section aria-labelledby="autres-titre" className={`${guide.section} ${guide.brume}`}>
          <div className={`${blog.large} ${guide.pile}`}>
            <Titre id="autres-titre" surtitre="Nos accompagnements" titre="Les deux autres accompagnements" />
            <div className={`${styles.cartes} ${css.autres}`}>
              {autres.map((a, i) => <CarteAccompagnement key={a.nom} offre={a} {...apparition(i, 110)} />)}
            </div>
          </div>
        </section>
      </div>

      {/* Les liens vers les autres accompagnements sont déjà juste au-dessus. */}
      <AppelBlog {...appel} avecLiens={false} />
    </BlogCadre>
  )
}
