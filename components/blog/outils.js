/** Date en toutes lettres. UTC : le jour ne doit pas changer selon le fuseau du lecteur. */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/**
 * Articles à proposer après la lecture : d'abord ceux qui partagent des
 * thématiques, puis les plus récents (la liste reçue est déjà triée par date).
 */
export function choisirSuite(articles, slug, tags = [], nombre = 3) {
  const communs = (article) => (article.tags || []).filter((tag) => tags.includes(tag)).length
  return articles
    .filter((article) => article.slug !== slug)
    .sort((a, b) => communs(b) - communs(a))
    .slice(0, nombre)
    .map(({ slug: s, title, excerpt = '', coverImage = null, tags: t = [], date, readTime = null }) =>
      ({ slug: s, title, excerpt, coverImage, tags: t, date, readTime }))
}

const nu = (texte) =>
  texte
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;|&apos;|’/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()

/**
 * Le titre de l'article est déjà le titre principal de la page : un « # Titre »
 * en tête du texte le répéterait, et les autres titres de niveau 1 descendent
 * d'un cran.
 */
export function unSeulTitrePrincipal(html, titre) {
  return html
    .replace(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/, (bloc, interieur) => (nu(interieur) === nu(titre) ? '' : bloc))
    .replace(/<h1(\s[^>]*)?>/g, '<h2$1>')
    .replace(/<\/h1>/g, '</h2>')
}

/** Typographie française : un « : » ou un « ? » ne doit pas passer seul à la ligne. */
export function insecables(texte = '') {
  return texte.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
}

/** Même soin pour le texte d'un fragment HTML, sans toucher aux balises. */
export function insecablesHtml(html) {
  return html.replace(/>([^<]+)</g, (bloc, texte) => `>${insecables(texte)}<`)
}
