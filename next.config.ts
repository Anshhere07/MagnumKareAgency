import type { NextConfig } from 'next';
import path from 'node:path';

const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
