'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export interface HomeSectionPref {
  id: string;
  label: string;
  visible: boolean;
  subtitle?: string;
  icon?: string;
  color?: string;
  href?: string;
  actionLabel?: string;
  sortOrder?: number;
}

const STORAGE_KEY = 'lokasathi-home-sections';

const FALLBACK_SECTIONS: HomeSectionPref[] = [
  { id: 'whats-happening', label: "What's Happening", visible: true, subtitle: 'Latest updates and opportunities' },
  { id: 'nearby-you', label: 'Nearby You', visible: true, subtitle: 'Educational institutions near you' },
  { id: 'for-you', label: 'For You', visible: true, subtitle: 'Updates based on your interests' },
  { id: 'opportunities-near', label: 'Opportunities Near You', visible: true },
  { id: 'volunteer-cta', label: 'Volunteer CTA', visible: true },
];

const LOCKED_SECTIONS = ['feature-cards', 'counselling', 'profile-completion'];

function mergeWithLocalPrefs(dbSections: HomeSectionPref[]): HomeSectionPref[] {
  let localOrder: string[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as HomeSectionPref[];
      if (Array.isArray(parsed)) {
        localOrder = parsed.map((p) => p.id);
      }
    }
  } catch {
    // ignore
  }

  if (localOrder.length === 0) {
    return dbSections;
  }

  const ordered: HomeSectionPref[] = [];
  for (const id of localOrder) {
    const found = dbSections.find((s) => s.id === id);
    if (found) ordered.push(found);
  }
  for (const s of dbSections) {
    if (!ordered.some((o) => o.id === s.id)) ordered.push(s);
  }
  return ordered;
}

export function useHomeSections() {
  const [sections, setSections] = useState<HomeSectionPref[]>(FALLBACK_SECTIONS);
  const [loaded, setLoaded] = useState(false);
  const [dbSections, setDbSections] = useState<HomeSectionPref[]>(FALLBACK_SECTIONS);

  useEffect(() => {
    let cancelled = false;
    const supabase = getSupabaseBrowserClient();
    supabase
      .from('home_features')
      .select('feature_key, title, subtitle, icon, color, href, action_label, sort_order, visible')
      .eq('section', 'section')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error || !data || data.length === 0) {
          setDbSections(FALLBACK_SECTIONS);
          setSections(mergeWithLocalPrefs(FALLBACK_SECTIONS));
        } else {
          const mapped: HomeSectionPref[] = (data as Array<{
            feature_key: string;
            title: string;
            subtitle: string | null;
            icon: string | null;
            color: string | null;
            href: string | null;
            action_label: string | null;
            sort_order: number;
            visible: boolean;
          }>).map((r) => ({
            id: r.feature_key,
            label: r.title,
            visible: r.visible,
            subtitle: r.subtitle ?? undefined,
            icon: r.icon ?? undefined,
            color: r.color ?? undefined,
            href: r.href ?? undefined,
            actionLabel: r.action_label ?? undefined,
            sortOrder: r.sort_order,
          }));
          setDbSections(mapped);
          setSections(mergeWithLocalPrefs(mapped));
        }
        setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback((next: HomeSectionPref[]) => {
    setSections(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const toggleVisible = useCallback(
    (id: string) => {
      persist(
        sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s))
      );
    },
    [sections, persist]
  );

  const moveUp = useCallback(
    (id: string) => {
      const idx = sections.findIndex((s) => s.id === id);
      if (idx <= 0) return;
      const next = [...sections];
      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
      persist(next);
    },
    [sections, persist]
  );

  const moveDown = useCallback(
    (id: string) => {
      const idx = sections.findIndex((s) => s.id === id);
      if (idx === -1 || idx >= sections.length - 1) return;
      const next = [...sections];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      persist(next);
    },
    [sections, persist]
  );

  const reset = useCallback(() => {
    persist(dbSections);
  }, [dbSections, persist]);

  const isVisible = useCallback(
    (id: string) => {
      const s = sections.find((sec) => sec.id === id);
      return s ? s.visible : true;
    },
    [sections]
  );

  return {
    sections,
    loaded,
    toggleVisible,
    moveUp,
    moveDown,
    reset,
    isVisible,
  };
}

export { LOCKED_SECTIONS };
