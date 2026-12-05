import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Se former à l'intelligence artificielle au travail en 2026 | RPAM",
    "description": "Guide complet pour se former à l'IA sans être développeur. Outils, compétences, formations : RPAM vous accompagne dans votre montée en compétences sur l'intelligence artificielle.",
    "url": "https://www.rpam.fr/formation-ia",
    "publisher": ORGANIZATION_REF,
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://www.rpam.fr/" },
        { "@type": "ListItem", "position": 2, "name": "Formation IA", "item": "https://www.rpam.fr/formation-ia" }
      ]
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Faut-il savoir coder pour utiliser l'IA au travail ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Non. La majorité des outils IA professionnels sont accessibles sans compétences techniques. Le prompt engineering, l'utilisation d'assistants conversationnels et les outils IA sectoriels ne nécessitent pas de programmation." }
      },
      {
        "@type": "Question",
        "name": "Combien de temps faut-il pour se former à l'IA ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Quelques semaines de pratique régulière suffisent pour maîtriser les usages essentiels : rédaction assistée, analyse de documents, automatisation simple. RPAM propose des formations adaptées à votre niveau et votre secteur." }
      },
      {
        "@type": "Question",
        "name": "L'IA va-t-elle remplacer mon métier ?",
        "acceptedAnswer": { "@type": "Answer", "text": "L'IA transforme les métiers plutôt qu'elle ne les remplace entièrement. Les professionnels qui maîtrisent ces outils ont un avantage concurrentiel. Mieux vaut apprendre à travailler avec l'IA qu'attendre que l'adaptation soit forcée." }
      },
      {
        "@type": "Question",
        "name": "Quels secteurs sont les plus concernés par l'IA ?",
        "acceptedAnswer": { "@type": "Answer", "text": "Le marketing, les RH, la formation, la communication, le commerce, la gestion et bien d'autres secteurs utilisent déjà des outils IA au quotidien. Quasi tous les métiers sont impactés à des degrés divers." }
      }
    ]
  }
]

