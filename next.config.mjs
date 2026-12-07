/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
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
