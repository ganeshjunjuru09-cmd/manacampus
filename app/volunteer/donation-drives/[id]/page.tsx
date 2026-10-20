import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { donationDrives } from '@/lib/volunteer-data';

export const metadata = { title: 'Donation Drive Details' };

export function generateStaticParams() {
  return donationDrives.map((d) => ({ id: d.id }));
}

export default function DonationDriveDetailPage({ params }: { params: { id: string } }) {
  const drive = donationDrives.find((d) => d.id === params.id);
  if (!drive) notFound();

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
