/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@bloomwheels/database', '@bloomwheels/shared'],
  output: 'standalone',
}
module.exports = nextConfig