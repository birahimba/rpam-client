import Link from 'next/link'
import { useState } from 'react'
import { subscribeEmail } from '../../lib/newsletter'
import { Logo, IconeLinkedIn } from './brand'

const COLONNES = [
  {
    titre: 'Accompagnements',
    liens: [
      { href: '/guidance', label: 'Guidance' },
      { href: '/up-training', label: 'Up Training' },
      { href: '/job-getting', label: 'JobGetting' },
    ],
  },
  {
    titre: 'Nos guides',
    liens: [
      { href: '/reconversion-professionnelle', label: 'Reconversion professionnelle' },
      { href: '/cv-ats', label: 'Optimiser son CV (ATS)' },
      { href: '/formation-ia', label: 'Formation IA au travail' },
      { href: '/linkedin-recruteurs', label: 'LinkedIn et recruteurs' },
    ],
  },
  {
    titre: 'RPAM Connect',
    liens: [
      { href: 'https://connect.rpam.fr/', label: 'Découvrir la plateforme' },
      { href: 'https://connect.rpam.fr/register', label: 'Créer mon compte', accent: true },
      { href: 'https://connect.rpam.fr/login', label: 'Se connecter' },
    ],
  },
  {
    titre: 'RPAM',
    liens: [
      { href: '/about', label: 'Qui sommes-nous' },
      { href: '/blogs', label: 'Blog' },
      { href: '/booking', label: 'Réserver un appel' },
    ],
  },
]

const LEGAL = [
  { href: '/docs/Politique_de_confidentialite_RPAM_v2.pdf', label: 'Politique de confidentialité' },
  { href: '/docs/Termes_et_conditions_RPAM.pdf', label: 'Termes et conditions' },
  { href: '/docs/Droits_d_auteur_RPAM.pdf', label: 'Droits d’auteur' },
]

function Newsletter({ styles }) {
  const [email, setEmail] = useState('')
  const [statut, setStatut] = useState('idle')

  async function envoyer(e) {
    e.preventDefault()
    setStatut('loading')
    const ok = await subscribeEmail(email, 'Newsletter footer')
    setStatut(ok ? 'success' : 'error')
    if (ok) setEmail('')
  }

  return (
    <div className={styles.newsletter}>
      <div className={styles.newsletterTexte}>
        <span className={styles.piedTitre}>La newsletter</span>
        <p>Conseils carrière et actualités RPAM, une fois par mois.</p>
      </div>
      <form onSubmit={envoyer} className={styles.newsletterForm}>
        <label htmlFor="newsletter-accueil" className={styles.masque}>Votre adresse e-mail</label>
        <input
          id="newsletter-accueil"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse e-mail"
        />
        <button type="submit" disabled={statut === 'loading'}>
          {statut === 'loading' ? 'Envoi…' : 'S’abonner'}
        </button>
      </form>
      <p className={styles.newsletterInfo}>
        En vous inscrivant, vous acceptez de recevoir la newsletter de RPAM, une fois par mois. Désinscription à tout moment en écrivant à{' '}
        <a href="mailto:contact@rpam.fr">contact@rpam.fr</a>. Vos données sont traitées selon notre{' '}
        <a href="/docs/Politique_de_confidentialite_RPAM_v2.pdf" target="_blank" rel="noopener">politique de confidentialité</a>.
      </p>
      <p className={styles.newsletterStatut} role="status">
        {statut === 'success' && 'Merci, votre inscription est enregistrée.'}
        {statut === 'error' && 'Une erreur s’est produite. Écrivez-nous à contact@rpam.fr.'}
      </p>
    </div>
  )
}

export default function HomeFooter({ styles }) {
  return (
    <footer className={styles.pied}>
      <div className={styles.piedInterieur}>
        <div className={styles.piedColonnes}>
          <div className={styles.piedMarque}>
            <Logo styles={styles} surFondSombre />
            <p>Des coachs et une méthode pour clarifier votre projet, monter en compétences et décrocher votre poste.</p>
            <a href="https://www.linkedin.com/company/rpam" target="_blank" rel="noopener noreferrer" className={styles.piedSocial} aria-label="RPAM sur LinkedIn">
              <IconeLinkedIn />
            </a>
          </div>
          {COLONNES.map((colonne) => (
            <nav key={colonne.titre} aria-label={colonne.titre} className={styles.piedNav}>
              <span className={styles.piedTitre}>{colonne.titre}</span>
              {colonne.liens.map((lien) => (
                <Link key={lien.href} href={lien.href} className={lien.accent ? styles.piedLienAccent : styles.piedLien}>
                  {lien.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <Newsletter styles={styles} />

        <div className={styles.piedBas}>
          <span>© {new Date().getFullYear()} RPAM · Réseau Professionnel Arvy Motivation</span>
          <span className={styles.piedLegal}>
            <Link href="/mentions-legales" className={styles.piedLien}>Mentions légales</Link>
            {LEGAL.map((doc) => (
              <a key={doc.href} href={doc.href} target="_blank" rel="noopener" className={styles.piedLien}>
                {doc.label}
              </a>
            ))}
          </span>
        </div>

        <div className={styles.filigrane} aria-hidden="true">RPAM</div>
      </div>
    </footer>
  )
}
