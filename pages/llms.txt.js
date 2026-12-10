// /llms.txt servi dynamiquement : les articles du blog y sont lus depuis l'API
// rpam-connect à chaque génération, comme pour le sitemap (voir lib/llms.js).
//
// Cache : même fenêtre que le sitemap, 5 minutes côté CDN puis servi périmé le temps
// du rafraîchissement.
//
// Politique d'erreur, volontairement différente du sitemap : un sitemap amputé
// déclarerait les articles comme disparus, alors qu'un llms.txt sans la liste d'articles
// reste exact sur tout le reste. Si l'API échoue, on sert donc le fichier sans la
// section « Articles du blog », avec un cache court pour réessayer vite.

import { fetchArticles } from '../lib/blog-api'
import { buildLlmsTxt } from '../lib/llms'

const CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=86400'
const CACHE_CONTROL_DEGRADE = 'public, s-maxage=60'

export async function getServerSideProps({ res }) {
  let articles = []
  let cache = CACHE_CONTROL

  try {
    articles = await fetchArticles()
  } catch (error) {
    console.error(`llms.txt : articles indisponibles, section omise : ${error.message}`)
    cache = CACHE_CONTROL_DEGRADE
  }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', cache)
  res.write(buildLlmsTxt(articles))
  res.end()

  return { props: {} }
}

// Jamais rendu : getServerSideProps termine la réponse lui-même.
export default function LlmsTxt() {
  return null
}
