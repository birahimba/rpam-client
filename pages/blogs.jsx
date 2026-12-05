import Link from 'next/link'
import { useState } from 'react'
import SEOHead from '../components/SEOHead'
import BlogCadre from '../components/blog/BlogCadre'
import CarteArticle from '../components/blog/CarteArticle'
import AppelBlog from '../components/blog/AppelBlog'
import { Anneau, Ponctuation, Icone, IconeLinkedIn, COULEURS } from '../components/home/brand'
import styles from '../components/home/home.module.css'
import blog from '../components/blog/blog.module.css'
import { fetchArticles } from '../lib/blog-api'
import { subscribeEmail } from '../lib/newsletter'

const GUIDES = [
  { href: '/reconversion-professionnelle', titre: 'Reconversion professionnelle', texte: 'Les étapes, le financement et les secteurs porteurs pour changer de cap.', arc: 'ambre' },
  { href: '/cv-ats', titre: 'Optimiser son CV (ATS)', texte: 'Passer les filtres automatiques et être lu par les recruteurs.', arc: 'cyan' },
  { href: '/formation-ia', titre: 'Se former à l’IA', texte: 'Les outils et la méthode pour s’y mettre, sans être développeur.', arc: 'sarcelle' },
  { href: '/linkedin-recruteurs', titre: 'LinkedIn et recruteurs', texte: 'Soigner son profil pour que les opportunités viennent à vous.', arc: 'ambre' },
]

function Newsletter() {
  const [email, setEmail] = useState('')
  const [statut, setStatut] = useState('idle')

  async function envoyer(e) {
    e.preventDefault()
    setStatut('loading')
    const ok = await subscribeEmail(email, 'Newsletter blog')
    setStatut(ok ? 'success' : 'error')
    if (ok) setEmail('')
  }

  return (
    <section aria-labelledby="lettre-titre" className={blog.bloc}>
      <div className={blog.large}>
        <div className={blog.lettre} data-reveal="">
          <div className={blog.lettreTexte}>
            <h2 id="lettre-titre" className={styles.titreMoyen}>Les conseils carrière, dans votre boîte mail.</h2>
            <p>Recevez nos meilleurs conseils et les actualités RPAM, une fois par mois.</p>
          </div>
          <form onSubmit={envoyer} className={blog.lettreForm}>
            <label htmlFor="blog-newsletter-email" className={styles.masque}>Votre adresse e-mail</label>
            <input
              id="blog-newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
            />
            <button type="submit" disabled={statut === 'loading'}>
              {statut === 'loading' ? 'Envoi…' : 'S’abonner'}
            </button>
            <p className={blog.lettreStatut} role="status">
              {statut === 'success' && 'Merci, votre inscription est enregistrée.'}
              {statut === 'error' && 'Une erreur s’est produite. Écrivez-nous à contact@rpam.fr.'}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export async function getStaticProps() {
  return {
    props: { articles: await fetchArticles() },
    revalidate: 300,
  }
}

export default function Blogs({ articles }) {
  const [une, ...suite] = articles
  const peu = suite.length < 3

  return (
    <BlogCadre>
      <SEOHead
        title="Blog RPAM – Articles sur l'orientation professionnelle, le coaching et le développement de compétences"
        description="Découvrez les articles du blog RPAM : conseils en orientation professionnelle, développement de compétences et coaching à la recherche d'emploi. Restez informé et inspiré."
        canonical="https://www.rpam.fr/blogs"
      />

      <div className={blog.accroche}>
        <div className={styles.heroGrille} aria-hidden="true" />
        <div className={`${blog.large} ${blog.accrocheInterieur}`}>
          <div className={blog.accrocheTexte}>
            <p className={styles.signature}>
              <span className={styles.points} aria-hidden="true"><i /><i /><i /></span>
              Le blog RPAM
            </p>
            <h1 className={styles.titre}>
              Découvrez nos dernières{' '}
              <span className={`${styles.insecable} ${styles.titreAccent}`}>
                inspirations
                <Ponctuation arc="ambre" className={styles.ponctuation} />
              </span>
            </h1>
            <p className={styles.chapo}>Plongez dans nos articles pour rester informé, inspiré et connecté à nos idées sur l’orientation professionnelle, le développement de compétences et la recherche d’emploi.</p>
            <a href="https://www.linkedin.com/company/rpam" target="_blank" rel="noopener noreferrer" className={blog.suivre}>
              <IconeLinkedIn /> Suivre RPAM sur LinkedIn
            </a>
          </div>
          {une && <CarteArticle article={une} format="une" />}
        </div>
      </div>

      {suite.length > 0 && (
        <section aria-labelledby="suite-titre" className={blog.bloc}>
          <div className={`${blog.large} ${blog.pile}`}>
            <h2 id="suite-titre" className={styles.titreMoyen}>{peu ? 'À lire aussi' : 'Tous les articles'}</h2>
            <div className={peu ? blog.pileCartes : blog.grilleArticles}>
              {suite.map((article, i) => (
                <CarteArticle key={article.slug} article={article} format={peu ? 'ligne' : 'carte'} niveau="h3" delai={(i % 3) * 110} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />

      <section aria-labelledby="guides-titre" className={`${blog.bloc} ${blog.blocFin}`}>
        <div className={`${blog.large} ${blog.pile}`}>
          <h2 id="guides-titre" className={styles.titreMoyen}>Nos guides, pour aller au fond d’un sujet</h2>
          <ul className={blog.guides}>
            {GUIDES.map((guide, i) => (
              <li key={guide.href} data-reveal="" style={{ '--delai': `${i * 90}ms` }}>
                <Link href={guide.href} className={blog.guide}>
                  <Anneau width="44" height="44" couleurs={{ cyan: '#dbe6e4', sarcelle: '#dbe6e4', ambre: '#dbe6e4', [guide.arc]: COULEURS[guide.arc] }} />
                  <h3>{guide.titre}</h3>
                  <p>{guide.texte}</p>
                  <span className={blog.lire}>Lire le guide <Icone nom="fleche" taille={16} epaisseur={2.2} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppelBlog
        titre="Prêt à passer à"
        accent="l’action ?"
        texte="Nos articles vous inspirent, nos experts vous accompagnent concrètement."
      />
    </BlogCadre>
  )
}
