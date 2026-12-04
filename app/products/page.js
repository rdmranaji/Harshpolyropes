import { IMG, CO, PRODUCTS, GROUPS, SITE_URL, seo, groupOf } from '@/lib/data';
import { Icon, PageHero, asset } from '@/components/ui';
import { ProductBrowser } from '@/components/client';

export const metadata = seo({
  title: 'Products | PP Rope, HDPE Rope & Monofilament Niwar',
  description: 'Polygold, Polysoft, Goldmedal and Gaurav PP ropes; Everest HDPE, Everest packet and Goldmedal black rope; Supremo, 5 Star, Utsav, Hot n Cool, Madhuban and Paradise niwar.',
  path: '/products/', image: 'product/07.jpg',
});

const listLd = {
  '@context': 'https://schema.org', '@type': 'ItemList', name: 'Harsh Poly Ropes products',
  itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.full, url: `${SITE_URL}/products/${p.id}/` })),
};

export default function Products() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <PageHero eyebrow="Products" title="Thirteen brands." soft="Three product families." sub="Polypropylene rope, HDPE rope and monofilament niwar. Search the range or filter by family." img="product/07.jpg" />
      <section className="sec">
        {GROUPS.map((g) => <span key={g.id} id={g.id} className="anchor" />)}
        <div className="wrap">
          <ProductBrowser />
          <div className="dl-band reveal">
            <div><h3>Company profile &amp; product list</h3><p className="muted">All brands, sizes and contact details in one PDF.</p></div>
            <a className="btn" href={asset(CO.brochure)} target="_blank" rel="noopener"><Icon.dl /> Download PDF</a>
          </div>
        </div>
      </section>
    </>
  );
}
