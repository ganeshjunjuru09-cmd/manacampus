import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { governmentSchemes } from '@/lib/student-data';

export const metadata = { title: 'Government Scheme Details' };

export function generateStaticParams() {
  return governmentSchemes.map((s) => ({ id: s.id }));
}

export default function SchemeDetailPage({ params }: { params: { id: string } }) {
  const scheme = governmentSchemes.find((s) => s.id === params.id);
  if (!scheme) notFound();

  return (
    <ItemDetail
      backHref="/student/government-schemes"
      backLabel="Government Schemes"
      title={scheme.title}
      teluguTitle={scheme.teluguTitle}
      badge={scheme.category}
      trustBadgeType={scheme.trustBadge}
      description={scheme.description}
      fields={[
        { label: 'Department', value: scheme.department },
        { label: 'Category', value: scheme.category },
        { label: 'Benefits', value: scheme.benefits },
      ]}
      listFields={[{ label: 'Eligibility Criteria', items: scheme.eligibility }]}
      officialUrl={scheme.officialUrl}
      actionLabel="Apply / Official Site"
      actionHref={scheme.officialUrl}
    />
  );
}
