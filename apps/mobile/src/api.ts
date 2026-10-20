import Constants from 'expo-constants';

const API_BASE_URL =
  Constants.expoConfig?.extra?.apiBaseUrl ??
  'http://localhost:3000';

export interface FeedPost {
  feed_id: string;
  type: string;
  category_label: string;
  title: string;
  description: string;
  location: string;
  date: string;
  image?: string;
  source: string;
  action_href?: string;
  action_label?: string;
  like_count?: number;
  comment_count?: number;
  view_count?: number;
}

export interface FeedsResponse {
  posts: FeedPost[];
}

export async function fetchFeeds(token?: string | null): Promise<FeedPost[]> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE_URL}/api/feeds`, { headers });
  if (!res.ok) {
    throw new Error(`Failed to fetch feeds: ${res.status}`);
  }
  const data: FeedsResponse = await res.json();
  return data.posts;
}

export interface UserProfile {
  user_id: string;
  mobile?: string;
  email?: string;
  full_name?: string;
  role: string;
  photo_url?: string;
  city?: string;
  state?: string;
  preferred_language?: string;
}

export async function fetchProfile(mobile: string, token?: string | null): Promise<UserProfile | null> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE_URL}/api/profile?mobile=${encodeURIComponent(mobile)}`, { headers });
  if (!res.ok) return null;
  const data = await res.json();
  return data.profile ?? null;
}
