import Link from 'next/link';
import {
  Landmark,
  GraduationCap,
  HeartPulse,
  Droplet,
  UtensilsCrossed,
  PawPrint,
  Scale,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';

export const metadata = {
  title: 'Services',
  description: 'Government and public services available on ManaCampus.',
};

const services = [
  { icon: Landmark, label: 'Government services', desc: 'Official portals, schemes, and how-to guides', href: '/government', tint: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { icon: GraduationCap, label: 'Student services', desc: 'Scholarships, exams, colleges and counselling', href: '/students', tint: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { icon: HeartPulse, label: 'Medical camps', desc: 'Free check-up camps near you', href: '/services/medical-camps', tint: 'bg-teal-500/10 text-teal-600 dark:text-teal-400' },
  { icon: Droplet, label: 'Blood donation', desc: 'Find donors or request blood urgently', href: '/services/blood-donation', tint: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
  { icon: UtensilsCrossed, label: 'Annadanam', desc: 'Free meal programs and food drives', href: '/services/annadanam', tint: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { icon: PawPrint, label: 'Animal welfare', desc: 'Rescue, feed and adopt stray animals', href: '/services/animal-welfare', tint: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
  { icon: Scale, label: 'Legal aid', desc: 'Know your rights in plain language', href: '/legal', tint: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-full bg-muted/30 pb-10">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary to-teal-700 px-4 pb-14 pt-10 text-primary-foreground">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-xl">
          <h1 className="text-2xl font-extrabold tracking-tight">Services</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/90">
            Browse government and community services available across Andhra Pradesh and India.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-6 w-full max-w-xl px-4">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.label}
                href={s.href}
                className={`flex items-center gap-3 px-4 py-3.5 transition active:bg-muted/50 ${i < services.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${s.tint}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-foreground">{s.label}</span>
                  <span className="block text-2xs text-muted-foreground">{s.desc}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </section>

        <p className="mt-4 pb-2 text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
