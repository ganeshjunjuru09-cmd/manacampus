import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { studentInternships } from '@/lib/student-data';

export const metadata = { title: 'Internships' };

export default function InternshipsPage() {
  const items: ListingItem[] = studentInternships.map((i) => ({
    id: i.id,
    title: i.title,
    description: `${i.company} · ${i.stipend} · ${i.duration}`,
    href: `/student/internships/${i.id}`,
    badge: i.category,
    trustBadgeType: i.trustBadge,
    meta: [{ icon: 'location', text: i.location }],
    actionLabel: 'View Details',
  }));

  return (
    <CategoryListing
      title="Internships"
      teluguTitle="ఇంటర్న్‌షిప్‌లు"
      description="Internship opportunities for students in Andhra Pradesh."
      items={items}
      searchPlaceholder="Search internships..."
      filters={[
        { label: 'IT / Data', value: 'IT / Data' },
        { label: 'IT / Web', value: 'IT / Web' },
        { label: 'Marketing', value: 'Marketing' },
        { label: 'Civil', value: 'Civil' },
      ]}
    />
  );
}
