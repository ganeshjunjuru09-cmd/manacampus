import { CheckCircle2, IndianRupee, CalendarClock } from 'lucide-react';
import { FeedCardLayout } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function ScholarshipFeedCard({ post }: { post: FeedPost }) {
  const sch = post.scholarship;

  return (
    <FeedCardLayout
      post={post}
      actionVariant="primary"
      detailsNode={
        sch ? (
          <div className="grid grid-cols-1 gap-2 rounded-lg border border-primary/15 bg-primary/[0.04] p-3 sm:grid-cols-2">
            <div className="flex items-start gap-2 text-xs">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
              <span className="text-muted-foreground">Eligibility:</span>
              <span className="font-medium text-foreground">{sch.eligibility}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <IndianRupee className="h-3.5 w-3.5 shrink-0 text-success" />
              <span className="text-muted-foreground">Amount:</span>
              <span className="font-medium text-foreground">{sch.amount}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <CalendarClock className="h-3.5 w-3.5 shrink-0 text-warning" />
              <span className="text-muted-foreground">Last Date:</span>
              <span className="font-medium text-foreground">{sch.lastDate}</span>
            </div>
          </div>
        ) : undefined
      }
    />
  );
}
