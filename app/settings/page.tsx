'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { useLanguage } from '@/lib/language-context';
import { AppTopBar } from '@/components/layout/app-top-bar';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  User,
  Bell,
  Globe,
  ShieldCheck,
  FileText,
  LifeBuoy,
  LogOut,
  ChevronRight,
  GraduationCap,
  HandHeart,
  Sun,
  Moon,
  Monitor,
  Phone,
  Palette,
  Accessibility,
  Vibrate,
  BadgeCheck,
  MapPin,
} from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const { state, logout } = useAuth();
  const { mode, setMode } = useTheme();
  const { lang, setLang } = useLanguage();

  const [notifImportant, setNotifImportant] = useState(true);
  const [notifStudent, setNotifStudent] = useState(true);
  const [notifBlood, setNotifBlood] = useState(true);
  const [privacyProfile, setPrivacyProfile] = useState(true);
  const [privacyPersonalization, setPrivacyPersonalization] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [accessibilityLargeText, setAccessibilityLargeText] = useState(false);
  const [accessibilityReduceMotion, setAccessibilityReduceMotion] = useState(false);
  const [swipeVibration, setSwipeVibrationState] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('ls-swipe-vibration');
      if (stored !== null) setSwipeVibrationState(stored === 'true');
    } catch {
      // ignore
    }
  }, []);

  const handleSwipeVibrationChange = (v: boolean) => {
    setSwipeVibrationState(v);
    try {
      localStorage.setItem('ls-swipe-vibration', String(v));
    } catch {
      // ignore
    }
  };

  const isLoggedIn = state.status !== 'logged-out' && state.profile;
  const role = state.profile?.role;

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    logout();
    toast.success('You have been signed out');
    router.push('/');
  };

  return (
    <div className="min-h-full bg-muted/30 pb-10">
      <AppTopBar title="Settings" showBack />

      <div className="mx-auto w-full max-w-xl space-y-5 px-4 pt-3">
        {/* Appearance card */}
        <SettingsCard
          icon={Palette}
          title="Appearance"
          tint="bg-primary/10 text-primary"
        >
          <div className="grid grid-cols-3 gap-2 px-4 pb-4">
            <ThemeTile icon={Monitor} label="Auto" active={mode === 'auto'} onClick={() => setMode('auto')} />
            <ThemeTile icon={Sun} label="Light" active={mode === 'light'} onClick={() => setMode('light')} />
            <ThemeTile icon={Moon} label="Dark" active={mode === 'dark'} onClick={() => setMode('dark')} />
          </div>
          <div className="border-t border-border/60" />
          <div className="px-4 py-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">App language</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'te', label: 'తెలుగు' },
                  { code: 'hi', label: 'हिन्दी' },
                ] as const
              ).map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition',
                    lang === l.code
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:border-primary/40'
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </SettingsCard>

        {/* Notifications */}
        <SettingsCard icon={Bell} title="Notifications" tint="bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <ToggleRow label="Important updates" desc="Critical alerts and announcements" checked={notifImportant} onChange={setNotifImportant} />
          <ToggleRow label="Student updates" desc="Exams, results, scholarships" checked={notifStudent} onChange={setNotifStudent} />
          <ToggleRow last label="Blood donation" desc="Urgent requests near you" checked={notifBlood} onChange={setNotifBlood} />
        </SettingsCard>

        {/* Privacy */}
        <SettingsCard icon={ShieldCheck} title="Privacy & data" tint="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <ToggleRow label="Public profile" desc="Others can see your profile" checked={privacyProfile} onChange={setPrivacyProfile} />
          <ToggleRow label="Personalization" desc="Tailored recommendations" checked={privacyPersonalization} onChange={setPrivacyPersonalization} />
          <ToggleRow label="Location sharing" desc="Used for nearby resources" checked={locationSharing} onChange={setLocationSharing} />
          <ToggleRow icon={MapPin} label="Location permissions" href="/settings" />
          <ToggleRow last icon={FileText} label="Privacy policy" href="/privacy" />
        </SettingsCard>

        {/* Accessibility */}
        <SettingsCard icon={Accessibility} title="Accessibility" tint="bg-sky-500/10 text-sky-600 dark:text-sky-400">
          <ToggleRow label="Large text" desc="Increase text size" checked={accessibilityLargeText} onChange={setAccessibilityLargeText} />
          <ToggleRow label="Reduce motion" desc="Minimize animations" checked={accessibilityReduceMotion} onChange={setAccessibilityReduceMotion} />
          <ToggleRow last icon={Vibrate} label="Swipe vibration" desc="Vibrate on feed swipe" checked={swipeVibration} onChange={handleSwipeVibrationChange} />
        </SettingsCard>

        {/* Account */}
        <SettingsCard icon={User} title="Account" tint="bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <LinkRow icon={BadgeCheck} label="Account status" value={isLoggedIn ? 'Active' : 'Guest'} />
          <LinkRow icon={User} label="Account & security" href="/profile" />
          {role && (role === 'student' || role === 'both') && (
            <LinkRow last icon={GraduationCap} label="Student preferences" href="/profile" />
          )}
          {role && (role === 'volunteer' || role === 'both') && (
            <LinkRow last icon={HandHeart} label="Volunteer preferences" href="/profile" />
          )}
        </SettingsCard>

        {/* Support & legal */}
        <SettingsCard icon={LifeBuoy} title="Support & legal" tint="bg-rose-500/10 text-rose-600 dark:text-rose-400">
          <LinkRow icon={LifeBuoy} label="Help & support" href="/help" />
          <LinkRow icon={Phone} label="Contact support" href="/contact" />
          <LinkRow icon={FileText} label="Terms of service" href="/terms" />
          <LinkRow last icon={FileText} label="Privacy policy" href="/privacy" />
        </SettingsCard>

        {/* Legal */}
        <SettingsCard icon={FileText} title="Legal" tint="bg-slate-500/10 text-slate-600 dark:text-slate-400">
          <LinkRow icon={FileText} label="Privacy policy" href="/privacy" />
          <LinkRow icon={FileText} label="Terms of service" href="/terms" />
          <LinkRow last icon={FileText} label="Community guidelines" href="/community-guidelines" />
        </SettingsCard>

        {isLoggedIn && (
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 py-3 text-sm font-semibold text-destructive transition active:scale-[0.98]"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        )}

        <p className="pb-2 text-center text-xs text-muted-foreground">ManaCampus v1.0</p>
      </div>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowLogoutConfirm(false)}>
          <div className="mx-4 w-full max-w-sm rounded-2xl bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-foreground">Sign out?</h3>
            <p className="mt-2 text-sm text-muted-foreground">You will need to sign in again to access your account.</p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-lg border border-border py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmLogout}
                className="flex-1 rounded-lg bg-destructive py-2.5 text-sm font-semibold text-destructive-foreground transition hover:bg-destructive/90"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SettingsCard({
  icon: Icon,
  title,
  tint,
  children,
}: {
  icon: typeof Palette;
  title: string;
  tint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center gap-2.5 border-b border-border/60 px-4 py-3">
        <span className={cn('flex h-7 w-7 items-center justify-center rounded-lg', tint)}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <h2 className="text-sm font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ThemeTile({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: typeof Sun;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition',
        active
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border bg-background text-muted-foreground hover:border-primary/40'
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onChange,
  icon: Icon,
  href,
  last,
}: {
  label: string;
  desc?: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  icon?: typeof Bell;
  href?: string;
  last?: boolean;
}) {
  const content = (
    <>
      {Icon && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Icon className="h-4 w-4" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {desc && <span className="block text-xs text-muted-foreground">{desc}</span>}
      </span>
      {href ? (
        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
      ) : (
        <Switch checked={checked} onCheckedChange={onChange} />
      )}
    </>
  );

  const base = 'flex items-center gap-3 px-4 py-3 transition';
  const divider = last ? '' : ' border-b border-border/40';

  if (href) {
    return <Link href={href} className={base + divider + ' active:bg-muted/50'}>{content}</Link>;
  }
  return <div className={base + divider}>{content}</div>;
}

function LinkRow({
  icon: Icon,
  label,
  href,
  value,
  last,
}: {
  icon: typeof User;
  label: string;
  href?: string;
  value?: string;
  last?: boolean;
}) {
  const row = (
    <>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="h-4 w-4" />
      </span>
      <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
      {value && <span className="text-xs font-semibold text-muted-foreground">{value}</span>}
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
    </>
  );

  const base = 'flex items-center gap-3 px-4 py-3 transition';
  const divider = last ? '' : ' border-b border-border/40';

  if (href) {
    return <Link href={href} className={base + divider + ' active:bg-muted/50'}>{row}</Link>;
  }
  return <div className={base + divider}>{row}</div>;
}
