import { getSupabase } from '@/supabase';

export interface FeedPost {
  id: string;
  title: string | null;
  content: string | null;
  category: string | null;
  image_url: string | null;
  location: string | null;
  created_at: string | null;
  author_id: string | null;
  like_count: number | null;
  comment_count: number | null;
  blood_group?: string | null;
  units_needed?: number | null;
  urgency?: string | null;
  hospital?: string | null;
  status?: string | null;
}

const CATEGORY_LABELS: Record<string, string> = {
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

export function categoryLabel(category: string | null): string {
  if (!category) return 'Update';
  return CATEGORY_LABELS[category] ?? category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function timeAgo(iso: string | null): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const secs = Math.max(1, Math.floor((Date.now() - then) / 1000));
  if (secs < 60) return 'just now';
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

export async function fetchFeeds(): Promise<FeedPost[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) throw error;
  return (data ?? []) as FeedPost[];
}
