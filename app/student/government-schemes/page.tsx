import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { governmentSchemes } from '@/lib/student-data';

export const metadata = { title: 'Government Schemes' };

export default function GovernmentSchemesPage() {
  const items: ListingItem[] = governmentSchemes.map((s) => ({
    id: s.id,
    title: s.title,
    teluguTitle: s.teluguTitle,
    description: `${s.department} · ${s.benefits}`,
    href: `/student/government-schemes/${s.id}`,
    badge: s.category,
    trustBadgeType: s.trustBadge,
    actionLabel: 'View Details',
  }));

  return (
    <CategoryListing
      title="Government Schemes"
      teluguTitle="ప్రభుత్వ పథకాలు"
      description="Education-focused government schemes and welfare programs for students."
      items={items}
      searchPlaceholder="Search schemes..."
    />
  );
}
