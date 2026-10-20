'use client';

import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, MoreVertical, Flag } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { type FeedPost } from '@/lib/feeds-data';
import { FeedActionButtons } from '@/components/feeds/feed-actions';
import { FeedEngagementCounts } from '@/components/feeds/feed-engagement-counts';
import { FeedAuthorHeader } from '@/components/feeds/feed-author-header';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import { CardShell, FeedMetaRow, SourceRow, CardFooter } from '@/components/feeds/card-shell';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { RevealImage } from '@/components/feeds/reveal-image';

export function FeedCardImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={cn('relative mx-4 mt-3 h-40 overflow-hidden rounded-xl sm:mx-5 sm:mt-4 sm:h-48', className)}>
      <RevealImage
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

interface FeedCardLayoutProps {
  post: FeedPost;
  imageNode?: ReactNode;
  detailsNode?: ReactNode;
  className?: string;
  actionVariant?: 'text' | 'primary' | 'secondary' | 'destructive' | 'success' | 'accent';
  showCall?: boolean;
  callHref?: string;
  categoryLabel?: string;
}

const actionStyles: Record<string, string> = {
  text: 'text-xs font-medium text-primary',
  primary:
    'rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90',
  secondary:
    'rounded-md bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground hover:bg-secondary/90',
  destructive:
    'rounded-md bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90',
  success:
    'rounded-md bg-success px-3 py-1.5 text-xs font-semibold text-success-foreground hover:bg-success/90',
  accent:
    'rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:bg-accent/90',
};

export function FeedCardLayout({
  post,
  imageNode,
  detailsNode,
  className,
  actionVariant = 'text',
  showCall,
  callHref,
  categoryLabel,
}: FeedCardLayoutProps) {
  const router = useRouter();
  const cardRef = useRef<HTMLElement>(null);
  const [tracing, setTracing] = useState(false);
  const { openReport } = useFeedInteraction();

  const navigateToDetail = () => {
    router.push(`/feeds/${post.feedId}`);
  };

  const handleCardClick = () => {
    setTracing(true);
    navigateToDetail();
    setTimeout(() => setTracing(false), 500);
  };

  const stopPropagation = (e: MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <CardShell
      ref={cardRef}
      className={cn('flex flex-col cursor-pointer', className)}
      onClick={handleCardClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      <svg
        className={cn('feed-card-trace-overlay', tracing && 'visible')}
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        <rect
          x="0.75"
          y="0.75"
          width="98.5"
          height="98.5"
          rx="12"
          ry="12"
          className="feed-card-trace-line"
        />
      </svg>

      <div className="flex items-start justify-between gap-2 px-4 pt-3 sm:px-5 sm:pt-4" onClick={stopPropagation}>
        <FeedAuthorHeader post={post} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="More options"
              onClick={stopPropagation}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              className="cursor-pointer gap-2 text-destructive focus:text-destructive"
              onClick={() => openReport(post)}
            >
              <Flag className="h-3.5 w-3.5" />
              Report Post
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {imageNode}

      <div
        className="flex flex-1 flex-col gap-3 bg-card px-4 pb-4 pt-3 sm:px-5 sm:pb-5"
        onClick={stopPropagation}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-2xs font-medium uppercase tracking-wide text-muted-foreground sm:text-xs">
            {categoryLabel ?? post.categoryLabel}
          </span>
          <TrustBadge type={post.trustBadge} size="sm" />
        </div>

        <h3 className="text-base font-semibold leading-snug text-foreground sm:text-lg">
          {post.title}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {post.description}
        </p>

        {detailsNode}

        <SourceRow source={post.source} />

        <FeedMetaRow post={post} />

        <CardFooter
          actions={
            <div onClick={stopPropagation}>
              <FeedActionButtons post={post} showCall={showCall} callHref={callHref} />
            </div>
          }
          primaryAction={
            <Link
              href={`/feeds/${post.feedId}`}
              onClick={stopPropagation}
              className={cn(
                'inline-flex items-center gap-1 transition hover:gap-2',
                actionStyles[actionVariant]
              )}
            >
              {post.actionLabel || 'View Details'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div onClick={stopPropagation}>
          <FeedEngagementCounts feedId={post.feedId} />
        </div>
      </div>
    </CardShell>
  );
}
