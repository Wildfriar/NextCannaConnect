/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'atmosphere.com' },
      { protocol: 'https', hostname: 'ganjapreneur.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'www.growray.com' },
      { protocol: 'https', hostname: 'agronomiciq.com' },
      { protocol: 'https', hostname: 'www.healthyprelude.com' },
      { protocol: 'https', hostname: 'www.okcmosquitomilitia.com' },
      { protocol: 'https', hostname: 'static1.squarespace.com' },
      { protocol: 'https', hostname: 'trym.io' },
      { protocol: 'https', hostname: 'cdn.prod.website-files.com' },
      { protocol: 'https', hostname: 'www.leftcoastwholesale.com' },
      { protocol: 'https', hostname: 'www.botanicare.com' },
    ],
  },
  async redirects() {
    return [
      // Preserve legacy SEO value from the previous site structure.
      { source: '/directory', destination: '/categories', permanent: true },
      { source: '/directory/:slug*', destination: '/categories', permanent: true },
      { source: '/signup', destination: '/list-your-business', permanent: true },
    ];
  },
};

export default nextConfig;
