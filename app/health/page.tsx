import { PageHeader } from '@/components/layout/page-header';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { bloodRequests, healthResources } from '@/lib/mock-data';
import { getNearbyItems } from '@/lib/home-data';
import { Droplet, Stethoscope, HeartPulse, Building2, Phone, AlertTriangle } from 'lucide-react';

export const metadata = {
  title: 'Health',
  description: 'Blood support, medical camps, health resources, hospitals, and emergency resources.',
};

const sectionNavItems = [
  { label: 'Blood Support', teluguLabel: 'రక్త సహాయం', href: '#blood' },
  { label: 'Medical Camps', teluguLabel: 'వైద్య శిబిరాలు', href: '#medical-camps' },
  { label: 'Health Resources', teluguLabel: 'ఆరోగ్య వనరులు', href: '#resources' },
  { label: 'Hospitals', teluguLabel: 'ఆసుపత్రులు', href: '#hospitals' },
  { label: 'Health Info', teluguLabel: 'ఆరోగ్య సమాచారం', href: '#information' },
  { label: 'Emergency', teluguLabel: 'అత్యవసర', href: '#emergency' },
];

const hospitals = [
  { title: 'King George Hospital (KGH)', description: 'Government tertiary care hospital — Visakhapatnam', location: 'Visakhapatnam', badge: 'Government' },
  { title: 'Apollo Hospitals', description: 'Multi-specialty private hospital', location: 'Visakhapatnam', badge: 'Private' },
  { title: 'Care Hospitals', description: 'Multi-specialty hospital with cardiac care', location: 'Visakhapatnam', badge: 'Private' },
  { title: 'Government General Hospital', description: 'Government hospital — Vijayawada', location: 'Vijayawada', badge: 'Government' },
  { title: 'Guntur Government General Hospital', description: 'Government hospital — Guntur', location: 'Guntur', badge: 'Government' },
  { title: 'Ramesh Hospitals', description: 'Multi-specialty hospital network', location: 'Vijayawada', badge: 'Private' },
];

const emergencyResources = [
  { label: 'Ambulance', number: '108' },
  { label: 'Health Helpline', number: '104' },
  { label: 'Mental Health (Tele-MANAS)', number: '14416' },
  { label: 'Women Helpline', number: '181' },
  { label: 'Child Helpline', number: '1098' },
  { label: 'Blood Bank Helpline', number: '1919' },
];

export default function HealthPage() {
  const nearby = getNearbyItems();
  const bloodNearby = nearby.filter((n) => n.category === 'Blood Support');

  return (
    <>
      <PageHeader
        title="Health"
        teluguTitle="ఆరోగ్యం"
        description="Blood support, medical camps, health resources, hospitals, and emergency resources."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>

      <PageSection id="emergency">
        <InfoBanner variant="warning" title="Medical Emergency">
          For medical emergencies, call <strong>108</strong> (Ambulance) immediately.
          ManaCampus provides health information only and is not a substitute for
          professional medical advice, diagnosis, or treatment.
        </InfoBanner>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {emergencyResources.map((contact) => (
            <a
              key={contact.label}
              href={`tel:${contact.number}`}
              className="flex flex-col items-center gap-1 rounded-md border border-border bg-card p-3 text-center transition hover:border-primary/30"
            >
              <Phone className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">{contact.number}</span>
              <span className="text-2xs text-muted-foreground">{contact.label}</span>
            </a>
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Blood Support"
        teluguTitle="రక్త సహాయం"
        subtitle="Active blood requests and donation information"
        id="blood"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bloodRequests.map((blood) => (
            <ResourceCard
              key={blood.id}
              title={`${blood.bloodGroup} blood needed — ${blood.unitsNeeded} unit(s)`}
              description={`${blood.hospital}, ${blood.city}`}
              href="/help#blood"
              badge={`Urgency: ${blood.urgency}`}
              trustBadgeType={blood.trustBadge}
              meta={[
                { icon: 'location', text: `${blood.city}, ${blood.district}` },
                { icon: 'phone', text: blood.contactPhone },
              ]}
              actionLabel="Donate Now"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Medical Camps"
        teluguTitle="వైద్య శిబిరాలు"
        subtitle="Health camps and blood donation drives near you"
        id="medical-camps"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bloodNearby.map((item) => (
            <ResourceCard
              key={item.id}
              title={item.title}
              description={item.description}
              href={item.actionHref}
              badge={item.category}
              trustBadgeType={item.trustBadge}
              meta={[
                { icon: 'location', text: item.location },
                { icon: 'date', text: item.distance },
              ]}
              actionLabel="Register"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Health Resources"
        teluguTitle="ఆరోగ్య వనరులు"
        subtitle="Health information library"
        id="resources"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {healthResources.map((health) => (
            <ResourceCard
              key={health.id}
              title={health.title}
              teluguTitle={health.teluguTitle}
              description={health.description}
              href="/health#resources"
              badge={health.category}
              trustBadgeType={health.trustBadge}
              meta={[
                ...(health.helplineNumber ? [{ icon: 'phone' as const, text: health.helplineNumber }] : []),
                ...(health.nearestFacility ? [{ icon: 'location' as const, text: health.nearestFacility }] : []),
              ]}
              actionLabel="Learn More"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Hospitals"
        teluguTitle="ఆసుపత్రులు"
        subtitle="Find hospitals and clinics in Andhra Pradesh"
        id="hospitals"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {hospitals.map((hosp) => (
            <ResourceCard
              key={hosp.title}
              title={hosp.title}
              description={hosp.description}
              href="/health#hospitals"
              badge={hosp.badge}
              trustBadgeType={hosp.badge === 'Government' ? 'official' : 'verified-org'}
              meta={[{ icon: 'location', text: hosp.location }]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Health Information"
        teluguTitle="ఆరోగ్య సమాచారం"
        subtitle="General health guidance and tips"
        id="information"
        className="bg-card/50"
      >
        <InfoBanner variant="disclaimer">
          The health information on ManaCampus is for general awareness only. Always
          consult a qualified healthcare professional before making decisions about
          your health. Call <strong>104</strong> for free health advice.
        </InfoBanner>
      </PageSection>
    </>
  );
}
