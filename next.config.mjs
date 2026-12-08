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
      { protocol: 'https', hostname: 'cdn.shopify.com' },
      { protocol: 'https', hostname: 'images.squarespace-cdn.com' },
      { protocol: 'https', hostname: 'steamovap.com' },
      { protocol: 'https', hostname: 'wp.nextcannaconnect.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/categories', destination: '/directory', permanent: true },
      { source: '/categories/:slug*', destination: '/directory/:slug*', permanent: true },
    ];
  },
};

export default nextConfig;
