import type { LucideIcon } from 'lucide-react';
import {
  Landmark,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Users,
  CalendarDays,
  Droplet,
  Stethoscope,
  PawPrint,
  UtensilsCrossed,
  FileText,
  Megaphone,
  type LucideIcon as LI,
} from 'lucide-react';
import type { TrustBadgeType } from '@/components/trust/trust-badge';

export type FeedFilterCategory =
  | 'for-you'
  | 'nearby'
  | 'education'
  | 'jobs'
  | 'government'
  | 'community'
  | 'health'
  | 'opportunities';

export interface FeedFilterConfig {
  id: FeedFilterCategory;
  label: string;
}

export const feedFilters: FeedFilterConfig[] = [
  { id: 'for-you', label: 'For You' },
  { id: 'nearby', label: 'Nearby' },
  { id: 'education', label: 'Education' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'government', label: 'Government' },
  { id: 'community', label: 'Community' },
  { id: 'health', label: 'Health' },
  { id: 'opportunities', label: 'Opportunities' },
];

export type FeedItemType =
  | 'government-update'
  | 'scholarship'
  | 'job'
  | 'internship'
  | 'college-update'
  | 'blood-request'
  | 'medical-camp'
  | 'community-event'
  | 'animal-welfare'
  | 'annadanam'
  | 'announcement'
  | 'health-resource';

export type FeedCardVariant =
  | 'featured'
  | 'standard'
  | 'job'
  | 'scholarship'
  | 'blood-request'
  | 'government-update'
  | 'medical-camp'
  | 'community-event'
  | 'announcement';

export type AuthorVerificationStatus =
  | 'mobile-verified'
  | 'email-verified'
  | 'identity-verified'
  | 'organization-verified'
  | 'official-organization'
  | 'official-government';

export type PostVerificationStatus =
  | 'verified'
  | 'official'
  | 'verified-org'
  | 'verified-info'
  | 'community'
  | 'needs-verification'
  | 'reported'
  | 'under-review';

export interface FeedAuthor {
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  authorVerification: AuthorVerificationStatus;
  accountType: string;
}

export type FeedDisplayMode =
  | 'standard'
  | 'full-screen-image'
  | 'full-screen-video'
  | 'image-only'
  | 'quiz'
  | 'form'
  | 'result'
  | 'info-notification';

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
}

export interface QuizData {
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'tel' | 'email' | 'select' | 'checkbox' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

export interface FormData {
  title: string;
  description: string;
  fields: FormField[];
  submitLabel: string;
  successMessage: string;
}

export interface ResultData {
  label: string;
  value: string;
  status: 'declared' | 'expected' | 'available' | 'pending';
  details?: string[];
  actionHref?: string;
  actionLabel?: string;
}

export interface VideoData {
  src: string;
  poster?: string;
  duration?: string;
}

export interface BloodData {
  bloodGroup: string;
  hospital: string;
  unitsRequired: number;
  requiredDate: string;
  urgency: 'critical' | 'urgent' | 'moderate';
  contactPhone: string;
  patientName?: string;
  distanceKm?: number;
  requesterInfo?: string;
}

export interface DonorPerks {
  eligible: boolean;
  items: string[];
  terms?: string;
}

export interface FeedPost {
  feedId: string;
  type: FeedItemType;
  cardVariant: FeedCardVariant;
  displayMode?: FeedDisplayMode;
  categoryLabel: string;
  title: string;
  description: string;
  fullContent?: string;
  location: string;
  date: string;
  publishedDate: string;
  publishedTime: string;
  trustBadge: TrustBadgeType;
  postVerification: PostVerificationStatus;
  image?: string;
  thumbnail?: string;
  source: string;
  actionHref: string;
  actionLabel?: string;
  filterCategories: FeedFilterCategory[];
  author: FeedAuthor;

