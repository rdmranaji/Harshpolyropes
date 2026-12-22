import DetailsForm from '@/components/details-form';

// Private page for the client to send product details. Not linked anywhere, hidden from Google.
export const metadata = { title: 'Website details form', robots: { index: false, follow: false } };

export default function Page() {
  return <section className="sec pd-hero"><div className="wrap" style={{ maxWidth: 760 }}><DetailsForm /></div></section>;
}
