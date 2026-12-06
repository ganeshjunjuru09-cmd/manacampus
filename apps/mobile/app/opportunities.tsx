// Mirrors the website's /opportunities hub — jobs, internships, scholarships.
import { HubScreen, type HubSection } from '@/components/hub-screen';
import { studentJobs, studentInternships } from '@/data/student-data';
import { scholarships, jobListings } from '@/data/mock-data';

const sections: HubSection[] = [
  {
    title: 'Jobs',
    subtitle: 'Job opportunities for students and graduates',
    items: studentJobs.map((j) => ({
      title: j.title,
      description: `${j.organization} · ${j.salaryRange}`,
      href: `/student/jobs/${j.id}`,
      badge: j.category,
      trustBadgeType: j.trustBadge,
      meta: [{ icon: 'location' as const, text: j.location }],
      actionLabel: 'View Details',
    })),
  },
  {
    title: 'Internships',
    subtitle: 'Internship opportunities for students',
    items: studentInternships.map((i) => ({
      title: i.title,
      description: `${i.company} · ${i.stipend}`,
      href: `/student/internships/${i.id}`,
      badge: i.category,
      trustBadgeType: i.trustBadge,
      meta: [{ icon: 'location' as const, text: i.location }],
      actionLabel: 'View Details',
    })),
  },
  {
    title: 'More Openings',
    subtitle: 'Community-posted job listings',
    items: jobListings.map((j) => ({
      title: j.title,
      description: `${j.organization} · ${j.type}`,
      href: '/student/jobs',
      badge: j.type.replace(/^\w/, (c) => c.toUpperCase()),
      trustBadgeType: j.trustBadge,
      meta: [{ icon: 'location' as const, text: j.location }],
      actionLabel: 'View Details',
    })),
  },
  {
    title: 'Scholarships',
    subtitle: 'Fund your studies',
    items: scholarships.map((s) => ({
      title: s.name,
      teluguTitle: s.teluguName,
      description: `${s.amount} · ${s.provider}`,
      href: `/student/scholarships/${s.id}`,
      badge: s.category,
      trustBadgeType: s.trustBadge,
      meta: [{ icon: 'date' as const, text: `Deadline: ${s.deadline}` }],
      actionLabel: 'Apply Now',
    })),
  },
];

export default function OpportunitiesScreen() {
  return (
    <HubScreen
      title="Opportunities"
      teluguTitle="అవకాశాలు"
      description="Jobs, internships, scholarships, and career resources for students of Andhra Pradesh."
      sections={sections}
    />
  );
}
