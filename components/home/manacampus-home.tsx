'use client';

import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  Landmark,
  Users,
  BookOpen,
  Award,
  Sparkles,
  FileText,
  ArrowRight,
  Bookmark,
  MapPin,
  Building2,
  Calculator,
  TrendingUp,
  HeartPulse,
  HandHeart,
  Scale,
  type LucideIcon,
} from 'lucide-react';

interface CategoryCard {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

const categories: CategoryCard[] = [
  { id: 'private-jobs', label: 'Private Jobs', href: '/student/jobs', icon: Briefcase, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'campus-placements', label: 'Campus Placements', href: '/student/internships', icon: Users, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'govt-jobs', label: 'Government Jobs', href: '/government', icon: Landmark, color: '#FFA500', bgColor: '#FFA5000F' },
  { id: 'internships', label: 'Internships', href: '/student/internships', icon: GraduationCap, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'colleges', label: 'Colleges & Courses', href: '/student/colleges', icon: BookOpen, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'scholarships', label: 'Scholarships', href: '/student/scholarships', icon: Award, color: '#FFA500', bgColor: '#FFA5000F' },
  { id: 'counselling', label: 'Counselling', href: '/student/counselling', icon: Calculator, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'skills', label: 'Skills & Learning', href: '/student/online-courses', icon: Sparkles, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'career-resources', label: 'Career Resources', href: '/opportunities', icon: FileText, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'latest-updates', label: 'Latest Updates', href: '/updates', icon: TrendingUp, color: '#FFA500', bgColor: '#FFA5000F' },
];

interface OpportunityCard {
  id: string;
  title: string;
  company: string;
  type: string;
  location: string;
  experience: string;
  salary?: string;
  isSample: boolean;
  href: string;
}

const opportunities: OpportunityCard[] = [
  {
    id: 'opp-1',
    title: 'Associate Software Engineer',
    company: 'TCS',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '0-2 years',
    salary: '₹3.5-5.0 LPA',
    isSample: true,
    href: '/student/jobs',
  },
  {
    id: 'opp-2',
    title: 'Business Analyst',
    company: 'WNS Global',
    type: 'Full-time',
    location: 'Visakhapatnam',
    experience: '1-3 years',
    salary: '₹4.0-6.5 LPA',
    isSample: true,
    href: '/student/jobs',
  },
  {
    id: 'opp-3',
    title: 'Systems Engineer Trainee',
    company: 'Infosys',
    type: 'Fresher',
    location: 'Bangalore',
    experience: 'Fresher',
    isSample: true,
    href: '/student/jobs',
  },
];

const quickLinks = [
  { label: 'Health', href: '/health', icon: HeartPulse, tint: 'text-rose-600 bg-rose-500/10' },
  { label: 'Legal', href: '/legal', icon: Scale, tint: 'text-sky-600 bg-sky-500/10' },
  { label: 'Volunteer', href: '/volunteer', icon: HandHeart, tint: 'text-emerald-600 bg-emerald-500/10' },
  { label: 'Community', href: '/community', icon: Users, tint: 'text-amber-600 bg-amber-500/10' },
];

export function ManaCampusHero() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d4e4a] via-[#0f5e58] to-[#137a6f] p-5 text-white shadow-lg">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-amber-400/10 blur-2xl" />
      <div className="relative z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white/80 backdrop-blur-sm">
          <Sparkles className="h-3 w-3" />
          ManaCampus
        </span>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight">
          Your Future Starts Here
        </h1>
        <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-white/75">
          Discover jobs, placements, scholarships and learning opportunities — all in one place.
        </p>
        <Link
          href="/opportunities"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0d4e4a] shadow-md transition active:scale-95 hover:shadow-lg"
        >
          Explore Opportunities
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

export function ManaCampusQuickLinks() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {quickLinks.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-border/50 bg-card p-2.5 transition active:scale-95 hover:border-primary/30 hover:shadow-sm"
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${link.tint}`}>
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-[0.65rem] font-semibold text-foreground">{link.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function ManaCampusCategories() {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold text-foreground">Explore Your Path</h2>
        <Link href="/discover" className="text-xs font-semibold text-primary transition active:scale-95">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.id}
              href={cat.href}
              className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card p-3 transition active:scale-95 hover:border-primary/30 hover:shadow-sm"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition group-hover:scale-110"
                style={{ backgroundColor: cat.bgColor, color: cat.color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold leading-tight text-foreground">{cat.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ManaCampusLatestOpportunities() {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold text-foreground">Latest Opportunities</h2>
        <Link href="/opportunities" className="text-xs font-semibold text-primary transition active:scale-95">
          View all
        </Link>
      </div>
      <div className="space-y-2.5">
        {opportunities.map((opp) => (
          <div
            key={opp.id}
            className="group rounded-xl border border-border/50 bg-card p-3.5 transition hover:border-primary/30 hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-foreground">{opp.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">{opp.company}</p>
                </div>
              </div>
              <button
                type="button"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-muted active:scale-90"
                aria-label="Save opportunity"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[0.65rem] font-bold text-primary">
                {opp.type}
              </span>
              <span className="flex items-center gap-1 text-[0.65rem] font-medium text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {opp.location}
              </span>
              <span className="text-[0.65rem] font-medium text-muted-foreground">{opp.experience}</span>
              {opp.salary && (
                <span className="ml-auto text-[0.65rem] font-bold text-emerald-600 dark:text-emerald-400">
                  {opp.salary}
                </span>
              )}
            </div>
            <Link
              href={opp.href}
              className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background py-2 text-xs font-semibold text-foreground transition group-hover:border-primary/40 group-hover:text-primary active:scale-95"
            >
              View Details
              <ArrowRight className="h-3 w-3" />
            </Link>
            {opp.isSample && (
              <span className="absolute right-3 top-3 rounded bg-amber-500/15 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase text-amber-600 dark:text-amber-400">
                Sample
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ManaCampusCTABanner() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0B2F6B] to-[#0879E8] p-5 text-white shadow-lg">
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.08]" />
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-extrabold tracking-tight">Campus to Career</h2>
          <p className="mt-1 text-sm leading-relaxed text-white/75">
            Discover placement drives, fresher opportunities and your next career move.
          </p>
          <Link
            href="/student/internships"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#0B2F6B] shadow-md transition active:scale-95 hover:shadow-lg"
          >
            Explore Placements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="hidden shrink-0 sm:block">
          <svg viewBox="0 0 100 100" fill="none" className="h-20 w-20" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 15L15 30l35 15 25-10.7V50" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M30 35v15c0 6 9 10 20 10s20-4 20-10V35" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="75" cy="30" r="3" fill="#FFA500" />
            <path d="M75 33v10" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
