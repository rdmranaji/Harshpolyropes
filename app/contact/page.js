import { CO, waLink, seo } from '@/lib/data';
import { Icon, PageHero, OnlineGrid, MapEmbed, Verify, Reviews, Certificate, TestCertificate } from '@/components/ui';
import { BankDetails } from '@/components/trust';
import { QuoteForm } from '@/components/client';

export const metadata = seo({
  title: 'Contact & Request a Quote',
  description: 'Call Nirav Vachhani (+91 98256 21156) or Vikas Vachhani (+91 98252 08166), WhatsApp or email Harsh Poly Ropes for rope and niwar prices. GIDC Chitra, Bhavnagar.',
  path: '/contact/', image: 'product/10.jpg',
});

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" soft="rope." sub="WhatsApp, call or email. We reply all seven days." img="product/10.jpg" />
      <section className="sec"><div className="wrap contact">
        <div className="cinfo reveal">
          <a className="cline" href={waLink()} target="_blank" rel="noopener"><span className="ic"><Icon.wa /></span><span><small>WhatsApp</small>{CO.phones[0]}</span></a>
          {CO.people.map(([n, show, tel]) => (
            <a key={tel} className="cline" href={`tel:${tel}`}><span className="ic"><Icon.phone /></span><span><small>Call {n}</small>{show}</span></a>
          ))}
          <a className="cline" href={`mailto:${CO.email}`}><span className="ic"><Icon.mail /></span><span><small>Email</small>{CO.email}</span></a>
          <a className="cline" href={CO.maps} target="_blank" rel="noopener"><span className="ic"><Icon.pin /></span><span><small>Office &amp; factory</small>{CO.address}</span></a>
          <a className="cline" href={CO.waChannel} target="_blank" rel="noopener"><span className="ic"><Icon.wa /></span><span><small>WhatsApp Channel</small>Latest prices &amp; updates</span></a>
          <a className="cline" href={CO.card} target="_blank" rel="noopener"><span className="ic"><Icon.arrow /></span><span><small>Digital business card</small>Save our contact</span></a>
          <MapEmbed />
        </div>
        <QuoteForm />
      </div></section>
      <section className="sec pt0"><div className="wrap split top">
        <BankDetails />
        <div className="reveal"><p className="eyebrow">Company details</p><h2>Verify us</h2>
          <p className="muted" style={{ margin: '1rem 0 0' }}>Every registration below can be checked on the government portal.</p></div>
      </div><div className="wrap" style={{ marginTop: '2rem' }}><Verify /><div style={{ marginTop: '3rem' }}><Certificate /></div>
        <div style={{ marginTop: '1.5rem' }}><TestCertificate /></div></div></section>
      <section className="sec pt0"><div className="wrap"><Reviews /></div></section>
      <section className="sec soft-bg"><div className="wrap">
        <div className="sec-h reveal" id="online"><div><p className="eyebrow">Digital presence</p><h2>Find us online</h2></div></div>
        <OnlineGrid />
      </div></section>
    </>
  );
}
