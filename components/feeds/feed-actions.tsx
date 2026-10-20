'use client';

import { cn } from '@/lib/utils';
import { ThumbsUp, ThumbsDown, Bookmark, Share2, Phone } from 'lucide-react';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import type { FeedPost } from '@/lib/feeds-data';

interface FeedActionButtonsProps {
  post: FeedPost;
  className?: string;
  showCall?: boolean;
  callHref?: string;
}

export function FeedActionButtons({
  post,
  className,
  showCall = false,
  callHref,
}: FeedActionButtonsProps) {
  const {
    isSaved,
    isLiked,
    isDisliked,
    toggleSave,
    toggleLike,
    toggleDislike,
    openShare,
    getEngagementCounts,
  } = useFeedInteraction();

  const saved = isSaved(post.feedId);
  const liked = isLiked(post.feedId);
  const disliked = isDisliked(post.feedId);
  const counts = getEngagementCounts(post.feedId);

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      <button
        type="button"
        onClick={() => toggleLike(post)}
        className={cn(
          'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
          liked
            ? 'text-primary'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )}
        aria-label={liked ? 'Remove like' : 'Like'}
      >
        <ThumbsUp
          className="h-3.5 w-3.5"
          fill={liked ? 'currentColor' : 'none'}
        />
        <span className="hidden sm:inline">{liked ? 'Liked' : 'Like'}</span>
        {counts.likeCount > 0 && (
          <span className="text-2xs tabular-nums">{counts.likeCount}</span>
        )}
      </button>
      <button
        type="button"
        onClick={() => toggleDislike(post)}
        className={cn(
          'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
          disliked
            ? 'text-destructive'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )}
        aria-label={disliked ? 'Remove dislike' : 'Dislike'}
      >
        <ThumbsDown
          className="h-3.5 w-3.5"
          fill={disliked ? 'currentColor' : 'none'}
        />
        <span className="hidden sm:inline">{disliked ? 'Disliked' : 'Dislike'}</span>
        {counts.dislikeCount > 0 && (
          <span className="text-2xs tabular-nums">{counts.dislikeCount}</span>
        )}
      </button>
      <button
        type="button"
        onClick={() => toggleSave(post)}
        className={cn(
          'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors',
          saved
            ? 'text-primary'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )}
        aria-label={saved ? 'Unsave' : 'Save'}
      >
        <Bookmark
          className="h-3.5 w-3.5"
          fill={saved ? 'currentColor' : 'none'}
        />
        <span className="hidden sm:inline">{saved ? 'Saved' : 'Save'}</span>
        {counts.saveCount > 0 && (
          <span className="text-2xs tabular-nums">{counts.saveCount}</span>
        )}
      </button>
      <button
        type="button"
        onClick={() => openShare(post)}
        className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label="Share"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Share</span>
        {counts.shareCount > 0 && (
          <span className="text-2xs tabular-nums">{counts.shareCount}</span>
        )}
      </button>
      {showCall && callHref && (
        <a
          href={callHref}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-secondary transition-colors hover:bg-secondary/10"
          aria-label="Call"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Call</span>
        </a>
      )}
    </div>
  );
}
