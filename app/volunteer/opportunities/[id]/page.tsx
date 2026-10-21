'use client';
import { useParams } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { volunteerOpportunities } from '@/lib/volunteer-data';

export default function VolunteerDetailPage() {
  const params = useParams<{ id: string }>();
  const vol = volunteerOpportunities.find((v) => v.id === params.id);
  if (!vol) return <div className="p-4 text-center text-muted-foreground">Not found</div>;

  return (
    <ItemDetail
      backHref="/volunteer/opportunities"
      backLabel="Volunteer Opportunities"
      title={vol.title}
      badge={vol.cause}
      trustBadgeType={vol.trustBadge}
      description={vol.description}
      location={vol.location}
      phone={vol.contactPhone}
      fields={[
        { label: 'Organization', value: vol.organization },
        { label: 'Cause', value: vol.cause },
        { label: 'Commitment', value: vol.commitment },
      ]}
      listFields={[{ label: 'Skills Needed', items: vol.skillsNeeded }]}
    />
  );
}
