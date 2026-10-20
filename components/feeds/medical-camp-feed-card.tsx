import { MapPin, Calendar, Clock, Stethoscope } from 'lucide-react';
import { FeedCardLayout, FeedCardImage } from '@/components/feeds/feed-card-layout';
import type { FeedPost } from '@/lib/feeds-data';

export function MedicalCampFeedCard({ post }: { post: FeedPost }) {
  const camp = post.medicalCamp;

  return (
    <FeedCardLayout
      post={post}
      actionVariant="success"
      imageNode={
        post.image ? <FeedCardImage src={post.image} alt={post.title} /> : undefined
      }
      detailsNode={
        camp ? (
          <div className="grid grid-cols-1 gap-2 rounded-lg border border-success/15 bg-success/[0.04] p-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-xs">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-success" />
              <span className="text-muted-foreground">Date:</span>
              <span className="font-medium text-foreground">{camp.date}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Clock className="h-3.5 w-3.5 shrink-0 text-success" />
              <span className="text-muted-foreground">Time:</span>
              <span className="font-medium text-foreground">{camp.time}</span>
            </div>
            {camp.services.length > 0 && (
              <div className="flex items-start gap-2 text-xs sm:col-span-2">
                <Stethoscope className="h-3.5 w-3.5 shrink-0 text-success" />
                <span className="text-muted-foreground">Services:</span>
                <div className="flex flex-wrap gap-1">
                  {camp.services.map((s) => (
                    <span key={s} className="rounded bg-success/10 px-1.5 py-0.5 text-2xs font-medium text-success">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="flex items-center gap-2 text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-success" />
              <span className="text-muted-foreground">Organizer:</span>
              <span className="font-medium text-foreground">{camp.organizer}</span>
            </div>
          </div>
        ) : undefined
      }
    />
  );
}
