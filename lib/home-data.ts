import type { LucideIcon } from 'lucide-react';
import {
  Landmark,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Scale,
  Users,
  Building2,
  CalendarDays,
  Droplet,
  Stethoscope,
  PawPrint,
  UtensilsCrossed,
  FileText,
  type LucideIcon as LI,
} from 'lucide-react';
import type { TrustBadgeType } from '@/components/trust/trust-badge';
import {
  governmentServices,
  scholarships,
  jobListings,
  bloodRequests,
  legalResources,
  healthResources,
  communityEvents,
  volunteerOpportunities,
  organizations,
} from '@/lib/mock-data';

export type FeedCategory =
  | 'government-update'
  | 'scholarship'
  | 'job'
  | 'blood-request'
  | 'medical-camp'
  | 'legal-info'
  | 'community-event'
  | 'organization-update'
  | 'animal-welfare'
  | 'annadanam'
  | 'health-resource';

export interface FeedItem {
  id: string;
  title: string;
  teluguTitle?: string;
  category: FeedCategory;
  categoryLabel: string;
  location?: string;
  date?: string;
  description: string;
  trustBadge: TrustBadgeType;
  actionLabel: string;
  actionHref: string;
  meta?: string;
}

export interface NearbyItem {
  id: string;
  title: string;
  category: string;
  categoryIcon: LucideIcon;
  location: string;
  distance: string;
  description: string;
  trustBadge: TrustBadgeType;
  actionHref: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  category: string;
  categoryIcon: LucideIcon;
  provider: string;
  location: string;
  meta: string;
  trustBadge: TrustBadgeType;
  actionHref: string;
}

export interface TrustedInfoItem {
  id: string;
  title: string;
  teluguTitle?: string;
  category: string;
  categoryIcon: LucideIcon;
  description: string;
  trustBadge: TrustBadgeType;
  actionHref: string;
}

export interface OrganizationItem {
  id: string;
  name: string;
  teluguName?: string;
  category: string;
  categoryIcon: LucideIcon;
  description: string;
  location: string;
  memberCount?: number;
  trustBadge: TrustBadgeType;
  actionHref: string;
}

export interface CommunityItem {
  id: string;
  title: string;
  teluguTitle?: string;
  type: string;
  typeIcon: LucideIcon;
  date: string;
  time: string;
  location: string;
  description: string;
  participantsRegistered: number;
  maxParticipants?: number;
  trustBadge: TrustBadgeType;
  actionHref: string;
}

const categoryConfig: Record<
  FeedCategory,
  { label: string; icon: LucideIcon; action: string; href: string }
> = {
  'government-update': {
    label: 'Government',
    icon: Landmark,
    action: 'View Scheme',
    href: '/government',
  },
  scholarship: {
    label: 'Scholarship',
    icon: GraduationCap,
    action: 'Apply Now',
    href: '/student/scholarships',
  },
  job: {
    label: 'Job',
    icon: Briefcase,
    action: 'View Details',
    href: '/student/jobs',
  },
  'blood-request': {
    label: 'Blood Request',
    icon: Droplet,
    action: 'Donate Now',
    href: '/help#blood',
  },
  'medical-camp': {
    label: 'Medical Camp',
    icon: Stethoscope,
    action: 'Register',
    href: '/health#medical-camps',
  },
  'legal-info': {
    label: 'Legal',
    icon: Scale,
    action: 'Read More',
    href: '/legal',
  },
  'community-event': {
    label: 'Event',
    icon: CalendarDays,
    action: 'Join Event',
    href: '/community/events',
  },
  'organization-update': {
    label: 'Organization',
    icon: Building2,
    action: 'View Profile',
    href: '/organizations',
  },
  'animal-welfare': {
    label: 'Animal Welfare',
    icon: PawPrint,
    action: 'Get Involved',
    href: '/services/animal-welfare',
  },
  annadanam: {
    label: 'Annadanam',
    icon: UtensilsCrossed,
    action: 'Volunteer',
    href: '/services/annadanam',
  },
  'health-resource': {
    label: 'Health',
    icon: HeartPulse,
    action: 'Learn More',
    href: '/health#resources',
  },
};

