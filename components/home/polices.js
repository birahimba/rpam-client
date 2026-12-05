import { Bricolage_Grotesque, Inter } from 'next/font/google'

// Polices du nouveau design : celles de l'accueil, reprises par l'en-tête et le
// pied de page des autres pages.
const titres = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--police-titres', display: 'swap' })
const texte = Inter({ subsets: ['latin'], variable: '--police-texte', display: 'swap' })

/** Classes à poser à côté de `styles.racine` (home.module.css). */
export const POLICES = `${titres.variable} ${texte.variable}`
