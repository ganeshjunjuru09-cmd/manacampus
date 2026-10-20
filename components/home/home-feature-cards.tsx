import Link from 'next/link';
import { GraduationCap, School, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCard {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: typeof GraduationCap;
  accent: string;
  iconBg: string;
  iconColor: string;
}

const cards: FeatureCard[] = [
  {
    id: 'colleges',
    label: 'Colleges',
    description: 'Search by name, code, course or location',
    href: '/student/colleges',
    icon: GraduationCap,
    accent: 'text-secondary',
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
  },
  {
    id: 'schools',
    label: 'Schools',
    description: 'Discover schools & institutes near you',
    href: '/student/institutions',
    icon: School,
    accent: 'text-success',
    iconBg: 'bg-success/10',
    iconColor: 'text-success',
  },
];

export function HomeFeatureCards() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2.5">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                className={cn(
                  'group flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:border-primary/20 hover:shadow-sm active:scale-[0.98]',
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105',
                    card.iconBg,
                    card.iconColor
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <h3 className={cn('text-[13px] font-bold tracking-tight', card.accent)}>
                    {card.label}
                  </h3>
                  <p className="truncate text-[10px] leading-tight text-muted-foreground">
                    {card.description}
                  </p>
                </div>
                <ArrowRight className={cn('h-3.5 w-3.5 shrink-0 transition-all duration-200 group-hover:translate-x-0.5', card.accent, 'opacity-40 group-hover:opacity-100')} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
