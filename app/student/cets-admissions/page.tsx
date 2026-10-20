'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { cetExams, admissions, institutions } from '@/lib/student-data';

export default function CetsAdmissionsPage() {
  const [activeTab, setActiveTab] = useState('cets');
  const tabs: SwipeTab[] = [
    { id: 'cets', label: 'CETs' },
    { id: 'counselling', label: 'Counselling' },
    { id: 'admissions', label: 'Admissions' },
  ];

  const counsellingBody = institutions.find((i) => i.id === 'inst-1');

  return (
    <>
      <PageHeader
        title="CETs, Counselling & Admissions"
        teluguTitle="సిఇటిలు, కౌన్సెలింగ్ & ప్రవేశాలు"
        description="Common entrance tests, counselling schedules, and admission notifications for Andhra Pradesh."
      />
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cetExams.map((exam) => (
              <ResourceCard
                key={exam.id}
                title={exam.name}
                teluguTitle={exam.teluguName}
                description={exam.description}
                href={`/student/exams-cets/${exam.id}`}
                badge={exam.category}
                trustBadgeType={exam.trustBadge}
                meta={[
                  { icon: 'date', text: `Exam: ${exam.examDate}` },
                  { icon: 'date', text: `Results: ${exam.resultsDate}` },
                ]}
                actionLabel="View Details"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cetExams.map((exam) => (
              <ResourceCard
                key={`coun-${exam.id}`}
                title={`${exam.name} Counselling`}
                description={`Conducted by ${exam.conductingBody}. Counselling begins after results on ${exam.resultsDate}.`}
                href={exam.officialUrl}
                badge={exam.category}
                trustBadgeType={exam.trustBadge}
                meta={[{ icon: 'date', text: `After ${exam.resultsDate}` }]}
                actionLabel="Official Website"
              />
            ))}
            {counsellingBody && (
              <ResourceCard
                key="coun-apsche"
                title={counsellingBody.name}
                teluguTitle={counsellingBody.teluguName}
                description={counsellingBody.description}
                href={counsellingBody.website || '#'}
                badge="Counselling Body"
                trustBadgeType={counsellingBody.trustBadge}
                meta={[{ icon: 'phone', text: counsellingBody.contact }]}
                actionLabel="Visit Website"
              />
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {admissions.map((adm) => (
              <ResourceCard
                key={adm.id}
                title={adm.title}
                teluguTitle={adm.teluguTitle}
                description={adm.description}
                href={`/student/admissions/${adm.id}`}
                badge={adm.category}
                trustBadgeType={adm.trustBadge}
                meta={[
                  { icon: 'location', text: adm.location },
                  { icon: 'date', text: `Deadline: ${adm.deadline}` },
                ]}
                actionLabel="View Details"
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
