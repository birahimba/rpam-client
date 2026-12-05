import Image from 'next/image'
import Link from 'next/link'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import SEOHead from '../components/SEOHead'
import HomeHeader, { Annonce } from '../components/home/HomeHeader'
import HomeFooter from '../components/home/HomeFooter'
import Capture from '../components/home/Capture'
import useApparitions from '../components/home/useApparitions'
import RetourHaut from '../components/home/RetourHaut'
import { useAncres } from '../components/home/defilement'
import { Anneau, Ponctuation, Icone, IconeLinkedIn, COULEURS } from '../components/home/brand'
import styles from '../components/home/home.module.css'
import { fetchArticles } from '../lib/blog-api'
import { CAPTURES_CONNECT } from '../lib/connect-screens'
import { ORGANIZATION_REF, WEBSITE_ID } from '../lib/organization'

const titres = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--police-titres', display: 'swap' })
const texte = Inter({ subsets: ['latin'], variable: '--police-texte', display: 'swap' })

const INSCRIPTION = 'https://connect.rpam.fr/register'

// Chiffres repris de connect.rpam.fr ; à mettre à jour ici s'ils évoluent.
const PREUVES = { personnes: '+50', note: '4,9/5' }

const PUBLICS = [
  'Les étudiants en fin de cursus',
  'Les personnes en reconversion',
  'Les candidats en recherche d’emploi',
  'Les salariés qui veulent évoluer',
]

const ENGAGEMENTS = [
  { titre: 'Un humain avant tout', texte: 'Chaque accompagnement est mené par un coach, qui vous connaît et vous suit.' },
  { titre: 'Une méthode structurée', texte: 'Diagnostic, bilan, plan d’action et suivi : vous savez toujours où vous en êtes.' },
  { titre: 'Un objectif concret', texte: 'Un projet clair, de nouvelles compétences ou un poste : on avance vers un résultat.' },
]

const ACCOMPAGNEMENTS = [
  {
    nom: 'Guidance',
    ton: 'ambre',
    format: 'Avec un coach · sur rendez-vous',
    titre: 'Clarifier son projet',
    texte: 'Faire le point sur vos compétences et construire un projet professionnel qui vous ressemble.',
    points: ['Bilan de compétences', 'Projet professionnel', 'Plan d’action'],
    action: { href: '/guidance', label: 'Découvrir Guidance' },
    arcs: { cyan: '#f1dfae', sarcelle: '#f1dfae', ambre: COULEURS.ambre },
  },
  {
    nom: 'Up Training',
    ton: 'cyan',
    format: 'Avec un coach · sur rendez-vous',
    titre: 'Monter en compétences',
    texte: 'Développer les compétences techniques et humaines qui font la différence dans votre poste.',
    points: ['Formations techniques', 'Soft skills', 'Coaching personnalisé'],
    action: { href: '/up-training', label: 'Découvrir Up Training' },
    arcs: { cyan: COULEURS.cyan, sarcelle: '#bfe7ed', ambre: '#bfe7ed' },
  },
  {
    nom: 'JobGetting',
    ton: 'sarcelle',
    format: 'En ligne · sur RPAM Connect',
    disponible: true,
    titre: 'Décrocher son poste',
    texte: 'Structurer votre recherche et décrocher un poste, avec un coach qui vous suit sur RPAM Connect.',
    points: ['Diagnostic et bilan gratuits', 'Parcours guidé, étape par étape', 'Suivi par votre coach'],
    action: { href: INSCRIPTION, label: 'Commencer sur RPAM Connect' },
    plus: { href: '/job-getting', label: 'En savoir plus sur JobGetting' },
    arcs: { cyan: '#bfdeda', sarcelle: COULEURS.sarcelle, ambre: '#bfdeda' },
  },
]

const METHODE = [
  { titre: 'Faire le point', texte: 'Un diagnostic pour comprendre votre situation et votre objectif.', gratuit: true },
  { titre: 'Définir votre cap', texte: 'Un bilan personnalisé qui pose vos priorités, clairement.' },
  { titre: 'Passer à l’action', texte: 'Un plan concret : candidatures, formations, nouvelles habitudes.' },
  { titre: 'Avancer avec votre coach', texte: 'Un suivi régulier, jusqu’à l’objectif.' },
]

