/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds a fully static site into /out — host it anywhere (Vercel, Netlify, GitHub Pages).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
