import Link from 'next/link';
import { ArrowRight, HeartPulse, Building2, Landmark, Users, MapPin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface OrgCard {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
}

const orgCards: OrgCard[] = [
  {
    label: 'Hospitals',
    description: 'Hospitals & clinics near you',
    href: '/health#hospitals',
    icon: HeartPulse,
    iconBg: 'bg-success/10',
    iconColor: 'text-success',
  },
  {
    label: 'NGOs & Trusts',
    description: 'Non-profits and charitable trusts',
    href: '/organizations#ngos',
    icon: Building2,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
  },
  {
    label: 'Government Services',
    description: 'Offices and public service centers',
    href: '/government#services',
    icon: Landmark,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    label: 'Community Organizations',
    description: 'Local groups and collectives',
    href: '/organizations#community',
    icon: Users,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    label: 'Nearby Services',
    description: 'Find help and resources close by',
    href: '/discover#nearby',
    icon: MapPin,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
  },
];

export function NearbyServices() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground sm:text-xl">
              Organizations & Services
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Discover trusted organizations and essential services
            </p>
          </div>
          <Link
            href="/organizations"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary transition hover:gap-2"
          >
            View All
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {orgCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="group flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg} ${card.iconColor} transition group-hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{card.label}</p>
                  <p className="mt-0.5 text-2xs text-muted-foreground">{card.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
