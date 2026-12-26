import { SITE_URL, BLOG_ENABLED } from '@/lib/data';
export const dynamic = 'force-static';
export default function robots() {
  if (process.env.BASE_PATH) return { rules: { userAgent: '*', disallow: '/' } }; // preview copy: keep out of Google
  const disallow = ['/details-form/', '/admin/', '/api/', ...(BLOG_ENABLED ? [] : ['/blog/'])];
  // AI assistants are welcome: they read llms.txt and the product pages to answer buyers' questions
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];
  return { rules: [{ userAgent: '*', allow: '/', disallow }, { userAgent: ai, allow: '/', disallow }], sitemap: `${SITE_URL}/sitemap.xml` };
}
