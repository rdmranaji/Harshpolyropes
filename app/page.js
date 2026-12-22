import Link from 'next/link';
import { IMG, CO, PRODUCTS, GROUPS, APPLICATIONS, ALL_INDUSTRIES, POSTS, BLOG_ENABLED, waLink, seo, productsIn, imgUrl } from '@/lib/data';
import { Icon, Stats, ProductTile, Faq, PostCards, OnlineGrid, MapEmbed, Verify, Reviews, VideoBlock, Certificate, TestCertificate, asset } from '@/components/ui';

export const metadata = seo({
  title: { absolute: 'Harsh Poly Ropes Pvt. Ltd. | PP & HDPE Rope Manufacturer, Bhavnagar' },
  description: 'Manufacturer of Polygold, Goldmedal and Everest ropes and branded monofilament niwar in Bhavnagar, Gujarat. ISI marked, 8 units, 300+ tons a month. Request a quote or become a dealer.',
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
          <p className="eyebrow rise">Yogi Group · Bhavnagar, India · Since 1980</p>
          <h1 className="rise d1">Engineered rope.<br /><span className="soft">Trusted for four decades.</span></h1>
          <p className="lead rise d2">ISO 9001:2026 certified. ISI-marked polypropylene and HDPE ropes from eight manufacturing units, supplying traders, industry and government across India.</p>
          <div className="hero-btns rise d3">
            <Link className="btn btn-lg" href="/products/">Explore products <Icon.arrow /></Link>
            <a className="btn btn-lg btn-glass" href={asset(CO.brochure)} target="_blank" rel="noopener"><Icon.dl /> Company profile (PDF)</a>
          </div>
        </div>
        <div className="wrap hero-foot rise d4"><Stats cls="glass" /></div>
      </section>

      <section className="sec intro"><div className="wrap intro-in">
        <p className="eyebrow reveal">Who we are</p>
        <p className="statement reveal">Harsh Poly Ropes, part of the <em>Yogi Group</em>, is a manufacturer, supplier, exporter and wholesaler of <em>synthetic ropes and twines</em>: polypropylene rope, HDPE rope and monofilament niwar under thirteen brands.</p>
        <div className="intro-pills reveal">
          <span><Icon.shield /> ISO 9001:2026 certified</span><span><Icon.shield /> ISI marked, BIS approved</span><span><Icon.factory /> 8 manufacturing units</span>
          <span><Icon.layers /> 13 product brands</span><span><Icon.truck /> Dispatch in 15–20 days</span>
        </div>
      </div></section>

      <section className="sec pt0"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Product range</p><h2>Three families. Thirteen brands.</h2></div>
          <Link className="tlink" href="/products/">All products <Icon.arrow /></Link></div>
        <div className="cats cats-3">
          {GROUPS.map((g) => (
            <Link className={`cat-tile reveal${g.img ? '' : ' cat-tile-none'}`} key={g.id} href={`/products/#${g.id}`}>
              {g.img && <img src={imgUrl(g.img)} alt={g.name} loading="lazy" />}
              <div><span className="cat-count">{productsIn(g.id).length} brands</span><h3>{g.name}</h3><p>{g.d}</p><span className="circ"><Icon.arrow /></span></div>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="flagship"><div className="wrap flag-in">
        <div className="flag-img reveal"><img src={imgUrl(flag.img)} alt={flag.full} loading="lazy" /><span className="flag-badge">Flagship</span></div>
        <div className="flag-txt reveal">
          <p className="eyebrow">Model {flag.model}</p><h2>Polygold<br /><span className="soft">polypropylene rope</span></h2>
          <p className="lead">{flag.desc}</p>
          <dl className="kv">{flag.specs.slice(0, 4).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <div className="hero-btns">
            <a className="btn" href={waLink('Hello, I need a quote for Polygold PP rope.')} target="_blank" rel="noopener"><Icon.wa /> Ask for price</a>
            <Link className="btn btn-line-l" href="/products/polygold-pp-rope/">Full specifications</Link>
          </div>
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Popular brands</p><h2>One from every family</h2></div></div>
        <div className="ptiles">{['goldmedal-pp-rope', 'everest-hdpe-rope', 'supremo-niwar'].map((id) => <ProductTile key={id} p={PRODUCTS.find((p) => p.id === id)} />)}</div>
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

      <section className="sec"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Verify us</p><h2>Don&apos;t take our word for it.<br /><span className="soft">Check it yourself.</span></h2></div>
          <Link className="tlink" href="/contact/#bank">Bank &amp; company details <Icon.arrow /></Link></div>
        <Verify />
        <div style={{ marginTop: '3rem' }}><Certificate /></div>
        <div style={{ marginTop: '1.5rem' }}><TestCertificate /></div>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Watch</p><h2>See our factory and ropes<br /><span className="soft">on YouTube.</span></h2></div>
          <a className="tlink" href={CO.youtube} target="_blank" rel="noopener">Open channel <Icon.arrow /></a></div>
        <VideoBlock />
      </div></section>

      <section className="sec ind">
        <div className="wrap"><div className="sec-h reveal"><div><p className="eyebrow">Application-wise products</p><h2>Wherever something needs holding</h2></div>
          <Link className="tlink" href="/applications/">Full application guide <Icon.arrow /></Link></div></div>
        <div className="marquee" aria-hidden="true"><div>{[...ALL_INDUSTRIES, ...ALL_INDUSTRIES].map((i, n) => <span key={n}>{i}</span>)}</div></div>
        <div className="wrap ind-row">
          {APPLICATIONS.filter((a) => a.img).slice(0, 4).map((a) => (
            <Link className="ind-card reveal" key={a.id} href={`/applications/#${a.id}`} style={{ '--img': `url('${imgUrl(a.img)}')` }}>
              <span>{a.name}<small>{a.groups.map((g) => GROUPS.find((x) => x.id === g).short).join(' · ')}</small></span>
            </Link>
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

      <section className="sec dealer-band"><div className="wrap dealer-in reveal">
        <div><p className="eyebrow">Dealers wanted</p><h2>Sell Harsh ropes &amp; niwar<br /><span className="soft">in your area.</span></h2>
          <p className="lead">Factory rates, 13 brands and steady supply. Apply in two minutes.</p></div>
        <div className="cta-btns"><Link className="btn btn-lg" href="/dealer/">Become a dealer <Icon.arrow /></Link>
          <a className="btn btn-lg btn-line" href={waLink('Hello, I want to become a Harsh Poly Ropes dealer.')} target="_blank" rel="noopener"><Icon.wa /> WhatsApp</a></div>
      </div></section>

      <section className="sec"><div className="wrap split top">
        <div className="reveal"><p className="eyebrow">Digital presence</p><h2>Find us online</h2>
          <p className="muted">Verified listings, reviews, videos and directions to the factory.</p>
          <OnlineGrid /></div>
        <div className="reveal"><p className="eyebrow">Visit the factory</p><h2>GIDC Chitra, Bhavnagar</h2>
          <p className="muted">{CO.address}</p>
          <MapEmbed />
          <a className="tlink" style={{ marginTop: '1rem' }} href={CO.maps} target="_blank" rel="noopener">Get directions <Icon.arrow /></a></div>
      </div></section>

      <section className="sec stay"><div className="wrap stay-in reveal">
        <div><p className="eyebrow">Stay connected</p><h2>Latest prices, launches<br /><span className="soft">and company news.</span></h2>
          <ul className="stay-list"><li>Latest price updates</li><li>New product launches</li><li>Product information &amp; updates</li><li>Company news &amp; announcements</li></ul></div>
        <div className="stay-btns">
          <a className="btn btn-lg" href={CO.waChannel} target="_blank" rel="noopener"><Icon.wa /> Follow our WhatsApp Channel</a>
          <a className="btn btn-lg btn-line" href={CO.instagram} target="_blank" rel="noopener">Instagram @yogicorp</a>
          <a className="btn btn-lg btn-line" href={CO.facebook} target="_blank" rel="noopener">Facebook</a>
        </div>
      </div></section>

      <section className="sec pt0"><div className="wrap"><Reviews /></div></section>

      <section className="sec"><div className="wrap faq-in">
        <div className="reveal"><p className="eyebrow">FAQ</p><h2>Before you order</h2>
          <p className="muted">Can&apos;t find your answer? <a className="ul" href={waLink()} target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p></div>
        <Faq />
      </div></section>
    </>
  );
}
