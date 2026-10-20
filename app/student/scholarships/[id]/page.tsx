import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { scholarships } from '@/lib/mock-data';

export const metadata = { title: 'Scholarship Details' };

export function generateStaticParams() {
  return scholarships.map((s) => ({ id: s.id }));
}

export default function ScholarshipDetailPage({ params }: { params: { id: string } }) {
  const scholarship = scholarships.find((s) => s.id === params.id);
  if (!scholarship) notFound();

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
