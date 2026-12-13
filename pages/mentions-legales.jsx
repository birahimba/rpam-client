import Link from 'next/link'
import Layout from '../components/Layout'
import SEOHead from '../components/SEOHead'
import { SITE_URL } from '../lib/site'

// Mentions obligatoires pour un site professionnel (loi n° 2004-575 du 21 juin 2004
// pour la confiance dans l'économie numérique, LCEN). Depuis la loi n° 2024-449 du
// 21 mai 2024, l'identification de l'éditeur relève de l'article 1-1 de la LCEN (elle
// figurait avant à l'article 6-III) ; à vérifier sur Légifrance. Structure reprise de la
// page équivalente de RPAM Connect (connect.rpam.fr/mentions-legales), adaptée au site
// vitrine.
//
// Les valeurs à null seront connues une fois la société immatriculée. En attendant,
// leur ligne n'est pas affichée (pas d'emplacement vide visible du public) et le build
// les liste en avertissement. Il suffit de les renseigner ici pour qu'elles
// apparaissent, puis de reporter les mêmes valeurs sur RPAM Connect.
const EDITEUR = {
  denomination: 'RPAM – Réseau Professionnel Arvy Motivation',
  formeJuridique: null, // ex. « SAS au capital de 1 000 € », « Entreprise individuelle », « Association loi 1901 »
  siege: null, // adresse postale complète du siège
  siret: null, // 14 chiffres ; préciser aussi le RCS ou le RNE le cas échéant
  tva: null, // numéro de TVA intracommunautaire, ou « Non applicable »
  directeurPublication: null, // nom et prénom de la personne responsable du contenu
  email: 'contact@rpam.fr',
  telephone: '+33 6 36 41 53 70',
}

// Médiateur de la consommation : obligatoire dès que des particuliers peuvent acheter
// une prestation (art. L.612-1 du Code de la consommation).
const MEDIATEUR = null // nom du médiateur auquel RPAM a adhéré, adresse postale et site internet

const HEBERGEUR = {
  nom: 'Vercel Inc.',
  adresse: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  // Le numéro de téléphone de l'hébergeur fait partie des mentions attendues. Le reprendre de la
  // page légale de Vercel (vercel.com/legal) : les annuaires d'entreprises en donnent d'autres.
  telephone: null,
  site: 'https://vercel.com',
}

// Avertit au build tant que des mentions manquent, sans rien exposer au public.
export async function getStaticProps() {
  const manquants = Object.entries({ ...EDITEUR, mediateur: MEDIATEUR, hebergeurTelephone: HEBERGEUR.telephone })
    .filter(([, valeur]) => !valeur)
    .map(([champ]) => champ)
  if (manquants.length) {
    console.warn(`Mentions légales incomplètes, champs non affichés : ${manquants.join(', ')}`)
  }
  return { props: {} }
}

function Ligne({ label, children }) {
  if (!children) return null
  return (
    <li className="mb-2">
      <span className="fw-600">{label} : </span>
      {children}
    </li>
  )
}

function Titre({ children }) {
  return <h2 className="fs-22 fw-700 text-dark-gray mb-3">{children}</h2>
}

