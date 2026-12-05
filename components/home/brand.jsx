// Éléments de marque de la page d'accueil : les trois arcs du logo RPAM,
// déclinés en logo, en ornements et en repères de couleur.

export const COULEURS = { cyan: '#12c5d6', sarcelle: '#005153', ambre: '#ecab23' }

const ROTATIONS = { cyan: -165, sarcelle: -45, ambre: 75 }

/** Anneau à trois arcs. `couleurs` permet d'estomper ou d'éclaircir un arc. */
export function Anneau({ r = 38, epaisseur = 13, trait = '72 167', couleurs = COULEURS, children, ...props }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
      {Object.entries(ROTATIONS).map(([nom, angle]) =>
        couleurs[nom] ? (
          <circle
            key={nom}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={couleurs[nom]}
            strokeWidth={epaisseur}
            strokeLinecap="round"
            strokeDasharray={trait}
            transform={`rotate(${angle} 50 50)`}
          />
        ) : null
      )}
      {children}
    </svg>
  )
}

/** Petit anneau d'un seul arc, qui ponctue le grand titre. */
export function Ponctuation({ arc, className }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <circle cx="50" cy="50" r="36" fill="none" stroke="#e2ebe9" strokeWidth="16" />
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke={COULEURS[arc]}
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray="68 158"
        transform={`rotate(${ROTATIONS[arc]} 50 50)`}
      />
    </svg>
  )
}

export function Logo({ styles, surFondSombre = false }) {
  const encre = surFondSombre ? '#ffffff' : '#052a2c'
  return (
    <span className={styles.logo} style={{ color: encre }}>
      <span className={styles.logoNom}>
        <Anneau
          width="36"
          height="36"
          couleurs={surFondSombre ? { ...COULEURS, sarcelle: '#3fa9a3' } : COULEURS}
        >
          <text x="50" y="52" textAnchor="middle" dominantBaseline="middle" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="46" fill={encre}>
            R
          </text>
        </Anneau>
        <span className={styles.logoPam}>PAM</span>
      </span>
      <span className={styles.logoFilet} aria-hidden="true" />
      <span className={styles.logoBaseline}>
        Réseau professionnel
        <br />
        Arvy Motivation
      </span>
    </span>
  )
}

const TRACES = {
  fleche: <path d="M5 12h14M13 6l6 6-6 6" />,
  haut: <path d="M12 19V5M6 11l6-6 6 6" />,
  agenda: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  coche: <path d="m5 12 5 5 9-10" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  validation: (
    <>
      <path d="M9 11l3 3 8-8" />
      <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  document: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  liste: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" />
    </>
  ),
  coach: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0" />
      <path d="m16 11 2 2 4-4" />
    </>
  ),
  compte: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  menu: <path d="M4 9h16M4 15h10" />,
  fermer: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  cadenas: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  whatsapp: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.9-.9L3 20l1.1-4.6A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />,
}

export function Icone({ nom, taille = 18, epaisseur = 2, ...props }) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={epaisseur}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {TRACES[nom]}
    </svg>
  )
}

export function IconeLinkedIn({ taille = 16 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h2.9v1.7h.1c.4-.8 1.4-1.9 3.1-1.9 3.3 0 3.9 2.2 3.9 5V21h-3v-6.2c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9z" />
    </svg>
  )
}
