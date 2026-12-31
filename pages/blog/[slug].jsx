import { marked } from 'marked'
import DOMPurify from 'isomorphic-dompurify'
import SEOHead from '../../components/SEOHead'
import PageArticle from '../../components/blog/PageArticle'
import { choisirSuite, insecablesHtml, unSeulTitrePrincipal } from '../../components/blog/outils'
import { buildArticleSchema } from '../../lib/seo'
import { urlAbsolue } from '../../lib/site'
import { fetchArticles, fetchArticleBySlug } from '../../lib/blog-api'
import { STATIC_ARTICLE_SLUGS } from '../../lib/blog-routes'

// Revalidation ISR : un article publié dans le back-office apparaît sans redéploiement.
const REVALIDATE_SECONDS = 300

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[éèêëẽ]/g, 'e').replace(/[àâäã]/g, 'a')
    .replace(/[ùûüũ]/g, 'u').replace(/[îï]/g, 'i')
    .replace(/[ôöõ]/g, 'o').replace(/ç/g, 'c').replace(/ñ/g, 'n')
    .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
}

export async function getStaticPaths() {
  const articles = await fetchArticles()
  return {
    paths: articles
      .filter(article => !STATIC_ARTICLE_SLUGS.includes(article.slug))
      .map(article => ({ params: { slug: article.slug } })),
    fallback: 'blocking',
  }
}

export async function getStaticProps({ params }) {
  const article = await fetchArticleBySlug(params.slug)
  if (!article) return { notFound: true, revalidate: REVALIDATE_SECONDS }

  const { content: rawContent = '', faqs = [], pillarSlug = null, ...frontmatter } = article

  // Extraction des h2 pour le sommaire (sur le Markdown brut, avant rendu)
  const toc = []
  rawContent.split('\n').forEach(line => {
    const m = line.match(/^## (.+)/)
    if (m) {
      const text = m[1].trim().replace(/\*\*/g, '').replace(/`/g, '')
      toc.push({ id: slugify(text), text })
    }
  })

  // Rendu Markdown → HTML, puis assainissement : la source est désormais une base
  // éditable depuis un back-office et non plus un fichier versionné dans Git.
  let content = DOMPurify.sanitize(marked(rawContent))

  // Injection des id sur les h2 (dans l'ordre, en miroir du tableau toc)
  let cursor = 0
  content = content.replace(/<h2>(.*?)<\/h2>/g, (match, inner) => {
    const entry = toc[cursor++]
    return entry ? `<h2 id="${entry.id}">${inner}</h2>` : match
  })

  content = insecablesHtml(unSeulTitrePrincipal(content, frontmatter.title))
  const aLire = choisirSuite(await fetchArticles(), params.slug, frontmatter.tags || [])

  return {
    props: { frontmatter, content, slug: params.slug, toc, faqs, pillar: buildPillar(pillarSlug), aLire },
    revalidate: REVALIDATE_SECONDS,
  }
}

// Libellés d'affichage des pages piliers. Le lien lui-même vient de pillarSlug
// (API) ; seul le texte reste ici, l'API n'exposant pas de titre de pilier.
const PILLAR_LABELS = {
  'reconversion-professionnelle': 'Reconversion professionnelle',
  'cv-ats': 'CV & ATS',
  'formation-ia': "Se former à l'IA",
  'linkedin-recruteurs': 'LinkedIn pour les recruteurs',
}

function buildPillar(pillarSlug) {
  if (!pillarSlug) return null
  const label = PILLAR_LABELS[pillarSlug] || pillarSlug.replace(/-/g, ' ')
  return { href: `/${pillarSlug}`, label: `Guide complet : ${label}` }
}

export default function BlogPost({ frontmatter, content, slug, toc, faqs, pillar, aLire }) {
  const schema = buildArticleSchema({
    slug,
    title: frontmatter.title,
    description: frontmatter.excerpt,
    coverImage: frontmatter.coverImage,
    datePublished: frontmatter.date,
    dateModified: frontmatter.dateModified,
    keywords: frontmatter.keywords || [],
    faqs,
  })

  return (
    <>
      <SEOHead
        title={`${frontmatter.seoTitle || frontmatter.title} | RPAM`}
        description={frontmatter.excerpt}
        canonical={`https://www.rpam.fr/blog/${slug}`}
        ogImage={frontmatter.coverImage ? urlAbsolue(frontmatter.coverImage) : undefined}
        ogType="article"
        schema={schema}
      />
      <PageArticle
        slug={slug}
        titre={frontmatter.title}
        chapo={frontmatter.excerpt}
        date={frontmatter.date}
        minutes={frontmatter.readTime}
        tags={frontmatter.tags || []}
        couverture={frontmatter.coverImage}
        sommaire={toc}
        html={content}
        faqs={faqs}
        pilier={pillar}
        aLire={aLire}
        appel={{
          titre: 'Besoin d’un accompagnement',
          accent: 'personnalisé ?',
          texte: 'Nos conseillers RPAM sont là pour vous aider à franchir chaque étape de votre parcours professionnel.',
        }}
      />
    </>
  )
}
