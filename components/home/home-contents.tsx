'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { HomeTopBar } from '@/components/home/home-top-bar';
import { LatestUpdatesBar } from '@/components/home/latest-updates-bar';
import { ManaCampusHero, ManaCampusCategories, ManaCampusLatestOpportunities, ManaCampusCTABanner, ManaCampusQuickLinks } from '@/components/home/manacampus-home';
import { FeaturedCarousel } from '@/components/home/featured-carousel';
import { VolunteerCTA } from '@/components/home/volunteer-cta';
import {
  getQuickActions,
  getRecommended,
  getNearbyOpportunities,
  getProgressItems,
  nearbyInstitutions,
  featuredSlides,
  getFeedItems,
  type HomeRole,
} from '@/lib/home-data';
import {
  GraduationCap,
  Award,
  Briefcase,
  FileText,
  Landmark,
  FileCheck,
  Droplet,
  UtensilsCrossed,
  Stethoscope,
  HandHeart,
  Gift,
  PawPrint,
  CalendarDays,
  UserCheck,
  Bookmark,
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
  HeartPulse,
  BookOpen,
  Building2,
  X,
  AlertCircle,
  type LucideIcon,
} from 'lucide-react';
import { TrustBadge } from '@/components/trust/trust-badge';
import { cn } from '@/lib/utils';
import { useHomeSections, type HomeSectionPref } from '@/hooks/use-home-sections';
import { CustomizeHome } from '@/components/home/customize-home';
import { useActiveBloodRequests } from '@/hooks/use-active-blood-requests';
import { BloodDonationMap } from '@/components/home/blood-donation-map';
import { Settings2 } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Award,
  Briefcase,
  FileText,
  Landmark,
  FileCheck,
  Droplet,
  UtensilsCrossed,
  Stethoscope,
  HandHeart,
  Gift,
  PawPrint,
  CalendarDays,
  UserCheck,
  Bookmark,
  Sparkles,
  Clock,
  HeartPulse,
  BookOpen,
  Building2,
};

const volunteerSlideIds = ['slide-3', 'slide-4', 'slide-6'];

const volunteerSlides = volunteerSlideIds
  .map((id) => featuredSlides.find((s) => s.id === id))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

const PROFILE_DISMISS_KEY = 'lokasathi-profile-notif-dismissed';

