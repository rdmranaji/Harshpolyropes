import { SITE_URL, POSTS, BLOG_ENABLED, PRODUCTS } from '@/lib/data';
export const dynamic = 'force-static';
export default function sitemap() {
  const pages = ['', 'about/', 'products/', ...PRODUCTS.map((p) => `products/${p.id}/`), 'applications/', 'dealer/', 'gallery/', 'videos/', 'contact/'];
  const blog = BLOG_ENABLED ? ['blog/', ...POSTS.map((p) => `blog/${p.slug}/`)] : [];
  const now = new Date();
  return [...pages, ...blog].map((p) => ({ url: `${SITE_URL}/${p}`, lastModified: now, changeFrequency: 'monthly', priority: p === '' ? 1 : p === 'products/' ? 0.9 : 0.7 }));
}
