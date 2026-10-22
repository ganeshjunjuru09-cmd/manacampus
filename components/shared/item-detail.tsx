import Link from 'next/link';
import { ArrowLeft, ExternalLink, Phone, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import type { TrustBadgeType } from '@/components/trust/trust-badge';

interface DetailField {
  label: string;
  value: string;
}

interface ItemDetailProps {
  backHref: string;
  backLabel: string;
  title: string;
  teluguTitle?: string;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  description?: string;
  fields?: DetailField[];
  listFields?: { label: string; items: string[] }[];
  location?: string;
  date?: string;
  phone?: string;
  officialUrl?: string;
  actionLabel?: string;
  actionHref?: string;
  children?: React.ReactNode;
}

export function ItemDetail({
  backHref,
  backLabel,
  title,
  teluguTitle,
  badge,
  trustBadgeType,
  description,
  fields,
  listFields,
  location,
  date,
  phone,
  officialUrl,
  actionLabel = 'Visit Official Page',
  actionHref,
  children,
}: ItemDetailProps) {
  return (
    <div className="mx-auto max-w-screen-xl px-4 pb-6 pt-[max(1rem,env(safe-area-inset-top,0px))] sm:px-6 lg:px-8">
      <Link
        href={backHref}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7">
        <div className="flex items-center gap-2">
          {badge && (
            <span className="rounded-md bg-muted px-2 py-0.5 text-2xs font-semibold text-muted-foreground">
              {badge}
            </span>
          )}
          {trustBadgeType && <TrustBadge type={trustBadgeType} size="sm" />}
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h1>
          {teluguTitle && (
            <p className="mt-1 font-telugu text-sm text-primary/60">{teluguTitle}</p>
          )}
        </div>

        {description && (
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
        )}

        {(location || date || phone) && (
          <div className="flex flex-wrap gap-x-5 gap-y-2.5 border-y border-border/60 py-3 text-xs text-muted-foreground">
            {location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {location}
              </span>
            )}
            {date && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                {date}
              </span>
            )}
            {phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-primary" />
                {phone}
              </span>
            )}
          </div>
        )}

        {fields && fields.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.label} className="rounded-lg border border-border/60 bg-muted/30 p-3.5">
                <p className="text-2xs font-semibold uppercase tracking-wide text-muted-foreground/80">
                  {field.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">{field.value}</p>
              </div>
            ))}
          </div>
        )}

        {listFields && listFields.length > 0 && (
          <div className="flex flex-col gap-5">
            {listFields.map((list) => (
              <div key={list.label}>
                <h3 className="mb-2.5 text-sm font-semibold text-foreground">{list.label}</h3>
                <ul className="flex flex-col gap-2">
                  {list.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {children}

        {(officialUrl || actionHref) && (
          <div className="mt-2 flex flex-wrap gap-2.5">
            {actionHref && (
              <Link
                href={actionHref}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.98]"
              >
                {actionLabel}
                <ExternalLink className="h-4 w-4" />
              </Link>
            )}
            {officialUrl && (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/30 hover:shadow-sm active:scale-[0.98]"
              >
                Official Website
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
