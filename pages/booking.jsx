import SEOHead from '../components/SEOHead'
import BlogCadre from '../components/blog/BlogCadre'
import Agenda from '../components/booking/Agenda'
import { insecables } from '../components/blog/outils'
import { Anneau, Ponctuation, Icone } from '../components/home/brand'
import { ORGANIZATION_REF } from '../lib/organization'
import styles from '../components/home/home.module.css'
import blog from '../components/blog/blog.module.css'
import guide from '../components/guide/guide.module.css'
import css from '../components/booking/booking.module.css'

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Réserver un rendez-vous – RPAM",
  "url": "https://www.rpam.fr/booking",
  "description": "Consultation gratuite avec un conseiller RPAM",
  "publisher": ORGANIZATION_REF
}

const ATOUTS = [
  'Consultation 100 % gratuite',
  'Échange personnalisé de 30 min',
  'Conseils adaptés à votre situation',
  'Sans engagement',
  'Réponse sous 24h',
]

const ETAPES = [
  { titre: 'Choisissez un créneau', texte: 'Sélectionnez la date et l’heure qui vous conviennent dans le calendrier.' },
  { titre: 'Remplissez vos informations', texte: 'Indiquez vos coordonnées et décrivez brièvement votre besoin.' },
  { titre: 'Recevez la confirmation', texte: 'Un email de confirmation avec le lien de la visio vous sera envoyé.' },
]

export default function Booking() {
  return (
    <>
      <SEOHead
        title="Réserver un rendez-vous – Consultation gratuite | RPAM"
        description="Réservez votre consultation gratuite avec un conseiller RPAM. Orientation professionnelle, formation sur mesure ou coaching emploi — réponse sous 24h."
        canonical="https://www.rpam.fr/booking"
        schema={schema}
      />

      <BlogCadre>
        <div className={guide.page}>
          <header className={guide.accroche}>
            <div className={styles.heroGrille} aria-hidden="true" />
            <div className={`${blog.large} ${guide.accrocheInterieur} ${css.haut}`}>
              <div className={guide.accrocheHaut}>
                <div className={guide.accrocheTexte}>
                  <p className={styles.signature}>
                    <span className={styles.points} aria-hidden="true"><i /><i /><i /></span>
                    Consultation gratuite
                  </p>
                  <h1 className={guide.titre}>
                    Réservez votre{' '}
                    <span className={styles.insecable}>
                      rendez-vous
                      <Ponctuation arc="ambre" className={styles.ponctuation} />
                    </span>
                  </h1>
                  <p className={styles.chapo}>
                    {insecables('Prenez rendez-vous avec un conseiller RPAM pour discuter de vos objectifs professionnels et découvrir comment nous pouvons vous accompagner.')}
                  </p>
                  <ul className={css.atouts}>
                    {ATOUTS.map((atout) => (
                      <li key={atout}>
                        <span aria-hidden="true"><Icone nom="coche" taille={13} epaisseur={3} /></span>
                        {insecables(atout)}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.heroBoutons}>
                    <a href="#agenda" className={`${styles.boutonAmbre} ${styles.ombreAmbre}`}>
                      <Icone nom="agenda" epaisseur={1.9} /> Choisir mon créneau
                    </a>
                    <a href="#ecrire" className={styles.boutonClair}>Nous écrire</a>
                  </div>
                </div>

                <aside aria-labelledby="marche-titre" className={css.marche}>
                  <div className={css.marcheTete}>
                    <Anneau width="58" height="58" />
                    <h2 id="marche-titre">{insecables('Comment ça marche ?')}</h2>
                  </div>
                  <ol>
                    {ETAPES.map((etape, i) => (
                      <li key={etape.titre}>
                        <span aria-hidden="true">{i + 1}</span>
                        <div>
                          <h3>{insecables(etape.titre)}</h3>
                          <p>{insecables(etape.texte)}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </aside>
              </div>
            </div>
          </header>

          <section id="agenda" aria-labelledby="agenda-titre" className={css.agenda}>
            <div className={blog.large}>
              <div className={css.carte}>
                <div className={css.carteTete}>
                  <span className={guide.pictogramme} aria-hidden="true"><Icone nom="agenda" taille={22} epaisseur={1.9} /></span>
                  <div>
                    <h2 id="agenda-titre">Sélectionnez votre créneau</h2>
                    <p>Choisissez la date et l’heure qui vous conviennent le mieux.</p>
                  </div>
                </div>
                <Agenda />
              </div>
            </div>
          </section>

          <section id="ecrire" aria-labelledby="ecrire-titre" className={css.ecrire}>
            <div className={blog.large}>
              <div className={css.contact}>
                <Anneau r={40} epaisseur={1.6} trait="76 175" couleurs={{ cyan: '#12c5d6', ambre: '#ecab23' }} className={css.contactAnneau} />
                <div className={css.contactTexte}>
                  <p className={styles.surtitreAmbre}>Autre possibilité</p>
                  <h2 id="ecrire-titre" className={styles.titreMoyen}>{insecables('Vous préférez nous écrire ?')}</h2>
                  <p>Notre équipe est disponible pour répondre à vos questions.</p>
                </div>
                <div className={css.moyens}>
                  <a href="mailto:contact@rpam.fr" className={css.moyen}>
                    <span aria-hidden="true"><i className="bi bi-envelope" /></span>
                    <span>
                      <small>Par email</small>
                      <strong>contact@rpam.fr</strong>
                    </span>
                    <Icone nom="fleche" taille={17} epaisseur={2.2} />
                  </a>
                  <a href="https://wa.me/33636415370" className={css.moyen} target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true"><i className="bi bi-whatsapp" /></span>
                    <span>
                      <small>Sur WhatsApp</small>
                      <strong>Envoyer un message</strong>
                    </span>
                    <Icone nom="fleche" taille={17} epaisseur={2.2} />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </BlogCadre>
    </>
  )
}
