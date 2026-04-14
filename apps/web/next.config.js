/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // experimental: {
  //   appDir: true,
  // },
};

nextConfig.experimental = nextConfig.experimental || {};
nextConfig.experimental.turbo = false;
module.exports = nextConfig;
