import { IMG, CO, seo } from '@/lib/data';
import Link from 'next/link';
import { PageHero, Stats, OnlineGrid, Verify, Certificate, TestCertificate, Icon, asset } from '@/components/ui';

export const metadata = seo({
  title: 'Company Profile | Rope & Niwar Manufacturer Since 1980',
  description: 'From a 1980 trading unit to eight rope manufacturing units in Bhavnagar with 300+ tons per month capacity. ISI-marked, BIS-approved products.',
  path: '/about/', image: 'slides/slider2.jpg',
});

const PROFILE = [
  ['Company', `${CO.name} (${CO.group})`], ['Business', 'Manufacturer, supplier, exporter and wholesaler of synthetic ropes & twines'], ['Established', '1980 (group)'], ['Products', 'Polypropylene rope, HDPE rope, monofilament niwar (13 brands)'],
  ['Capacity', '300+ tons a month, target 500'], ['Facilities', '8 manufacturing units, 25,000 sq ft factory'], ['Team', '30 people'],
  ['Certification', 'ISO 9001:2026 (ICI UK, cert. ICI/1157402/26); ISI marked, BIS approved'], ['Delivery', '15–20 days from order, across India'],
  ['Exhibitions', 'Plastindia 2026, Plastasia 2025, Plastfocus 2024'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="Company profile" title="Four decades of" soft="rope making." sub="From one trading unit in 1980 to eight manufacturing units today." img="slides/slider2.jpg" />
      <section className="sec"><div className="wrap split">
        <div className="reveal"><p className="eyebrow">Our story</p><h2>Quality and strength are our motto</h2>
          <p>Harsh Poly Ropes, part of the Yogi Group, began in 1980 as a rope trading unit in Bhavnagar, Gujarat. As demand grew, we moved into manufacturing and opened new units one by one.</p>
          <p>Today the group runs eight manufacturing units with a capacity of more than 300 tons a month, and we are building towards 500. Our products carry the ISI mark with BIS approval.</p>
          <p>Every rope starts with quality raw material, because the people who buy from us, in fishing, farming, shipping and defence, depend on it holding.</p></div>
        <div className="split-img reveal"><img src={IMG + 'slides/slider1.jpg'} alt="Rope production at Harsh Poly Ropes" loading="lazy" /></div>
      </div></section>
      <section className="sec pt0"><div className="wrap"><Stats cls="light reveal" /></div></section>
      <section className="sec dark"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Milestones</p><h2>How we grew</h2></div></div>
        <ol className="timeline">
          {[['1980', 'Started as a rope trading unit in Bhavnagar.'], ['Growth', 'Moved into manufacturing and opened units one by one.'],
            ['Today', '8 units, 300+ tons a month, ISI-marked products, Pvt. Ltd. company.'], ['Next', 'Scaling to 500 tons a month.']]
            .map(([b, p]) => <li className="reveal" key={b}><b>{b}</b><p>{p}</p></li>)}
        </ol>
      </div></section>
      <section className="sec"><div className="wrap split top">
        <div className="reveal"><p className="eyebrow">Company profile</p><h2>At a glance</h2>
          <p className="muted" style={{ margin: '1rem 0 1.6rem' }}>Download the full company profile with all brands and contact details.</p>
          <a className="btn" href={asset(CO.brochure)} target="_blank" rel="noopener"><Icon.dl /> Company profile (PDF)</a></div>
        <dl className="kv kv-table reveal">
          {PROFILE.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          <div><dt>Registrations</dt><dd>GSTIN {CO.gst}<br />{CO.udyam}</dd></div>
        </dl>
      </div></section>
      <section className="sec soft-bg"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Leadership</p><h2>The people behind the rope</h2></div></div>
        <div className="people">
          <div className="person reveal"><span className="av">NV</span><div><h3>Nirav Vachhani</h3><p>Director, production management</p></div></div>
          <div className="person reveal"><span className="av">VV</span><div><h3>Vikas Vachhani</h3><p>Marketing head</p></div></div>
        </div>
        <div className="mvv">
          <div className="reveal"><h3>Vision</h3><p>To be one of India&apos;s leading rope production houses, known for quality.</p></div>
          <div className="reveal"><h3>Mission</h3><p>Make strong, consistent rope from quality raw material and deliver it on time.</p></div>
          <div className="reveal"><h3>Values</h3><p>Quality first, fair rates, and long relationships with dealers and buyers.</p></div>
        </div>
      </div></section>
      <section className="sec"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Verify us</p><h2>Registrations &amp; proof</h2></div></div>
        <Verify />
        <div style={{ marginTop: '3rem' }}><Certificate /></div>
        <div style={{ marginTop: '1.5rem' }}><TestCertificate /></div>
        <div className="sec-h reveal" style={{ marginTop: '4rem' }}><div><p className="eyebrow">Digital presence</p><h2>Find us online</h2></div>
          <Link className="tlink" href="/dealer/">Become a dealer <Icon.arrow /></Link></div>
        <OnlineGrid />
      </div></section>
    </>
  );
}
