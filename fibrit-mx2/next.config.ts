import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'olive-dragonfly-839549.hostingersite.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
