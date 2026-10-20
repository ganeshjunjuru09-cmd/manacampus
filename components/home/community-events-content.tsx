'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { SearchFilter, FilterChips } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { communityEvents } from '@/lib/mock-data';
import { Search } from 'lucide-react';

const categoryFilters = [
  { label: 'All', value: 'all' },
  { label: 'Annadanam', value: 'annadanam' },
  { label: 'Cleanup Drive', value: 'cleanup-drive' },
  { label: 'Blood Camp', value: 'blood-camp' },
  { label: 'Workshop', value: 'workshop' },
  { label: 'Awareness', value: 'awareness' },
  { label: 'Volunteer', value: 'volunteer' },
];

const nearbyOptions = [
  { label: 'All Cities', value: 'all' },
  { label: 'Visakhapatnam', value: 'Visakhapatnam' },
];

export function CommunityEventsContent() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('all');

  const filtered = communityEvents
    .filter((e) => category === 'all' || e.type === category)
    .filter((e) => city === 'all' || e.city === city)
    .filter((e) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.organizer.toLowerCase().includes(q)
      );
    });

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SearchFilter
          placeholder="Search events by name, location, or organizer..."
          onSearch={setQuery}
        />
        <div className="mt-3 flex flex-wrap gap-3">
          <FilterChips
            options={categoryFilters}
            activeValue={category}
            onChange={setCategory}
          />
          <FilterChips
            options={nearbyOptions}
            activeValue={city}
            onChange={setCity}
          />
        </div>
      </div>

      <PageSection
        title="Upcoming Events"
        teluguTitle="రాబోయే కార్యక్రమాలు"
        subtitle="Community events near you"
      >
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((evt) => (
              <DetailCard
                key={evt.id}
                title={evt.title}
                teluguTitle={evt.teluguTitle}
                description={evt.description}
                badge={evt.type.replace('-', ' ')}
                trustBadgeType={evt.trustBadge}
                date={evt.date}
                time={evt.time}
                location={evt.location}
                href="/community/events"
                actionLabel="Join Event"
                meta={[
                  { label: 'Organizer', value: evt.organizer },
                  { label: 'Participants', value: `${evt.participantsRegistered}/${evt.maxParticipants ?? '?'} registered` },
                ]}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No events found"
            description="Try a different search term or filter."
          />
        )}
      </PageSection>
    </>
  );
}
