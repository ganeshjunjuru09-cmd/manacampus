import Link from 'next/link';
import { MapPin, ArrowRight, Users } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { getOrganizations } from '@/lib/home-data';

export function OrganizationsSection() {
  const items = getOrganizations();

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Organizations
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              NGOs, trusts, hospitals, and community organizations
            </p>
          </div>
          <Link
            href="/organizations"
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
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <TrustBadge type={item.trustBadge} size="sm" />
                </div>
                <h3 className="text-sm font-semibold leading-snug text-foreground">
                  {item.name}
                </h3>
                {item.teluguName && (
                  <p className="font-telugu text-xs text-primary/70">
                    {item.teluguName}
                  </p>
                )}
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex items-center gap-3 text-2xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                  {item.memberCount && (
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {item.memberCount} members
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
