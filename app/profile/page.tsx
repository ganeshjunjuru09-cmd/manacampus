'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useLanguage } from '@/lib/language-context';
import { useWelcomeLogin } from '@/components/entry/welcome-login-provider';
import { useSavedFeeds } from '@/hooks/use-saved-feeds';
import { useBloodDonationProfile } from '@/hooks/use-blood-donation-profile';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { AppTopBar } from '@/components/layout/app-top-bar';
import { cn } from '@/lib/utils';
import {
  Bell,
  Bookmark,
  Check,
  ChevronRight,
  Droplet,
  FileText,
  Globe,
  HandHeart,
  Info,
  LifeBuoy,
  LogIn,
  LogOut,
  Phone,
  Pencil,
  Settings,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';

const languages = [
  { code: 'en' as const, label: 'English', native: 'English' },
  { code: 'te' as const, label: 'తెలుగు', native: 'Telugu' },
  { code: 'hi' as const, label: 'हिन्दी', native: 'Hindi' },
];

export default function ProfilePage() {
  const { state, logout } = useAuth();
  const isLoggedIn = state.status !== 'logged-out' && state.profile;
  if (!isLoggedIn) return <GuestProfile />;

  const profile = state.profile!;

  return <SignedInProfile onLogout={() => logout()} emailVerified={state.emailVerified} profile={profile} />;
}

function SignedInProfile({
  profile,
  emailVerified,
  onLogout,
}: {
  profile: { fullName: string; username?: string; photoUrl?: string; role: string; email?: string };
  emailVerified: boolean;
  onLogout: () => void;
}) {
  const { savedIds, hydrated } = useSavedFeeds();
  const { profile: donorProfile, hydrated: donorHydrated } = useBloodDonationProfile();

  const roleLabel =
    profile.role === 'both'
      ? 'Student & Volunteer'
      : profile.role === 'volunteer'
        ? 'Volunteer'
        : 'Student';

  const initials = profile.fullName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const savedCount = hydrated ? savedIds.size : 0;

  return (
    <div className="min-h-full bg-muted/30 pb-12 ls-page-with-nav">
      <AppTopBar title="Profile" showBack showNotifications notificationsHref="/updates" />
      {/* Identity header */}
      <div className="bg-background px-4 pb-4" style={{ paddingTop: 'calc(var(--ls-topbar-height) + env(safe-area-inset-top, 0px) + 0.75rem)' }}>
        <div className="mx-auto max-w-xl">
          <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 border border-border">
            {profile.photoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photoUrl} alt={profile.fullName} className="h-full w-full object-cover" />
            )}
            <AvatarFallback className="text-lg font-bold text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold text-foreground">{profile.fullName}</h1>
            {profile.username && (
              <p className="truncate text-sm text-muted-foreground">@{profile.username}</p>
            )}
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-2xs font-semibold text-primary">
              <ShieldCheck className="h-3 w-3" />
              {roleLabel}
            </span>
          </div>
          <Link
            href="/profile-setup"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition active:scale-90"
            aria-label="Edit profile"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-4 px-4">
        {/* My activity */}
        <ProfileSection title="My activity">
          <TileGrid>
            <Tile href="/saved" icon={Bookmark} label="Saved posts" count={savedCount > 0 ? savedCount : undefined} tint="text-amber-600 bg-amber-500/10" />
            <Tile
              href="/services/blood-donation"
              icon={Droplet}
              label="Blood profile"
              value={donorHydrated && donorProfile?.bloodGroup ? donorProfile.bloodGroup : undefined}
              tint="text-rose-600 bg-rose-500/10"
            />
            <Tile href="/volunteer" icon={HandHeart} label="Volunteering" tint="text-violet-600 bg-violet-500/10" />
            <Tile href="/community" icon={Users} label="Communities" tint="text-teal-600 bg-teal-500/10" />
          </TileGrid>
        </ProfileSection>

        {/* Email verification */}
        {!emailVerified && (
          <Link
            href="/profile/account-details"
            className="flex items-center gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3.5"
          >
            <ShieldCheck className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">Verify your email</p>
              <p className="truncate text-xs text-muted-foreground">{profile.email || 'Add an email to secure your account'}</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        )}

        {/* Preferences */}
        <ProfileSection title="Preferences">
          <LanguageRow />
          <Row href="/updates" icon={Bell} label="Notifications" />
          <Row href="/settings" icon={Settings} label="App settings" last />
        </ProfileSection>

        {/* Support */}
        <ProfileSection title="Support">
          <Row href="/help" icon={LifeBuoy} label="Help & support" />
          <Row href="/contact" icon={Phone} label="Contact us" />
          <Row href="/about" icon={Info} label="About ManaCampus" last />
        </ProfileSection>

        {/* Legal */}
        <ProfileSection title="Legal">
          <Row href="/privacy" icon={FileText} label="Privacy policy" />
          <Row href="/terms" icon={FileText} label="Terms of service" last />
        </ProfileSection>

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 py-3.5 text-sm font-semibold text-destructive transition active:scale-[0.98]"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>

        <p className="text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}

function ProfileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">{title}</h2>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">{children}</div>
    </section>
  );
}

function TileGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-4">{children}</div>;
}

function Tile({
  href,
  icon: Icon,
  label,
  tint,
  count,
  value,
}: {
  href: string;
  icon: typeof Bookmark;
  label: string;
  tint: string;
  count?: number;
  value?: string;
}) {
  return (
    <Link href={href} className="relative flex flex-col gap-1.5 rounded-xl bg-muted/40 p-3 transition active:scale-95">
      {count !== undefined && (
        <span className="absolute right-2 top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
          {count}
        </span>
      )}
      <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg', tint)}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-xs font-semibold text-foreground">{label}</span>
      {value && <span className="text-2xs text-muted-foreground">{value}</span>}
    </Link>
  );
}

function Row({
  href,
  icon: Icon,
  label,
  last,
}: {
  href: string;
  icon: typeof User;
  label: string;
  last?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-3 px-4 py-3.5 transition active:bg-muted/50',
        last ? '' : 'border-b border-border/40'
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}

function LanguageRow() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<'en' | 'te' | 'hi'>(lang);
  const label = languages.find((l) => l.code === lang)?.label || 'English';

  return (
    <>
      <button
        type="button"
        onClick={() => { setPending(lang); setOpen(true); }}
        className="flex w-full items-center gap-3 border-b border-border/40 px-4 py-3.5 text-left transition active:bg-muted/50"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Globe className="h-4 w-4" />
        </span>
        <span className="flex-1 text-sm font-medium text-foreground">Language</span>
        <span className="text-xs font-semibold text-muted-foreground">{label}</span>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
      </button>

      {open && (
        <div className="ls-lang-overlay" onClick={() => setOpen(false)}>
          <div className="ls-lang-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="ls-lang-drag-handle" />
            <div className="ls-lang-header">
              <h2 className="ls-lang-title">Change Language</h2>
              <button type="button" onClick={() => setOpen(false)} className="ls-lang-close-btn" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="ls-lang-subtitle">Select your preferred language. This will update the entire app.</p>
            <div className="ls-lang-options">
              {languages.map((l) => {
                const isSelected = pending === l.code;
                const isCurrent = lang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setPending(l.code)}
                    className={cn('ls-lang-option', isSelected && 'ls-lang-option--selected')}
                  >
                    <div className="flex-1 text-left">
                      <p className="text-sm font-semibold text-foreground">{l.label}</p>
                      <p className="text-xs text-muted-foreground">{l.native}</p>
                    </div>
                    {isSelected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                    {isCurrent && !isSelected && (
                      <span className="text-xs text-muted-foreground">Current</span>
                    )}
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => { setLang(pending); setOpen(false); }} className="ls-lang-confirm-btn">
              Confirm
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function GuestProfile() {
  const { openWelcomeLogin } = useWelcomeLogin();

  return (
    <div className="min-h-full bg-muted/30 pb-12 ls-page-with-nav">
      <AppTopBar title="Profile" showBack showNotifications notificationsHref="/updates" />
      <div className="bg-background px-4 pb-4" style={{ paddingTop: 'calc(var(--ls-topbar-height) + env(safe-area-inset-top, 0px) + 0.75rem)' }}>
        <div className="mx-auto flex max-w-xl items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
            <User className="h-7 w-7 text-muted-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-bold text-foreground">Guest user</h1>
            <p className="text-sm text-muted-foreground">Sign in to personalize your experience</p>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-4 px-4">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={openWelcomeLogin}
            className="flex items-center justify-center gap-2 rounded-2xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition active:scale-95"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </button>
          <button
            type="button"
            onClick={openWelcomeLogin}
            className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card py-3.5 text-sm font-bold text-foreground transition active:scale-95"
          >
            <UserPlus className="h-4 w-4" />
            Create account
          </button>
        </div>

        <ProfileSection title="Support">
          <Row href="/help" icon={LifeBuoy} label="Help & support" />
          <Row href="/contact" icon={Phone} label="Contact us" />
          <Row href="/about" icon={Info} label="About ManaCampus" last />
        </ProfileSection>

        <ProfileSection title="Legal">
          <Row href="/privacy" icon={FileText} label="Privacy policy" />
          <Row href="/terms" icon={FileText} label="Terms of service" last />
        </ProfileSection>

        <p className="text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>
    </div>
  );
}
