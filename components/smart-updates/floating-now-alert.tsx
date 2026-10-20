'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, X, Clock } from 'lucide-react';
import { hapticLight } from '@/lib/haptics';
import type { SmartUpdate } from '@/lib/smart-updates-data';

const AUTO_HIDE_MS = 6000;

interface FloatingNowAlertProps {
  alert: SmartUpdate | null;
  onDismiss: (id: string) => void;
  onInteract: (id: string) => void;
  onRemindLater: (id: string) => void;
}

export function FloatingNowAlert({
  alert,
  onDismiss,
  onInteract,
  onRemindLater,
}: FloatingNowAlertProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!alert) {
      setVisible(false);
      setExiting(false);
      return;
    }

    setVisible(true);
    setExiting(false);
    hapticLight();

    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        onInteract(alert.id);
      }, 300);
    }, AUTO_HIDE_MS);

    return () => clearTimeout(timer);
  }, [alert, onInteract]);

  const handleClose = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        if (alert) onDismiss(alert.id);
      }, 300);
    },
    [alert, onDismiss]
  );

  const handleClick = useCallback(() => {
    if (alert) onInteract(alert.id);
    setVisible(false);
  }, [alert, onInteract]);

  const handleRemindLater = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
        if (alert) onRemindLater(alert.id);
      }, 300);
    },
    [alert, onRemindLater]
  );

  if (!alert || !visible) return null;

  const Icon = alert.icon;

  return (
    <div className={`ls-now-alert-wrapper${exiting ? ' ls-now-alert-wrapper--exit' : ''}`}>
      <div className="ls-now-alert-card">
        <Link
          href={alert.actionUrl}
          onClick={handleClick}
          className="ls-now-alert"
        >
          <span className="ls-now-alert-icon">
            <Icon className="h-4 w-4" />
          </span>
          <div className="ls-now-alert-body">
            <p className="ls-now-alert-title">{alert.title}</p>
            <p className="ls-now-alert-msg">{alert.message}</p>
          </div>
          <span className="ls-now-alert-action">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
        <div className="ls-now-alert-footer">
          <button
            type="button"
            onClick={handleRemindLater}
            className="ls-now-alert-remind"
          >
            <Clock className="h-3 w-3" />
            Remind Me Later
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="ls-now-alert-close"
            aria-label="Dismiss alert"
          >
            <X className="h-3.5 w-3.5" />
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