export function getCategoryConfig(category: FeedCategory) {
  return categoryConfig[category];
}

export function getFeedItems(): FeedItem[] {
  const items: FeedItem[] = [];

  for (const svc of governmentServices) {
    items.push({
      id: svc.id,
      title: svc.title,
      teluguTitle: svc.teluguTitle,
      category: 'government-update',
      categoryLabel: categoryConfig['government-update'].label,
      description: svc.description,
      trustBadge: svc.trustBadge,
      actionLabel: categoryConfig['government-update'].action,
      actionHref: '/government#schemes',
      meta: svc.department,
    });
  }

  for (const sch of scholarships) {
    items.push({
      id: sch.id,
      title: sch.name,
      teluguTitle: sch.teluguName,
      category: 'scholarship',
      categoryLabel: categoryConfig.scholarship.label,
      description: `${sch.amount} · ${sch.provider}`,
      trustBadge: sch.trustBadge,
      actionLabel: categoryConfig.scholarship.action,
      actionHref: '/student/scholarships',
      date: `Deadline: ${sch.deadline}`,
      meta: sch.category,
    });
  }

  for (const job of jobListings) {
    items.push({
      id: job.id,
      title: job.title,
      category: 'job',
      categoryLabel: categoryConfig.job.label,
      description: `${job.organization} · ${job.type}`,
      trustBadge: job.trustBadge,
      actionLabel: categoryConfig.job.action,
      actionHref: '/student/jobs',
      location: job.location,
      meta: job.salaryRange,
      date: 'Posted recently',
    });
  }

  for (const blood of bloodRequests) {
    items.push({
      id: blood.id,
      title: `${blood.bloodGroup} blood needed — ${blood.unitsNeeded} unit(s)`,
      category: 'blood-request',
      categoryLabel: categoryConfig['blood-request'].label,
      description: `${blood.hospital}, ${blood.city}`,
      trustBadge: blood.trustBadge,
      actionLabel: categoryConfig['blood-request'].action,
      actionHref: '/services/blood-donation',
      location: `${blood.city}, ${blood.district}`,
      meta: `Urgency: ${blood.urgency}`,
    });
  }

  for (const legal of legalResources) {
    items.push({
      id: legal.id,
      title: legal.title,
      teluguTitle: legal.teluguTitle,
      category: 'legal-info',
      categoryLabel: categoryConfig['legal-info'].label,
      description: legal.summary,
      trustBadge: legal.trustBadge,
      actionLabel: categoryConfig['legal-info'].action,
      actionHref: '/legal',
      meta: legal.category,
    });
  }

  for (const health of healthResources) {
    items.push({
      id: health.id,
      title: health.title,
      teluguTitle: health.teluguTitle,
      category: 'health-resource',
      categoryLabel: categoryConfig['health-resource'].label,
      description: health.description,
      trustBadge: health.trustBadge,
      actionLabel: categoryConfig['health-resource'].action,
      actionHref: '/health#resources',
      meta: health.category,
    });
  }

  for (const evt of communityEvents) {
    const isAnnadanam = evt.type === 'annadanam';
    items.push({
      id: evt.id,
      title: evt.title,
      teluguTitle: evt.teluguTitle,
      category: isAnnadanam ? 'annadanam' : 'community-event',
      categoryLabel: isAnnadanam
        ? categoryConfig.annadanam.label
        : categoryConfig['community-event'].label,
      description: evt.description,
      trustBadge: evt.trustBadge,
      actionLabel: isAnnadanam
        ? categoryConfig.annadanam.action
        : categoryConfig['community-event'].action,
      actionHref: isAnnadanam ? '/services/annadanam' : '/community/events',
      location: `${evt.city}, ${evt.district}`,
      date: `${evt.date} · ${evt.time}`,
      meta: `${evt.participantsRegistered}/${evt.maxParticipants ?? '?'} registered`,
    });
  }

  return items;
}

