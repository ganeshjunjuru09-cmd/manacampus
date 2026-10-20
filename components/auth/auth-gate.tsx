'use client';

import { useAuth } from '@/lib/auth-context';
import { useWelcomeLogin } from '@/components/entry/welcome-login-provider';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  ShieldCheck,
  ArrowRight,
  X,
  Lock,
  Sparkles,
  GraduationCap,
  HandHeart,
} from 'lucide-react';

const AUTH_GATE_IMAGE =
  'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&h=400&w=600';

export function AuthGate() {
  const { authGateOpen, setAuthGateOpen } = useAuth();
  const { openWelcomeLogin } = useWelcomeLogin();

  const handleLogin = () => {
    setAuthGateOpen(false);
    openWelcomeLogin();
  };

  return (
    <Dialog open={authGateOpen} onOpenChange={setAuthGateOpen}>
      <DialogContent className="ls-auth-gate max-w-sm overflow-hidden p-0">
        <button
          type="button"
          onClick={() => setAuthGateOpen(false)}
          className="ls-auth-gate-close"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="ls-auth-gate-banner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AUTH_GATE_IMAGE}
            alt="Community volunteers"
            className="ls-auth-gate-banner-img"
          />
          <div className="ls-auth-gate-banner-overlay" />
          <div className="ls-auth-gate-banner-content">
            <div className="ls-auth-gate-lock-badge">
              <Lock className="h-3.5 w-3.5" />
              <span>Not Signed In</span>
            </div>
            <div className="ls-auth-gate-logo">
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
                <path
                  d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12.5l2 2 4-4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="ls-auth-gate-body">
          <DialogHeader className="ls-auth-gate-header">
            <DialogTitle className="ls-auth-gate-title">
              You&apos;re browsing as a guest
            </DialogTitle>
            <DialogDescription className="ls-auth-gate-desc">
              Sign in to like, comment, save posts, join volunteer drives, and
              access personalized services. Public browsing is always free
              without an account.
            </DialogDescription>
          </DialogHeader>

          <div className="ls-auth-gate-features">
            <div className="ls-auth-gate-feature">
              <span className="ls-auth-gate-feature-icon ls-auth-gate-feature-icon--primary">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span>Personalized feed</span>
            </div>
            <div className="ls-auth-gate-feature">
              <span className="ls-auth-gate-feature-icon ls-auth-gate-feature-icon--accent">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>
              <span>Scholarships &amp; jobs</span>
            </div>
            <div className="ls-auth-gate-feature">
              <span className="ls-auth-gate-feature-icon ls-auth-gate-feature-icon--secondary">
                <HandHeart className="h-3.5 w-3.5" />
              </span>
              <span>Join volunteer drives</span>
            </div>
          </div>

          <div className="ls-auth-gate-actions">
            <Button onClick={handleLogin} size="lg" className="ls-auth-gate-signin-btn">
              <ShieldCheck className="mr-2 h-4 w-4" />
              Sign In to Continue
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <button
              type="button"
              onClick={() => setAuthGateOpen(false)}
              className="ls-auth-gate-dismiss"
            >
              Maybe later
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
