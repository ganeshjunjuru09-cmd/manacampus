import Link from 'next/link';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { getCategoryConfig, type FeedItem } from '@/lib/home-data';
import { cn } from '@/lib/utils';

interface FeedCardProps {
  item: FeedItem;
  className?: string;
}

export function FeedCard({ item, className }: FeedCardProps) {
  const config = getCategoryConfig(item.category);
  const Icon = config.icon;

  return (
    <article
      className={cn(
        'flex flex-col gap-2.5 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm',
        className
      )}
    >
      {/* Top row: category + trust badge */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary">
            <Icon className="h-3 w-3" />
          </span>
          {item.categoryLabel}
        </span>
        <TrustBadge type={item.trustBadge} size="sm" />
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
        {item.title}
      </h3>
      {item.teluguTitle && (
        <p className="font-telugu text-xs text-primary/70">
          {item.teluguTitle}
        </p>
      )}

      {/* Description */}
      <p className="line-clamp-2 text-xs text-muted-foreground sm:text-sm">
        {item.description}
      </p>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground">
        {item.location && (
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {item.location}
          </span>
        )}
        {item.date && (
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {item.date}
          </span>
        )}
        {item.meta && (
          <span className="rounded bg-muted px-1.5 py-0.5">{item.meta}</span>
        )}
      </div>

      {/* Action */}
      <Link
        href={item.actionHref}
        className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-primary transition hover:gap-2 hover:text-primary/80"
      >
        {item.actionLabel}
        <ArrowRight className="h-3 w-3" />
      </Link>
    </article>
  );
}
