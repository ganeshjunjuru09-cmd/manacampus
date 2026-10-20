'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { SearchFilter, FilterChips } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { medicalCamps } from '@/lib/service-data';
import { Search } from 'lucide-react';

const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'General Medicine', value: 'General Medicine' },
  { label: 'Ophthalmology', value: 'Ophthalmology' },
  { label: 'Cardiology', value: 'Cardiology & Endocrinology' },
  { label: 'Pediatrics', value: 'Pediatrics & Gynecology' },
];

const nearbyOptions = [
  { label: 'All Cities', value: 'all' },
  { label: 'Visakhapatnam', value: 'Visakhapatnam' },
];

export function MedicalCampsContent() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('all');
  const [city, setCity] = useState('all');

  const filtered = medicalCamps
    .filter((camp) => specialty === 'all' || camp.specialty === specialty)
    .filter((camp) => city === 'all' || camp.city === city)
    .filter((camp) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        camp.title.toLowerCase().includes(q) ||
        camp.description.toLowerCase().includes(q) ||
        camp.location.toLowerCase().includes(q) ||
        camp.specialty.toLowerCase().includes(q)
      );
    });

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SearchFilter
          placeholder="Search camps by name, specialty, or location..."
          onSearch={setQuery}
        />
        <div className="mt-3 flex flex-wrap gap-3">
          <FilterChips
            options={filterOptions}
            activeValue={specialty}
            onChange={setSpecialty}
          />
          <FilterChips
            options={nearbyOptions}
            activeValue={city}
            onChange={setCity}
          />
        </div>
      </div>

      <PageSection
        title="Upcoming Medical Camps"
        teluguTitle="రాబోయే వైద్య శిబిరాలు"
        subtitle="Free health camps across Andhra Pradesh"
      >
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((camp) => (
              <DetailCard
                key={camp.id}
                title={camp.title}
                teluguTitle={camp.teluguTitle}
                description={camp.description}
                badge={camp.specialty}
                trustBadgeType={camp.trustBadge}
                date={camp.date}
                time={camp.time}
                location={camp.location}
                href="/services/medical-camps"
                actionLabel={camp.registrationOpen ? 'Register' : 'View Details'}
                meta={[
                  { label: 'Organizer', value: camp.organizer },
                  { label: 'Checkups', value: camp.freeCheckups.join(', ') },
                  { label: 'Capacity', value: `${camp.participantsRegistered}/${camp.maxParticipants ?? '?'} registered` },
                ]}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No medical camps found"
            description="Try a different search term or filter."
          />
        )}
      </PageSection>
    </>
  );
}
