// Port of lib/home-data.ts and the data pieces of components/home/home-contents.tsx.
// Derived feed items, recommended/nearby arrays, and home section preferences.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import type { TrustBadgeType } from '@/trust';
import { getSupabase } from '@/supabase';
import {
  governmentServices,
  scholarships,
  jobListings,
  bloodRequests,
  legalResources,
  healthResources,
  communityEvents,
  volunteerOpportunities,
} from '@/data/mock-data';

export type FeedCategory =
  | 'government-update'
  | 'scholarship'
  | 'job'
  | 'blood-request'
  | 'medical-camp'
  | 'legal-info'
  | 'community-event'
  | 'organization-update'
  | 'animal-welfare'
  | 'annadanam'
  | 'health-resource';

export interface FeedItem {
  id: string;
  title: string;
  category: FeedCategory;
  categoryLabel: string;
  description: string;
  trustBadge: TrustBadgeType;
  actionHref: string;
  location?: string;
}

const CATEGORY_LABELS: Record<FeedCategory, string> = {
  'government-update': 'Government',
  scholarship: 'Scholarship',
  job: 'Job',
  'blood-request': 'Blood Request',
  'medical-camp': 'Medical Camp',
  'legal-info': 'Legal',
  'community-event': 'Event',
  'organization-update': 'Organization',
  'animal-welfare': 'Animal Welfare',
  annadanam: 'Annadanam',
  'health-resource': 'Health',
};

export function getFeedItems(): FeedItem[] {
  const items: FeedItem[] = [];

  for (const svc of governmentServices) {
    items.push({
      id: 'gov-' + svc.id,
      title: svc.title,
      category: 'government-update',
      categoryLabel: CATEGORY_LABELS['government-update'],
      description: svc.description,
      trustBadge: svc.trustBadge,
      actionHref: '/government',
    });
  }

  for (const sch of scholarships) {
    items.push({
      id: 'sch-' + sch.id,
      title: sch.name,
      category: 'scholarship',
      categoryLabel: CATEGORY_LABELS.scholarship,
      description: `${sch.amount} · ${sch.provider}`,
      trustBadge: sch.trustBadge,
      actionHref: '/student/scholarships',
    });
  }

  for (const job of jobListings) {
    items.push({
      id: 'job-' + job.id,
      title: job.title,
      category: 'job',
      categoryLabel: CATEGORY_LABELS.job,
      description: `${job.organization} · ${job.type}`,
      trustBadge: job.trustBadge,
      actionHref: '/student/jobs',
      location: job.location,
    });
  }

  for (const blood of bloodRequests) {
    items.push({
      id: 'blood-' + blood.id,
      title: `${blood.bloodGroup} blood needed — ${blood.unitsNeeded} unit(s)`,
      category: 'blood-request',
      categoryLabel: CATEGORY_LABELS['blood-request'],
      description: `${blood.hospital}, ${blood.city}`,
      trustBadge: blood.trustBadge,
      actionHref: '/services/blood-donation',
      location: `${blood.city}, ${blood.district}`,
    });
  }

  for (const legal of legalResources) {
    items.push({
      id: 'legal-' + legal.id,
      title: legal.title,
      category: 'legal-info',
      categoryLabel: CATEGORY_LABELS['legal-info'],
      description: legal.summary,
      trustBadge: legal.trustBadge,
      actionHref: '/legal',
    });
  }

  for (const health of healthResources) {
    items.push({
      id: 'health-' + health.id,
      title: health.title,
      category: 'health-resource',
      categoryLabel: CATEGORY_LABELS['health-resource'],
      description: health.description,
      trustBadge: health.trustBadge,
      actionHref: '/health',
    });
  }

  for (const evt of communityEvents) {
    const isAnnadanam = evt.type === 'annadanam';
    items.push({
      id: 'evt-' + evt.id,
      title: evt.title,
      category: isAnnadanam ? 'annadanam' : 'community-event',
      categoryLabel: isAnnadanam ? CATEGORY_LABELS.annadanam : CATEGORY_LABELS['community-event'],
      description: evt.description,
      trustBadge: evt.trustBadge,
      actionHref: isAnnadanam ? '/services/annadanam' : '/community/events',
      location: `${evt.city}, ${evt.district}`,
    });
  }

  return items;
}

export interface RecommendedItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  provider: string;
  meta: string;
  href: string;
}

export const studentRecommended: RecommendedItem[] = [
  { id: 'rec1', title: 'AP Social Welfare Scholarship', category: 'Scholarship', provider: 'Govt of AP', meta: '₹20,000/yr · Deadline Oct 31', href: '/student/scholarships', icon: 'ribbon' },
  { id: 'rec2', title: 'Community Health Worker (ASHA)', category: 'Job', provider: 'District Health Office', meta: '₹12,000–15,000/mo', href: '/student/jobs', icon: 'briefcase' },
  { id: 'rec3', title: 'B.Tech Admissions — AU', category: 'College', provider: 'Andhra University', meta: '2026–27 Batch', href: '/student/admissions', icon: 'school' },
  { id: 'rec4', title: 'Data Science Internship', category: 'Internship', provider: 'Tech Mahindra', meta: '6 months · Stipend ₹15k', href: '/student/internships', icon: 'briefcase' },
];

