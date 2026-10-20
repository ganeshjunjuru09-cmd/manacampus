import { Megaphone, AlertTriangle, CalendarClock, Info } from 'lucide-react';
import { FeedCardLayout } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';
import { cn } from '@/lib/utils';

const alertConfig = {
  announcement: { icon: Megaphone, iconBg: 'bg-primary/10 text-primary', label: 'Announcement' },
  deadline: { icon: CalendarClock, iconBg: 'bg-warning/10 text-warning', label: 'Deadline Alert' },
  emergency: { icon: AlertTriangle, iconBg: 'bg-destructive/10 text-destructive', label: 'Emergency Alert' },
  platform: { icon: Info, iconBg: 'bg-secondary/10 text-secondary', label: 'Platform Update' },
} as const;

export function AnnouncementFeedCard({ post }: { post: FeedPost }) {
  const alertType = post.announcement?.alertType || 'announcement';
  const config = alertConfig[alertType];
  const AlertIcon = config.icon;

  return (
    <FeedCardLayout
      post={post}
      categoryLabel={config.label}
      detailsNode={
        <div className="flex items-start gap-3">
          <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', config.iconBg)}>
            <AlertIcon className="h-4 w-4" />
          </span>
        </div>
      }
    />
  );
}
