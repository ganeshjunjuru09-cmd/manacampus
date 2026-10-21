'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { donationDrives } from '@/lib/volunteer-data';

export default function DonationDriveDetailPage() {
  const params = useParams<{ id: string }>();
  const drive = donationDrives.find((d) => d.id === params.id);
  if (!drive) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/volunteer/donation-drives"
      backLabel="Donation Drives"
      title={drive.title}
      teluguTitle={drive.teluguTitle}
      badge={drive.category}
      trustBadgeType={drive.trustBadge}
      description={drive.description}
      location={drive.location}
      date={drive.date}
      phone={drive.contactPhone}
      fields={[
        { label: 'Organization', value: drive.organization },
        { label: 'Category', value: drive.category },
        { label: 'Date', value: drive.date },
      ]}
      listFields={[{ label: 'Items Needed', items: drive.itemsNeeded }]}
    />
  );
}
