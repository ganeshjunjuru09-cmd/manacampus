import { forwardRef, type ReactNode, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';
import { MapPin, Clock } from 'lucide-react';
import type { FeedPost } from '@/lib/feeds-data';

interface CardShellProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'compact' | 'wide';
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  onKeyDown?: (e: KeyboardEvent<HTMLElement>) => void;
}

export const CardShell = forwardRef<HTMLElement, CardShellProps>(
  function CardShell(
    { children, className, variant = 'default', onClick, role, tabIndex, onKeyDown },
    ref
  ) {
    return (
      <article
        ref={ref}
        className={cn(
          'overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg hover:border-primary/20',
          variant === 'compact' && 'rounded-xl',
          className
        )}
        onClick={onClick}
        role={role}
        tabIndex={tabIndex}
        onKeyDown={onKeyDown}
      >
        {children}
      </article>
    );
  }
);

interface CardMetaRowProps {
  categoryLabel: string;
  trustBadge: ReactNode;
  className?: string;
}

export function CardMetaRow({
  categoryLabel,
  trustBadge,
  className,
}: CardMetaRowProps) {
  return (
    <div className={cn('flex items-center justify-between gap-2', className)}>
      <span className="inline-flex items-center gap-1.5 text-2xs font-medium text-muted-foreground sm:text-xs">
        {categoryLabel}
      </span>
      {trustBadge}
    </div>
  );
}

interface CardFooterProps {
  actions: ReactNode;
  primaryAction: ReactNode;
  className?: string;
}

export function CardFooter({ actions, primaryAction, className }: CardFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between border-t border-border/50 pt-2.5',
        className
      )}
    >
      {actions}
      {primaryAction}
    </div>
  );
}

interface SourceRowProps {
  source: string;
  location?: string;
  date?: string;
  className?: string;
}

export function SourceRow({ source, location, date, className }: SourceRowProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-0.5 text-2xs text-muted-foreground',
        className
      )}
    >
      <span className="font-medium text-foreground/70">{source}</span>
      {location && (
        <span className="inline-flex items-center gap-0.5">
          <MapPin className="h-2.5 w-2.5" />
          {location}
        </span>
      )}
      {date && <span className="sm:hidden">· {date}</span>}
    </div>
  );
}

interface FeedMetaRowProps {
  post: FeedPost;
  className?: string;
}

export function FeedMetaRow({ post, className }: FeedMetaRowProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground',
        className
      )}
    >
      <span className="inline-flex items-center gap-1">
        <MapPin className="h-3 w-3" />
        {post.location}
      </span>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <Clock className="h-3 w-3" />
        {post.publishedDate} · {post.publishedTime}
      </span>
    </div>
  );
}
