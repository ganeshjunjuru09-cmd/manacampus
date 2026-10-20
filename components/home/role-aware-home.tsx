'use client';

import { useState, useEffect, useRef, memo, useCallback } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useLocation } from '@/hooks/use-location';
import { RoleSwitcher, type HomeMode } from '@/components/home/role-switcher';
import { FeaturedCarousel } from '@/components/home/featured-carousel';
import { VolunteerCTA } from '@/components/home/volunteer-cta';
import {
  getQuickActions,
  getRecommended,
  getNearbyOpportunities,
  getProgressItems,
  nearbyInstitutions,
  featuredSlides,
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

const actionColorMap: Record<string, string> = {
  blue: 'bg-blue-500/15 text-blue-400',
  green: 'bg-green-500/15 text-green-400',
  amber: 'bg-amber-500/15 text-amber-400',
  rose: 'bg-rose-500/15 text-rose-400',
  cyan: 'bg-cyan-500/15 text-cyan-400',
  violet: 'bg-violet-500/15 text-violet-400',
};

const MODE_STORAGE_KEY = 'lokasathi-home-mode';
const PROFILE_DISMISS_KEY = 'lokasathi-profile-notif-dismissed';

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const studentSlideIds = ['slide-2', 'slide-5', 'slide-1'];
const volunteerSlideIds = ['slide-3', 'slide-4', 'slide-6'];

const studentSlides = studentSlideIds
  .map((id) => featuredSlides.find((s) => s.id === id))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

const volunteerSlides = volunteerSlideIds
  .map((id) => featuredSlides.find((s) => s.id === id))
  .filter((s): s is NonNullable<typeof s> => Boolean(s));

const SWIPE_THRESHOLD = 40;
const DIRECTION_LOCK_RATIO = 1.5;
const DIRECTION_LOCK_MIN = 12;

export const RoleAwareHome = memo(function RoleAwareHome() {
  const { state } = useAuth();
  const location = useLocation();
  const [mode, setMode] = useState<HomeMode>('student');
  const [isAnimating, setIsAnimating] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwipingHorizontally = useRef(false);
  const lastSwipeOffset = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(MODE_STORAGE_KEY);
      if (saved === 'student' || saved === 'volunteer') {
        setMode(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const measure = () => setContainerWidth(el.offsetWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleModeChange = useCallback((m: HomeMode) => {
    setMode((prev) => {
      if (prev === m) return prev;
      setIsAnimating(true);
      setSwipeOffset(0);
      setTimeout(() => setIsAnimating(false), 300);
      try {
        localStorage.setItem(MODE_STORAGE_KEY, m);
      } catch {
        // ignore
      }
      return m;
    });
  }, []);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwipingHorizontally.current = false;
    lastSwipeOffset.current = 0;
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (!isSwipingHorizontally.current) {
      if (Math.abs(dy) > DIRECTION_LOCK_MIN) {
        touchStartX.current = null;
        return;
      }
      if (
        Math.abs(dx) > DIRECTION_LOCK_MIN &&
        Math.abs(dx) > Math.abs(dy) * DIRECTION_LOCK_RATIO
      ) {
        isSwipingHorizontally.current = true;
      } else {
        return;
      }
    }

    if (isSwipingHorizontally.current) {
      const target = e.target as HTMLElement;
      if (
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('[data-scroll-x]')
      ) {
        return;
      }

      const maxDrag = containerWidth * 0.4;
      let damped = dx * 0.4;
      if (mode === 'student' && damped > 0) damped = 0;
      if (mode === 'student' && damped < 0) damped = Math.max(damped, -maxDrag);
      if (mode === 'volunteer' && damped < 0) damped = 0;
      if (mode === 'volunteer' && damped > 0) damped = Math.min(damped, maxDrag);
      setSwipeOffset(damped);
      lastSwipeOffset.current = damped;
    }
  }, [mode, containerWidth]);

  const onTouchEnd = useCallback(() => {
    if (touchStartX.current === null) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }

    const offset = lastSwipeOffset.current;
    if (isSwipingHorizontally.current && Math.abs(offset) > SWIPE_THRESHOLD) {
      if (offset < 0 && mode === 'student') {
        handleModeChange('volunteer');
      } else if (offset > 0 && mode === 'volunteer') {
        handleModeChange('student');
      }
    }
    setSwipeOffset(0);
    lastSwipeOffset.current = 0;
    touchStartX.current = null;
    touchStartY.current = null;
    isSwipingHorizontally.current = false;
  }, [mode, handleModeChange]);

  const profile = state.profile;
  const firstName = profile?.fullName?.split(' ')[0] || '';
  const greeting = firstName ? `${getGreeting()}, ${firstName}` : getGreeting();

  const baseOffset = mode === 'student' ? 0 : -containerWidth;
  const translateX = baseOffset + swipeOffset;
  const isSettled = touchStartX.current === null && !isSwipingHorizontally.current;

  return (
    <div className="flex flex-col">
      {/* Mode Switcher */}
      <div className="px-4 pt-3 pb-2 sm:px-6 lg:px-8">
        <RoleSwitcher mode={mode} onChange={handleModeChange} />
      </div>

      {/* Swipeable content area */}
      <div
        ref={containerRef}
        className="ls-mode-swipe-container"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="ls-mode-swipe-track"
          style={{
            width: `${containerWidth * 2}px`,
            transform: `translateX(${translateX}px)`,
            transition: isAnimating || isSettled
              ? 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
              : 'none',
          }}
        >
          {/* Student Panel — independent page */}
          <div className="ls-mode-panel" style={{ width: `${containerWidth}px` }}>
            <StudentHomeContent
              greeting={greeting}
              locationName={location.city ?? undefined}
              profileComplete={state.status === 'profile-complete'}
            />
          </div>

          {/* Volunteer Panel — independent page */}
          <div className="ls-mode-panel" style={{ width: `${containerWidth}px` }}>
            <VolunteerHomeContent
              greeting={greeting}
              locationName={location.city ?? undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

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
    <div className="ls-profile-notif" data-interactive="true">
      <div className="ls-profile-notif-body">
        <span className="ls-profile-notif-icon">
          <AlertCircle className="h-4 w-4" />
        </span>
        <div className="ls-profile-notif-content">
          <p className="ls-profile-notif-title">Profile completion pending</p>
          <p className="ls-profile-notif-msg">
            Complete your profile for a more personalized ManaCampus experience.
          </p>
          <Link href="/profile-setup" className="ls-profile-notif-btn" data-interactive="true">
            Complete Now
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        className="ls-profile-notif-close"
        aria-label="Dismiss"
        data-interactive="true"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function StudentHomeContent({
  greeting,
  locationName,
  profileComplete,
}: {
  greeting: string;
  locationName?: string;
  profileComplete: boolean;
}) {
  const quickActions = getQuickActions('student');
  const recommended = getRecommended('student');
  const nearbyItems = getNearbyOpportunities('student');

  return (
    <div className="flex flex-col gap-4 px-4 pb-6 pt-1 sm:px-6 lg:px-8">
      {/* Profile Completion Notification */}
      {!profileComplete && <ProfileCompletionNotif />}

      {/* Greeting + Location */}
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
        <p className="text-[13px] text-muted-foreground">Learn. Serve. Create a Better Tomorrow.</p>
      </div>

      {/* Featured Carousel */}
      {studentSlides.length > 0 && <FeaturedCarousel slides={studentSlides} />}

      {/* Quick Actions — 3-column grid, exactly 6 categories, no More button */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-2">
          {quickActions.map((action) => {
            const Icon = iconMap[action.icon] ?? Sparkles;
            const colorClass = actionColorMap[action.color] ?? actionColorMap.blue;
            return (
              <Link
                key={action.id}
                href={action.href}
                className="flex flex-col items-center gap-1.5 rounded-xl bg-card p-3 text-center transition hover:bg-muted/40"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorClass}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-medium leading-tight text-foreground">
                  {action.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Near You — Educational institutions, vertical layout with square image areas */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Near You</h3>
            <p className="text-2xs text-muted-foreground">Educational institutions near you</p>
          </div>
        </div>
        <div className="space-y-1.5">
          {nearbyInstitutions.map((inst) => {
            const Icon = iconMap[inst.icon] ?? Building2;
            return (
              <Link
                key={inst.id}
                href={inst.href}
                className="flex items-center gap-3 rounded-xl bg-card p-2.5 transition hover:bg-muted/30"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary overflow-hidden">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-semibold text-foreground">
                    {inst.name}
                  </h4>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-2xs text-muted-foreground">
                    <span className="font-medium text-primary/70">{inst.type}</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="h-3 w-3" />
                      {inst.location}
                    </span>
                    <span className="rounded bg-muted px-1.5 py-0.5">{inst.distance}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* For You / Opportunities */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">For You</h3>
            <p className="text-2xs text-muted-foreground">Updates based on your interests</p>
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

      {/* Nearby Opportunities */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Opportunities Near You</h3>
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

      {/* Inline Volunteer CTA */}
      <VolunteerCTA />
    </div>
  );
}

function VolunteerHomeContent({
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
    <div className="flex flex-col gap-4 px-4 pb-6 pt-1 sm:px-6 lg:px-8">
      {/* Greeting + Location */}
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

      {/* Featured Carousel */}
      {volunteerSlides.length > 0 && <FeaturedCarousel slides={volunteerSlides} />}

      {/* Quick Actions */}
      <div>
        <h3 className="mb-2 text-sm font-semibold text-foreground">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
          {quickActions.map((action) => {
            const Icon = iconMap[action.icon] ?? Sparkles;
            const colorClass = actionColorMap[action.color] ?? actionColorMap.blue;
            return (
              <Link
                key={action.id}
                href={action.href}
                className="flex flex-col items-center gap-1.5 rounded-xl bg-card p-2.5 text-center transition hover:bg-muted/40"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorClass}`}>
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

      {/* Needs Near You */}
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

      {/* Nearby */}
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

      {/* Your Impact (Volunteer keeps progress) */}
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

      {/* Inline Volunteer CTA */}
      <VolunteerCTA />
    </div>
  );
}
