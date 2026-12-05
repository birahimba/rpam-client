import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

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
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qu'est-ce qu'un bilan de compétences ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Le bilan de compétences est un dispositif permettant d'analyser vos compétences, aptitudes et motivations pour définir un projet professionnel réaliste. D'une durée de 3 mois maximum, il peut être financé par votre CPF. RPAM vous accompagne tout au long de cette démarche." }
      },
      {
        "@type": "Question",
        "name": "À quel âge peut-on se reconvertir ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Il n'y a pas d'âge idéal pour se reconvertir. RPAM accompagne des professionnels à 30, 40, 50 ans et plus. La clé est d'avoir un projet clair et un accompagnement adapté." }
      },
      {
        "@type": "Question",
        "name": "Comment financer sa reconversion avec le CPF ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Le Compte Personnel de Formation (CPF) permet de financer des formations certifiantes, des bilans de compétences et des VAE. Depuis 2023, une participation de 100 € est demandée aux salariés, sauf cas d'exonération. RPAM vous aide à maximiser votre CPF." }
      },
      {
        "@type": "Question",
        "name": "Combien de temps dure une reconversion professionnelle ?",
        "acceptedAnswer": { "@type": "Answer", "text": "La durée varie selon la formation et le secteur visé : de quelques mois pour une montée en compétences à 1-2 ans pour un changement de métier complet. Un bilan de compétences dure 3 mois maximum." }
      }
    ]
  }
]

const KPIS = [
  { value: '58%', label: 'des actifs envisagent une reconversion' },
  { value: '3 mois', label: 'durée bilan de compétences' },
  { value: '85%', label: 'retrouvent un emploi adapté' },
  { value: '+12%', label: 'salaire moyen après reconversion' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-search', title: 'Bilan de compétences', text: 'Analysez vos compétences, aptitudes et motivations pour définir un projet professionnel réaliste et financé par votre CPF.' },
  { icon: 'fa-graduation-cap', title: 'Formation qualifiante', text: 'Accédez aux formations certifiantes adaptées à votre nouveau projet grâce à un plan de financement personnalisé.' },
  { icon: 'fa-users', title: 'Réseau professionnel', text: 'Construisez votre réseau dans le nouveau secteur ciblé pour accélérer votre insertion et multiplier vos opportunités.' },
  { icon: 'fa-handshake', title: 'Accompagnement personnalisé', text: 'Bénéficiez d\'un suivi individuel avec un expert RPAM à chaque étape de votre transition professionnelle.' },
]

const STEPS = [
  { num: '1', title: 'Activer son CPF', desc: 'Connectez-vous sur moncompteformation.gouv.fr pour connaître votre solde et identifier les formations éligibles correspondant à votre projet.' },
  { num: '2', title: 'Contacter France Travail', desc: 'France Travail (ex Pôle Emploi) propose des aides complémentaires : AIF, POEI, formations accélérées. Un conseiller peut compléter votre plan de financement.' },
  { num: '3', title: 'Se faire accompagner', desc: 'RPAM vous accompagne pour optimiser votre CPF, monter votre dossier et piloter votre reconversion de A à Z.' },
]

const SECTORS = [
  { icon: 'fa-laptop-code', label: 'Numérique & IA', color: '#005153' },
  { icon: 'fa-heartbeat', label: 'Santé & médico-social', color: '#ecab23' },
  { icon: 'fa-leaf', label: 'Green tech & énergie', color: '#28a745' },
  { icon: 'fa-truck', label: 'Logistique & mobilité', color: '#005153' },
]

const FAQS = [
  {
    id: 'faq1',
    q: 'Qu\'est-ce qu\'un bilan de compétences ?',
    a: 'Le bilan de compétences est un dispositif permettant d\'analyser vos compétences, aptitudes et motivations pour définir un projet professionnel réaliste. D\'une durée de 3 mois maximum, il peut être financé par votre CPF. RPAM vous accompagne tout au long de cette démarche.',
  },
  {
    id: 'faq2',
    q: 'À quel âge peut-on se reconvertir ?',
    a: 'Il n\'y a pas d\'âge idéal pour se reconvertir. RPAM accompagne des professionnels à 30, 40, 50 ans et plus. La clé est d\'avoir un projet clair et un accompagnement adapté.',
  },
  {
    id: 'faq3',
    q: 'Comment financer sa reconversion avec le CPF ?',
    a: 'Le Compte Personnel de Formation (CPF) permet de financer des formations certifiantes, des bilans de compétences et des VAE. Depuis 2023, une participation de 100 € est demandée aux salariés, sauf cas d\'exonération. RPAM vous aide à maximiser votre CPF.',
  },
  {
    id: 'faq4',
    q: 'Combien de temps dure une reconversion professionnelle ?',
    a: 'La durée varie selon la formation et le secteur visé : de quelques mois pour une montée en compétences à 1-2 ans pour un changement de métier complet. Un bilan de compétences dure 3 mois maximum.',
  },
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
          texte: "La reconversion professionnelle désigne tout changement significatif de métier, de secteur ou de statut. Elle repose sur 4 piliers fondamentaux.",
          blocs: CONTENT_BLOCKS,
        }}
        etapes={{
          surtitre: "Financement",
          titre: "Comment financer sa reconversion ?",
          texte: "Plusieurs dispositifs publics vous permettent de financer votre projet sans avancer la totalité des coûts.",
          liste: STEPS,
        }}
        points={{
          surtitre: "Opportunités 2026",
          titre: "Secteurs porteurs en 2026",
          texte: "Certains secteurs recrutent massivement et offrent de réelles perspectives pour les candidats à la reconversion.",
          conclusion: "Le numérique, la santé, la green tech et la logistique concentrent des milliers d'offres non pourvues chaque année. Un bilan de compétences RPAM vous aide à identifier le secteur le plus adapté à votre profil.",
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
