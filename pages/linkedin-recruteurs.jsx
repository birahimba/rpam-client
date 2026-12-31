import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

// Les questions affichées sont celles déclarées aux moteurs de recherche : le schema FAQPage en dérive.
const FAQS = [
  {
    id: 'faq1',
    q: 'Comment être contacté par les recruteurs sur LinkedIn ?',
    a: 'Optimisez votre titre professionnel avec des mots-clés métier, complétez toutes les sections de votre profil, publiez régulièrement et activez la mention \'Open to Work\' si vous êtes en recherche active.',
  },
  {
    id: 'faq2',
    q: 'Quelle est la fréquence idéale de publication sur LinkedIn ?',
    a: 'Il n\'existe pas de fréquence idéale universelle. La plupart des guides spécialisés recommandent 2 à 5 publications par semaine, mais les résultats varient selon votre audience. Ce qui compte, c\'est une cadence que vous pouvez tenir : un post régulier vaut mieux que dix posts en une semaine puis le silence.',
  },
  {
    id: 'faq3',
    q: 'LinkedIn Premium est-il indispensable ?',
    a: 'Non. Un profil gratuit bien optimisé reste très efficace pour être contacté par les recruteurs. LinkedIn Premium offre des avantages supplémentaires (qui a vu votre profil, InMail...) mais n\'est pas indispensable pour commencer.',
  },
  {
    id: 'faq4',
    q: 'Combien de connexions faut-il sur LinkedIn ?',
    a: 'Il n\'y a pas de nombre magique. LinkedIn affiche « 500+ » au-delà de 500 connexions, sans annoncer que ce seuil améliore votre classement dans les recherches. Privilégiez la qualité à la quantité : des connexions pertinentes (recruteurs, pairs, clients potentiels) ont plus de valeur qu\'un grand nombre de connexions sans lien avec votre domaine.',
  },
]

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
    "mainEntity": FAQS.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }
]

// Seuls figurent des éléments que la page établit ou qui sont recommandés par la plupart des guides.
// Retirés faute de source :
//  - « 3× plus de vues avec profil complet » : les chiffres que LinkedIn publie portent sur la photo
//    de profil, pas sur un profil complet ;
//  - « 87 % des recruteurs utilisent LinkedIn » : enquête américaine de Jobvite (2011 ou 2015 selon
//    les sources), sans équivalent français trouvé ;
//  - « 500+ connexions recommandées » : « 500+ » est un seuil d'affichage de LinkedIn, qui n'annonce
//    aucun gain de classement ;
//  - « 1/sem. fréquence idéale » : contredit par la FAQ de la page et par les guides, qui disent 2 à 5.
const KPIS = [
  { value: '5', label: 'éléments clés d\'un profil optimisé' },
  { value: '4', label: 'leviers pour gagner en visibilité' },
  { value: '2 à 5', label: 'publications par semaine : la fourchette la plus souvent recommandée' },
  { value: 'Gratuit', label: 'un profil gratuit bien optimisé suffit pour commencer' },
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
  { num: '4', title: 'Expériences détaillées avec résultats', desc: 'Ne listez pas vos responsabilités — décrivez vos réalisations avec des chiffres. "Augmenté le CA de 20%" est plus convaincant que "responsable du développement commercial". Gardez la même cohérence dans [votre CV, lui aussi lu par des logiciels](/cv-ats).' },
  // Étape 5 : aucun nombre de compétences. La plupart des sources parlent de 3 compétences mises en avant,
  // une seule de 10, et la limite totale (50 ou 100) varie ; les pages d'aide de LinkedIn n'ont pas pu être lues.
  { num: '5', title: 'Compétences sélectionnées', desc: 'Mettez en avant les compétences principales que LinkedIn affiche en tête de la section : choisissez des termes recherchés dans votre secteur, proches des [mots-clés de votre CV](/cv-ats), puis complétez la liste avec des compétences que vous maîtrisez réellement. Les compétences validées par vos pairs renforcent votre crédibilité.' },
]

const VISIBILITY_TIPS = [
  { icon: 'fa-pen-to-square', label: 'Publier régulièrement', desc: 'Partagez votre expertise, vos réflexions et vos actualités sectorielles. Mieux vaut une cadence tenable (la plupart des guides recommandent 2 à 5 publications par semaine) qu\'un pic suivi d\'un silence.', color: '#005153' },
  { icon: 'fa-comment', label: 'Commenter intelligemment', desc: 'Commentez les publications de recruteurs, de leaders d\'opinion et de collègues. Des commentaires pertinents exposent votre profil à de nouveaux réseaux.', color: '#ecab23' },
  { icon: 'fa-user-plus', label: 'Développer son réseau', desc: 'Connectez-vous chaque semaine avec des recruteurs, des pairs et des clients potentiels dans votre secteur. Un message personnalisé augmente le taux d\'acceptation.', color: '#005153' },
  { icon: 'fa-thumbs-up', label: 'Interagir avec les recruteurs', desc: 'Likez et commentez les publications des recruteurs que vous ciblez. Vous restez dans leur radar et créez une relation avant même d\'envoyer une candidature.', color: '#ecab23' },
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
        chapo={"LinkedIn est l'un des outils que les recruteurs utilisent pour trouver des candidats. Optimisez votre profil, développez votre visibilité et laissez les opportunités venir à vous."}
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
