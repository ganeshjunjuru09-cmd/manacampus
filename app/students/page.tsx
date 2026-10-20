import { PageHeader } from '@/components/layout/page-header';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { scholarships, jobListings } from '@/lib/mock-data';
import { getOpportunities } from '@/lib/home-data';
import { GraduationCap, BookOpen, FileText, Award, Scale, ClipboardList, Briefcase, Wrench } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Students',
  description: 'Scholarships, admissions, exams, certificates, student rights, and more.',
};

const sectionNavItems = [
  { label: 'Scholarships', teluguLabel: 'వృత్తులు', href: '#scholarships' },
  { label: 'Admissions', teluguLabel: 'ప్రవేశాలు', href: '#admissions' },
  { label: 'Exams', teluguLabel: 'పరీక్షలు', href: '#exams' },
  { label: 'Certificates', teluguLabel: 'ధృవీపత్రాలు', href: '#certificates' },
  { label: 'Rights', teluguLabel: 'హక్కులు', href: '#rights' },
  { label: 'Grievances', teluguLabel: 'ఫిర్యాదులు', href: '#grievances' },
  { label: 'Internships', teluguLabel: 'ఇంటర్న్‌షిప్‌లు', href: '#internships' },
  { label: 'Jobs', teluguLabel: 'ఉద్యోగాలు', href: '#jobs' },
  { label: 'Skills', teluguLabel: 'నైపుణ్యం', href: '#skills' },
];

const admissionsInfo = [
  { title: 'AP EAPCET (Engineering/Medical)', description: 'Common entrance test for engineering and medical admissions in AP', href: '/government#services', badge: 'Official' },
  { title: 'AP ICET (MBA/MCA)', description: 'Integrated Common Entrance Test for MBA and MCA admissions', href: '/government#services', badge: 'Official' },
  { title: 'Degree Admissions (AP OAMDC)', description: 'Online admission portal for undergraduate degree courses', href: '/government#services', badge: 'Official' },
];

const examInfo = [
  { title: 'SSC (Class 10) Results', description: 'AP Board of Secondary Education — check results online', href: '/government#services', badge: 'Official' },
  { title: 'Intermediate (Class 11–12) Results', description: 'AP Board of Intermediate Education results portal', href: '/government#services', badge: 'Official' },
  { title: 'Degree Exam Results', description: 'University exam results for degree and PG courses', href: '/government#services', badge: 'Official' },
];

const certificateInfo = [
  { title: 'Income Certificate', description: 'Apply at Mee Seva or Sachivalayam — required for scholarships', href: '/government#certificates', badge: 'Official' },
  { title: 'Caste Certificate', description: 'Required for category-based scholarships and reservations', href: '/government#certificates', badge: 'Official' },
  { title: 'Bonafide / Study Certificate', description: 'Issued by school/college — required for scholarship applications', href: '/government#certificates', badge: 'Official' },
];

const skillsInfo = [
  { title: 'APSSDC Skill Training Programs', description: 'Free IT and soft skills training for students across AP', href: '/opportunities#training', badge: 'Official' },
  { title: 'PMKVY — Pradhan Mantri Kaushal Vikas Yojana', description: 'Free short-term skill development courses with certification', href: '/opportunities#training', badge: 'Official' },
  { title: 'NIELIT Digital Literacy Courses', description: 'Free computer literacy and IT courses for students', href: '/opportunities#training', badge: 'Official' },
];

export default function StudentsPage() {
  const internships = jobListings.filter((j) => j.type === 'internship' || j.type === 'part-time');
  const studentJobs = jobListings.filter((j) => j.type === 'full-time' || j.type === 'contract');
  const allOpportunities = getOpportunities();

  return (
    <>
      <PageHeader
        title="Students"
        teluguTitle="విద్యార్థులు"
        description="Scholarships, admissions, exams, certificates, student rights, grievances, internships, jobs, and skills training."
      >
        <SectionNav items={sectionNavItems} />
      </PageHeader>

      <PageSection
        title="Scholarships"
        teluguTitle="వృత్తులు"
        subtitle="Find and apply for scholarships available in Andhra Pradesh"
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
        title="Admissions"
        teluguTitle="ప్రవేశాలు"
        subtitle="Entrance exams and admission guidance"
        id="admissions"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {admissionsInfo.map((item) => (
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
        title="Exams"
        teluguTitle="పరీక్షలు"
        subtitle="Exam schedules and results"
        id="exams"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {examInfo.map((item) => (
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
        subtitle="Academic and official certificates"
        id="certificates"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
        title="Student Rights"
        teluguTitle="విద్యార్థి హక్కులు"
        subtitle="Know your rights as a student"
        id="rights"
      >
        <InfoBanner variant="info" title="Your Rights as a Student">
          Students in India have the right to education without discrimination,
          protection from ragging, access to grievance redressal, and the right to
          information about their academic records. Visit the{' '}
          <Link href="/legal#student-rights" className="text-primary hover:underline">Legal</Link> page
          for detailed legal information.
        </InfoBanner>
      </PageSection>

      <PageSection
        title="Grievances"
        teluguTitle="ఫిర్యాదులు"
        subtitle="File and track student grievances"
        id="grievances"
        className="bg-card/50"
      >
        <InfoBanner variant="info">
          File grievances through the AP Government Grievance Redressal portal or
          visit your institution&apos;s grievance cell. Common grievances include
          scholarship delays, exam issues, and admission disputes.
        </InfoBanner>
      </PageSection>

      <PageSection
        title="Internships"
        teluguTitle="ఇంటర్న్‌షిప్‌లు"
        subtitle="Internship opportunities for students"
        id="internships"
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
            {allOpportunities.filter((o) => o.category === 'Volunteer').slice(0, 3).map((o) => (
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
        title="Jobs"
        teluguTitle="ఉద్యోగాలు"
        subtitle="Job opportunities for students and graduates"
        id="jobs"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {studentJobs.map((job) => (
            <ResourceCard
              key={job.id}
              title={job.title}
              description={`${job.organization} · ${job.salaryRange ?? job.type}`}
              href="/opportunities#jobs"
              badge="Job"
              trustBadgeType={job.trustBadge}
              meta={[{ icon: 'location', text: job.location }]}
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Skills & Training"
        teluguTitle="నైపుణ్యం & శిక్షణ"
        subtitle="Skill development and training programs"
        id="skills"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillsInfo.map((item) => (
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
    </>
  );
}
