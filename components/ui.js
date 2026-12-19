import Link from 'next/link';
import { IMG, BASE, STATS, FAQ, CO, waLink, NAV, GROUPS, ONLINE, VERIFY, groupOf, imgUrl } from '@/lib/data';
import { SafeImg } from './safe-img';

export const asset = (p) => (p.startsWith('/') ? BASE + p : p);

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

/* Product photo, or a branded tile when no real photo exists yet (never a photo of a different product) */
export function Thumb({ p, eager = false }) {
  const g = groupOf(p);
  const tile = (
    <div className={`pthumb g-${p.group}`} role="img" aria-label={p.full}>
      <span className="pthumb-g">{g?.short}</span>
      <b>{p.name}</b>
      <span className="pthumb-b">Harsh Poly Ropes</span>
    </div>
  );
  if (!p.img) return tile;
  // photo sits on top of the tile; if the photo fails, the tile shows through
  return <div className="pthumb-wrap">{tile}<SafeImg src={imgUrl(p.img)} alt={p.full} eager={eager} /></div>;
}

export function ProductTile({ p }) {
  const g = groupOf(p);
  return (
    <Link className="ptile reveal" href={`/products/${p.id}/`} data-group={p.group}>
      <div className="ptile-img"><Thumb p={p} /></div>
      <div className="ptile-txt">
        <span className="cat">{g?.name}</span><h3>{p.full}</h3><p>{p.line}</p>
        <span className="go">View details <Icon.arrow /></span>
      </div>
    </Link>
  );
}

export function OnlineGrid({ dark = false }) {
  return (
    <div className={`online${dark ? ' online-d' : ''}`}>
      {ONLINE.map((o) => (
        <a key={o.name} className="online-i reveal" href={o.url} target="_blank" rel="noopener">
          <b>{o.name}</b><small>{o.note}</small><Icon.arrow />
        </a>
      ))}
    </div>
  );
}

export function Verify() {
  return (
    <div className="verify">
      {VERIFY.map((x) => {
        const inner = <><span className="ic"><Icon.shield /></span><div><b>{x.t}</b><span className="vv">{x.v}</span><small>{x.how}{x.url && ' →'}</small></div></>;
        return x.url
          ? <a key={x.t} className="verify-i reveal" href={x.url.startsWith('/') ? BASE + x.url : x.url} target={x.url.startsWith('/') ? undefined : '_blank'} rel="noopener">{inner}</a>
          : <div key={x.t} className="verify-i reveal">{inner}</div>;
      })}
    </div>
  );
}

export function Reviews() {
  return (
    <div className="reviews reveal">
      <div className="stars" aria-hidden="true">★★★★★</div>
      <div><h3>Bought from us? Tell others.</h3>
        <p>Your Google review helps other buyers trust us, and helps us improve.</p></div>
      <div className="cta-btns">
        <a className="btn" href={CO.reviews} target="_blank" rel="noopener">Rate us on Google</a>
        <a className="btn btn-line-d" href={CO.reviews} target="_blank" rel="noopener">Read our reviews</a>
      </div>
    </div>
  );
}

export function VideoBlock() {
  return (
    <div className="vplaylist reveal">
      <iframe src={`https://www.youtube-nocookie.com/embed/videoseries?list=UU${CO.ytChannelId.slice(2)}`} title="Harsh Poly Ropes videos" loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
    </div>
  );
}

/* Phones: one-tap WhatsApp / call bar */
export function MobileBar() {
  return (
    <div className="mbar">
      <a href={waLink()} target="_blank" rel="noopener" className="mbar-wa"><Icon.wa /> WhatsApp enquiry</a>
      <a href={`tel:${CO.people[0][2]}`} className="mbar-call"><Icon.phone /> Call</a>
    </div>
  );
}

export function MapEmbed() {
  return (
    <iframe className="map" title="Harsh Poly Ropes factory location" loading="lazy"
      src="https://maps.google.com/maps?q=Harsh%20Poly%20Ropes%20Pvt%20Ltd%20GIDC%20Chitra%20Bhavnagar&output=embed" />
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
          <Link className="btn btn-lg btn-line" href="/dealer/">Become a dealer <Icon.arrow /></Link>
        </div>
      </div></section>
      <footer className="ftr"><div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <img className="logo" src={`${BASE}/brand/logo-light.png`} alt="Harsh Poly Ropes Pvt. Ltd." width="190" height="60" loading="lazy" />
            <p>Yogi Group, since 1980. Manufacturer, supplier, exporter and wholesaler of synthetic ropes and twines: polypropylene rope, HDPE rope and monofilament niwar, from Bhavnagar, Gujarat.</p>
            <div className="certs"><span><Icon.shield /> ISI marked</span><span><Icon.shield /> BIS approved</span><span>MSME registered</span></div>
          </div>
          <div><h4>Company</h4><ul>{[['/', 'Home'], ['/about/', 'Company profile'], ...NAV().slice(1)].map(([h, t]) => <li key={h}><Link href={h}>{t === 'Dealers' ? 'Become a dealer' : t}</Link></li>)}</ul></div>
          <div><h4>Products</h4><ul>
            {GROUPS.map((g) => <li key={g.id}><Link href={`/products/#${g.id}`}>{g.name}</Link></li>)}
            <li><Link href="/applications/">Application guide</Link></li>
            <li><a href={asset(CO.brochure)} target="_blank" rel="noopener">Company profile (PDF)</a></li>
          </ul></div>
          <div><h4>Get in touch</h4><ul className="ci">
            {CO.people.map(([n, show, tel]) => <li key={tel}><a href={`tel:${tel}`}>{n}: {show}</a></li>)}
            <li><a href={`mailto:${CO.email}`}>{CO.email}</a></li>
            <li><a href={CO.maps} target="_blank" rel="noopener">{CO.address}</a></li>
          </ul>
            <h4 className="ftr-h2">Find us online</h4>
            <div className="soc">{ONLINE.map((o) => <a key={o.name} href={o.url} target="_blank" rel="noopener">{o.name}</a>)}</div>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {CO.name} · GSTIN {CO.gst} · {CO.udyam}</span>
          <span>Designed by <a href="https://globalwebguru.com" target="_blank" rel="noopener">Global Web Guru</a></span>
        </div>
      </div></footer>
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon.wa /></a>
      <MobileBar />
    </>
  );
}
