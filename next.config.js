/** @type {import('next').NextConfig} */
const nextConfig = {
  // `STATIC_EXPORT=1 npm run build` writes a plain static site to out/
  // (for GitHub Pages or any static host). Vercel doesn't need it.
  ...(process.env.STATIC_EXPORT ? { output: 'export', trailingSlash: true } : {}),
}

module.exports = nextConfig
