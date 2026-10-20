import { PageHeader } from '@/components/layout/page-header';
import { SectionNav } from '@/components/shared/section-nav';
import { DiscoverContent } from '@/components/home/discover-content';

export const metadata = {
  title: 'Discover',
  description: 'Explore services, resources, updates, events, and more on ManaCampus.',
};

const sectionNavItems = [
  { label: 'Nearby', teluguLabel: 'సమీపం', href: '#nearby' },
  { label: 'Trending', teluguLabel: 'ట్రెండింగ్', href: '#trending' },
  { label: 'Opportunities', teluguLabel: 'అవకాశాలు', href: '#opportunities' },
  { label: 'Organizations', teluguLabel: 'సంస్థలు', href: '#organizations' },
  { label: 'New', teluguLabel: 'కొత్త', href: '#new' },
];

export default function DiscoverPage() {
  return (
    <>
      <PageHeader
        title="Discover"
        teluguTitle="కనుగొను"
        description="Explore services, resources, updates, events, and everything new on ManaCampus."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>
      <DiscoverContent />
    </>
  );
}
