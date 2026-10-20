import { PageHeader } from '@/components/layout/page-header';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { governmentServices } from '@/lib/mock-data';
import { getFeedItems } from '@/lib/home-data';
import { Landmark, FileText, ClipboardList, Building2 } from 'lucide-react';

export const metadata = {
  title: 'Government',
  description: 'Government schemes, benefits, certificates, public services, and official portals.',
};

const sectionNavItems = [
  { label: 'Schemes', teluguLabel: 'పథకాలు', href: '#schemes' },
  { label: 'Benefits', teluguLabel: 'ప్రయోజనాలు', href: '#benefits' },
  { label: 'Certificates', teluguLabel: 'ధృవీపత్రాలు', href: '#certificates' },
  { label: 'Services', teluguLabel: 'సేవలు', href: '#services' },
  { label: 'Grievances', teluguLabel: 'ఫిర్యాద౲ు', href: '#grievances' },
  { label: 'Portals', teluguLabel: 'పోర్టల్‌లు', href: '#portals' },
  { label: 'Updates', teluguLabel: 'నవీకరణలు', href: '#updates' },
];

const officialPortals = [
  { title: 'Mee Seva', description: 'Citizen service portal for certificates and applications', url: 'https://meeseva.ap.gov.in', badge: 'Official' },
  { title: 'AP Sachivalayam', description: 'Gram/Ward Secretariat services portal', url: 'https://sachivalayam.ap.gov.in', badge: 'Official' },
  { title: 'EPDS (Ration Card)', description: 'Electronic Public Distribution System', url: 'https://epds.ap.gov.in', badge: 'Official' },
  { title: 'SSPensions', description: 'YSR Pension Kanuka application portal', url: 'https://sspensions.ap.gov.in', badge: 'Official' },
  { title: 'AP Scholarships', description: 'Scholarship application and tracking portal', url: 'https://apscholarships.ap.gov.in', badge: 'Official' },
  { title: 'UIDAI (Aadhaar)', description: 'Aadhaar enrollment and update portal', url: 'https://uidai.gov.in', badge: 'Official' },
];

const benefitsInfo = [
  { title: 'Subsidized Ration (PDS)', description: 'Food grains at subsidized rates for BPL families', href: '/government#schemes', badge: 'Welfare' },
  { title: 'YSR Pension Kanuka', description: '₹2,250/month for elderly, widows, and disabled', href: '/government#schemes', badge: 'Pension' },
  { title: 'YSR Aarogya Sri', description: 'Free medical treatment up to ₹25 lakh per family per year', href: '/health#resources', badge: 'Healthcare' },
  { title: 'Amma Vodi', description: '₹15,000/year for mothers of school-going children', href: '/students#scholarships', badge: 'Education' },
];

const certificateInfo = [
  { title: 'Income Certificate', description: 'Apply at Mee Seva or Sachivalayam', href: '/government#certificates', badge: 'Official' },
  { title: 'Caste Certificate', description: 'Apply at Mee Seva or Sachivalayam', href: '/government#certificates', badge: 'Official' },
  { title: 'Residence Certificate', description: 'Proof of residence in Andhra Pradesh', href: '/government#certificates', badge: 'Official' },
  { title: 'Birth/Death Certificate', description: 'Apply through municipal/Gram Panchayat office', href: '/government#certificates', badge: 'Official' },
];

export default function GovernmentPage() {
  const govtFeed = getFeedItems().filter((i) => i.category === 'government-update');

  return (
    <>
      <PageHeader
        title="Government"
        teluguTitle="ప్రభుత్వం"
        description="Government schemes, benefits, certificates, public services, grievances, and official portals."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>

      <PageSection id="schemes">
        <InfoBanner variant="info">
          All government scheme information on ManaCampus is sourced from official
          government portals. Always verify details on the official website before
          applying.
        </InfoBanner>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {governmentServices.map((svc) => (
            <ResourceCard
              key={svc.id}
              title={svc.title}
              teluguTitle={svc.teluguTitle}
              description={svc.description}
              href="/government#schemes"
              badge={svc.category}
              trustBadgeType={svc.trustBadge}
              meta={[
                { icon: 'website', text: svc.department },
              ]}
              actionLabel="View Scheme"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Benefits & Entitlements"
        teluguTitle="ప్రయోజనాలు & అధికారాలు"
        subtitle="What you are entitled to as a resident of Andhra Pradesh"
        id="benefits"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {benefitsInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="official"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Certificates"
        teluguTitle="ధృవీపత్రాలు"
        subtitle="Official certificates available through government offices"
        id="certificates"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {certificateInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="official"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Public Services"
        teluguTitle="ప్రజా సేవలు"
        subtitle="Day-to-day government services"
        id="services"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {governmentServices.map((svc) => (
            <ResourceCard
              key={svc.id}
              title={svc.title}
              teluguTitle={svc.teluguTitle}
              description={svc.description}
              href="/government#services"
              badge={svc.category}
              trustBadgeType={svc.trustBadge}
              meta={svc.onlineUrl ? [{ icon: 'website', text: 'Apply online' }] : []}
              actionLabel="Apply"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Grievances"
        teluguTitle="ఫిర్యాదులు"
        subtitle="File and track government grievances"
        id="grievances"
      >
        <InfoBanner variant="info" title="File a Government Grievance">
          Use the AP Government Grievance Redressal portal (Spandana) to file and
          track complaints about government services. You can also visit your nearest
          Sachivalayam for assistance.
        </InfoBanner>
      </PageSection>

      <PageSection
        title="Official Portals"
        teluguTitle="అధికారిక పోర్టల్‌లు"
        subtitle="Direct links to government websites"
        id="portals"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {officialPortals.map((portal) => (
            <ResourceCard
              key={portal.title}
              title={portal.title}
              description={portal.description}
              href={portal.url}
              badge={portal.badge}
              trustBadgeType="official"
              meta={[{ icon: 'website', text: portal.url.replace('https://', '') }]}
              actionLabel="Visit Portal"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Government Updates"
        teluguTitle="ప్రభుత్వ నవీకరణలు"
        subtitle="Latest announcements and updates from the government"
        id="updates"
      >
        {govtFeed.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {govtFeed.map((item) => (
              <ResourceCard
                key={item.id}
                title={item.title}
                teluguTitle={item.teluguTitle}
                description={item.description}
                href={item.actionHref}
                badge={item.meta}
                trustBadgeType={item.trustBadge}
              />
            ))}
          </div>
        ) : (
          <InfoBanner variant="info">No government updates at this time. Check back soon.</InfoBanner>
        )}
      </PageSection>
    </>
  );
}
