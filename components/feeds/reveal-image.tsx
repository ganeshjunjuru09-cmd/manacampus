'use client';

import { useState, type ImgHTMLAttributes } from 'react';

interface RevealImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export function RevealImage({ src, alt, className, onLoad, ...rest }: RevealImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <div className="ls-reveal-placeholder" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`${className ?? ''} ${loaded ? 'ls-reveal-img--loaded' : 'ls-reveal-img--loading'}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        {...rest}
      />
    </>
  );
}
