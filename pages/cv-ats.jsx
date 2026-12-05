import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "CV et ATS en 2026 – comment être sélectionné par les recruteurs | RPAM",
    "description": "Comprendre les logiciels ATS et optimiser votre CV pour passer les filtres automatiques. Mots-clés, format, structure : le guide complet RPAM pour décrocher plus d'entretiens.",
    "url": "https://www.rpam.fr/cv-ats",
    "publisher": ORGANIZATION_REF,
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
        { "@type": "ListItem", "position": 2, "name": "CV et ATS", "item": "https://www.rpam.fr/cv-ats" }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qu'est-ce qu'un ATS ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Un ATS (Applicant Tracking System) est un logiciel utilisé par les recruteurs pour gérer et filtrer les candidatures. Il analyse les CV automatiquement avant qu'un humain les lise, en recherchant des mots-clés correspondant à l'offre d'emploi." }
      },
      {
        "@type": "Question",
        "name": "Comment savoir si mon CV passe l'ATS ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Utilisez un format simple (Word ou PDF texte sans colonnes), intégrez les mots-clés exacts de l'offre, évitez les tableaux, images et polices exotiques. Adaptez votre CV à chaque offre pour maximiser votre score ATS." }
      },
      {
        "@type": "Question",
        "name": "Faut-il un CV différent pour chaque offre ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Oui. Il est recommandé d'adapter les mots-clés, le titre de poste et certaines formulations à chaque offre pour maximiser votre score ATS et attirer l'attention du recruteur." }
      },
      {
        "@type": "Question",
        "name": "Le CV ATS remplace-t-il le CV classique ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Non. Un CV ATS-compatible doit aussi être lisible et convaincant pour le recruteur humain. L'optimisation ATS garantit d'abord que votre CV est lu — ensuite votre contenu doit convaincre." }
      }
    ]
  }
]

const KPIS = [
  { value: '75%', label: 'des CV filtrés par ATS avant lecture humaine' },
  { value: '6 sec', label: 'temps moyen de lecture d\'un CV' },
  { value: '3×', label: 'plus de chances avec un CV ATS-optimisé' },
  { value: '80%', label: 'des offres traitées par ATS' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-filter', title: 'Filtre automatique', text: 'L\'ATS trie les candidatures avant toute lecture humaine. Un CV mal structuré est éliminé automatiquement, même si votre profil est excellent.' },
  { icon: 'fa-magnifying-glass', title: 'Analyse des mots-clés', text: 'Le logiciel compare les termes de votre CV avec ceux de l\'offre. Chaque mot-clé absent réduit votre score et vos chances d\'être sélectionné.' },
  { icon: 'fa-chart-bar', title: 'Score de pertinence', text: 'Chaque candidature reçoit un score. Seuls les CV dépassant le seuil défini par le recruteur sont transmis à un lecteur humain.' },
]

const STEPS = [
  { num: '1', title: 'Format simple (Word/PDF sans colonnes)', desc: 'Utilisez un document texte standard. Les mises en page complexes (colonnes, tableaux, zones de texte) perturbent la lecture automatique et font chuter votre score.' },
  { num: '2', title: 'Titre de poste identique à l\'offre', desc: 'Reprenez exactement l\'intitulé du poste mentionné dans l\'annonce. Un titre différent, même proche, peut ne pas être reconnu par l\'ATS.' },
  { num: '3', title: 'Mots-clés de l\'annonce intégrés', desc: 'Identifiez les compétences, outils et certifications cités dans l\'offre et intégrez-les naturellement dans vos expériences et votre résumé professionnel.' },
  { num: '4', title: 'Expériences en ordre chronologique inverse', desc: 'L\'ATS s\'attend à une structure standard : poste le plus récent en premier. Respectez ce format pour maximiser la lisibilité de votre parcours.' },
  { num: '5', title: 'Pas d\'images ni de tableaux complexes', desc: 'Photos, graphiques, icônes et tableaux ne sont pas lus par l\'ATS. Tout ce qui n\'est pas du texte pur est ignoré — ou pire, cause des erreurs de parsing.' },
]

const ERRORS = [
  { icon: 'fa-image', title: 'Photo intégrée dans le design', text: 'Une photo incorporée comme élément graphique bloque la lecture de l\'ATS. Si vous souhaitez inclure une photo, utilisez uniquement un simple fichier image standard en dehors du flux texte.' },
  { icon: 'fa-table-columns', title: 'Colonnes multiples', text: 'Les ATS lisent les CV de gauche à droite et de haut en bas, comme un flux de texte simple. Les mises en page à deux colonnes mélangent les informations et produisent un résultat illisible.' },
  { icon: 'fa-palette', title: 'Format graphique élaboré', text: 'Les templates visuels très travaillés (Canva, Indesign) sont esthétiques pour l\'œil humain mais incompatibles avec la lecture automatisée. Privilégiez la clarté au design.' },
  { icon: 'fa-ban', title: 'Manque de mots-clés', text: 'Ne pas reprendre les termes exacts de l\'offre est l\'erreur la plus fréquente. L\'ATS ne déduit pas les synonymes : si l\'offre dit « gestion de projet », votre CV doit contenir ces mots précis.' },
]