const KPIS = [
  { value: '40%', label: 'des emplois transformés par l\'IA d\'ici 2030' },
  { value: '3 sem.', label: 'pour maîtriser les bases' },
  { value: '85%', label: 'des entreprises utilisent déjà l\'IA' },
  { value: '2× plus', label: 'productif avec les bons outils IA' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-rocket', title: 'Productivité', text: 'Les outils IA automatisent les tâches répétitives et amplifient votre capacité de production. Rédigez, analysez et organisez deux fois plus vite.' },
  { icon: 'fa-trophy', title: 'Avantage concurrentiel', text: 'Les professionnels qui maîtrisent l\'IA se démarquent sur le marché du travail et apportent une valeur ajoutée immédiatement perceptible par leurs employeurs et clients.' },
  { icon: 'fa-chart-line', title: 'Adaptation au marché', text: 'Le marché du travail évolue vite. Se former à l\'IA aujourd\'hui, c\'est anticiper les exigences de demain et rester employable dans tous les secteurs.' },
  { icon: 'fa-lightbulb', title: 'Créer de la valeur', text: 'L\'IA ne remplace pas la créativité humaine : elle l\'amplifie. Apprenez à combiner votre expertise métier avec les capacités des outils pour créer plus de valeur.' },
]

const STEPS = [
  { num: '1', title: 'Prompt engineering', desc: 'Formuler des instructions précises est la compétence clé de l\'IA. Apprendre à structurer vos demandes vous permet d\'obtenir des résultats pertinents, fiables et réutilisables rapidement.' },
  { num: '2', title: 'Outils IA sectoriels', desc: 'Chaque secteur dispose d\'outils IA adaptés : rédaction et marketing, analyse de données RH, design assisté, gestion de projet. Identifiez et maîtrisez ceux qui correspondent à votre métier.' },
  { num: '3', title: 'Esprit critique', desc: 'Vérifier, affiner et adapter les résultats générés par l\'IA est une compétence essentielle. L\'IA se trompe — votre jugement professionnel reste la meilleure garantie de qualité.' },
]

const TOOLS = [
  { icon: 'fa-comments', label: 'Assistants conversationnels', desc: 'ChatGPT, Claude, Gemini : posez des questions, rédigez des documents, analysez des textes et obtenez de l\'aide en langage naturel.', color: '#005153' },
  { icon: 'fa-pen-to-square', label: 'Outils de rédaction', desc: 'Jasper, Copy.ai, Notion AI : générez des contenus marketing, des emails professionnels et des rapports en quelques secondes.', color: '#ecab23' },
  { icon: 'fa-table', label: 'Analyse de données', desc: 'Excel IA, Google Sheets IA, Julius : interprétez vos données, générez des graphiques et des synthèses sans maîtriser les formules complexes.', color: '#005153' },
  { icon: 'fa-image', label: 'Création visuelle', desc: 'Midjourney, DALL·E, Adobe Firefly : générez des visuels professionnels pour vos présentations, réseaux sociaux et communications.', color: '#ecab23' },
]

const FAQS = [
  {
    id: 'faq1',
    q: 'Faut-il savoir coder pour utiliser l\'IA au travail ?',
    a: 'Non. La majorité des outils IA professionnels sont accessibles sans compétences techniques. Le prompt engineering, l\'utilisation d\'assistants conversationnels et les outils IA sectoriels ne nécessitent pas de programmation.',
  },
  {
    id: 'faq2',
    q: 'Combien de temps faut-il pour se former à l\'IA ?',
    a: 'Quelques semaines de pratique régulière suffisent pour maîtriser les usages essentiels : rédaction assistée, analyse de documents, automatisation simple. RPAM propose des formations adaptées à votre niveau et votre secteur.',
  },
  {
    id: 'faq3',
    q: 'L\'IA va-t-elle remplacer mon métier ?',
    a: 'L\'IA transforme les métiers plutôt qu\'elle ne les remplace entièrement. Les professionnels qui maîtrisent ces outils ont un avantage concurrentiel. Mieux vaut apprendre à travailler avec l\'IA qu\'attendre que l\'adaptation soit forcée.',
  },
  {
    id: 'faq4',
    q: 'Quels secteurs sont les plus concernés par l\'IA ?',
    a: 'Le marketing, les RH, la formation, la communication, le commerce, la gestion et bien d\'autres secteurs utilisent déjà des outils IA au quotidien. Quasi tous les métiers sont impactés à des degrés divers.',
  },
]

export async function getStaticProps() {
  return {
    props: { articles: choisirPourGuide(await fetchArticles(), ["ia", "intelligence artificielle", "formation", "compétences"]) },
    revalidate: 300,
  }
}

export default function FormationIa({ articles }) {
  return (
    <>
      <SEOHead
        title="Se former à l'intelligence artificielle au travail en 2026 | RPAM"
        description="Guide complet pour se former à l'IA sans être développeur. Outils, compétences, formations : RPAM vous accompagne dans votre montée en compétences sur l'intelligence artificielle."
        canonical="https://www.rpam.fr/formation-ia"
        schema={schema}
      />
      <PageGuide
        adresse="/formation-ia"
        rubrique="Intelligence artificielle"
        icone="fas fa-robot"
        arc="sarcelle"
        titre={"Se former à l'intelligence artificielle au travail en 2026"}
        chapo={"Aucune compétence technique requise. Découvrez les outils, les compétences et la méthode pour intégrer l'IA dans votre quotidien professionnel et prendre une longueur d'avance."}
        action={"Me former à l'IA avec RPAM"}
        service={{ href: "/up-training", label: "Découvrir Up Training" }}
        chiffres={KPIS}
        comprendre={{
          surtitre: "Enjeux",
          titre: "Pourquoi se former à l'IA ?",
          texte: "L'intelligence artificielle transforme tous les secteurs. Se former aujourd'hui n'est plus un luxe — c'est un avantage concurrentiel décisif pour votre carrière.",
          blocs: CONTENT_BLOCKS,
        }}
        etapes={{
          surtitre: "Compétences",
          titre: "Les compétences IA à développer",
          texte: "Trois compétences fondamentales vous permettront de tirer parti de l'IA dans n'importe quel contexte professionnel.",
          liste: STEPS,
        }}
        points={{
          surtitre: "Outils 2026",
          titre: "Quels outils IA maîtriser en priorité ?",
          texte: "Quatre catégories d'outils IA couvrent l'essentiel des besoins professionnels, quel que soit votre secteur.",
          liste: TOOLS.map((t) => ({ icon: t.icon, titre: t.label, texte: t.desc })),
        }}
        articles={articles}
        services={[
          { href: "/up-training", icon: "fa-chart-line", titre: "Up Training", texte: "Formations sur mesure pour développer vos compétences clés, y compris l'IA." },
          { href: "/guidance", icon: "fa-compass", titre: "Guidance", texte: "Bilan de compétences et orientation pour intégrer l'IA dans votre projet de carrière." },
          { href: "/booking", icon: "fa-calendar-alt", titre: "Consultation gratuite", texte: "Échangeons sur votre projet de montée en compétences IA." },
        ]}
        faqTitre={"Tout savoir sur la formation IA"}
        faqs={FAQS}
        appel={{
          titre: "Prêt(e) à intégrer l'IA",
          accent: "dans votre quotidien professionnel ?",
          texte: "Nos formateurs RPAM vous accompagnent avec un programme adapté à votre niveau, votre secteur et vos objectifs concrets.",
        }}
      />
    </>
  )
}
