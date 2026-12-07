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
      // The /directory root still redirects to the category index. Deep /directory/:slug
      // URLs now resolve to real listing detail pages — no redirect.
      { source: '/directory', destination: '/categories', permanent: true },
      { source: '/signup', destination: '/list-your-business', permanent: true },
    ];
  },
};

export default nextConfig;