  job?: {
    organization: string;
    qualification: string;
    salary?: string;
    lastDate?: string;
  };
  scholarship?: {
    eligibility: string;
    amount: string;
    lastDate: string;
  };
  blood?: BloodData;
  donorPerks?: DonorPerks;
  government?: {
    department: string;
    effectiveDate?: string;
    deadline?: string;
  };
  medicalCamp?: {
    services: string[];
    date: string;
    time: string;
    organizer: string;
  };
  event?: {
    date: string;
    organizer: string;
  };
  announcement?: {
    alertType: 'announcement' | 'deadline' | 'emergency' | 'platform';
  };
  quiz?: QuizData;
  form?: FormData;
  result?: ResultData;
  video?: VideoData;
  isTrending?: boolean;
  isLive?: boolean;
  isUnread?: boolean;
}

const typeIconMap: Record<FeedItemType, LucideIcon> = {
  'government-update': Landmark,
  scholarship: GraduationCap,
  job: Briefcase,
  internship: Briefcase,
  'college-update': FileText,
  'blood-request': Droplet,
  'medical-camp': Stethoscope,
  'community-event': CalendarDays,
  'animal-welfare': PawPrint,
  annadanam: UtensilsCrossed,
  announcement: Megaphone,
  'health-resource': HeartPulse,
};

export function getFeedTypeIcon(type: FeedItemType): LucideIcon {
  return typeIconMap[type];
}

export const featuredFeedItem: FeedPost = {
  feedId: 'LSF-20260920-000001',
  type: 'government-update',
  cardVariant: 'featured',
  categoryLabel: 'Government Update',
  title: 'YSR Pension Kanuka — Monthly ₹2,250 now includes additional ₹1,000 top-up',
  description:
    'The Andhra Pradesh government has announced an additional ₹1,000 monthly top-up to the existing YSR Pension Kanuka scheme for elderly, widows, and disabled beneficiaries. Payments begin October 2026. Eligible pensioners do not need to reapply — the top-up will be credited automatically to existing bank accounts.',
  location: 'Andhra Pradesh',
  date: 'Sep 20, 2026 · 2 hours ago',
  publishedDate: '20 Sep 2026',
  publishedTime: '10:30 AM',
  trustBadge: 'official',
  postVerification: 'official',
  image:
    'https://images.pexels.com/photos/3881113/pexels-photo-3881113.jpeg?auto=compress&cs=tinysrgb&h=600&w=1200',
  source: 'Department of Rural Development, Govt. of AP',
  actionHref: '/government#schemes',
  actionLabel: 'View Details',
  filterCategories: ['for-you', 'government', 'nearby'],
  author: {
    authorId: 'auth-gov-ap-rd',
    authorName: 'Dept. of Rural Development, AP',
    authorVerification: 'official-government',
    accountType: 'Official Government Account',
  },
  government: {
    department: 'Department of Rural Development',
    effectiveDate: 'October 2026',
  },
  isTrending: true,
  isLive: true,
  isUnread: true,
};

export const feedPosts: FeedPost[] = [
  {
    feedId: 'LSF-20260920-000002',
    type: 'scholarship',
    cardVariant: 'scholarship',
    categoryLabel: 'Scholarship',
    title: 'AP Social Welfare Scholarship — Deadline extended to October 31',
    description:
      'SC/ST students with family income below ₹2 lakh/year can now apply. Up to ₹20,000/year for tuition and maintenance.',
    location: 'Andhra Pradesh',
    date: 'Sep 20, 2026 · 5 hours ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '7:15 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'Department of Social Welfare, Govt. of AP',
    actionHref: '/students#scholarships',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'education', 'opportunities'],
    author: {
      authorId: 'auth-gov-ap-sw',
      authorName: 'Dept. of Social Welfare, AP',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
    scholarship: {
      eligibility: 'SC/ST, family income below ₹2L/year, 75% attendance',
      amount: 'Up to ₹20,000/year',
      lastDate: 'October 31, 2026',
    },
    isUnread: true,
  },
  {
    feedId: 'LSF-20260920-000003',
    type: 'blood-request',
    cardVariant: 'blood-request',
    categoryLabel: 'Blood Requirement',
    title: 'B+ blood needed — 2 units at King George Hospital',
    description:
      'Critical urgency. Patient K. Ramesh undergoing surgery. Contact +91-98480-11223 if you can donate.',
    location: 'Visakhapatnam, Andhra Pradesh',
    date: 'Sep 20, 2026 · 8 hours ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '4:45 AM',
    trustBadge: 'needs-verification',
    postVerification: 'needs-verification',
    source: 'King George Hospital',
    actionHref: '/services/blood-donation',
    actionLabel: 'Request Help',
    filterCategories: ['for-you', 'nearby', 'health'],
    author: {
      authorId: 'auth-kgh-vizag',
      authorName: 'King George Hospital',
      authorVerification: 'organization-verified',
      accountType: 'Hospital',
    },
    blood: {
      bloodGroup: 'B+',
      hospital: 'King George Hospital (KGH)',
      unitsRequired: 2,
      requiredDate: 'Sep 20, 2026 · Today',
      urgency: 'critical',
      contactPhone: '+91-98480-11223',
      patientName: 'K. Ramesh',
      distanceKm: 3.5,
      requesterInfo: 'King George Hospital Blood Bank — verified hospital request',
    },
    donorPerks: {
      eligible: true,
      items: [
        'Digital donation certificate',
        'Participation record on your ManaCampus profile',
        'Eligible donor badge',
        'Donor spotlight on ManaCampus for one day',
      ],
      terms: 'Recognition rewards are issued after verified donation completion. Acceptance indicates intention only.',
    },
    isUnread: true,
  },
  {
    feedId: 'LSF-20260919-000004',
    type: 'job',
    cardVariant: 'job',
    categoryLabel: 'Job Opportunity',
    title: 'Community Health Worker (ASHA) — 15 openings in Visakhapatnam district',
    description:
      'Full-time position. ₹12,000–₹15,000/month plus incentives. Class 12 pass required. Local Telugu fluency essential.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 19, 2026 · 1 day ago',
    publishedDate: '19 Sep 2026',
    publishedTime: '11:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'District Health & Family Welfare Office',
    actionHref: '/opportunities#jobs',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'jobs', 'opportunities', 'nearby'],
    author: {
      authorId: 'auth-dhfwo-vizag',
      authorName: 'District Health & Family Welfare Office',
      authorVerification: 'official-government',
      accountType: 'Government Department',
    },
    job: {
      organization: 'District Health & Family Welfare Office',
      qualification: 'Class 12 pass, Telugu fluency essential',
      salary: '₹12,000–₹15,000/month + incentives',
      lastDate: 'October 5, 2026',
    },
    isTrending: true,
    isLive: true,
    isUnread: true,
  },
  {
    feedId: 'LSF-20260919-000005',
    type: 'medical-camp',
    cardVariant: 'medical-camp',
    categoryLabel: 'Medical Camp',
    title: 'Free Eye Check-up & Cataract Screening — September 28',
    description:
      'ZPHS Gajuwaka, 9 AM to 2 PM. Free spectacles for eligible patients. Organized by District Medical Office.',
    location: 'Gajuwaka, Visakhapatnam',
    date: 'Sep 19, 2026 · 1 day ago',
    publishedDate: '19 Sep 2026',
    publishedTime: '9:30 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image:
      'https://images.pexels.com/photos/33029347/pexels-photo-33029347.jpeg?auto=compress&cs=tinysrgb&h=400&w=600',
    source: 'District Medical Office, Visakhapatnam',
    actionHref: '/services/medical-camps',
    actionLabel: 'Register',
    filterCategories: ['for-you', 'nearby', 'health', 'community'],
    author: {
      authorId: 'auth-dmo-vizag',
      authorName: 'District Medical Office, Vizag',
      authorVerification: 'official-government',
      accountType: 'Government Department',
    },
    medicalCamp: {
      services: ['Eye check-up', 'Cataract screening', 'Free spectacles'],
      date: 'September 28, 2026',
      time: '9:00 AM – 2:00 PM',
      organizer: 'District Medical Office',
    },
  },
  {
    feedId: 'LSF-20260918-000006',
    type: 'internship',
    cardVariant: 'standard',
    categoryLabel: 'Internship',
    title: 'RINL Visakhapatnam Steel Plant — Summer Internship 2026',
    description:
      '6-week internship for engineering students (Mechanical, Electrical, Metallurgy). Stipend ₹8,000/month. Apply by October 10.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 18, 2026 · 2 days ago',
    publishedDate: '18 Sep 2026',
    publishedTime: '2:00 PM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    thumbnail:
      'https://images.pexels.com/photos/5989931/pexels-photo-5989931.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    source: 'RINL — Visakhapatnam Steel Plant (CSR)',
    actionHref: '/students#internships',
    actionLabel: 'View Details',
    filterCategories: ['for-you', 'education', 'jobs', 'opportunities'],
    author: {
      authorId: 'auth-rinl-vizag',
      authorName: 'RINL Visakhapatnam Steel Plant',
      authorVerification: 'organization-verified',
      accountType: 'Public Sector Undertaking',
    },
  },
  {
    feedId: 'LSF-20260918-000007',
    type: 'annadanam',
    cardVariant: 'community-event',
    categoryLabel: 'Annadanam',
    title: 'Annadanam at Simhachalam Temple — September 22',
    description:
      'Volunteer to serve free meals to 500+ devotees. 45/100 registered. Tasks include food distribution, cleaning, and crowd management.',
    location: 'Simhachalam, Visakhapatnam',
    date: 'Sep 18, 2026 · 2 days ago',
    publishedDate: '18 Sep 2026',
    publishedTime: '6:00 PM',
    trustBadge: 'community',
    postVerification: 'community',
    image:
      'https://images.pexels.com/photos/30043813/pexels-photo-30043813.jpeg?auto=compress&cs=tinysrgb&h=400&w=600',
    source: 'Anna Canteen Seva Samithi',
    actionHref: '/services/annadanam',
    actionLabel: 'Participate',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-acss-vizag',
      authorName: 'Anna Canteen Seva Samithi',
      authorVerification: 'identity-verified',
      accountType: 'Community Organization',
    },
    event: {
      date: 'September 22, 2026',
      organizer: 'Anna Canteen Seva Samithi',
    },
    isUnread: true,
  },
  {
    feedId: 'LSF-20260917-000008',
    type: 'community-event',
    cardVariant: 'community-event',
    categoryLabel: 'Community Event',
    title: 'Beach Cleanup Drive — RK Beach, September 28',
    description:
      'Monthly beach cleanup organized by Vizag Green Initiative. Gloves and bags provided. Breakfast and certificate included.',
    location: 'RK Beach, Visakhapatnam',
    date: 'Sep 17, 2026 · 3 days ago',
    publishedDate: '17 Sep 2026',
    publishedTime: '8:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image:
      'https://images.pexels.com/photos/36713500/pexels-photo-36713500.jpeg?auto=compress&cs=tinysrgb&h=400&w=600',
    source: 'Vizag Green Initiative',
    actionHref: '/community/events',
    actionLabel: 'Participate',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vgi-vizag',
      authorName: 'Vizag Green Initiative',
      authorVerification: 'organization-verified',
      accountType: 'Verified Organization',
    },
    event: {
      date: 'September 28, 2026',
      organizer: 'Vizag Green Initiative',
    },
    isTrending: true,
    isLive: true,
  },
  {
    feedId: 'LSF-20260917-000009',
    type: 'college-update',
    cardVariant: 'standard',
    categoryLabel: 'College Update',
    title: 'Andhra University — Semester Registration deadline September 25',
    description:
      'All UG and PG students must complete online semester registration and fee payment by September 25. Late fee of ₹500 applies after deadline.',
    location: 'Andhra University, Visakhapatnam',
    date: 'Sep 17, 2026 · 3 days ago',
    publishedDate: '17 Sep 2026',
    publishedTime: '10:00 AM',
    trustBadge: 'verified-info',
    postVerification: 'verified-info',
    thumbnail:
      'https://images.pexels.com/photos/16504588/pexels-photo-16504588.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    source: 'Andhra University Registrar Office',
    actionHref: '/students',
    actionLabel: 'View Details',
    filterCategories: ['for-you', 'education', 'nearby'],
    author: {
      authorId: 'auth-au-vizag',
      authorName: 'Andhra University',
      authorVerification: 'organization-verified',
      accountType: 'University',
    },
  },
  {
    feedId: 'LSF-20260916-000010',
    type: 'animal-welfare',
    cardVariant: 'standard',
    categoryLabel: 'Animal Welfare',
    title: 'Stray Dog Sterilization Drive — Vizag Animal Welfare Trust',
    description:
      'ABC (Animal Birth Control) program ongoing in Gajuwaka sector. Volunteers needed for post-surgery care and feeding rounds.',
    location: 'Gajuwaka, Visakhapatnam',
    date: 'Sep 16, 2026 · 4 days ago',
    publishedDate: '16 Sep 2026',
    publishedTime: '3:30 PM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    source: 'Vizag Animal Welfare Trust',
    actionHref: '/services/animal-welfare',
    actionLabel: 'Participate',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vawt-vizag',
      authorName: 'Vizag Animal Welfare Trust',
      authorVerification: 'organization-verified',
      accountType: 'Verified Organization',
    },
  },
  {
    feedId: 'LSF-20260916-000011',
    type: 'government-update',
    cardVariant: 'government-update',
    categoryLabel: 'Government Update',
    title: 'Ration Card online application — New simplified process on Mee Seva portal',
    description:
      'The Civil Supplies Department has simplified the online ration card application. Aadhaar linking now auto-fills family details. Apply at epds.ap.gov.in.',
    location: 'Andhra Pradesh',
    date: 'Sep 16, 2026 · 4 days ago',
    publishedDate: '16 Sep 2026',
    publishedTime: '9:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'Civil Supplies Department, Govt. of AP',
    actionHref: '/government#services',
    actionLabel: 'View Details',
    filterCategories: ['for-you', 'government'],
    author: {
      authorId: 'auth-gov-ap-csd',
      authorName: 'Civil Supplies Department, AP',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
    government: {
      department: 'Civil Supplies Department',
      effectiveDate: 'Available now',
    },
  },
  {
    feedId: 'LSF-20260915-000012',
    type: 'health-resource',
    cardVariant: 'standard',
    categoryLabel: 'Health Resource',
    title: 'Tele-MANAS mental health helpline now available in Telugu',
    description:
      'Free 24/7 confidential mental health counseling in Telugu and Hindi. Call 14416 or 1800-891-4416 for support.',
    location: 'Andhra Pradesh',
    date: 'Sep 15, 2026 · 5 days ago',
    publishedDate: '15 Sep 2026',
    publishedTime: '12:00 PM',
    trustBadge: 'verified-info',
    postVerification: 'verified-info',
    source: 'Tele-MANAS Andhra Pradesh',
    actionHref: '/health#resources',
    actionLabel: 'Call',
    filterCategories: ['for-you', 'health'],
    author: {
      authorId: 'auth-telemanas-ap',
      authorName: 'Tele-MANAS Andhra Pradesh',
      authorVerification: 'official-government',
      accountType: 'Government Health Initiative',
    },
  },
  {
    feedId: 'LSF-20260915-000013',
    type: 'announcement',
    cardVariant: 'announcement',
    categoryLabel: 'ManaCampus Announcement',
    title: 'ManaCampus now supports Telugu and Hindi across all pages',
    description:
      'You can now switch between English, Telugu, and Hindi from the language selector in the header. More regional languages coming soon.',
    location: 'Andhra Pradesh',
    date: 'Sep 15, 2026 · 5 days ago',
    publishedDate: '15 Sep 2026',
    publishedTime: '5:00 PM',
    trustBadge: 'verified-info',
    postVerification: 'verified-info',
    source: 'ManaCampus Team',
    actionHref: '/about',
    actionLabel: 'View Details',
    filterCategories: ['for-you'],
    author: {
      authorId: 'auth-lokasathi-team',
      authorName: 'ManaCampus Team',
      authorVerification: 'organization-verified',
      accountType: 'Platform Team',
    },
    announcement: {
      alertType: 'platform',
    },
  },
  {
    feedId: 'LSF-20260914-000014',
    type: 'job',
    cardVariant: 'job',
    categoryLabel: 'Job Opportunity',
    title: 'Field Survey Enumerator — 3-month contract, multiple districts',
    description:
      'AP State Planning Society hiring enumerators for household survey. ₹18,000/month plus travel allowance. Smartphone literacy required.',
    location: 'Multiple districts, AP',
    date: 'Sep 14, 2026 · 6 days ago',
    publishedDate: '14 Sep 2026',
    publishedTime: '10:30 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'AP State Planning Society',
    actionHref: '/opportunities#jobs',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'jobs', 'opportunities'],
    author: {
      authorId: 'auth-asps-ap',
      authorName: 'AP State Planning Society',
      authorVerification: 'official-government',
      accountType: 'Government Department',
    },
    job: {
      organization: 'AP State Planning Society',
      qualification: 'Smartphone literacy, data entry, local language',
      salary: '₹18,000/month + travel allowance',
      lastDate: 'October 15, 2026',
    },
  },
  {
    feedId: 'LSF-20260914-000015',
    type: 'blood-request',
    cardVariant: 'blood-request',
    categoryLabel: 'Blood Requirement',
    title: 'O- blood needed — 3 units at Apollo Hospitals, Vijayawada',
    description:
      'Urgent. Patient S. Anitha undergoing cardiac surgery. Contact +91-99495-55667.',
    location: 'Vijayawada, Andhra Pradesh',
    date: 'Sep 14, 2026 · 6 days ago',
    publishedDate: '14 Sep 2026',
    publishedTime: '1:00 PM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    source: 'Apollo Hospitals, Vijayawada',
    actionHref: '/services/blood-donation',
    actionLabel: 'Request Help',
    filterCategories: ['for-you', 'health'],
    author: {
      authorId: 'auth-apollo-vja',
      authorName: 'Apollo Hospitals, Vijayawada',
      authorVerification: 'organization-verified',
      accountType: 'Hospital',
    },
    blood: {
      bloodGroup: 'O-',
      hospital: 'Apollo Hospitals, Vijayawada',
      unitsRequired: 3,
      requiredDate: 'Sep 21, 2026',
      urgency: 'urgent',
      contactPhone: '+91-99495-55667',
      patientName: 'S. Anitha',
      requesterInfo: 'Apollo Hospitals Blood Bank — verified hospital request',
    },
    donorPerks: {
      eligible: true,
      items: [
        'Digital donation certificate',
        'Participation record on your ManaCampus profile',
        'Eligible donor badge',
      ],
      terms: 'Recognition rewards are issued after verified donation completion.',
    },
  },
  {
    feedId: 'LSF-20260920-000016',
    type: 'announcement',
    cardVariant: 'announcement',
    categoryLabel: 'Deadline Alert',
    title: 'Scholarship applications closing in 10 days',
    description:
      'AP Social Welfare Scholarship deadline is October 31. Students who have not yet applied should complete the process on the scholarship portal immediately.',
    location: 'Andhra Pradesh',
    date: 'Sep 20, 2026 · 1 hour ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '11:30 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'Department of Social Welfare, Govt. of AP',
    actionHref: '/students#scholarships',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'education', 'opportunities'],
    author: {
      authorId: 'auth-gov-ap-sw',
      authorName: 'Dept. of Social Welfare, AP',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
    announcement: {
      alertType: 'deadline',
    },
  },
  {
    feedId: 'LSF-20260919-000017',
    type: 'government-update',
    cardVariant: 'government-update',
    categoryLabel: 'Government Update',
    title: 'New traffic penalty rules effective October 1 across Andhra Pradesh',
    description:
      'Revised fines for traffic violations including no-helmet (₹500), no-seatbelt (₹500), and overspeeding (₹1,000–₹2,000). E-challans will be issued via CCTV enforcement.',
    location: 'Andhra Pradesh',
    date: 'Sep 19, 2026 · 1 day ago',
    publishedDate: '19 Sep 2026',
    publishedTime: '3:00 PM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'Transport Department, Govt. of AP',
    actionHref: '/government#services',
    actionLabel: 'View Details',
    filterCategories: ['for-you', 'government'],
    author: {
      authorId: 'auth-gov-ap-transport',
      authorName: 'Transport Department, AP',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
    government: {
      department: 'Transport Department',
      effectiveDate: 'October 1, 2026',
    },
  },
  {
    feedId: 'LSF-20260921-000018',
    type: 'community-event',
    cardVariant: 'community-event',
    displayMode: 'full-screen-image',
    categoryLabel: 'Community Event',
    title: 'RK Beach Sunrise Cleanup — 280 volunteers joined',
    description:
      'Last Sunday\'s beach cleanup at RK Beach brought together 280 volunteers who collected 1.2 tonnes of plastic and waste. The next drive is scheduled for October 5.',
    fullContent:
      'The Vizag Green Initiative organized a massive sunrise beach cleanup at RK Beach on September 21, 2026. Over 280 volunteers from schools, colleges, and local organizations participated in the two-hour drive. A total of 1.2 tonnes of plastic bottles, food wrappers, and other waste were collected and sent for recycling. The Greater Visakhapatnam Municipal Corporation (GVMC) supported the drive with gloves, bags, and waste collection vehicles. Breakfast and participation certificates were distributed to all volunteers. The next cleanup drive is scheduled for October 5 at Rushikonda Beach.',
    location: 'RK Beach, Visakhapatnam',
    date: 'Sep 21, 2026 · 4 hours ago',
    publishedDate: '21 Sep 2026',
    publishedTime: '8:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image:
      'https://images.pexels.com/photos/36713500/pexels-photo-36713500.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    source: 'Vizag Green Initiative',
    actionHref: '/community/events',
    actionLabel: 'Join Next Drive',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vgi-vizag',
      authorName: 'Vizag Green Initiative',
      authorVerification: 'organization-verified',
      accountType: 'Verified Organization',
    },
    event: {
      date: 'October 5, 2026',
      organizer: 'Vizag Green Initiative',
    },
  },
  {
    feedId: 'LSF-20260921-000019',
    type: 'announcement',
    cardVariant: 'announcement',
    displayMode: 'quiz',
    categoryLabel: 'Civic Quiz',
    title: 'Quiz: Do you know your RTI rights?',
    description:
      'Test your knowledge about the Right to Information Act. 3 questions to help you understand how to file RTI requests in Andhra Pradesh.',
    location: 'Andhra Pradesh',
    date: 'Sep 21, 2026 · 6 hours ago',
    publishedDate: '21 Sep 2026',
    publishedTime: '6:00 AM',
    trustBadge: 'verified-info',
    postVerification: 'verified-info',
    source: 'ManaCampus Civic Awareness Team',
    actionHref: '/legal#rti',
    actionLabel: 'Learn More',
    filterCategories: ['for-you', 'education'],
    author: {
      authorId: 'auth-lokasathi-civic',
      authorName: 'ManaCampus Civic Awareness',
      authorVerification: 'organization-verified',
      accountType: 'Platform Team',
    },
    quiz: {
      question: 'What is the fee for filing an RTI application in Andhra Pradesh?',
      options: [
        { id: 'a', label: '₹5', isCorrect: false },
        { id: 'b', label: '₹10', isCorrect: true },
        { id: 'c', label: '₹25', isCorrect: false },
        { id: 'd', label: '₹50', isCorrect: false },
      ],
      explanation:
        'The RTI application fee in Andhra Pradesh is ₹10. Below-poverty-line (BPL) cardholders are exempt from the fee. Applications can be filed online through the AP RTI portal or at any Mee Seva center.',
    },
  },
  {
    feedId: 'LSF-20260921-000020',
    type: 'community-event',
    cardVariant: 'standard',
    displayMode: 'form',
    categoryLabel: 'Volunteer Registration',
    title: 'Volunteer for Beach Cleanup — October 5 at Rushikonda',
    description:
      'Register to volunteer for the next beach cleanup drive. Gloves, bags, breakfast, and a participation certificate will be provided.',
    location: 'Rushikonda Beach, Visakhapatnam',
    date: 'Sep 21, 2026 · 7 hours ago',
    publishedDate: '21 Sep 2026',
    publishedTime: '5:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image:
      'https://images.pexels.com/photos/36713500/pexels-photo-36713500.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'Vizag Green Initiative',
    actionHref: '/community/events',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vgi-vizag',
      authorName: 'Vizag Green Initiative',
      authorVerification: 'organization-verified',
      accountType: 'Verified Organization',
    },
    form: {
      title: 'Volunteer Registration',
      description: 'Fill in your details to register for the October 5 beach cleanup at Rushikonda.',
      submitLabel: 'Confirm Registration',
      successMessage: 'You\'re registered! We\'ll send a reminder with meeting details closer to the event.',
      fields: [
        { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
        { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91-', required: true },
        { id: 'email', label: 'Email (optional)', type: 'email', placeholder: 'you@example.com' },
        { id: 'availability', label: 'Available Time', type: 'select', options: ['6:00 AM – 8:00 AM', '6:00 AM – 10:00 AM', '8:00 AM – 10:00 AM'], required: true },
        { id: 'consent', label: 'I agree to follow safety guidelines during the cleanup', type: 'checkbox', required: true },
      ],
    },
  },
  {
    feedId: 'LSF-20260921-000021',
    type: 'college-update',
    cardVariant: 'standard',
    displayMode: 'result',
    categoryLabel: 'Exam Results',
    title: 'AP ICET 2026 Results Declared — Check your rank now',
    description:
      'Andhra Pradesh Integrated Common Entrance Test (ICET) 2026 results have been declared. Enter your hall ticket number to check your rank and counselling eligibility.',
    location: 'Andhra Pradesh',
    date: 'Sep 21, 2026 · 3 hours ago',
    publishedDate: '21 Sep 2026',
    publishedTime: '9:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    source: 'Andhra University, Directorate of Admissions',
    actionHref: '/students#exams',
    actionLabel: 'Check Result',
    filterCategories: ['for-you', 'education'],
    author: {
      authorId: 'auth-au-admissions',
      authorName: 'AU Directorate of Admissions',
      authorVerification: 'official-government',
      accountType: 'University Admissions Office',
    },
    result: {
      label: 'AP ICET 2026',
      value: 'Results Available',
      status: 'declared',
      details: [
        'Counselling registration: September 25 – October 5, 2026',
        'Web counselling: October 8 – 15, 2026',
        'Certificate verification at designated help centers',
        'Seat allotment results: October 18, 2026',
      ],
      actionHref: '/students#exams',
      actionLabel: 'Enter Hall Ticket Number',
    },
  },
  {
    feedId: 'LSF-20260920-000022',
    type: 'government-update',
    cardVariant: 'government-update',
    displayMode: 'info-notification',
    categoryLabel: 'Counselling Schedule',
    title: 'AP EAPCET 2026 Phase 2 Counselling — Complete schedule released',
    description:
      'The Andhra Pradesh Engineering, Agriculture, and Pharmacy Common Entrance Test (EAPCET) Phase 2 counselling schedule has been released by APSCHE.',
    fullContent:
      'APSCHE has released the complete Phase 2 counselling schedule for AP EAPCET 2026. The process begins with certificate verification on September 28, followed by web options entry from October 1 to October 4. Seat allotment results will be published on October 8. Self-reporting and fee payment must be completed by October 12. Candidates who participated in Phase 1 but did not get a seat, as well as fresh candidates, are eligible. The full detailed notification is available on the APSCHE website. Help centers for certificate verification have been set up at AU Engineering College (Visakhapatnam), JNTU Kakinada, SV University (Tirupati), and Sri Krishnadevaraya University (Anantapur).',
    location: 'Andhra Pradesh',
    date: 'Sep 20, 2026 · 12 hours ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '4:00 PM',
    trustBadge: 'official',
    postVerification: 'official',
    image:
      'https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'APSCHE — Andhra Pradesh State Council of Higher Education',
    actionHref: '/students#admissions',
    actionLabel: 'View Full Schedule',
    filterCategories: ['for-you', 'education', 'government'],
    author: {
      authorId: 'auth-apsche',
      authorName: 'APSCHE',
      authorVerification: 'official-government',
      accountType: 'Government Council',
    },
    government: {
      department: 'AP State Council of Higher Education',
      effectiveDate: 'September 28, 2026',
      deadline: 'October 12, 2026',
    },
  },
  /* ── NEW DEMO POSTS ── */
  {
    feedId: 'LSF-20260930-N001',
    type: 'announcement',
    cardVariant: 'announcement',
    displayMode: 'standard',
    categoryLabel: 'Breaking News',
    title: 'Cyclone Alert: Visakhapatnam coast on yellow watch — residents advised to stay indoors',
    description:
      'IMD has issued a yellow alert for coastal Andhra Pradesh. Strong winds (50–60 km/h) and heavy rainfall expected on October 1–2. NDRF teams deployed at Bheemunipatnam and Rushikonda.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 30, 2026 · 1 hour ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '9:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'India Meteorological Department',
    actionHref: '/help/emergency-resources',
    actionLabel: 'Safety Tips',
    filterCategories: ['for-you', 'nearby', 'government'],
    author: {
      authorId: 'auth-imd-ap',
      authorName: 'India Meteorological Department',
      authorVerification: 'official-government',
      accountType: 'Central Government',
    },
    announcement: { alertType: 'emergency' },
  },
  {
    feedId: 'LSF-20260930-N002',
    type: 'scholarship',
    cardVariant: 'scholarship',
    displayMode: 'standard',
    categoryLabel: 'Scholarship',
    title: 'KVPY Fellowship 2026 — Apply Now for ₹1.25 lakh/year science fellowship',
    description:
      'Kishore Vaigyanik Protsahan Yojana — Government of India fellowship for Class 11, 12 and 1st year UG students in science streams. Merit-based cash award plus contingency grant.',
    location: 'Andhra Pradesh',
    date: 'Sep 30, 2026 · 2 hours ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '8:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'Department of Science & Technology, GoI',
    actionHref: '/student/scholarships',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'education', 'opportunities'],
    author: {
      authorId: 'auth-dst-goi',
      authorName: 'Dept. of Science & Technology',
      authorVerification: 'official-government',
      accountType: 'Central Government',
    },
    scholarship: {
      eligibility: 'Class 11/12 or 1st year UG, Science stream',
      amount: '₹1.25 lakh/year + contingency grant',
      lastDate: 'October 20, 2026',
    },
  },
  {
    feedId: 'LSF-20260930-N003',
    type: 'blood-request',
    cardVariant: 'blood-request',
    displayMode: 'standard',
    categoryLabel: 'Blood Requirement',
    title: 'O− blood needed urgently — 3 units at Appolo Hospital Vizag',
    description:
      'Patient undergoing cardiac surgery today. O− (universal donor) required immediately. Contact blood bank: +91-89105-44212.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 30, 2026 · 30 min ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '9:30 AM',
    trustBadge: 'needs-verification',
    postVerification: 'needs-verification',
    source: 'Apollo Hospital Visakhapatnam',
    actionHref: '/services/blood-donation',
    actionLabel: 'Donate Blood',
    filterCategories: ['for-you', 'nearby', 'health'],
    author: {
      authorId: 'auth-apollo-vizag',
      authorName: 'Apollo Hospital Vizag',
      authorVerification: 'organization-verified',
      accountType: 'Hospital',
    },
    blood: {
      bloodGroup: 'O-',
      hospital: 'Apollo Hospital Visakhapatnam',
      unitsRequired: 3,
      requiredDate: 'Sep 30, 2026 · Today',
      urgency: 'critical',
      contactPhone: '+91-89105-44212',
      distanceKm: 6.2,
      requesterInfo: 'Apollo Blood Bank — verified hospital request',
    },
    donorPerks: {
      eligible: true,
      items: ['Digital donation certificate', 'Eligible donor badge on profile', 'Donor spotlight for 1 day'],
      terms: 'Recognition issued after verified donation.',
    },
  },
  {
    feedId: 'LSF-20260930-N004',
    type: 'job',
    cardVariant: 'job',
    displayMode: 'standard',
    categoryLabel: 'Job Opening',
    title: 'GVMC Hiring — 80 Junior Engineers (Civil) | Apply by Oct 15',
    description:
      'Greater Visakhapatnam Municipal Corporation invites applications for Junior Engineer (Civil) posts. B.Tech/BE Civil required. Salary: ₹40,000–₹50,000/month. OBC/SC/ST reservations applicable.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 30, 2026 · 4 hours ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '6:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'GVMC HR Department',
    actionHref: '/student/jobs',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'jobs', 'opportunities', 'nearby'],
    author: {
      authorId: 'auth-gvmc-hr',
      authorName: 'GVMC — HR Department',
      authorVerification: 'official-government',
      accountType: 'Municipal Corporation',
    },
    job: {
      organization: 'Greater Visakhapatnam Municipal Corporation',
      qualification: 'B.Tech/BE Civil Engineering',
      salary: '₹40,000–₹50,000/month',
      lastDate: 'October 15, 2026',
    },
  },
  {
    feedId: 'LSF-20260930-N005',
    type: 'medical-camp',
    cardVariant: 'medical-camp',
    displayMode: 'standard',
    categoryLabel: 'Free Medical Camp',
    title: 'Free Diabetic Screening Camp — Register before Oct 3',
    description:
      'Blood sugar, HbA1c, and BMI tests free of cost. Conducted by Care Hospitals at YMCA Grounds, Visakhapatnam. Breakfast provided for all registered participants.',
    location: 'YMCA Grounds, Visakhapatnam',
    date: 'Sep 29, 2026 · 1 day ago',
    publishedDate: '29 Sep 2026',
    publishedTime: '11:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'Care Hospitals Visakhapatnam',
    actionHref: '/services/medical-camps',
    actionLabel: 'Register',
    filterCategories: ['for-you', 'nearby', 'health', 'community'],
    author: {
      authorId: 'auth-care-vizag',
      authorName: 'Care Hospitals Vizag',
      authorVerification: 'organization-verified',
      accountType: 'Hospital',
    },
    medicalCamp: {
      services: ['Blood sugar test', 'HbA1c', 'BMI screening', 'Diet counseling'],
      date: 'October 5, 2026',
      time: '8:00 AM – 1:00 PM',
      organizer: 'Care Hospitals',
    },
  },
  {
    feedId: 'LSF-20260929-N006',
    type: 'community-event',
    cardVariant: 'community-event',
    displayMode: 'standard',
    categoryLabel: 'Community Event',
    title: 'Vizag Marathon 2026 — Registrations Open | ₹5K, 10K & Half Marathon',
    description:
      'Annual Vizag Marathon returns on November 2, 2026. Categories: 5K fun run, 10K, and 21K half marathon. Medals, T-shirts, and energy kits for all finishers. Limited spots available.',
    location: 'VMRDA Grounds, Visakhapatnam',
    date: 'Sep 29, 2026 · 1 day ago',
    publishedDate: '29 Sep 2026',
    publishedTime: '10:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image: 'https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'Vizag Runners Club',
    actionHref: '/community/events',
    actionLabel: 'Register Now',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vrc-vizag',
      authorName: 'Vizag Runners Club',
      authorVerification: 'organization-verified',
      accountType: 'Sports Organization',
    },
    event: { date: 'November 2, 2026', organizer: 'Vizag Runners Club' },
  },
  {
    feedId: 'LSF-20260929-N007',
    type: 'government-update',
    cardVariant: 'government-update',
    displayMode: 'standard',
    categoryLabel: 'Government Scheme',
    title: 'PM Awas Yojana — 4,200 new houses sanctioned for Visakhapatnam district',
    description:
      'Under PMAY-Gramin, 4,200 housing units sanctioned for eligible Below Poverty Line families in Visakhapatnam rural areas. Beneficiaries will receive ₹1.2 lakh directly in their bank accounts.',
    location: 'Visakhapatnam, AP',
    date: 'Sep 29, 2026 · 8 hours ago',
    publishedDate: '29 Sep 2026',
    publishedTime: '3:00 PM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/8875626/pexels-photo-8875626.jpeg?auto=compress&cs=tinysrgb&h=400&w=800',
    source: 'Ministry of Rural Development, GoI',
    actionHref: '/government',
    actionLabel: 'Check Eligibility',
    filterCategories: ['for-you', 'government', 'nearby'],
    author: {
      authorId: 'auth-mord-goi',
      authorName: 'Ministry of Rural Development',
      authorVerification: 'official-government',
      accountType: 'Central Government',
    },
    government: { department: 'Ministry of Rural Development', effectiveDate: 'October 2026' },
  },
  /* ── IMAGE-ONLY POSTER (full-viewport) — Blood Donation Drive ── */
  {
    feedId: 'LSF-20260930-P001',
    type: 'blood-request',
    cardVariant: 'blood-request',
    displayMode: 'image-only',
    categoryLabel: 'Blood Donation',
    title: 'Blood Donation Camp — October 4, 2026',
    description: '',
    location: 'Town Hall, Visakhapatnam',
    date: 'Sep 30, 2026 · 2 hours ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '8:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/3881113/pexels-photo-3881113.jpeg?auto=compress&cs=tinysrgb&h=1600&w=900',
    source: 'Red Cross Society Vizag',
    actionHref: '/services/blood-donation',
    actionLabel: 'Register to Donate',
    filterCategories: ['for-you', 'nearby', 'health'],
    author: {
      authorId: 'auth-redcross-vizag',
      authorName: 'Red Cross Society Vizag',
      authorVerification: 'organization-verified',
      accountType: 'NGO',
    },
  },
  /* ── IMAGE-ONLY POSTER — Scholarship Apply Now ── */
  {
    feedId: 'LSF-20260930-P002',
    type: 'scholarship',
    cardVariant: 'scholarship',
    displayMode: 'image-only',
    categoryLabel: 'Scholarship',
    title: 'AP Merit Scholarship — Apply Now',
    description: '',
    location: 'Andhra Pradesh',
    date: 'Sep 30, 2026 · 3 hours ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '7:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&h=1600&w=900',
    source: 'Dept. of Social Welfare, AP',
    actionHref: '/student/scholarships',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'education', 'opportunities'],
    author: {
      authorId: 'auth-gov-ap-sw',
      authorName: 'Dept. of Social Welfare, AP',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
  },
  /* ── IMAGE-ONLY POSTER — Community Event Register ── */
  {
    feedId: 'LSF-20260930-P003',
    type: 'community-event',
    cardVariant: 'community-event',
    displayMode: 'image-only',
    categoryLabel: 'Community Event',
    title: 'Navaratri Cultural Programme — Register Free',
    description: '',
    location: 'Kalabhavan, Visakhapatnam',
    date: 'Sep 30, 2026 · 5 hours ago',
    publishedDate: '30 Sep 2026',
    publishedTime: '5:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image: 'https://images.pexels.com/photos/2168974/pexels-photo-2168974.jpeg?auto=compress&cs=tinysrgb&h=1600&w=900',
    source: 'Vizag Cultural Society',
    actionHref: '/community/events',
    actionLabel: 'Register Free',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-vcs-vizag',
      authorName: 'Vizag Cultural Society',
      authorVerification: 'organization-verified',
      accountType: 'Cultural Organization',
    },
    event: { date: 'October 3–12, 2026', organizer: 'Vizag Cultural Society' },
  },
  {
    feedId: 'LSF-20260920-IMG-001',
    type: 'community-event',
    cardVariant: 'community-event',
    displayMode: 'image-only',
    categoryLabel: 'Community Event',
    title: 'Beach Festival 2026 — Vizag',
    description: '',
    location: 'RK Beach, Visakhapatnam',
    date: 'Sep 20, 2026 · 1 hour ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '9:00 AM',
    trustBadge: 'verified-org',
    postVerification: 'verified-org',
    image:
      'https://images.pexels.com/photos/1654748/pexels-photo-1654748.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    source: 'GVMC',
    actionHref: '/community/events',
    actionLabel: 'Register',
    filterCategories: ['for-you', 'nearby', 'community'],
    author: {
      authorId: 'auth-gvmc-vizag',
      authorName: 'GVMC',
      authorVerification: 'official-government',
      accountType: 'Municipal Corporation',
    },
    event: {
      date: 'October 5, 2026',
      organizer: 'GVMC',
    },
  },
  {
    feedId: 'LSF-20260920-IMG-002',
    type: 'announcement',
    cardVariant: 'announcement',
    displayMode: 'image-only',
    categoryLabel: 'Announcement',
    title: 'Free Health Camp Poster',
    description: '',
    location: 'Gajuwaka, Visakhapatnam',
    date: 'Sep 20, 2026 · 3 hours ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '6:00 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image:
      'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    source: 'District Medical Office, Visakhapatnam',
    actionHref: '/services/medical-camps',
    actionLabel: 'Apply Now',
    filterCategories: ['for-you', 'nearby', 'health'],
    author: {
      authorId: 'auth-dmo-vizag',
      authorName: 'District Medical Office, Vizag',
      authorVerification: 'official-government',
      accountType: 'Government Department',
    },
  },
  {
    feedId: 'LSF-20260920-VID-001',
    type: 'announcement',
    cardVariant: 'standard',
    displayMode: 'full-screen-video',
    categoryLabel: 'Breaking News',
    title: 'CM announces ₹500 crore flood relief package for Visakhapatnam district',
    description:
      'Chief Minister addressed the press today announcing immediate release of ₹500 crore for flood-affected families. Each affected household will receive ₹25,000 compensation. Watch the full press conference.',
    location: 'Visakhapatnam, Andhra Pradesh',
    date: 'Sep 20, 2026 · 1 hour ago',
    publishedDate: '20 Sep 2026',
    publishedTime: '11:30 AM',
    trustBadge: 'official',
    postVerification: 'official',
    image:
      'https://images.pexels.com/photos/265979/pexels-photo-265979.jpeg?auto=compress&cs=tinysrgb&h=400&w=600',
    source: 'Andhra Pradesh CMO',
    actionHref: '/government',
    actionLabel: 'View Details',
    filterCategories: ['for-you', 'government', 'nearby'],
    author: {
      authorId: 'auth-cmo-ap',
      authorName: 'AP Chief Minister Office',
      authorVerification: 'official-government',
      accountType: 'Official Government Account',
    },
    video: {
      src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      poster:
        'https://images.pexels.com/photos/265979/pexels-photo-265979.jpeg?auto=compress&cs=tinysrgb&h=400&w=600',
      duration: '2:34',
    },
    isTrending: true,
  },
];

export function getFilteredFeeds(filter: FeedFilterCategory): FeedPost[] {
  if (filter === 'for-you') return [featuredFeedItem, ...feedPosts];
  return feedPosts.filter((p) => p.filterCategories.includes(filter));
}

export const allFeedPosts: FeedPost[] = [featuredFeedItem, ...feedPosts];

export function getFeedById(feedId: string): FeedPost | undefined {
  return allFeedPosts.find((p) => p.feedId === feedId);
}

export function getFeedsByIds(feedIds: string[]): FeedPost[] {
  return feedIds
    .map((id) => allFeedPosts.find((p) => p.feedId === id))
    .filter((p): p is FeedPost => Boolean(p));
}
