'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { cetExams, examResults } from '@/lib/student-data';

export default function ExamsResultsPage() {
  const [activeTab, setActiveTab] = useState('exams');
  const tabs: SwipeTab[] = [
    { id: 'exams', label: 'Exams' },
    { id: 'results', label: 'Results' },
  ];

  return (
    <>
      <PageHeader
        title="Exams & Results"
        teluguTitle="పరీక్షలు & ఫలితాలు"
        description="Common entrance tests, exam schedules, and results across Andhra Pradesh."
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
            {examResults.map((result) => (
              <ResourceCard
                key={result.id}
                title={result.examName}
                teluguTitle={result.teluguName}
                description={`Conducted by ${result.board}`}
                href={`/student/exam-results/${result.id}`}
                badge={result.category}
                trustBadgeType={result.trustBadge}
                meta={[{ icon: 'date', text: `Result Date: ${result.resultDate}` }]}
                actionLabel={result.status === 'announced' ? 'Check Result' : 'Awaited'}
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
