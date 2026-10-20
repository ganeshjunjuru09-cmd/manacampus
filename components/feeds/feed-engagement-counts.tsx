'use client';

import { ThumbsUp, ThumbsDown, Share2, Bookmark, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';

interface FeedEngagementCountsProps {
  feedId: string;
  className?: string;
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

export function FeedEngagementCounts({ feedId, className }: FeedEngagementCountsProps) {
  const { getEngagementCounts } = useFeedInteraction();
  const counts = getEngagementCounts(feedId);

  const hasAny =
    counts.likeCount > 0 ||
    counts.dislikeCount > 0 ||
    counts.shareCount > 0 ||
    counts.saveCount > 0 ||
    counts.reportCount > 0;

  if (!hasAny) return null;

  const items = [
    { icon: ThumbsUp, label: 'Likes', count: counts.likeCount, color: 'text-primary' },
    { icon: ThumbsDown, label: 'Dislikes', count: counts.dislikeCount, color: 'text-muted-foreground' },
    { icon: Share2, label: 'Shares', count: counts.shareCount, color: 'text-muted-foreground' },
    { icon: Bookmark, label: 'Saved', count: counts.saveCount, color: 'text-primary' },
    { icon: Flag, label: 'Reports', count: counts.reportCount, color: 'text-muted-foreground' },
  ].filter((item) => item.count > 0);

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-foreground',
        className
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <span key={item.label} className="inline-flex items-center gap-1">
            <Icon className={cn('h-3 w-3', item.color)} />
            <span className="tabular-nums font-medium">{formatCount(item.count)}</span>
            <span className="hidden sm:inline">{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}
