'use client';

import { ServiceHero } from '@/components/shared/service-hero';
import { CommunityEventsContent } from '@/components/home/community-events-content';

export default function CommunityEventsPage() {
  return (
    <>
      <ServiceHero
        title="Community Events"
        teluguTitle="సంఘ కార్యక్రమాలు"
        description="Find upcoming community events, workshops, drives, and activities near you."
      />
      <CommunityEventsContent />
    </>
  );
}
