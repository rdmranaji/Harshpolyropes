'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMG, BASE, CO, NAV, PRODUCTS, GROUPS, productsIn, imgUrl } from '@/lib/data';
import { Icon, ProductTile } from './ui';

/* Header: transparent over the hero, solid on scroll, full-screen menu on mobile */
export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.classList.toggle('menu', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);
  return (
    <header className={`hdr${solid ? ' solid' : ''}`}><div className="wrap">
      <Link className="brand" href="/" aria-label="Harsh Poly Ropes home">
        <img className="logo logo-l" src={`${BASE}/brand/logo-light.png`} alt="Harsh Poly Ropes Pvt. Ltd. – We Define Strength" width="160" height="50" />
        <img className="logo logo-d" src={`${BASE}/brand/logo.png`} alt="" aria-hidden="true" width="160" height="50" />
      </Link>
      <nav className="nav" aria-label="Main">
        {NAV().map(([h, t]) => (
          <Link key={h} href={h} className={path === h ? 'on' : undefined} aria-current={path === h ? 'page' : undefined}>{t}</Link>
        ))}
      </nav>
      <div className="hdr-cta">
        <a className="hdr-phone" href={`tel:${CO.tel[0]}`}><Icon.phone /><span>{CO.phones[0]}</span></a>
        <Link className="btn btn-sm" href="/contact/#quote">Request a quote</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </div></header>
  );
}

/* Scroll-reveal + count-up, re-run on every page change */
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en, i) => {
        if (en.isIntersecting) {
          const el = en.target;
          setTimeout(() => el.classList.add('in'), (i % 4) * 90);
          io.unobserve(el);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cio;
    if (!reduce) {
      cio = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target, end = parseInt(el.dataset.count, 10), start = end > 1000 ? end - 46 : 0;
          let t0;
          const step = (t) => {
            t0 ??= t;
            const p = Math.min((t - t0) / 1400, 1);
            el.textContent = Math.round(start + (end - start) * (1 - (1 - p) ** 3));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step); cio.unobserve(el);
        });
      }, { threshold: 0.6 });
      document.querySelectorAll('[data-count]').forEach((n) => cio.observe(n));
    }
    return () => { io.disconnect(); cio?.disconnect(); };
  }, [path]);
  return null;
}

/* Products: search + family filter, grouped by family */
export function ProductBrowser() {
  const [q, setQ] = useState('');
  const [grp, setGrp] = useState('all');
  useEffect(() => {
    const read = () => { const h = window.location.hash.slice(1); if (GROUPS.some((g) => g.id === h)) setGrp(h); };
    read(); window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const match = (p) => {
    const g = GROUPS.find((x) => x.id === p.group);
    const hay = `${p.full} ${p.model} ${g.name} ${g.short} ${p.desc}`.toLowerCase();
    return words.every((w) => /^\d+(mm)?$/.test(w) || hay.includes(w));
  };
  const shown = GROUPS.filter((g) => grp === 'all' || g.id === grp)
    .map((g) => ({ g, list: productsIn(g.id).filter(match) })).filter((x) => x.list.length);
  return (
    <>
      <div className="toolbar reveal">
        <label className="search"><Icon.arrow />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: Polygold, HDPE, niwar, Utsav…" aria-label="Search products" />
        </label>
        <div className="chips">
          {[['all', 'All products'], ...GROUPS.map((g) => [g.id, g.name])].map(([id, n]) => (
            <button key={id} className={`chip${grp === id ? ' on' : ''}`} onClick={() => setGrp(id)}>{n}</button>
          ))}
        </div>
      </div>
      {shown.map(({ g, list }) => (
        <div className="pgroup" key={g.id}>
          <div className="pgroup-h"><h2>{g.name}</h2><p>{g.intro}</p></div>
          <div className="ptiles">{list.map((p) => <ProductTile key={p.id} p={p} />)}</div>
          {g.photos && <div className="pgroup-photos"><h3>{g.name} colours &amp; designs</h3><Gallery images={g.photos} alt={g.name} /></div>}
        </div>
      ))}
      {!shown.length && <p className="muted empty">No match. <Link className="ul" href="/contact/#quote">Tell us what you need</Link> and we will check.</p>}
    </>
  );
}

/* Save the enquiry on our server (stored in the admin panel + emailed to info@). Fire-and-forget:
   on hosts without PHP (e.g. the GitHub preview) it simply fails and WhatsApp/email still work. */
const saveEnquiry = (type, lines, website) => {
  const fields = {};
  lines.forEach((l) => { const i = l.indexOf(': '); if (i > 0) fields[l.slice(0, i)] = l.slice(i + 2); });
  try {
    fetch(`${BASE}/api/enquiry.php`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, fields, website, page: window.location.pathname }) }).catch(() => {});
  } catch {}
};

