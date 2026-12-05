import Layout from '../Layout'
import RetourHaut from '../home/RetourHaut'
import useApparitions from '../home/useApparitions'
import { POLICES } from '../home/polices'
import styles from '../home/home.module.css'
import blog from './blog.module.css'

/** Habillage commun au blog, aux articles et aux guides : le design de l'accueil, corps de page compris. */
export default function BlogCadre({ children }) {
  const racine = useApparitions()

  return (
    <Layout indicateurDefilement={false}>
      <div ref={racine} className={`${POLICES} ${styles.racine} ${blog.cadre}`}>
        <main id="contenu" tabIndex={-1} className={blog.principal}>{children}</main>
        <RetourHaut styles={styles} />
      </div>
    </Layout>
  )
}
