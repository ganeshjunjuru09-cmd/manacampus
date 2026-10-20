'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { institutions } from '@/lib/student-data';
import {
  apUniversities,
  institutionProfiles,
  institutionTypeLabels,
  type InstitutionProfile,
} from '@/lib/education-data';

export default function InstitutesPage() {
  const [activeTab, setActiveTab] = useState('universities');

  const types: InstitutionProfile['type'][] = [
    'engineering',
    'degree',
    'medical',
    'law',
    'pharmacy',
    'polytechnic',
  ];

  const tabs: SwipeTab[] = [
    { id: 'universities', label: 'Universities' },
    ...types.map((t) => ({ id: t, label: institutionTypeLabels[t] })),
    { id: 'other', label: 'Other' },
  ];

  return (
    <>
      <PageHeader
        title="Institutes"
        teluguTitle="సంస్థలు"
        description="Universities, colleges, and educational institutions across Andhra Pradesh."
      />
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          {/* Universities */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {apUniversities.map((uni) => (
              <ResourceCard
                key={uni.id}
                title={uni.name}
                teluguTitle={uni.teluguName}
                description={uni.description}
                href={uni.website}
                badge={uni.recognition[0]}
                meta={[
                  { icon: 'location', text: uni.location },
                  { icon: 'date', text: `Est. ${uni.established}` },
                ]}
                actionLabel="Visit Website"
              />
            ))}
          </div>
          {/* Each institution type */}
          {types.map((type) => {
            const items = institutionProfiles.filter((i) => i.type === type);
            return (
              <div key={type} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((inst) => (
                  <ResourceCard
                    key={inst.id}
                    title={inst.name}
                    teluguTitle={inst.teluguName}
                    description={inst.description}
                    href={`/student/colleges/${inst.id}`}
                    badge={institutionTypeLabels[inst.type]}
                    trustBadgeType={inst.trustBadge}
                    meta={[
                      { icon: 'location', text: inst.location },
                      ...(inst.distanceKm !== undefined
                        ? [{ icon: 'location' as const, text: `${inst.distanceKm} km` }]
                        : []),
                    ]}
                    actionLabel="View Profile"
                  />
                ))}
                {items.length === 0 && (
                  <p className="py-12 text-center text-sm text-muted-foreground col-span-full">
                    No {institutionTypeLabels[type].toLowerCase()} institutions found.
                  </p>
                )}
              </div>
            );
          })}
          {/* Other institutions */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {institutions.map((inst) => (
              <ResourceCard
                key={inst.id}
                title={inst.name}
                teluguTitle={inst.teluguName}
                description={inst.description}
                href={`/student/institutions/${inst.id}`}
                badge={inst.category}
                trustBadgeType={inst.trustBadge}
                meta={[
                  { icon: 'location', text: inst.location },
                  { icon: 'phone', text: inst.contact },
                ]}
                actionLabel="View Profile"
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
