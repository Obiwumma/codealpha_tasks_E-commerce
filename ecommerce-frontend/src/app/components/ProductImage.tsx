'use client';

/* eslint-disable @next/next/no-img-element */
// Product photos come from arbitrary hosts stored in the database, so a plain
// <img> with lazy loading is used rather than next/image (which would need
// every host allow-listed). A broken photo falls back to a jersey silhouette.
import { useEffect, useRef, useState } from 'react';
import { JerseyIcon } from './Icons';

interface Props {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  label?: string;
}

export default function ProductImage({ src, alt, className = '', priority = false, label }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Server-rendered images can fail before React attaches onError, so check
  // once on mount whether the browser already gave up on this one.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailedSrc(img.getAttribute('src'));
  }, [src]);

  if (!src || failedSrc === src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-chalk/25">
        <JerseyIcon size={88} />
        {label && <span className="eyebrow text-[0.65rem] text-chalk/40">{label}</span>}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
