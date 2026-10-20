import { PageHeader } from '@/components/layout/page-header';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { SectionNav } from '@/components/shared/section-nav';
import { scholarships, jobListings, volunteerOpportunities } from '@/lib/mock-data';
import { getOpportunities } from '@/lib/home-data';

export const metadata = {
  title: 'Opportunities',
  description: 'Jobs, internships, scholarships, training, and volunteer opportunities.',
};

const sectionNavItems = [
  { label: 'Jobs', teluguLabel: 'ఉద్యోగాలు', href: '#jobs' },
  { label: 'Internships', teluguLabel: 'ఇంటర్న్‌షిప్‌లు', href: '#internships' },
  { label: 'Scholarships', teluguLabel: 'వృత్తులు', href: '#scholarships' },
  { label: 'Training', teluguLabel: 'శిక్షణ', href: '#training' },
  { label: 'Volunteer', teluguLabel: 'స్వచ్ఛ సేవ', href: '#volunteer' },
  { label: 'Community', teluguLabel: 'సంఘం', href: '#community' },
];

const trainingInfo = [
  { title: 'APSSDC Skill Training', description: 'Free IT and soft skills training across AP', href: '/students#skills', badge: 'Official' },
  { title: 'PMKVY Skill Certification', description: 'Free short-term skill development courses', href: '/students#skills', badge: 'Official' },
  { title: 'NIELIT Digital Literacy', description: 'Free computer and IT courses', href: '/students#skills', badge: 'Official' },
  { title: 'AP Police Constable Training', description: 'Physical and written exam coaching guidance', href: '/opportunities#training', badge: 'Career' },
];

const communityOpps = [
  { title: 'Community Health Worker (ASHA)', description: 'Full-time · Visakhapatnam · ₹12,000–₹15,000/month', href: '/opportunities#community', badge: 'Healthcare' },
  { title: 'Field Survey Enumerator', description: 'Contract · 3 months · Multiple districts · ₹18,000/month', href: '/opportunities#community', badge: 'Survey' },
  { title: 'Digital Literacy Workshop Facilitator', description: 'One-time · Dwaraka Nagar, Visakhapatnam', href: '/opportunities#community', badge: 'Education' },
];

export default function OpportunitiesPage() {
  const jobs = jobListings.filter((j) => j.type === 'full-time' || j.type === 'contract');
  const internships = jobListings.filter((j) => j.type === 'internship' || j.type === 'part-time');
  const allOpps = getOpportunities();

  return (
    <>
      <PageHeader
        title="Opportunities"
        teluguTitle="అవకాశాలు"
        description="Jobs, internships, scholarships, training, and volunteer opportunities."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>

      <PageSection
        title="Jobs"
        teluguTitle="ఉద్యోగాలు"
        subtitle="Full-time and contract job listings"
        id="jobs"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <ResourceCard
              key={job.id}
              title={job.title}
              description={`${job.organization} · ${job.salaryRange ?? job.type}`}
              href="/opportunities#jobs"
              badge={job.type}
              trustBadgeType={job.trustBadge}
              meta={[{ icon: 'location', text: job.location }]}
              actionLabel="View Details"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Internships"
        teluguTitle="ఇంటర్న్‌షిప్‌లు"
        subtitle="Internship and part-time opportunities"
        id="internships"
        className="bg-card/50"
      >
        {internships.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {internships.map((job) => (
              <ResourceCard
                key={job.id}
                title={job.title}
                description={`${job.organization} · ${job.type}`}
                href="/opportunities#internships"
                badge="Internship"
                trustBadgeType={job.trustBadge}
                meta={[{ icon: 'location', text: job.location }]}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allOpps.filter((o) => o.category === 'Volunteer').slice(0, 3).map((o) => (
              <ResourceCard
                key={o.id}
                title={o.title}
                description={o.provider}
                href={o.actionHref}
                badge={o.category}
                trustBadgeType={o.trustBadge}
                meta={[{ icon: 'location', text: o.location }]}
              />
            ))}
          </div>
        )}
      </PageSection>

      <PageSection
        title="Scholarships"
        teluguTitle="వృత్తులు"
        subtitle="Scholarship opportunities for students"
        id="scholarships"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((sch) => (
            <ResourceCard
              key={sch.id}
              title={sch.name}
              teluguTitle={sch.teluguName}
              description={`${sch.amount} · ${sch.provider}`}
              href="/students#scholarships"
              badge={sch.category}
              trustBadgeType={sch.trustBadge}
              meta={[{ icon: 'date', text: `Deadline: ${sch.deadline}` }]}
              actionLabel="Apply Now"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Training"
        teluguTitle="శిక్షణ"
        subtitle="Skill development and training programs"
        id="training"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trainingInfo.map((item) => (
            <ResourceCard
              key={item.title}
              title={item.title}
              description={item.description}
              href={item.href}
              badge={item.badge}
              trustBadgeType="official"
              actionLabel="Learn More"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Volunteer Opportunities"
        teluguTitle="స్వచ్ఛ సేవ అవకాశాలు"
        subtitle="Give your time to causes that matter"
        id="volunteer"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {volunteerOpportunities.map((vol) => (
            <ResourceCard
              key={vol.id}
              title={vol.title}
              description={vol.description}
              href="/opportunities#volunteer"
              badge={vol.cause}
              trustBadgeType={vol.trustBadge}
              meta={[
                { icon: 'location', text: vol.location },
                { icon: 'date', text: vol.commitment },
              ]}
              actionLabel="Get Involved"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Community Opportunities"
        teluguTitle="సంఘ అవకాశాలు"
        subtitle="Community-led initiatives and roles"
        id="community"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {communityOpps.map((item) => (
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
    </>
  );
}
