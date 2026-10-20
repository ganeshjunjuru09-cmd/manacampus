import { ServiceHero } from '@/components/shared/service-hero';
import { MedicalCampsContent } from '@/components/home/medical-camps-content';
import { PageSection } from '@/components/shared/page-section';
import { InfoBanner } from '@/components/shared/info-banner';

export const metadata = {
  title: 'Medical Camps',
  description: 'Upcoming free health camps, check-ups, and screening events across Andhra Pradesh.',
};

export default function MedicalCampsPage() {
  return (
    <>
      <ServiceHero
        title="Medical Camps"
        teluguTitle="వైద్య శిబిరాలు"
        description="Find upcoming free health camps, check-ups, and screening events near you."
      />
      <MedicalCampsContent />
      <PageSection>
        <InfoBanner variant="disclaimer">
          Medical camp information on ManaCampus is for general awareness. Always
          confirm camp details with the organizer before visiting. Call{' '}
          <strong>104</strong> for free health advice from the AP Health Helpline.
        </InfoBanner>
      </PageSection>
    </>
  );
}
