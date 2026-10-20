'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'lokasathi-saved-feeds';

function readSaved(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(arr);
  } catch {
    return new Set();
  }
}

function writeSaved(ids: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore
  }
}

export function useSavedFeeds() {
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSavedIds(readSaved());
    setHydrated(true);
  }, []);

  const isSaved = useCallback(
    (feedId: string) => savedIds.has(feedId),
    [savedIds]
  );

  const toggleSave = useCallback((feedId: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(feedId)) {
        next.delete(feedId);
      } else {
        next.add(feedId);
      }
      writeSaved(next);
      return next;
    });
  }, []);

  return { savedIds, isSaved, toggleSave, hydrated };
}
