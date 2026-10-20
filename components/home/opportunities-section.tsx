import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { getOpportunities } from '@/lib/home-data';

export function OpportunitiesSection() {
  const items = getOpportunities();

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Opportunities
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Scholarships, jobs, internships, training, and volunteer roles
            </p>
          </div>
          <Link
            href="/opportunities"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-2"
          >
            View all
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                <p className="text-xs text-muted-foreground">{item.provider}</p>
                <div className="flex flex-col gap-1 text-2xs text-muted-foreground">
                  <span>{item.location}</span>
                  <span className="rounded bg-muted px-1.5 py-0.5">
                    {item.meta}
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
