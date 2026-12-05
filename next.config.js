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
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:path*.html', destination: '/:path*', permanent: true },
    ]
  },
}

module.exports = nextConfig