export default function MentionsLegales() {
  return (
    <Layout>
      <SEOHead
        title="Mentions légales | RPAM"
        description="Mentions légales du site rpam.fr : éditeur, hébergeur, propriété intellectuelle, données personnelles et médiation."
        canonical={`${SITE_URL}/mentions-legales`}
      />

      <section style={{ paddingTop: '140px', paddingBottom: '80px' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="fw-700 text-dark-gray mb-3">Mentions légales</h1>
              <p className="mb-5">
                Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique (LCEN).
              </p>

              <Titre>Éditeur du site</Titre>
              <ul className="list-unstyled mb-5">
                <Ligne label="Dénomination">{EDITEUR.denomination}</Ligne>
                <Ligne label="Forme juridique">{EDITEUR.formeJuridique}</Ligne>
                <Ligne label="Siège social">{EDITEUR.siege}</Ligne>
                <Ligne label="SIRET">{EDITEUR.siret}</Ligne>
                <Ligne label="TVA intracommunautaire">{EDITEUR.tva}</Ligne>
                <Ligne label="Directeur de la publication">{EDITEUR.directeurPublication}</Ligne>
                <Ligne label="Email">
                  <a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a>
                </Ligne>
                <Ligne label="Téléphone">
                  <a href={`tel:${EDITEUR.telephone.replace(/\s/g, '')}`}>{EDITEUR.telephone}</a>
                </Ligne>
              </ul>

              <Titre>Hébergeur</Titre>
              <ul className="list-unstyled mb-5">
                <Ligne label="Société">{HEBERGEUR.nom}</Ligne>
                <Ligne label="Adresse">{HEBERGEUR.adresse}</Ligne>
                <Ligne label="Téléphone">
                  {HEBERGEUR.telephone && <a href={`tel:${HEBERGEUR.telephone.replace(/\s/g, '')}`}>{HEBERGEUR.telephone}</a>}
                </Ligne>
                <Ligne label="Site">
                  <a href={HEBERGEUR.site} target="_blank" rel="noopener noreferrer">{HEBERGEUR.site.replace('https://', '')}</a>
                </Ligne>
              </ul>

              <Titre>Propriété intellectuelle</Titre>
              <p className="mb-3">
                L&apos;ensemble des contenus présents sur le site rpam.fr (textes, graphiques, logos, icônes, images) est la
                propriété exclusive de l&apos;éditeur du site, sauf mention contraire, et est protégé par les lois françaises
                et internationales relatives à la propriété intellectuelle.
              </p>
              <p className="mb-5">
                Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie de ces
                éléments, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable de
                l&apos;éditeur. Voir aussi le document{' '}
                <a href="/docs/Droits_d_auteur_RPAM.pdf" target="_blank" rel="noopener">Droits d&apos;auteur (PDF)</a>.
              </p>

              <Titre>Limitation de responsabilité</Titre>
              <p className="mb-3">
                Les informations publiées sur ce site sont aussi précises que possible et régulièrement mises à jour. Elles
                peuvent toutefois contenir des inexactitudes ou des omissions. RPAM ne saurait être tenu responsable de
                l&apos;utilisation faite de ces informations ni des décisions prises sur leur base.
              </p>
              <p className="mb-5">
                Les conseils et accompagnements présentés sur ce site ne constituent en aucun cas un avis médical,
                psychologique ou juridique. En cas de difficultés de santé mentale, consultez un professionnel de santé
                qualifié.
              </p>

              <Titre>Protection des données personnelles</Titre>
              <p className="mb-5">
                Conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et
                Libertés, les informations que vous nous transmettez (formulaires, prise de rendez-vous, newsletter) font
                l&apos;objet d&apos;un traitement destiné à répondre à vos demandes et à assurer votre accompagnement. Elles sont
                traitées par RPAM et par ses prestataires techniques : Vercel Inc. (hébergement du site et mesure d&apos;audience
                agrégée, sans cookie), Cal.com (agenda de prise de rendez-vous, instance européenne) et Formspree
                (inscriptions à la newsletter). Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
                de limitation, d&apos;opposition et de portabilité, à exercer à l&apos;adresse{' '}
                <a href={`mailto:${EDITEUR.email}`}>{EDITEUR.email}</a>. Vous pouvez aussi introduire une réclamation auprès de
                la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>). Pour en savoir plus, consultez notre{' '}
                <a href="/docs/Politique_de_confidentialite_RPAM_v2.pdf" target="_blank" rel="noopener">politique de confidentialité (PDF)</a>.
              </p>

              <Titre>Conditions d&apos;utilisation</Titre>
              <p className="mb-5">
                L&apos;utilisation du site est soumise aux{' '}
                <a href="/docs/Termes_et_conditions_RPAM.pdf" target="_blank" rel="noopener">termes et conditions (PDF)</a>.
                Pour échanger avec nous, rendez-vous sur la page <Link href="/booking">Réserver un rendez-vous</Link>.
              </p>

              <Titre>Droit applicable et juridiction</Titre>
              <p className={MEDIATEUR ? 'mb-5' : 'mb-0'}>
                Les présentes mentions légales sont régies par le droit français. En cas de litige, et après tentative de
                résolution amiable, les tribunaux français seront seuls compétents.
              </p>

              {MEDIATEUR && (
                <>
                  <Titre>Médiation</Titre>
                  <p className="mb-0">
                    Conformément aux articles L.611-1 et suivants du Code de la consommation, vous pouvez recourir
                    gratuitement à un service de médiation en cas de litige : {MEDIATEUR}.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
