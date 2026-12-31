import SEOHead from '../components/SEOHead'
import PageGuide from '../components/guide/PageGuide'
import { choisirPourGuide } from '../components/guide/articles'
import { fetchArticles } from '../lib/blog-api'
import { ORGANIZATION_REF } from '../lib/organization'

// Les questions affichées sont celles déclarées aux moteurs de recherche : le schema FAQPage en dérive.
// Seuls figurent des chiffres attribués à leur source. Retirés faute de source ou parce qu'inexacts :
//  - « 40 % des emplois transformés par l'IA d'ici 2030 » : le FMI (janvier 2024) parle de ~40 % des emplois « exposés » à l'IA, sans échéance
//  - « 85 % des entreprises utilisent déjà l'IA » : en France, l'Insee mesure 18 % des entreprises de 10 salariés ou plus en 2025 (UE : 20 %)
//  - « 2× plus productif », « deux fois plus vite », « 3 semaines pour maîtriser les bases » : aucune étude trouvée
//  - Copy.ai (devenu une plateforme de prospection commerciale) et DALL·E (retiré de ChatGPT et de l'API en 2026)
const FAQS = [
  {
    id: 'faq1',
    q: 'Faut-il savoir coder pour utiliser l\'IA au travail ?',
    a: 'Non. De nombreux outils d\'IA, grand public comme professionnels, s\'utilisent en langage naturel, sans écrire de code. Le prompt engineering, l\'utilisation d\'assistants conversationnels et les outils d\'IA intégrés à vos logiciels courants ne nécessitent pas de programmation.',
  },
  {
    id: 'faq2',
    q: 'Combien de temps faut-il pour se former à l\'IA ?',
    a: 'Cela dépend de votre point de départ et de vos objectifs. Les usages de base (rédaction assistée, synthèse de documents, recherche d\'idées) peuvent s\'acquérir en quelques séances de pratique ; un usage professionnel fiable, qui inclut la vérification des résultats et le respect de la confidentialité des données, demande davantage de temps. Le plus efficace est de pratiquer un peu chaque semaine sur vos propres tâches.',
  },
  {
    id: 'faq3',
    q: 'L\'IA va-t-elle remplacer mon métier ?',
    a: 'Selon le FMI (janvier 2024), près de 40 % des emplois dans le monde sont exposés à l\'IA, et environ 60 % dans les économies avancées. Être exposé ne veut pas dire disparaître : pour environ la moitié de ces emplois, l\'IA peut surtout servir d\'outil de productivité, tandis que pour l\'autre moitié elle peut réduire la demande de travail. Apprendre à travailler avec ces outils est un moyen de s\'y préparer.',
  },
  {
    id: 'faq4',
    q: 'Quels secteurs sont les plus concernés par l\'IA ?',
    a: 'Le FMI observe que l\'IA concerne aussi les emplois qualifiés, notamment dans les économies avancées. Le marketing, les RH, la formation, la communication, le commerce et la gestion figurent parmi les métiers qui peuvent déjà s\'appuyer sur ces outils. En France, 18 % des entreprises de 10 salariés ou plus déclaraient utiliser au moins une technologie d\'IA en 2025 (Insee), soit trois fois plus qu\'en 2023.',
  },
  {
    id: 'faq5',
    q: 'Que contient une formation aux outils IA ?',
    a: 'L\'essentiel tient en quatre points : comprendre ce que l\'IA sait faire et où elle se trompe, formuler une demande précise, choisir l\'outil adapté à la tâche, puis vérifier le résultat et protéger les données. Une bonne formation s\'exerce sur vos propres documents et vos propres tâches, pas seulement sur des exemples.',
  },
  {
    id: 'faq6',
    q: 'Un employeur doit-il former ses salariés à l\'IA ?',
    a: 'Le règlement européen sur l\'IA demande, depuis le 2 février 2025, aux entreprises qui utilisent des systèmes d\'IA dans leur activité de prendre des mesures pour développer la maîtrise de l\'IA de leur personnel. Depuis la réforme entrée en vigueur en juillet 2026, il ne leur impose pas de garantir un niveau précis. Il ne fixe ni programme, ni durée, ni diplôme : à chaque entreprise d\'adapter la formation aux outils utilisés et aux postes.',
  },
  {
    id: 'faq7',
    q: 'Comment financer une formation à l\'IA ?',
    a: 'Cela dépend de qui la demande. Quand elle figure au plan de développement des compétences de l\'entreprise, l\'employeur en paie les frais. À titre personnel, comparez le prix, la durée, le programme et les conditions de paiement avant de vous inscrire. Ce guide, lui, est gratuit.',
  },
]

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Formation IA au travail : le guide 2026, sans coder | RPAM",
    "description": "Formation IA au travail, sans être développeur : les outils à connaître, les compétences à développer et la méthode pour débuter. Guide gratuit.",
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
    "mainEntity": FAQS.map(({ q, a }) => ({
      "@type": "Question",
      "name": q,
      "acceptedAnswer": { "@type": "Answer", "text": a },
    })),
  }
]

