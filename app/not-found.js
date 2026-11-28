import Link from 'next/link';
import { PageHero } from '@/components/ui';
export const metadata = { title: 'Page not found', robots: { index: false } };
export default function NotFound() {
  return (<><PageHero eyebrow="404" title="This page has" soft="moved." sub="The page you are looking for is not here." img="slides/slider3.jpg" />
    <section className="sec"><div className="wrap center"><Link className="btn btn-lg" href="/">Back to home</Link></div></section></>);
}
