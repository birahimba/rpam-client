import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Être contacté par les recruteurs sur LinkedIn en 2026 | RPAM",
    "description": "Comment optimiser votre profil LinkedIn pour attirer les recruteurs en 2026. Titre, résumé, mots-clés, compétences, publication : le guide complet RPAM pour votre visibilité professionnelle.",
    "url": "https://www.rpam.fr/linkedin-recruteurs",
    "publisher": ORGANIZATION_REF,
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
        { "@type": "ListItem", "position": 2, "name": "LinkedIn & Recruteurs", "item": "https://www.rpam.fr/linkedin-recruteurs" }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Comment être contacté par les recruteurs sur LinkedIn ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Optimisez votre titre professionnel avec des mots-clés métier, complétez toutes les sections de votre profil, publiez régulièrement et activez la mention 'Open to Work' si vous êtes en recherche active." }
      },
      {
        "@type": "Question",
        "name": "Quelle est la fréquence idéale de publication sur LinkedIn ?",
        "acceptedAnswer": { "@type": "Answer", "text": "1 à 3 publications par semaine est optimal pour rester visible sans surcharger votre réseau. La régularité prime sur la fréquence : un post hebdomadaire régulier vaut mieux que 10 posts en une semaine puis le silence." }
      },
      {
        "@type": "Question",
        "name": "LinkedIn Premium est-il indispensable ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Non. Un profil gratuit bien optimisé reste très efficace pour être contacté par les recruteurs. LinkedIn Premium offre des avantages supplémentaires (qui a vu votre profil, InMail...) mais n'est pas indispensable pour commencer." }
      },
      {
        "@type": "Question",
        "name": "Combien de connexions faut-il sur LinkedIn ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Visez 500+ connexions dans votre secteur pour améliorer votre visibilité. Privilégiez la qualité à la quantité : des connexions pertinentes (recruteurs, pairs, clients potentiels) ont plus de valeur qu'un grand nombre de connexions sans lien avec votre domaine." }
      }
    ]
  }
]