const sendTo = (via, title, lines) => {
  const text = [`*${title}*`, ...lines].join('\n');
  if (via === 'mail') window.location.href = `mailto:${CO.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text.replace(/\*/g, ''))}`;
  else window.open(`https://wa.me/${CO.wa}?text=${encodeURIComponent(text)}`, '_blank');
};
const ProductOptions = () => GROUPS.map((g) => (
  <optgroup key={g.id} label={g.name}>{productsIn(g.id).map((p) => <option key={p.id} value={p.id}>{p.full}</option>)}</optgroup>
));

/* Quote form: sends the filled details to WhatsApp or email */
const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} />
);
const Thanks = () => <p className="form-done" role="status">Thank you. Your enquiry is saved and our team will contact you shortly.</p>;

export function QuoteForm() {
  const [done, setDone] = useState(false);
  const [product, setProduct] = useState(PRODUCTS[0].id);
  useEffect(() => {
    const pre = new URLSearchParams(window.location.search).get('product');
    if (pre) setProduct(pre);
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value || 'wa';
    const label = { name: 'Name', company: 'Company', phone: 'Phone', city: 'City', type: 'Buyer type', size: 'Size', qty: 'Quantity', msg: 'Message' };
    const lines = [];
    for (const [k, v] of new FormData(e.currentTarget).entries()) {
      if (!v) continue;
      if (k === 'product') lines.push('Product: ' + (PRODUCTS.find((p) => p.id === v)?.full || 'Other / not sure'));
      else if (k !== 'website') lines.push(`${label[k] || k}: ${v}`);
    }
    saveEnquiry(new URLSearchParams(window.location.search).get('product') ? 'product' : 'quote', lines, e.currentTarget.website?.value);
    sendTo(via, 'New enquiry from website', lines);
    setDone(true);
  };
  return (
    <form className="qform reveal" id="quote" onSubmit={submit}>
      <h2>Request a quote</h2><p className="muted">Fill this in and send it on WhatsApp or email in one tap.</p><Honeypot />
      <div className="row"><label>Name*<input name="name" required autoComplete="name" /></label><label>Company<input name="company" autoComplete="organization" /></label></div>
      <div className="row"><label>Phone / WhatsApp*<input name="phone" required inputMode="tel" autoComplete="tel" /></label><label>City<input name="city" /></label></div>
      <div className="row">
        <label>Product<select name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
          <ProductOptions /><option value="other">Other / not sure</option></select></label>
        <label>I am a<select name="type"><option>Trader / dealer</option><option>Factory / end user</option><option>Government / tender supplier</option><option>Farmer / fisherman</option><option>Other</option></select></label>
      </div>
      <div className="row"><label>Size (mm / width)<input name="size" placeholder="e.g. 10 mm" /></label><label>Quantity<input name="qty" placeholder="e.g. 500 kg" /></label></div>
      <label>Message<textarea name="msg" rows={4} placeholder="Colour, length, application, delivery city…" /></label>
      <div className="hero-btns">
        <button className="btn" type="submit" value="wa"><Icon.wa /> Send on WhatsApp</button>
        <button className="btn btn-line-d" type="submit" value="mail"><Icon.mail /> Send by email</button>
      </div>
      {done && <Thanks />}
    </form>
  );
}

/* Dealer / distributor application */
export function DealerForm() {
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value || 'wa';
    const fd = new FormData(e.currentTarget);
    const label = { name: 'Name', firm: 'Firm name', phone: 'Phone / WhatsApp', email: 'Email', city: 'City', district: 'District', state: 'State',
      gst: 'GSTIN', business: 'Current business', years: 'Years in business', volume: 'Expected monthly volume', area: 'Area to cover', msg: 'Message' };
    const lines = [];
    for (const [k, v] of fd.entries()) if (v && k !== 'products' && k !== 'website') lines.push(`${label[k] || k}: ${v}`);
    const prods = fd.getAll('products');
    if (prods.length) lines.push('Interested in: ' + prods.join(', '));
    saveEnquiry('dealer', lines, fd.get('website'));
    sendTo(via, 'New dealer application from website', lines);
    setDone(true);
  };
  return (
    <form className="qform reveal" id="dealer-form" onSubmit={submit}>
      <h2>Dealer application</h2><p className="muted">Takes two minutes. Our marketing team will call you back.</p><Honeypot />
      <div className="row"><label>Your name*<input name="name" required autoComplete="name" /></label><label>Firm name*<input name="firm" required autoComplete="organization" /></label></div>
      <div className="row"><label>Phone / WhatsApp*<input name="phone" required inputMode="tel" autoComplete="tel" /></label><label>Email<input name="email" type="email" autoComplete="email" /></label></div>
      <div className="row three"><label>City*<input name="city" required /></label><label>District<input name="district" /></label><label>State*<input name="state" required /></label></div>
      <div className="row"><label>GSTIN<input name="gst" placeholder="If registered" /></label>
        <label>Current business<select name="business"><option>Hardware / rope shop</option><option>Wholesaler / distributor</option><option>Agri inputs dealer</option><option>Fishing / marine supplies</option><option>Furniture / niwar trader</option><option>Government / tender supplier</option><option>Other</option></select></label></div>
      <fieldset className="checks"><legend>Products you want to sell</legend>
        {GROUPS.map((g) => <label key={g.id} className="check"><input type="checkbox" name="products" value={g.name} defaultChecked={g.id === 'pp-rope'} /> {g.name}</label>)}
      </fieldset>
      <div className="row"><label>Years in business<input name="years" inputMode="numeric" /></label>
        <label>Expected monthly volume<select name="volume"><option>Under 1 ton</option><option>1–5 tons</option><option>5–20 tons</option><option>Over 20 tons</option></select></label></div>
      <label>Area you can cover<input name="area" placeholder="e.g. Saurashtra, Rajkot district" /></label>
      <label>Message<textarea name="msg" rows={3} placeholder="Anything else we should know" /></label>
      <div className="hero-btns">
        <button className="btn" type="submit" value="wa"><Icon.wa /> Send on WhatsApp</button>
        <button className="btn btn-line-d" type="submit" value="mail"><Icon.mail /> Send by email</button>
      </div>
      {done && <Thanks />}
    </form>
  );
}

/* Gallery with lightbox */
export function Gallery({ images, alt }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setSrc(null);
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, []);
  return (
    <>
      <div className="ggrid">
        {images.map((s, n) => (
          <button className="gtile reveal" key={s} onClick={() => setSrc(imgUrl(s))} aria-label={`Open photo ${n + 1}`}>
            <img src={imgUrl(s)} alt={alt ? `${alt} ${n + 1}` : `Harsh Poly Ropes photo ${n + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {src && <div className="lb" onClick={(e) => e.target.tagName !== 'IMG' && setSrc(null)}>
        <button className="lb-x" aria-label="Close">×</button><img src={src} alt="" />
      </div>}
    </>
  );
}
