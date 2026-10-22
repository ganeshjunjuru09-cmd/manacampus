'use client';

import Link from 'next/link';
import {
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
  ArrowRight,
} from 'lucide-react';

const pillars = [
  { icon: Landmark, label: 'Government', desc: 'Services, schemes and official updates', href: '/government', color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-500/10' },
  { icon: GraduationCap, label: 'Students', desc: 'Scholarships, exams, colleges and jobs', href: '/students', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: HandHeart, label: 'Volunteers', desc: 'Blood, food and community drives', href: '/volunteer', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
  { icon: HeartPulse, label: 'Health', desc: 'Medical camps and health information', href: '/health', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10' },
  { icon: Scale, label: 'Legal', desc: 'Know your rights in plain language', href: '/legal', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10' },
  { icon: Users, label: 'Community', desc: 'Events, discussions and organizations', href: '/community', color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-500/10' },
];

const stats = [
  { value: '25+', label: 'Features' },
  { value: '3', label: 'Languages' },
  { value: '100%', label: 'Free to use' },
];

const signatures = [
  { icon: Droplet, label: 'Blood donation', color: 'text-rose-600 dark:text-rose-400' },
  { icon: UtensilsCrossed, label: 'Annadanam', color: 'text-amber-600 dark:text-amber-400' },
  { icon: HeartPulse, label: 'Medical camps', color: 'text-emerald-600 dark:text-emerald-400' },
  { icon: Sparkles, label: 'LokaCore AI', color: 'text-primary' },
];

export default function AboutPage() {
  return (
    <div className="min-h-full bg-background pb-10">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0d4e4a] via-[#0f5e58] to-[#137a6f] px-5 pb-16 pt-12 text-white">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/[0.07]" />
        <div className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-white/[0.04]" />
        <div className="pointer-events-none absolute right-1/3 top-1/4 h-24 w-24 rounded-full bg-amber-400/10 blur-2xl" />
        <div className="relative mx-auto max-w-xl">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">About ManaCampus</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">
            A free civic platform connecting people with government services, student resources,
            volunteer opportunities, and trusted community information — all in one place.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-8 w-full max-w-xl space-y-4 px-4">
        {/* Stats strip */}
        <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card p-1 shadow-md">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-0.5 py-4">
              <span className="text-xl font-extrabold text-primary">{s.value}</span>
              <span className="text-2xs font-medium text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Mission */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Target className="h-4 w-4" />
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
          <div className="flex items-center gap-2.5 border-b border-border/60 px-5 py-3.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Compass className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-bold text-foreground">What&apos;s inside</h2>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border/30">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.label}
                  href={p.href}
                  className="group flex items-start gap-3 bg-card p-4 transition-all hover:bg-muted/30 active:scale-[0.98]"
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${p.bg} ${p.color} transition-transform group-hover:scale-110`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-foreground">{p.label}</span>
                    <span className="mt-0.5 block text-2xs leading-snug text-muted-foreground">{p.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Signature services */}
        <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Droplet className="h-4 w-4" />
            </span>
            <h2 className="text-sm font-bold text-foreground">Signature services</h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {signatures.map((s) => {
              const Icon = s.icon;
              return (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground"
                >
                  <Icon className={`h-3.5 w-3.5 ${s.color}`} />
                  {s.label}
                </span>
              );
            })}
          </div>
        </section>

        <p className="pb-2 text-center text-xs text-muted-foreground/60">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
