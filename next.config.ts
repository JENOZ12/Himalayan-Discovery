import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old URLs from the previous site that Google still crawls and reports as 404.
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      { source: '/tour/:slug*', destination: '/tours', permanent: true },
      { source: '/tour-category/:slug*', destination: '/tours', permanent: true },
      { source: '/tour-classic-with-detail-2-columns/:slug*', destination: '/tours', permanent: true },
      { source: '/foreigner-visits', destination: '/spiti-travel-guide-2026', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'photos.app.goo.gl',
      },
      {
        protocol: 'https',
        hostname: 'travcatalyst.s3.ap-south-1.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'hotelpalveykaza.com',
      },
      {
        protocol: 'https',
        hostname: 'goldenpeakmanali.com',
      }
    ],
  },
};

export default nextConfig;
