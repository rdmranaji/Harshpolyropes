import Link from 'next/link';
import { IMG, CO, PRODUCTS, CATS, SITE_URL, waLink, slug, seo } from '@/lib/data';
import { Icon, PageHero } from '@/components/ui';
import { ProductBrowser } from '@/components/client';

export const metadata = seo({
  title: 'Products | PP Rope, HDPE Rope, Plastic Niwar',
  description: 'Polygold and Gold Medal PP ropes (2–45 mm), Everest HDPE rope, plastic niwar and packet ropes. Virgin raw material, ISI marked. Ask for price on WhatsApp.',
  path: '/products/', image: 'product/07.jpg',
});

const productLd = {
  '@context': 'https://schema.org',
  '@graph': PRODUCTS.map((p) => ({
    '@type': 'Product', name: p.full, description: p.desc, image: IMG + p.img, category: p.cat,
    ...(p.model !== 'On request' ? { mpn: p.model } : {}),
    brand: { '@type': 'Brand', name: 'Harsh Poly Ropes' },
    manufacturer: { '@id': SITE_URL + '/#org' },
    url: `${SITE_URL}/products/#${p.id}`,
  })),
};

export default function Products() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <PageHero eyebrow="Products" title="Rope for" soft="every load." sub="Search the range, compare specifications and ask for a price." img="product/07.jpg" />
      <section className="sec">
        {CATS.map((c) => <span key={c.name} id={slug(c.name)} className="anchor" />)}
        <div className="wrap">
          <ProductBrowser />
          <p className="center"><a className="btn btn-line-d" href={CO.brochure} target="_blank" rel="noopener"><Icon.dl /> Download full brochure (PDF)</a></p>
        </div>
      </section>
      <section className="sec soft-bg"><div className="wrap">
        {PRODUCTS.map((p, i) => (
          <article className={`pdetail${i % 2 ? ' flip' : ''}`} id={p.id} key={p.id}>
            <div className="pd-img reveal"><img src={IMG + p.img} alt={p.full} loading="lazy" /></div>
            <div className="reveal">
              <span className="cat">{p.cat} · Model {p.model}</span><h2>{p.full}</h2><p className="lead dk">{p.desc}</p>
              <dl className="kv kv-table">{p.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              {p.features.length
                ? <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                : <p className="muted">Full specifications are shared with your quote.</p>}
              <div className="hero-btns">
                <a className="btn" href={waLink(`Hello, I need a quote for ${p.full}.`)} target="_blank" rel="noopener"><Icon.wa /> Ask for price</a>
                <Link className="btn btn-line-d" href={`/contact/?product=${p.id}#quote`}>Send enquiry</Link>
              </div>
            </div>
          </article>
        ))}
      </div></section>
    </>
  );
}
