import SEOHead from '../components/SEOHead'
import PageAccompagnement from '../components/accompagnement/PageAccompagnement'
import { CAPTURES_CONNECT } from '../lib/connect-screens'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Job Getting – Coaching emploi & entretiens",
    "url": "https://www.rpam.fr/job-getting",
    "serviceType": "Coaching emploi",
    "description": "Accompagnement complet à la recherche d'emploi : optimisation CV et profil LinkedIn, préparation aux entretiens d'embauche, stratégie de recherche d'emploi personnalisée.",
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
        "name": "Comment optimiser son CV pour trouver un emploi ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "RPAM vous accompagne dans l'optimisation de votre CV : mise en valeur de vos expériences, adaptation au poste ciblé, rédaction percutante et personnalisation selon les standards du marché de l'emploi français."
        }
      },
      {
        "@type": "Question",
        "name": "Comment se préparer à un entretien d'embauche ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Le coaching entretien RPAM vous prépare à répondre aux questions types, valoriser vos compétences, gérer votre stress et adopter la bonne posture. Des simulations d'entretiens personnalisées sont réalisées pour maximiser vos chances de succès."
        }
      },
      {
        "@type": "Question",
        "name": "Comment améliorer son profil LinkedIn pour trouver un emploi ?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "RPAM optimise votre profil LinkedIn pour augmenter votre visibilité auprès des recruteurs : photo professionnelle, titre accrocheur, résumé percutant, mots-clés stratégiques et développement de votre réseau professionnel."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
      { "@type": "ListItem", "position": 2, "name": "Job Getting – Coaching Emploi", "item": "https://www.rpam.fr/job-getting" }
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
    "texte": "Les candidats qui veulent obtenir des réponses et réussir leurs entretiens."
  },
  {
    "libelle": "Comment",
    "texte": "En ligne sur RPAM Connect, avec votre coach. Le diagnostic et le bilan sont gratuits."
  },
  {
    "libelle": "Vous repartez avec",
    "texte": "Un CV et un profil LinkedIn optimisés, et des entretiens préparés."
  }
]

const POUR_VOUS = {
  "titre": "Coaching à la Recherche d'Emploi : Boostez Votre Candidature avec RPAM",
  "intro": "Trouver un emploi peut être un parcours long et frustrant, surtout sans stratégie efficace. Chez RPAM, nous vous aidons à structurer votre recherche, valoriser votre profil et décrocher des opportunités adaptées à votre projet professionnel.",
  "situations": [
    {
      "icone": "bi bi-eye-slash",
      "titre": "Manque de visibilité sur le marché de l'emploi",
      "points": [
        "Vous postulez sans succès et avez du mal à vous démarquer des autres candidats.",
        "Vous ne savez pas où chercher les offres adaptées à votre profil.",
        "Votre réseau professionnel est limité ou inexploité."
      ]
    },
    {
      "icone": "bi bi-file-earmark-x",
      "titre": "Candidatures inefficaces et peu de retours",
      "points": [
        "Vos CV et lettres de motivation n'attirent pas l'attention des recruteurs.",
        "Vous obtenez peu ou pas de réponses à vos candidatures.",
        "Vous ne savez pas si votre CV est bien lu par [les logiciels de tri des candidatures (ATS)](/cv-ats)."
      ]
    },
    {
      "icone": "bi bi-emoji-frown",
      "titre": "Difficultés à réussir vos entretiens",
      "points": [
        "Vous ressentez un stress important avant ou pendant les entretiens.",
        "Vous avez du mal à vous exprimer avec clarté et confiance.",
        "Vous n'arrivez pas à convaincre les recruteurs de votre valeur ajoutée."
      ]
    },
    {
      "icone": "bi bi-hourglass-split",
      "titre": "Recherches infructueuses et perte de motivation",
      "points": [
        "Votre recherche d'emploi dure depuis des mois sans résultat.",
        "Vous enchaînez les refus et cela impacte votre confiance et motivation.",
        "Vous êtes prêt(e) à abandonner ou à accepter un poste qui ne vous correspond pas."
      ]
    },
    {
      "icone": "bi bi-cash-stack",
      "titre": "Difficulté à négocier votre salaire et vos conditions",
      "points": [
        "Vous n'osez pas négocier par peur de perdre une opportunité.",
        "Vous acceptez des conditions peu avantageuses par manque d'assurance.",
        "Vous souhaitez obtenir un salaire à la hauteur de vos compétences."
      ]
    }
  ]
}

const ETAPES = [
  {
    "titre": "Diagnostic et Stratégie Personnalisée",
    "points": [
      "Analyse de votre parcours, compétences et objectifs professionnels.",
      "Évaluation de vos forces et axes d'amélioration pour structurer votre recherche.",
      "Définition d'un plan d'action ciblé pour postuler plus efficacement."
    ]
  },
  {
    "titre": "Optimisation de votre Candidature",
    "points": [
      "Création d'[un CV compatible avec les ATS](/cv-ats) et convaincant pour les recruteurs.",
      "Rédaction de lettres de motivation convaincantes, adaptées à chaque offre.",
      "Optimisation de votre profil LinkedIn pour maximiser votre visibilité."
    ]
  },
  {
    "titre": "Préparation aux Entretiens",
    "points": [
      "Techniques pour gérer le stress et gagner en assurance.",
      "Mises en situation et simulations d'entretiens avec des feedbacks personnalisés.",
      "Travail sur votre posture, votre discours et votre impact face aux recruteurs."
    ]
  },
  {
    "titre": "Développement de votre Réseau et Opportunités Cachées",
    "points": [
      "Stratégies pour se connecter avec les bons contacts et développer son réseau.",
      "Techniques de candidature spontanée et approche directe des recruteurs.",
      "Utilisation des plateformes et outils de networking pour maximiser les chances d'embauche."
    ]
  },
  {
    "titre": "Négociation Salariale et Conditions de Travail",
    "points": [
      "Comment évaluer sa valeur sur le marché de l'emploi ?",
      "Méthodes de négociation efficaces pour obtenir un meilleur package salarial.",
      "Simulation d'entretiens pour apprendre à défendre vos intérêts avec assurance."
    ]
  }
]

