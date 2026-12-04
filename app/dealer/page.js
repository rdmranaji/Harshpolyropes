import { CO, waLink, seo } from '@/lib/data';
import { Icon, PageHero } from '@/components/ui';
import { DealerForm } from '@/components/client';

export const metadata = seo({
  title: 'Become a Dealer | Rope & Niwar Dealership',
  description: 'Become a Harsh Poly Ropes dealer or distributor. Sell Polygold, Goldmedal and Everest ropes and branded monofilament niwar in your area. Apply online.',
  path: '/dealer/', image: 'product/06.jpg',
});

const WHY = [
  ['13 brands, 3 families', 'PP rope, HDPE rope and monofilament niwar from one manufacturer, so one order covers your whole counter.'],
  ['Factory rates', 'Buy direct from eight manufacturing units, with no middle layer between you and the factory.'],
  ['Certified quality', 'ISI-marked products with BIS approval, which helps you sell to institutions and tender buyers.'],
  ['Steady supply', '300+ tons a month of capacity and dispatch in 15–20 days, plus ready packet rope for retail.'],
];

export default function Dealer() {
  return (
    <>
      <PageHero eyebrow="Dealers & distributors" title="Grow with" soft="Harsh Poly Ropes." sub="We are appointing dealers and distributors across India for our rope and niwar brands." img="product/06.jpg" />
      <section className="sec"><div className="wrap contact">
        <div className="reveal">
          <p className="eyebrow">Why partner with us</p><h2>A brand buyers already ask for</h2>
          <div className="why-list">
            {WHY.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}
          </div>
          <div className="dealer-steps">
            <h3>How it works</h3>
            <ol><li>Send the form, or WhatsApp us.</li><li>Our marketing team calls you with rates and terms for your area.</li><li>Place your first order and get your dealer pack.</li></ol>
          </div>
          <a className="btn btn-line-d" href={waLink('Hello, I want to become a Harsh Poly Ropes dealer.')} target="_blank" rel="noopener"><Icon.wa /> Talk to us on WhatsApp</a>
        </div>
        <DealerForm />
      </div></section>
    </>
  );
}
