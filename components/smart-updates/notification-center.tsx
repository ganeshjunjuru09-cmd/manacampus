'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { Archive, Clock, X, Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight } from '@/lib/haptics';
import type { NotificationItem } from '@/hooks/use-smart-updates';

type Tab = 'latest' | 'archived';

function getDateLabel(ts: number): string {
  const now = new Date();
  const date = new Date(ts);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfYesterday = startOfToday - 86400000;

  if (ts >= startOfToday) return 'Today';
  if (ts >= startOfYesterday) return 'Yesterday';
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

function groupByDate(items: NotificationItem[]): { label: string; items: NotificationItem[] }[] {
  const groups: Record<string, NotificationItem[]> = {};
  for (const item of items) {
    const label = getDateLabel(item.timestamp);
    if (!groups[label]) groups[label] = [];
    groups[label].push(item);
  }
  return Object.entries(groups).map(([label, items]) => ({ label, items }));
}

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return 'Just now';
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day === 1) return 'Yesterday';
  return `${day}d ago`;
}

const AUTO_SCROLL_SPEED = 0.4;
const PAUSE_DURATION = 5000;

function NotificationRow({
  item,
  onArchive,
}: {
  item: NotificationItem;
  onArchive?: (id: string) => void;
}) {
  const Icon = item.icon;
  return (
    <div
      className={cn(
        'ls-nc-item',
        !item.read && 'ls-nc-item--unread'
      )}
    >
      <Link
        href={item.actionUrl}
        className="ls-nc-item-link"
      >
        <span
          className={cn(
            'ls-nc-item-icon',
            item.priority === 'urgent' && 'ls-nc-item-icon--urgent'
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="ls-nc-item-body">
          <div className="flex items-center gap-2">
            <p className="ls-nc-item-title">{item.title}</p>
            {item.priority === 'urgent' && (
              <span className="ls-update-priority-tag">Urgent</span>
            )}
            {!item.read && <span className="ls-nc-unread-dot" />}
          </div>
          <p className="ls-nc-item-msg">{item.message}</p>
          <div className="ls-nc-item-meta">
            <span className="ls-nc-item-category">{item.category}</span>
            {item.location && (
              <span className="ls-update-item-loc">{item.location}</span>
            )}
            <span>{formatTime(item.timestamp)}</span>
          </div>
        </div>
      </Link>
      {onArchive && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            hapticLight();
            onArchive(item.id);
          }}
          className="ls-nc-item-archive"
          aria-label="Archive notification"
        >
          <Archive className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

function DateGroup({
  label,
  items,
  onArchive,
}: {
  label: string;
  items: NotificationItem[];
  onArchive?: (id: string) => void;
}) {
  return (
    <div className="ls-nc-group">
      <div className="ls-nc-group-label">{label}</div>
      {items.map((item) => (
        <NotificationRow key={item.id} item={item} onArchive={onArchive} />
      ))}
    </div>
  );
}

interface NotificationCenterProps {
  latest: NotificationItem[];
  archived: NotificationItem[];
  onArchive: (id: string) => void;
}

export function NotificationCenter({
  latest,
  archived,
  onArchive,
}: NotificationCenterProps) {
  const [tab, setTab] = useState<Tab>('latest');
  const [userPaused, setUserPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pausedRef = useRef(false);

  const latestGroups = useMemo(() => groupByDate(latest), [latest]);
  const archivedGroups = useMemo(() => groupByDate(archived), [archived]);

  const startAutoScroll = useCallback(() => {
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    pausedRef.current = false;

    const tick = () => {
      if (pausedRef.current) {
        animationRef.current = requestAnimationFrame(tick);
        return;
      }
      const el = scrollRef.current;
      if (el) {
        el.scrollTop += AUTO_SCROLL_SPEED;
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 1) {
          el.scrollTop = 0;
        }
      }
      animationRef.current = requestAnimationFrame(tick);
    };
    animationRef.current = requestAnimationFrame(tick);
  }, []);

  const stopAutoScroll = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const pauseTemporarily = useCallback(() => {
    pausedRef.current = true;
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
    }, PAUSE_DURATION);
  }, []);

  useEffect(() => {
    if (tab === 'latest' && latest.length > 0 && !userPaused) {
      startAutoScroll();
    }
    return stopAutoScroll;
  }, [tab, latest.length, startAutoScroll, stopAutoScroll, userPaused]);

  const handleMouseEnter = useCallback(() => {
    pausedRef.current = true;
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  }, []);

  const handleMouseLeave = useCallback(() => {
    pauseTemporarily();
  }, [pauseTemporarily]);

  const handleTouchStart = useCallback(() => {
    pausedRef.current = true;
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  }, []);

  const handleTouchEnd = useCallback(() => {
    pauseTemporarily();
  }, [pauseTemporarily]);

  const handleTabChange = useCallback((newTab: Tab) => {
    hapticLight();
    setTab(newTab);
  }, []);

  const togglePause = useCallback(() => {
    hapticLight();
    setUserPaused((prev) => {
      const next = !prev;
      if (next) {
        pausedRef.current = true;
        if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      } else {
        pausedRef.current = false;
      }
      return next;
    });
  }, []);

  return (
    <div className="ls-nc">
      <div className="ls-nc-toolbar">
        <div className="ls-nc-tabs">
          <button
            type="button"
            onClick={() => handleTabChange('latest')}
            className={cn('ls-nc-tab', tab === 'latest' && 'ls-nc-tab--active')}
          >
            <Clock className="h-3.5 w-3.5" />
            Latest
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('archived')}
            className={cn('ls-nc-tab', tab === 'archived' && 'ls-nc-tab--active')}
          >
            <Archive className="h-3.5 w-3.5" />
            Archived
          </button>
        </div>
        {tab === 'latest' && (
          <button
            type="button"
            onClick={togglePause}
            className="ls-nc-pause-btn"
            aria-label={userPaused ? 'Resume scrolling' : 'Pause scrolling'}
          >
            {userPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>

      <div
        className={cn(
          'ls-nc-content',
          tab === 'latest' ? 'ls-nc-content--auto' : 'ls-nc-content--manual'
        )}
        ref={scrollRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {tab === 'latest' ? (
          latestGroups.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-muted-foreground">No latest notifications</p>
            </div>
          ) : (
            latestGroups.map((group) => (
              <DateGroup
                key={group.label}
                label={group.label}
                items={group.items}
                onArchive={onArchive}
              />
            ))
          )
        ) : archivedGroups.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-muted-foreground">No archived notifications</p>
          </div>
        ) : (
          archivedGroups.map((group) => (
            <DateGroup key={group.label} label={group.label} items={group.items} />
          ))
        )}
      </div>
    </div>
  );
}
