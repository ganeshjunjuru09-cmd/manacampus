import { Droplet, Phone, AlertCircle } from 'lucide-react';
import { FeedCardLayout } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';
import { cn } from '@/lib/utils';

const urgencyConfig = {
  critical: {
    label: 'CRITICAL',
    badge: 'bg-destructive text-destructive-foreground',
    pulse: 'animate-pulse',
  },
  urgent: {
    label: 'URGENT',
    badge: 'bg-warning text-warning-foreground',
    pulse: '',
  },
  moderate: {
    label: 'MODERATE',
    badge: 'bg-secondary text-secondary-foreground',
    pulse: '',
  },
} as const;

export function BloodRequestFeedCard({ post }: { post: FeedPost }) {
  const blood = post.blood;
  const urgency = blood ? urgencyConfig[blood.urgency] : urgencyConfig.moderate;

  return (
    <FeedCardLayout
      post={post}
      actionVariant="destructive"
      showCall={true}
      callHref={blood ? `tel:${blood.contactPhone}` : undefined}
      detailsNode={
        blood ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-destructive/10">
                <Droplet className="h-5 w-5 text-destructive" fill="currentColor" />
                <span className="text-xs font-bold text-destructive">{blood.bloodGroup}</span>
              </div>
              <span className={cn('inline-flex items-center gap-1 rounded px-2 py-0.5 text-2xs font-bold', urgency.badge, urgency.pulse)}>
                <AlertCircle className="h-2.5 w-2.5" />
                {urgency.label}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-card p-3 sm:grid-cols-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-2xs text-muted-foreground">Hospital</span>
                <span className="text-xs font-medium text-foreground">{blood.hospital}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xs text-muted-foreground">Units Required</span>
                <span className="text-xs font-medium text-foreground">{blood.unitsRequired} units</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xs text-muted-foreground">Required By</span>
                <span className="text-xs font-medium text-foreground">{blood.requiredDate}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-2xs text-muted-foreground">Contact</span>
                <a href={`tel:${blood.contactPhone}`} className="text-xs font-semibold text-destructive hover:underline">
                  {blood.contactPhone}
                </a>
              </div>
            </div>
          </div>
        ) : undefined
      }
    />
  );
}
