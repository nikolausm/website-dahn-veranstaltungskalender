/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server build (API routes + SQLite DB for the interactive calendar).
  // better-sqlite3 is a native module and must stay external to the server bundle.
  serverExternalPackages: ['better-sqlite3'],
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
