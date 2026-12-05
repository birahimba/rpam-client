import Image from 'next/image'
import { useState } from 'react'
import blog from './blog.module.css'

const PAR_DEFAUT = '/images/default-blog-cover.jpg'

// Sources que Next sait redimensionner (voir images.remotePatterns dans
// next.config.js). Toute autre adresse reste une balise <img> ordinaire : un
// hébergeur imprévu ne doit pas casser la page.
const REDIMENSIONNABLE = /^(\/(?!\/)|https:\/\/[a-z0-9-]+\.ufs\.sh\/f\/)/i

/** Image de couverture, qui remplit son cadre (à positionner par le parent). */
export default function Couverture({ src, alt, sizes, prioritaire = false }) {
  const [source, setSource] = useState(src || PAR_DEFAUT)
  const commun = {
    src: source,
    alt,
    className: blog.photo,
    loading: prioritaire ? 'eager' : 'lazy',
    fetchPriority: prioritaire ? 'high' : undefined,
    onError: () => setSource(PAR_DEFAUT),
  }
  if (!REDIMENSIONNABLE.test(source)) return <img {...commun} />
  return <Image {...commun} fill sizes={sizes} />
}
