/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        // Supabase Storage CDN
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        // Imágenes externas (URLs pegadas manualmente en el admin)
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Formatos modernos — Next.js los servirá como WebP/AVIF automáticamente
    formats: ['image/webp', 'image/avif'],
    // Tamaños de dispositivo para srcset óptimo
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [64, 128, 256, 384],
    // Caché de imágenes procesadas por 7 días (reduce procesamiento)
    minimumCacheTTL: 604800,
  },
  // Eliminar logs de consola en producción
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
