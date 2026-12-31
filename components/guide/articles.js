// Articles proposés sur l'accueil, le blog et au bas des guides : ceux qui sont réellement
// publiés, pour ne plus pointer vers des adresses écrites à la main qui finissent en 404.

import { choisirSuite } from '../blog/outils'

// L'article écrit dans le dépôt (pages/blog/…) n'est pas toujours connu de l'API.
const ARTICLE_RECONVERSION = {
  slug: 'reconversion-professionnelle-30-40-50-ans',
  title: 'Reconversion professionnelle à 30, 40 ou 50 ans : par où commencer en 2026 ?',
  excerpt: 'Bilan de compétences, CPF et étapes clés pour clarifier votre projet et réussir votre transition à tout âge.',
  coverImage: '/images/blog/reconversion-professionnelle-cover.jpg',
  date: '2025-05-11',
  readTime: 10,
  tags: ['Reconversion', 'Carrière', 'Bilan de compétences'],
}

/** Les articles de l'API et celui du dépôt, placé en dernier, sans doublon. */
const avecReconversion = (articles) => [...articles.filter((a) => a.slug !== ARTICLE_RECONVERSION.slug), ARTICLE_RECONVERSION]

/** Accueil : les deux articles les plus récents, puis toujours celui sur la reconversion. */
export const choisirPourAccueil = (articles) => {
  const tous = avecReconversion(articles)
  return tous.length > 3 ? [...tous.slice(0, 2), ...tous.slice(-1)] : tous
}

/** Blog : tous les articles, du plus récent au plus ancien. */
export const tousLesArticles = (articles) =>
  avecReconversion(articles).sort((a, b) => String(b.date).localeCompare(String(a.date)))

const LETTRE = 'a-zà-öø-ÿ'

/** Nombre de mots-clés du guide retrouvés, en mots entiers, dans le titre et les thématiques. */
function pertinence(article, motsCles) {
  const texte = [article.title, ...(article.tags || [])].join(' · ').toLowerCase()
  return motsCles.filter((mot) => new RegExp(`(^|[^${LETTRE}])${mot}($|[^${LETTRE}])`).test(texte)).length
}

/** Les articles les plus proches du guide, à pertinence égale les plus récents. */
export function choisirPourGuide(articles, motsCles, nombre = 2) {
  const classes = avecReconversion(articles)
    .map((article) => ({ article, score: pertinence(article, motsCles) }))
    .sort((a, b) => b.score - a.score || String(b.article.date).localeCompare(String(a.article.date)))
    .map(({ article }) => article)
  return choisirSuite(classes, null, [], nombre)
}
