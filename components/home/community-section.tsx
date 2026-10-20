import Link from 'next/link';
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { getCommunityItems } from '@/lib/home-data';

export function CommunitySection() {
  const items = getCommunityItems();

  return (
    <section className="bg-card/50">
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
              Community
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Annadanam, blood drives, medical camps, and social initiatives
            </p>
          </div>
          <Link
            href="/community"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:gap-2"
          >
            View all
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.typeIcon;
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
                    {item.type}
                  </span>
                  <TrustBadge type={item.trustBadge} size="sm" />
                </div>
                <h3 className="text-sm font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                {item.teluguTitle && (
                  <p className="font-telugu text-xs text-primary/70">
                    {item.teluguTitle}
                  </p>
                )}
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.date} · {item.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {item.participantsRegistered}
                    {item.maxParticipants && `/${item.maxParticipants}`}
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
