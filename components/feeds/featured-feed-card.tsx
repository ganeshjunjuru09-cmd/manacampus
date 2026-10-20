import { FeedCardLayout, FeedCardImage } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function FeaturedFeedCard({ post }: { post: FeedPost }) {
  return (
    <FeedCardLayout
      post={post}
      imageNode={
        post.image ? <FeedCardImage src={post.image} alt={post.title} /> : undefined
      }
      detailsNode={
        post.government ? (
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-primary/5 px-2.5 py-1 text-2xs font-medium text-primary">
              {post.government.department}
            </span>
            {post.government.effectiveDate && (
              <span className="rounded-md bg-success/5 px-2.5 py-1 text-2xs font-medium text-success">
                Effective: {post.government.effectiveDate}
              </span>
            )}
          </div>
        ) : undefined
      }
    />
  );
}
