'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { scholarships } from '@/lib/mock-data';

export default function ScholarshipDetailPage() {
  const params = useParams<{ id: string }>();
  const scholarship = scholarships.find((s) => s.id === params.id);
  if (!scholarship) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/scholarships"
      backLabel="Scholarships"
      title={scholarship.name}
      teluguTitle={scholarship.teluguName}
      badge={scholarship.category}
      trustBadgeType={scholarship.trustBadge}
      description={`${scholarship.amount}`}
      date={`Deadline: ${scholarship.deadline}`}
      fields={[
        { label: 'Provider', value: scholarship.provider },
        { label: 'Category', value: scholarship.category },
        { label: 'Amount', value: scholarship.amount },
        { label: 'Deadline', value: scholarship.deadline },
      ]}
      listFields={[{ label: 'Eligibility Criteria', items: scholarship.eligibility }]}
      officialUrl={scholarship.applyUrl}
      actionLabel="Apply Now"
      actionHref={scholarship.applyUrl}
    />
  );
}
