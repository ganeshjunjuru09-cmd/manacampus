import { CategoryListing, type ListingItem } from '@/components/shared/category-listing';
import { volunteerOpportunities } from '@/lib/volunteer-data';

export const metadata = { title: 'Volunteer Opportunities' };

export default function VolunteerOpportunitiesPage() {
  const items: ListingItem[] = volunteerOpportunities.map((v) => ({
    id: v.id,
    title: v.title,
    description: `${v.organization} · ${v.cause}`,
    href: `/volunteer/opportunities/${v.id}`,
    badge: v.cause,
    trustBadgeType: v.trustBadge,
    meta: [
      { icon: 'location', text: v.location },
      { icon: 'date', text: v.commitment },
    ],
    actionLabel: 'Get Involved',
  }));

  return (
    <CategoryListing
      title="Volunteer Opportunities"
      teluguTitle="స్వచ్ఛ సేవ అవకాశాలు"
      description="Give your time to causes that matter across Andhra Pradesh."
      items={items}
      searchPlaceholder="Search volunteer opportunities..."
      filters={[
        { label: 'Education', value: 'Education' },
        { label: 'Animal Welfare', value: 'Animal Welfare' },
        { label: 'Digital Empowerment', value: 'Digital Empowerment' },
        { label: 'Food Distribution', value: 'Food Distribution' },
        { label: 'Environment', value: 'Environment' },
        { label: 'Healthcare', value: 'Healthcare' },
      ]}
    />
  );
}
