import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable experimental features for better hot reloading
  experimental: {
    // Fast refresh for better development experience
    optimizeCss: process.env.NODE_ENV === 'development',
  },

  // Optimize for development
  ...(process.env.NODE_ENV === 'development' && {
    onDemandEntries: {
      // Period (in ms) where the server will keep pages in the buffer
      maxInactiveAge: 25 * 1000,
      // Number of pages that should be kept simultaneously without being disposed
      pagesBufferLength: 2,
    },
  }),
  async redirects() {
    return [
      {
        source: '/',
        destination: '/recipes',
        permanent: true
      }
    ]
  },
};

export default nextConfig;