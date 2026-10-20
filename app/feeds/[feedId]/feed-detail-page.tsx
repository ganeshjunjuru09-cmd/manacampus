'use client';

import { useState, useCallback, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Hash,
  Share2,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  Flag,
  MoreVertical,
  Info,
  ShieldCheck,
  Building2,
  Phone,
} from 'lucide-react';
import { getFeedById, getFeedTypeIcon } from '@/lib/feeds-data';
import { FeedInteractionProvider, useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import { FeedAuthorHeader } from '@/components/feeds/feed-author-header';
import { FeedDetailContent } from '@/components/feeds/feed-detail-content';
import { BloodDonationForm } from '@/components/feeds/blood-donation-form';
import { VerifiedTick } from '@/components/feeds/verified-tick';
import { TrustBadge } from '@/components/trust/trust-badge';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { ImageViewer } from '@/components/feeds/image-viewer';

function EngagementIconButton({
  icon: Icon,
  label,
  count,
  active,
  activeColor,
  onClick,
  ariaLabel,
  filled,
}: {
  icon: typeof ThumbsUp;
  label: string;
  count: number;
  active: boolean;
  activeColor: string;
  onClick: () => void;
  ariaLabel: string;
  filled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex flex-1 flex-col items-center gap-0.5 rounded-md py-1 text-xs font-medium transition-colors',
        active
          ? activeColor
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      )}
      aria-label={ariaLabel}
    >
      <Icon className="h-4 w-4" fill={filled ? 'currentColor' : 'none'} />
      <span className="tabular-nums text-2xs font-medium leading-none">
        {count > 0 ? count : '–'}
      </span>
    </button>
  );
}

