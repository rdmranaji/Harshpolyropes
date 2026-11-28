import Link from 'next/link';
import { IMG, BASE, STATS, FAQ, CO, waLink, NAV, CATS, slug } from '@/lib/data';

const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7 };
export const Icon = {
  wa: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" /></svg>,
  phone: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>,
  mail: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} d="M3 6h18v12H3zM3 7l9 6 9-6" /></svg>,
  pin: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" {...s} /></svg>,
  dl: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.8" d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" /></svg>,
  arrow: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.8" d="M5 12h14m-5-5 5 5-5 5" /></svg>,
  shield: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.6" d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6Zm-3 9 2 2 4-4" /></svg>,
  factory: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.6" d="M3 21V10l5 3V10l5 3V6l8-3v18Zm4-4h2m4 0h2" /></svg>,
  layers: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.6" d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></svg>,
  truck: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path {...s} strokeWidth="1.6" d="M2 6h12v10H2zm12 4h4l3 3v3h-7" /><circle cx="6" cy="18" r="2" {...s} /><circle cx="17" cy="18" r="2" {...s} /></svg>,
};

export function PageHero({ eyebrow, title, soft, sub, img }) {
  return (
    <section className="phero">
      <div className="phero-bg" style={{ backgroundImage: `url('${IMG}${img}')` }} />
      <div className="wrap phero-in">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}{soft && <><br /><span className="soft">{soft}</span></>}</h1>
        {sub && <p className="lead">{sub}</p>}
      </div>
    </section>
  );
}

export function Stats({ cls = '' }) {
  return (
    <div className={`stats ${cls}`}>
      {STATS.map(([n, l, suf]) => (
        <div key={l}><b><span data-count={n}>{n}</span>{suf}</b><small>{l}</small></div>
      ))}
    </div>
  );
}

export function ProductTile({ p }) {
  return (
    <Link className="ptile reveal" href={`/products/#${p.id}`} data-cat={p.cat}
      data-search={`${p.full} ${p.model} ${p.cat} ${p.desc}`.toLowerCase()}>
      <div className="ptile-img"><img src={IMG + p.img} alt={p.full} loading="lazy" /></div>
      <div className="ptile-txt">
        <span className="cat">{p.cat}</span><h3>{p.name}</h3><p>{p.line}</p>
        <span className="go">View specifications <Icon.arrow /></span>
      </div>
    </Link>
  );
}

export function Faq() {
  return (
    <div className="faq">
      {FAQ.map(([q, a]) => (
        <details className="reveal" key={q}><summary>{q}<i /></summary><p>{a}</p></details>
      ))}
    </div>
  );
}

export function PostCards({ posts }) {
  return posts.map((p) => (
    <Link className="post reveal" href={`/blog/${p.slug}/`} key={p.slug}>
      <div className="post-img"><img src={IMG + p.img} alt="" loading="lazy" /></div>
      <span className="cat">{p.date}</span><h3>{p.title}</h3><p>{p.excerpt}</p>
      <span className="go">Read <Icon.arrow /></span>
    </Link>
  ));
}

export function Footer() {
  return (
    <>
      <section className="cta"><div className="wrap cta-in reveal">
        <div><p className="eyebrow">Bulk &amp; dealer enquiries</p>
          <h2>Tell us the size and quantity.<br /><span className="soft">We&apos;ll send the right grade and a price.</span></h2></div>
        <div className="cta-btns">
          <a className="btn btn-lg" href={waLink()} target="_blank" rel="noopener"><Icon.wa /> WhatsApp us</a>
          <Link className="btn btn-lg btn-line" href="/contact/#quote">Send an enquiry <Icon.arrow /></Link>
        </div>
      </div></section>
      <footer className="ftr"><div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <img className="logo" src={`${BASE}/brand/logo-light.png`} alt="Harsh Poly Ropes Pvt. Ltd." width="190" height="60" loading="lazy" />
            <p>PP ropes, HDPE ropes, plastic niwar and packet ropes, manufactured in Bhavnagar, Gujarat. In the rope trade since 1980.</p>
            <div className="certs"><span><Icon.shield /> ISI marked</span><span><Icon.shield /> BIS approved</span><span>MSME registered</span></div>
          </div>
          <div><h4>Company</h4><ul>{NAV().map(([h, t]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul></div>
          <div><h4>Products</h4><ul>
            {CATS.map((c) => <li key={c.name}><Link href={`/products/#${slug(c.name)}`}>{c.name}</Link></li>)}
            <li><a href={CO.brochure} target="_blank" rel="noopener">Brochure (PDF)</a></li>
          </ul></div>
          <div><h4>Get in touch</h4><ul className="ci">
            <li><a href={`tel:${CO.tel[0]}`}>{CO.phones[0]}</a></li><li><a href={`tel:${CO.tel[1]}`}>{CO.phones[1]}</a></li>
            <li><a href={`mailto:${CO.email}`}>{CO.email}</a></li>
            <li><a href={CO.maps} target="_blank" rel="noopener">{CO.address}</a></li>
          </ul>
            <div className="soc">
              <a href={CO.facebook} target="_blank" rel="noopener">Facebook</a>
              <a href={CO.instagram} target="_blank" rel="noopener">Instagram</a>
              <a href={CO.youtube} target="_blank" rel="noopener">YouTube</a>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {CO.name} · GSTIN {CO.gst} · {CO.udyam}</span>
          <span>Designed by <a href="https://globalwebguru.com" target="_blank" rel="noopener">Global Web Guru</a></span>
        </div>
      </div></footer>
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon.wa /></a>
    </>
  );
}
