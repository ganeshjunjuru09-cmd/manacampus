'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { governmentSchemes } from '@/lib/student-data';

export default function ScholarshipsPerksPage() {
  const [activeTab, setActiveTab] = useState('scholarships');
  const tabs: SwipeTab[] = [
    { id: 'scholarships', label: 'Scholarships' },
    { id: 'perks', label: 'Perks' },
  ];

  const scholarships = governmentSchemes.filter((s) =>
    s.title.toLowerCase().includes('scholarship')
  );
  const perks = governmentSchemes.filter(
    (s) => !s.title.toLowerCase().includes('scholarship')
  );

  return (
    <>
      <PageHeader
        title="Scholarships & Perks"
        teluguTitle="వృత్తులు & ప్రయోజనాలు"
        description="Government scholarships, financial aid, and student benefit schemes in Andhra Pradesh."
      />
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {scholarships.map((scheme) => (
              <ResourceCard
                key={scheme.id}
                title={scheme.title}
                teluguTitle={scheme.teluguTitle}
                description={scheme.description}
                href={`/student/government-schemes/${scheme.id}`}
                badge={scheme.category}
                trustBadgeType={scheme.trustBadge}
                meta={[{ icon: 'website', text: scheme.department }]}
                actionLabel="Check Eligibility"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((scheme) => (
              <ResourceCard
                key={scheme.id}
                title={scheme.title}
                teluguTitle={scheme.teluguTitle}
                description={scheme.description}
                href={`/student/government-schemes/${scheme.id}`}
                badge={scheme.category}
                trustBadgeType={scheme.trustBadge}
                meta={[{ icon: 'website', text: scheme.department }]}
                actionLabel="View Benefits"
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
