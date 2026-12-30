/** @type {import('next').NextConfig} */
const nextConfig = {
  // Only local images go through next/image, so no remote hosts are allowed
  // (Spotify album art uses a plain <img>). Keeps the optimizer's attack surface small.
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
