/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vendor logos come from each operator's own website (238+ distinct hosts).
    // Match the live site's open policy rather than maintaining an allowlist.
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  async redirects() {
    return [
      { source: '/categories', destination: '/directory', permanent: true },
      { source: '/categories/:slug*', destination: '/directory/:slug*', permanent: true },
      { source: '/list-your-business', destination: '/signup', permanent: true },
    ];
  },
};

export default nextConfig;
