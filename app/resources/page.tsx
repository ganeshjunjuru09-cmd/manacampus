import Link from 'next/link';
import {
  BookOpen,
  ChevronRight,
  Landmark,
  GraduationCap,
  HeartPulse,
  Scale,
  Briefcase,
  Newspaper,
} from 'lucide-react';

export const metadata = {
  title: 'Resources',
  description: 'Guides, documents, and learning resources.',
};

const resources = [
  { icon: Landmark, label: 'Government guides', desc: 'Step-by-step help for official services', href: '/government', tint: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { icon: GraduationCap, label: 'Student resources', desc: 'Exam prep, scholarships and college info', href: '/students', tint: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
  { icon: Briefcase, label: 'Jobs & internships', desc: 'Openings and application guidance', href: '/student/jobs', tint: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { icon: HeartPulse, label: 'Health information', desc: 'Trusted health articles and camp schedules', href: '/health', tint: 'bg-teal-500/10 text-teal-600 dark:text-teal-400' },
  { icon: Scale, label: 'Legal information', desc: 'Your rights explained in plain language', href: '/legal', tint: 'bg-sky-500/10 text-sky-600 dark:text-sky-400' },
  { icon: Newspaper, label: 'Trusted updates', desc: 'Verified announcements and alerts', href: '/updates', tint: 'bg-violet-500/10 text-violet-600 dark:text-violet-400' },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-full bg-muted/30 pb-10">
      <div className="bg-background px-4 pb-3 pt-4">
        <div className="mx-auto max-w-xl">
          <h1 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <BookOpen className="h-5 w-5 text-primary" />
            Resources
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Guides, documents, and learning material for every topic.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl px-4">
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {resources.map((r, i) => {
            const Icon = r.icon;
            return (
              <Link
                key={r.label}
                href={r.href}
                className={`flex items-center gap-3 px-4 py-3.5 transition active:bg-muted/50 ${i < resources.length - 1 ? 'border-b border-border/40' : ''}`}
              >
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.tint}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-foreground">{r.label}</span>
                  <span className="block text-2xs text-muted-foreground">{r.desc}</span>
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
