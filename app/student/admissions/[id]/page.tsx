'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { admissions } from '@/lib/student-data';

export default function AdmissionDetailPage() {
  const params = useParams<{ id: string }>();
  const admission = admissions.find((a) => a.id === params.id);
  if (!admission) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/admissions"
      backLabel="Admissions"
      title={admission.title}
      teluguTitle={admission.teluguTitle}
      badge={admission.category}
      trustBadgeType={admission.trustBadge}
      description={admission.description}
      location={admission.location}
      date={`Deadline: ${admission.deadline}`}
      fields={[
        { label: 'Institution', value: admission.institution },
        { label: 'Category', value: admission.category },
        { label: 'Location', value: admission.location },
        { label: 'Deadline', value: admission.deadline },
      ]}
      officialUrl={admission.officialUrl}
      actionLabel="Apply / Official Site"
      actionHref={admission.officialUrl}
    />
  );
}
