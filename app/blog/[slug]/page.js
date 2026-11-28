import Link from 'next/link';
import { POSTS, BLOG_ENABLED, waLink, seo } from '@/lib/data';
import { Icon, PageHero } from '@/components/ui';

export const dynamicParams = false;
export function generateStaticParams() { return POSTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return seo({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}/`, image: p.img, noindex: !BLOG_ENABLED });
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  return (
    <>
      <PageHero eyebrow="Insights" title={p.title} sub={p.excerpt} img={p.img} />
      <article className="sec"><div className="wrap article reveal">
        {p.body.map((t, i) => t.startsWith('## ') ? <h2 key={i}>{t.slice(3)}</h2> : <p key={i}>{t}</p>)}
        <div className="article-cta"><p>Need a recommendation for your application?</p>
          <a className="btn" href={waLink('Hello, I read your article and need advice on rope.')} target="_blank" rel="noopener"><Icon.wa /> Ask our team</a></div>
        <p><Link className="tlink" href="/blog/">All articles <Icon.arrow /></Link></p>
      </div></article>
    </>
  );
}
