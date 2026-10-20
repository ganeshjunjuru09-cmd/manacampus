import { ServiceHero } from '@/components/shared/service-hero';
import { AnimalWelfareContent } from '@/components/home/animal-welfare-content';
import { PageSection } from '@/components/shared/page-section';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';

export const metadata = {
  title: 'Animal Welfare',
  description: 'Animal rescue, adoption, lost & found, and animal welfare organizations in Andhra Pradesh.',
};

const sectionNavItems = [
  { label: 'Rescue', teluguLabel: 'రెస్క్యూ', href: '#rescue' },
  { label: 'Adoption', teluguLabel: 'దత్తత', href: '#adoption' },
  { label: 'Lost & Found', teluguLabel: 'కోల్పోయిన & దొరికిన', href: '#lost-found' },
  { label: 'Organizations', teluguLabel: 'సంస్థలు', href: '#organizations' },
  { label: 'Emergency', teluguLabel: 'అత్యవసర', href: '#emergency' },
];

export default function AnimalWelfarePage() {
  return (
    <>
      <ServiceHero
        title="Animal Welfare"
        teluguTitle="జంతు సంక్షేమం"
        description="Animal rescue, adoption, lost & found, and animal welfare organizations across Andhra Pradesh."
      >
        <SectionNav items={sectionNavItems} />
      </ServiceHero>

      <PageSection id="emergency">
        <InfoBanner variant="warning" title="Emergency Animal Support">
          If you find an injured animal, do not approach it directly. Contact{' '}
          <strong>Vizag Animal Welfare Trust</strong> at +91-90000-12345 or the{' '}
          <strong>APSPCA</strong> at +91-891-2745678. For snake sightings, call
          a professional snake rescue handler — do not attempt to capture snakes yourself.
        </InfoBanner>
      </PageSection>

      <AnimalWelfareContent />
    </>
  );
}
