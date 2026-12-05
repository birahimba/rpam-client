import Image from 'next/image'

/** Capture de RPAM Connect, déclarée dans lib/connect-screens.js. */
export default function Capture({ capture, alt, sizes, className }) {
  return (
    <Image
      src={capture.src}
      alt={alt}
      width={capture.largeur}
      height={capture.hauteur}
      sizes={sizes}
      // Les captures contiennent du petit texte : compression plus douce.
      quality={90}
      className={className}
      style={{ aspectRatio: `${capture.largeur} / ${capture.hauteur}` }}
    />
  )
}
