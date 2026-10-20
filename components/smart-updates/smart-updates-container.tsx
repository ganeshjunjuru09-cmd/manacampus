'use client';

import { useCallback } from 'react';
import { useSmartUpdates } from '@/hooks/use-smart-updates';
import { UpdatesDock } from '@/components/smart-updates/updates-dock';
import { FloatingNowAlert } from '@/components/smart-updates/floating-now-alert';
import { NotificationCenter } from '@/components/smart-updates/notification-center';

interface SmartUpdatesContainerProps {
  children?: React.ReactNode;
}

export function SmartUpdatesContainer({ children }: SmartUpdatesContainerProps) {
  const {
    activeUpdates,
    archivedUpdates,
    unreadCount,
    floatingAlert,
    markAsRead,
    dismiss,
    markUrgentSeen,
    markAllRead,
    archive,
    remindLater,
  } = useSmartUpdates();

  const handleUrgentInteract = useCallback(
    (id: string) => {
      markUrgentSeen(id);
      markAsRead(id);
    },
    [markUrgentSeen, markAsRead]
  );

  return (
    <>
      <UpdatesDock
        updates={activeUpdates}
        unreadCount={unreadCount}
        onMarkAllRead={markAllRead}
        onDismiss={dismiss}
        onMarkRead={markAsRead}
        onArchive={archive}
      />
      <FloatingNowAlert
        alert={floatingAlert}
        onDismiss={markUrgentSeen}
        onInteract={handleUrgentInteract}
        onRemindLater={remindLater}
      />
      {children && (
        <NotificationCenter
          latest={activeUpdates}
          archived={archivedUpdates}
          onArchive={archive}
        />
      )}
    </>
  );
}
