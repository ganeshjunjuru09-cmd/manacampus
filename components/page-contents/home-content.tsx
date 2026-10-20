'use client';

import { useAuth } from '@/lib/auth-context';
import { useLocation } from '@/hooks/use-location';
import { StudentHomeContent } from '@/components/home/home-contents';
import { SmartCenterNotification } from '@/components/home/smart-center-notification';
import { useSmartUpdates } from '@/hooks/use-smart-updates';
import { OfflineBanner } from '@/components/layout/offline-banner';
import { useCallback } from 'react';

export function HomePageContent() {
  const { floatingAlert, markAsRead, dismiss, markUrgentSeen, remindLater } = useSmartUpdates();
  const { state } = useAuth();
  const location = useLocation();

  const handleInteract = useCallback(
    (id: string) => { markUrgentSeen(id); markAsRead(id); },
    [markUrgentSeen, markAsRead]
  );

  const profileComplete = state.status === 'profile-complete';

  return (
    <>
      <OfflineBanner />
      <StudentHomeContent
        locationName={location.city ?? undefined}
        profileComplete={profileComplete}
      />
      <SmartCenterNotification
        alert={floatingAlert}
        onDismiss={dismiss}
        onRemindLater={remindLater}
        onInteract={handleInteract}
      />
    </>
  );
}