function FeedDetailInner() {
  const params = useParams<{ feedId: string }>();
  const router = useRouter();
  const feedId = params?.feedId;
  const post = feedId ? getFeedById(feedId) : undefined;
  const [donorFormOpen, setDonorFormOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [imageZoomOpen, setImageZoomOpen] = useState(false);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startLongPress = useCallback(() => {
    longPressTimerRef.current = setTimeout(() => {
      setImageZoomOpen(true);
    }, 500);
  }, []);

  const cancelLongPress = useCallback(() => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  const handleBack = useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push('/feeds');
    }
  }, [router]);

  const {
    isSaved,
    isLiked,
    isDisliked,
    toggleSave,
    toggleLike,
    toggleDislike,
    openShare,
    openReport,
    getEngagementCounts,
  } = useFeedInteraction();

  if (!post) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Hash className="h-8 w-8 text-muted-foreground" />
        </span>
        <h1 className="text-xl font-semibold text-foreground">Feed not found</h1>
        <p className="text-sm text-muted-foreground">
          The feed you&apos;re looking for may have been removed or the link is incorrect.
        </p>
        <Link
          href="/feeds"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Feeds
        </Link>
      </div>
    );
  }

  const Icon = getFeedTypeIcon(post.type);
  const saved = isSaved(post.feedId);
  const liked = isLiked(post.feedId);
  const disliked = isDisliked(post.feedId);

  const counts = getEngagementCounts(post.feedId);

  const isBloodRequest = post.cardVariant === 'blood-request';
  const primaryActionLabel = isBloodRequest
    ? 'I Can Donate'
    : post.actionLabel || 'View Details';

  const handlePrimaryAction = () => {
    if (isBloodRequest) {
      setDonorFormOpen(true);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Top bar: back button + title + save/share + three-dots */}
      <div className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-2 px-3 py-3 sm:px-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground sm:text-base">
            {post.title}
          </h1>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => toggleSave(post)}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-md transition',
                saved
                  ? 'text-primary hover:bg-primary/10'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
              aria-label={saved ? 'Unsave' : 'Save'}
            >
              <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={() => openShare(post)}
              className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Share"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  aria-label="More options"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem
                  className="cursor-pointer gap-2"
                  onClick={() => setAboutOpen(true)}
                >
                  <Info className="h-4 w-4" />
                  About this Post
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer gap-2"
                  onClick={() => toggleLike(post)}
                >
                  <ThumbsUp className="h-4 w-4" />
                  {liked ? 'Remove Like' : 'Like'}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-2"
                  onClick={() => toggleSave(post)}
                >
                  <Bookmark className="h-4 w-4" />
                  {saved ? 'Unsave' : 'Save'}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-2"
                  onClick={() => openShare(post)}
                >
                  <Share2 className="h-4 w-4" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer gap-2 text-destructive focus:text-destructive"
                  onClick={() => openReport(post)}
                >
                  <Flag className="h-4 w-4" />
                  Report Post
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 overflow-y-auto pb-[calc(8dvh+8rem)] pt-[8dvh]">
        <div className="mx-auto max-w-3xl sm:px-6 lg:max-w-4xl lg:px-8">
          {post.image && (
            <div
              className="relative w-full overflow-hidden bg-muted"
              onTouchStart={startLongPress}
              onTouchEnd={cancelLongPress}
              onTouchMove={cancelLongPress}
              onMouseDown={startLongPress}
              onMouseUp={cancelLongPress}
              onMouseLeave={cancelLongPress}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.title}
                className="block h-auto w-full object-contain"
                loading="lazy"
              />
            </div>
          )}

          <div className="px-4 py-6 sm:px-0 sm:py-8">
            <FeedAuthorHeader post={post} />

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary">
                  <Icon className="h-3 w-3" />
                </span>
                {post.categoryLabel}
              </span>
              <TrustBadge type={post.trustBadge} size="sm" />
            </div>

            <h2 className="mt-3 text-xl font-bold leading-snug text-foreground sm:text-2xl">
              {post.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {post.description}
            </p>

            <div className="mt-4">
              <FeedDetailContent post={post} />
            </div>

            {/* Metadata at the bottom of content */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {post.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.publishedDate} · {post.publishedTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                {post.source}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed bottom bar: primary action above engagement actions */}
      <div className="fixed bottom-[8dvh] left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-4 py-2.5 sm:px-6 lg:max-w-4xl lg:px-8">
          {/* Primary action button */}
          <div className="mb-2">
            {isBloodRequest ? (
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="flex w-full items-center justify-center gap-1.5 rounded-md bg-destructive px-5 py-2.5 text-sm font-semibold text-destructive-foreground transition hover:bg-destructive/90"
              >
                {primaryActionLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href={post.actionHref}
                className="flex w-full items-center justify-center gap-1.5 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                {primaryActionLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {/* Engagement actions with counts below each icon */}
          <div className="flex items-end justify-between gap-1">
            <EngagementIconButton
              icon={ThumbsUp}
              label={liked ? 'Liked' : 'Like'}
              count={counts.likeCount}
              active={liked}
              activeColor="text-primary"
              onClick={() => toggleLike(post)}
              ariaLabel={liked ? 'Remove like' : 'Like'}
              filled={liked}
            />
            <EngagementIconButton
              icon={ThumbsDown}
              label={disliked ? 'Disliked' : 'Dislike'}
              count={counts.dislikeCount}
              active={disliked}
              activeColor="text-destructive"
              onClick={() => toggleDislike(post)}
              ariaLabel={disliked ? 'Remove dislike' : 'Dislike'}
              filled={disliked}
            />
            <EngagementIconButton
              icon={Bookmark}
              label={saved ? 'Saved' : 'Save'}
              count={counts.saveCount}
              active={saved}
              activeColor="text-primary"
              onClick={() => toggleSave(post)}
              ariaLabel={saved ? 'Unsave' : 'Save'}
              filled={saved}
            />
            <EngagementIconButton
              icon={Share2}
              label="Share"
              count={counts.shareCount}
              active={false}
              activeColor=""
              onClick={() => openShare(post)}
              ariaLabel="Share"
              filled={false}
            />
            <EngagementIconButton
              icon={Flag}
              label="Report"
              count={counts.reportCount}
              active={false}
              activeColor=""
              onClick={() => openReport(post)}
              ariaLabel="Report"
              filled={false}
            />
          </div>
        </div>
      </div>

      {/* About this Post dialog */}
      <Dialog open={aboutOpen} onOpenChange={setAboutOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              About this Post
            </DialogTitle>
            <DialogDescription>
              Information about who posted this and its verification status.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Author info */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Posted By
              </p>
              <div className="flex items-center gap-2">
                <FeedAuthorHeader post={post} variant="compact" />
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-muted-foreground">Account type:</span>
                <span className="font-medium text-foreground/70">{post.author.accountType}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">Author verification:</span>
                <VerifiedTick
                  status={post.author.authorVerification}
                  size="sm"
                  showLabel
                />
              </div>
            </div>

            {/* Post verification */}
            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Post Verification
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Status</span>
                <TrustBadge type={post.trustBadge} size="sm" />
              </div>
            </div>

            {/* Source info */}
            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Source
              </p>
              <div className="flex items-center gap-1.5 text-xs">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium text-foreground/70">{post.source}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium text-foreground/70">{post.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium text-foreground/70">
                  {post.publishedDate} · {post.publishedTime}
                </span>
              </div>
            </div>

            {/* Feed ID */}
            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Post Identifier
              </p>
              <div className="flex items-center gap-1.5 text-xs">
                <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">Feed ID:</span>
                <span className="font-mono font-medium text-foreground">{post.feedId}</span>
              </div>
            </div>

            {/* Contact if blood request */}
            {post.blood?.contactPhone && (
              <div className="space-y-2 border-t border-border pt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Contact
                </p>
                <a
                  href={`tel:${post.blood.contactPhone}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-destructive hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {post.blood.contactPhone}
                </a>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {isBloodRequest && (
        <BloodDonationForm
          open={donorFormOpen}
          onClose={() => setDonorFormOpen(false)}
          onRequestFeedId={post.feedId}
        />
      )}

      {imageZoomOpen && post.image && (
        <ImageViewer
          src={post.image}
          alt={post.title}
          open={imageZoomOpen}
          onClose={() => setImageZoomOpen(false)}
        />
      )}
    </div>
  );
}

export function FeedDetailPageClient() {
  return (
    <FeedInteractionProvider>
      <FeedDetailInner />
    </FeedInteractionProvider>
  );
}
