import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

// Les questions affichées sont celles déclarées aux moteurs de recherche : le schema FAQPage en dérive.
// Chaque réponse ne contient que des éléments établis par les textes officiels (service-public.fr, Code du travail)
// ou attribués à leur source. Retirés faute de source ou parce qu'inexacts :
//  - « un bilan de compétences dure 3 mois maximum » : la limite légale est de 24 heures, étalées en général sur plusieurs semaines
//  - « depuis 2023, une participation de 100 € » : le reste à charge du CPF date de mai 2024 et a été revalorisé depuis
//  - « 58 % des actifs envisagent une reconversion », « 85 % retrouvent un emploi adapté », « +12 % de salaire » : aucune étude trouvée
const FAQS = [
  {
    id: 'faq1',
    q: 'Qu\'est-ce qu\'un bilan de compétences ?',
    a: 'Le bilan de compétences est un dispositif permettant d\'analyser vos compétences, aptitudes et motivations pour définir un projet professionnel réaliste. Il est limité à 24 heures, réparties en général sur plusieurs semaines, et se déroule en trois phases : préliminaire, d\'investigation puis de conclusions. Il peut être financé avec le CPF lorsque le prestataire est référencé sur Mon compte formation. RPAM vous accompagne tout au long de cette démarche.',
  },
  {
    id: 'faq2',
    q: 'À quel âge peut-on se reconvertir ?',
    a: 'Il n\'y a pas d\'âge idéal pour se reconvertir. RPAM accompagne des professionnels à 30, 40, 50 ans et plus. La clé est d\'avoir un projet clair et un accompagnement adapté.',
  },
  {
    id: 'faq3',
    q: 'Comment financer sa reconversion avec le CPF ?',
    a: 'Le Compte Personnel de Formation (CPF) permet de financer des formations certifiantes, des bilans de compétences et des VAE. Depuis mai 2024, une participation forfaitaire peut rester à votre charge (100 € à l\'origine, 150 € depuis avril 2026). Les demandeurs d\'emploi et les salariés dont l\'employeur abonde le financement en sont notamment exonérés. Vérifiez le montant en vigueur et votre situation sur moncompteformation.gouv.fr. RPAM vous aide à y voir clair dans vos droits.',
  },
  {
    id: 'faq4',
    q: 'Combien de temps dure une reconversion professionnelle ?',
    a: 'La durée varie fortement selon la formation visée et le secteur : de quelques semaines ou quelques mois pour une montée en compétences à un ou plusieurs ans pour une formation longue ou un changement de métier complet. Un bilan de compétences, lui, est limité à 24 heures, réparties en général sur plusieurs semaines.',
  },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Reconversion professionnelle en 2026 – Guide complet | RPAM",
    "description": "Tout savoir sur la reconversion professionnelle : étapes, financement CPF, secteurs porteurs, bilan de compétences. RPAM vous accompagne à 30, 40 ou 50 ans.",
    "url": "https://www.rpam.fr/reconversion-professionnelle",
    "publisher": ORGANIZATION_REF,
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
        { "@type": "ListItem", "position": 2, "name": "Reconversion professionnelle", "item": "https://www.rpam.fr/reconversion-professionnelle" }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }
]