const KPIS = [
  { value: '40 %', label: 'des emplois dans le monde sont exposés à l\'IA (FMI, 2024)' },
  { value: '18 %', label: 'des entreprises françaises de 10 salariés ou plus utilisent l\'IA (Insee, 2025)' },
  { value: '−40 %', label: 'de temps sur des tâches d\'écriture, en test contrôlé (MIT, Science, 2023)' },
  { value: '3', label: 'compétences clés : prompts, outils, esprit critique' },
]

// Ce que cherche en premier quelqu'un qui tape « formation ia ». La page est un guide : RPAM ne propose pas
// encore de formation à l'IA et n'est pas certifié Qualiopi (décembre 2026). Ne pas laisser croire l'inverse,
// ne pas parler du CPF.
const PRATIQUE = [
  { icon: 'fa-user-check', title: 'Pour qui ?', text: 'Salariés, candidats et personnes en reconversion qui veulent se servir de l\'IA dans leur métier. Aucun niveau technique n\'est demandé.' },
  { icon: 'fa-list-check', title: 'Quel programme ?', text: 'Comprendre ce que l\'IA sait faire, rédiger de bonnes demandes, choisir ses outils, vérifier les réponses et protéger ses données.' },
  { icon: 'fa-book-open', title: 'Quel format ?', text: 'Un guide en ligne, à lire à votre rythme et à mettre en pratique sur vos propres tâches. RPAM ne propose pas encore de formation à l\'IA.' },
  { icon: 'fa-wallet', title: 'Quel financement ?', text: 'Ce guide est gratuit. Si votre employeur vous inscrit à une formation prévue à son plan de développement des compétences, il en paie les frais.' },
]

const CONTENT_BLOCKS = [
  { icon: 'fa-rocket', title: 'Productivité', text: 'Les outils IA peuvent automatiser des tâches répétitives et accélérer la production : rédaction, synthèse, organisation. En test contrôlé, des professionnels ont écrit plus vite avec ChatGPT ; les auteurs rappellent qu\'il faut compter le temps de vérification.' },
  { icon: 'fa-trophy', title: 'Avantage concurrentiel', text: 'Les professionnels qui maîtrisent l\'IA peuvent se démarquer sur le marché du travail et apporter une valeur ajoutée visible pour leurs employeurs et clients.' },
  { icon: 'fa-chart-line', title: 'Adaptation au marché', text: 'Le marché du travail évolue vite. Se former à l\'IA aujourd\'hui, c\'est anticiper les exigences de demain et renforcer votre employabilité.' },
  { icon: 'fa-lightbulb', title: 'Créer de la valeur', text: 'L\'IA ne remplace pas la créativité humaine : elle l\'amplifie. Apprenez à combiner votre expertise métier avec les capacités des outils pour créer plus de valeur.' },
]

const STEPS = [
  { num: '1', title: 'Prompt engineering', desc: 'Formuler des instructions précises est la compétence clé de l\'IA. Apprendre à structurer vos demandes vous permet d\'obtenir des résultats pertinents, fiables et réutilisables rapidement.' },
  { num: '2', title: 'Outils IA sectoriels', desc: 'Chaque secteur dispose d\'outils IA adaptés : rédaction et marketing, analyse de données RH, design assisté, gestion de projet. Identifiez et maîtrisez ceux qui correspondent à votre métier.' },
  { num: '3', title: 'Esprit critique', desc: 'Vérifier, affiner et adapter les résultats générés par l\'IA est une compétence essentielle. L\'IA se trompe — votre jugement professionnel reste la meilleure garantie de qualité.' },
]

const TOOLS = [
  { icon: 'fa-comments', label: 'Assistants conversationnels', desc: 'ChatGPT, Claude, Gemini : posez des questions, rédigez des documents, analysez des textes et obtenez de l\'aide en langage naturel.', color: '#005153' },
  { icon: 'fa-pen-to-square', label: 'Outils de rédaction', desc: 'Jasper, Notion AI ou les assistants intégrés à vos traitements de texte : produisez des premiers jets de contenus marketing, d\'emails professionnels et de rapports, à relire et corriger.', color: '#ecab23' },
  { icon: 'fa-table', label: 'Analyse de données', desc: 'Copilot dans Excel, Gemini dans Google Sheets, Julius : interprétez vos données, générez des graphiques et des synthèses sans maîtriser les formules complexes.', color: '#005153' },
  { icon: 'fa-image', label: 'Création visuelle', desc: 'Midjourney, Adobe Firefly ou la génération d\'images intégrée à ChatGPT : créez des visuels pour vos présentations, réseaux sociaux et communications.', color: '#ecab23' },
  { icon: 'fa-magnifying-glass', label: 'Recherche et veille', desc: 'Perplexity ou NotebookLM : interrogez le web ou vos propres documents et obtenez des réponses avec leurs sources. Ouvrez ces sources avant de reprendre une information.', color: '#005153' },
  { icon: 'fa-microphone', label: 'Réunions et comptes rendus', desc: 'Copilot dans Teams, Gemini dans Google Meet : obtenez un résumé et une liste d\'actions à relire. Prévenez les participants et vérifiez les règles de votre entreprise.', color: '#ecab23' },
]

