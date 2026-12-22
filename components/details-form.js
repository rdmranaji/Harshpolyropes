'use client';
import { useEffect, useState } from 'react';
import { GROUPS, productsIn } from '@/lib/data';

const SEND_TO = '918488848868'; // Global Web Guru (Ranaji) WhatsApp — receives the filled form
const MAIL_TO = 'ravi@globalwebguru.com'; // Global Web Guru (Ranaji) email — receives the filled form
const KEY = 'hpr-details-form-v1';

const PRODUCT_FIELDS = [
  ['sizes', 'Sizes available (mm / width)', 'e.g. 2 mm to 14 mm'],
  ['colours', 'Colours', 'e.g. yellow, green, red, any colour on order'],
  ['length', 'Coil length / packing', 'e.g. 50 m, 220 m, 1 kg bundle, 25 kg bag'],
  ['specs', 'Other specs (material, breaking load, ply…)', 'e.g. virgin PP, 3-strand, breaking load table'],
  ['uses', 'Main uses / buyers', 'e.g. fishing, farmers, cot weaving, dealers'],
  ['notes', 'Anything else', ''],
];
const GENERAL = [
  ['reviewLink', 'Google "Ask for reviews" link (from Google Business Profile)', 'g.page/r/…/review'],
  ['reviews', 'Real customer reviews to show (name, city, what they said)', 'Paste 4–6 Google reviews'],
  ['isi', 'Other ISI / BIS licences (product + licence no.)', 'e.g. HDPE rope: CM/L-…'],
  ['exports', 'Countries / states you supply to', ''],
  ['clients', 'Well-known customers or departments (only if OK to show)', ''],
  ['other', 'Any other change on the website', ''],
];

export default function DetailsForm() {
  const [d, setD] = useState({});
  useEffect(() => { try { const s = localStorage.getItem(KEY); if (s) setD(JSON.parse(s)); } catch {} }, []);
  const set = (k, v) => setD((o) => { const n = { ...o, [k]: v }; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} return n; });

  const productLines = (p) => {
    const rows = PRODUCT_FIELDS.map(([f, l]) => [l, d[`${p.id}.${f}`]]).filter(([, v]) => v);
    const photo = d[`${p.id}.photo`] ? 'Photo: sending on WhatsApp' : '';
    if (!rows.length && !photo) return [];
    return [`*${p.full}*`, ...rows.map(([l, v]) => `- ${l}: ${v}`), ...(photo ? [`- ${photo}`] : []), ''];
  };
  const [msg, setMsg] = useState('');
  const build = (only) => {
    const prods = (only ? [only] : GROUPS.flatMap((g) => productsIn(g.id)));
    const lines = ['*Harsh Poly Ropes – website details*', d.name ? `Filled by: ${d.name}` : '', ''];
    prods.forEach((p) => lines.push(...productLines(p)));
    if (!only) {
      const g = GENERAL.map(([k, l]) => [l, d[k]]).filter(([, v]) => v);
      if (g.length) { lines.push('*General*'); g.forEach(([l, v]) => lines.push(`- ${l}: ${v}`)); }
    }
    return lines.filter((x, i, a) => !(x === '' && a[i - 1] === '')).join('\n').trim();
  };
  const send = (only, via = 'wa') => {
    const text = build(only);
    if (via === 'wa') { window.open(`https://wa.me/${SEND_TO}?text=${encodeURIComponent(text)}`, '_blank'); return; }
    const plain = text.replace(/\*/g, '').replace('Photo: sending on WhatsApp', 'Photo: sending separately');
    if (via === 'copy') {
      navigator.clipboard?.writeText(plain).then(() => setMsg('Copied. Paste it into an email to ' + MAIL_TO + '.'), () => setMsg('Could not copy on this device. Use the email button.'));
      return;
    }
    const subject = `Harsh Poly Ropes – website details${only ? ` (${only.full})` : ''}${d.name ? ` from ${d.name}` : ''}`;
    window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plain + '\n\nPhotos: please attach them to this email.')}`;
    setMsg('Your email app should open with everything filled in. Attach the photos and press send.');
  };
  const filled = (p) => PRODUCT_FIELDS.some(([f]) => d[`${p.id}.${f}`]) || d[`${p.id}.photo`];

  return (
    <div className="dform">
      <div className="dform-intro">
        <h2>Website details form</h2>
        <p className="muted">Fill what you know for each product. Your answers save on this phone automatically, so you can stop and come back. When done, tap <b>Send all on WhatsApp</b> or <b>Send all by email</b>. Send each product photo with the product name, on WhatsApp or attached to the email.</p>
        <label>Your name<input value={d.name || ''} onChange={(e) => set('name', e.target.value)} placeholder="Nirav Vachhani" /></label>
      </div>
      {GROUPS.map((g) => (
        <section key={g.id} className="dform-group">
          <h3>{g.name}</h3>
          {productsIn(g.id).map((p, i) => (
            <details key={p.id} open={g.id === GROUPS[0].id && i === 0 ? true : undefined} className="dform-p">
              <summary><span>{p.full}</span>{filled(p) && <em>filled</em>}</summary>
              <div className="dform-fields">
                {PRODUCT_FIELDS.map(([f, l, ph]) => (
                  <label key={f}>{l}
                    <textarea rows={f === 'specs' || f === 'notes' ? 3 : 2} value={d[`${p.id}.${f}`] || ''} placeholder={ph} onChange={(e) => set(`${p.id}.${f}`, e.target.value)} />
                  </label>
                ))}
                <label className="check"><input type="checkbox" checked={!!d[`${p.id}.photo`]} onChange={(e) => set(`${p.id}.photo`, e.target.checked)} /> I will send this product's photo (WhatsApp or email)</label>
                <div className="hero-btns">
                  <button type="button" className="btn btn-line-d" onClick={() => send(p)}>Send only {p.name} on WhatsApp</button>
                  <button type="button" className="btn btn-line-d" onClick={() => send(p, 'mail')}>Email only {p.name}</button>
                </div>
              </div>
            </details>
          ))}
        </section>
      ))}
      <section className="dform-group">
        <h3>General</h3>
        <div className="dform-fields">
          {GENERAL.map(([k, l, ph]) => (
            <label key={k}>{l}<textarea rows={k === 'reviews' ? 5 : 2} value={d[k] || ''} placeholder={ph} onChange={(e) => set(k, e.target.value)} /></label>
          ))}
        </div>
      </section>
      <div className="dform-send">
        <div className="hero-btns">
          <button type="button" className="btn btn-lg" onClick={() => send(null)}>Send all on WhatsApp</button>
          <button type="button" className="btn btn-lg btn-line-d" onClick={() => send(null, 'mail')}>Send all by email</button>
          <button type="button" className="btn btn-line-d" onClick={() => send(null, 'copy')}>Copy all answers</button>
        </div>
        <p className="muted">WhatsApp or your email app opens with everything written out. Just press send. In email you can also attach the product photos.</p>
        {msg && <p className="form-done" role="status">{msg}</p>}
      </div>
    </div>
  );
}
