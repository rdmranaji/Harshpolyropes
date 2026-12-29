import Link from 'next/link';
import { imgUrl, SITE_URL, PRODUCTS, APPLICATIONS, waLink, seo, groupOf, productsIn } from '@/lib/data';
import { Icon, Thumb, ProductTile } from '@/components/ui';
import { Gallery } from '@/components/client';

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ id: p.id })); }

const find = async (params) => { const { id } = await params; return PRODUCTS.find((p) => p.id === id); };

export async function generateMetadata({ params }) {
  const p = await find(params);
  const g = groupOf(p);
  return seo({
    title: `${p.full} | ${g.name} Manufacturer, Bhavnagar`,
    description: `${p.desc} ${g.name} by Harsh Poly Ropes, Bhavnagar, Gujarat. Ask for price on WhatsApp.`.slice(0, 300),
    path: `/products/${p.id}/`, image: p.img || 'slides/slider1.jpg',
  });
}

export default async function ProductPage({ params }) {
  const p = await find(params);
  const g = groupOf(p);
  const apps = APPLICATIONS.filter((a) => a.groups.includes(p.group));
  const siblings = productsIn(p.group).filter((x) => x.id !== p.id);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name: p.full, description: p.desc, category: g.name,
    ...(p.img ? { image: imgUrl(p.img) } : {}), ...(p.model !== 'On request' ? { mpn: p.model } : {}),
    brand: { '@type': 'Brand', name: p.name }, manufacturer: { '@id': SITE_URL + '/#org' }, url: `${SITE_URL}/products/${p.id}/`,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="pd-hero">
        <div className="wrap pd-hero-in">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/products/">Products</Link> / <Link href={`/products/#${g.id}`}>{g.name}</Link> / <span>{p.name}</span></nav>
          <div className="pdetail">
            <div className="pd-img reveal"><Thumb p={p} eager /></div>
            <div className="reveal">
              <span className="cat">{g.name}{p.model !== 'On request' && ` · Model ${p.model}`}</span>
              <h1 className="pd-title">{p.full}</h1>
              <p className="lead dk">{p.desc}</p>
              <dl className="kv kv-table">{p.specs.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              {p.features.length
                ? <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                : <p className="muted">Full specifications are shared with your quote.</p>}
              <div className="hero-btns">
                <a className="btn" href={waLink(`Hello, I need a quote for ${p.full}.`)} target="_blank" rel="noopener"><Icon.wa /> Ask for price</a>
                <Link className="btn btn-line-d" href={`/contact/?product=${p.id}#quote`}>Send enquiry</Link>
                <Link className="btn btn-line-d" href="/dealer/">Become a dealer</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(p.buyers || g.buyers) && (
        <section className="sec"><div className="wrap">
          <div className="sec-h reveal"><div><p className="eyebrow">Who buys</p><h2>{p.buyers ? `What ${p.name} is ideal for` : `Who buys ${p.name} from us`}</h2></div></div>
          <div className="app-chips reveal">{(p.buyers || g.buyers).map((b) => <span key={b}>{b}</span>)}</div>
        </div></section>
      )}

      {(p.photos || g.photos) && (
        <section className="sec"><div className="wrap">
          <div className="sec-h reveal"><div><p className="eyebrow">Photos</p><h2>{p.photos ? `${p.full}: coils & packets` : `${g.name} colours & designs`}</h2></div></div>
          <Gallery images={p.photos || g.photos} alt={p.photos ? p.full : g.name} />
        </div></section>
      )}

      {apps.length > 0 && (
        <section className="sec soft-bg"><div className="wrap">
          <div className="sec-h reveal"><div><p className="eyebrow">Applications</p><h2>Where {p.name} is used</h2></div>
            <Link className="tlink" href="/applications/">Application guide <Icon.arrow /></Link></div>
          <div className="app-chips reveal">{apps.map((a) => <Link key={a.id} href={`/applications/#${a.id}`}>{a.name}</Link>)}</div>
        </div></section>
      )}

      {siblings.length > 0 && (
        <section className="sec"><div className="wrap">
          <div className="sec-h reveal"><div><p className="eyebrow">Same family</p><h2>More {g.name.toLowerCase()}</h2></div></div>
          <div className="ptiles">{siblings.map((x) => <ProductTile key={x.id} p={x} />)}</div>
        </div></section>
      )}
    </>
  );
}