const FAQS = [
  {
    id: 'faq1',
    q: 'Qu\'est-ce qu\'un ATS ?',
    a: 'Un ATS (Applicant Tracking System) est un logiciel utilisé par les recruteurs pour gérer et filtrer les candidatures. Il analyse les CV automatiquement avant qu\'un humain les lise, en recherchant des mots-clés correspondant à l\'offre d\'emploi.',
  },
  {
    id: 'faq2',
    q: 'Comment savoir si mon CV passe l\'ATS ?',
    a: 'Utilisez un format simple (Word ou PDF texte sans colonnes), intégrez les mots-clés exacts de l\'offre, évitez les tableaux, images et polices exotiques. Adaptez votre CV à chaque offre pour maximiser votre score ATS.',
  },
  {
    id: 'faq3',
    q: 'Faut-il un CV différent pour chaque offre ?',
    a: 'Oui. Il est recommandé d\'adapter les mots-clés, le titre de poste et certaines formulations à chaque offre pour maximiser votre score ATS et attirer l\'attention du recruteur.',
  },
  {
    id: 'faq4',
    q: 'Le CV ATS remplace-t-il le CV classique ?',
    a: 'Non. Un CV ATS-compatible doit aussi être lisible et convaincant pour le recruteur humain. L\'optimisation ATS garantit d\'abord que votre CV est lu — ensuite votre contenu doit convaincre.',
  },
]

export async function getStaticProps() {
  return {
    props: { articles: choisirPourGuide(await fetchArticles(), ["cv", "ats", "candidature", "emploi", "recruteurs"]) },
    revalidate: 300,
  }
}

export default function CvAts({ articles }) {
  return (
    <>
      <SEOHead
        title="CV et ATS en 2026 : comment être sélectionné par les recruteurs | RPAM"
        description="Comprendre les logiciels ATS et optimiser votre CV pour passer les filtres automatiques. Mots-clés, format, structure : le guide complet RPAM pour décrocher plus d'entretiens."
        canonical="https://www.rpam.fr/cv-ats"
        schema={schema}
      />
      <PageGuide
        adresse="/cv-ats"
        rubrique="CV & ATS"
        icone="fas fa-file-alt"
        arc="cyan"
        titre={"CV et ATS en 2026 : être sélectionné par les recruteurs"}
        chapo={"75 % des CV ne sont jamais lus par un humain. Apprenez à optimiser votre candidature pour passer les filtres automatiques et décrocher plus d'entretiens."}
        action={"Optimiser mon CV avec RPAM"}
        service={{ href: "/job-getting", label: "Découvrir Job Getting" }}
        chiffres={KPIS}
        comprendre={{
          surtitre: "Comprendre",
          titre: "Qu'est-ce qu'un ATS ?",
          texte: "Un ATS (Applicant Tracking System) est un logiciel de gestion des candidatures qui analyse et filtre les CV automatiquement selon des critères prédéfinis.",
          blocs: CONTENT_BLOCKS,
        }}
        etapes={{
          surtitre: "Méthode",
          titre: "Les 5 règles d'un CV ATS-compatible",
          texte: "Suivez ces règles pour maximiser votre score et garantir que votre candidature atteigne un recruteur humain.",
          liste: STEPS,
        }}
        points={{
          surtitre: "Erreurs fréquentes",
          titre: "Les erreurs qui bloquent votre CV",
          texte: "Ces erreurs courantes font chuter votre score ATS et empêchent votre candidature d'être transmise à un recruteur.",
          alerte: true,
          liste: ERRORS.map((e) => ({ icon: e.icon, titre: e.title, texte: e.text })),
        }}
        articles={articles}
        services={[
          { href: "/job-getting", icon: "fa-briefcase", titre: "Job Getting", texte: "Candidatures, CV ATS et préparation aux entretiens pour décrocher votre poste." },
          { href: "/guidance", icon: "fa-compass", titre: "Guidance", texte: "Bilan de compétences et orientation professionnelle personnalisée." },
          { href: "/booking", icon: "fa-calendar-alt", titre: "Consultation gratuite", texte: "Faites auditer votre CV par un expert RPAM." },
        ]}
        faqTitre={"Tout savoir sur les CV et les ATS"}
        faqs={FAQS}
        appel={{
          titre: "Prêt(e) à décrocher",
          accent: "plus d'entretiens ?",
          texte: "Nos experts RPAM auditent votre CV, l'optimisent pour les ATS et vous accompagnent jusqu'à la signature de votre contrat.",
        }}
      />
    </>
  )
}
