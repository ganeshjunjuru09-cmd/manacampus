'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { cetExams } from '@/lib/student-data';

export default function CETDetailPage() {
  const params = useParams<{ id: string }>();
  const cet = cetExams.find((c) => c.id === params.id);
  if (!cet) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/student/exams-cets"
      backLabel="Exams & CETs"
      title={cet.name}
      teluguTitle={cet.teluguName}
      badge={cet.category}
      trustBadgeType={cet.trustBadge}
      description={cet.description}
      fields={[
        { label: 'Full Name', value: cet.fullName },
        { label: 'Conducting Body', value: cet.conductingBody },
        { label: 'Category', value: cet.category },
        { label: 'Application Dates', value: cet.applicationDates },
        { label: 'Exam Date', value: cet.examDate },
        { label: 'Results Date', value: cet.resultsDate },
      ]}
      officialUrl={cet.officialUrl}
      actionLabel="Apply / Official Site"
      actionHref={cet.officialUrl}
    />
  );
}
