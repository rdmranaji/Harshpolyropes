/** Static export: `npm run build` writes a plain-HTML site to /out for any shared hosting. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,          // /about/ -> about/index.html, works on Apache/cPanel without rewrites
  images: { unoptimized: true },
};
export default nextConfig;
