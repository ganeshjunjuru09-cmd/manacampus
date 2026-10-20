import { MapPin, Building2, GraduationCap, Wallet, CalendarClock } from 'lucide-react';
import { FeedCardLayout } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function JobFeedCard({ post }: { post: FeedPost }) {
  const job = post.job;

  return (
    <FeedCardLayout
      post={post}
      actionVariant="secondary"
      detailsNode={
        job ? (
          <div className="grid grid-cols-1 gap-2 rounded-lg border border-secondary/15 bg-secondary/[0.04] p-3 sm:grid-cols-2">
            {job.organization && (
              <div className="flex items-center gap-2 text-xs">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-secondary" />
                <span className="text-muted-foreground">Organization:</span>
                <span className="font-medium text-foreground">{job.organization}</span>
              </div>
            )}
            {post.location && (
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary" />
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium text-foreground">{post.location}</span>
              </div>
            )}
            {job.qualification && (
              <div className="flex items-start gap-2 text-xs">
                <GraduationCap className="h-3.5 w-3.5 shrink-0 text-secondary" />
                <span className="text-muted-foreground">Qualification:</span>
                <span className="font-medium text-foreground">{job.qualification}</span>
              </div>
            )}
            {job.salary && (
              <div className="flex items-center gap-2 text-xs">
                <Wallet className="h-3.5 w-3.5 shrink-0 text-success" />
                <span className="text-muted-foreground">Salary:</span>
                <span className="font-medium text-foreground">{job.salary}</span>
              </div>
            )}
            {job.lastDate && (
              <div className="flex items-center gap-2 text-xs">
                <CalendarClock className="h-3.5 w-3.5 shrink-0 text-warning" />
                <span className="text-muted-foreground">Last Date:</span>
                <span className="font-medium text-foreground">{job.lastDate}</span>
              </div>
            )}
          </div>
        ) : undefined
      }
    />
  );
}
