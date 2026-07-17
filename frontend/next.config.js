/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permitir conexiones al backend
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
