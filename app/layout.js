import './globals.css';
import { SITE_URL, CO, IMG, ONLINE } from '@/lib/data';
import { Header, Effects } from '@/components/client';
import { Footer } from '@/components/ui';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Harsh Poly Ropes Pvt. Ltd. | PP & HDPE Rope Manufacturer, Bhavnagar', template: '%s | Harsh Poly Ropes' },
  description: 'Manufacturer of polypropylene rope, HDPE rope and monofilament niwar in Bhavnagar, Gujarat: Polygold, Goldmedal, Everest, Supremo, 5 Star and more. ISI marked.',
  applicationName: CO.name,
  keywords: ['PP rope manufacturer', 'polypropylene rope', 'HDPE rope', 'monofilament niwar', 'niwar manufacturer Bhavnagar', 'rope manufacturer Gujarat', 'Polygold rope', 'Goldmedal rope', 'Everest rope', 'rope dealership'],
  formatDetection: { telephone: false },
  ...(process.env.BASE_PATH ? { robots: { index: false, follow: false } } : {}),
};
export const viewport = { themeColor: '#0b0c0e', width: 'device-width', initialScale: 1 };

// Structured data: tells Google this is a manufacturer with an address, phone and products
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE_URL + '/#org',
  name: CO.name,
  alternateName: ['Harsh Poly Ropes', CO.group],
  slogan: 'We Define Strength',
  description: 'Manufacturer, supplier, exporter and wholesaler of synthetic ropes and twines in Bhavnagar, Gujarat.',
  url: SITE_URL,
  logo: SITE_URL + '/brand/logo.png',
  foundingDate: '1980',
  email: CO.email,
  telephone: CO.tel[0],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 30 },
  taxID: CO.gst,
  address: { '@type': 'PostalAddress', streetAddress: CO.street, addressLocality: CO.city, addressRegion: CO.region, postalCode: CO.pin, addressCountry: 'IN' },
  hasCredential: { '@type': 'EducationalOccupationalCredential', name: `${CO.iso.std} ${CO.iso.name}`, credentialCategory: 'certification',
    identifier: CO.iso.no, recognizedBy: { '@type': 'Organization', name: CO.iso.body, url: CO.iso.verify }, validUntil: '2029-12-17' },
  sameAs: ONLINE.filter((o) => o.name !== 'Google Maps').map((o) => o.url),
  contactPoint: CO.people.map(([n, , tel]) => ({ '@type': 'ContactPoint', name: n, telephone: tel, contactType: 'sales', availableLanguage: ['English', 'Hindi', 'Gujarati'] })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://harshpolyropes.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@300;400;600;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="on-dark">
        <Header />
        <main>{children}</main>
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
