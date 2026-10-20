'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  LifeBuoy,
  Briefcase,
  Users,
  Info,
  type LucideIcon,
} from 'lucide-react';

interface SubFeature {
  label: string;
  href: string;
}

interface PrimaryArea {
  id: string;
  label: string;
  teluguLabel: string;
  icon: LucideIcon;
  subFeatures: SubFeature[];
}

const primaryAreas: PrimaryArea[] = [
  {
    id: 'help',
    label: 'Help',
    teluguLabel: 'సహాయం',
    icon: LifeBuoy,
    subFeatures: [
      { label: 'Find Help', href: '/help' },
      { label: 'Emergency Resources', href: '/help/emergency-resources' },
      { label: 'Blood Support', href: '/services/blood-donation' },
      { label: 'Medical Camps', href: '/services/medical-camps' },
      { label: 'Essential Support', href: '/help#essential' },
      { label: 'Animal Rescue', href: '/services/animal-welfare' },
    ],
  },
  {
    id: 'opportunities',
    label: 'Opportunities',
    teluguLabel: 'అవకాశాలు',
    icon: Briefcase,
    subFeatures: [
      { label: 'Scholarships', href: '/students#scholarships' },
      { label: 'Jobs', href: '/opportunities#jobs' },
      { label: 'Internships', href: '/opportunities#internships' },
      { label: 'Skills & Training', href: '/opportunities#training' },
      { label: 'Volunteer Opportunities', href: '/volunteer' },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    teluguLabel: 'సంఘం',
    icon: Users,
    subFeatures: [
      { label: 'Events', href: '/community/events' },
      { label: 'Annadanam', href: '/services/annadanam' },
      { label: 'Community Drives', href: '/community/drives' },
      { label: 'Discussions', href: '/community' },
    ],
  },
  {
    id: 'information',
    label: 'Information',
    teluguLabel: 'సమాచారం',
    icon: Info,
    subFeatures: [
      { label: 'Government Services', href: '/government#services' },
      { label: 'Government Schemes', href: '/government#schemes' },
      { label: 'Legal Information', href: '/legal' },
      { label: 'Student Resources', href: '/students' },
      { label: 'Health Information', href: '/health' },
      { label: 'Trusted Updates', href: '/updates' },
    ],
  },
];

export function FourAreaDiscovery() {
  const [activeArea, setActiveArea] = useState<string | null>(null);

  const active = primaryAreas.find((a) => a.id === activeArea);

  return (
    <section className="bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-3 sm:px-6 lg:px-8">
        {/* Primary areas */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {primaryAreas.map((area) => {
            const Icon = area.icon;
            const isActive = activeArea === area.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setActiveArea(isActive ? null : area.id)}
                aria-expanded={isActive}
                className={cn(
                  'group flex items-center gap-2.5 rounded-md border bg-card px-3 py-2.5 text-left transition',
                  isActive
                    ? 'border-primary bg-primary/[0.04]'
                    : 'border-border hover:border-primary/30'
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground group-hover:bg-primary/10 group-hover:text-primary'
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{area.label}</p>
                  <p className="font-telugu text-2xs text-muted-foreground">{area.teluguLabel}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sub-feature row */}
        {active && (
          <div className="mt-2 animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-border bg-card/50 p-2.5">
              <span className="mr-1 text-2xs font-medium uppercase tracking-wide text-muted-foreground">
                {active.label}:
              </span>
              {active.subFeatures.map((sub) => (
                <Link
                  key={sub.label}
                  href={sub.href}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition hover:border-secondary hover:bg-secondary/5 hover:text-secondary"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