const ATOUTS_CONNECT = [
  { icone: 'validation', couleur: '#ecab23', titre: 'Diagnostic gratuit', texte: 'pour faire le point' },
  { icone: 'document', couleur: '#12c5d6', titre: 'Bilan personnalisé', texte: 'vos priorités, posées' },
  { icone: 'liste', couleur: '#7fd3cd', titre: 'Parcours guidé', texte: 'la prochaine étape, visible' },
  { icone: 'coach', couleur: '#ffffff', titre: 'Suivi par un coach', texte: 'jusqu’à l’objectif' },
]

const VUES_CONNECT = [
  { cle: 'parcours', titre: 'Votre parcours', legende: 'chaque étape, détaillée', alt: 'RPAM Connect : le parcours d’accompagnement, étape par étape' },
  { cle: 'taches', titre: 'Vos tâches', legende: 'ce qu’il reste à faire', alt: 'RPAM Connect : la liste des tâches à réaliser' },
  { cle: 'coach', titre: 'Votre coach', legende: 'un interlocuteur dédié', alt: 'RPAM Connect : la fiche du coach dédié, avec l’envoi de message' },
]

const EQUIPE = [
  {
    nom: 'Vianney Nzoche',
    role: 'Co-fondateur et CEO · Consultant IT et coach professionnel',
    photo: '/images/df82eca3-e1db-4cfe-9941-5a2300618155.jpeg',
    largeur: 400,
    hauteur: 549,
    position: 'center 18%',
    linkedin: 'https://www.linkedin.com/in/arnaud-vianney-pombou-nzoche/',
  },
  {
    nom: 'Elhadj Ba',
    role: 'Co-fondateur et CTO · Consultant IT et expert SI',
    photo: '/images/elhadj.png',
    largeur: 400,
    hauteur: 402,
    position: 'center',
    linkedin: 'https://www.linkedin.com/in/elhadjbirahimba/',
  },
]

const QUESTIONS = [
  {
    question: 'Quelle différence entre RPAM et RPAM Connect ?',
    reponse: 'RPAM est le réseau qui vous accompagne. RPAM Connect est notre plateforme en ligne : JobGetting s’y déroule, avec un coach qui vous suit. Guidance et Up Training se font avec un coach, sur rendez-vous.',
  },
  {
    question: 'Par quel accompagnement commencer ?',
    reponse: (
      <>
        Faites le diagnostic gratuit sur RPAM Connect, ou <Link href="/booking">réservez un appel</Link> : nous vous orientons vers l’accompagnement adapté.
      </>
    ),
  },
  {
    question: 'Le diagnostic est-il vraiment gratuit ?',
    reponse: 'Oui. Vous créez votre compte, répondez au diagnostic et recevez votre bilan. Vous décidez ensuite de poursuivre ou non.',
  },
]

// L'entité Organization est déclarée pour tout le site dans pages/_app.js ;
// l'accueil se contente de la désigner comme l'entité principale de la page.
const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.rpam.fr/#webpage",
  "url": "https://www.rpam.fr/",
  "isPartOf": { "@id": WEBSITE_ID },
  "about": ORGANIZATION_REF,
  "mainEntity": ORGANIZATION_REF,
}

