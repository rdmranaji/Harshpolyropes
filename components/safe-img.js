'use client';
import { useState } from 'react';
/* Image that removes itself if it fails to load (e.g. an external listing photo goes offline) */
export function SafeImg({ src, alt, eager }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img className="safe-img" src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={() => setOk(false)} />;
}
