import { notFound } from 'next/navigation';
import { ItemDetail } from '@/components/shared/item-detail';
import { volunteerOpportunities } from '@/lib/volunteer-data';

export const metadata = { title: 'Volunteer Opportunity Details' };

export function generateStaticParams() {
  return volunteerOpportunities.map((v) => ({ id: v.id }));
}

export default function VolunteerDetailPage({ params }: { params: { id: string } }) {
  const vol = volunteerOpportunities.find((v) => v.id === params.id);
  if (!vol) notFound();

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
