import { Calendar, Users } from 'lucide-react';
import { FeedCardLayout, FeedCardImage } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function CommunityEventFeedCard({ post }: { post: FeedPost }) {
  const evt = post.event;

  return (
    <FeedCardLayout
      post={post}
      actionVariant="accent"
      imageNode={
        post.image ? <FeedCardImage src={post.image} alt={post.title} /> : undefined
      }
      detailsNode={
        evt ? (
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/5 px-2.5 py-1 text-2xs font-medium text-accent">
              <Calendar className="h-3 w-3" />
              {evt.date}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/5 px-2.5 py-1 text-2xs font-medium text-accent">
              <Users className="h-3 w-3" />
              {evt.organizer}
            </span>
          </div>
        ) : undefined
      }
    />
  );
}
