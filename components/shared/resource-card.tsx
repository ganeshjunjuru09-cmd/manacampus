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
        'group relative flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs transition-all duration-200 hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {badge && (
          <span className="rounded-md bg-muted px-2 py-0.5 text-2xs font-semibold text-muted-foreground">
            {badge}
          </span>
        )}
        {trustBadgeType && <TrustBadge type={trustBadgeType} size="sm" />}
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-semibold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-base">
          {title}
        </h3>
        {teluguTitle && (
          <p className="font-telugu text-xs text-primary/60">{teluguTitle}</p>
        )}
      </div>

      <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {description}
      </p>

      {meta && meta.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground/80">
          {meta.map((m, i) => {
            const Icon = metaIcons[m.icon];
            return (
              <span key={i} className="inline-flex items-center gap-1">
                <Icon className="h-3 w-3 text-primary/50" />
                {m.text}
              </span>
            );
          })}
        </div>
      )}

      <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary transition-all group-hover:gap-2 group-hover:text-primary/80">
        {actionLabel}
        <ArrowRight className="h-3 w-3" />
      </span>
    </Link>
  );
}
