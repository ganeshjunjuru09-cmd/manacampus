'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { SearchFilter, FilterChips } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { organizations } from '@/lib/mock-data';
import { Search } from 'lucide-react';

const categoryFilters = [
  { label: 'All', value: 'all' },
  { label: 'NGOs', value: 'ngo' },
  { label: 'Healthcare', value: 'healthcare' },
  { label: 'Community', value: 'community' },
  { label: 'Animal Welfare', value: 'animal-welfare' },
  { label: 'Annadanam', value: 'annadanam' },
];

const categoryLabels: Record<string, string> = {
  ngo: 'NGO',
  healthcare: 'Healthcare',
  community: 'Community',
  'animal-welfare': 'Animal Welfare',
  annadanam: 'Annadanam',
  education: 'Education',
  'legal-aid': 'Legal Aid',
  government: 'Government',
};

export function OrganizationsContent() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const filtered = organizations
    .filter((org) => category === 'all' || org.category === category)
    .filter((org) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        org.name.toLowerCase().includes(q) ||
        org.description.toLowerCase().includes(q) ||
        org.location.city.toLowerCase().includes(q)
      );
    });

  const verifiedOrgs = organizations.filter((o) => o.verified);

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SearchFilter
          placeholder="Search organizations by name, description, or city..."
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
        title="Verified Organizations"
        teluguTitle="ధృవీకరించబడిన సంస్థలు"
        subtitle="Organizations with verified credentials and trust badges"
        id="verified"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedOrgs.map((org) => (
            <ResourceCard
              key={org.id}
              title={org.name}
              teluguTitle={org.teluguName}
              description={org.description}
              href="/organizations"
              badge={categoryLabels[org.category] ?? org.category}
              trustBadgeType={org.trustBadge}
              meta={[
                { icon: 'location', text: `${org.location.city}, ${org.location.state}` },
                ...(org.memberCount ? [{ icon: 'location' as const, text: `${org.memberCount} members` }] : []),
              ]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="All Organizations"
        teluguTitle="అన్ని సంస్థలు"
        subtitle="Browse all registered organizations"
        id="all"
      >
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((org) => (
              <ResourceCard
                key={org.id}
                title={org.name}
                teluguTitle={org.teluguName}
                description={org.description}
                href="/organizations"
                badge={categoryLabels[org.category] ?? org.category}
                trustBadgeType={org.trustBadge}
                meta={[
                  { icon: 'location', text: `${org.location.city}, ${org.location.state}` },
                  ...(org.contact.phone ? [{ icon: 'phone' as const, text: org.contact.phone }] : []),
                ]}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No organizations found"
            description="Try a different search term or category filter."
          />
        )}
      </PageSection>
    </>
  );
}
