'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IMG, BASE, CO, NAV, PRODUCTS, CATS, slug } from '@/lib/data';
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

/* Products: search + category filter */
export function ProductBrowser() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  useEffect(() => {
    const map = Object.fromEntries(CATS.map((c) => [slug(c.name), c.name]));
    const h = window.location.hash.slice(1);
    if (map[h]) setCat(map[h]);
  }, []);
  const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const list = PRODUCTS.filter((p) => {
    const hay = `${p.full} ${p.model} ${p.cat} ${p.desc}`.toLowerCase();
    return (cat === 'all' || p.cat === cat) && words.every((w) => /^\d+(mm)?$/.test(w) || hay.includes(w));
  });
  return (
    <>
      <div className="toolbar reveal">
        <label className="search"><Icon.arrow />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: PP, HDPE, niwar, Polygold…" aria-label="Search products" />
        </label>
        <div className="chips">
          {['all', ...CATS.map((c) => c.name)].map((c) => (
            <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c === 'all' ? 'All' : c}</button>
          ))}
        </div>
      </div>
      <div className="ptiles" id="pgrid">{list.map((p) => <ProductTile key={p.id} p={p} />)}</div>
      {!list.length && <p className="muted empty">No match. <Link className="ul" href="/contact/#quote">Tell us what you need</Link> and we will check.</p>}
    </>
  );
}

/* Quote form: sends the filled details to WhatsApp or email */
export function QuoteForm() {
  const [product, setProduct] = useState(PRODUCTS[0].id);
  useEffect(() => {
    const pre = new URLSearchParams(window.location.search).get('product');
    if (pre) setProduct(pre);
  }, []);
  const submit = (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value || 'wa';
    const d = new FormData(e.currentTarget);
    const label = { name: 'Name', company: 'Company', phone: 'Phone', city: 'City', type: 'Buyer type', size: 'Size', qty: 'Quantity', msg: 'Message' };
    const lines = ['*New enquiry from website*'];
    for (const [k, v] of d.entries()) {
      if (!v) continue;
      if (k === 'product') lines.push('Product: ' + (PRODUCTS.find((p) => p.id === v)?.full || 'Other / not sure'));
      else lines.push(`${label[k] || k}: ${v}`);
    }
    const text = lines.join('\n');
    if (via === 'mail') window.location.href = `mailto:${CO.email}?subject=${encodeURIComponent('Rope enquiry from website')}&body=${encodeURIComponent(text.replace(/\*/g, ''))}`;
    else window.open(`https://wa.me/${CO.wa}?text=${encodeURIComponent(text)}`, '_blank');
  };
  return (
    <form className="qform reveal" id="quote" onSubmit={submit}>
      <h2>Request a quote</h2><p className="muted">Fill this in and send it on WhatsApp or email in one tap.</p>
      <div className="row"><label>Name*<input name="name" required autoComplete="name" /></label><label>Company<input name="company" autoComplete="organization" /></label></div>
      <div className="row"><label>Phone / WhatsApp*<input name="phone" required inputMode="tel" autoComplete="tel" /></label><label>City<input name="city" /></label></div>
      <div className="row">
        <label>Product<select name="product" value={product} onChange={(e) => setProduct(e.target.value)}>
          {PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.full}</option>)}<option value="other">Other / not sure</option></select></label>
        <label>I am a<select name="type"><option>Trader / dealer</option><option>Factory / end user</option><option>Government / tender supplier</option><option>Farmer / fisherman</option><option>Other</option></select></label>
      </div>
      <div className="row"><label>Size (mm)<input name="size" placeholder="e.g. 10 mm" /></label><label>Quantity<input name="qty" placeholder="e.g. 500 kg" /></label></div>
      <label>Message<textarea name="msg" rows={4} placeholder="Colour, length, application, delivery city…" /></label>
      <div className="hero-btns">
        <button className="btn" type="submit" value="wa"><Icon.wa /> Send on WhatsApp</button>
        <button className="btn btn-line-d" type="submit" value="mail"><Icon.mail /> Send by email</button>
      </div>
    </form>
  );
}

/* Gallery with lightbox */
export function Gallery({ images }) {
  const [src, setSrc] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setSrc(null);
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, []);
  return (
    <>
      <div className="ggrid">
        {images.map((s, n) => (
          <button className="gtile reveal" key={s} onClick={() => setSrc(IMG + s)} aria-label={`Open photo ${n + 1}`}>
            <img src={IMG + s} alt={`Harsh Poly Ropes photo ${n + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {src && <div className="lb" onClick={(e) => e.target.tagName !== 'IMG' && setSrc(null)}>
        <button className="lb-x" aria-label="Close">×</button><img src={src} alt="" />
      </div>}
    </>
  );
}
