import Link from 'next/link'
import { insecables } from './outils'

const LIEN = /\[([^\]]+)\]\((\/[^)\s]*)\)/

/**
 * Un texte des pages, où « [libellé](/adresse) » devient un lien interne. À réserver
 * aux textes affichés : ceux repris dans un schéma (questions) restent sans lien.
 */
export default function Texte({ children }) {
  // split() avec deux groupes : texte, libellé, adresse, texte, libellé, adresse…
  const morceaux = children.split(new RegExp(LIEN, 'g'))
  return morceaux.map((morceau, i) => {
    if (i % 3 === 2) return null
    if (i % 3 === 1) return <Link key={i} href={morceaux[i + 1]}>{insecables(morceau)}</Link>
    return insecables(morceau)
  })
}
