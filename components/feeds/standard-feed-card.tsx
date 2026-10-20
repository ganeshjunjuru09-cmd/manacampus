import { FeedCardLayout, FeedCardImage } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

interface StandardFeedCardProps {
  post: FeedPost;
  className?: string;
}

export function StandardFeedCard({ post, className }: StandardFeedCardProps) {
  return (
    <FeedCardLayout
      post={post}
      className={className}
      imageNode={
        post.thumbnail ? (
          <FeedCardImage src={post.thumbnail} alt={post.title} />
        ) : undefined
      }
    />
  );
}
