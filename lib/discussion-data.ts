export type TrustBadgeType = import('@/components/trust/trust-badge').TrustBadgeType;

export type DiscussionCategory =
  | 'student'
  | 'education'
  | 'admissions'
  | 'community-issues'
  | 'volunteer'
  | 'blood-donation'
  | 'government-schemes'
  | 'jobs'
  | 'events'
  | 'general';

export interface DiscussionReply {
  id: string;
  authorName: string;
  content: string;
  timestamp: string;
}

export interface DiscussionPost {
  id: string;
  title: string;
  category: DiscussionCategory;
  content: string;
  authorName: string;
  timestamp: string;
  likes: number;
  replies: DiscussionReply[];
  helpfulCount: number;
  trustBadge: TrustBadgeType;
}

export const discussionCategoryLabels: Record<DiscussionCategory, string> = {
  student: 'Student Discussions',
  education: 'Education',
  admissions: 'Admissions',
  'community-issues': 'Local Community Issues',
  volunteer: 'Volunteer Discussions',
  'blood-donation': 'Blood Donation',
  'government-schemes': 'Government Schemes',
  jobs: 'Jobs & Opportunities',
  events: 'Local Events',
  general: 'General Civic',
};

export const discussionCategoryFilters: { label: string; value: string }[] = [
  { label: 'All Topics', value: 'all' },
  { label: 'Student', value: 'student' },
  { label: 'Education', value: 'education' },
  { label: 'Admissions', value: 'admissions' },
  { label: 'Community Issues', value: 'community-issues' },
  { label: 'Volunteer', value: 'volunteer' },
  { label: 'Blood Donation', value: 'blood-donation' },
  { label: 'Govt Schemes', value: 'government-schemes' },
  { label: 'Jobs', value: 'jobs' },
  { label: 'Events', value: 'events' },
  { label: 'General', value: 'general' },
];

