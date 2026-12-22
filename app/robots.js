import { SITE_URL, BLOG_ENABLED } from '@/lib/data';
export const dynamic = 'force-static';
export default function robots() {
  if (process.env.BASE_PATH) return { rules: { userAgent: '*', disallow: '/' } }; // preview copy: keep out of Google
  return { rules: { userAgent: '*', allow: '/', disallow: ['/details-form/', '/admin/', '/api/', ...(BLOG_ENABLED ? [] : ['/blog/'])] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
