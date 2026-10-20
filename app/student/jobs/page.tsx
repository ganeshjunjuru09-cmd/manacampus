import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { studentJobs } from '@/lib/student-data';

export const metadata = { title: 'Jobs' };

export default function JobsPage() {
  const items: ListingItem[] = studentJobs.map((j) => ({
    id: j.id,
    title: j.title,
    description: `${j.organization} · ${j.salaryRange}`,
    href: `/student/jobs/${j.id}`,
    badge: j.category,
    trustBadgeType: j.trustBadge,
    meta: [
      { icon: 'location', text: j.location },
      { icon: 'date', text: j.type },
    ],
    actionLabel: 'View Details',
  }));

  return (
    <CategoryListing
      title="Jobs"
      teluguTitle="ఉద్యోగాలు"
      description="Job opportunities for students and graduates across Andhra Pradesh."
      items={items}
      searchPlaceholder="Search jobs..."
      filters={[
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'Government', value: 'Government' },
        { label: 'IT / Software', value: 'IT / Software' },
        { label: 'Banking', value: 'Banking' },
      ]}
    />
  );
}
