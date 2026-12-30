/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  webpack: (config) => {
    config.resolve.alias['@'] = path.join(__dirname, 'src');
    return config;
  },
  // Only local images go through next/image, so no remote hosts are allowed
  // (Spotify album art uses a plain <img>). Keeps the optimizer's attack surface small.
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
