import Link from 'next/link';
import { IMG, SECTORS, seo } from '@/lib/data';
import { Icon, PageHero } from '@/components/ui';

export const metadata = seo({
  title: 'Industries We Serve',
  description: 'Ropes for agriculture, fishing, shipping, construction, mining, energy, railways, defence, events and 50+ more industries across India.',
  path: '/industries/', image: 'application/shipping.jpg',
});

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="One rope maker." soft="Fifty-plus industries." sub="From fishing boats to solar farms, railways to tent houses." img="application/shipping.jpg" />
      <section className="sec"><div className="wrap">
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