const SALARIES = [
  { icon: 'fa-user', title: 'Vous êtes salarié', text: 'Partez de votre semaine : repérez deux ou trois tâches répétitives et testez un outil dessus. Demandez d\'abord quels outils votre entreprise autorise, puis proposez une formation à votre responsable ou aux ressources humaines.' },
  { icon: 'fa-building', title: 'Vous êtes employeur', text: 'Commencez par les équipes qui utilisent déjà l\'IA, parfois sans cadre. Fixez des règles simples sur les données et la relecture, puis formez chaque métier sur ses propres cas.' },
  { icon: 'fa-scale-balanced', title: 'Ce que demande la loi', text: 'Le règlement européen sur l\'IA demande aux entreprises qui l\'utilisent de prendre des mesures pour développer la maîtrise de l\'IA de leur personnel, sans imposer de niveau, de programme ni de durée.' },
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
        title="Formation IA au travail : le guide 2026, sans coder | RPAM"
        description="Formation IA au travail, sans être développeur : les outils à connaître, les compétences à développer et la méthode pour débuter. Guide gratuit."
        canonical="https://www.rpam.fr/formation-ia"
        schema={schema}
      />
      <PageGuide
        adresse="/formation-ia"
        rubrique="Intelligence artificielle"
        icone="fas fa-robot"
        arc="sarcelle"
        titre={"Formation IA : se former à l'intelligence artificielle au travail en 2026"}
        chapo={"Aucune compétence technique requise. Découvrez les outils, les compétences et la méthode pour intégrer l'IA dans votre quotidien professionnel et prendre une longueur d'avance."}
        action={"Parler de mon projet"}
        service={{ href: "/job-getting", label: "Découvrir JobGetting" }}
        chiffres={KPIS}
        pratique={{
          surtitre: "En bref",
          titre: "La formation IA en pratique",
          texte: "Pour qui, quel programme, quel format, quel financement : l'essentiel avant de vous lancer.",
          blocs: PRATIQUE,
        }}
        comprendre={{
          surtitre: "Enjeux",
          titre: "Pourquoi se former à l'IA ?",
          texte: "L'intelligence artificielle touche un nombre croissant de métiers. Se former, c'est se donner les moyens d'en tirer parti plutôt que de la subir.",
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
          titre: "Formation aux outils IA : lesquels maîtriser en priorité ?",
          texte: "Six catégories d'outils couvrent une grande part des usages professionnels. L'offre évolue vite : vérifiez les conditions d'utilisation et ce que l'outil fait de vos données avant d'y saisir des informations professionnelles ou personnelles.",
          liste: TOOLS.map((t) => ({ icon: t.icon, titre: t.label, texte: t.desc })),
        }}
        cibles={{
          surtitre: "Salariés et employeurs",
          titre: "Formation IA pour les salariés : par où commencer ?",
          texte: "Une formation utile part des tâches réelles de chacun, et d'un cadre clair sur ce qu'on peut confier à l'IA.",
          blocs: SALARIES,
        }}
        articles={articles}
        services={[
          { href: "/job-getting", icon: "fa-briefcase", titre: "JobGetting", texte: "Valorisez vos compétences dans votre CV et en entretien, avec un coach, sur RPAM Connect." },
          { href: "/guidance", icon: "fa-compass", titre: "Guidance", texte: "Faites le point sur vos compétences et votre projet professionnel." },
          { href: "/booking", icon: "fa-calendar-alt", titre: "Consultation gratuite", texte: "Échangeons sur votre projet professionnel." },
        ]}
        faqTitre={"Tout savoir sur la formation IA"}
        faqs={FAQS}
        appel={{
          titre: "Prêt(e) à intégrer l'IA",
          accent: "dans votre quotidien professionnel ?",
          texte: "Commencez par une tâche de votre semaine et appliquez ce guide. Pour en parler dans votre projet professionnel, réservez un appel gratuit avec un conseiller RPAM.",
        }}
      />
    </>
  )
}
