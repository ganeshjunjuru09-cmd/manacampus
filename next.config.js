/** @type {import('next').NextConfig} */

// When building for Android (static export), set NEXT_ANDROID=1
// Normal `next build` for Netlify web deployment is unchanged.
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
    config.cache = false;
    config.snapshot = {
      ...(config.snapshot || {}),
      managedPaths: [],
      immutablePaths: [],
    };
    config.resolve = {
      ...config.resolve,
      cacheWithContext: false,
    };
    // Limit parallelism to reduce concurrent readdir syscalls
    config.parallelism = 1;
    return config;
  },
  ...(isAndroid && {
    output: 'export',
    // Static export: trailing slash so asset paths resolve correctly
    // when loaded from file:// inside Capacitor's WebView.
    trailingSlash: true,
  }),
};

module.exports = nextConfig;
