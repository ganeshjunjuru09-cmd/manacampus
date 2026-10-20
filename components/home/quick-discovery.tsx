import Link from 'next/link';
import { cn } from '@/lib/utils';
import { quickDiscoveryCategories } from '@/lib/home-data';
import {
  LifeBuoy,
  GraduationCap,
  Landmark,
  Scale,
  HeartPulse,
  Briefcase,
  Users,
  Building2,
  CalendarDays,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  LifeBuoy,
  GraduationCap,
  Landmark,
  Scale,
  HeartPulse,
  Briefcase,
  Users,
  Building2,
  CalendarDays,
};

export function QuickDiscovery() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-5 md:grid-cols-10 lg:grid-cols-10">
          {quickDiscoveryCategories.map((cat) => {
            const Icon = iconMap[cat.icon];
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="group flex flex-col items-center gap-1 rounded-md border border-border bg-card p-2 text-center transition hover:border-primary/30 hover:bg-primary/[0.02] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-foreground transition group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-2xs font-medium text-foreground">
                  {cat.label}
                </span>
                <span className="font-telugu text-2xs text-muted-foreground/70 hidden sm:block">
                  {cat.teluguLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