export function getFeedItemsByTab(tab: string): FeedItem[] {
  const all = getFeedItems();
  switch (tab) {
    case 'nearby':
      return all.filter((i) =>
        i.location?.includes('Visakhapatnam')
      );
    case 'latest':
      return all.slice().reverse();
    case 'students':
      return all.filter(
        (i) => i.category === 'scholarship' || i.category === 'job'
      );
    case 'community':
      return all.filter(
        (i) =>
          i.category === 'community-event' ||
          i.category === 'annadanam' ||
          i.category === 'animal-welfare'
      );
    default:
      return all;
  }
}

export function getNearbyItems(): NearbyItem[] {
  const items: NearbyItem[] = [];

  for (const evt of communityEvents.filter((e) => e.city === 'Visakhapatnam')) {
    const iconMap: Record<string, LucideIcon> = {
      annadanam: UtensilsCrossed,
      'cleanup-drive': CalendarDays,
      'blood-camp': Droplet,
    };
    items.push({
      id: evt.id,
      title: evt.title,
      category: evt.type,
      categoryIcon: iconMap[evt.type] ?? CalendarDays,
      location: evt.location,
      distance: '2–8 km',
      description: evt.description,
      trustBadge: evt.trustBadge,
      actionHref: '/community/events',
    });
  }

  for (const blood of bloodRequests.filter((b) => b.city === 'Visakhapatnam')) {
    items.push({
      id: blood.id,
      title: `${blood.bloodGroup} blood — ${blood.unitsNeeded} unit(s) needed`,
      category: 'Blood Support',
      categoryIcon: Droplet,
      location: blood.hospital,
      distance: '3 km',
      description: `Contact: ${blood.contactPhone}`,
      trustBadge: blood.trustBadge,
      actionHref: '/services/blood-donation',
    });
  }

  for (const vol of volunteerOpportunities.filter((v) =>
    v.location.includes('Visakhapatnam')
  )) {
    items.push({
      id: vol.id,
      title: vol.title,
      category: vol.cause,
      categoryIcon: Users,
      location: vol.location,
      distance: '5–15 km',
      description: vol.description,
      trustBadge: vol.trustBadge,
      actionHref: '/volunteer/opportunities',
    });
  }

  return items;
}

export function getOpportunities(): OpportunityItem[] {
  const items: OpportunityItem[] = [];

  for (const sch of scholarships) {
    items.push({
      id: sch.id,
      title: sch.name,
      category: 'Scholarship',
      categoryIcon: GraduationCap,
      provider: sch.provider,
      location: 'Andhra Pradesh',
      meta: `${sch.amount} · Deadline: ${sch.deadline}`,
      trustBadge: sch.trustBadge,
      actionHref: '/student/scholarships',
    });
  }

  for (const job of jobListings) {
    items.push({
      id: job.id,
      title: job.title,
      category: job.type === 'volunteer' ? 'Volunteer' : 'Job',
      categoryIcon: job.type === 'volunteer' ? Users : Briefcase,
      provider: job.organization,
      location: job.location,
      meta: job.salaryRange ?? job.type,
      trustBadge: job.trustBadge,
      actionHref: '/student/jobs',
    });
  }

  for (const vol of volunteerOpportunities) {
    items.push({
      id: vol.id,
      title: vol.title,
      category: 'Volunteer',
      categoryIcon: Users,
      provider: vol.organization,
      location: vol.location,
      meta: `${vol.cause} · ${vol.commitment}`,
      trustBadge: vol.trustBadge,
      actionHref: '/volunteer/opportunities',
    });
  }

  return items;
}

export function getTrustedInfo(): TrustedInfoItem[] {
  const items: TrustedInfoItem[] = [];

  for (const svc of governmentServices) {
    items.push({
      id: svc.id,
      title: svc.title,
      teluguTitle: svc.teluguTitle,
      category: 'Government Scheme',
      categoryIcon: Landmark,
      description: svc.description,
      trustBadge: svc.trustBadge,
      actionHref: '/student/government-schemes',
    });
  }

  for (const legal of legalResources) {
    items.push({
      id: legal.id,
      title: legal.title,
      teluguTitle: legal.teluguTitle,
      category: 'Legal Resource',
      categoryIcon: Scale,
      description: legal.summary,
      trustBadge: legal.trustBadge,
      actionHref: '/legal',
    });
  }

  for (const health of healthResources) {
    items.push({
      id: health.id,
      title: health.title,
      teluguTitle: health.teluguTitle,
      category: 'Health Resource',
      categoryIcon: HeartPulse,
      description: health.description,
      trustBadge: health.trustBadge,
      actionHref: '/health',
    });
  }

  return items;
}

