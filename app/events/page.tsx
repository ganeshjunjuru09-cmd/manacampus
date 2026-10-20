import Link from 'next/link';
import {
  CalendarDays,
  ChevronRight,
  HeartPulse,
  Droplet,
  Waves,
  PawPrint,
  UtensilsCrossed,
  Users,
  type LucideIcon,
} from 'lucide-react';

export const metadata = {
  title: 'Events',
  description: 'Upcoming community events, camps, and drives.',
};

const events: { icon: LucideIcon; label: string; when: string; href: string; tint: string }[] = [
  { icon: HeartPulse, label: 'Free Medical Camp', when: 'September 28 · Gajuwaka, Visakhapatnam', href: '/services/medical-camps', tint: 'bg-teal-500/10 text-teal-600 dark:text-teal-400' },
  { icon: Droplet, label: 'Blood Donation Camp', when: 'October 10 · ARM Hospital, Visakhapatnam', href: '/services/blood-donation', tint: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  { icon: Waves, label: 'Beach Cleanup Drive', when: 'October 5 · Rushikonda Beach', href: '/community/events', tint: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  { icon: UtensilsCrossed, label: 'Annadanam Food Drive', when: 'Every Sunday · Old Town Community Hall', href: '/services/annadanam', tint: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { icon: PawPrint, label: 'Animal Feeding & Adoption Day', when: 'October 12 · City Shelter Center', href: '/services/animal-welfare', tint: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
];

export default function EventsPage() {
  return (
    <div className="min-h-full bg-muted/30 pb-10">
      <div className="bg-background px-4 pb-3 pt-4">
        <div className="mx-auto max-w-xl">
          <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <CalendarDays className="h-5 w-5 text-primary" />
            Community events
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Upcoming camps, drives, and volunteer activities near you.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-4">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {events.map((e, i) => {
            const Icon = e.icon;
            return (
              <Link
                key={e.label}
                href={e.href}
                className={`flex items-center gap-3 px-4 py-3.5 transition active:bg-muted/50 ${i < events.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${e.tint}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-foreground">{e.label}</span>
                  <span className="block text-2xs text-muted-foreground">{e.when}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </section>

        <Link
          href="/community/events"
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition active:scale-[0.98]"
        >
          <Users className="h-4 w-4" />
          See all community events
        </Link>

        <p className="mt-4 pb-2 text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
