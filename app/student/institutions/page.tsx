import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { institutions } from '@/lib/student-data';

export const metadata = { title: 'Institutions' };

export default function InstitutionsPage() {
  const items: ListingItem[] = institutions.map((inst) => ({
    id: inst.id,
    title: inst.name,
    teluguTitle: inst.teluguName,
    description: inst.description,
    href: `/student/institutions/${inst.id}`,
    badge: inst.category,
    trustBadgeType: inst.trustBadge,
    meta: [{ icon: 'location', text: inst.location }],
    actionLabel: 'View Profile',
  }));

  return (
    <CategoryListing
      title="Institutions"
      teluguTitle="సంస్థలు"
      description="Educational institutions and governing bodies in Andhra Pradesh."
      items={items}
      searchPlaceholder="Search institutions..."
    />
  );
}
