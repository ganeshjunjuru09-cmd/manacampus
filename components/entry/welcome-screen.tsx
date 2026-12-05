'use client';

import { useState, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth, type UserRole } from '@/lib/auth-context';
import { useLocation } from '@/hooks/use-location';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  X,
  GraduationCap,
  HandHeart,
  Sparkles,
  Phone,
  Lock,
  KeyRound,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" fill="#EA4335" />
    </svg>
  );
}

type Step = 'mobile' | 'otp' | 'success' | 'role';

interface WelcomeScreenProps {
  onClose?: () => void;
}

interface DemoCredential {
  mobile: string;
  label: string;
}

const demoCredentials: DemoCredential[] = [
  { mobile: '9999999999', label: 'Demo Account 1' },
  { mobile: '9999999998', label: 'Demo Account 2' },
  { mobile: '9999999997', label: 'Demo Account 3' },
];

export function WelcomeScreen({ onClose }: WelcomeScreenProps) {
  const router = useRouter();
  const { sendOtp, verifyOtp, changeMobile, state, setRole, demoLogin } = useAuth();
  const location = useLocation();

  const [step, setStep] = useState<Step>('mobile');
  const [mobile, setMobile] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showDemoPanel, setShowDemoPanel] = useState(false);
  const [demoOtp, setDemoOtp] = useState<string | null>(null);

  useEffect(() => {
    if (step !== 'otp' || !mobile) return;
    const stored = sessionStorage.getItem('lokasathi-demo-otp');
    if (stored) {
      setDemoOtp(stored);
      sessionStorage.removeItem('lokasathi-demo-otp');
    } else {
      setDemoOtp(null);
    }
  }, [step, mobile]);

  const handleClose = useCallback(() => {
    if (onClose) onClose();
  }, [onClose]);

  const validateMobile = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length === 0) return 'Mobile number is required';
    if (digits.length !== 10) return 'Enter a valid 10-digit mobile number';
    return '';
  };

  const handleSendOtp = useCallback(async () => {
    const error = validateMobile(mobile);
    if (error) {
      setMobileError(error);
      return;
    }
    setMobileError('');
    setSubmitting(true);
    try {
      await sendOtp(mobile);
      setStep('otp');
      toast.success('OTP sent to +91 ' + mobile);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not send OTP. Please try again.';
      setMobileError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }, [mobile, sendOtp]);

  const handleVerifyOtp = useCallback(async () => {
    if (!/^\d{6}$/.test(otp)) {
      setOtpError('Enter the 6-digit code');
      return;
    }
    setOtpError('');
    setSubmitting(true);
    try {
      const success = await verifyOtp(otp);
      if (success) {
        setStep('success');
        toast.success('Login successful');
        setTimeout(() => {
          if (state.profile) {
            if (onClose) onClose();
            router.push('/profile');
          } else {
            setStep('role');
          }
        }, 600);
      } else {
        setOtpError('Invalid or expired code. Please try again.');
        toast.error('Invalid or expired code');
      }
    } catch {
      setOtpError('Verification failed. Please try again.');
      toast.error('Verification failed');
    } finally {
      setSubmitting(false);
    }
  }, [otp, verifyOtp, state.profile, onClose, router]);

  const handleChangeMobile = useCallback(() => {
    changeMobile();
    setStep('mobile');
    setOtp('');
    setOtpError('');
    setDemoOtp(null);
  }, [changeMobile]);

  const handleRoleSelect = (role: UserRole) => {
    setRole(role);
    if (onClose) onClose();
    router.push('/profile-setup');
  };

  const fillDemoMobile = (demoMobile: string) => {
    setMobile(demoMobile);
    setMobileError('');
    setShowDemoPanel(false);
  };

  const handleDemoQuickLogin = useCallback(async (demoMobile: string) => {
    setSubmitting(true);
    try {
      const success = await demoLogin(demoMobile);
      if (success) {
        setStep('success');
        toast.success('Demo login successful');
        setTimeout(() => {
          if (state.profile) {
            if (onClose) onClose();
            router.push('/profile');
          } else {
            setStep('role');
          }
        }, 600);
      } else {
        toast.error('Demo login failed');
      }
    } catch {
      toast.error('Demo login failed');
    } finally {
      setSubmitting(false);
    }
  }, [demoLogin, state.profile, onClose, router]);

  const handleGoogleSignIn = useCallback(() => {
    toast.info('Google sign-in is coming soon. Please use mobile number login.');
  }, []);

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0d4e4a] via-[#0f5e58] to-[#137a6f]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/[0.04]" />
      <div className="pointer-events-none absolute right-1/3 top-1/4 h-32 w-32 rounded-full bg-amber-400/10 blur-3xl" />

      {onClose && (
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition active:scale-90"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Centered login card — fixed full height, no sheet/slide */}
      <div className="relative z-10 flex h-[100dvh] w-full max-w-md flex-col px-5 py-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:h-auto sm:max-h-[90dvh] sm:rounded-3xl">
        {/* Brand header */}
        <div className="flex flex-col items-center text-center text-white">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
            <ShieldCheck className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">ManaCampus</h1>
          <p className="mt-1 text-xs font-medium text-white/70">
            Learn, Grow, Belong — your community, connected
          </p>
        </div>

        {/* Card body */}
        <div className="mt-5 flex-1 overflow-y-auto rounded-3xl border border-white/10 bg-background p-6 shadow-2xl sm:mt-6">
          {step === 'success' && (
            <div className="flex flex-col items-center gap-3 pt-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="text-lg font-bold text-foreground">Login successful</h2>
              <p className="text-sm text-muted-foreground">
                {state.profile
                  ? 'Welcome back! Taking you to your profile...'
                  : "Welcome to ManaCampus! Let's set up your account."}
              </p>
              <Loader2 className="mt-2 h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          )}

          {step === 'role' && (
            <div>
              <div className="mb-5 text-center">
                <h2 className="text-base font-bold text-foreground">How will you use ManaCampus?</h2>
                <p className="mt-1 text-xs text-muted-foreground">Choose your role to personalize your experience</p>
              </div>

              <div className="space-y-2.5">
                <RoleCard
                  onClick={() => handleRoleSelect('student')}
                  icon={GraduationCap}
                  iconClass="bg-sky-500/10 text-sky-600 dark:text-sky-400"
                  name="Student / Browser"
                  desc="Browse resources, scholarships, and opportunities"
                />
                <RoleCard
                  onClick={() => handleRoleSelect('volunteer')}
                  icon={HandHeart}
                  iconClass="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  name="Join as Volunteer"
                  desc="Help your community through donations and drives"
                />
                <RoleCard
                  onClick={() => handleRoleSelect('both')}
                  icon={Sparkles}
                  iconClass="bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  name="Both"
                  desc="Browse and volunteer — get all capabilities"
                />
              </div>
            </div>
          )}

          {step === 'mobile' && (
            <div>
              <div className="mb-5">
                <h2 className="text-base font-bold text-foreground">Sign in</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Connecting you with help, services &amp; community across {location.state}
                </p>
              </div>

              <label htmlFor="welcome-mobile" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Phone className="h-3.5 w-3.5 text-primary" />
                Mobile number
              </label>
              <div className="flex overflow-hidden rounded-xl border border-border bg-muted/30 transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/15">
                <span className="flex items-center border-r border-border px-3.5 text-sm font-semibold text-muted-foreground">
                  +91
                </span>
                <input
                  id="welcome-mobile"
                  type="tel"
                  inputMode="numeric"
                  placeholder="98765 43210"
                  value={mobile}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setMobile(digits);
                    if (mobileError) setMobileError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendOtp();
                  }}
                  className="w-full bg-transparent px-3.5 py-3 text-sm tracking-wide text-foreground outline-none placeholder:text-muted-foreground/50"
                  aria-invalid={!!mobileError}
                />
              </div>
              {mobileError && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {mobileError}
                </p>
              )}

              {/* Collapsible demo panel */}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowDemoPanel(!showDemoPanel)}
                  className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-[0.7rem] font-semibold text-muted-foreground/60 transition hover:text-muted-foreground"
                >
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="h-3 w-3" />
                    Demo accounts
                  </span>
                  <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', showDemoPanel && 'rotate-180')} />
                </button>
                {showDemoPanel && (
                  <div className="mt-1 rounded-xl border border-border/50 bg-muted/20 p-2">
                    <div className="space-y-0.5">
                      {demoCredentials.map((cred) => (
                        <div key={cred.mobile} className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => fillDemoMobile(cred.mobile)}
                            className="flex flex-1 items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition hover:bg-muted/40 active:scale-[0.98]"
                          >
                            <span className="font-medium text-foreground">{cred.label}</span>
                            <span className="font-mono font-semibold text-primary">{cred.mobile}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDemoQuickLogin(cred.mobile)}
                            disabled={submitting}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[0.65rem] font-bold text-white transition hover:bg-emerald-700 active:scale-95 disabled:opacity-50"
                          >
                            Quick Login
                          </button>
                        </div>
                      ))}
                    </div>
                    <p className="mt-1 px-1 text-[0.65rem] leading-relaxed text-muted-foreground/50">
                      Quick Login skips OTP for demo accounts. Or enter the number and use OTP flow.
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleSendOtp}
                disabled={submitting || mobile.length !== 10}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-sm transition enabled:active:scale-[0.98] enabled:hover:shadow-md disabled:opacity-40 disabled:shadow-none"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending OTP...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[0.65rem] text-muted-foreground/60">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Your number is secure. We use OTP verification.
              </div>

              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-border/50" />
                <span className="text-[0.65rem] font-semibold uppercase tracking-wide text-muted-foreground/50">or</span>
                <div className="h-px flex-1 bg-border/50" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card py-3 text-sm font-semibold text-foreground shadow-xs transition active:scale-[0.98] hover:bg-muted/30"
              >
                <GoogleIcon className="h-5 w-5" />
                <span className="flex items-center gap-2">
                  Continue with Google
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400">Soon</span>
                </span>
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div>
              <button
                type="button"
                onClick={handleChangeMobile}
                className="mb-3 flex items-center gap-1 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>

              <div className="mb-5 text-center">
                <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-foreground">Verify your mobile</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Enter the 6-digit code sent to{' '}
                  <span className="font-semibold text-foreground">+91 {mobile}</span>
                </p>
              </div>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="------"
                value={otp}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setOtp(digits);
                  if (otpError) setOtpError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleVerifyOtp();
                }}
                className="w-full rounded-xl border border-border bg-muted/30 px-4 py-3.5 text-center text-lg font-bold tracking-[0.5em] text-foreground outline-none transition-colors focus:border-primary/50 focus:ring-2 focus:ring-primary/15 placeholder:tracking-[0.5em] placeholder:text-muted-foreground/30"
                aria-invalid={!!otpError}
                autoFocus
              />
              {otpError && (
                <p className="mt-1.5 flex items-center justify-center gap-1 text-center text-xs font-medium text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {otpError}
                </p>
              )}

              {demoOtp && (
                <div className="mt-2.5 flex items-center justify-center gap-2 rounded-lg border border-emerald-200/50 bg-emerald-50/50 py-2 dark:border-emerald-900/30 dark:bg-emerald-950/15">
                  <KeyRound className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Your OTP: <span className="font-mono font-bold tracking-wider">{demoOtp}</span>
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={submitting || otp.length !== 6}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow-sm transition enabled:active:scale-[0.98] enabled:hover:shadow-md disabled:opacity-40 disabled:shadow-none"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Verify &amp; Continue
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleChangeMobile}
                className="mt-2.5 w-full py-2 text-center text-xs font-semibold text-primary transition hover:text-primary/80"
              >
                Change number
              </button>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[0.65rem] text-muted-foreground/60">
                <Lock className="h-3 w-3" />
                OTP is verified against the database — no fake codes accepted.
              </div>
            </div>
          )}

          {step !== 'success' && step !== 'role' && (
            <div className="mt-5 text-center text-[0.65rem] leading-relaxed text-muted-foreground/60">
              By continuing, you agree to our{' '}
              <Link href="/terms" className="font-semibold text-primary">Terms of Service</Link>
              {' '}and{' '}
              <Link href="/privacy" className="font-semibold text-primary">Privacy Policy</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RoleCard({
  onClick,
  icon: Icon,
  iconClass,
  name,
  desc,
}: {
  onClick: () => void;
  icon: typeof GraduationCap;
  iconClass: string;
  name: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-3.5 rounded-2xl border border-border bg-card p-3.5 text-left transition-all active:scale-[0.98] hover:border-primary/25 hover:shadow-md"
    >
      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', iconClass)}>
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-foreground">{name}</span>
        <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{desc}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
    </button>
  );
}

export function shouldSkipWelcome(): boolean {
  return false;
}

export function markWelcomeSkipped() {
  // No-op: login is mandatory, welcome cannot be skipped.
}
