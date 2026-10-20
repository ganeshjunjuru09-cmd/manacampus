import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Phone, Globe } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { cn } from '@/lib/utils';

interface ResourceCardProps {
  title: string;
  teluguTitle?: string;
  description: string;
  href: string;
  badge?: string;
  trustBadgeType?: import('@/components/trust/trust-badge').TrustBadgeType;
  meta?: { icon: 'location' | 'date' | 'phone' | 'website'; text: string }[];
  actionLabel?: string;
  className?: string;
}

export function ResourceCard({
  title,
  teluguTitle,
  description,
  href,
  badge,
  trustBadgeType,
  meta,
  actionLabel = 'View Details',
  className,
}: ResourceCardProps) {
  const metaIcons = {
    location: MapPin,
    date: Calendar,
    phone: Phone,
    website: Globe,
  };

  return (
    <Link
      href={href}
      className={cn(
        'group flex flex-col gap-2 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm',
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
      {meta && meta.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground">
          {meta.map((m, i) => {
            const Icon = metaIcons[m.icon];
            return (
              <span key={i} className="inline-flex items-center gap-1">
                <Icon className="h-3 w-3" />
                {m.text}
              </span>
            );
          })}
        </div>
      )}
      <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-primary transition group-hover:gap-2 group-hover:text-primary/80">
        {actionLabel}
        <ArrowRight className="h-3 w-3" />
      </span>
    </Link>
  );
}
