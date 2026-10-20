import { ServiceHero } from '@/components/shared/service-hero';
import { CommunityDrivesContent } from '@/components/home/community-drives-content';
import { PageSection } from '@/components/shared/page-section';
import { InfoBanner } from '@/components/shared/info-banner';
import Link from 'next/link';

export const metadata = {
  title: 'Community Drives',
  description: 'Blood drives, food drives, clothing drives, and community service drives across Andhra Pradesh.',
};

export default function CommunityDrivesPage() {
  return (
    <>
      <ServiceHero
        title="Community Drives"
        teluguTitle="సంఘ డ్రైవ్‌లు"
        description="Join or contribute to blood drives, food drives, clothing drives, and community service initiatives."
      />
      <CommunityDrivesContent />
      <PageSection>
        <InfoBanner variant="info" title="Organize a Drive">
          Want to organize a community drive? ManaCampus can help you list it so
          volunteers can find and participate. This is a demo feature — drive
          creation will be available in a future phase. Contact a{' '}
          <Link href="/organizations" className="text-primary hover:underline">verified organization</Link>{' '}
          to get started.
        </InfoBanner>
      </PageSection>
    </>
  );
}
