import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { admissions } from '@/lib/student-data';

export const metadata = { title: 'Admissions' };

export default function AdmissionsPage() {
  const items: ListingItem[] = admissions.map((a) => ({
    id: a.id,
    title: a.title,
    teluguTitle: a.teluguTitle,
    description: `${a.institution} · ${a.location}`,
    href: `/student/admissions/${a.id}`,
    badge: a.category,
    trustBadgeType: a.trustBadge,
    meta: [
      { icon: 'location', text: a.location },
      { icon: 'date', text: `Deadline: ${a.deadline}` },
    ],
    actionLabel: 'View Details',
  }));

  return (
    <CategoryListing
      title="Admissions"
      teluguTitle="ప్రవేశాలు"
      description="Current admission opportunities across Andhra Pradesh colleges and universities."
      items={items}
      searchPlaceholder="Search admissions..."
      filters={[
        { label: 'Engineering', value: 'Engineering' },
        { label: 'Undergraduate', value: 'Undergraduate' },
        { label: 'Management', value: 'Management' },
        { label: 'Pharmacy', value: 'Pharmacy' },
      ]}
    />
  );
}
