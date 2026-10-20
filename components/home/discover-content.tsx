'use client';

import { useState } from 'react';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { SearchFilter, FilterChips, useFilteredSearch } from '@/components/shared/search-filter';
import { EmptyState } from '@/components/layout/empty-state';
import { FeedCard } from '@/components/home/feed-card';
import { getFeedItems, getNearbyItems, getOpportunities, getOrganizations } from '@/lib/home-data';
import { Search } from 'lucide-react';

const categoryFilters = [
  { label: 'All', value: 'all' },
  { label: 'Government', value: 'government-update' },
  { label: 'Scholarships', value: 'scholarship' },
  { label: 'Jobs', value: 'job' },
  { label: 'Blood', value: 'blood-request' },
  { label: 'Legal', value: 'legal-info' },
  { label: 'Health', value: 'health-resource' },
  { label: 'Events', value: 'community-event' },
  { label: 'Annadanam', value: 'annadanam' },
];

const sectionNavItems = [
  { label: 'Nearby', teluguLabel: 'సమీపం', href: '#nearby' },
  { label: 'Trending', teluguLabel: 'ట్రెండింగ్', href: '#trending' },
  { label: 'Opportunities', teluguLabel: 'అవకాశాలు', href: '#opportunities' },
  { label: 'Organizations', teluguLabel: 'సంస్థలు', href: '#organizations' },
  { label: 'New', teluguLabel: 'కొత్త', href: '#new' },
];

export function DiscoverContent() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const allFeed = getFeedItems();
  const nearby = getNearbyItems();
  const opportunities = getOpportunities();
  const orgs = getOrganizations();

  const filteredFeed = useFilteredSearch(allFeed, query, (item) => [
    item.title,
    item.description,
    item.categoryLabel,
    item.location ?? '',
  ]).filter((item) => category === 'all' || item.category === category);

  return (
    <>
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SearchFilter placeholder="Search across all services, schemes, events..." onSearch={setQuery} />
        <FilterChips
          options={categoryFilters}
          activeValue={category}
          onChange={setCategory}
          className="mt-3"
        />
      </div>

      <PageSection
        title="Trending"
        teluguTitle="ట్రెండింగ్"
        subtitle="Most viewed resources and updates right now"
        id="trending"
      >
        {filteredFeed.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFeed.slice(0, 9).map((item) => (
              <FeedCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No results found"
            description="Try a different search term or category filter."
          />
        )}
      </PageSection>

      <PageSection
        title="Nearby"
        teluguTitle="సమీపం"
        subtitle="Help, events, and resources near Visakhapatnam"
        id="nearby"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nearby.map((item) => (
            <ResourceCard
              key={item.id}
              title={item.title}
              description={item.description}
              href={item.actionHref}
              badge={item.category}
              trustBadgeType={item.trustBadge}
              meta={[
                { icon: 'location', text: item.location },
                { icon: 'date', text: item.distance },
              ]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Opportunities"
        teluguTitle="అవకాశాలు"
        subtitle="Scholarships, jobs, and volunteer roles"
        id="opportunities"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {opportunities.slice(0, 8).map((item) => (
            <ResourceCard
              key={item.id}
              title={item.title}
              description={item.provider}
              href={item.actionHref}
              badge={item.category}
              trustBadgeType={item.trustBadge}
              meta={[{ icon: 'location', text: item.location }]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Organizations"
        teluguTitle="సంస్థలు"
        subtitle="NGOs, trusts, hospitals, and community groups"
        id="organizations"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {orgs.map((org) => (
            <ResourceCard
              key={org.id}
              title={org.name}
              teluguTitle={org.teluguName}
              description={org.description}
              href={org.actionHref}
              badge={org.category}
              trustBadgeType={org.trustBadge}
              meta={[{ icon: 'location', text: org.location }]}
            />
          ))}
        </div>
      </PageSection>
    </>
  );
}
