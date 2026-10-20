'use client';

import { useEffect, useState, useCallback } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export interface HomeFeature {
  id: string;
  feature_key: string;
  section: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  href: string;
  action_label: string;
  image_url: string | null;
  sort_order: number;
  visible: boolean;
  metadata: Record<string, unknown>;
}

interface RawFeatureRow {
  id: string;
  feature_key: string;
  section: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  href: string;
  action_label: string;
  image_url: string | null;
  sort_order: number;
  visible: boolean;
  metadata: Record<string, unknown> | null;
}

const FALLBACK_SECTIONS: HomeFeature[] = [
  { id: 'f-wh', feature_key: 'whats-happening', section: 'section', title: "What's Happening", subtitle: 'Latest updates and opportunities', icon: 'Sparkles', color: 'blue', href: '', action_label: '', image_url: null, sort_order: 1, visible: true, metadata: { limit: 6 } },
  { id: 'f-nb', feature_key: 'nearby-you', section: 'section', title: 'Nearby You', subtitle: 'Educational institutions near you', icon: 'Building2', color: 'cyan', href: '', action_label: '', image_url: null, sort_order: 2, visible: true, metadata: { limit: 4 } },
  { id: 'f-fy', feature_key: 'for-you', section: 'section', title: 'For You', subtitle: 'Updates based on your interests', icon: 'HeartPulse', color: 'rose', href: '', action_label: '', image_url: null, sort_order: 3, visible: true, metadata: { limit: 6 } },
  { id: 'f-op', feature_key: 'opportunities-near', section: 'section', title: 'Opportunities Near You', subtitle: '', icon: 'Briefcase', color: 'green', href: '', action_label: '', image_url: null, sort_order: 4, visible: true, metadata: { limit: 4 } },
  { id: 'f-vct', feature_key: 'volunteer-cta', section: 'section', title: 'Volunteer', subtitle: '', icon: 'HandHeart', color: 'amber', href: '/volunteer', action_label: 'Get Involved', image_url: null, sort_order: 5, visible: true, metadata: {} },
];

export function useHomeFeatures() {
  const [features, setFeatures] = useState<HomeFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeatures = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data, error: queryError } = await supabase
        .from('home_features')
        .select('id, feature_key, section, title, subtitle, icon, color, href, action_label, image_url, sort_order, visible, metadata')
        .eq('visible', true)
        .order('sort_order', { ascending: true });

      if (queryError) throw queryError;
      const rows: HomeFeature[] = (data as RawFeatureRow[] | null)?.map((r) => ({
        ...r,
        metadata: r.metadata ?? {},
      })) ?? [];
      setFeatures(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load home features');
      setFeatures(FALLBACK_SECTIONS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  const getBySection = useCallback(
    (section: string): HomeFeature[] => features.filter((f) => f.section === section),
    [features]
  );

  const getByKey = useCallback(
    (key: string): HomeFeature | undefined => features.find((f) => f.feature_key === key),
    [features]
  );

  return { features, loading, error, refetch: fetchFeatures, getBySection, getByKey };
}
