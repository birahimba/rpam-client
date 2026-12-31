const ARTICLES_REDIRIGES = [
  { slug: 'cv-ats-2025', destination: '/cv-ats' },
  { slug: 'optimiser-profil-linkedin-recruteurs-2025', destination: '/linkedin-recruteurs' },
  { slug: 'se-former-intelligence-artificielle-travail-2025', destination: '/formation-ia' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  images: {
    // 90 sert aux captures de RPAM Connect, dont le petit texte doit rester net.
    qualities: [75, 90],
    // Couvertures d'articles envoyées depuis rpam-connect (voir components/blog/Couverture.jsx).
    remotePatterns: [{ protocol: 'https', hostname: '*.ufs.sh', pathname: '/f/**' }],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rpam.fr' }],
        destination: 'https://www.rpam.fr/:path*',
        permanent: true,
      },
      // La page « Services » a été retirée : ses visiteurs arrivent sur les accompagnements de l'accueil.
      { source: '/services', destination: '/#accompagnements', permanent: true },
      // La page « Actualités » a été retirée : ses visiteurs arrivent sur le blog.
      { source: '/news', destination: '/blogs', permanent: true },
      // Articles dépubliés, encore connus de Google (Search Console) : leur sujet est traité par un
      // guide. Une redirection passe avant la page : retirer la ligne avant de republier un de ces slugs.
      ...ARTICLES_REDIRIGES.flatMap(({ slug, destination }) => [
        // L'ancienne forme /blog-post?slug=… va droit au guide, sans redirection intermédiaire.
        {
          source: '/blog-post(.html)?',
          has: [{ type: 'query', key: 'slug', value: slug }],
          destination,
          permanent: true,
        },
        { source: `/blog/${slug}`, destination, permanent: true },
      ]),
      // Anciennes URLs du site statique, encore indexées (Search Console) : /blog-post?slug=…
      // (avec ou sans .html) devenait une 404. Le slug est conservé quand il est fourni.
      {
        source: '/blog-post(.html)?',
        has: [{ type: 'query', key: 'slug', value: '(?<slug>[a-z0-9-]+)' }],
        destination: '/blog/:slug',
        permanent: true,
      },
      { source: '/blog-post(.html)?', destination: '/blogs', permanent: true },
      { source: '/article', destination: '/blogs', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*.html', destination: '/:path*', permanent: true },
    ]
  },
}

module.exports = nextConfig
