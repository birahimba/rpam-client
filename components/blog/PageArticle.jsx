import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import BlogCadre from './BlogCadre'
import CarteArticle from './CarteArticle'
import AppelBlog from './AppelBlog'
import CartesGuides from '../guide/CartesGuides'
import Couverture from './Couverture'
import { formatDate, insecables } from './outils'
import { Anneau, Icone } from '../home/brand'
import styles from '../home/home.module.css'
import blog from './blog.module.css'
import { EQUIPE } from '../../lib/equipe'
import { SITE_URL } from '../../lib/site'

const ANCRE_FAQ = 'questions-frequentes'

/**
 * Suit la lecture : remplit la barre du haut et retient le dernier titre passé
 * sous la navigation, pour le repérer dans le sommaire.
 */
function useLecture(zone, ids) {
  const barre = useRef(null)
  const [actif, setActif] = useState(null)
  const cle = ids.join('|')

  useEffect(() => {
    const titres = cle ? cle.split('|') : []
    let image = 0
    const mesurer = () => {
      image = 0
      if (!zone.current) return
      const { top, height } = zone.current.getBoundingClientRect()
      const course = height - window.innerHeight + 100
      const lu = course > 0 ? Math.min(1, Math.max(0, (100 - top) / course)) : Number(top < 100)
      barre.current?.style.setProperty('--lu', lu.toFixed(3))
      let courant = null
      for (const id of titres) {
        const titre = document.getElementById(id)
        if (titre && titre.getBoundingClientRect().top <= 140) courant = id
      }
      setActif(courant)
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
  }, [zone, cle])

  return { barre, actif }
}

function Sommaire({ entrees, actif }) {
  const [ouvert, setOuvert] = useState(false)

  return (
    <nav aria-label="Sommaire" className={blog.sommaire} data-ouvert={ouvert ? '' : undefined}>
      <button type="button" className={blog.sommaireBascule} aria-expanded={ouvert} aria-controls="sommaire-liste" onClick={() => setOuvert((v) => !v)}>
        Dans cet article <Icone nom="plus" taille={18} />
      </button>
      <span className={blog.sommaireTitre}>Dans cet article</span>
      <ol id="sommaire-liste">
        {entrees.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={actif === id ? 'location' : undefined} onClick={() => setOuvert(false)}>{insecables(text)}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Partage({ slug, titre }) {
  const [copie, setCopie] = useState(false)
  const url = `${SITE_URL}/blog/${slug}`
  const reseaux = [
    { nom: 'LinkedIn', icone: 'fa-linkedin-in', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { nom: 'Twitter', icone: 'fa-twitter', href: `https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(titre)}` },
    { nom: 'Facebook', icone: 'fa-facebook-f', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
  ]

  async function copier() {
    try {
      await navigator.clipboard.writeText(url)
      setCopie(true)
    } catch {
      window.prompt('Copiez l’adresse de l’article :', url)
    }
  }

  return (
    <div className={blog.partage}>
      <span>Partager cet article</span>
      {reseaux.map((r) => (
        <a key={r.nom} href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`Partager sur ${r.nom}`} className={blog.partageRond}>
          <i className={`fa-brands ${r.icone}`} aria-hidden="true" />
        </a>
      ))}
      <button type="button" onClick={copier} className={blog.copier}>{copie ? 'Lien copié' : 'Copier le lien'}</button>
    </div>
  )
}

/**
 * Gabarit d'un article. Le texte arrive en HTML déjà assaini (`html`, articles
 * du back-office) ou en JSX (`children`, article écrit dans le dépôt).
 */
export default function PageArticle({
  slug, titre, chapo, date, minutes, tags = [], couverture, couvertureAlt,
  sommaire = [], html, children, faqs = [], faqTitre = 'Questions fréquentes', pilier, aLire = [], appel,
}) {
  const texte = useRef(null)
  const entrees = faqs.length > 0 ? [...sommaire, { id: ANCRE_FAQ, text: 'Questions fréquentes' }] : sommaire
  const avecSommaire = entrees.length >= 3
  const { barre, actif } = useLecture(texte, entrees.map((e) => e.id))

  return (
    <BlogCadre>
      <div ref={barre} className={blog.progression} aria-hidden="true" />

      <article>
        <header className={couverture ? blog.tete : `${blog.tete} ${blog.sansImage}`}>
          <div className={styles.heroGrille} aria-hidden="true" />
          <div className={blog.teteInterieur}>
            <Link href="/blogs" className={blog.retour}>
              <Icone nom="fleche" taille={15} epaisseur={2.2} /> Retour aux articles
            </Link>
            {tags.length > 0 && (
              <div className={blog.etiquettes}>
                {tags.slice(0, 3).map((tag) => <em key={tag} className={styles.etiquetteVerte}>{tag}</em>)}
              </div>
            )}
            <h1 className={blog.titreArticle}>{insecables(titre)}</h1>
            {chapo && <p className={blog.chapoArticle}>{insecables(chapo)}</p>}
            <div className={blog.signatureArticle}>
              <span className={styles.avatars} aria-hidden="true">
                {EQUIPE.map((p) => <Image key={p.nom} src={p.photo} alt="" width={38} height={38} style={{ objectPosition: p.position }} />)}
              </span>
              <span>
                <strong>Équipe RPAM</strong>
                <span className={blog.meta}>
                  {date && <time dateTime={date}>{formatDate(date)}</time>}
                  {minutes ? ` · ${minutes} min de lecture` : ''}
                </span>
              </span>
            </div>
          </div>
        </header>

        {couverture && (
          <div className={blog.couverture}>
            <div className={blog.couvertureCadre}>
              <Couverture src={couverture} alt={couvertureAlt || titre} sizes="(max-width: 1040px) 100vw, 992px" prioritaire />
            </div>
          </div>
        )}

        <div className={avecSommaire ? blog.corps : `${blog.corps} ${blog.seul}`}>
          {avecSommaire && (
            <aside className={blog.marge}>
              <Sommaire entrees={entrees} actif={actif} />
              <div className={blog.rappel}>
                <p>Besoin d’un regard extérieur sur votre situation ?</p>
                <Link href="/booking" className={blog.rappelLien}>Réserver un appel <Icone nom="fleche" taille={15} epaisseur={2.2} /></Link>
              </div>
            </aside>
          )}

          <div className={blog.colonne}>
            <div ref={texte}>
              {html !== undefined
                ? <div className={blog.texte} dangerouslySetInnerHTML={{ __html: html }} />
                : <div className={blog.texte}>{children}</div>}
            </div>

            {faqs.length > 0 && (
              <section aria-labelledby={ANCRE_FAQ} className={blog.faq}>
                <h2 id={ANCRE_FAQ}>{insecables(faqTitre)}</h2>
                <div className={styles.questionsListe}>
                  {faqs.map((q) => (
                    <details key={q.question}>
                      <summary>{insecables(q.question)}<Icone nom="plus" taille={20} className={styles.plus} /></summary>
                      <p>{insecables(q.answer)}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {pilier && (
              <Link href={pilier.href} className={blog.pilier}>
                <Anneau width="48" height="48" couleurs={{ cyan: '#12c5d6', sarcelle: '#3fa9a3', ambre: '#ecab23' }} />
                <span>
                  <small>Guide associé</small>
                  <strong>{insecables(pilier.label)}</strong>
                </span>
                <Icone nom="fleche" taille={20} epaisseur={2.2} />
              </Link>
            )}

            <footer className={blog.fin}>
              {tags.length > 0 && (
                <ul className={blog.thematiques} aria-label="Thématiques">
                  {tags.map((tag) => <li key={tag}>#{tag}</li>)}
                </ul>
              )}
              <Partage slug={slug} titre={titre} />
              <div className={blog.equipe}>
                <span className={styles.avatarsGrands} aria-hidden="true">
                  {EQUIPE.map((p) => <Image key={p.nom} src={p.photo} alt="" width={46} height={46} style={{ objectPosition: p.position }} />)}
                </span>
                <div>
                  <strong>Équipe RPAM</strong>
                  <p>Experts en accompagnement professionnel — bilan de compétences, développement de compétences, coaching emploi. Nous aidons les actifs à trouver leur voie et atteindre leurs objectifs.</p>
                  <Link href="/about" className={styles.lienFleche}>En savoir plus <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </article>

      {aLire.length > 0 && (
        <section aria-labelledby="a-lire-titre" className={`${blog.bloc} ${blog.brume}`}>
          <div className={`${blog.large} ${blog.pile}`}>
            <div className={styles.entete}>
              <h2 id="a-lire-titre" className={styles.titreMoyen}>À lire ensuite</h2>
              <Link href="/blogs" className={styles.lienFleche}>Tous les articles <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
            </div>
            <div className={aLire.length < 3 ? blog.pileCartes : blog.grilleArticles}>
              {aLire.map((article, i) => (
                <CarteArticle key={article.slug} article={article} format={aLire.length < 3 ? 'ligne' : 'carte'} niveau="h3" delai={i * 110} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Le guide associé est déjà mis en avant à la fin du texte. */}
      <CartesGuides titre="Nos guides pour aller plus loin" sauf={pilier?.href} className={blog.blocFin} />

      <AppelBlog {...appel} />
    </BlogCadre>
  )
}
