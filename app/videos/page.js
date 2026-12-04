import { IMG, CO, VIDEOS, seo } from '@/lib/data';
import { PageHero, Icon } from '@/components/ui';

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
        <div className="vplaylist reveal">
          <iframe src={`https://www.youtube-nocookie.com/embed/videoseries?list=UU${CO.ytChannelId.slice(2)}`} title="Harsh Poly Ropes videos" loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        </div>
        <p className="center"><a className="btn btn-line-d" href={CO.youtube} target="_blank" rel="noopener">Open our YouTube channel <Icon.arrow /></a></p>
        {VIDEOS.length > 0 && (
          <div className="vgrid" style={{ marginTop: '3rem' }}>
            {VIDEOS.map((v) => (
              <div className="vid reveal" key={v}><iframe src={`https://www.youtube-nocookie.com/embed/${v}`} title="Harsh Poly Ropes video" loading="lazy" allowFullScreen /></div>
            ))}
          </div>
        )}
      </div></section>
    </>
  );
}
