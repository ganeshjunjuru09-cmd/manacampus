import type { FeedPost } from '@/lib/feeds-data';

export function getFeedUrl(feedId: string): string {
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/feeds/${feedId}`;
  }
  return `/feeds/${feedId}`;
}

export interface ShareContent {
  text: string;
  title: string;
  url: string;
  image?: string;
}

export function buildShareContent(post: FeedPost): ShareContent {
  const url = getFeedUrl(post.feedId);
  const title = post.title;
  const summary = post.description.length > 150
    ? post.description.slice(0, 147) + '...'
    : post.description;
  const text = `ManaCampus Update\n\n${title}\n\n${summary}\n\n${url}`;
  return {
    text,
    title,
    url,
    image: post.image || post.thumbnail,
  };
}

export function buildWhatsAppText(post: FeedPost): string {
  const url = getFeedUrl(post.feedId);
  const summary = post.description.length > 150
    ? post.description.slice(0, 147) + '...'
    : post.description;
  return `ManaCampus Update\n\n${post.title}\n\n${summary}\n\n${url}`;
}