export const discussionPosts: DiscussionPost[] = [
  {
    id: 'dp-001',
    title: 'AP EAPCET 2026 counselling dates announced — discussion thread',
    category: 'admissions',
    content: 'APSCHE has announced the EAPCET 2026 counselling schedule. Phase 1 starts June 20. Share your questions about web options, certificate verification, and seat allotment here.',
    authorName: 'Anonymous Student',
    timestamp: '2026-09-20T10:30:00Z',
    likes: 24,
    helpfulCount: 18,
    trustBadge: 'official',
    replies: [
      { id: 'rp-001a', authorName: 'Anonymous Student', content: 'What documents are needed for certificate verification?', timestamp: '2026-09-20T11:00:00Z' },
      { id: 'rp-001b', authorName: 'Anonymous Student', content: 'You need SSC memo, Intermediate memo, EAPCET rank card, caste certificate (if applicable), income certificate, and residence proof.', timestamp: '2026-09-20T11:15:00Z' },
    ],
  },
  {
    id: 'dp-002',
    title: 'Water supply issue in MVP Colony area — anyone else facing this?',
    category: 'community-issues',
    content: 'For the past 3 days, water supply in MVP Colony Sector 2 has been irregular. Is anyone else experiencing this? Has anyone contacted the municipal office about it?',
    authorName: 'Anonymous User',
    timestamp: '2026-09-19T14:20:00Z',
    likes: 15,
    helpfulCount: 8,
    trustBadge: 'community',
    replies: [
      { id: 'rp-002a', authorName: 'Anonymous User', content: 'Same issue in Sector 3. I filed a grievance on the municipal portal.', timestamp: '2026-09-19T15:00:00Z' },
    ],
  },
  {
    id: 'dp-003',
    title: 'Blood donation camp at Andhra University — September 28',
    category: 'blood-donation',
    content: 'There is a blood donation camp organized at AU Engineering College auditorium on September 28 from 9 AM to 2 PM. Please share this with potential donors. Let us discuss donation eligibility and preparation here.',
    authorName: 'Anonymous Volunteer',
    timestamp: '2026-09-18T09:00:00Z',
    likes: 42,
    helpfulCount: 30,
    trustBadge: 'verified-org',
    replies: [
      { id: 'rp-003a', authorName: 'Anonymous User', content: 'Can people with diabetes donate? I have type 2 but it is under control.', timestamp: '2026-09-18T09:30:00Z' },
      { id: 'rp-003b', authorName: 'Anonymous Volunteer', content: 'Please consult the medical team at the camp. Generally, controlled diabetes without complications may be eligible, but only the doctor at the camp can confirm.', timestamp: '2026-09-18T10:00:00Z' },
    ],
  },
  {
    id: 'dp-004',
    title: 'YSR Vidya Kanuka kit distribution — experience sharing',
    category: 'government-schemes',
    content: 'Has anyone received the YSR Vidya Kanuka school kit this year? My child studies in a government school in GVMC and we have not received it yet. What is the process to follow up?',
    authorName: 'Anonymous Parent',
    timestamp: '2026-09-17T16:45:00Z',
    likes: 11,
    helpfulCount: 5,
    trustBadge: 'community',
    replies: [],
  },
  {
    id: 'dp-005',
    title: 'Internship opportunities at Rushikonda IT companies — 2026',
    category: 'jobs',
    content: 'Sharing information about internship openings at Rushikonda IT park. Tech Mahindra and Photon Interactive are hiring interns. Please share other opportunities you know about.',
    authorName: 'Anonymous Student',
    timestamp: '2026-09-16T12:00:00Z',
    likes: 35,
    helpfulCount: 22,
    trustBadge: 'verified-info',
    replies: [
      { id: 'rp-005a', authorName: 'Anonymous Student', content: 'What skills are required for the Photon internship?', timestamp: '2026-09-16T13:00:00Z' },
    ],
  },
  {
    id: 'dp-006',
    title: 'Community cleanup drive at RK Beach — October 2 (Gandhi Jayanti)',
    category: 'events',
    content: 'Planning a community cleanup drive at RK Beach on October 2nd, Gandhi Jayanti. Start time 6:30 AM. Bring your own gloves if possible. Discuss and coordinate here.',
    authorName: 'Anonymous Volunteer',
    timestamp: '2026-09-15T08:00:00Z',
    likes: 28,
    helpfulCount: 16,
    trustBadge: 'community',
    replies: [
      { id: 'rp-006a', authorName: 'Anonymous User', content: 'I will join. How many volunteers are expected?', timestamp: '2026-09-15T09:00:00Z' },
      { id: 'rp-006b', authorName: 'Anonymous Volunteer', content: 'We have about 40 registrations so far. More are welcome.', timestamp: '2026-09-15T09:30:00Z' },
    ],
  },
  {
    id: 'dp-007',
    title: 'Best degree colleges for BSc Computer Science in Visakhapatnam?',
    category: 'education',
    content: 'My sister just completed Intermediate with MPC and wants to pursue BSc Computer Science. Looking for recommendations for good degree colleges in Visakhapatnam with good faculty and lab facilities.',
    authorName: 'Anonymous User',
    timestamp: '2026-09-14T18:30:00Z',
    likes: 19,
    helpfulCount: 12,
    trustBadge: 'community',
    replies: [
      { id: 'rp-007a', authorName: 'Anonymous Student', content: 'Check the Colleges directory on ManaCampus. It has verified information about AU affiliated colleges with NAAC ratings.', timestamp: '2026-09-14T19:00:00Z' },
    ],
  },
  {
    id: 'dp-008',
    title: 'Volunteer teaching at government schools — interest thread',
    category: 'volunteer',
    content: 'I am interested in volunteering to teach at government schools on weekends. Are there any organized programs in Visakhapatnam? How can I get started?',
    authorName: 'Anonymous Volunteer',
    timestamp: '2026-09-13T11:15:00Z',
    likes: 22,
    helpfulCount: 14,
    trustBadge: 'community',
    replies: [],
  },
];

export function getPostById(id: string): DiscussionPost | undefined {
  return discussionPosts.find((p) => p.id === id);
}

export type SortMode = 'latest' | 'relevant';

export function sortPosts(posts: DiscussionPost[], mode: SortMode): DiscussionPost[] {
  if (mode === 'latest') {
    return [...posts].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
  return [...posts].sort((a, b) => (b.likes + b.helpfulCount) - (a.likes + a.helpfulCount));
}

export type ReportReason =
  | 'abuse'
  | 'harassment'
  | 'spam'
  | 'fraud-scam'
  | 'misleading'
  | 'personal-info'
  | 'inappropriate';

export const reportReasons: { value: ReportReason; label: string }[] = [
  { value: 'abuse', label: 'Abuse or threatening language' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'spam', label: 'Spam or repetitive content' },
  { value: 'fraud-scam', label: 'Fraud or scam' },
  { value: 'misleading', label: 'Misleading information' },
  { value: 'personal-info', label: 'Personal information exposure' },
  { value: 'inappropriate', label: 'Inappropriate content' },
];