/** Attributs d'un élément qui apparaît au défilement, avec un décalage en ms. */
function apparition(delai = 0) {
  return { 'data-reveal': '', style: { '--delai': `${delai}ms` } }
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Ligne du grand titre : le dernier mot reste solidaire de son anneau. */
function LigneTitre({ debut, fin, arc, className }) {
  return (
    <span className={className}>
      {debut}{' '}
      <span className={styles.insecable}>
        {fin}
        <Ponctuation arc={arc} className={styles.ponctuation} />
      </span>
    </span>
  )
}

function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroGrille} aria-hidden="true" />
      <div className={styles.contenu}>
        <HomeHeader styles={styles} />

        <div className={styles.heroCorps}>
          <div className={styles.heroTexte}>
            <p className={styles.signature}>
              <span className={styles.points} aria-hidden="true"><i /><i /><i /></span>
              RPAM · Réseau Professionnel Arvy Motivation
            </p>
            <h1 className={styles.titre}>
              <LigneTitre debut="Clarifier son" fin="projet" arc="ambre" className={styles.titreLigne} />
              <LigneTitre debut="Monter en" fin="compétences" arc="cyan" className={styles.titreLigne} />
              <LigneTitre debut="Décrocher son" fin="poste" arc="sarcelle" className={`${styles.titreLigne} ${styles.titreAccent}`} />
            </h1>
            <p className={styles.chapo}>RPAM accompagne les étudiants, les personnes en reconversion et les salariés à chaque étape de leur carrière : avec un coach sur rendez-vous, ou en ligne sur RPAM Connect.</p>
            <div className={styles.heroBoutons}>
              <a href={INSCRIPTION} className={`${styles.boutonAmbre} ${styles.ombreAmbre}`}>
                Faire mon diagnostic gratuit <Icone nom="fleche" epaisseur={2.2} />
              </a>
              <Link href="/booking" className={styles.boutonClair}>
                <Icone nom="agenda" epaisseur={1.9} /> Réserver un appel
              </Link>
            </div>
            <div className={styles.preuve}>
              <span className={styles.avatars} aria-hidden="true">
                {EQUIPE.map((p) => (
                  <Image key={p.nom} src={p.photo} alt="" width={38} height={38} style={{ objectPosition: p.position }} />
                ))}
              </span>
              <span>
                <strong>{PREUVES.personnes} personnes</strong> accompagnées · <strong>{PREUVES.note}</strong> de satisfaction
              </span>
            </div>
          </div>

          <div className={styles.heroVisuel}>
            <div className={styles.heroCadre}>
              <Anneau r={46} epaisseur={0.9} trait="87 202" className={styles.heroAnneau} />
              <Image
                src="/images/self-know@2x.jpg"
                alt="Une coach échange avec une bénéficiaire autour de son plan d’action"
                width={1020}
                height={891}
                sizes="(max-width: 760px) 270px, 450px"
                loading="eager"
                fetchPriority="high"
                className={styles.heroPhoto}
              />
              <div className={styles.pastille}>
                <Anneau width="40" height="40" />
                <span>
                  <strong>3 accompagnements</strong>
                  <small>Guidance · Up Training · JobGetting</small>
                </span>
              </div>
              <a href="#connect" className={styles.carteConnect}>
                <span className={styles.carteConnectTete}>
                  <span><Anneau width="20" height="20" epaisseur={15} /> RPAM Connect</span>
                  <em className={styles.etiquetteVerte}>En ligne</em>
                </span>
                <Capture capture={CAPTURES_CONNECT.tableauDeBord} alt="" sizes="270px" className={styles.captureImage} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PourQui() {
  return (
    <section aria-label="Pour qui" className={styles.pourQui}>
      <div className={styles.pourQuiInterieur}>
        <span className={styles.surtitreDiscret}>Nous accompagnons</span>
        <ul>
          {PUBLICS.map((p, i) => <li key={p} {...apparition(i * 90)}>{p}</li>)}
        </ul>
      </div>
    </section>
  )
}

