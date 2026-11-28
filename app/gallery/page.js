import { GALLERY, seo } from '@/lib/data';
import { PageHero } from '@/components/ui';
import { Gallery } from '@/components/client';

export const metadata = seo({
  title: 'Gallery',
  description: 'Photos of Harsh Poly Ropes products, rope production and applications in Bhavnagar, Gujarat.',
  path: '/gallery/', image: 'slides/slider3.jpg',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Inside our" soft="units." sub="Products, production and rope at work." img="slides/slider3.jpg" />
      <section className="sec"><div className="wrap"><Gallery images={GALLERY} /></div></section>
    </>
  );
}
