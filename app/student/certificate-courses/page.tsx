import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { certificateCourses } from '@/lib/student-data';

export const metadata = { title: 'Certificate Courses' };

export default function CertificateCoursesPage() {
  const items: ListingItem[] = certificateCourses.map((c) => ({
    id: c.id,
    title: c.title,
    description: `${c.provider} · ${c.duration} · ${c.mode}`,
    href: `/student/certificate-courses/${c.id}`,
    badge: c.category,
    trustBadgeType: c.trustBadge,
    meta: [{ icon: 'date', text: c.certification }],
    actionLabel: 'Enroll Now',
  }));

  return (
    <CategoryListing
      title="Certificate Courses"
      teluguTitle="ధృవీపత్రం కోర్సులు"
      description="Free and affordable certification courses from APSSDC, NIELIT, PMKVY, and more."
      items={items}
      searchPlaceholder="Search courses..."
      filters={[
        { label: 'IT / Programming', value: 'IT / Programming' },
        { label: 'IT / Web', value: 'IT / Web' },
        { label: 'Marketing', value: 'Marketing' },
        { label: 'Accounting', value: 'Accounting' },
        { label: 'Soft Skills', value: 'Soft Skills' },
      ]}
    />
  );
}
