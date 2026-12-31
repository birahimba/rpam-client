import SEOHead from '../components/SEOHead'
import PageAccompagnement from '../components/accompagnement/PageAccompagnement'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Up Training – Formation professionnelle sur mesure",
    "url": "https://www.rpam.fr/up-training",
    "serviceType": "Formation professionnelle",
    "description": "Formations professionnelles sur mesure pour développer vos compétences techniques et comportementales (soft skills), avec un coaching personnalisé adapté à votre secteur.",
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
        "name": "Qu'est-ce qu'Up Training ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Up Training (parfois écrit « Uptraining ») est l'accompagnement de RPAM pour monter en compétences : un coach construit avec vous un programme de formation sur mesure, technique et comportemental, puis suit votre progression. Il se fait sur rendez-vous."
        }
      },
      {
        "@type": "Question",
        "name": "Quelle différence entre Up Training, Guidance et JobGetting ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Les trois accompagnements de RPAM répondent à trois objectifs. Guidance sert à clarifier son projet professionnel. Up Training sert à monter en compétences. JobGetting sert à décrocher un poste, en ligne sur RPAM Connect."
        }
      },
      {
        "@type": "Question",
        "name": "Comment renforcer ses compétences professionnelles avec Up Training ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le programme suit quatre étapes : un diagnostic de vos compétences actuelles, la formation aux compétences techniques et comportementales visées, le développement du leadership et des soft skills, puis un plan de progression suivi par votre coach."
        }
      },
      {
        "@type": "Question",
        "name": "Up Training se fait-il en ligne ou en présentiel ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "L'accompagnement se fait avec un coach, sur rendez-vous, en ligne ou en présentiel. Des webinaires et des ressources en ligne complètent les séances."
        }
      },
      {
        "@type": "Question",
        "name": "Qu'est-ce qu'une formation sur mesure ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Une formation sur mesure chez RPAM est un programme de développement des compétences entièrement personnalisé selon votre profil, vos objectifs et votre secteur d'activité. Contrairement aux formations standard, elle s'adapte à votre rythme et à vos besoins spécifiques."
        }
      },
      {
        "@type": "Question",
        "name": "Quels sont les soft skills les plus importants en entreprise ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Parmi les soft skills que les employeurs recherchent le plus souvent figurent : la communication, la gestion du stress, le leadership, l'adaptabilité, le travail en équipe et la résolution de problèmes. RPAM vous aide à identifier et développer ces compétences comportementales clés."
        }
      },
      {
        "@type": "Question",
        "name": "Comment fonctionne le coaching personnalisé Up Training ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le coaching Up Training démarre par une analyse de vos compétences actuelles et de vos objectifs professionnels. RPAM construit ensuite un programme de formation individualisé combinant apports théoriques, exercices pratiques et suivi régulier pour mesurer votre progression."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Up Training – Formations sur Mesure", "item": "https://www.rpam.fr/up-training" }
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
    "texte": "Celles et ceux qui veulent progresser, évoluer ou s'adapter aux changements de leur secteur."
  },
  {
    "libelle": "Comment",
    "texte": "Avec un coach, sur rendez-vous."
  },
  {
    "libelle": "Vous repartez avec",
    "texte": "De nouvelles compétences et un plan de progression suivi."
  }
]

const POUR_VOUS = {
  "titre": "Développement de Compétences : Évoluez et Restez Compétitif",
  "intro": "Le marché du travail évolue constamment et les compétences d'aujourd'hui ne suffisent pas toujours pour demain. Que vous souhaitiez renforcer vos capacités, vous adapter aux nouvelles exigences professionnelles ou évoluer vers un nouveau poste, RPAM vous accompagne dans votre montée en compétences avec une approche ciblée et efficace.",
  "situations": [
    {
      "icone": "bi bi-tools",
      "titre": "Manque de compétences techniques ou comportementales",
      "points": [
        "Vous avez l'impression que vos compétences actuelles sont insuffisantes pour évoluer dans votre carrière.",
        "Vous voulez acquérir de nouvelles compétences techniques (logiciels, outils digitaux, méthodologies...).",
        "Vous avez besoin de développer vos soft skills (communication, leadership, gestion du stress...)."
      ]
    },
    {
      "icone": "bi bi-pause-circle",
      "titre": "Stagnation professionnelle",
      "points": [
        "Vous occupez le même poste depuis plusieurs années et avez l'impression de ne plus progresser.",
        "Vos compétences ne vous permettent pas d'accéder à des responsabilités plus élevées.",
        "Vous souhaitez évoluer vers un nouveau rôle, mais vous manquez des qualifications nécessaires."
      ]
    },
    {
      "icone": "bi bi-arrow-repeat",
      "titre": "Difficultés à s'adapter aux évolutions du marché",
      "points": [
        "Votre secteur évolue rapidement et vous avez du mal à suivre les nouvelles tendances.",
        "Vous constatez que les recruteurs recherchent des compétences que vous ne maîtrisez pas encore.",
        "Vous ressentez une insécurité professionnelle face aux mutations technologiques (voir notre guide pour [se servir de l'IA dans son métier](/formation-ia))."
      ]
    },
    {
      "icone": "bi bi-shuffle",
      "titre": "Transition professionnelle",
      "points": [
        "Vous voulez changer de métier ou de secteur, mais vous ne savez pas quelles compétences développer.",
        "Vous avez besoin d'un plan structuré pour acquérir les compétences nécessaires à votre reconversion.",
        "Vous souhaitez valoriser vos compétences transférables pour un nouvel emploi."
      ]
    },
    {
      "icone": "bi bi-person-raised-hand",
      "titre": "Difficultés à s'affirmer professionnellement",
      "points": [
        "Vous manquez de confiance en vous pour exprimer vos idées en réunion.",
        "Vous voulez améliorer votre capacité à négocier, gérer des conflits ou prendre la parole en public.",
        "Vous souhaitez devenir un meilleur leader ou manager dans votre entreprise."
      ]
    }
  ]
}

