import { ServiceHero } from '@/components/shared/service-hero';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { communityEvents } from '@/lib/mock-data';
import { communityDrives } from '@/lib/service-data';
import { UtensilsCrossed, Plus } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Annadanam',
  description: 'Free food events, Annadanam programs, and meal services across Andhra Pradesh.',
};

const sectionNavItems = [
  { label: 'Upcoming Events', teluguLabel: 'కార్యక్రమాలు', href: '#events' },
  { label: 'Anna Canteens', teluguLabel: 'అన్న క్యాంటీన్‌లు', href: '#canteens' },
  { label: 'Organize', teluguLabel: 'నిర్వహించు', href: '#organize' },
];

const annadanamEvents = communityEvents.filter((e) => e.type === 'annadanam');
const foodDrives = communityDrives.filter((d) => d.type === 'food-drive');

const annaCanteens = [
  { id: 'canteen-1', title: 'Anna Canteen — Asilmetta', location: 'Asilmetta Junction, Visakhapatnam', hours: '7 AM – 10 AM, 12 PM – 3 PM, 7 PM – 9:30 PM', meal: '₹5 per meal' },
  { id: 'canteen-2', title: 'Anna Canteen — RK Beach', location: 'RK Beach Road, Visakhapatnam', hours: '7 AM – 10 AM, 12 PM – 3 PM, 7 PM – 9:30 PM', meal: '₹5 per meal' },
  { id: 'canteen-3', title: 'Anna Canteen — Gajuwaka', location: 'Gajuwaka Main Road, Visakhapatnam', hours: '7 AM – 10 AM, 12 PM – 3 PM, 7 PM – 9:30 PM', meal: '₹5 per meal' },
  { id: 'canteen-4', title: 'Anna Canteen — Dwaraka Nagar', location: 'Dwaraka Nagar, Visakhapatnam', hours: '7 AM – 10 AM, 12 PM – 3 PM, 7 PM – 9:30 PM', meal: '₹5 per meal' },
];

export default function AnnadanamPage() {
  const allFoodEvents = [...annadanamEvents, ...foodDrives];

  return (
    <>
      <ServiceHero
        title="Annadanam"
        teluguTitle="అన్నదానం"
        description="Find free food events, Annadanam programs, and subsidized meal services across Andhra Pradesh."
      >
        <SectionNav items={sectionNavItems} />
      </ServiceHero>

      <PageSection
        title="Upcoming Food Events"
        teluguTitle="రాబోయే ఆహార కార్యక్రమాలు"
        subtitle="Annadanam and food distribution events near you"
        id="events"
      >
        {allFoodEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allFoodEvents.map((evt) => (
              <DetailCard
                key={evt.id}
                title={evt.title}
                teluguTitle={evt.teluguTitle}
                description={evt.description}
                badge="Annadanam"
                trustBadgeType={evt.trustBadge}
                date={evt.date}
                time={evt.time}
                location={evt.location}
                href="/services/annadamam#events"
                actionLabel="Get Directions"
                meta={[
                  { label: 'Organizer', value: evt.organizer },
                  { label: 'Participants', value: `${evt.participantsRegistered}/${evt.maxParticipants ?? '?'} registered` },
                ]}
              />
            ))}
          </div>
        ) : (
          <InfoBanner variant="info">No upcoming Annadanam events at this time.</InfoBanner>
        )}
      </PageSection>

      <PageSection
        title="Anna Canteens"
        teluguTitle="అన్న క్యాంటీన్‌లు"
        subtitle="Subsidized meals at ₹5 across Visakhapatnam"
        id="canteens"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {annaCanteens.map((canteen) => (
            <DetailCard
              key={canteen.id}
              title={canteen.title}
              description={canteen.meal}
              badge="₹5 Meal"
              trustBadgeType="official"
              location={canteen.location}
              href="/services/annadamam#canteens"
              actionLabel="Get Directions"
              meta={[
                { label: 'Hours', value: canteen.hours },
              ]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Organize an Annadanam"
        teluguTitle="అన్నదానం నిర్వహించండి"
        subtitle="Want to organize a food donation event in your community?"
        id="organize"
      >
        <InfoBanner variant="info" title="Organize a Food Event">
          ManaCampus can help you list your Annadanam event so volunteers and
          beneficiaries can find it. This is a demo feature — event creation will
          be available in a future phase. Contact the{' '}
          <Link href="/organizations" className="text-primary hover:underline">Anna Canteen Seva Samithi</Link>{' '}
          or a verified organization near you to get started.
        </InfoBanner>
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 rounded-md border border-dashed border-border bg-muted/30 px-6 py-2.5 text-sm font-medium text-muted-foreground cursor-not-allowed"
          >
            <Plus className="h-4 w-4" />
            Create Annadanam Event (Coming Soon)
          </button>
        </div>
      </PageSection>
    </>
  );
}
