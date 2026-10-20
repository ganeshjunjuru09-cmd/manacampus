import type { FeedPost } from '@/lib/feeds-data';
import { FeaturedFeedCard } from '@/components/feeds/featured-feed-card';
import { StandardFeedCard } from '@/components/feeds/standard-feed-card';
import { JobFeedCard } from '@/components/feeds/job-feed-card';
import { ScholarshipFeedCard } from '@/components/feeds/scholarship-feed-card';
import { BloodRequestFeedCard } from '@/components/feeds/blood-request-feed-card';
import { GovernmentFeedCard } from '@/components/feeds/government-feed-card';
import { MedicalCampFeedCard } from '@/components/feeds/medical-camp-feed-card';
import { CommunityEventFeedCard } from '@/components/feeds/community-event-feed-card';
import { AnnouncementFeedCard } from '@/components/feeds/announcement-feed-card';

interface FeedCardRouterProps {
  post: FeedPost;
}

export function FeedCardRouter({ post }: FeedCardRouterProps) {
  switch (post.cardVariant) {
    case 'featured':
      return <FeaturedFeedCard post={post} />;
    case 'job':
      return <JobFeedCard post={post} />;
    case 'scholarship':
      return <ScholarshipFeedCard post={post} />;
    case 'blood-request':
      return <BloodRequestFeedCard post={post} />;
    case 'government-update':
      return <GovernmentFeedCard post={post} />;
    case 'medical-camp':
      return <MedicalCampFeedCard post={post} />;
    case 'community-event':
      return <CommunityEventFeedCard post={post} />;
    case 'announcement':
      return <AnnouncementFeedCard post={post} />;
    default:
      return <StandardFeedCard post={post} />;
  }
}
