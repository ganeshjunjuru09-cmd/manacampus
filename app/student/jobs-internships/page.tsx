'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { studentJobs, studentInternships } from '@/lib/student-data';

export default function JobsInternshipsPage() {
  const [activeTab, setActiveTab] = useState('jobs');
  const tabs: SwipeTab[] = [
    { id: 'jobs', label: 'Jobs' },
    { id: 'internships', label: 'Internships' },
  ];

  return (
    <>
      <PageHeader
        title="Jobs & Internships"
        teluguTitle="ఉద్యోగాలు & ఇంటర్న్‌షిప్‌లు"
        description="Job openings and internship opportunities for students and graduates in Andhra Pradesh."
      />
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {studentJobs.map((job) => (
              <ResourceCard
                key={job.id}
                title={job.title}
                description={`${job.organization} · ${job.salaryRange} · ${job.type}`}
                href={`/student/jobs/${job.id}`}
                badge={job.category}
                trustBadgeType={job.trustBadge}
                meta={[{ icon: 'location', text: job.location }]}
                actionLabel="View Details"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {studentInternships.map((intern) => (
              <ResourceCard
                key={intern.id}
                title={intern.title}
                description={`${intern.company} · ${intern.stipend} · ${intern.duration}`}
                href={`/student/internships/${intern.id}`}
                badge={intern.category}
                trustBadgeType={intern.trustBadge}
                meta={[{ icon: 'location', text: intern.location }]}
                actionLabel="View Details"
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
