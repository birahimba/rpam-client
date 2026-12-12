import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

// Les questions reprennent des requêtes réellement tapées avant d'arriver sur la page
// (Search Console) : « cv ats c'est quoi », « parsing cv », « test cv ats »…
// Le schema FAQPage en dérive : une seule source, aucune dérive possible entre les deux.
const FAQS = [
  {
    id: 'faq1',
    q: 'Qu\'est-ce qu\'un ATS ?',
    a: 'Un ATS (Applicant Tracking System) est un logiciel utilisé par les recruteurs pour gérer les candidatures. Il centralise les CV, en extrait les informations et peut les classer ou les filtrer selon des critères réglés par le recruteur, comme les mots-clés de l\'offre d\'emploi.',
  },
  {
    id: 'faq2',
    q: 'Qu\'est-ce qu\'un CV ATS ?',
    a: 'Un CV ATS est un CV conçu pour être lu correctement par un logiciel de suivi des candidatures : texte réel (pas d\'image), structure simple, intitulés de rubriques classiques et mots-clés de l\'offre. Ce n\'est pas un format officiel, c\'est un CV que la machine comprend aussi bien que l\'humain.',
  },
  {
    id: 'faq3',
    q: 'Comment savoir si mon CV passe l\'ATS ?',
    a: 'Utilisez un format simple (Word ou PDF texte sans colonnes), intégrez les mots-clés exacts de l\'offre, évitez les tableaux, images et polices exotiques. Adaptez votre CV à chaque offre pour maximiser votre score ATS.',
  },
  {
    id: 'faq4',
    q: 'Comment tester son CV avant de postuler ?',
    a: 'Copiez-collez le contenu de votre CV dans un éditeur de texte brut : si l\'ordre des rubriques est mélangé ou si du texte manque, un ATS aura le même problème. Comparez ensuite les mots-clés de l\'offre avec ceux de votre CV. Vous pouvez aussi faire auditer votre CV par un conseiller RPAM lors d\'une consultation gratuite.',
  },
  {
    id: 'faq5',
    q: 'Qu\'est-ce que le parsing de CV ?',
    a: 'Le parsing est l\'étape où l\'ATS extrait automatiquement les informations de votre CV (coordonnées, expériences, formations, compétences) pour les ranger dans des champs. Un CV en colonnes, en image ou aux intitulés originaux est mal « parsé » : l\'information est alors perdue ou mal classée.',
  },
  {
    id: 'faq6',
    q: 'Un ATS rejette-t-il vraiment 75 % des CV ?',
    a: 'Non : ce chiffre circule depuis des années, mais il vient d\'un argumentaire commercial de 2012 et n\'a jamais eu d\'étude à l\'appui. Des enquêtes auprès de recruteurs indiquent que l\'ATS n\'écarte généralement pas un CV de lui-même : il centralise et classe les candidatures, et applique les filtres que le recruteur a réglés (une question éliminatoire, par exemple). L\'enjeu reste le même : un CV lisible par l\'outil et proche de l\'offre remonte plus facilement dans le classement.',
  },
  {
    id: 'faq7',
    q: 'PDF ou Word : quel format pour un CV ATS ?',
    a: 'Les deux conviennent tant que le fichier contient du vrai texte. Suivez d\'abord la consigne de l\'offre si elle en donne une. Évitez les PDF exportés comme une image ou depuis un outil de design, ainsi que les polices décoratives, et gardez des titres de rubriques classiques (Expérience professionnelle, Formation, Compétences).',
  },
  {
    id: 'faq8',
    q: 'Faut-il un CV différent pour chaque offre ?',
    a: 'Oui. Il est recommandé d\'adapter les mots-clés, le titre de poste et certaines formulations à chaque offre pour maximiser votre score ATS et attirer l\'attention du recruteur.',
  },
  {
    id: 'faq9',
    q: 'Le CV ATS remplace-t-il le CV classique ?',
    a: 'Non. Un CV ATS-compatible doit aussi être lisible et convaincant pour le recruteur humain. L\'optimisation ATS garantit d\'abord que votre CV est lu — ensuite votre contenu doit convaincre.',
  },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "CV ATS 2026 : optimiser son CV pour passer les filtres | RPAM",
    "description": "Qu'est-ce qu'un CV ATS ? Format, mots-clés, erreurs à éviter : le guide RPAM pour optimiser votre CV, passer les logiciels de tri et être lu.",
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
    "mainEntity": FAQS.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }
]

// Seuls figurent des chiffres dont la source est identifiée. Retirés : « 75 % des CV filtrés
// avant lecture humaine » (argument commercial de 2012, jamais appuyé par une étude et démenti
// par des recruteurs), « 3× plus de chances » et « 80 % des offres », introuvables.
const KPIS = [
  { value: '7,4 s', label: 'pour le premier tri d\'un CV par un recruteur (The Ladders, 2018)' },
  { value: '> 97 %', label: 'des entreprises du Fortune 500 ont un ATS (Jobscan, États-Unis)' },
  { value: '5', label: 'règles pour un CV lisible par un ATS' },
  { value: '4', label: 'erreurs fréquentes à éviter' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-filter', title: 'Tri et filtres', text: 'L\'ATS centralise et classe les candidatures. Selon le réglage du recruteur, il peut aussi appliquer des filtres (mots-clés, diplôme, disponibilité). Un CV mal structuré risque d\'être mal lu, donc mal classé.' },
  { icon: 'fa-magnifying-glass', title: 'Analyse des mots-clés', text: 'Beaucoup d\'outils comparent les termes de votre CV avec ceux de l\'offre. Un mot-clé absent, c\'est une occasion manquée de remonter dans le classement.' },
  { icon: 'fa-chart-bar', title: 'Score de pertinence', text: 'Selon les outils, chaque candidature peut recevoir un score de correspondance avec l\'offre. Le recruteur s\'en sert pour classer les profils : plus votre CV reprend les termes de l\'offre, mieux il remonte.' },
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
  { icon: 'fa-ban', title: 'Manque de mots-clés', text: 'Ne pas reprendre les termes exacts de l\'offre est l\'erreur la plus fréquente. Beaucoup d\'ATS cherchent les termes exacts et déduisent mal les synonymes : si l\'offre dit « gestion de projet », votre CV doit contenir ces mots précis.' },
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
        title="CV ATS 2026 : optimiser son CV pour passer les filtres | RPAM"
        description="Qu'est-ce qu'un CV ATS ? Format, mots-clés, erreurs à éviter : le guide RPAM pour optimiser votre CV, passer les logiciels de tri et être lu."
        canonical="https://www.rpam.fr/cv-ats"
        schema={schema}
      />
      <PageGuide
        adresse="/cv-ats"
        rubrique="CV & ATS"
        icone="fas fa-file-alt"
        arc="cyan"
        titre={"CV ATS en 2026 : optimiser son CV pour être sélectionné"}
        chapo={"De nombreux recruteurs trient leurs candidatures avec un logiciel (ATS). Apprenez à rendre votre CV lisible par ces outils, et pertinent pour l'offre, pour décrocher plus d'entretiens."}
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
