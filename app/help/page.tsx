import Link from 'next/link';
import {
  LifeBuoy,
  Droplet,
  Stethoscope,
  GraduationCap,
  UtensilsCrossed,
  PawPrint,
  Phone,
  AlertTriangle,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';

export const metadata = {
  title: 'Help',
  description: 'Find help, request help, emergency resources, blood support, and more.',
};

const helpCategories: { icon: LucideIcon; label: string; desc: string; href: string; tint: string }[] = [
  { icon: Droplet, label: 'Blood Support', desc: 'Find donors or request blood urgently', href: '/services/blood-donation', tint: 'text-rose-600 bg-rose-500/10' },
  { icon: Stethoscope, label: 'Medical Camps', desc: 'Free health camps near you', href: '/services/medical-camps', tint: 'text-teal-600 bg-teal-500/10' },
  { icon: UtensilsCrossed, label: 'Food & Essential Support', desc: 'Annadanam and food drives', href: '/services/annadanam', tint: 'text-amber-600 bg-amber-500/10' },
  { icon: GraduationCap, label: 'Education Support', desc: 'Scholarships and student assistance', href: '/students', tint: 'text-sky-600 bg-sky-500/10' },
  { icon: PawPrint, label: 'Animal Rescue', desc: 'Rescue and welfare services', href: '/services/animal-welfare', tint: 'text-violet-600 bg-violet-500/10' },
  { icon: LifeBuoy, label: 'Emergency Resources', desc: 'Helplines and urgent contacts', href: '/help/emergency-resources', tint: 'text-red-600 bg-red-500/10' },
];

const emergencyContacts = [
  { label: 'Ambulance', number: '108' },
  { label: 'Police', number: '100' },
  { label: 'Health Helpline', number: '104' },
  { label: 'Cyber Crime', number: '1930' },
  { label: 'Women Helpline', number: '181' },
  { label: 'Child Helpline', number: '1098' },
];

export default function HelpPage() {
  return (
    <div className="min-h-full bg-muted/30 pb-12">
      {/* Header */}
      <div className="bg-background px-4 pb-4 pt-6">
        <div className="mx-auto max-w-xl">
          <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <LifeBuoy className="h-5 w-5 text-primary" />
            Help &amp; Support
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Find the right support — from urgent blood requests to everyday essentials.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-4 px-4">
        {/* Emergency strip */}
        <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
          <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            In an emergency, call now
          </h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {emergencyContacts.slice(0, 3).map((c) => (
              <a
                key={c.label}
                href={`tel:${c.number}`}
                className="flex flex-col items-center gap-0.5 rounded-xl bg-background p-2.5 text-center shadow-sm transition active:scale-95"
              >
                <span className="text-base font-extrabold text-destructive">{c.number}</span>
                <span className="text-2xs text-muted-foreground">{c.label}</span>
              </a>
            ))}
          </div>
          <Link
            href="/help/emergency-resources"
            className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400"
          >
            All emergency contacts
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* Help categories */}
        <section>
          <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Browse by need
          </h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            {helpCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className={`flex items-center gap-3 px-4 py-3.5 transition active:bg-muted/50 ${i < helpCategories.length - 1 ? 'border-b border-border/40' : ''}`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${cat.tint}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{cat.label}</span>
                    <span className="block text-2xs text-muted-foreground">{cat.desc}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* More emergency contacts */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Phone className="h-4 w-4 text-primary" />
            Important helplines
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {emergencyContacts.slice(3).map((c) => (
              <a
                key={c.label}
                href={`tel:${c.number}`}
                className="flex flex-col items-center gap-0.5 rounded-xl bg-muted/40 p-2.5 text-center transition active:scale-95"
              >
                <span className="text-sm font-extrabold text-foreground">{c.number}</span>
                <span className="text-2xs text-muted-foreground">{c.label}</span>
              </a>
            ))}
          </div>
        </section>

        <p className="text-center text-xs text-muted-foreground">
          ManaCampus is an information platform and cannot provide emergency response. Always call 108 for medical emergencies.
        </p>
      </div>
    </div>
  );
}