export function getOrganizations(): OrganizationItem[] {
  return organizations.map((org) => {
    const iconMap: Record<string, LucideIcon> = {
      ngo: Building2,
      healthcare: HeartPulse,
      community: Users,
      'animal-welfare': PawPrint,
      annadanam: UtensilsCrossed,
      education: GraduationCap,
      'legal-aid': Scale,
      government: Landmark,
    };
    return {
      id: org.id,
      name: org.name,
      teluguName: org.teluguName,
      category: org.category,
      categoryIcon: iconMap[org.category] ?? Building2,
      description: org.description,
      location: `${org.location.city}, ${org.location.state}`,
      memberCount: org.memberCount,
      trustBadge: org.trustBadge,
      actionHref: '/organizations',
    };
  });
}

export function getCommunityItems(): CommunityItem[] {
  const iconMap: Record<string, LucideIcon> = {
    annadanam: UtensilsCrossed,
    'cleanup-drive': CalendarDays,
    'blood-camp': Droplet,
    awareness: FileText,
    workshop: Users,
    volunteer: Users,
    'animal-welfare': PawPrint,
  };

  return communityEvents.map((evt) => ({
    id: evt.id,
    title: evt.title,
    teluguTitle: evt.teluguTitle,
    type: evt.type,
    typeIcon: iconMap[evt.type] ?? CalendarDays,
    date: evt.date,
    time: evt.time,
    location: `${evt.location}, ${evt.city}`,
    description: evt.description,
    participantsRegistered: evt.participantsRegistered,
    maxParticipants: evt.maxParticipants,
    trustBadge: evt.trustBadge,
    actionHref: '/community/events',
  }));
}

export const quickDiscoveryCategories = [
  { label: 'Help', teluguLabel: 'సహాయం', href: '/help', icon: 'LifeBuoy' as const },
  { label: 'Students', teluguLabel: 'విద్యార్థులు', href: '/students', icon: 'GraduationCap' as const },
  { label: 'Government', teluguLabel: 'ప్రభుత్వం', href: '/government', icon: 'Landmark' as const },
  { label: 'Legal', teluguLabel: 'న్యాయం', href: '/legal', icon: 'Scale' as const },
  { label: 'Health', teluguLabel: 'ఆరోగ్యం', href: '/health', icon: 'HeartPulse' as const },
  { label: 'Jobs', teluguLabel: 'ఉద్యోగాలు', href: '/student/jobs', icon: 'Briefcase' as const },
  { label: 'Scholarships', teluguLabel: 'వృత్తులు', href: '/student/scholarships', icon: 'GraduationCap' as const },
  { label: 'Community', teluguLabel: 'సంఘం', href: '/community', icon: 'Users' as const },
  { label: 'Organizations', teluguLabel: 'సంస్థలు', href: '/organizations', icon: 'Building2' as const },
  { label: 'Events', teluguLabel: 'కార్యక్రమాలు', href: '/events', icon: 'CalendarDays' as const },
];

export type HomeRole = 'student' | 'volunteer' | 'both';

export interface QuickActionItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  color: string;
}

export const studentQuickActions: QuickActionItem[] = [
  { id: 'exams-results', label: 'Exams & Results', href: '/student/exams-results', icon: 'FileText', color: 'blue' },
  { id: 'cets-admissions', label: 'CETs, Counselling & Admissions', href: '/student/cets-admissions', icon: 'CalendarDays', color: 'green' },
  { id: 'scholarships-perks', label: 'Scholarships & Perks', href: '/student/scholarships-perks', icon: 'Award', color: 'amber' },
  { id: 'jobs-internships', label: 'Jobs & Internships', href: '/student/jobs-internships', icon: 'Briefcase', color: 'rose' },
  { id: 'cert-courses', label: 'Online Courses & Certificates', href: '/student/online-courses', icon: 'FileCheck', color: 'cyan' },
  { id: 'institutes', label: 'Institutes', href: '/student/institutes', icon: 'Building2', color: 'violet' },
];

