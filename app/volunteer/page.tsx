'use client';

import { useCallback } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useLocation } from '@/hooks/use-location';
import { VolunteerHomeContent, getGreeting } from '@/components/home/home-contents';
import { PageHeader } from '@/components/layout/page-header';

export default function VolunteerPage() {
  const { state } = useAuth();
  const location = useLocation();

  const profile = state.profile;
  const firstName = profile?.fullName?.split(' ')[0] || '';
  const greeting = firstName ? `${getGreeting()}, ${firstName}` : getGreeting();

  return (
    <div className="flex flex-col ls-page-with-nav">
      <PageHeader
        title="Volunteer"
        description="Serve your community. Find opportunities near you."
        showBack={false}
      />
      <VolunteerHomeContent
        greeting={greeting}
        locationName={location.city ?? undefined}
      />
    </div>
  );
}
