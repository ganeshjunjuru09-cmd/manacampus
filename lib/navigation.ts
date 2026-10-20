import type { LucideIcon } from 'lucide-react';
import {
  Compass,
  LifeBuoy,
  GraduationCap,
  Landmark,
  Scale,
  HeartPulse,
  Briefcase,
  Building2,
  Sparkles,
  Newspaper,
  MapPin,
  Search,
  type LucideIcon as LI,
} from 'lucide-react';

export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavSection {
  label: string;
  href: string;
  icon: LucideIcon;
  items: NavSubItem[];
}

export const navSections: NavSection[] = [
  {
    label: 'Discover',
    href: '/discover',
    icon: Compass,
    items: [
      { label: 'Services', href: '/services', description: 'Government and public services' },
      { label: 'Resources', href: '/resources', description: 'Information and resource library' },
      { label: 'Updates', href: '/updates', description: 'Latest news and announcements' },
      { label: 'Events', href: '/events', description: 'Community events and activities' },
      { label: 'Nearby', href: '/discover#nearby', description: 'Find help near you' },
      { label: 'Trending', href: '/discover#trending', description: 'What people are viewing' },
      { label: 'New on ManaCampus', href: '/discover#new', description: 'Recently added' },
    ],
  },
  {
    label: 'Help',
    href: '/help',
    icon: LifeBuoy,
    items: [
      { label: 'Find Help', href: '/help#find', description: 'Search for assistance' },
      { label: 'Request Help', href: '/help#request', description: 'Post a help request' },
      { label: 'Emergency Resources', href: '/help#emergency', description: 'Urgent support' },
      { label: 'Blood Support', href: '/help#blood', description: 'Blood donation and requests' },
      { label: 'Medical Camps', href: '/help#medical-camps', description: 'Health camps near you' },
      { label: 'Education Support', href: '/help#education', description: 'Educational assistance' },
      { label: 'Essential Support', href: '/help#essential', description: 'Food, shelter, clothing' },
      { label: 'Animal Rescue', href: '/help#animal-rescue', description: 'Animal welfare and rescue' },
    ],
  },
  {
    label: 'Students',
    href: '/students',
    icon: GraduationCap,
    items: [
      { label: 'Scholarships', href: '/students#scholarships', description: 'Find and apply for scholarships' },
      { label: 'Admissions', href: '/students#admissions', description: 'Admission guidance' },
      { label: 'Exams', href: '/students#exams', description: 'Exam schedules and results' },
      { label: 'Certificates', href: '/students#certificates', description: 'Academic certificates' },
      { label: 'Student Rights', href: '/students#rights', description: 'Know your rights' },
      { label: 'Grievances', href: '/students#grievances', description: 'File student grievances' },
      { label: 'Internships', href: '/students#internships', description: 'Find internships' },
      { label: 'Jobs', href: '/students#jobs', description: 'Job opportunities for students' },
      { label: 'Skills & Training', href: '/students#skills', description: 'Skill development programs' },
    ],
  },
  {
    label: 'Government',
    href: '/government',
    icon: Landmark,
    items: [
      { label: 'Government Schemes', href: '/government#schemes', description: 'Central and state schemes' },
      { label: 'Benefits & Entitlements', href: '/government#benefits', description: 'What you are entitled to' },
      { label: 'Certificates', href: '/government#certificates', description: 'Official certificates' },
      { label: 'Public Services', href: '/government#services', description: 'Day-to-day public services' },
      { label: 'Grievances', href: '/government#grievances', description: 'File government grievances' },
      { label: 'Official Portals', href: '/government#portals', description: 'Government websites' },
      { label: 'Government Updates', href: '/government#updates', description: 'Latest from the government' },
    ],
  },
  {
    label: 'Legal',
    href: '/legal',
    icon: Scale,
    items: [
      { label: 'Legal Information', href: '/legal#information', description: 'General legal knowledge' },
      { label: 'Consumer Rights', href: '/legal#consumer', description: 'Protect your consumer rights' },
      { label: 'RTI', href: '/legal#rti', description: 'Right to Information' },
      { label: 'Legal Aid', href: '/legal#aid', description: 'Free legal assistance' },
      { label: 'Student Rights', href: '/legal#student-rights', description: 'Rights of students' },
      { label: 'Civic Rights', href: '/legal#civic', description: 'Know your civic rights' },
      { label: 'Official Legal Resources', href: '/legal#official', description: 'Government legal resources' },
    ],
  },
  {
    label: 'Health',
    href: '/health',
    icon: HeartPulse,
    items: [
      { label: 'Blood Support', href: '/health#blood', description: 'Blood donation and requests' },
      { label: 'Medical Camps', href: '/health#medical-camps', description: 'Health camps near you' },
      { label: 'Health Resources', href: '/health#resources', description: 'Health information library' },
      { label: 'Hospitals', href: '/health#hospitals', description: 'Find hospitals and clinics' },
      { label: 'Health Information', href: '/health#information', description: 'General health guidance' },
      { label: 'Emergency Resources', href: '/health#emergency', description: 'Emergency medical support' },
    ],
  },
  {
    label: 'Opportunities',
    href: '/opportunities',
    icon: Briefcase,
    items: [
      { label: 'Jobs', href: '/opportunities#jobs', description: 'Job listings' },
      { label: 'Internships', href: '/opportunities#internships', description: 'Internship opportunities' },
      { label: 'Scholarships', href: '/opportunities#scholarships', description: 'Scholarship opportunities' },
      { label: 'Training', href: '/opportunities#training', description: 'Training programs' },
      { label: 'Volunteer Opportunities', href: '/opportunities#volunteer', description: 'Give your time' },
      { label: 'Community Opportunities', href: '/opportunities#community', description: 'Community-led initiatives' },
    ],
  },
  {
    label: 'Organizations',
    href: '/organizations',
    icon: Building2,
    items: [
      { label: 'NGOs', href: '/organizations#ngos', description: 'Non-governmental organizations' },
      { label: 'Trusts', href: '/organizations#trusts', description: 'Charitable trusts' },
      { label: 'Hospitals', href: '/organizations#hospitals', description: 'Hospitals and clinics' },
      { label: 'Educational Institutions', href: '/organizations#education', description: 'Schools and colleges' },
      { label: 'Community Organizations', href: '/organizations#community', description: 'Local community groups' },
      { label: 'Verified Organizations', href: '/organizations#verified', description: 'Trust-verified organizations' },
    ],
  },
  {
    label: 'LokaCore',
    href: '/ai',
    icon: Sparkles,
    items: [
      { label: 'Ask LokaCore', href: '/ai', description: 'Your AI assistant for civic questions' },
    ],
  },
];

