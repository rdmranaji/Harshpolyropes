import { POSTS, BLOG_ENABLED, seo } from '@/lib/data';
import { PageHero, PostCards } from '@/components/ui';

export const metadata = seo({
  title: 'Insights',
  description: 'Guides for rope buyers: choosing sizes, PP vs HDPE, and why certified rope matters.',
  path: '/blog/', image: 'product/09.jpg', noindex: !BLOG_ENABLED,
});

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Rope know-how" soft="for buyers." sub="Guides on sizes, materials and certification." img="product/09.jpg" />
      <section className="sec"><div className="wrap"><div className="posts"><PostCards posts={POSTS} /></div></div></section>
    </>
  );
}
