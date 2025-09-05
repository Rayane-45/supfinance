/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: "export",      // <-- ajoute cette ligne
  trailingSlash: true,   // <-- utile pour GitHub Pages
}

export default nextConfig
