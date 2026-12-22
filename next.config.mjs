/** Static export: `npm run build` writes a plain-HTML site to /out for any shared hosting.
 *  BASE_PATH is only set by the GitHub Pages preview build (site lives at /Harshpolyropes/). */
const basePath = process.env.BASE_PATH || '';
const nextConfig = {
  output: 'export',
  trailingSlash: true,          // /about/ -> about/index.html, works on Apache/cPanel without rewrites
  images: { unoptimized: true },
  basePath,
  env: { BASE_PATH: basePath }, // also inline into client components (gallery, forms)
};
export default nextConfig;
