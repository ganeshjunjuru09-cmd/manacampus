'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  ThumbsUp,
  Flag,
  CornerDownRight,
  MessageCircle,
  Plus,
  X,
  ShieldAlert,
  Eye,
  TrendingUp,
  Clock,
} from 'lucide-react';
import {
  discussionPosts,
  discussionCategoryLabels,
  discussionCategoryFilters,
  sortPosts,
  reportReasons,
  type DiscussionPost,
  type SortMode,
  type ReportReason,
} from '@/lib/discussion-data';
import { TrustBadge } from '@/components/trust/trust-badge';
import { cn } from '@/lib/utils';

function formatRelativeTime(timestamp: string): string {
  const now = new Date();
  const past = new Date(timestamp);
  const diffMs = now.getTime() - past.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return past.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function DiscussionForum() {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortMode, setSortMode] = useState<SortMode>('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [expandedPosts, setExpandedPosts] = useState<Set<string>>(new Set());
  const [reportingPost, setReportingPost] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState<ReportReason | null>(null);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const filteredPosts = useMemo(() => {
    let result = discussionPosts;
    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.authorName.toLowerCase().includes(q)
      );
    }
    return sortPosts(result, sortMode);
  }, [query, categoryFilter, sortMode]);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleReport = (id: string) => {
    setReportingPost(id);
    setReportReason(null);
    setReportSubmitted(false);
  };

  const submitReport = () => {
    if (!reportReason) return;
    setReportSubmitted(true);
    setTimeout(() => {
      setReportingPost(null);
      setReportReason(null);
      setReportSubmitted(false);
    }, 2000);
  };

  return (
    <div id="discussions" className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
      {/* Section header */}
      <div className="mb-4 flex items-center gap-2">
        <MessageCircle className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Public Discussion Forum</h2>
      </div>

      {/* Public notice */}
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-warning/20 bg-warning/5 p-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        <div className="text-xs text-muted-foreground">
          <p className="font-medium text-foreground">All discussions are public.</p>
          <p className="mt-0.5">
            Do not share personal phone numbers, private addresses, OTPs, passwords, or sensitive personal information.
            Report any post that exposes private details.
          </p>
        </div>
      </div>

      {/* Search + sort */}
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search discussions..."
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/10"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border bg-card p-0.5">
            <button
              type="button"
              onClick={() => setSortMode('latest')}
              className={cn(
                'flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition',
                sortMode === 'latest' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Clock className="h-3 w-3" />
              Latest
            </button>
            <button
              type="button"
              onClick={() => setSortMode('relevant')}
              className={cn(
                'flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition',
                sortMode === 'relevant' ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <TrendingUp className="h-3 w-3" />
              Relevant
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className={cn(
              'flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition',
              showFilters || categoryFilter !== 'all'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-card text-muted-foreground hover:border-primary/30'
            )}
          >
            Topics
          </button>
        </div>
      </div>

      {/* Category filters */}
      {showFilters && (
        <div className="mb-4 flex flex-wrap gap-1.5 rounded-lg border border-border bg-muted/30 p-3">
          {discussionCategoryFilters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setCategoryFilter(f.value)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                categoryFilter === f.value
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/30'
              )}
            >
              {f.label}
            </button>
          ))}
          {categoryFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" /> Clear
            </button>
          )}
        </div>
      )}

      {/* Posts list */}
      {filteredPosts.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filteredPosts.map((post) => (
            <DiscussionPostCard
              key={post.id}
              post={post}
              liked={likedIds.has(post.id)}
              expanded={expandedPosts.has(post.id)}
              onLike={() => toggleLike(post.id)}
              onExpand={() => toggleExpand(post.id)}
              onReport={() => handleReport(post.id)}
            />
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No discussions found. Try adjusting your search.
        </p>
      )}

      {/* Report modal */}
      {reportingPost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" onClick={() => setReportingPost(null)}>
          <div
            className="w-full max-w-md rounded-t-xl bg-card p-4 sm:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {reportSubmitted ? (
              <div className="py-6 text-center">
                <ShieldAlert className="mx-auto mb-2 h-8 w-8 text-success" />
                <p className="text-sm font-medium text-foreground">Report submitted</p>
                <p className="mt-1 text-xs text-muted-foreground">Our moderation team will review this post.</p>
              </div>
            ) : (
              <>
                <h3 className="mb-1 text-sm font-semibold text-foreground">Report this discussion</h3>
                <p className="mb-3 text-xs text-muted-foreground">Help us keep the community safe.</p>
                <div className="flex flex-col gap-1.5">
                  {reportReasons.map((reason) => (
                    <button
                      key={reason.value}
                      type="button"
                      onClick={() => setReportReason(reason.value)}
                      className={cn(
                        'rounded-lg border px-3 py-2.5 text-left text-sm transition',
                        reportReason === reason.value
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-background text-foreground hover:border-primary/30'
                      )}
                    >
                      {reason.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportingPost(null)}
                    className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={submitReport}
                    disabled={!reportReason}
                    className="rounded-lg bg-destructive px-4 py-2 text-xs font-medium text-destructive-foreground transition hover:bg-destructive/90 disabled:opacity-40"
                  >
                    Submit Report
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function DiscussionPostCard({
  post,
  liked,
  expanded,
  onLike,
  onExpand,
  onReport,
}: {
  post: DiscussionPost;
  liked: boolean;
  expanded: boolean;
  onLike: () => void;
  onExpand: () => void;
  onReport: () => void;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      {/* Header */}
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded bg-primary/10 px-2 py-0.5 text-2xs font-medium text-primary">
            {discussionCategoryLabels[post.category]}
          </span>
          <TrustBadge type={post.trustBadge} size="sm" />
        </div>
        <span className="text-2xs text-muted-foreground">{formatRelativeTime(post.timestamp)}</span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold leading-snug text-foreground">{post.title}</h3>

      {/* Content */}
      <p className={cn('mt-1.5 text-sm text-muted-foreground', !expanded && 'line-clamp-3')}>
        {post.content}
      </p>

      {/* Author + Post ID */}
      <div className="mt-2 flex items-center gap-2 text-2xs text-muted-foreground">
        <span>By {post.authorName}</span>
        <span>·</span>
        <span className="font-mono">ID: {post.id}</span>
      </div>

      {/* Actions */}
      <div className="mt-3 flex items-center gap-4">
        <button
          type="button"
          onClick={onLike}
          className={cn(
            'inline-flex items-center gap-1 text-xs font-medium transition',
            liked ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <ThumbsUp className="h-3.5 w-3.5" fill={liked ? 'currentColor' : 'none'} />
          {post.likes + (liked ? 1 : 0)}
        </button>
        <button
          type="button"
          onClick={onExpand}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'}
        </button>
        <button
          type="button"
          onClick={onReport}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-destructive"
        >
          <Flag className="h-3.5 w-3.5" />
          Report
        </button>
      </div>

      {/* Replies */}
      {expanded && post.replies.length > 0 && (
        <div className="mt-3 flex flex-col gap-2 border-l-2 border-border pl-3">
          {post.replies.map((reply) => (
            <div key={reply.id} className="flex gap-2">
              <CornerDownRight className="mt-0.5 h-3 w-3 shrink-0 text-muted-foreground" />
              <div>
                <span className="text-2xs font-semibold text-foreground">{reply.authorName}</span>
                <span className="ml-1.5 text-2xs text-muted-foreground">{formatRelativeTime(reply.timestamp)}</span>
                <p className="text-xs text-foreground/80">{reply.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
