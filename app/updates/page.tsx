'use client';

import { AppTopBar } from '@/components/layout/app-top-bar';
import { useSmartUpdates } from '@/hooks/use-smart-updates';
import { NotificationCenter } from '@/components/smart-updates/notification-center';

export default function UpdatesPage() {
  const { activeUpdates, archivedUpdates, archive } = useSmartUpdates();

  return (
    <div className="ls-updates-page">
      <AppTopBar
        title="Notifications"
        showBack
      />
      <div className="ls-updates-body">
        <NotificationCenter
          latest={activeUpdates}
          archived={archivedUpdates}
          onArchive={archive}
        />
      </div>
    </div>
  );
}