/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // AVIF first (usually 30-50% smaller than WebP for the hero photo), WebP as the fallback.
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
