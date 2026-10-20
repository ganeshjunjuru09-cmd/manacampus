'use client';

import { useState, useEffect, useCallback, memo } from 'react';
import { useRouter } from 'next/navigation';
import { X, Clock, ArrowRight } from 'lucide-react';
import type { SmartUpdate } from '@/lib/smart-updates-data';

interface SmartCenterNotificationProps {
  alert: SmartUpdate | null;
  onDismiss: (id: string) => void;
  onRemindLater: (id: string) => void;
  onInteract: (id: string) => void;
}

export const SmartCenterNotification = memo(function SmartCenterNotification({
  alert,
  onDismiss,
  onRemindLater,
  onInteract,
}: SmartCenterNotificationProps) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    if (alert && alert.id !== currentId) {
      setCurrentId(alert.id);
      const timer = setTimeout(() => setVisible(true), 50);
      return () => clearTimeout(timer);
    }
    if (!alert && currentId) {
      setVisible(false);
      const timer = setTimeout(() => setCurrentId(null), 300);
      return () => clearTimeout(timer);
    }
  }, [alert, currentId]);

  const handleClose = useCallback(() => {
    setVisible(false);
    if (currentId) {
      onDismiss(currentId);
    }
    setTimeout(() => setCurrentId(null), 300);
  }, [currentId, onDismiss]);

  const handleRemindLater = useCallback(() => {
    setVisible(false);
    if (currentId) {
      onRemindLater(currentId);
    }
    setTimeout(() => setCurrentId(null), 300);
  }, [currentId, onRemindLater]);

  const handleClick = useCallback(() => {
    if (!alert) return;
    onInteract(alert.id);
    setVisible(false);
    router.push(alert.actionUrl);
    setTimeout(() => setCurrentId(null), 300);
  }, [alert, onInteract, router]);

  if (!currentId || !alert) return null;

  const Icon = alert.icon;
  const priorityRing =
    alert.priority === 'urgent'
      ? 'ls-smart-notif--urgent'
      : alert.priority === 'important'
        ? 'ls-smart-notif--important'
        : 'ls-smart-notif--low';

  return (
    <div className="ls-smart-notif-overlay" aria-live="polite" role="alert">
      <div
        className={`ls-smart-notif ${priorityRing} ${visible ? 'ls-smart-notif--visible' : ''}`}
        data-interactive="true"
      >
        <button
          type="button"
          onClick={handleClose}
          className="ls-smart-notif-close"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleClick}
          className="ls-smart-notif-body"
        >
          <span className="ls-smart-notif-icon">
            <Icon className="h-5 w-5" />
          </span>
          <div className="ls-smart-notif-content">
            <p className="ls-smart-notif-category">{alert.category}</p>
            <p className="ls-smart-notif-title">{alert.title}</p>
            <p className="ls-smart-notif-message">{alert.message}</p>
            <span className="ls-smart-notif-action">
              {alert.actionLabel}
              <ArrowRight className="h-3 w-3" />
            </span>
          </div>
        </button>

        <div className="ls-smart-notif-actions">
          <button
            type="button"
            onClick={handleRemindLater}
            className="ls-smart-notif-btn ls-smart-notif-btn--later"
          >
            <Clock className="h-3 w-3" />
            Remind Me Later
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="ls-smart-notif-btn ls-smart-notif-btn--dismiss"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
});