const EN_LIGNE = {
  titre: "Vos offres et votre coach, au même endroit",
  texte: "Dans votre espace, vous triez les offres qui correspondent à vos critères, vous préparez vos candidatures et vous suivez chaque étape avec votre coach.",
  captures: {
    ecran: CAPTURES_CONNECT.offres,
    alt: "RPAM Connect : la page Mes offres, avec les offres à trier, en préparation et envoyées",
    telephone: CAPTURES_CONNECT.coachTelephone,
    altTelephone: "Le message du coach après une séance, sur téléphone",
  },
}

const RESULTATS = [
  "Une recherche d'emploi plus efficace et ciblée.",
  "Un CV et un profil LinkedIn optimisés pour les recruteurs.",
  "Une préparation aux entretiens qui booste votre confiance.",
  "Des techniques de réseautage pour accéder aux opportunités cachées.",
  "Une meilleure capacité à négocier votre salaire et vos conditions."
]

const FORMATS = [
  {
    "icone": "bi bi-person-video3",
    "titre": "Coaching Individuel",
    "texte": "Séances personnalisées pour répondre à vos défis spécifiques.",
    "etiquette": "Personnalisé"
  },
  {
    "icone": "bi bi-people",
    "titre": "Ateliers Collectifs",
    "texte": "Sessions interactives en groupe pour partager et apprendre ensemble.",
    "etiquette": "Interactif"
  },
  {
    "icone": "bi bi-camera-video",
    "titre": "Simulations d'Entretiens",
    "texte": "Entraînement intensif avec mise en situation réelle et retours détaillés.",
    "etiquette": "Pratique"
  },
  {
    "icone": "bi bi-journal-text",
    "titre": "Ressources et Guides",
    "texte": "Templates de CV, fiches pratiques, stratégies de recherche d'emploi.",
    "etiquette": "Sur mesure"
  }
]

const RESSOURCES = {
  "intro": "Conseils pratiques pour optimiser vos candidatures et décrocher le poste qui vous correspond.",
  "cartes": [
    {
      "href": "/cv-ats",
      "icone": "fas fa-file-alt",
      "etiquette": "CV & Candidature",
      "titre": "Comment rédiger un CV qui passe les filtres ATS en 2026 ?",
      "texte": "Mots-clés, structure, format : optimisez votre CV pour les logiciels de recrutement et décrochez plus d'entretiens.",
      "action": "Lire le guide"
    },
    {
      "href": "/formation-ia",
      "icone": "fas fa-robot",
      "etiquette": "IA & Recrutement",
      "titre": "IA et marché de l'emploi : les compétences qui font la différence",
      "texte": "Comprendre les outils IA pour mieux valoriser votre profil et répondre aux attentes des recruteurs en 2026.",
      "action": "Lire le guide"
    }
  ],
  "liens": [
    {
      "href": "/blogs",
      "label": "Voir tous les articles du blog"
    },
    {
      "href": "/cv-ats",
      "label": "Guide CV & ATS"
    },
    {
      "href": "/linkedin-recruteurs",
      "label": "Guide LinkedIn recruteurs"
    }
  ]
}

export default function JobGetting() {
  return (
    <>
      <SEOHead
        title="Job Getting – Coaching emploi, CV &amp; entretiens | RPAM"
        description="Coaching emploi et recherche d'emploi avec RPAM : optimisation CV et profil LinkedIn, préparation aux entretiens d'embauche, reconversion professionnelle. Trouvez votre emploi idéal."
        canonical="https://www.rpam.fr/job-getting"
        schema={schema}
      />
      <PageAccompagnement
        nom="JobGetting"
        format="En ligne · sur RPAM Connect"
        titre={"JobGetting : le coaching emploi, CV et entretiens"}
        accroche={"Structurez votre recherche, améliorez votre CV et vos entretiens, avec un coach qui vous suit sur RPAM Connect."}
        principale={{"href": "https://connect.rpam.fr/register", "label": "Commencer sur RPAM Connect"}}
        secondaire={{"href": "/booking", "label": "Réserver un appel"}}
        bref={EN_BREF}
        pourVous={POUR_VOUS}
        etapes={ETAPES}
        enLigne={EN_LIGNE}
        resultats={RESULTATS}
        formats={FORMATS}
        faqs={FAQS}
        ressources={RESSOURCES}
        appel={{"titre": "Ne laissez plus votre recherche d'emploi", "accent": "au hasard !", "texte": "Avec RPAM, maximisez vos chances de décrocher le job qui vous correspond !", "connectDabord": true}}
      />
    </>
  )
}
