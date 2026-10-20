import { allFeedPosts } from '@/lib/feeds-data';
import { FeedDetailPageClient } from './feed-detail-page';

export function generateStaticParams() {
  return allFeedPosts.map((post) => ({ feedId: post.feedId }));
}

export default function FeedDetailPage() {
  return <FeedDetailPageClient />;
}
