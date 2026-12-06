// Mirrors app/students/page.tsx — sectioned hub with ResourceCards.
import { HubScreen, type HubSection } from '@/components/hub-screen';
import { scholarships } from '@/data/mock-data';
import { studentJobs, admissions, examResults, studentInternships, certificateCourses } from '@/data/student-data';

const sections: HubSection[] = [
  {
    title: 'Scholarships',
    subtitle: 'Find and apply for scholarships available in Andhra Pradesh',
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
  {
    title: 'Admissions',
    subtitle: 'Entrance exams and admission guidance',
    items: admissions.slice(0, 4).map((a) => ({
      title: a.title,
      description: `${a.institution} · ${a.location}`,
      href: `/student/admissions/${a.id}`,
      badge: a.category,
      trustBadgeType: a.trustBadge,
      meta: [{ icon: 'date' as const, text: `Deadline: ${a.deadline}` }],
      actionLabel: 'View Details',
    })),
  },
  {
    title: 'Exams',
    subtitle: 'Exam schedules and results',
    items: examResults.slice(0, 4).map((r) => ({
      title: r.examName,
      teluguTitle: r.teluguName,
      description: `${r.board} · ${r.category}`,
      href: `/student/exam-results/${r.id}`,
      badge: r.category,
      trustBadgeType: r.trustBadge,
      meta: [{ icon: 'date' as const, text: `Result: ${r.resultDate}` }],
      actionLabel: r.status === 'announced' ? 'Check Result' : 'Coming Soon',
    })),
  },
  {
    title: 'Certificates',
    subtitle: 'Academic and official certificates',
    items: certificateCourses.slice(0, 3).map((c) => ({
      title: c.title,
      description: `${c.provider} · ${c.duration}`,
      href: `/student/certificate-courses/${c.id}`,
      badge: c.category,
      trustBadgeType: c.trustBadge,
      actionLabel: 'Enroll Now',
    })),
  },
  {
    title: 'Student Rights',
    subtitle: 'Know your rights as a student',
    banner: {
      variant: 'info',
      title: 'Your Rights as a Student',
      text: 'Every student in Andhra Pradesh has the right to education, protection from discrimination, and access to grievance redressal. Learn more on the Legal page.',
    },
    items: [
      {
        title: 'Student Rights & Grievances',
        description: 'Understand your rights and how to file grievances — see the Legal hub.',
        href: '/legal',
        actionLabel: 'Open Legal Hub',
      },
    ],
  },
  {
    title: 'Internships',
    subtitle: 'Internship opportunities for students',
    items: studentInternships.slice(0, 3).map((i) => ({
      title: i.title,
      description: `${i.company} · ${i.duration}`,
      href: `/student/internships/${i.id}`,
      badge: i.category,
      trustBadgeType: i.trustBadge,
      meta: [{ icon: 'location' as const, text: i.location }],
      actionLabel: 'View Details',
    })),
  },
  {
    title: 'Jobs',
    subtitle: 'Job opportunities for students',
    items: studentJobs.slice(0, 4).map((j) => ({
      title: j.title,
      description: `${j.organization} · ${j.type}`,
      href: `/student/jobs/${j.id}`,
      badge: j.category,
      trustBadgeType: j.trustBadge,
      meta: [{ icon: 'location' as const, text: j.location }],
      actionLabel: 'View Details',
    })),
  },
];

export default function StudentsScreen() {
  return (
    <HubScreen
      title="Students"
      description="Scholarships, admissions, exams, certificates, student rights, grievances, internships, jobs, and skills training."
      sections={sections}
    />
  );
}
