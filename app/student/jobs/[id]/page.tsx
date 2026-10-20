import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { studentJobs } from '@/lib/student-data';

export const metadata = { title: 'Job Details' };

export function generateStaticParams() {
  return studentJobs.map((j) => ({ id: j.id }));
}

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = studentJobs.find((j) => j.id === params.id);
  if (!job) notFound();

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
