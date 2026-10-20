import { Landmark, CalendarClock } from 'lucide-react';
import { FeedCardLayout } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function GovernmentFeedCard({ post }: { post: FeedPost }) {
  const gov = post.government;

  return (
    <FeedCardLayout
      post={post}
      detailsNode={
        gov ? (
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/5 px-2.5 py-1 text-2xs font-medium text-primary">
              <Landmark className="h-3 w-3" />
              {gov.department}
            </span>
            {gov.effectiveDate && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-success/5 px-2.5 py-1 text-2xs font-medium text-success">
                <CalendarClock className="h-3 w-3" />
                Effective: {gov.effectiveDate}
              </span>
            )}
            {gov.deadline && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-warning/5 px-2.5 py-1 text-2xs font-medium text-warning">
                <CalendarClock className="h-3 w-3" />
                Deadline: {gov.deadline}
              </span>
            )}
          </div>
        ) : undefined
      }
    />
  );
}
