import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // All calculations run in the browser (PRD §7) — no server-side data fetch
  // needed in the MVP. Keep pages static/server-rendered for SEO (Stage 8).
  reactStrictMode: true,
  // Consume the workspace engine from its TypeScript source.
  // (typedRoutes is off: strict href typing fights the stage-by-stage route
  // additions — a link to a not-yet-built page should not fail the build.)
  transpilePackages: ['@allmoneytools/engine'],
  // Pin workspace-root detection for this pnpm monorepo (silences a
  // warning caused by an unrelated lockfile in an ancestor directory).
  outputFileTracingRoot: path.join(__dirname, '..', '..'),
};

export default nextConfig;
