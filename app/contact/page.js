import { CO, waLink, seo } from '@/lib/data';
import { Icon, PageHero, OnlineGrid, MapEmbed } from '@/components/ui';
import { QuoteForm } from '@/components/client';

export const metadata = seo({
  title: 'Contact & Request a Quote',
  description: 'Call, WhatsApp or email Harsh Poly Ropes for PP and HDPE rope prices. GIDC Chitra, Bhavnagar, Gujarat. We reply all seven days.',
  path: '/contact/', image: 'product/10.jpg',
});

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" soft="rope." sub="WhatsApp, call or email. We reply all seven days." img="product/10.jpg" />
      <section className="sec"><div className="wrap contact">
        <div className="cinfo reveal">
          <a className="cline" href={waLink()} target="_blank" rel="noopener"><span className="ic"><Icon.wa /></span><span><small>WhatsApp</small>{CO.phones[0]}</span></a>
          <a className="cline" href={`tel:${CO.tel[0]}`}><span className="ic"><Icon.phone /></span><span><small>Call</small>{CO.phones[0]}<br />{CO.phones[1]}</span></a>
          <a className="cline" href={`mailto:${CO.email}`}><span className="ic"><Icon.mail /></span><span><small>Email</small>{CO.email}</span></a>
          <a className="cline" href={CO.maps} target="_blank" rel="noopener"><span className="ic"><Icon.pin /></span><span><small>Factory &amp; office</small>{CO.address}</span></a>
          <MapEmbed />
        </div>
        <QuoteForm />
      </div></section>
      <section className="sec soft-bg"><div className="wrap">
        <div className="sec-h reveal"><div><p className="eyebrow">Digital presence</p><h2>Find us online</h2></div></div>
        <OnlineGrid />
      </div></section>
    </>
  );
}