const pastelActionColors: Record<string, { bg: string; icon: string }> = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-600' },
  green: { bg: 'bg-emerald-50', icon: 'text-emerald-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600' },
  rose: { bg: 'bg-rose-50', icon: 'text-rose-600' },
  cyan: { bg: 'bg-cyan-50', icon: 'text-cyan-600' },
  violet: { bg: 'bg-violet-50', icon: 'text-violet-600' },
};

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function ProfileCompletionNotif() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(PROFILE_DISMISS_KEY);
      if (stored === 'true') setDismissed(true);
    } catch {
      // ignore
    }
  }, []);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    try {
      sessionStorage.setItem(PROFILE_DISMISS_KEY, 'true');
    } catch {
      // ignore
    }
  }, []);

  if (dismissed) return null;

  return (
    <div className="ls-profile-notif-light" data-interactive="true">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
          <AlertCircle className="h-4 w-4" />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">Your profile completion is pending</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Complete your profile to get more relevant opportunities and updates.
          </p>
          <Link
            href="/profile-setup"
            className="mt-2 inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition"
            style={{ backgroundColor: '#0879E8' }}
            data-interactive="true"
          >
            Complete Now
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
        aria-label="Dismiss"
        data-interactive="true"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function WhatsHappening({ title, subtitle }: { title: string; subtitle: string }) {
  const feedItems = getFeedItems().slice(0, 6);

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide" data-scroll-x>
        {feedItems.map((item) => {
          const catIconName =
            item.category === 'scholarship' ? 'Award'
            : item.category === 'job' ? 'Briefcase'
            : item.category === 'blood-request' ? 'Droplet'
            : item.category === 'medical-camp' ? 'Stethoscope'
            : item.category === 'community-event' ? 'CalendarDays'
            : item.category === 'annadanam' ? 'UtensilsCrossed'
            : item.category === 'government-update' ? 'Landmark'
            : item.category === 'legal-info' ? 'FileText'
            : item.category === 'health-resource' ? 'HeartPulse'
            : item.category === 'animal-welfare' ? 'PawPrint'
            : 'Building2';
          const CatIcon = iconMap[catIconName] ?? Sparkles;
          return (
            <Link
              key={item.id}
              href={item.actionHref}
              className="ls-wh-card"
            >
              <div className="ls-wh-card-top">
                <span className="ls-wh-card-badge">
                  {item.categoryLabel}
                </span>
                <TrustBadge type={item.trustBadge} size="sm" />
              </div>
              <div className="ls-wh-card-body">
                <span className="ls-wh-card-icon">
                  <CatIcon className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <h4 className="truncate text-sm font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
              {item.location && (
                <div className="ls-wh-card-meta">
                  <MapPin className="h-3 w-3" />
                  <span>{item.location}</span>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function StudentHomeContent({
  locationName,
  profileComplete,
}: {
  locationName?: string;
  profileComplete: boolean;
}) {
  const recommended = getRecommended('student');
  const nearbyItems = getNearbyOpportunities('student');
  const { sections, isVisible } = useHomeSections();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const router = useRouter();
  const { requests: bloodRequests, error: bloodError } = useActiveBloodRequests();

  const renderSection = (section: HomeSectionPref): React.ReactNode => {
    const title = section.label;
    const subtitle = section.subtitle || '';
    switch (section.id) {
      case 'whats-happening':
        return <WhatsHappening title={title} subtitle={subtitle} />;
      case 'nearby-you':
        return (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground">{title}</h3>
                <p className="text-xs text-muted-foreground">
                  {subtitle || `Educational institutions near ${locationName || 'you'}`}
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              {nearbyInstitutions.slice(0, 4).map((inst) => {
                const Icon = iconMap[inst.icon] ?? Building2;
                return (
                  <Link key={inst.id} href={inst.href} className="ls-nearby-inst-card">
                    <span className="ls-nearby-inst-icon">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold text-foreground">
                        {inst.name}
                      </h4>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                        <span className="font-medium" style={{ color: '#0879E8' }}>{inst.type}</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="h-3 w-3" />
                          {inst.location}
                        </span>
                        <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-muted-foreground">
                          {inst.distance}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      case 'for-you':
        return (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground">{title}</h3>
                <p className="text-xs text-muted-foreground">{subtitle || 'Updates based on your interests'}</p>
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide" data-scroll-x>
              {recommended.map((item) => {
                const Icon = iconMap[item.icon] ?? Sparkles;
                return (
                  <Link key={item.id} href={item.href} className="ls-for-you-card">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: '#0879E80F', color: '#0879E8' }}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">{item.category}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold leading-snug text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.provider}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{item.meta}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      case 'opportunities-near':
        return (
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground">{title}</h3>
            </div>
            <div className="space-y-1.5">
              {nearbyItems.slice(0, 4).map((item) => {
                const Icon = iconMap[item.icon] ?? MapPin;
                return (
                  <Link key={item.id} href={item.href} className="ls-nearby-inst-card">
                    <span className="ls-nearby-inst-icon">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
                        <span className="font-medium" style={{ color: '#0879E8' }}>{item.category}</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                        <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-muted-foreground">
                          {item.distance}
                        </span>
                        {item.date && (
                          <span className="inline-flex items-center gap-0.5">
                            <Clock className="h-3 w-3" />
                            {item.date}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      case 'volunteer-cta':
        return <VolunteerCTA />;
      default:
        return null;
    }
  };

  return (
    <div className="ls-home-light mc-home">
      <HomeTopBar />

      <div className="ls-home-content-area" style={{ paddingTop: 'calc(var(--ls-topbar-height) + env(safe-area-inset-top, 0px) + 0.75rem)' }}>
        {/* Latest Updates ticker — inline, dismissible */}
        <div className="mt-2">
          <LatestUpdatesBar />
        </div>

        {/* Active blood requests — renders nothing while loading or empty */}
        {bloodError ? (
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800">
            Blood requests could not be loaded: {bloodError}
          </div>
        ) : (
          bloodRequests !== null && bloodRequests.length > 0 && (
            <div className="mt-3">
              <BloodDonationMap requests={bloodRequests} />
            </div>
          )
        )}

        {/* ManaCampus Hero Section */}
        <div className="mt-2">
          <ManaCampusHero />
        </div>

        {/* Quick Links */}
        <div className="mt-3">
          <ManaCampusQuickLinks />
        </div>

        {/* Opportunity Categories */}
        <div className="mt-4">
          <ManaCampusCategories />
        </div>

        {/* Latest Opportunities */}
        <div className="mt-4">
          <ManaCampusLatestOpportunities />
        </div>

        {/* Campus to Career Banner */}
        <div className="mt-4">
          <ManaCampusCTABanner />
        </div>

        {/* Profile completion — locked safety notice */}
        {!profileComplete && (
          <div className="mt-3">
            <ProfileCompletionNotif />
          </div>
        )}

        {/* Customizable sections in user-defined order */}
        {sections.map((section) => {
          if (!section.visible) return null;
          return (
            <div key={section.id} className="mt-3">
              {renderSection(section)}
            </div>
          );
        })}

        {/* Customize button */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setCustomizeOpen(true)}
            className="ls-customize-trigger"
          >
            <Settings2 className="h-4 w-4" />
            Customize Home
          </button>
        </div>
      </div>

      <CustomizeHome open={customizeOpen} onClose={() => setCustomizeOpen(false)} />
    </div>
  );
}

export function VolunteerHomeContent({
  greeting,
  locationName,
}: {
  greeting: string;
  locationName?: string;
}) {
  const quickActions = getQuickActions('volunteer');
  const recommended = getRecommended('volunteer');
  const nearbyItems = getNearbyOpportunities('volunteer');
  const progressItems = getProgressItems('volunteer');

  return (
    <div className="flex flex-col gap-4 px-4 pb-6 pt-2 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
            {greeting}
          </h2>
          {locationName && (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {locationName}
            </span>
          )}
        </div>
        <p className="text-[13px] text-muted-foreground">Serve. Connect. Create a Better Tomorrow.</p>
      </div>

      {volunteerSlides.length > 0 && <FeaturedCarousel slides={volunteerSlides} />}

      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {quickActions.map((action) => {
            const Icon = iconMap[action.icon] ?? Sparkles;
            const colors = pastelActionColors[action.color] ?? pastelActionColors.blue;
            return (
              <Link
                key={action.id}
                href={action.href}
                className={cn('flex flex-col items-center gap-1.5 rounded-xl p-2.5 text-center transition hover:opacity-80', colors.bg)}
              >
                <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', colors.icon)}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-2xs font-medium leading-tight text-foreground">
                  {action.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Needs Near You</h3>
            <p className="text-2xs text-muted-foreground">Help that needs people like you</p>
          </div>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide" data-scroll-x>
          {recommended.map((item) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="flex w-56 shrink-0 flex-col gap-2 rounded-xl bg-card p-3 transition hover:bg-muted/30"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-2xs font-medium text-muted-foreground">{item.category}</span>
                </div>
                <h4 className="text-sm font-semibold leading-snug text-foreground">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground">{item.provider}</p>
                <p className="text-2xs text-muted-foreground">{item.meta}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Near You</h3>
        </div>
        <div className="space-y-1.5">
          {nearbyItems.map((item) => {
            const Icon = iconMap[item.icon] ?? MapPin;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="flex items-center gap-3 rounded-xl bg-card p-2.5 transition hover:bg-muted/30"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-2xs text-muted-foreground">
                    <span className="font-medium text-primary/70">{item.category}</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                    <span className="rounded bg-muted px-1.5 py-0.5">{item.distance}</span>
                    {item.date && (
                      <span className="inline-flex items-center gap-0.5">
                        <Clock className="h-3 w-3" />
                        {item.date}
                      </span>
                    )}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">Your Impact</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {progressItems.map((item) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            const pct = Math.round((item.value / item.max) * 100);
            return (
              <div
                key={item.id}
                className="flex flex-col gap-1.5 rounded-xl bg-card p-3"
              >
                <div className="flex items-center gap-1.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-2xs font-medium text-muted-foreground leading-tight">
                    {item.label}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-foreground">{item.value}</span>
                  <span className="text-2xs text-muted-foreground">/ {item.max}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <VolunteerCTA />
    </div>
  );
}

export { getGreeting };
