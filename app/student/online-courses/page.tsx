'use client';

import { useState } from 'react';
import { SwipePager, type SwipeTab } from '@/components/shared/swipe-pager';
import { PageHeader } from '@/components/layout/page-header';
import { ResourceCard } from '@/components/shared/resource-card';
import { certificateCourses } from '@/lib/student-data';

export default function OnlineCoursesPage() {
  const [activeTab, setActiveTab] = useState('online');
  const tabs: SwipeTab[] = [
    { id: 'online', label: 'Online Courses' },
    { id: 'certificates', label: 'Certificates' },
  ];

  const onlineCourses = certificateCourses.filter(
    (c) => c.mode === 'online' || c.mode === 'hybrid'
  );

  return (
    <>
      <PageHeader
        title="Online Courses & Certificates"
        teluguTitle="ఆన్‌లైన్ కోర్సులు & ధృవీపత్రాలు"
        description="Free and affordable online courses with certification from APSSDC, NIELIT, PMKVY, and more."
      />
      <div className="mx-auto max-w-screen-xl px-4 py-4 sm:px-6 lg:px-8">
        <SwipePager tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {onlineCourses.map((course) => (
              <ResourceCard
                key={course.id}
                title={course.title}
                description={`${course.provider} · ${course.duration} · ${course.mode}`}
                href={`/student/certificate-courses/${course.id}`}
                badge={course.category}
                trustBadgeType={course.trustBadge}
                meta={[{ icon: 'date', text: course.certification }]}
                actionLabel="Enroll Now"
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certificateCourses.map((course) => (
              <ResourceCard
                key={course.id}
                title={course.title}
                description={`${course.provider} · ${course.duration} · ${course.mode}`}
                href={`/student/certificate-courses/${course.id}`}
                badge={course.category}
                trustBadgeType={course.trustBadge}
                meta={[{ icon: 'date', text: course.certification }]}
                actionLabel="Enroll Now"
              />
            ))}
          </div>
        </SwipePager>
      </div>
    </>
  );
}
