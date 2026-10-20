'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { FilterChips } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { communityDrives } from '@/lib/service-data';
import { Search } from 'lucide-react';

const driveTypeFilters = [
  { label: 'All', value: 'all' },
  { label: 'Blood Drives', value: 'blood-drive' },
  { label: 'Food Drives', value: 'food-drive' },
  { label: 'Clothing/Essentials', value: 'clothing-drive' },
  { label: 'Service Drives', value: 'service-drive' },
];

const typeLabels: Record<string, string> = {
  'blood-drive': 'Blood Drive',
  'food-drive': 'Food Drive',
  'clothing-drive': 'Clothing Drive',
  'service-drive': 'Service Drive',
};

export function CommunityDrivesContent() {
  const [type, setType] = useState('all');

  const filtered = communityDrives.filter((d) => type === 'all' || d.type === type);

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <FilterChips options={driveTypeFilters} activeValue={type} onChange={setType} />
      </div>

      <PageSection
        title="Active Community Drives"
        teluguTitle="క్రియాశీల సంఘ డ్రైవ్‌లు"
        subtitle="Join or contribute to ongoing community drives"
      >
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((drive) => (
              <DetailCard
                key={drive.id}
                title={drive.title}
                teluguTitle={drive.teluguTitle}
                description={drive.description}
                badge={typeLabels[drive.type] ?? drive.type}
                trustBadgeType={drive.trustBadge}
                date={drive.date}
                time={drive.time}
                location={drive.location}
                href="/community/drives"
                actionLabel="Participate"
                meta={[
                  { label: 'Organizer', value: drive.organizer },
                  { label: 'Participants', value: `${drive.participantsRegistered}/${drive.maxParticipants ?? '?'} registered` },
                  ...(drive.itemsNeeded ? [{ label: 'Items Needed', value: drive.itemsNeeded.join(', ') }] : []),
                ]}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No drives found"
            description="Try a different filter."
          />
        )}
      </PageSection>
    </>
  );
}
