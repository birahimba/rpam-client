import SEOHead from '../components/SEOHead'
import PageAccompagnement from '../components/accompagnement/PageAccompagnement'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Guidance – Bilan de compétences & orientation professionnelle",
    "url": "https://www.rpam.fr/guidance",
    "serviceType": "Bilan de compétences",
    "description": "Bilan de compétences, définition de projet professionnel, plan d'action personnalisé et accompagnement à la reconversion professionnelle.",
    "areaServed": { "@type": "Country", "name": "France" },
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://www.rpam.fr/booking",
      "serviceType": "En ligne et en présentiel"
    },
    "provider": ORGANIZATION_REF
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qu'est-ce que la guidance professionnelle ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "La guidance professionnelle est un accompagnement qui aide une personne à faire le point sur ses compétences, ses envies et le marché du travail pour choisir ou faire évoluer son métier. Chez RPAM, Guidance est cet accompagnement : un coach vous suit, sur rendez-vous, jusqu'à un projet clair et un plan d'action."
        }
      },
      {
        "@type": "Question",
        "name": "Comment se faire accompagner dans son orientation professionnelle ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le plus simple est de commencer par un échange avec un coach : vous exposez votre situation, il vous aide à identifier vos compétences, vos valeurs et des pistes réalistes, puis à construire un plan d'action. Chez RPAM, vous pouvez réserver un appel ; la première consultation est gratuite."
        }
      },
      {
        "@type": "Question",
        "name": "Qu'est-ce qu'un bilan de compétences ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Un bilan de compétences est un accompagnement professionnel qui permet d'analyser vos compétences, aptitudes et motivations pour définir un projet professionnel ou de formation adapté à votre profil. RPAM vous guide à travers ce processus pour clarifier vos objectifs de carrière."
        }
      },
      {
        "@type": "Question",
        "name": "Quelle différence entre orientation professionnelle et bilan de compétences ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "L'orientation professionnelle est la démarche d'ensemble pour choisir ou faire évoluer son métier : explorer des pistes, vérifier qu'elles sont réalistes, se fixer un plan. Le bilan de compétences en est un outil, centré sur l'analyse de vos compétences, de vos aptitudes et de vos motivations. Guidance réunit les deux."
        }
      },
      {
        "@type": "Question",
        "name": "Qui peut bénéficier du service Guidance de RPAM ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le service Guidance de RPAM s'adresse à toute personne souhaitant faire le point sur sa carrière : salariés en reconversion, étudiants en recherche d'orientation, professionnels souhaitant évoluer ou changer de secteur."
        }
      },
      {
        "@type": "Question",
        "name": "Comment se déroule un accompagnement Guidance ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "L'accompagnement Guidance chez RPAM se déroule en plusieurs étapes : analyse de votre situation actuelle, bilan de compétences approfondi, définition de vos objectifs professionnels et construction d'un plan d'action concret et personnalisé."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Guidance – Bilan de compétences", "item": "https://www.rpam.fr/guidance" }
    ]
  }
]

// Les questions affichées sont celles déclarées aux moteurs de recherche.
const FAQS = schema
  .find((bloc) => bloc['@type'] === 'FAQPage')
  .mainEntity.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }))

const EN_BREF = [
  {
    "libelle": "Pour qui",
    "texte": "Étudiants, salariés en reconversion et professionnels qui veulent évoluer ou changer de secteur."
  },
  {
    "libelle": "Comment",
    "texte": "Avec un coach, sur rendez-vous."
  },
  {
    "libelle": "Vous repartez avec",
    "texte": "Un projet professionnel clair et un plan d'action concret."
  }
]

const POUR_VOUS = {
  "titre": "Orientation Professionnelle : Trouvez Votre Voie",
  "intro": "L'orientation professionnelle est une étape clé pour bâtir une carrière alignée avec vos aspirations et le marché du travail. Chez RPAM, nous vous accompagnons pour clarifier votre projet professionnel, identifier vos compétences et construire un plan d'action concret.",
  "situations": [
    {
      "icone": "bi bi-question-circle",
      "titre": "Manque de clarté sur votre avenir professionnel",
      "points": [
        "Vous ne savez pas quelle carrière choisir après vos études ou après une reconversion.",
        "Vous hésitez entre plusieurs secteurs ou métiers et avez besoin de conseils personnalisés.",
        "Vous souhaitez identifier un projet professionnel réaliste et motivant."
      ]
    },
    {
      "icone": "bi bi-gem",
      "titre": "Difficulté à valoriser vos compétences",
      "points": [
        "Vous avez des diplômes ou des formations, mais vous ne savez pas comment les exploiter.",
        "Vous avez peu ou pas d'expérience, ce qui vous empêche d'identifier votre valeur sur le marché.",
        "Vous souhaitez traduire vos compétences académiques en compétences professionnelles."
      ]
    },
    {
      "icone": "bi bi-battery-half",
      "titre": "Sensation de stagnation ou de frustration",
      "points": [
        "Vous avez le sentiment de ne pas évoluer dans votre poste actuel.",
        "Vous ressentez une perte de motivation ou d'intérêt pour votre travail.",
        "Vous envisagez une reconversion professionnelle, mais ne savez pas comment vous y prendre."
      ]
    },
    {
      "icone": "bi bi-search",
      "titre": "Difficulté à trouver un emploi aligné avec vos ambitions",
      "points": [
        "Vous envoyez de nombreuses candidatures, mais ne décrochez pas d'opportunités adaptées.",
        "Vous avez l'impression que votre profil ne correspond pas aux attentes du marché.",
        "Vous souhaitez accéder à un emploi en accord avec vos valeurs et votre mode de vie."
      ]
    }
  ]
}