export const volunteerQuickActions: QuickActionItem[] = [
  { id: 'blood', label: 'Blood Donation', href: '/services/blood-donation', icon: 'Droplet', color: 'rose' },
  { id: 'annadanam', label: 'Annadanam', href: '/services/annadanam', icon: 'UtensilsCrossed', color: 'amber' },
  { id: 'medical-camps', label: 'Medical Camps', href: '/services/medical-camps', icon: 'Stethoscope', color: 'cyan' },
  { id: 'volunteer', label: 'Volunteer', href: '/volunteer/opportunities', icon: 'HandHeart', color: 'green' },
  { id: 'drives', label: 'Donation Drives', href: '/volunteer/donation-drives', icon: 'Gift', color: 'violet' },
  { id: 'animal-welfare', label: 'Animal Welfare', href: '/services/animal-welfare', icon: 'PawPrint', color: 'blue' },
  { id: 'events', label: 'Community Events', href: '/community/events', icon: 'CalendarDays', color: 'amber' },
]

export const bothQuickActions: QuickActionItem[] = [
  { id: 'colleges', label: 'Colleges', href: '/student/colleges', icon: 'GraduationCap', color: 'violet' },
  { id: 'scholarships', label: 'Scholarships', href: '/student/scholarships', icon: 'Award', color: 'amber' },
  { id: 'jobs', label: 'Jobs & Internships', href: '/student/jobs', icon: 'Briefcase', color: 'rose' },
  { id: 'admissions', label: 'Admissions', href: '/student/admissions', icon: 'FileText', color: 'blue' },
  { id: 'schemes', label: 'Govt Schemes', href: '/student/government-schemes', icon: 'Landmark', color: 'green' },
  { id: 'certificates', label: 'Certificates', href: '/student/certificate-courses', icon: 'FileCheck', color: 'cyan' },
  { id: 'blood', label: 'Blood Donation', href: '/services/blood-donation', icon: 'Droplet', color: 'rose' },
  { id: 'annadanam', label: 'Annadanam', href: '/services/annadanam', icon: 'UtensilsCrossed', color: 'amber' },
  { id: 'medical-camps', label: 'Medical Camps', href: '/services/medical-camps', icon: 'Stethoscope', color: 'cyan' },
  { id: 'volunteer', label: 'Volunteer', href: '/volunteer/opportunities', icon: 'HandHeart', color: 'green' },
];

export function getQuickActions(role: HomeRole): QuickActionItem[] {
  if (role === 'student') return studentQuickActions;
  if (role === 'volunteer') return volunteerQuickActions;
  return bothQuickActions;
}

export interface NearbyOpportunity {
  id: string;
  title: string;
  category: string;
  location: string;
  distance: string;
  date?: string;
  href: string;
  icon: string;
}

export interface RecommendedItem {
  id: string;
  title: string;
  category: string;
  provider: string;
  meta: string;
  href: string;
  icon: string;
}

export const studentRecommended: RecommendedItem[] = [
  { id: 'rec1', title: 'AP Social Welfare Scholarship', category: 'Scholarship', provider: 'Govt of AP', meta: '₹20,000/yr · Deadline Oct 31', href: '/student/scholarships', icon: 'Award' },
  { id: 'rec2', title: 'Community Health Worker (ASHA)', category: 'Job', provider: 'District Health Office', meta: '₹12,000–15,000/mo', href: '/student/jobs', icon: 'Briefcase' },
  { id: 'rec3', title: 'B.Tech Admissions — AU', category: 'College', provider: 'Andhra University', meta: '2026–27 Batch', href: '/student/admissions', icon: 'GraduationCap' },
  { id: 'rec4', title: 'Data Science Internship', category: 'Internship', provider: 'Tech Mahindra', meta: '6 months · Stipend ₹15k', href: '/student/internships', icon: 'Briefcase' },
];