export interface NearbyOpportunity {
  id: string;
  title: string;
  category: string;
  location: string;
  distance: string;
  date?: string;
  href: string;
  icon: string;
}

export const studentNearby: NearbyOpportunity[] = [
  { id: 'sn1', title: 'Andhra University — Open Day', category: 'College', location: 'Waltair, Visakhapatnam', distance: '3 km', date: 'Sep 28, 2026', href: '/student/colleges', icon: 'school' },
  { id: 'sn2', title: 'Scholarship Awareness Workshop', category: 'Workshop', location: 'AU Engineering Block', distance: '4 km', date: 'Sep 30, 2026', href: '/student/scholarships', icon: 'ribbon' },
  { id: 'sn3', title: 'Tech Mahindra Campus Drive', category: 'Job Drive', location: 'Rushikonda, Visakhapatnam', distance: '7 km', date: 'Oct 5, 2026', href: '/student/jobs', icon: 'briefcase' },
  { id: 'sn4', title: 'Skill India Training Program', category: 'Training', location: 'MVP Colony, Visakhapatnam', distance: '5 km', date: 'Oct 10, 2026', href: '/student/certificate-courses', icon: 'document-text' },
];

export interface NearbyInstitution {
  id: string;
  name: string;
  type: string;
  location: string;
  distance: string;
  href: string;
  icon: string;
}

export const nearbyInstitutions: NearbyInstitution[] = [
  { id: 'ni-1', name: 'Andhra University', type: 'University', location: 'Waltair, Visakhapatnam', distance: '3 km', href: '/student/colleges', icon: 'school' },
  { id: 'ni-2', name: 'Lankapalli Bullayya College', type: 'Degree College', location: 'MVP Colony, Visakhapatnam', distance: '4 km', href: '/student/colleges', icon: 'business' },
  { id: 'ni-3', name: 'Gayatri Vidya Parishad College of Engineering', type: 'Engineering College', location: 'Madhurawada, Visakhapatnam', distance: '7 km', href: '/student/colleges', icon: 'business' },
  { id: 'ni-4', name: 'Mrs. AVN College', type: 'Degree College', location: 'Visakhapatnam', distance: '5 km', href: '/student/colleges', icon: 'business' },
];

export interface HomeSectionPref {
  id: string;
  label: string;
  visible: boolean;
  subtitle?: string;
}

export const FALLBACK_SECTIONS: HomeSectionPref[] = [
  { id: 'whats-happening', label: "What's Happening", visible: true, subtitle: 'Latest updates and opportunities' },
  { id: 'nearby-you', label: 'Nearby You', visible: true, subtitle: 'Educational institutions near you' },
  { id: 'for-you', label: 'For You', visible: true, subtitle: 'Updates based on your interests' },
  { id: 'opportunities-near', label: 'Opportunities Near You', visible: true },
  { id: 'volunteer-cta', label: 'Volunteer CTA', visible: true },
];

// Mirrors hooks/use-home-sections.ts: visible sections from the home_features
// table, ordered by sort_order, merged with locally stored customization.
export function useHomeSections() {
  const [sections, setSections] = useState<HomeSectionPref[]>(FALLBACK_SECTIONS);
  const [customized, setCustomized] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored && !cancelled) setCustomized(true);
      } catch {
        // ignore
      }
      const supabase = getSupabase();
      const { data, error } = await supabase
        .from('home_features')
        .select('feature_key, title, subtitle, sort_order, visible')
        .eq('section', 'section')
        .order('sort_order', { ascending: true });
      if (cancelled) return;
      if (error || !data || data.length === 0) return;
      const mapped: HomeSectionPref[] = (data as Array<{
        feature_key: string;
        title: string;
        subtitle: string | null;
        sort_order: number;
        visible: boolean;
      }>).map((r) => ({
        id: r.feature_key,
        label: r.title,
        visible: r.visible,
        subtitle: r.subtitle ?? undefined,
      }));
      setSections(mapped);
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleSections = customized
    ? sections.filter((s) => s.visible)
    : FALLBACK_SECTIONS.filter((s) => s.visible);

  return visibleSections;
}

const STORAGE_KEY = 'lokasathi-home-sections';

export const TICKER_ITEMS = [
  { id: 'eamcet', label: 'AP EAMCET Counselling registration started', href: '/students' },
  { id: 'scholarship', label: 'New scholarship announced for students', href: '/students' },
  { id: 'internship', label: 'New internship opportunity available', href: '/opportunities' },
  { id: 'camp', label: 'Blood donation camp this Sunday', href: '/services/blood-donation' },
  { id: 'counselling', label: 'Counselling simulation now available — try it out', href: '/students' },
];

export { studentNearby as nearbyOpportunities };