const ETAPES = [
  {
    "titre": "Diagnostic et Bilan de Compétences",
    "points": [
      "Analyse de vos compétences actuelles et identification des lacunes.",
      "Définition d'un plan de formation adapté à vos objectifs professionnels.",
      "Évaluation des opportunités d'évolution en fonction du marché du travail."
    ]
  },
  {
    "titre": "Formation et Acquisition de Nouvelles Compétences",
    "points": [
      "Formations sur les compétences techniques et numériques nécessaires à votre métier.",
      "Ateliers pratiques pour développer des compétences comportementales clés (communication, gestion du stress, leadership...).",
      "Accompagnement dans l'application immédiate des nouvelles compétences en entreprise."
    ]
  },
  {
    "titre": "Développement du Leadership et des Soft Skills",
    "points": [
      "Coaching en prise de parole en public et gestion des interactions professionnelles.",
      "Stratégies pour gagner en assurance et en impact dans vos interventions.",
      "Formation à la gestion des conflits, négociation et management d'équipe."
    ]
  },
  {
    "titre": "Plan de Progression et Suivi",
    "points": [
      "Élaboration d'un plan de montée en compétences à court et moyen terme.",
      "Sessions de coaching et d'évaluation régulières pour mesurer vos progrès.",
      "Accompagnement dans l'application concrète de vos nouvelles compétences sur le terrain."
    ]
  }
]

const RESULTATS = [
  "Une montée en compétences structurée, avec un suivi de votre progression.",
  "Une meilleure employabilité et des opportunités de carrière élargies.",
  "Une capacité renforcée à s'adapter aux évolutions du marché.",
  "Un développement personnel et professionnel durable.",
  "Une plus grande confiance en soi et en ses compétences."
]

const FORMATS = [
  {
    "icone": "bi bi-person-video3",
    "titre": "Coaching Individuel",
    "texte": "Accompagnement personnalisé en fonction de vos besoins spécifiques.",
    "etiquette": "Personnalisé"
  },
  {
    "icone": "bi bi-people",
    "titre": "Ateliers Collectifs",
    "texte": "Sessions interactives pour apprendre en groupe et échanger des expériences.",
    "etiquette": "Interactif"
  },
  {
    "icone": "bi bi-mortarboard",
    "titre": "Formations sur mesure",
    "texte": "Modules ciblés pour le développement des compétences techniques et soft skills.",
    "etiquette": "Sur mesure"
  },
  {
    "icone": "bi bi-laptop",
    "titre": "Webinaires et Ressources",
    "texte": "Supports pédagogiques et outils pratiques accessibles en ligne.",
    "etiquette": "En ligne"
  }
]

const RESSOURCES = {
  "intro": "Explorez nos articles sur la formation et les compétences, et découvrez comment nos services se complètent.",
  "cartes": [
    {
      "href": "/formation-ia",
      "icone": "fas fa-robot",
      "etiquette": "Formation & IA",
      "titre": "Se former à l'intelligence artificielle au travail",
      "texte": "Quels outils maîtriser, quelles compétences développer ? Guide pratique pour intégrer l'IA dans votre quotidien professionnel.",
      "action": "Lire le guide"
    },
    {
      "href": "/blog/reconversion-professionnelle-30-40-50-ans",
      "icone": "fas fa-graduation-cap",
      "etiquette": "Compétences & CPF",
      "titre": "Reconversion professionnelle : formations et stratégies 2026",
      "texte": "CPF, formations qualifiantes, secteurs porteurs : les ressources pour comprendre les financements possibles et réussir votre montée en compétences.",
      "action": "Lire l'article"
    }
  ],
  "liens": [
    {
      "href": "/blogs",
      "label": "Voir tous les articles du blog"
    },
    {
      "href": "/formation-ia",
      "label": "Guide complet formation IA"
    }
  ]
}

export default function UpTraining() {
  return (
    <>
      <SEOHead
        title="Up Training : formation sur mesure et montée en compétences | RPAM"
        description="Up Training, la formation sur mesure RPAM : renforcez vos compétences techniques et soft skills avec un coach, sur rendez-vous, en ligne ou en présentiel."
        canonical="https://www.rpam.fr/up-training"
        schema={schema}
      />
      <PageAccompagnement
        nom="Up Training"
        format="Avec un coach · sur rendez-vous"
        titre={"Up Training : des formations sur mesure pour monter en compétences"}
        accroche={"Développez les compétences techniques et humaines dont vous avez besoin, avec un programme construit pour vous et le suivi d'un coach."}
        principale={{"href": "/booking", "label": "Réserver un appel"}}
        secondaire={{"href": "#deroulement", "label": "Voir comment ça se passe"}}
        bref={EN_BREF}
        pourVous={POUR_VOUS}
        etapes={ETAPES}
        resultats={RESULTATS}
        formats={FORMATS}
        faqs={FAQS}
        ressources={RESSOURCES}
        appel={{"titre": "Ne laissez pas votre carrière", "accent": "stagner !", "texte": "Avec RPAM, boostez vos compétences et atteignez vos objectifs professionnels !"}}
      />
    </>
  )
}
