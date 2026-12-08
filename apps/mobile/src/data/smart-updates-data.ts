// Mirror of lib/smart-updates-data.ts — notification templates with Ionicons
// instead of Lucide icons. Timestamps are computed relative to module load.
export type UpdatePriority = 'low' | 'important' | 'urgent';

export interface SmartUpdateTemplate {
  id: string;
  priority: UpdatePriority;
  title: string;
  message: string;
  timestamp: number;
  category: string;
  location?: string;
  expiryTime?: number;
  actionUrl: string;
  actionLabel: string;
  icon: 'water' | 'school' | 'time' | 'people' | 'briefcase' | 'business' | 'medkit' | 'calendar';
  roles: ('student' | 'volunteer')[];
}

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
const now = Date.now();

export const smartUpdateTemplates: SmartUpdateTemplate[] = [
  {
    id: 'su-blood-vizag',
    priority: 'urgent',
    title: 'O+ blood needed nearby',
    message: '2 units required at King George Hospital — critical urgency',
    timestamp: now - 2 * HOUR,
    category: 'Blood Request',
    location: 'Visakhapatnam',
    expiryTime: now + 6 * HOUR,
    actionUrl: '/services/blood-donation',
    actionLabel: 'View Request',
    icon: 'water',
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-lawcet-deadline',
    priority: 'urgent',
    title: 'LAWCET counselling — Registration closes today',
    message: 'Final day to register. Closes at 5 PM.',
    timestamp: now - 3 * HOUR,
    category: 'Exam Deadline',
    expiryTime: now + 8 * HOUR,
    actionUrl: '/student/exams-cets',
    actionLabel: 'Register Now',
    icon: 'time',
    roles: ['student'],
  },
  {
    id: 'su-scholarship-open',
    priority: 'important',
    title: 'New scholarship — Applications open',
    message: 'AP Social Welfare Scholarship up to ₹20,000/year. Deadline Oct 31.',
    timestamp: now - 5 * HOUR,
    category: 'Scholarship',
    expiryTime: now + 30 * DAY,
    actionUrl: '/student/scholarships',
    actionLabel: 'Apply Now',
    icon: 'school',
    roles: ['student'],
  },
  {
    id: 'su-volunteer-food',
    priority: 'important',
    title: 'Food distribution opportunity nearby',
    message: 'Anna Canteen Seva Samithi needs volunteers this weekend.',
    timestamp: now - 10 * HOUR,
    category: 'Volunteer',
    location: 'Visakhapatnam',
    expiryTime: now + 3 * DAY,
    actionUrl: '/volunteer/opportunities',
    actionLabel: 'Get Involved',
    icon: 'people',
    roles: ['volunteer'],
  },
  {
    id: 'su-job-asha',
    priority: 'important',
    title: '15 ASHA worker openings in Visakhapatnam',
    message: '₹12,000–₹15,000/month. Class 12 pass required. Apply by Oct 5.',
    timestamp: now - 8 * HOUR,
    category: 'Job Opportunity',
    location: 'Visakhapatnam',
    expiryTime: now + 14 * DAY,
    actionUrl: '/student/jobs',
    actionLabel: 'View Details',
    icon: 'briefcase',
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-gov-pension',
    priority: 'low',
    title: 'YSR Pension Kanuka — ₹1,000 top-up announced',
    message: 'Additional monthly top-up for elderly, widows, and disabled beneficiaries.',
    timestamp: now - 12 * HOUR,
    category: 'Government Update',
    expiryTime: now + 60 * DAY,
    actionUrl: '/government',
    actionLabel: 'View Details',
    icon: 'business',
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-medical-camp',
    priority: 'low',
    title: 'Free medical camp this Saturday',
    message: 'General checkup, BP, diabetes screening at MVP Colony community hall.',
    timestamp: now - 18 * HOUR,
    category: 'Medical Camp',
    location: 'Visakhapatnam',
    expiryTime: now + 4 * DAY,
    actionUrl: '/services/medical-camps',
    actionLabel: 'Register',
    icon: 'medkit',
    roles: ['student', 'volunteer'],
  },
  {
    id: 'su-community-cleanup',
    priority: 'low',
    title: 'Beach cleanup drive — RK Beach',
    message: 'Join 80+ volunteers this Sunday morning. All materials provided.',
    timestamp: now - 20 * HOUR,
    category: 'Community Event',
    location: 'Visakhapatnam',
    expiryTime: now + 5 * DAY,
    actionUrl: '/community/events',
    actionLabel: 'Join Event',
    icon: 'calendar',
    roles: ['student', 'volunteer'],
  },
];
