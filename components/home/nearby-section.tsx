import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { getNearbyItems } from '@/lib/home-data';

export function NearbySection() {
  const items = getNearbyItems();

  return (
    <section className="bg-card/50">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Near you
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Help, events, and resources near Visakhapatnam
            </p>
          </div>
          <Link
            href="/discover#nearby"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-2"
          >
            View all
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.categoryIcon;
            return (
              <Link
                key={item.id}
                href={item.actionHref}
                className="group flex flex-col gap-2 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary">
                      <Icon className="h-3 w-3" />
                    </span>
                    {item.category}
                  </span>
                  <TrustBadge type={item.trustBadge} size="sm" />
                </div>
                <h3 className="text-sm font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex items-center gap-3 text-2xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                  <span className="rounded bg-muted px-1.5 py-0.5">
                    {item.distance}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
