import Link from 'next/link';
import { IMG, imgUrl, APPLICATIONS, SECTORS, ALL_INDUSTRIES, PRODUCTS, productsIn, GROUPS, seo } from '@/lib/data';
import { Icon, PageHero } from '@/components/ui';

export const metadata = seo({
  title: 'Applications | Which Rope or Niwar to Use',
  description: 'Application-wise product guide: the right PP rope, HDPE rope or monofilament niwar for fishing, agriculture, packaging, transport, ports, construction, cots and retail.',
  path: '/applications/', image: 'application/shipping.jpg',
});

export default function Applications() {
  return (
    <>
      <PageHero eyebrow="Applications" title="The right rope" soft="for every job." sub="Pick your application to see which of our products suit it. Not sure? WhatsApp us the job and we'll suggest the grade and size." img="application/shipping.jpg" />
      <section className="sec"><div className="wrap">
        <nav className="app-chips reveal" aria-label="Jump to application">
          {APPLICATIONS.map((a) => <a key={a.id} href={`#${a.id}`}>{a.name}</a>)}
        </nav>
        <div className="apps">
          {APPLICATIONS.map((a) => {
            const prods = a.featured
              ? [...a.featured.map((id) => PRODUCTS.find((p) => p.id === id)), ...a.groups.flatMap(productsIn).filter((p) => !a.featured.includes(p.id))]
              : a.groups.flatMap(productsIn);
            return (
              <article className="app reveal" id={a.id} key={a.id}>
                <div className={`app-img${a.img ? '' : ' app-img-none'}`} style={a.img ? { backgroundImage: `url('${imgUrl(a.img)}')` } : undefined}>
                  {!a.img && <span>{a.name}</span>}
                </div>
                <div className="app-txt">
                  <h2>{a.name}</h2>
                  <p className="muted">{a.why}</p>
                  {a.groups.map((gid) => {
                    const g = GROUPS.find((x) => x.id === gid);
                    return (
                      <div className="app-group" key={gid}>
                        <span className="cat">{g.name}</span>
                        <div className="app-prods">
                          {prods.filter((p) => p.group === gid).map((p) => <Link key={p.id} href={`/products/${p.id}/`}>{p.full}</Link>)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
        <p className="fine-note">Suitability is by material. Tell us the load, length and conditions and our team will confirm the right grade and size.</p>

        <div className="sec-h reveal" style={{ marginTop: '5rem' }}><div><p className="eyebrow">Industries</p><h2>Supplying 50+ industries</h2></div></div>
        <div className="igrid">
          {SECTORS.map(([t, img, items]) => (
            <article className="icard reveal" key={t}>
              <div className="icard-img" style={{ backgroundImage: `url('${IMG}${img}')` }} />
              <div className="icard-txt"><h3>{t}</h3><ul className="tags">{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            </article>
          ))}
        </div>
        <div className="tender reveal">
          <div><p className="eyebrow">Tenders &amp; government supply</p><h2>Buying against a specification?</h2>
            <p>We supply ISI-marked, BIS-approved rope to government, railway and defence suppliers. Share your tender specification and we will quote against it.</p></div>
          <Link className="btn btn-lg" href="/contact/#quote">Share your specification <Icon.arrow /></Link>
        </div>
      </div></section>
    </>
  );
}
