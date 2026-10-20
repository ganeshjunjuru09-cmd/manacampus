'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { X, CheckCheck, Archive, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight, hapticMedium } from '@/lib/haptics';
import type { SmartUpdate } from '@/lib/smart-updates-data';

function formatUpdateTime(ts: number): string {
  const diffMs = Date.now() - ts;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMs / 3600000);
  const diffDay = Math.floor(diffMs / 86400000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay === 1) return 'Yesterday';
  return `${diffDay}d ago`;
}

interface UpdatesDockProps {
  updates: SmartUpdate[];
  unreadCount: number;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onMarkRead: (id: string) => void;
  onArchive: (id: string) => void;
}

export function UpdatesDock({
  updates,
  unreadCount,
  onMarkAllRead,
  onDismiss,
  onMarkRead,
  onArchive,
}: UpdatesDockProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => {
    if (updates.length === 0) return;
    hapticMedium();
    setOpen(true);
  }, [updates.length]);

  const handleClose = useCallback(() => {
    hapticLight();
    setOpen(false);
  }, []);

  const handleDismiss = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      e.stopPropagation();
      hapticLight();
      onDismiss(id);
    },
    [onDismiss]
  );

  const handleArchive = useCallback(
    (e: React.MouseEvent, id: string) => {
      e.preventDefault();
      e.stopPropagation();
      hapticLight();
      onArchive(id);
    },
    [onArchive]
  );

  const handleMarkAll = useCallback(() => {
    hapticLight();
    onMarkAllRead();
  }, [onMarkAllRead]);

  const handleItemClick = useCallback(
    (id: string) => {
      onMarkRead(id);
      setOpen(false);
    },
    [onMarkRead]
  );

  const hasUpdates = updates.length > 0 || unreadCount > 0;

  return (
    <>
      {hasUpdates && !open && (
        <button
          type="button"
          onClick={handleOpen}
          className="ls-updates-trigger"
          aria-label={`${unreadCount} new update${unreadCount > 1 ? 's' : ''} available. Tap to view.`}
        >
          <span className="ls-updates-trigger-badge">{unreadCount}</span>
          <Bell className="h-5 w-5 text-primary" />
        </button>
      )}

      {open && (
        <div className="ls-panel-overlay" onClick={handleClose}>
          <div
            className="ls-panel-sheet"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ls-panel-handle" />

            <div className="ls-panel-header">
              <h2 className="text-base font-semibold text-foreground">
                Smart Updates
              </h2>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAll}
                  className="flex items-center gap-1 text-xs font-medium text-primary transition hover:text-primary/80"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            <div className="ls-panel-list">
              {updates.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    You&apos;re all caught up
                  </p>
                </div>
              ) : (
                updates.map((update) => {
                  const Icon = update.icon;
                  return (
                    <div
                      key={update.id}
                      className={cn(
                        'ls-update-item',
                        !update.read && 'ls-update-item--unread'
                      )}
                    >
                      <Link
                        href={update.actionUrl}
                        onClick={() => handleItemClick(update.id)}
                        className="ls-update-item-link"
                      >
                        <span
                          className={cn(
                            'ls-update-item-icon',
                            update.priority === 'urgent' &&
                              'ls-update-item-icon--urgent'
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="ls-update-item-body">
                          <div className="flex items-center gap-2">
                            <p className="ls-update-item-title">{update.title}</p>
                            {update.priority === 'urgent' && (
                              <span className="ls-update-priority-tag">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="ls-update-item-msg">{update.message}</p>
                          <div className="ls-update-item-meta">
                            <span className="ls-update-item-category">
                              {update.category}
                            </span>
                            {update.location && (
                              <span className="ls-update-item-loc">
                                {update.location}
                              </span>
                            )}
                            <span>{formatUpdateTime(update.timestamp)}</span>
                          </div>
                        </div>
                      </Link>
                      <div className="ls-update-item-actions">
                        <button
                          type="button"
                          onClick={(e) => handleArchive(e, update.id)}
                          className="ls-update-item-archive"
                          aria-label="Archive update"
                        >
                          <Archive className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDismiss(e, update.id)}
                          className="ls-update-item-dismiss"
                          aria-label="Dismiss update"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
