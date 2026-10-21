'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { studentJobs } from '@/lib/student-data';

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const job = studentJobs.find((j) => j.id === params.id);
  if (!job) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/jobs"
      backLabel="Jobs"
      title={job.title}
      badge={job.category}
      trustBadgeType={job.trustBadge}
      description={job.description}
      location={job.location}
      fields={[
        { label: 'Organization', value: job.organization },
        { label: 'Category', value: job.category },
        { label: 'Salary', value: job.salaryRange },
        { label: 'Type', value: job.type },
      ]}
      listFields={[{ label: 'Skills Required', items: job.skillsRequired }]}
    />
  );
}
