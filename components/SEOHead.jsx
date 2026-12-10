import Head from 'next/head'

export default function SEOHead({
  title,
  description,
  canonical,
  ogImage = 'https://www.rpam.fr/images/og-rpam.jpg',
  ogType = 'website',
  schema,
}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* Aucune limite d'extrait ni de vignette : les réponses générées (Google AI Overviews,
          ChatGPT, Perplexity) citent le texte et l'image de la page, au lieu de l'écarter. */}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="RPAM" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD */}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}
    </Head>
  )
}
