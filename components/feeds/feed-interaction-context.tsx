'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useFeedEngagement, type FeedEngagementCounts } from '@/hooks/use-feed-engagement';
import { useAuth } from '@/lib/auth-context';
import { type FeedPost } from '@/lib/feeds-data';
import { ShareSheet } from '@/components/feeds/share-sheet';
import { ReportSheet } from '@/components/feeds/report-sheet';
import { hapticLight, hapticMedium } from '@/lib/haptics';
import { sharePostWithBranding } from '@/lib/branded-share';

interface FeedInteractionContextValue {
  isSaved: (feedId: string) => boolean;
  isLiked: (feedId: string) => boolean;
  isDisliked: (feedId: string) => boolean;
  isReported: (feedId: string) => boolean;
  toggleSave: (post: FeedPost) => void;
  toggleLike: (post: FeedPost) => void;
  toggleDislike: (post: FeedPost) => void;
  openShare: (post: FeedPost) => void;
  openReport: (post: FeedPost) => void;
  recordShare: (feedId: string) => void;
  recordReport: (feedId: string) => void;
  getEngagementCounts: (feedId: string) => FeedEngagementCounts;
}

const FeedInteractionContext = createContext<FeedInteractionContextValue | null>(null);

export function FeedInteractionProvider({ children }: { children: ReactNode }) {
  const {
    isSaved,
    isLiked,
    isDisliked,
    isReported,
    toggleSave: toggleSaved,
    toggleLike: toggleLiked,
    toggleDislike: toggleDisliked,
    incrementShare,
    incrementReport,
    getEngagementCounts,
  } = useFeedEngagement();
  const { requireAuth } = useAuth();
  const [sharePost, setSharePost] = useState<FeedPost | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [reportPost, setReportPost] = useState<FeedPost | null>(null);
  const [reportOpen, setReportOpen] = useState(false);

  const toggleSave = useCallback(
    (post: FeedPost) => {
      if (!requireAuth()) return;
      toggleSaved(post.feedId);
      hapticLight();
    },
    [requireAuth, toggleSaved]
  );

  const toggleLike = useCallback(
    (post: FeedPost) => {
      if (!requireAuth()) return;
      toggleLiked(post.feedId);
      hapticLight();
    },
    [requireAuth, toggleLiked]
  );

  const toggleDislike = useCallback(
    (post: FeedPost) => {
      if (!requireAuth()) return;
      toggleDisliked(post.feedId);
      hapticLight();
    },
    [requireAuth, toggleDisliked]
  );

  const openShare = useCallback((post: FeedPost) => {
    hapticLight();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      sharePostWithBranding(post).then(() => {
        incrementShare(post.feedId);
      }).catch(() => {
        setSharePost(post);
        setShareOpen(true);
      });
    } else {
      setSharePost(post);
      setShareOpen(true);
    }
  }, [incrementShare]);

  const openReport = useCallback((post: FeedPost) => {
    setReportPost(post);
    setReportOpen(true);
    hapticMedium();
  }, []);

  const recordShare = useCallback(
    (feedId: string) => {
      incrementShare(feedId);
    },
    [incrementShare]
  );

  const recordReport = useCallback(
    (feedId: string) => {
      incrementReport(feedId);
    },
    [incrementReport]
  );

  return (
    <FeedInteractionContext.Provider
      value={{
        isSaved,
        isLiked,
        isDisliked,
        isReported,
        toggleSave,
        toggleLike,
        toggleDislike,
        openShare,
        openReport,
        recordShare,
        recordReport,
        getEngagementCounts,
      }}
    >
      {children}
      <ShareSheet post={sharePost} open={shareOpen} onOpenChange={setShareOpen} />
      <ReportSheet post={reportPost} open={reportOpen} onOpenChange={setReportOpen} />
    </FeedInteractionContext.Provider>
  );
}

export function useFeedInteraction() {
  const ctx = useContext(FeedInteractionContext);
  if (!ctx) throw new Error('useFeedInteraction must be used within FeedInteractionProvider');
  return ctx;
}