function QuiEstRpam() {
  return (
    <section id="rpam" aria-labelledby="rpam-titre" className={styles.sectionBlanche}>
      <div className={`${styles.contenu} ${styles.pile64}`}>
        <div className={styles.manifeste}>
          <div className={styles.manifesteTexte} {...apparition()}>
            <h2 id="rpam-titre" className={styles.surtitre}>Qui est RPAM</h2>
            <p>Nous avons créé RPAM pour <span>qu’aucun talent n’avance seul</span> : un coach, une méthode et un réseau au service de votre carrière.</p>
          </div>
          <div className={styles.manifesteAside} {...apparition(140)}>
            <p>RPAM, pour Réseau Professionnel Arvy Motivation, a été fondé par deux consultants en entreprise. Nous accompagnons chaque personne avec des coachs, une méthode structurée et une plateforme conçue pour suivre chaque parcours.</p>
            <div className={styles.fondateurs}>
              <span className={styles.avatarsGrands} aria-hidden="true">
                {EQUIPE.map((p) => (
                  <Image key={p.nom} src={p.photo} alt="" width={46} height={46} style={{ objectPosition: p.position }} />
                ))}
              </span>
              <span>
                <strong>Vianney Nzoche et Elhadj Ba</strong>
                <small>Co-fondateurs de RPAM</small>
              </span>
            </div>
            <Link href="/about" className={styles.lienFleche}>Notre histoire <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
          </div>
        </div>

        <div {...apparition()}>
          <Image
            src="/images/up-training@2x.jpg"
            alt="Un groupe en séance de formation"
            width={1024}
            height={784}
            sizes="(max-width: 1280px) 100vw, 1232px"
            className={styles.banniere}
          />
        </div>

        <ol className={styles.engagements}>
          {ENGAGEMENTS.map((e, i) => (
            <li key={e.titre} {...apparition(i * 120)}>
              <span className={styles.numero}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Accompagnements() {
  return (
    <section id="accompagnements" aria-labelledby="accompagnements-titre" className={styles.sectionBrume}>
      <div className={`${styles.contenu} ${styles.pile56}`}>
        <div className={styles.entete} {...apparition()}>
          <div className={styles.enteteTitre}>
            <p className={styles.surtitre}>Nos accompagnements</p>
            <h2 id="accompagnements-titre" className={styles.titreSection}>Un accompagnement pour chaque étape de votre carrière.</h2>
          </div>
          <p className={styles.enteteTexte}>Vous ne savez pas lequel choisir ? Le diagnostic gratuit et un premier appel vous aident à vous orienter.</p>
        </div>

        <div className={styles.cartes}>
          {ACCOMPAGNEMENTS.map((a, i) => (
            <article key={a.nom} className={`${styles.carte} ${styles[a.ton]}`} {...apparition(i * 130)}>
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
          ))}
        </div>

        <div className={styles.bientot} {...apparition()}>
          <span>
            <em className={styles.etiquettePale}>Bientôt</em>
            <span><strong>Onboarding</strong> · préparer sa prise de poste, bientôt sur RPAM Connect.</span>
          </span>
          <span>Vous hésitez ? <Link href="/booking">Réservez un premier appel</Link></span>
        </div>
      </div>
    </section>
  )
}

function Methode() {
  return (
    <section id="methode" aria-labelledby="methode-titre" className={styles.sectionBlanche}>
      <div className={`${styles.contenu} ${styles.pile56}`}>
        <div className={styles.entete} {...apparition()}>
          <div className={styles.enteteTitre}>
            <p className={styles.surtitre}>Notre méthode</p>
            <h2 id="methode-titre" className={styles.titreSection}>Quatre temps, le même cap.</h2>
          </div>
          <p className={styles.enteteTexte}>En ligne ou en séance, la méthode RPAM reste la même : on part de votre situation, on fixe un cap, puis on avance ensemble.</p>
        </div>

        <ol className={styles.methode}>
          {METHODE.map((etape, i) => (
            <li key={etape.titre} className={i === METHODE.length - 1 ? styles.etapeFinale : undefined} {...apparition(i * 140)}>
              <span className={styles.progression} aria-hidden="true">
                {METHODE.map((autre, j) => <i key={autre.titre} className={j <= i ? styles.fait : undefined} style={{ '--rang': j }} />)}
              </span>
              <span className={styles.etapeTete}>
                <span className={styles.etapeNumero}>{String(i + 1).padStart(2, '0')}</span>
                {etape.gratuit && <em className={styles.etiquetteAmbre}>Gratuit</em>}
              </span>
              <h3>{etape.titre}</h3>
              <p>{etape.texte}</p>
            </li>
          ))}
        </ol>

        <p className={styles.note}>
          <Icone nom="info" taille={20} epaisseur={1.9} />
          <span>Avec JobGetting, chaque étape est suivie en ligne sur RPAM Connect. Avec Guidance et Up Training, elles se déroulent en séance avec votre coach.</span>
        </p>
      </div>
    </section>
  )
}

function Connect() {
  return (
    <section id="connect" aria-labelledby="connect-titre" className={styles.connect}>
      <Anneau r={40} epaisseur={1.2} trait="76 175" couleurs={{ cyan: COULEURS.cyan, ambre: COULEURS.ambre }} className={styles.connectAnneau} />
      <div className={`${styles.contenu} ${styles.pile64}`}>
        <div className={styles.connectHaut}>
          <div className={styles.connectTexte} {...apparition()}>
            <p className={styles.surtitreAmbre}>RPAM Connect · notre plateforme</p>
            <h2 id="connect-titre" className={styles.titreSection}>Notre méthode, dans un seul espace en ligne.</h2>
            <p className={styles.connectChapo}>Nous avons conçu RPAM Connect pour suivre nos accompagnements : votre coach, votre parcours, vos tâches et vos ressources, au même endroit. JobGetting y est déjà disponible.</p>
            <ul className={styles.atouts}>
              {ATOUTS_CONNECT.map((a) => (
                <li key={a.titre}>
                  <span style={{ color: a.couleur }}><Icone nom={a.icone} taille={20} epaisseur={1.8} /></span>
                  <span><strong>{a.titre}</strong><small>{a.texte}</small></span>
                </li>
              ))}
            </ul>
            <div className={styles.connectBoutons}>
              <a href={INSCRIPTION} className={styles.boutonAmbre}>Créer mon compte gratuitement <Icone nom="fleche" epaisseur={2.2} /></a>
              <a href="https://connect.rpam.fr/" className={styles.lienClair}>Découvrir RPAM Connect <Icone nom="fleche" taille={16} epaisseur={2.2} /></a>
            </div>
            <p className={styles.dejaInscrit}>Déjà inscrit ? <a href="https://connect.rpam.fr/login">Se connecter</a></p>
          </div>

          <div className={`${styles.appareils} ${CAPTURES_CONNECT.mobile ? styles.avecTelephone : ''}`} {...apparition(160)}>
            <div className={styles.navigateur}>
              <div className={styles.navigateurBarre}>
                <span aria-hidden="true" className={styles.navigateurPoints}><i /><i /><i /></span>
                <span className={styles.navigateurAdresse}><Icone nom="cadenas" taille={12} epaisseur={2.2} /> connect.rpam.fr</span>
              </div>
              <Capture capture={CAPTURES_CONNECT.tableauDeBord} alt="L’écran d’accueil de RPAM Connect : parcours actif, prochaine séance et coach dédié" sizes="(max-width: 980px) 100vw, 700px" className={styles.captureImage} />
            </div>
            {CAPTURES_CONNECT.mobile && (
              <div className={styles.telephone}>
                <div>
                  <span className={styles.encoche} aria-hidden="true" />
                  <Capture capture={CAPTURES_CONNECT.mobile} alt="RPAM Connect sur téléphone" sizes="190px" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.vues}>
          {VUES_CONNECT.map((vue, i) => (
            <figure key={vue.cle} {...apparition(i * 130)}>
              <Capture capture={CAPTURES_CONNECT[vue.cle]} alt={vue.alt} sizes="(max-width: 760px) 100vw, 390px" className={styles.captureImage} />
              <figcaption><strong>{vue.titre}</strong> · {vue.legende}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Equipe() {
  return (
    <section aria-labelledby="equipe-titre" className={styles.sectionBrume}>
      <div className={`${styles.contenu} ${styles.equipe}`}>
        <div className={styles.equipeTexte} {...apparition()}>
          <p className={styles.surtitre}>L’équipe</p>
          <h2 id="equipe-titre" className={styles.titreSection}>Les visages de RPAM.</h2>
          <p>Deux co-fondateurs, consultants en entreprise, qui ont créé RPAM et RPAM Connect.</p>
          <Link href="/about" className={styles.lienFleche}>Qui sommes-nous <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
        </div>
        <div className={styles.portraits}>
          {EQUIPE.map((p, i) => (
            <figure key={p.nom} {...apparition(120 + i * 140)}>
              <Image src={p.photo} alt={`Portrait de ${p.nom}`} width={p.largeur} height={p.hauteur} sizes="(max-width: 760px) 100vw, 320px" style={{ objectPosition: p.position }} />
              <figcaption>
                <span><strong>{p.nom}</strong><small>{p.role}</small></span>
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Profil LinkedIn de ${p.nom}`}>
                  <IconeLinkedIn />
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Conseils({ articles }) {
  return (
    <section aria-labelledby="conseils-titre" className={styles.sectionBlanche}>
      <div className={`${styles.contenu} ${styles.pile40}`}>
        <div className={styles.entete}>
          <h2 id="conseils-titre" className={styles.titreMoyen}>Conseils carrière</h2>
          <Link href="/blogs" className={styles.lienFleche}>Tous les articles <Icone nom="fleche" taille={16} epaisseur={2.2} /></Link>
        </div>
        <div className={styles.articles}>
          {articles.map((article, i) => (
            <article key={article.slug} {...apparition(i * 120)}>
              <Link href={`/blog/${article.slug}`}>
                <img
                  src={article.coverImage || '/images/default-blog-cover.jpg'}
                  alt=""
                  loading="lazy"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/default-blog-cover.jpg' }}
                />
                {article.tags?.[0] && <span className={styles.articleTag}>{article.tags[0]}</span>}
                <h3>{article.title}</h3>
                <span className={styles.articleMeta}>
                  {formatDate(article.date)}
                  {article.readTime ? ` · ${article.readTime} min de lecture` : ''}
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-titre" className={styles.sectionBrume}>
      <div className={`${styles.contenu} ${styles.questions}`}>
        <div className={styles.questionsTexte} {...apparition()}>
          <h2 id="questions-titre" className={styles.titreSection}>Questions fréquentes</h2>
          <p>Une autre question ? Écrivez-nous à <a href="mailto:contact@rpam.fr">contact@rpam.fr</a> ou appelez le <a href="tel:+33636415370">+33 6 36 41 53 70</a>.</p>
        </div>
        <div className={styles.questionsListe} {...apparition(120)}>
          {QUESTIONS.map((q, i) => (
            <details key={q.question} open={i === 0}>
              <summary>{q.question}<Icone nom="plus" taille={20} className={styles.plus} /></summary>
              <p>{q.reponse}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function AppelFinal() {
  return (
    <section aria-labelledby="final-titre" className={styles.final}>
      <Anneau couleurs={{ ...COULEURS, sarcelle: '#1f7d7a' }} className={styles.finalAnneau} />
      <div className={styles.contenu}>
        <div className={styles.finalTexte} {...apparition()}>
          <h2 id="final-titre">Parlons de votre <span>prochaine étape.</span></h2>
          <p>Commencez par le diagnostic gratuit en ligne, ou échangez d’abord avec un coach. C’est vous qui choisissez.</p>
          <div className={styles.heroBoutons}>
            <a href={INSCRIPTION} className={styles.boutonAmbre}>Faire mon diagnostic gratuit <Icone nom="fleche" epaisseur={2.2} /></a>
            <Link href="/booking" className={styles.boutonContour}><Icone nom="agenda" epaisseur={1.9} /> Réserver un appel</Link>
          </div>
          <p className={styles.coordonnees}>
            <a href="tel:+33636415370">+33 6 36 41 53 70</a>
            <a href="https://wa.me/33636415370" target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
            <a href="mailto:contact@rpam.fr">contact@rpam.fr</a>
          </p>
        </div>
      </div>
    </section>
  )
}

function BarreMobile() {
  return (
    <div className={styles.barreMobile}>
      <a href={INSCRIPTION} className={styles.boutonAmbre}>Diagnostic gratuit <Icone nom="fleche" epaisseur={2.2} /></a>
      <Link href="/booking" className={styles.barreRond} aria-label="Réserver un appel avec un coach">
        <Icone nom="agenda" taille={21} epaisseur={1.8} />
      </Link>
      <a href="https://wa.me/33636415370" className={styles.barreRond} target="_blank" rel="noopener noreferrer" aria-label="Écrire à RPAM sur WhatsApp">
        <Icone nom="whatsapp" taille={22} epaisseur={1.8} />
      </a>
    </div>
  )
}

export async function getStaticProps() {
  const articles = await fetchArticles()
  return {
    props: { articles: articles.slice(0, 3) },
    revalidate: 300,
  }
}

export default function Home({ articles }) {
  const racine = useApparitions()
  useAncres(racine)

  return (
    <div ref={racine} className={`${titres.variable} ${texte.variable} ${styles.racine}`}>
      <SEOHead
        title="RPAM – Coaching professionnel, bilan de compétences et orientation | France"
        description="RPAM : coaching professionnel en France. Bilan de compétences, montée en compétences et recherche d’emploi, avec un coach sur rendez-vous ou en ligne sur RPAM Connect."
        canonical="https://www.rpam.fr"
        schema={schema}
      />

      <Annonce styles={styles} />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <PourQui />
        <QuiEstRpam />
        <Accompagnements />
        <Methode />
        <Connect />
        <Equipe />
        <Conseils articles={articles} />
        <Questions />
        <AppelFinal />
      </main>
      <HomeFooter styles={styles} />
      <BarreMobile />
      <RetourHaut styles={styles} />
      <div className={styles.whatsappOrdinateur}>
        <a href="https://wa.me/33636415370" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Écrire à RPAM sur WhatsApp">
          <Icone nom="whatsapp" taille={30} epaisseur={1.8} />
        </a>
      </div>
    </div>
  )
}
