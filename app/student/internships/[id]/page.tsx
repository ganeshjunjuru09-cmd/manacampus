import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { studentInternships } from '@/lib/student-data';

export const metadata = { title: 'Internship Details' };

export function generateStaticParams() {
  return studentInternships.map((i) => ({ id: i.id }));
}

export default function InternshipDetailPage({ params }: { params: { id: string } }) {
  const intern = studentInternships.find((i) => i.id === params.id);
  if (!intern) notFound();

  return (
    <ItemDetail
      backHref="/student/internships"
      backLabel="Internships"
      title={intern.title}
      badge={intern.category}
      trustBadgeType={intern.trustBadge}
      description={intern.description}
      location={intern.location}
      fields={[
        { label: 'Company', value: intern.company },
        { label: 'Category', value: intern.category },
        { label: 'Duration', value: intern.duration },
        { label: 'Stipend', value: intern.stipend },
      ]}
      listFields={[{ label: 'Skills Required', items: intern.skillsRequired }]}
    />
  );
}
