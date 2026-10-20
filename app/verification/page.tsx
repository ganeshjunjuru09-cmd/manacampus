import Link from 'next/link';
import { ShieldCheck, BadgeCheck, Building2, FileSearch, Eye, RefreshCw } from 'lucide-react';

export const metadata = {
  title: 'Verification',
  description: 'How ManaCampus verifies information and organizations.',
};

const steps = [
  {
    icon: FileSearch,
    title: 'Source check',
    desc: 'Every government update, scheme, and result is traced back to an official portal or notice before it is published.',
  },
  {
    icon: Building2,
    title: 'Organization review',
    desc: 'Volunteer organizations and NGOs are reviewed for registration details and community track record.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified badge',
    desc: 'Authors and organizations that pass review get a verified tick, so you know who is behind a post.',
  },
  {
    icon: RefreshCw,
    title: 'Ongoing re-checks',
    desc: 'Listings are re-verified periodically. Outdated deadlines and closed opportunities are flagged or removed.',
  },
  {
    icon: Eye,
    title: 'Community reports',
    desc: 'Anyone can report a post. Reports are reviewed by moderators, and confirmed issues are corrected quickly.',
  },
];

export default function VerificationPage() {
  return (
    <div className="min-h-full bg-background pb-10">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary to-teal-700 px-4 pb-14 pt-10 text-primary-foreground">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-xl">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Verification</h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/90">
            Trust is the core of ManaCampus. Here is how information, organizations, and authors are verified before reaching you.
          </p>
        </div>
      </div>

      <div className="mx-auto -mt-6 w-full max-w-xl space-y-4 px-4">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`flex items-start gap-3 px-4 py-3.5 ${i < steps.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground">
                    <span className="mr-1.5 text-primary">{i + 1}.</span>
                    {s.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </section>

        <Link
          href="/community-guidelines"
          className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-sm transition active:scale-[0.98]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="flex-1 text-sm font-semibold text-foreground">Community guidelines</span>
        </Link>

        <p className="pb-2 text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