export const volunteerRecommended: RecommendedItem[] = [
  { id: 'rec1', title: 'Temple Annadanam Volunteer', category: 'Volunteer', provider: 'Simhachalam Trust', meta: 'Weekly · 2 hrs', href: '/volunteer/opportunities', icon: 'HandHeart' },
  { id: 'rec2', title: 'Blood Donation Camp', category: 'Blood Drive', provider: 'Indian Red Cross', meta: 'Sep 25 · RK Beach', href: '/services/blood-donation', icon: 'Droplet' },
  { id: 'rec3', title: 'Free Eye Check-up Camp', category: 'Medical Camp', provider: 'LV Prasad Eye Institute', meta: 'Sep 28 · Gajuwaka', href: '/services/medical-camps', icon: 'Stethoscope' },
  { id: 'rec4', title: 'Animal Rescue Volunteer', category: 'Animal Welfare', provider: 'Vizag Animal Trust', meta: 'Flexible · Weekends', href: '/services/animal-welfare', icon: 'PawPrint' },
];

export function getRecommended(role: HomeRole): RecommendedItem[] {
  if (role === 'student') return studentRecommended;
  if (role === 'volunteer') return volunteerRecommended;
  return [...studentRecommended.slice(0, 2), ...volunteerRecommended.slice(0, 2)];
}

export const studentNearby: NearbyOpportunity[] = [
  { id: 'sn1', title: 'Andhra University — Open Day', category: 'College', location: 'Waltair, Visakhapatnam', distance: '3 km', date: 'Sep 28, 2026', href: '/student/colleges', icon: 'GraduationCap' },
  { id: 'sn2', title: 'Scholarship Awareness Workshop', category: 'Workshop', location: 'AU Engineering Block', distance: '4 km', date: 'Sep 30, 2026', href: '/student/scholarships', icon: 'Award' },
  { id: 'sn3', title: 'Tech Mahindra Campus Drive', category: 'Job Drive', location: 'Rushikonda, Visakhapatnam', distance: '7 km', date: 'Oct 5, 2026', href: '/student/jobs', icon: 'Briefcase' },
  { id: 'sn4', title: 'Skill India Training Program', category: 'Training', location: 'MVP Colony, Visakhapatnam', distance: '5 km', date: 'Oct 10, 2026', href: '/student/certificate-courses', icon: 'FileText' },
];

export const volunteerNearby: NearbyOpportunity[] = [
  { id: 'nb1', title: 'B+ blood needed — 2 units', category: 'Blood Request', location: 'King George Hospital, Visakhapatnam', distance: '3 km', date: 'Urgent', href: '/services/blood-donation', icon: 'Droplet' },
  { id: 'nb2', title: 'Annadanam at Simhachalam Temple', category: 'Annadanam', location: 'Simhachalam, Visakhapatnam', distance: '6 km', date: 'Sep 22, 2026', href: '/services/annadanam', icon: 'UtensilsCrossed' },
  { id: 'nb3', title: 'Free Eye Check-up Camp', category: 'Medical Camp', location: 'ZPHS Gajuwaka, Visakhapatnam', distance: '8 km', date: 'Sep 28, 2026', href: '/services/medical-camps', icon: 'Stethoscope' },
  { id: 'nb4', title: 'Beach Cleanup Volunteer Drive', category: 'Volunteer Drive', location: 'RK Beach, Visakhapatnam', distance: '4 km', date: 'Sep 25, 2026', href: '/volunteer/donation-drives', icon: 'HandHeart' },
  { id: 'nb5', title: 'Community Health Awareness Event', category: 'Community Event', location: 'MVP Colony, Visakhapatnam', distance: '5 km', date: 'Sep 30, 2026', href: '/community/events', icon: 'CalendarDays' },
];

export function getNearbyOpportunities(role: HomeRole): NearbyOpportunity[] {
  if (role === 'student') return studentNearby;
  if (role === 'volunteer') return volunteerNearby;
  return [...studentNearby.slice(0, 2), ...volunteerNearby.slice(0, 3)];
}

