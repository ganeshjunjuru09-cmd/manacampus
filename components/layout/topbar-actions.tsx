'use client';

import Link from 'next/link';
import { Bell, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/lib/auth-context';

export function TopBarActions() {
  const { state } = useAuth();
  const isLoggedIn = state.status !== 'logged-out' && state.profile;

  return (
    <>
      <Link
        href="/updates"
        className="ls-home-topbar-bell"
        aria-label="Notifications"
      >
        <Bell className="h-[18px] w-[18px]" />
        <span className="ls-home-topbar-bell-dot" />
      </Link>
      <Link
        href="/profile"
        className="ls-home-topbar-profile-btn"
        aria-label="Profile"
      >
        {isLoggedIn ? (
          <Avatar className="h-8 w-8 ring-2 ring-primary/20">
            {state.profile?.photoUrl && (
              <AvatarImage src={state.profile.photoUrl} alt={state.profile.fullName} />
            )}
            <AvatarFallback className="bg-primary/15 text-[11px] font-semibold text-primary">
              {state.profile!.fullName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
        ) : (
          <span className="ls-home-topbar-profile-icon">
            <User className="h-[18px] w-[18px]" />
          </span>
        )}
      </Link>
    </>
  );
}
