import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { scholarships } from '@/lib/mock-data';

export const metadata = { title: 'Scholarships' };

export default function ScholarshipsPage() {
  const items: ListingItem[] = scholarships.map((s) => ({
    id: s.id,
    title: s.name,
    teluguTitle: s.teluguName,
    description: `${s.amount} · ${s.provider}`,
    href: `/student/scholarships/${s.id}`,
    badge: s.category,
    trustBadgeType: s.trustBadge,
    meta: [{ icon: 'date', text: `Deadline: ${s.deadline}` }],
    actionLabel: 'Apply Now',
  }));

  return (
    <CategoryListing
      title="Scholarships"
      teluguTitle="వృత్తులు"
      description="Find and apply for scholarships available to students in Andhra Pradesh."
      items={items}
      searchPlaceholder="Search scholarships..."
      filters={[
        { label: 'Merit', value: 'merit' },
        { label: 'Need', value: 'need' },
        { label: 'Minority', value: 'minority' },
        { label: 'Disability', value: 'disability' },
        { label: 'Sports', value: 'sports' },
      ]}
    />
  );
}
