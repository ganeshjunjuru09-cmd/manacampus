'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { SearchFilter, FilterChips } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { animalRescueCases, animalWelfareOrgs } from '@/lib/service-data';
import { Search } from 'lucide-react';

const categoryFilters = [
  { label: 'All', value: 'all' },
  { label: 'Rescue', value: 'rescue' },
  { label: 'Adoption', value: 'adoption' },
  { label: 'Lost & Found', value: 'lost-found' },
];

const statusColors: Record<string, string> = {
  urgent: 'text-error',
  active: 'text-primary',
  resolved: 'text-muted-foreground',
};

export function AnimalWelfareContent() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = animalRescueCases
    .filter((c) => category === 'all' || c.category === category)
    .filter((c) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.animal.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
      );
    });

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SearchFilter
          placeholder="Search by animal type, location, or description..."
          onSearch={setQuery}
        />
        <FilterChips
          options={categoryFilters}
          activeValue={category}
          onChange={setCategory}
          className="mt-3"
        />
      </div>

      <PageSection
        title="Rescue & Adoption Cases"
        teluguTitle="రెస్క్యూ & దత్తత"
        subtitle="Active rescue cases, animals for adoption, and lost & found reports"
      >
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <DetailCard
                key={c.id}
                title={c.title}
                description={c.description}
                badge={c.category.replace('-', ' & ')}
                trustBadgeType={c.trustBadge}
                location={c.location}
                phone={c.contactPhone}
                href="/services/animal-welfare"
                actionLabel="Contact"
                meta={[
                  { label: 'Animal', value: c.animal },
                  { label: 'Status', value: c.status },
                ]}
                className={c.status === 'urgent' ? 'border-error/30' : ''}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No cases found"
            description="Try a different search term or category filter."
          />
        )}
      </PageSection>

      <PageSection
        title="Animal Welfare Organizations"
        teluguTitle="జంతు సంక్షేమ సంస్థలు"
        subtitle="Verified organizations providing rescue, shelter, and veterinary services"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {animalWelfareOrgs.map((org) => (
            <DetailCard
              key={org.id}
              title={org.name}
              description={org.description}
              badge={org.verified ? 'Verified' : 'Community'}
              trustBadgeType={org.trustBadge}
              location={org.location}
              phone={org.contactPhone}
              href={org.website ?? '/organizations'}
              externalLink={!!org.website}
              actionLabel={org.website ? 'Visit Website' : 'View Profile'}
              meta={[
                { label: 'Services', value: org.services.join(', ') },
                { label: 'City', value: org.city },
              ]}
            />
          ))}
        </div>
      </PageSection>
    </>
  );
}
