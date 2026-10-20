'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface FeedEngagementCounts {
  likeCount: number;
  dislikeCount: number;
  shareCount: number;
  saveCount: number;
  reportCount: number;
  viewCount: number;
}

export interface FeedEngagementState {
  counts: Record<string, FeedEngagementCounts>;
  likedFeedIds: Set<string>;
  dislikedFeedIds: Set<string>;
  savedFeedIds: Set<string>;
  reportedFeedIds: Set<string>;
}

const COUNTS_KEY = 'lokasathi-feed-counts';
const LIKED_KEY = 'lokasathi-liked-feeds';
const DISLIKED_KEY = 'lokasathi-disliked-feeds';
const REPORTED_KEY = 'lokasathi-reported-feeds';

const defaultCounts: FeedEngagementCounts = {
  likeCount: 0,
  dislikeCount: 0,
  shareCount: 0,
  saveCount: 0,
  reportCount: 0,
  viewCount: 0,
};

function readCounts(): Record<string, FeedEngagementCounts> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(COUNTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<FeedEngagementCounts>>;
    const result: Record<string, FeedEngagementCounts> = {};
    for (const [id, c] of Object.entries(parsed)) {
      result[id] = { ...defaultCounts, ...c };
    }
    return result;
  } catch {
    return {};
  }
}

function writeCounts(counts: Record<string, FeedEngagementCounts>) {
  try {
    localStorage.setItem(COUNTS_KEY, JSON.stringify(counts));
  } catch {
    // ignore
  }
}

function readSet(key: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function writeSet(key: string, ids: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore
  }
}

function getCountsFor(
  counts: Record<string, FeedEngagementCounts>,
  feedId: string
): FeedEngagementCounts {
  return counts[feedId] ?? { ...defaultCounts };
}

function setCountsFor(
  counts: Record<string, FeedEngagementCounts>,
  feedId: string,
  updates: Partial<FeedEngagementCounts>
): Record<string, FeedEngagementCounts> {
  const current = getCountsFor(counts, feedId);
  return { ...counts, [feedId]: { ...current, ...updates } };
}

