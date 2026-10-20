import { TrustBadge } from '@/components/trust/trust-badge';
import { LocationBadge } from '@/components/shared/location-badge';
import { DateTimeDisplay } from '@/components/shared/date-time-display';
import { Phone, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import type { TrustBadgeType } from '@/components/trust/trust-badge';
import { cn } from '@/lib/utils';

interface DetailCardProps {
  title: string;
  teluguTitle?: string;
  description: string;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  date?: string;
  time?: string;
  location?: string;
  phone?: string;
  href?: string;
  actionLabel?: string;
  externalLink?: boolean;
  meta?: { label: string; value: string }[];
  className?: string;
}

export function DetailCard({
  title,
  teluguTitle,
  description,
  badge,
  trustBadgeType,
  date,
  time,
  location,
  phone,
  href,
  actionLabel = 'View Details',
  externalLink = false,
  meta,
  className,
}: DetailCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {badge && (
          <span className="rounded bg-muted px-1.5 py-0.5 text-2xs text-muted-foreground">
            {badge}
          </span>
        )}
        {trustBadgeType && <TrustBadge type={trustBadgeType} size="sm" />}
      </div>

      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
        {title}
      </h3>
      {teluguTitle && (
        <p className="font-telugu text-xs text-primary/70">{teluguTitle}</p>
      )}
      <p className="line-clamp-2 text-xs text-muted-foreground sm:text-sm">
        {description}
      </p>

      {date && <DateTimeDisplay date={date} time={time} />}
      {location && <LocationBadge location={location} />}

      {meta && meta.length > 0 && (
        <div className="flex flex-col gap-1">
          {meta.map((m) => (
            <div key={m.label} className="flex items-baseline gap-1.5 text-2xs">
              <span className="font-medium text-muted-foreground">{m.label}:</span>
              <span className="text-muted-foreground">{m.value}</span>
            </div>
          ))}
        </div>
      )}

      {phone && (
        <a
          href={`tel:${phone.replace(/\s/g, '')}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          <Phone className="h-3 w-3" />
          {phone}
        </a>
      )}

      {href && (
        <div className="mt-auto pt-1">
          {externalLink ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary transition hover:gap-2 hover:text-primary/80"
            >
              {actionLabel}
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <Link
              href={href}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary transition hover:gap-2 hover:text-primary/80"
            >
              {actionLabel}
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