export const mainNavItems = navSections.map((s) => ({
  label: s.label,
  href: s.href,
  icon: s.icon,
}));

export const bottomNavItems = [
  { label: 'home', href: '/home', icon: 'Home' as const },
  { label: 'explore', href: '/feeds', icon: 'Compass' as const },
  { label: 'search', href: '/search', icon: 'Search' as const },
  { label: 'saved', href: '/saved', icon: 'Bookmark' as const },
  { label: 'profile', href: '/profile', icon: 'User' as const },
];

export const homeNavItems = [
  { label: 'home', href: '/home', icon: 'Home' as const },
  { label: 'explore', href: '/feeds', icon: 'Compass' as const },
  { label: 'search', href: '/search', icon: 'Search' as const },
  { label: 'saved', href: '/saved', icon: 'Bookmark' as const },
  { label: 'profile', href: '/profile', icon: 'User' as const },
];

export const footerSections = [
  {
    title: 'Explore',
    links: [
      { label: 'Discover', href: '/discover' },
      { label: 'Help', href: '/help' },
      { label: 'Students', href: '/students' },
      { label: 'Government', href: '/government' },
      { label: 'Legal', href: '/legal' },
      { label: 'Health', href: '/health' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Opportunities', href: '/opportunities' },
      { label: 'Organizations', href: '/organizations' },
      { label: 'LokaCore', href: '/ai' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'About Us', href: '/about' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'Verification', href: '/verification' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Community Guidelines', href: '/community-guidelines' },
    ],
  },
];

export const legalLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Community Guidelines', href: '/community-guidelines' },
];

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
];

export type BottomNavIcon = 'Home' | 'Newspaper' | 'HandHeart' | 'Compass' | 'Users' | 'MapPin' | 'Menu' | 'User' | 'Radio' | 'Search' | 'Plus' | 'Back' | 'Bookmark';
