import { ServiceHero } from '@/components/shared/service-hero';
import { PageSection } from '@/components/shared/page-section';
import { DetailCard } from '@/components/shared/detail-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { bloodRequests } from '@/lib/mock-data';
import Link from 'next/link';

export const metadata = {
  title: 'Blood Donation & Support',
  description: 'Active blood requests, blood donation camps, and blood support resources.',
};

const sectionNavItems = [
  { label: 'Active Requests', teluguLabel: 'అభ్యర్థనలు', href: '#requests' },
  { label: 'Donate Blood', teluguLabel: 'రక్త దానం', href: '#donate' },
  { label: 'Safety Info', teluguLabel: 'భద్రత', href: '#safety' },
];

export default function BloodDonationPage() {
  return (
    <>
      <ServiceHero
        title="Blood Donation & Support"
        teluguTitle="రక్త దానం & సహాయం"
        description="Find active blood requests, blood donation camps, and blood bank helplines across Andhra Pradesh."
      >
        <SectionNav items={sectionNavItems} />
      </ServiceHero>

      <PageSection
        title="Active Blood Requests"
        teluguTitle="క్రియాశీల రక్త అభ్యర్థనలు"
        subtitle="Verified blood requests — contact directly if you can help"
        id="requests"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bloodRequests.map((blood) => (
            <DetailCard
              key={blood.id}
              title={`${blood.bloodGroup} blood needed — ${blood.unitsNeeded} unit(s)`}
              description={`${blood.hospital}, ${blood.city}`}
              badge={`Urgency: ${blood.urgency}`}
              trustBadgeType={blood.trustBadge}
              location={`${blood.city}, ${blood.district}`}
              phone={blood.contactPhone}
              href="/services/blood-donation#donate"
              actionLabel="Donate Now"
              meta={[
                { label: 'Patient', value: blood.patientName },
                { label: 'Posted', value: new Date(blood.postedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) },
              ]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Donate Blood"
        teluguTitle="రక్త దానం"
        subtitle="Find blood donation camps and register as a donor"
        id="donate"
        className="bg-card/50"
      >
        <InfoBanner variant="info">
          Blood donation camps are listed on the{' '}
          <Link href="/services/medical-camps" className="text-primary hover:underline">Medical Camps</Link> page.
          You can also call the Blood Bank Helpline at <strong>1919</strong> to find
          blood banks near you.
        </InfoBanner>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <DetailCard
            title="AP State Blood Council"
            description="State government body coordinating blood donation drives and maintaining blood bank inventory across AP."
            badge="Official"
            trustBadgeType="official"
            location="Vijayawada, Andhra Pradesh"
            phone="1800-425-1919"
            href="https://apsbc.ap.gov.in"
            actionLabel="Visit Portal"
            externalLink
          />
          <DetailCard
            title="Blood Bank Helpline"
            description="Call 1919 to check blood availability at blood banks across Andhra Pradesh."
            badge="Helpline"
            trustBadgeType="official"
            phone="1919"
            href="tel:1919"
            actionLabel="Call Now"
          />
          <DetailCard
            title="Register as a Blood Donor"
            description="Join the ManaCampus community blood donor registry. When a request matching your blood group comes in, you'll be notified."
            badge="Community"
            trustBadgeType="community"
            href="/services/blood-donation#donate"
            actionLabel="Register (Demo)"
          />
        </div>
      </PageSection>

      <PageSection id="safety">
        <InfoBanner variant="warning" title="Important Safety Information">
          <ul className="mt-1 space-y-1">
            <li>Always verify blood requests by calling the contact number directly.</li>
            <li>ManaCampus does not verify blood requests in real-time — trust badges indicate the source type only.</li>
            <li>Blood donation is safe for healthy adults aged 18–65 weighing 50+ kg. Donate only at authorized blood banks or camps.</li>
            <li>Never donate blood if you are unwell, on certain medications, or have recently gotten a tattoo or piercing.</li>
          </ul>
        </InfoBanner>
      </PageSection>
    </>
  );
}
