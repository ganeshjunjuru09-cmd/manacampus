import Link from 'next/link';
import {
  ArrowLeft,
  HandHeart,
  Landmark,
  GraduationCap,
  HeartPulse,
  Scale,
  Users,
  Sparkles,
  ShieldCheck,
  Target,
  Compass,
  Droplet,
  UtensilsCrossed,
} from 'lucide-react';

export const metadata = {
  title: 'About',
  description: 'About ManaCampus — our mission and vision.',
};

const pillars = [
  { icon: Landmark, label: 'Government', desc: 'Services, schemes and official updates', href: '/government' },
  { icon: GraduationCap, label: 'Students', desc: 'Scholarships, exams, colleges and jobs', href: '/students' },
  { icon: HandHeart, label: 'Volunteers', desc: 'Blood, food and community drives', href: '/volunteer' },
  { icon: HeartPulse, label: 'Health', desc: 'Medical camps and health information', href: '/health' },
  { icon: Scale, label: 'Legal', desc: 'Know your rights in plain language', href: '/legal' },
  { icon: Users, label: 'Community', desc: 'Events, discussions and organizations', href: '/community' },
];

const stats = [
  { value: '25+', label: 'Features' },
  { value: '3', label: 'Languages' },
  { value: '100%', label: 'Free to use' },
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-background pb-10">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary to-teal-700 px-4 pb-14 pt-10 text-primary-foreground">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-white/5" />
        <div className="relative mx-auto max-w-xl">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">About ManaCampus</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/90">
            A free civic platform connecting people with government services, student resources,
            volunteer opportunities, and trusted community information — all in one place.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-6 w-full max-w-xl space-y-4 px-4">
        {/* Stats strip */}
        <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card shadow-sm">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 py-3.5">
              <span className="text-lg font-extrabold text-foreground">{s.value}</span>
              <span className="text-2xs text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Mission */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Target className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-bold text-foreground">Our mission</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Important information is often scattered across portals, notice boards, and word of mouth.
            ManaCampus brings it together — verified, translated, and easy to find — so every student,
            volunteer, and family can get help without searching in the dark.
          </p>
        </section>

        {/* What's inside */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Compass className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-bold text-foreground">What&apos;s inside</h2>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border/40">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.label}
                  href={p.href}
                  className="flex items-start gap-2.5 bg-card p-3.5 transition active:bg-muted/50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-foreground">{p.label}</span>
                    <span className="block text-2xs leading-snug text-muted-foreground">{p.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Signature services */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Droplet className="h-3.5 w-3.5" />
            </span>
            <h2 className="text-sm font-bold text-foreground">Signature services</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Droplet, label: 'Blood donation' },
              { icon: UtensilsCrossed, label: 'Annadanam' },
              { icon: HeartPulse, label: 'Medical camps' },
              { icon: Sparkles, label: 'LokaCore AI' },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground"
                >
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  {s.label}
                </span>
              );
            })}
          </div>
        </section>

        <p className="pb-2 text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
