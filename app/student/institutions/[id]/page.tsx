import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { institutions } from '@/lib/student-data';

export const metadata = { title: 'Institution Profile' };

export function generateStaticParams() {
  return institutions.map((i) => ({ id: i.id }));
}

export default function InstitutionDetailPage({ params }: { params: { id: string } }) {
  const inst = institutions.find((i) => i.id === params.id);
  if (!inst) notFound();

  return (
    <ItemDetail
      backHref="/student/institutions"
      backLabel="Institutions"
      title={inst.name}
      teluguTitle={inst.teluguName}
      badge={inst.category}
      trustBadgeType={inst.trustBadge}
      description={inst.description}
      location={inst.location}
      phone={inst.contact}
      fields={[
        { label: 'Category', value: inst.category },
        { label: 'Location', value: inst.location },
        { label: 'Contact', value: inst.contact },
      ]}
      officialUrl={inst.website}
      actionLabel="Visit Website"
      actionHref={inst.website}
    />
  );
}
