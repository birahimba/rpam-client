import Capture from './Capture'
import { Icone } from './brand'
import styles from './home.module.css'

/** Une capture de RPAM Connect dans un navigateur, avec un téléphone posé devant. */
export default function Appareils({ ecran, alt, telephone, altTelephone, className = '', ...props }) {
  return (
    <div className={`${styles.appareils} ${styles.avecTelephone} ${className}`} {...props}>
      <div className={styles.navigateur}>
        <div className={styles.navigateurBarre}>
          <span aria-hidden="true" className={styles.navigateurPoints}><i /><i /><i /></span>
          <span className={styles.navigateurAdresse}><Icone nom="cadenas" taille={12} epaisseur={2.2} /> connect.rpam.fr</span>
        </div>
        <Capture capture={ecran} alt={alt} sizes="(max-width: 980px) 100vw, 760px" className={styles.captureImage} />
      </div>
      <div className={styles.telephone}>
        <div>
          <span className={styles.encoche} aria-hidden="true" />
          <Capture capture={telephone} alt={altTelephone} sizes="250px" />
        </div>
      </div>
    </div>
  )
}
