import type { LucideIcon } from 'lucide-react';
import {
  Droplet,
  GraduationCap,
  CalendarDays,
  Users,
  HeartPulse,
  Clock,
  Landmark,
  Briefcase,
} from 'lucide-react';

export type UpdatePriority = 'low' | 'important' | 'urgent';

export type UpdateCategory =
  | 'blood-request'
  | 'scholarship'
  | 'exam'
  | 'community-event'
  | 'volunteer'
  | 'government'
  | 'health'
  | 'job'
  | 'deadline';

export interface SmartUpdate {
  id: string;
  type: UpdateCategory;
  priority: UpdatePriority;
  title: string;
  message: string;
  timestamp: number;
  category: string;
  location?: string;
  expiryTime?: number;
  read: boolean;
  dismissed: boolean;
  actionUrl: string;
  actionLabel: string;
  icon: LucideIcon;
  roles: ('student' | 'volunteer')[];
}

const now = Date.now();
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

export const smartUpdateTemplates: Omit<SmartUpdate, 'read' | 'dismissed'>[] = [
  {
    id: 'su-blood-vizag',
    type: 'blood-request',
    priority: 'urgent',
    title: 'O+ blood needed nearby',
    message: '2 units required at King George Hospital — critical urgency',
    timestamp: now - 2 * HOUR,
    category: 'Blood Request',
    location: 'Visakhapatnam',
    expiryTime: now + 6 * HOUR,
    actionUrl: '/services/blood-donation',
    actionLabel: 'View Request',
    icon: Droplet,
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-lawcet-deadline',
    type: 'exam',
    priority: 'urgent',
    title: 'LAWCET counselling — Registration closes today',
    message: 'Final day to register. Closes at 5 PM.',
    timestamp: now - 3 * HOUR,
    category: 'Exam Deadline',
    expiryTime: now + 8 * HOUR,
    actionUrl: '/student/exams-cets',
    actionLabel: 'Register Now',
    icon: Clock,
    roles: ['student'],
  },
  {
    id: 'su-scholarship-open',
    type: 'scholarship',
    priority: 'important',
    title: 'New scholarship — Applications open',
    message: 'AP Social Welfare Scholarship up to ₹20,000/year. Deadline Oct 31.',
    timestamp: now - 5 * HOUR,
    category: 'Scholarship',
    expiryTime: now + 30 * DAY,
    actionUrl: '/student/scholarships',
    actionLabel: 'Apply Now',
    icon: GraduationCap,
    roles: ['student'],
  },
  {
    id: 'su-volunteer-food',
    type: 'volunteer',
    priority: 'important',
    title: 'Food distribution opportunity nearby',
    message: 'Anna Canteen Seva Samithi needs volunteers this weekend.',
    timestamp: now - 10 * HOUR,
    category: 'Volunteer',
    location: 'Visakhapatnam',
    expiryTime: now + 3 * DAY,
    actionUrl: '/volunteer/opportunities',
    actionLabel: 'Get Involved',
    icon: Users,
    roles: ['volunteer'],
  },
  {
    id: 'su-job-asha',
    type: 'job',
    priority: 'important',
    title: '15 ASHA worker openings in Visakhapatnam',
    message: '₹12,000–₹15,000/month. Class 12 pass required. Apply by Oct 5.',
    timestamp: now - 8 * HOUR,
    category: 'Job Opportunity',
    location: 'Visakhapatnam',
    expiryTime: now + 14 * DAY,
    actionUrl: '/student/jobs',
    actionLabel: 'View Details',
    icon: Briefcase,
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-gov-pension',
    type: 'government',
    priority: 'low',
    title: 'YSR Pension Kanuka — ₹1,000 top-up announced',
    message: 'Additional monthly top-up for elderly, widows, and disabled beneficiaries.',
    timestamp: now - 12 * HOUR,
    category: 'Government Update',
    expiryTime: now + 60 * DAY,
    actionUrl: '/government#schemes',
    actionLabel: 'View Details',
    icon: Landmark,
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-medical-camp',
    type: 'health',
    priority: 'low',
    title: 'Free medical camp this Saturday',
    message: 'General checkup, BP, diabetes screening at MVP Colony community hall.',
    timestamp: now - 18 * HOUR,
    category: 'Medical Camp',
    location: 'Visakhapatnam',
    expiryTime: now + 4 * DAY,
    actionUrl: '/services/medical-camps',
    actionLabel: 'Register',
    icon: HeartPulse,
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-community-cleanup',
    type: 'community-event',
    priority: 'low',
    title: 'Beach cleanup drive — RK Beach',
    message: 'Join 80+ volunteers this Sunday morning. All materials provided.',
    timestamp: now - 20 * HOUR,
    category: 'Community Event',
    location: 'Visakhapatnam',
    expiryTime: now + 5 * DAY,
    actionUrl: '/community/events',
    actionLabel: 'Join Event',
    icon: CalendarDays,
    roles: ['student', 'volunteer'],
  },
];
