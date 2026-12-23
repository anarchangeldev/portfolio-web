import type { NextConfig } from "next";
import createWithVercelToolbar from '@vercel/toolbar/plugins/next';

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  // Needed for app/global-not-found.tsx (two root layouts)
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  // Addresses of the old terminal site, now sections of the home page
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/projects', destination: '/#projects', permanent: false },
      { source: '/terminal/:page(about|projects)', destination: '/terminal', permanent: false },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/vercel/flags',
        destination: '/api/vercel-flags',
      },
    ];
  },
};

const withVercelToolbar = createWithVercelToolbar();
export default withVercelToolbar(nextConfig);
