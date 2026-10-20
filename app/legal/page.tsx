import { PageHeader } from '@/components/layout/page-header';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { legalResources } from '@/lib/mock-data';
import { Scale, FileText, ShieldQuestion, GraduationCap, Users, Landmark } from 'lucide-react';

export const metadata = {
  title: 'Legal',
  description: 'Legal information, consumer rights, RTI, legal aid, and civic rights.',
};

const sectionNavItems = [
  { label: 'Information', teluguLabel: 'సమాచారం', href: '#information' },
  { label: 'Consumer Rights', teluguLabel: 'వినియోగదారు హక్కులు', href: '#consumer' },
  { label: 'RTI', teluguLabel: 'సమాచార హక్కు', href: '#rti' },
  { label: 'Legal Aid', teluguLabel: 'న్యాయ సహాయం', href: '#aid' },
  { label: 'Student Rights', teluguLabel: 'విద్యార్థి హక్కులు', href: '#student-rights' },
  { label: 'Civic Rights', teluguLabel: 'పౌర హక్కులు', href: '#civic' },
  { label: 'Official Resources', teluguLabel: 'అధికారిక వనరులు', href: '#official' },
];

const rtiInfo = [
  { title: 'How to File an RTI in Andhra Pradesh', description: 'Submit a ₹10 application to the Public Information Officer of the relevant department', href: '/legal#rti', badge: 'Guide' },
  { title: 'AP Information Commission', description: 'File appeals and track RTI applications through the state commission', href: '/legal#rti', badge: 'Official' },
  { title: 'Central RTI Portal', description: 'File RTI applications online for central government departments', href: '/legal#rti', badge: 'Official' },
];

const legalAidInfo = [
  { title: 'AP State Legal Services Authority (AP SLSA)', description: 'Free legal aid for eligible citizens — call 1800-599-6969', href: '/legal#aid', badge: 'Official' },
  { title: 'District Legal Services Authority (DLSA)', description: 'Free legal services at the district level — visit your district court complex', href: '/legal#aid', badge: 'Official' },
  { title: 'Lok Adalat', description: 'Alternative dispute resolution — free and binding settlements', href: '/legal#aid', badge: 'Official' },
];

const civicRightsInfo = [
  { title: 'Right to Equality (Articles 14–18)', description: 'Equality before law and prohibition of discrimination', href: '/legal#civic', badge: 'Constitution' },
  { title: 'Right to Freedom (Articles 19–22)', description: 'Freedom of speech, assembly, and personal liberty', href: '/legal#civic', badge: 'Constitution' },
  { title: 'Right Against Exploitation (Articles 23–24)', description: 'Prohibition of trafficking, forced labor, and child labor', href: '/legal#civic', badge: 'Constitution' },
  { title: 'Right to Constitutional Remedies (Article 32)', description: 'Right to approach the Supreme Court for fundamental rights enforcement', href: '/legal#civic', badge: 'Constitution' },
];

const studentRightsInfo = [
  { title: 'Right to Education (RTE Act)', description: 'Free and compulsory education for children aged 6–14', href: '/legal#student-rights', badge: 'Law' },
  { title: 'Anti-Ragging Helpline', description: 'Report ragging — call 1800-180-5522 (24/7)', href: '/legal#student-rights', badge: 'Helpline' },
  { title: 'Grievance Redressal in Institutions', description: 'Every institution must have a grievance redressal committee', href: '/legal#student-rights', badge: 'Law' },
];

const officialLegalResources = [
  { title: 'National Consumer Disputes Redressal Commission', description: 'File consumer complaints online through the NCDRC portal', href: '/legal#official', badge: 'Official' },
  { title: 'National Cyber Crime Reporting Portal', description: 'Report cybercrime online — helpline: 1930', href: '/legal#official', badge: 'Official' },
  { title: 'AP High Court — Public Access', description: 'Case status, orders, and judgments — AP High Court website', href: '/legal#official', badge: 'Official' },
];

export default function LegalPage() {
  return (
    <>
      <PageHeader
        title="Legal"
        teluguTitle="న్యాయం"
        description="Legal information, consumer rights, RTI, legal aid, student rights, and civic rights."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>

      <PageSection id="information">
        <InfoBanner variant="disclaimer" title="Important Notice">
          ManaCampus provides legal <strong>information and navigation</strong> only.
          This is <strong>not</strong> a substitute for professional legal representation.
          For legal advice on your specific situation, consult a qualified lawyer or
          contact the AP State Legal Services Authority at 1800-599-6969.
        </InfoBanner>
      </PageSection>

      <PageSection
        title="Legal Information"
        teluguTitle="న్యాయ సమాచారం"
        subtitle="General legal knowledge and guides"
        id="information"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {legalResources.map((legal) => (
            <ResourceCard
              key={legal.id}
              title={legal.title}
              teluguTitle={legal.teluguTitle}
              description={legal.summary}
              href="/legal#information"
              badge={legal.category}
              trustBadgeType={legal.trustBadge}
              meta={legal.helplineNumber ? [{ icon: 'phone', text: legal.helplineNumber }] : []}
              actionLabel="Read More"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Consumer Rights"
        teluguTitle="వినియోగదారు హక్కులు"
        subtitle="Protect your rights as a consumer"
        id="consumer"
      >
        <InfoBanner variant="info">
          As a consumer in India, you have the right to safety, information, choice,
          representation, redressal, and education. File complaints at the District
          Consumer Disputes Redressal Forum. Helpline: 1800-11-4000 (National Consumer Helpline).
        </InfoBanner>
      </PageSection>

      <PageSection
        title="Right to Information (RTI)"
        teluguTitle="సమాచార హక్కు"
        subtitle="Your right to information from public authorities"
        id="rti"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rtiInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="verified-info"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Legal Aid"
        teluguTitle="న్యాయ సహాయం"
        subtitle="Free legal assistance for eligible citizens"
        id="aid"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {legalAidInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="official"
              meta={item.description.includes('1800') ? [{ icon: 'phone', text: '1800-599-6969' }] : []}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Student Rights"
        teluguTitle="విద్యార్థి హక్కులు"
        subtitle="Rights of students under Indian law"
        id="student-rights"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {studentRightsInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="verified-info"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Civic Rights"
        teluguTitle="పౌర హక్కులు"
        subtitle="Know your fundamental rights as a citizen"
        id="civic"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {civicRightsInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="verified-info"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Official Legal Resources"
        teluguTitle="అధికారిక న్యాయ వనరులు"
        subtitle="Government legal portals and resources"
        id="official"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {officialLegalResources.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="official"
              actionLabel="Visit Portal"
            />
          ))}
        </div>
      </PageSection>
    </>
  );
}
