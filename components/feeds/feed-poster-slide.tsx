'use client';

import { ArrowRight } from 'lucide-react';
import { confirmExternalLink, isExternalLink } from '@/components/feeds/external-link-confirm';
import { RevealImage } from '@/components/feeds/reveal-image';
import { useRouter } from 'next/navigation';

interface PosterData {
  image: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  buttonLabel: string;
  href: string;
}

interface FeedPosterSlideProps {
  poster: PosterData;
  active: boolean;
}

export function FeedPosterSlide({ poster, active }: FeedPosterSlideProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isExternalLink(poster.href)) {
      confirmExternalLink(poster.href).then((ok) => {
        if (ok) window.open(poster.href, '_blank');
      });
    } else {
      router.push(poster.href);
    }
  };

  return (
    <div className="ls-feed-poster">
      <div className="ls-feed-poster-image-wrapper">
        <RevealImage
          src={poster.image}
          alt={poster.title}
          className="ls-feed-poster-image"
          loading={active ? 'eager' : 'lazy'}
        />
        <div className="ls-feed-poster-overlay" />
      </div>

      <div className="ls-feed-poster-content">
        <div className="ls-feed-poster-badge">Sponsored</div>
        <h2 className="ls-feed-poster-title">{poster.title}</h2>
        <p className="ls-feed-poster-subtitle">{poster.subtitle}</p>
        <div className="ls-feed-poster-meta">
          <span>{poster.location}</span>
          <span className="ls-feed-poster-meta-sep">·</span>
          <span>{poster.date}</span>
        </div>
      </div>

      <div className="ls-feed-poster-cta">
        <a href={poster.href} className="ls-feed-poster-cta-btn" onClick={handleClick}>
          {poster.buttonLabel}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
