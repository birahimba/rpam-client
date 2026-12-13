// Sert la clé IndexNow : le moteur la relit ici pour vérifier que le site nous appartient
// (voir lib/indexnow.js). Sans INDEXNOW_KEY valide, la route répond 404 comme si elle
// n'existait pas.

import { cleIndexNow } from '../lib/indexnow'

export async function getServerSideProps({ res }) {
  const cle = cleIndexNow()
  if (!cle) return { notFound: true }

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=3600')
  res.write(cle)
  res.end()

  return { props: {} }
}

// Jamais rendu : getServerSideProps termine la réponse lui-même.
export default function CleIndexNow() {
  return null
}
