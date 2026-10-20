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
    <div className="mx-auto max-w-screen-xl px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top,0px))] sm:px-6 lg:px-8">
      <Link
        href={backHref}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:p-6">
        <div className="flex items-center gap-2">
          {badge && (
            <span className="rounded bg-muted px-2 py-0.5 text-2xs font-medium text-muted-foreground">
              {badge}
            </span>
          )}
          {trustBadgeType && <TrustBadge type={trustBadgeType} size="sm" />}
        </div>

        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h1>
          {teluguTitle && (
            <p className="mt-1 font-telugu text-sm text-primary/70">{teluguTitle}</p>
          )}
        </div>

        {description && (
          <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
        )}

        {(location || date || phone) && (
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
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
              <div key={field.label} className="rounded-lg border border-border bg-background/50 p-3">
                <p className="text-2xs font-medium uppercase tracking-wide text-muted-foreground">
                  {field.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">{field.value}</p>
              </div>
            ))}
          </div>
        )}

        {listFields && listFields.length > 0 && (
          <div className="flex flex-col gap-4">
            {listFields.map((list) => (
              <div key={list.label}>
                <h3 className="mb-2 text-sm font-semibold text-foreground">{list.label}</h3>
                <ul className="flex flex-col gap-1.5">
                  {list.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/60" />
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
          <div className="mt-2 flex flex-wrap gap-2">
            {actionHref && (
              <Link
                href={actionHref}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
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
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/30"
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