const KPIS = [
  { value: '47 %', label: 'des actifs sont en reconversion ou l\'envisagent (Centre Inffo/CSA, 2022)' },
  { value: '24 h', label: 'maximum pour un bilan de compétences (Code du travail)' },
  { value: '3 phases', label: 'dans un bilan : préliminaire, investigation, conclusions' },
  { value: 'Gratuit', label: 'la première consultation avec RPAM' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-search', title: 'Bilan de compétences', text: 'Analysez vos compétences, aptitudes et motivations pour définir un projet professionnel réaliste. Il peut être financé avec le CPF.' },
  { icon: 'fa-graduation-cap', title: 'Formation qualifiante', text: 'Accédez aux formations certifiantes adaptées à votre nouveau projet, avec un plan de financement construit selon votre situation.' },
  { icon: 'fa-users', title: 'Réseau professionnel', text: 'Construisez votre réseau dans le nouveau secteur ciblé pour accélérer votre insertion et multiplier vos opportunités.' },
  { icon: 'fa-handshake', title: 'Accompagnement personnalisé', text: 'Bénéficiez d\'un suivi individuel avec un expert RPAM à chaque étape de votre transition professionnelle.' },
]

const STEPS = [
  { num: '1', title: 'Activer son CPF', desc: 'Connectez-vous sur moncompteformation.gouv.fr pour connaître votre solde et identifier les formations éligibles correspondant à votre projet.' },
  { num: '2', title: 'Contacter France Travail', desc: 'Si vous êtes inscrit(e) comme demandeur d\'emploi, France Travail (ex Pôle emploi) peut compléter le financement. L\'AIF (aide individuelle à la formation) est accordée après examen de votre projet par un conseiller ; la POEI (préparation opérationnelle à l\'emploi individuelle) suppose une offre d\'emploi. Ces aides ne sont pas automatiques.' },
  { num: '3', title: 'Se faire accompagner', desc: 'RPAM vous accompagne pour comprendre vos droits, monter votre dossier et piloter votre reconversion de A à Z.' },
]

const SECTORS = [
  { icon: 'fa-laptop-code', label: 'Numérique & IA', color: '#005153' },
  { icon: 'fa-heartbeat', label: 'Santé & médico-social', color: '#ecab23' },
  { icon: 'fa-leaf', label: 'Green tech & énergie', color: '#28a745' },
  { icon: 'fa-truck', label: 'Logistique & mobilité', color: '#005153' },
]

export async function getStaticProps() {
  return {
    props: { articles: choisirPourGuide(await fetchArticles(), ["reconversion", "carrière", "carrières", "métier", "compétences"]) },
    revalidate: 300,
  }
}

export default function ReconversionProfessionnelle({ articles }) {
  return (
    <>
      <SEOHead
        title="Reconversion professionnelle en 2026 : guide complet | RPAM"
        description="Tout savoir sur la reconversion professionnelle : étapes, financement CPF, secteurs porteurs, bilan de compétences. RPAM vous accompagne à 30, 40 ou 50 ans."
        canonical="https://www.rpam.fr/reconversion-professionnelle"
        schema={schema}
      />
      <PageGuide
        adresse="/reconversion-professionnelle"
        rubrique="Reconversion professionnelle"
        icone="fas fa-arrows-rotate"
        arc="ambre"
        titre={"Réussir sa reconversion professionnelle en 2026"}
        chapo={"Bilan de compétences, financement CPF, secteurs porteurs et accompagnement personnalisé : tout ce qu'il faut savoir pour changer de cap à 30, 40 ou 50 ans."}
        action={"Réserver ma consultation gratuite"}
        service={{ href: "/guidance", label: "Découvrir Guidance" }}
        chiffres={KPIS}
        comprendre={{
          surtitre: "Comprendre",
          titre: "Qu'est-ce que la reconversion professionnelle ?",
          texte: "La reconversion professionnelle désigne tout changement significatif de métier, de secteur ou de statut. L'accompagnement RPAM s'articule autour de quatre axes.",
          blocs: CONTENT_BLOCKS,
        }}
        etapes={{
          surtitre: "Financement",
          titre: "Comment financer sa reconversion ?",
          texte: "Plusieurs dispositifs publics peuvent contribuer au financement de votre projet, selon votre situation (salarié, demandeur d'emploi, indépendant).",
          liste: STEPS,
        }}
        points={{
          surtitre: "Opportunités 2026",
          titre: "Secteurs porteurs en 2026",
          texte: "Certains secteurs déclarent des difficultés de recrutement et peuvent offrir des perspectives aux candidats à la reconversion.",
          conclusion: "Selon l'enquête Besoins en main-d'œuvre 2026 de France Travail, la santé et le social et le numérique figurent parmi les secteurs où les projets de recrutement sont le plus souvent jugés difficiles. La transition écologique et la logistique sont d'autres pistes à étudier. Les tensions varient fortement selon les métiers et les territoires : un bilan de compétences vous aide à identifier le secteur le plus adapté à votre profil.",
          liste: SECTORS.map((s) => ({ icon: s.icon, titre: s.label })),
        }}
        articles={articles}
        services={[
          { href: "/guidance", icon: "fa-compass", titre: "Guidance", texte: "Bilan de compétences et orientation professionnelle personnalisée." },
          { href: "/up-training", icon: "fa-chart-line", titre: "Up Training", texte: "Formations sur mesure pour développer vos compétences clés." },
          { href: "/booking", icon: "fa-calendar-alt", titre: "Consultation gratuite", texte: "Échangeons sur votre projet de reconversion." },
        ]}
        faqTitre={"Tout savoir sur la reconversion professionnelle"}
        faqs={FAQS}
        appel={{
          titre: "Prêt(e) à lancer",
          accent: "votre reconversion ?",
          texte: "Nos experts RPAM vous accompagnent de la réflexion au premier jour dans votre nouveau métier.",
        }}
      />
    </>
  )
}
