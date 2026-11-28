import { IMG, CO, VIDEOS, seo } from '@/lib/data';
import { PageHero } from '@/components/ui';

export const metadata = seo({
  title: 'Videos',
  description: 'Production, testing and product videos from Harsh Poly Ropes, Bhavnagar.',
  path: '/videos/', image: 'slides/slider2.jpg',
});

export default function Videos() {
  return (
    <>
      <PageHero eyebrow="Videos" title="See the rope" soft="being made." sub="Production, testing and product films." img="slides/slider2.jpg" />
      <section className="sec"><div className="wrap">
        {VIDEOS.length ? (
          <div className="vgrid">
            {VIDEOS.map((v) => (
              <div className="vid reveal" key={v}>
                <iframe src={`https://www.youtube-nocookie.com/embed/${v}`} title="Harsh Poly Ropes video" loading="lazy" allowFullScreen />
              </div>
            ))}
          </div>
        ) : (
          <a className="vfeature reveal" href={CO.youtube} target="_blank" rel="noopener" style={{ '--img': `url('${IMG}slides/slider1.jpg')` }}>
            <span className="play">▶</span>
            <div><p className="eyebrow">YouTube</p><h2>Watch our production lines</h2><p>Production, testing and products on the Harsh Poly Ropes channel.</p></div>
          </a>
        )}
      </div></section>
    </>
  );
}