export interface NearbyInstitution {
  id: string;
  name: string;
  type: string;
  location: string;
  distance: string;
  href: string;
  icon: string;
}

export const nearbyInstitutions: NearbyInstitution[] = [
  { id: 'ni-1', name: 'Andhra University', type: 'University', location: 'Waltair, Visakhapatnam', distance: '3 km', href: '/student/colleges/col-1', icon: 'GraduationCap' },
  { id: 'ni-2', name: 'Lankapalli Bullayya College', type: 'Degree College', location: 'MVP Colony, Visakhapatnam', distance: '4 km', href: '/student/colleges', icon: 'Building2' },
  { id: 'ni-3', name: 'Gayatri Vidya Parishad College of Engineering', type: 'Engineering College', location: 'Madhurawada, Visakhapatnam', distance: '7 km', href: '/student/colleges/col-2', icon: 'Building2' },
  { id: 'ni-4', name: 'Mrs. AVN College', type: 'Degree College', location: 'Visakhapatnam', distance: '5 km', href: '/student/colleges/col-3', icon: 'Building2' },
  { id: 'ni-5', name: 'Andhra Medical College', type: 'Medical College', location: 'Visakhapatnam', distance: '6 km', href: '/student/colleges/col-4', icon: 'HeartPulse' },
  { id: 'ni-6', name: 'Damodaram Sanjivayya National Law University', type: 'Law University', location: 'Visakhapatnam', distance: '8 km', href: '/student/colleges/col-5', icon: 'Landmark' },
  { id: 'ni-7', name: 'Govt ITI Visakhapatnam', type: 'ITI', location: 'Dwaraka Nagar, Visakhapatnam', distance: '5 km', href: '/student/institutions', icon: 'Building2' },
  { id: 'ni-8', name: 'Govt Polytechnic Visakhapatnam', type: 'Polytechnic', location: 'Gajuwaka, Visakhapatnam', distance: '10 km', href: '/student/institutions', icon: 'Building2' },
];

export interface ProgressItem {
  id: string;
  label: string;
  value: number;
  max: number;
  icon: string;
}

export const studentProgressItems: ProgressItem[] = [
  { id: 'p1', label: 'Profile Completion', value: 80, max: 100, icon: 'UserCheck' },
  { id: 'p2', label: 'Saved Opportunities', value: 12, max: 50, icon: 'Bookmark' },
  { id: 'p3', label: 'Applications', value: 3, max: 10, icon: 'FileText' },
  { id: 'p4', label: 'Courses Enrolled', value: 2, max: 5, icon: 'GraduationCap' },
  { id: 'p5', label: 'Certificates Earned', value: 2, max: 10, icon: 'Award' },
];

export const volunteerProgressItems: ProgressItem[] = [
  { id: 'p1', label: 'Profile Completion', value: 80, max: 100, icon: 'UserCheck' },
  { id: 'p2', label: 'Saved Opportunities', value: 8, max: 50, icon: 'Bookmark' },
  { id: 'p3', label: 'Volunteer Hours', value: 24, max: 100, icon: 'Clock' },
  { id: 'p4', label: 'Drives Joined', value: 5, max: 20, icon: 'HandHeart' },
  { id: 'p5', label: 'Lives Impacted', value: 150, max: 500, icon: 'HeartPulse' },
];

export function getProgressItems(role: HomeRole): ProgressItem[] {
  if (role === 'student') return studentProgressItems;
  if (role === 'volunteer') return volunteerProgressItems;
  return [
    ...studentProgressItems.slice(0, 3),
    ...volunteerProgressItems.slice(3),
  ];
}

export const heroImages: Record<HomeRole, string> = {
  student: 'https://images.pexels.com/photos/39006532/pexels-photo-39006532.jpeg?auto=compress&cs=tinysrgb&h=400&w=940',
  volunteer: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&h=400&w=940',
  both: 'https://images.pexels.com/photos/6646926/pexels-photo-6646926.jpeg?auto=compress&cs=tinysrgb&h=400&w=940',
};