// Retiré : « 3× plus de vues avec profil complet ». Aucune source ne l'établit : les chiffres
// que LinkedIn publie portent sur la photo de profil (jusqu'à 2× plus de vues selon son centre
// d'aide), pas sur un profil complet, et ils n'ont pas pu être relus à la source.
const KPIS = [
  { value: '87%', label: 'des recruteurs utilisent LinkedIn' },
  { value: '500+', label: 'connexions recommandées' },
  { value: '5', label: 'éléments clés d\'un profil optimisé' },
  { value: '1/sem.', label: 'fréquence idéale de publication' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-magnifying-glass', title: 'Moteur de recherche pro', text: 'Les recruteurs utilisent LinkedIn comme un moteur de recherche de candidats. Un profil optimisé avec les bons mots-clés apparaît dans leurs résultats au bon moment.' },
  { icon: 'fa-envelope', title: 'Contact direct recruteurs', text: 'LinkedIn permet aux recruteurs de vous contacter directement, sans que votre CV soit en circulation. C\'est une candidature passive qui travaille pour vous en permanence.' },
  { icon: 'fa-star', title: 'Vitrine permanente', text: 'Contrairement à un CV envoyé à une offre précise, votre profil LinkedIn est visible 24h/24. Il présente votre parcours, vos réalisations et votre valeur ajoutée à tout moment.' },
  { icon: 'fa-network-wired', title: 'Réseau actif', text: 'LinkedIn vous connecte à des recruteurs, des pairs et des décideurs dans votre secteur. Un réseau actif multiplie les opportunités d\'emploi, de partenariat et de recommandation.' },
]

const STEPS = [
  { num: '1', title: 'Photo professionnelle', desc: 'Votre photo est le premier élément vu par les recruteurs. Un fond neutre, une tenue professionnelle et un sourire naturel améliorent significativement le taux de contact.' },
  { num: '2', title: 'Titre avec mots-clés', desc: 'Le titre de votre profil apparaît dans les résultats de recherche. Intégrez votre intitulé de poste exact, vos compétences clés et votre secteur pour être trouvé par les bons recruteurs.' },
  { num: '3', title: 'Résumé impactant (qui / valeur / objectif)', desc: 'La section "À propos" est votre pitch professionnel. Décrivez qui vous êtes, la valeur que vous apportez et vos objectifs professionnels en 3 à 5 phrases percutantes.' },
  { num: '4', title: 'Expériences détaillées avec résultats', desc: 'Ne listez pas vos responsabilités — décrivez vos réalisations avec des chiffres. "Augmenté le CA de 20%" est plus convaincant que "responsable du développement commercial".' },
  { num: '5', title: 'Compétences sélectionnées', desc: 'Choisissez jusqu\'à 5 compétences principales correspondant aux mots-clés recherchés dans votre secteur. Les compétences validées par vos pairs renforcent votre crédibilité.' },
]

const VISIBILITY_TIPS = [
  { icon: 'fa-pen-to-square', label: 'Publier régulièrement', desc: 'Partagez votre expertise, vos réflexions et vos actualités sectorielles. Une publication par semaine suffit pour rester visible dans le fil des recruteurs.', color: '#005153' },
  { icon: 'fa-comment', label: 'Commenter intelligemment', desc: 'Commentez les publications de recruteurs, de leaders d\'opinion et de collègues. Des commentaires pertinents exposent votre profil à de nouveaux réseaux.', color: '#ecab23' },
  { icon: 'fa-user-plus', label: 'Développer son réseau', desc: 'Connectez-vous chaque semaine avec des recruteurs, des pairs et des clients potentiels dans votre secteur. Un message personnalisé augmente le taux d\'acceptation.', color: '#005153' },
  { icon: 'fa-thumbs-up', label: 'Interagir avec les recruteurs', desc: 'Likez et commentez les publications des recruteurs que vous ciblez. Vous restez dans leur radar et créez une relation avant même d\'envoyer une candidature.', color: '#ecab23' },
]

const FAQS = [
  {
    id: 'faq1',
    q: 'Comment être contacté par les recruteurs sur LinkedIn ?',
    a: 'Optimisez votre titre professionnel avec des mots-clés métier, complétez toutes les sections de votre profil, publiez régulièrement et activez la mention \'Open to Work\' si vous êtes en recherche active.',
  },
  {
    id: 'faq2',
    q: 'Quelle est la fréquence idéale de publication sur LinkedIn ?',
    a: '1 à 3 publications par semaine est optimal pour rester visible sans surcharger votre réseau. La régularité prime sur la fréquence : un post hebdomadaire régulier vaut mieux que 10 posts en une semaine puis le silence.',
  },
  {
    id: 'faq3',
    q: 'LinkedIn Premium est-il indispensable ?',
    a: 'Non. Un profil gratuit bien optimisé reste très efficace pour être contacté par les recruteurs. LinkedIn Premium offre des avantages supplémentaires (qui a vu votre profil, InMail...) mais n\'est pas indispensable pour commencer.',
  },
  {
    id: 'faq4',
    q: 'Combien de connexions faut-il sur LinkedIn ?',
    a: 'Visez 500+ connexions dans votre secteur pour améliorer votre visibilité. Privilégiez la qualité à la quantité : des connexions pertinentes (recruteurs, pairs, clients potentiels) ont plus de valeur qu\'un grand nombre de connexions sans lien avec votre domaine.',
  },
]

export async function getStaticProps() {
  return {
    props: { articles: choisirPourGuide(await fetchArticles(), ["linkedin", "recruteurs", "réseau", "emploi"]) },
    revalidate: 300,
  }
}

export default function LinkedinRecruteurs({ articles }) {
  return (
    <>
      <SEOHead
        title="Être contacté par les recruteurs sur LinkedIn en 2026 | RPAM"
        description="Comment optimiser votre profil LinkedIn pour attirer les recruteurs en 2026. Titre, résumé, mots-clés, compétences, publication : le guide complet RPAM pour votre visibilité professionnelle."
        canonical="https://www.rpam.fr/linkedin-recruteurs"
        schema={schema}
      />
      <PageGuide
        adresse="/linkedin-recruteurs"
        rubrique="LinkedIn & Recruteurs"
        icone="fab fa-linkedin"
        arc="ambre"
        titre={"Être contacté par les recruteurs sur LinkedIn en 2026"}
        chapo={"87 % des recruteurs utilisent LinkedIn pour trouver leurs candidats. Optimisez votre profil, développez votre visibilité et laissez les opportunités venir à vous."}
        action={"Optimiser mon LinkedIn avec RPAM"}
        service={{ href: "/job-getting", label: "Découvrir Job Getting" }}
        chiffres={KPIS}
        comprendre={{
          surtitre: "Comprendre",
          titre: "Pourquoi LinkedIn est incontournable en 2026",
          texte: "LinkedIn est devenu la plateforme de référence pour les recruteurs. Ne pas y être optimisé, c'est manquer des opportunités chaque jour.",
          blocs: CONTENT_BLOCKS,
        }}
        etapes={{
          surtitre: "Méthode",
          titre: "Les 5 éléments clés d'un profil optimisé",
          texte: "Un profil complet et optimisé se trouve plus facilement dans les recherches des recruteurs. Voici les cinq éléments à soigner en priorité.",
          liste: STEPS,
        }}
        points={{
          surtitre: "Visibilité",
          titre: "Comment augmenter sa visibilité ?",
          texte: "Un profil optimisé est le point de départ. La régularité et l'engagement sont ce qui vous rend visible aux recruteurs sur le long terme.",
          liste: VISIBILITY_TIPS.map((t) => ({ icon: t.icon, titre: t.label, texte: t.desc })),
        }}
        articles={articles}
        services={[
          { href: "/job-getting", icon: "fa-briefcase", titre: "Job Getting", texte: "CV, LinkedIn et entretiens : un accompagnement complet pour décrocher votre poste." },
          { href: "/up-training", icon: "fa-chart-line", titre: "Up Training", texte: "Développez les compétences qui valorisent votre profil LinkedIn." },
          { href: "/booking", icon: "fa-calendar-alt", titre: "Consultation gratuite", texte: "Auditez votre profil LinkedIn avec un expert RPAM." },
        ]}
        faqTitre={"Tout savoir sur LinkedIn et les recruteurs"}
        faqs={FAQS}
        appel={{
          titre: "Prêt(e) à être contacté(e)",
          accent: "par les recruteurs ?",
          texte: "Nos experts RPAM auditent votre profil LinkedIn, l'optimisent avec les bons mots-clés et vous accompagnent jusqu'à votre prochain poste.",
        }}
      />
    </>
  )
}