const ETAPES = [
  {
    "titre": "Analyse et Bilan Personnel",
    "points": [
      "Évaluation de vos compétences, expériences et intérêts professionnels.",
      "Tests d'orientation pour mieux comprendre vos préférences.",
      "Identification de vos valeurs et aspirations professionnelles."
    ]
  },
  {
    "titre": "Exploration des Possibilités",
    "points": [
      "Analyse des secteurs porteurs et opportunités du marché.",
      "Recherche des métiers en adéquation avec vos compétences et aspirations.",
      "Identification des écarts de compétences et solutions pour les combler, par exemple [apprendre à utiliser l'IA au travail](/formation-ia)."
    ]
  },
  {
    "titre": "Construction de Votre Plan d'Action",
    "points": [
      "Définition d'objectifs clairs et atteignables.",
      "Élaboration d'une stratégie de développement professionnel sur le court, moyen et long terme.",
      "Conseils sur les formations complémentaires et expériences professionnelles à acquérir."
    ]
  },
  {
    "titre": "Mise en Pratique et Suivi Personnalisé",
    "points": [
      "Coaching individuel pour structurer votre projet et renforcer votre confiance.",
      "Techniques de networking et conseils pour élargir vos opportunités.",
      "Ajustements et accompagnement sur la durée pour soutenir votre projet."
    ]
  }
]

const RESULTATS = [
  "Un projet professionnel clair et réaliste.",
  "Une meilleure confiance en soi et en ses choix.",
  "Une stratégie d'évolution alignée avec vos ambitions.",
  "Une meilleure compréhension du marché et de ses exigences.",
  "Un plan d'action concret pour réussir votre insertion ou reconversion."
]

const FORMATS = [
  {
    "icone": "bi bi-person-video3",
    "titre": "Coaching Individuel",
    "texte": "Accompagnement personnalisé en one-to-one avec un expert dédié.",
    "etiquette": "Personnalisé"
  },
  {
    "icone": "bi bi-people",
    "titre": "Ateliers Collectifs",
    "texte": "Séances interactives en groupe pour échanger et apprendre ensemble.",
    "etiquette": "Interactif"
  },
  {
    "icone": "bi bi-journal-text",
    "titre": "Ressources et Guides",
    "texte": "Outils pratiques, fiches métiers, guides d'orientation, tests de compétences.",
    "etiquette": "Pratique"
  },
  {
    "icone": "bi bi-clipboard-check",
    "titre": "Plan d'action structuré",
    "texte": "Document personnalisé pour suivre votre évolution et vos objectifs.",
    "etiquette": "Sur mesure"
  }
]

const RESSOURCES = {
  "intro": "Approfondissez votre démarche d'orientation avec nos articles et nos services complémentaires.",
  "cartes": [
    {
      "href": "/blog/reconversion-professionnelle-30-40-50-ans",
      "icone": "fas fa-arrows-rotate",
      "etiquette": "Reconversion & Bilan",
      "titre": "Reconversion professionnelle à 30, 40 ou 50 ans",
      "texte": "Bilan de compétences, CPF et étapes clés pour clarifier votre projet et réussir votre transition.",
      "action": "Lire l'article"
    },
    {
      "href": "/formation-ia",
      "icone": "fas fa-robot",
      "etiquette": "IA & Marché du travail",
      "titre": "Se former à l'IA au travail : guide pratique 2026",
      "texte": "Comprendre les évolutions du marché et les nouvelles compétences attendues pour orienter votre projet professionnel.",
      "action": "Lire le guide"
    }
  ],
  "liens": [
    {
      "href": "/blogs",
      "label": "Voir tous les articles du blog"
    },
    {
      "href": "/reconversion-professionnelle",
      "label": "Guide complet reconversion"
    }
  ]
}

export default function Guidance() {
  return (
    <>
      <SEOHead
        title="Guidance professionnelle : accompagnement à l'orientation | RPAM"
        description="Guidance, l'accompagnement RPAM à l'orientation professionnelle : faites le point avec un coach et repartez avec un projet clair. Consultation gratuite."
        canonical="https://www.rpam.fr/guidance"
        schema={schema}
      />
      <PageAccompagnement
        nom="Guidance"
        format="Avec un coach · sur rendez-vous"
        titre={"Guidance : accompagnement à l'orientation et bilan de compétences"}
        accroche={"Faites le point sur vos compétences et vos envies avec un coach, et repartez avec un projet clair et un plan d'action."}
        principale={{"href": "/booking", "label": "Réserver un appel"}}
        secondaire={{"href": "#deroulement", "label": "Voir comment ça se passe"}}
        bref={EN_BREF}
        pourVous={POUR_VOUS}
        etapes={ETAPES}
        resultats={RESULTATS}
        formats={FORMATS}
        faqs={FAQS}
        ressources={RESSOURCES}
        appel={{"titre": "Prêt(e) à transformer", "accent": "votre carrière ?", "texte": "Vous êtes perdu(e) dans votre parcours professionnel ? Vous souhaitez donner un nouveau souffle à votre carrière ? RPAM vous accompagne pas à pas !"}}
      />
    </>
  )
}
