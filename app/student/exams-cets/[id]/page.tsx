import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { cetExams } from '@/lib/student-data';

export const metadata = { title: 'CET Details' };

export function generateStaticParams() {
  return cetExams.map((c) => ({ id: c.id }));
}

export default function CETDetailPage({ params }: { params: { id: string } }) {
  const cet = cetExams.find((c) => c.id === params.id);
  if (!cet) notFound();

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
