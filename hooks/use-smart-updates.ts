'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useAuth } from '@/lib/auth-context';
import {
  smartUpdateTemplates,
  type SmartUpdate,
  type UpdatePriority,
} from '@/lib/smart-updates-data';

const STORAGE_KEY = 'lokasathi-smart-updates';

const ARCHIVE_AFTER_HOURS = 48;

interface RemindLaterEntry {
  id: string;
  at: number;
}

interface PersistedState {
  readIds: string[];
  dismissedIds: string[];
  seenUrgentIds: string[];
  archivedIds: string[];
  manuallyArchivedIds: string[];
  remindLaterIds: RemindLaterEntry[];
}

function loadPersisted(): PersistedState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        readIds: parsed.readIds ?? [],
        dismissedIds: parsed.dismissedIds ?? [],
        seenUrgentIds: parsed.seenUrgentIds ?? [],
        archivedIds: parsed.archivedIds ?? [],
        manuallyArchivedIds: parsed.manuallyArchivedIds ?? [],
        remindLaterIds: parsed.remindLaterIds ?? [],
      };
    }
  } catch {
    // ignore
  }
  return {
    readIds: [],
    dismissedIds: [],
    seenUrgentIds: [],
    archivedIds: [],
    manuallyArchivedIds: [],
    remindLaterIds: [],
  };
}

function savePersisted(state: PersistedState) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export interface NotificationItem extends SmartUpdate {
  archived: boolean;
}

export function useSmartUpdates() {
  const { state: authState } = useAuth();
  const userRole = authState.profile?.role ?? 'student';

  const [persisted, setPersisted] = useState<PersistedState>(loadPersisted);

  useEffect(() => {
    savePersisted(persisted);
  }, [persisted]);

  const allNotifications = useMemo<NotificationItem[]>(() => {
    const nowTs = Date.now();
    const roles: ('student' | 'volunteer')[] =
      userRole === 'both' ? ['student', 'volunteer'] : [userRole];

    return smartUpdateTemplates
      .filter((u) => u.roles.some((r) => roles.includes(r)))
      .filter((u) => !u.expiryTime || u.expiryTime > nowTs)
      .filter((u) => !persisted.dismissedIds.includes(u.id))
      .map((u) => {
        const ageHours = (nowTs - u.timestamp) / (60 * 60 * 1000);
        const autoArchive =
          ageHours >= ARCHIVE_AFTER_HOURS &&
          persisted.readIds.includes(u.id);
        return {
          ...u,
          read: persisted.readIds.includes(u.id),
          dismissed: false,
          archived:
            persisted.manuallyArchivedIds.includes(u.id) || autoArchive,
        };
      })
      .sort((a, b) => {
        if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
        if (b.priority === 'urgent' && a.priority !== 'urgent') return 1;
        return b.timestamp - a.timestamp;
      });
  }, [
    userRole,
    persisted.readIds,
    persisted.dismissedIds,
    persisted.manuallyArchivedIds,
  ]);

  const activeUpdates = useMemo(
    () => allNotifications.filter((u) => !u.archived),
    [allNotifications]
  );

  const archivedUpdates = useMemo(
    () => allNotifications.filter((u) => u.archived),
    [allNotifications]
  );

  const unreadCount = useMemo(
    () => activeUpdates.filter((u) => !u.read).length,
    [activeUpdates]
  );

  const REMIND_LATER_MS = 30000;

  const floatingAlert = useMemo<SmartUpdate | null>(() => {
    const nowTs = Date.now();

    const remindReady = persisted.remindLaterIds.find((r) => nowTs - r.at >= REMIND_LATER_MS);
    if (remindReady) {
      const update = activeUpdates.find((u) => u.id === remindReady.id);
      if (update) {
        setPersisted((prev) => ({
          ...prev,
          seenUrgentIds: prev.seenUrgentIds.filter((sid) => sid !== remindReady.id),
          remindLaterIds: prev.remindLaterIds.filter((r) => r.id !== remindReady.id),
        }));
        return update;
      }
    }

    const unseen = activeUpdates.find(
      (u) =>
        u.priority === 'urgent' &&
        !persisted.seenUrgentIds.includes(u.id)
    );
    return unseen ?? null;
  }, [activeUpdates, persisted.seenUrgentIds, persisted.remindLaterIds]);

  const markAsRead = useCallback((id: string) => {
    setPersisted((prev) => {
      if (prev.readIds.includes(id)) return prev;
      return { ...prev, readIds: [...prev.readIds, id] };
    });
  }, []);

  const dismiss = useCallback((id: string) => {
    setPersisted((prev) => ({
      ...prev,
      dismissedIds: [...prev.dismissedIds, id],
      readIds: prev.readIds.includes(id) ? prev.readIds : [...prev.readIds, id],
    }));
  }, []);

  const markUrgentSeen = useCallback((id: string) => {
    setPersisted((prev) => {
      if (prev.seenUrgentIds.includes(id)) return prev;
      return { ...prev, seenUrgentIds: [...prev.seenUrgentIds, id] };
    });
  }, []);

  const markAllRead = useCallback(() => {
    setPersisted((prev) => {
      const allIds = smartUpdateTemplates
        .filter((u) => !prev.dismissedIds.includes(u.id))
        .map((u) => u.id);
      const merged = Array.from(new Set([...prev.readIds, ...allIds]));
      return { ...prev, readIds: merged };
    });
  }, []);

  const archive = useCallback((id: string) => {
    setPersisted((prev) => {
      if (prev.manuallyArchivedIds.includes(id)) return prev;
      return {
        ...prev,
        manuallyArchivedIds: [...prev.manuallyArchivedIds, id],
        readIds: prev.readIds.includes(id)
          ? prev.readIds
          : [...prev.readIds, id],
      };
    });
  }, []);

  const remindLater = useCallback((id: string) => {
    setPersisted((prev) => {
      if (prev.seenUrgentIds.includes(id)) return prev;
      return {
        ...prev,
        seenUrgentIds: [...prev.seenUrgentIds, id],
        remindLaterIds: [...prev.remindLaterIds.filter((rid) => rid.id !== id), { id, at: Date.now() }],
      };
    });
  }, []);

  return {
    activeUpdates,
    archivedUpdates,
    allNotifications,
    unreadCount,
    floatingAlert,
    markAsRead,
    dismiss,
    markUrgentSeen,
    markAllRead,
    archive,
    remindLater,
  };
}

export type { UpdatePriority };
