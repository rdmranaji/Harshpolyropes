import { SITE_URL, BLOG_ENABLED } from '@/lib/data';
export const dynamic = 'force-static';
export default function robots() {
  return { rules: { userAgent: '*', allow: '/', ...(BLOG_ENABLED ? {} : { disallow: '/blog/' }) }, sitemap: `${SITE_URL}/sitemap.xml` };
}
