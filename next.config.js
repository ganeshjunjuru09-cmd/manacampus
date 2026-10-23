/** @type {import('next').NextConfig} */

const isAndroid = process.env.NEXT_ANDROID === '1';

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: { unoptimized: true },
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
  webpack: (config, { isServer }) => {
    // This sandboxed environment hits EAGAIN on concurrent readdir calls.
    // The patch-fs-readdir.js script retries those, but we also limit
    // parallelism to reduce concurrent fs operations.
    config.parallelism = 1;
    // Keep filesystem cache enabled for faster rebuilds (was previously disabled).
    return config;
  },
  ...(isAndroid && {
    output: 'export',
    trailingSlash: true,
  }),
};

module.exports = nextConfig;
