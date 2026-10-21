'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { governmentSchemes } from '@/lib/student-data';

export default function SchemeDetailPage() {
  const params = useParams<{ id: string }>();
  const scheme = governmentSchemes.find((s) => s.id === params.id);
  if (!scheme) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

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