export const exampleSearches = [
  'Scholarship',
  'Government Scheme',
  'Legal Help',
  'Blood',
  'Job',
  'Medical Camp',
];

export interface CarouselSlide {
  id: string;
  title: string;
  teluguTitle?: string;
  description: string;
  category: string;
  categoryColor: string;
  image: string;
  href: string;
  trustBadge: TrustBadgeType;
}

export interface HomeAnnouncement {
  id: string;
  title: string;
  description?: string;
  category: string;
  image?: string;
  largeImage?: boolean;
  urgent?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export const homeAnnouncements: HomeAnnouncement[] = [
  {
    id: 'ann-2026-09-pension',
    title: 'YSR Pension Kanuka — Monthly ₹2,250 for eligible citizens',
    description:
      'Old age, widow, and disabled pensions. Apply at your nearest Sachivalayam or online before October 15.',
    category: 'Government Update',
    image:
      'https://images.pexels.com/photos/38958648/pexels-photo-38958648.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ctaLabel: 'Apply Now',
    ctaHref: '/government',
  },
];

export const featuredSlides: CarouselSlide[] = [
  {
    id: 'slide-1',
    title: 'YSR Pension Kanuka — Monthly ₹2,250 for eligible citizens',
    teluguTitle: 'వైఎస్ఆర్ పెన్షన్ కనుక',
    description: 'Old age, widow, and disabled pensions. Apply at your nearest Sachivalayam or online.',
    category: 'Government Update',
    categoryColor: 'bg-secondary',
    image: 'https://images.pexels.com/photos/38958648/pexels-photo-38958648.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/government',
    trustBadge: 'official',
  },
  {
    id: 'slide-2',
    title: 'AP Social Welfare Scholarship — Up to ₹20,000/year',
    teluguTitle: 'ఎపి సామాజిక సంక్షేమ వృత్తి',
    description: 'SC/ST students with family income below ₹2 lakh — deadline October 31.',
    category: 'Scholarship',
    categoryColor: 'bg-primary',
    image: 'https://images.pexels.com/photos/38431957/pexels-photo-38431957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/student/scholarships',
    trustBadge: 'official',
  },
  {
    id: 'slide-3',
    title: 'B+ blood needed — 2 units at King George Hospital',
    teluguTitle: 'B+ రక్తం అవసరం',
    description: 'Critical urgency. Contact +91-98480-11223 if you can donate.',
    category: 'Blood Requirement',
    categoryColor: 'bg-destructive',
    image: 'https://images.pexels.com/photos/37553374/pexels-photo-37553374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/services/blood-donation',
    trustBadge: 'needs-verification',
  },
  {
    id: 'slide-4',
    title: 'Free Eye Check-up & Cataract Screening Camp',
    teluguTitle: 'కంటి పరీక్ష శిబిరం',
    description: 'September 28 at ZPHS Gajuwaka. Free spectacles for eligible patients.',
    category: 'Medical Camp',
    categoryColor: 'bg-success',
    image: 'https://images.pexels.com/photos/33029347/pexels-photo-33029347.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/services/medical-camps',
    trustBadge: 'verified-org',
  },
  {
    id: 'slide-5',
    title: 'Community Health Worker (ASHA) — Full-time position',
    teluguTitle: 'ఆశా ఉద్యోగం',
    description: '₹12,000–₹15,000/month + incentives. Apply at District Health Office, Visakhapatnam.',
    category: 'Job Opportunity',
    categoryColor: 'bg-secondary',
    image: 'https://images.pexels.com/photos/7581111/pexels-photo-7581111.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/student/jobs',
    trustBadge: 'official',
  },
  {
    id: 'slide-6',
    title: 'Annadanam at Simhachalam Temple — Sept 22',
    teluguTitle: 'సింహాచలం ఆలయంలో అన్నదానం',
    description: 'Volunteer to serve free meals to 500+ devotees. 45/100 registered.',
    category: 'Community Event',
    categoryColor: 'bg-accent',
    image: 'https://images.pexels.com/photos/5909876/pexels-photo-5909876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    href: '/services/annadanam',
    trustBadge: 'community',
  },
];
