import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { donationDrives } from '@/lib/volunteer-data';

export const metadata = { title: 'Donation Drives' };

export default function DonationDrivesPage() {
  const items: ListingItem[] = donationDrives.map((d) => ({
    id: d.id,
    title: d.title,
    teluguTitle: d.teluguTitle,
    description: `${d.organization} · ${d.location}`,
    href: `/volunteer/donation-drives/${d.id}`,
    badge: d.category,
    trustBadgeType: d.trustBadge,
    meta: [
      { icon: 'location', text: d.location },
      { icon: 'date', text: d.date },
    ],
    actionLabel: 'Contribute',
  }));

  return (
    <CategoryListing
      title="Donation Drives"
      teluguTitle="దాన కార్యక్రమాలు"
      description="Active donation drives — contribute clothes, books, food, or your time."
      items={items}
      searchPlaceholder="Search donation drives..."
      filters={[
        { label: 'Environment', value: 'Environment' },
        { label: 'Clothing', value: 'Clothing' },
        { label: 'Education', value: 'Education' },
        { label: 'Food', value: 'Food' },
      ]}
    />
  );
}
