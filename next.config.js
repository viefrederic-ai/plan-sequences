/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'plan-sequences.com' },
    ],
  },
  experimental: {
    serverActions: { bodySizeLimit: '6mb' },
  },
};

module.exports = nextConfig;
