import Link from 'next/link';
import { IMG, CO, PRODUCTS, CATS, SECTORS, ALL_INDUSTRIES, POSTS, BLOG_ENABLED, waLink, slug, seo } from '@/lib/data';
import { Icon, Stats, ProductTile, Faq, PostCards } from '@/components/ui';

export const metadata = seo({
  title: { absolute: 'Harsh Poly Ropes Pvt. Ltd. | PP & HDPE Rope Manufacturer, Bhavnagar' },
  description: 'ISI-marked PP ropes, HDPE ropes, plastic niwar and packet ropes from Bhavnagar, Gujarat. 8 units, 300+ tons a month, 2–45 mm. Request a quote.',
  path: '/',
});

const faqLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    ['What sizes do you make?', 'PP ropes from 2 mm to 45 mm diameter, in the length, colour and breaking strength you need.'],
    ['How long does supply take?', 'Usually 15 to 20 days after the order is confirmed.'],
  ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export default function Home() {
  const flag = PRODUCTS[0];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url('${IMG}slides/slider1.jpg')` }} />
        <div className="wrap hero-in">
          <p className="eyebrow rise">Rope manufacturers · Bhavnagar, India · Since 1980</p>
          <h1 className="rise d1">Engineered rope.<br /><span className="soft">Trusted for four decades.</span></h1>
          <p className="lead rise d2">ISI-marked polypropylene and HDPE ropes from eight manufacturing units, supplying traders, industry and government across India.</p>
          <div className="hero-btns rise d3">
            <Link className="btn btn-lg" href="/products/">Explore products <Icon.arrow /></Link>
            <a className="btn btn-lg btn-glass" href={CO.brochure} target="_blank" rel="noopener"><Icon.dl /> Download brochure</a>
          </div>
        </div>
        <div className="wrap hero-foot rise d4"><Stats cls="glass" /></div>
      </section>

      <section className="sec intro"><div className="wrap intro-in">
        <p className="eyebrow reveal">Who we are</p>
        <p className="statement reveal">Harsh Poly Ropes makes <em>PP ropes, HDPE ropes, plastic niwar and packet ropes</em> for more than fifty industries, from fishing fleets and farms to railways, ports and defence.</p>
        <div className="intro-pills reveal">
          <span><Icon.shield /> ISI marked, BIS approved</span><span><Icon.factory /> 8 manufacturing units</span>
          <span><Icon.layers /> 100% virgin raw material</span><span><Icon.truck /> Dispatch in 15–20 days</span>
        </div>
      </div></section>

      <section className="sec pt0"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Product range</p><h2>Four categories. One standard of strength.</h2></div>
          <Link className="tlink" href="/products/">All products <Icon.arrow /></Link></div>
        <div className="cats">
          {CATS.map((c) => (
            <Link className="cat-tile reveal" key={c.name} href={`/products/#${slug(c.name)}`}>
              <img src={IMG + c.img} alt={c.name} loading="lazy" />
              <div><h3>{c.name}</h3><p>{c.d}</p><span className="circ"><Icon.arrow /></span></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="flagship"><div className="wrap flag-in">
        <div className="flag-img reveal"><img src={IMG + flag.img} alt={flag.full} loading="lazy" /><span className="flag-badge">Flagship</span></div>
        <div className="flag-txt reveal">
          <p className="eyebrow">Model {flag.model}</p><h2>Polygold<br /><span className="soft">polypropylene rope</span></h2>
          <p className="lead">{flag.desc}</p>
          <dl className="kv">{flag.specs.slice(0, 4).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <div className="hero-btns">
            <a className="btn" href={waLink('Hello, I need a quote for Polygold PP rope.')} target="_blank" rel="noopener"><Icon.wa /> Ask for price</a>
            <Link className="btn btn-line-l" href="/products/#polygold">Full specifications</Link>
          </div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Best sellers</p><h2>Re-ordered every month</h2></div></div>
        <div className="ptiles two">{PRODUCTS.slice(1, 3).map((p) => <ProductTile key={p.id} p={p} />)}</div>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Why Harsh Poly Ropes</p><h2>Built like a manufacturer.<br /><span className="soft">Run like a partner.</span></h2></div></div>
        <div className="bento">
          <div className="b b-wide reveal" style={{ '--img': `url('${IMG}slides/slider2.jpg')` }}><div>
            <span className="ic"><Icon.factory /></span><h3>Scale that ships on time</h3>
            <p>Eight manufacturing units and 300+ tons a month, growing to 500. Bulk orders leave in 15–20 days.</p></div></div>
          <div className="b reveal"><span className="ic"><Icon.shield /></span><h3>Certified quality</h3><p>ISI-marked products with BIS approval, as tenders and large buyers require.</p></div>
          <div className="b reveal"><span className="ic"><Icon.layers /></span><h3>Virgin raw material</h3><p>Polygold is made from 100% virgin polypropylene for consistent strength.</p></div>
          <div className="b reveal"><span className="ic"><Icon.arrow /></span><h3>Made to your spec</h3><p>Diameter, colour, length and breaking strength set to your requirement.</p></div>
          <div className="b b-num reveal"><b>45+</b><p>years in the rope trade, since a single trading unit in 1980.</p></div>
        </div>
      </div></section>

      <section className="sec ind">
        <div className="wrap"><div className="sec-h reveal"><div><p className="eyebrow">Industries</p><h2>Wherever something needs holding</h2></div>
          <Link className="tlink" href="/industries/">See all industries <Icon.arrow /></Link></div></div>
        <div className="marquee" aria-hidden="true"><div>{[...ALL_INDUSTRIES, ...ALL_INDUSTRIES].map((i, n) => <span key={n}>{i}</span>)}</div></div>
        <div className="wrap ind-row">
          {SECTORS.slice(0, 4).map(([t, img]) => (
            <Link className="ind-card reveal" key={t} href="/industries/" style={{ '--img': `url('${IMG}${img}')` }}><span>{t}</span></Link>
          ))}
        </div>
      </section>

      <section className="expo"><div className="wrap expo-in reveal"><p>Exhibited at</p>
        <div><b>Plastindia 2026</b><b>Plastasia 2025</b><b>Plastfocus 2024</b></div></div></section>

      {BLOG_ENABLED && (
        <section className="sec"><div className="wrap">
          <div className="sec-h reveal"><div><p className="eyebrow">Insights</p><h2>Rope know-how for buyers</h2></div>
            <Link className="tlink" href="/blog/">All articles <Icon.arrow /></Link></div>
          <div className="posts"><PostCards posts={POSTS.slice(0, 3)} /></div>
        </div></section>
      )}

      <section className="sec"><div className="wrap faq-in">
        <div className="reveal"><p className="eyebrow">FAQ</p><h2>Before you order</h2>
          <p className="muted">Can&apos;t find your answer? <a className="ul" href={waLink()} target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p></div>
        <Faq />
      </div></section>
    </>
  );
}
