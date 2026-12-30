import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

/** Set by scripts/build-static.mjs for GitHub Pages: no server, so no proxy, response headers or image resizing. */
const staticBasePath = process.env.STATIC_BASE_PATH;
const staticExport = staticBasePath !== undefined;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(staticExport
    ? { output: 'export' as const, trailingSlash: true, basePath: staticBasePath }
    : { headers: async () => [{ source: '/:path*', headers: securityHeaders }] }),
  images: {
    unoptimized: staticExport,
    // WebP only: AVIF is slightly smaller but slow to encode on a cold cache, which delays first visitors.
    formats: ['image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    qualities: [60, 75],
  },
  experimental: { optimizePackageImports: ['lucide-react'] },
};

export default withNextIntl(nextConfig);
