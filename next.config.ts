import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Konfigurasi Vercel-compatible
  output: 'standalone',
};

export default nextConfig;
