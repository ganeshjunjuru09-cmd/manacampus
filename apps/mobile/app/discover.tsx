// Mirrors the website's /discover hub — sectioned quick access to all areas.
import { HubScreen, type HubSection } from '@/components/hub-screen';

const sections: HubSection[] = [
  {
    title: 'Students',
    subtitle: 'Everything for students in Andhra Pradesh',
    items: [
      { title: 'Jobs', description: 'Job opportunities for students and graduates.', href: '/student/jobs', actionLabel: 'Open' },
      { title: 'Internships', description: 'Internship opportunities across AP.', href: '/student/internships', actionLabel: 'Open' },
      { title: 'Scholarships', description: 'Find and apply for scholarships.', href: '/student/scholarships', actionLabel: 'Open' },
      { title: 'Admissions', description: 'Admission opportunities across AP colleges.', href: '/student/admissions', actionLabel: 'Open' },
      { title: 'Colleges & Universities', description: 'Browse colleges and courses.', href: '/student/institutions', actionLabel: 'Open' },
      { title: 'Exam Results', description: 'Results from AP boards and universities.', href: '/student/exam-results', actionLabel: 'Open' },
      { title: 'Exams & CETs', description: 'Common entrance tests — dates and links.', href: '/student/exams-cets', actionLabel: 'Open' },
      { title: 'Certificate Courses', description: 'Free and affordable certifications.', href: '/student/certificate-courses', actionLabel: 'Open' },
      { title: 'Books & PDFs', description: 'Free textbooks and study material.', href: '/student/books', actionLabel: 'Open' },
      { title: 'Government Schemes', description: 'Education-focused welfare programs.', href: '/student/government-schemes', actionLabel: 'Open' },
    ],
  },
  {
    title: 'Services',
    subtitle: 'Government and public services',
    items: [
      { title: 'Medical Camps', description: 'Free health camps near you.', href: '/services/medical-camps', actionLabel: 'Open' },
      { title: 'Blood Donation', description: 'Active requests and donor registration.', href: '/services/blood-donation', actionLabel: 'Open' },
      { title: 'Animal Welfare', description: 'Rescue, adoption, and welfare organizations.', href: '/services/animal-welfare', actionLabel: 'Open' },
      { title: 'Annadanam', description: 'Free meal programs.', href: '/services/annadanam', actionLabel: 'Open' },
      { title: 'Government Schemes', description: 'Welfare programs for citizens.', href: '/government', actionLabel: 'Open' },
    ],
  },
  {
    title: 'Community & Volunteering',
    subtitle: 'Give back and get involved',
    items: [
      { title: 'Volunteer Opportunities', description: 'Give your time to causes that matter.', href: '/volunteer/opportunities', actionLabel: 'Open' },
      { title: 'Donation Drives', description: 'Contribute clothes, books, food, or your time.', href: '/volunteer/donation-drives', actionLabel: 'Open' },
      { title: 'Community Events', description: 'Events and activities near you.', href: '/community/events', actionLabel: 'Open' },
      { title: 'Community Drives', description: 'Blood, food, clothing, and service drives.', href: '/community/drives', actionLabel: 'Open' },
    ],
  },
  {
    title: 'Help & Information',
    subtitle: 'Support and trusted information',
    items: [
      { title: 'Emergency Resources', description: 'Urgent helplines across AP.', href: '/help/emergency-resources', actionLabel: 'Open' },
      { title: 'Health', description: 'Health resources and programs.', href: '/health', actionLabel: 'Open' },
      { title: 'Legal', description: 'Legal information and aid.', href: '/legal', actionLabel: 'Open' },
      { title: 'Latest Updates', description: 'News and announcements.', href: '/feeds', actionLabel: 'Open' },
    ],
  },
];

export default function DiscoverScreen() {
  return (
    <HubScreen
      title="Discover"
      teluguTitle="కనుగును"
      description="Browse everything ManaCampus has to offer — students, services, community, and help."
      sections={sections}
    />
  );
}