export function useFeedEngagement() {
  const [counts, setCounts] = useState<Record<string, FeedEngagementCounts>>({});
  const [likedFeedIds, setLikedFeedIds] = useState<Set<string>>(new Set());
  const [dislikedFeedIds, setDislikedFeedIds] = useState<Set<string>>(new Set());
  const [savedFeedIds, setSavedFeedIds] = useState<Set<string>>(new Set());
  const [reportedFeedIds, setReportedFeedIds] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  const likedRef = useRef(new Set<string>());
  const dislikedRef = useRef(new Set<string>());
  likedRef.current = likedFeedIds;
  dislikedRef.current = dislikedFeedIds;

  useEffect(() => {
    setCounts(readCounts());
    setLikedFeedIds(readSet(LIKED_KEY));
    setDislikedFeedIds(readSet(DISLIKED_KEY));
    setSavedFeedIds(readSet('lokasathi-saved-feeds'));
    setReportedFeedIds(readSet(REPORTED_KEY));
    setHydrated(true);
  }, []);

  const getCounts = useCallback(
    (feedId: string): FeedEngagementCounts => getCountsFor(counts, feedId),
    [counts]
  );

  const isLiked = useCallback((feedId: string) => likedFeedIds.has(feedId), [likedFeedIds]);
  const isDisliked = useCallback((feedId: string) => dislikedFeedIds.has(feedId), [dislikedFeedIds]);
  const isSaved = useCallback((feedId: string) => savedFeedIds.has(feedId), [savedFeedIds]);
  const isReported = useCallback((feedId: string) => reportedFeedIds.has(feedId), [reportedFeedIds]);

  const toggleLike = useCallback((feedId: string) => {
    setLikedFeedIds((prevLiked) => {
      const nextLiked = new Set(prevLiked);
      const wasLiked = nextLiked.has(feedId);
      if (wasLiked) {
        nextLiked.delete(feedId);
      } else {
        nextLiked.add(feedId);
      }
      writeSet(LIKED_KEY, nextLiked);

      setCounts((prevCounts) => {
        const c = getCountsFor(prevCounts, feedId);
        const wasDisliked = dislikedRef.current.has(feedId);
        let next = c;
        if (wasLiked) {
          next = { ...next, likeCount: Math.max(0, next.likeCount - 1) };
        } else {
          next = { ...next, likeCount: next.likeCount + 1 };
          if (wasDisliked) {
            next = { ...next, dislikeCount: Math.max(0, next.dislikeCount - 1) };
          }
        }
        const result = setCountsFor(prevCounts, feedId, next);
        writeCounts(result);
        return result;
      });

      if (!wasLiked) {
        setDislikedFeedIds((prevDisliked) => {
          if (!prevDisliked.has(feedId)) return prevDisliked;
          const nextDisliked = new Set(prevDisliked);
          nextDisliked.delete(feedId);
          writeSet(DISLIKED_KEY, nextDisliked);
          dislikedRef.current = nextDisliked;
          return nextDisliked;
        });
      }

      return nextLiked;
    });
  }, []);

  const toggleDislike = useCallback((feedId: string) => {
    setDislikedFeedIds((prevDisliked) => {
      const nextDisliked = new Set(prevDisliked);
      const wasDisliked = nextDisliked.has(feedId);
      if (wasDisliked) {
        nextDisliked.delete(feedId);
      } else {
        nextDisliked.add(feedId);
      }
      writeSet(DISLIKED_KEY, nextDisliked);
      dislikedRef.current = nextDisliked;

      setCounts((prevCounts) => {
        const c = getCountsFor(prevCounts, feedId);
        const wasLiked = likedRef.current.has(feedId);
        let next = c;
        if (wasDisliked) {
          next = { ...next, dislikeCount: Math.max(0, next.dislikeCount - 1) };
        } else {
          next = { ...next, dislikeCount: next.dislikeCount + 1 };
          if (wasLiked) {
            next = { ...next, likeCount: Math.max(0, next.likeCount - 1) };
          }
        }
        const result = setCountsFor(prevCounts, feedId, next);
        writeCounts(result);
        return result;
      });

      if (!wasDisliked) {
        setLikedFeedIds((prevLiked) => {
          if (!prevLiked.has(feedId)) return prevLiked;
          const nextLiked = new Set(prevLiked);
          nextLiked.delete(feedId);
          writeSet(LIKED_KEY, nextLiked);
          likedRef.current = nextLiked;
          return nextLiked;
        });
      }

      return nextDisliked;
    });
  }, []);

  const toggleSave = useCallback((feedId: string) => {
    setSavedFeedIds((prev) => {
      const next = new Set(prev);
      const wasSaved = next.has(feedId);
      if (wasSaved) {
        next.delete(feedId);
      } else {
        next.add(feedId);
      }
      writeSet('lokasathi-saved-feeds', next);

      setCounts((prevCounts) => {
        const c = getCountsFor(prevCounts, feedId);
        const updated = wasSaved
          ? { ...c, saveCount: Math.max(0, c.saveCount - 1) }
          : { ...c, saveCount: c.saveCount + 1 };
        const result = setCountsFor(prevCounts, feedId, updated);
        writeCounts(result);
        return result;
      });

      return next;
    });
  }, []);

  const incrementShare = useCallback((feedId: string) => {
    setCounts((prevCounts) => {
      const c = getCountsFor(prevCounts, feedId);
      const result = setCountsFor(prevCounts, feedId, { ...c, shareCount: c.shareCount + 1 });
      writeCounts(result);
      return result;
    });
  }, []);

  const incrementView = useCallback((feedId: string) => {
    setCounts((prevCounts) => {
      const c = getCountsFor(prevCounts, feedId);
      const result = setCountsFor(prevCounts, feedId, { ...c, viewCount: c.viewCount + 1 });
      writeCounts(result);
      return result;
    });
  }, []);

  const incrementReport = useCallback((feedId: string) => {
    setReportedFeedIds((prev) => {
      if (prev.has(feedId)) return prev;
      const next = new Set(prev);
      next.add(feedId);
      writeSet(REPORTED_KEY, next);

      setCounts((prevCounts) => {
        const c = getCountsFor(prevCounts, feedId);
        const result = setCountsFor(prevCounts, feedId, { ...c, reportCount: c.reportCount + 1 });
        writeCounts(result);
        return result;
      });

      return next;
    });
  }, []);

  return {
    counts,
    likedFeedIds,
    dislikedFeedIds,
    savedFeedIds,
    reportedFeedIds,
    hydrated,
    getEngagementCounts: getCounts,
    isLiked,
    isDisliked,
    isSaved,
    isReported,
    toggleLike,
    toggleDislike,
    toggleSave,
    incrementShare,
    incrementReport,
    incrementView,
  };
}
