export type TicketStatus = 'Open' | 'In Progress' | 'Waiting for User' | 'Resolved' | 'Closed';
export type TicketPriority = 'Low' | 'Normal' | 'High' | 'Urgent';

export type TicketCategory =
  | 'Account & Login'
  | 'Profile'
  | 'Technical Problem'
  | 'Feed / Content'
  | 'College / Education Information'
  | 'Scholarship / Job / Opportunity'
  | 'Volunteer / Community'
  | 'Blood Donation'
  | 'Report Incorrect Information'
  | 'Privacy / Data Request'
  | 'Safety / Abuse'
  | 'Other';

export interface TicketMessage {
  id: string;
  author: 'user' | 'support';
  authorName: string;
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: TicketCategory;
  status: TicketStatus;
  priority: TicketPriority;
  name: string;
  mobileNumber: string;
  email?: string;
  description: string;
  relatedPage?: string;
  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}

export const ticketCategories: TicketCategory[] = [
  'Account & Login',
  'Profile',
  'Technical Problem',
  'Feed / Content',
  'College / Education Information',
  'Scholarship / Job / Opportunity',
  'Volunteer / Community',
  'Blood Donation',
  'Report Incorrect Information',
  'Privacy / Data Request',
  'Safety / Abuse',
  'Other',
];

export const ticketPriorities: TicketPriority[] = ['Low', 'Normal', 'High', 'Urgent'];

export const supportCategories = [
  {
    icon: 'LifeBuoy',
    label: 'General Support',
    description: 'General questions, feedback, or help using ManaCampus.',
  },
  {
    icon: 'Wrench',
    label: 'Technical Support',
    description: 'App crashes, broken pages, login issues, or performance problems.',
  },
  {
    icon: 'FileText',
    label: 'Content / Information Issues',
    description: 'Incorrect, outdated, or missing information on feeds or pages.',
  },
  {
    icon: 'ShieldAlert',
    label: 'Safety / Abuse Reports',
    description: 'Report inappropriate content, harassment, or safety concerns.',
  },
  {
    icon: 'Building2',
    label: 'Organization / Partner Queries',
    description: 'NGOs, trusts, colleges, or government bodies wanting to partner.',
  },
];

const mockTickets: SupportTicket[] = [
  {
    id: 'LS-SUP-20260918-0003',
    subject: 'Cannot receive OTP on my mobile number',
    category: 'Account & Login',
    status: 'In Progress',
    priority: 'High',
    name: 'Ravi Kumar',
    mobileNumber: '9876543210',
    email: 'ravi.kumar@example.com',
    description: 'I am not receiving the OTP when trying to log in. I have tried multiple times.',
    createdAt: '2026-09-18T10:30:00',
    updatedAt: '2026-09-19T14:15:00',
    messages: [
      {
        id: 'msg-1',
        author: 'user',
        authorName: 'Ravi Kumar',
        text: 'I am not receiving the OTP when trying to log in. I have tried multiple times.',
        timestamp: '2026-09-18T10:30:00',
      },
      {
        id: 'msg-2',
        author: 'support',
        authorName: 'ManaCampus Support',
        text: 'Hi Ravi, we are looking into the OTP delivery issue. Could you confirm if you are using a Jio or Airtel number? There may be a DND settings blocking service messages.',
        timestamp: '2026-09-19T14:15:00',
      },
    ],
  },
  {
    id: 'LS-SUP-20260915-0007',
    subject: 'Scholarship information is outdated',
    category: 'Report Incorrect Information',
    status: 'Waiting for User',
    priority: 'Normal',
    name: 'Ravi Kumar',
    mobileNumber: '9876543210',
    email: 'ravi.kumar@example.com',
    description: 'The AP Social Welfare Scholarship deadline shows August 2026 but the actual deadline has been extended to October 2026.',
    relatedPage: '/student/scholarships',
    createdAt: '2026-09-15T09:00:00',
    updatedAt: '2026-09-17T11:30:00',
    messages: [
      {
        id: 'msg-3',
        author: 'user',
        authorName: 'Ravi Kumar',
        text: 'The AP Social Welfare Scholarship deadline shows August 2026 but the actual deadline has been extended to October 2026.',
        timestamp: '2026-09-15T09:00:00',
      },
      {
        id: 'msg-4',
        author: 'support',
        authorName: 'ManaCampus Support',
        text: 'Thank you for reporting this. We have verified with the official portal and the deadline has indeed been extended. Could you share the source link for our records?',
        timestamp: '2026-09-17T11:30:00',
      },
    ],
  },
  {
    id: 'LS-SUP-20260910-0012',
    subject: 'Blood donation feed not loading',
    category: 'Technical Problem',
    status: 'Resolved',
    priority: 'Normal',
    name: 'Ravi Kumar',
    mobileNumber: '9876543210',
    description: 'The blood donation feed page shows a blank screen when I open it on my phone.',
    createdAt: '2026-09-10T16:45:00',
    updatedAt: '2026-09-12T10:00:00',
    messages: [
      {
        id: 'msg-5',
        author: 'user',
        authorName: 'Ravi Kumar',
        text: 'The blood donation feed page shows a blank screen when I open it on my phone.',
        timestamp: '2026-09-10T16:45:00',
      },
      {
        id: 'msg-6',
        author: 'support',
        authorName: 'ManaCampus Support',
        text: 'This has been resolved in the latest update. Please clear your browser cache and try again. Let us know if the issue persists.',
        timestamp: '2026-09-12T10:00:00',
      },
    ],
  },
];

export function getMockTickets(): SupportTicket[] {
  return mockTickets;
}

export function getMockTicketById(id: string): SupportTicket | undefined {
  return mockTickets.find((t) => t.id === id);
}

export function generateTicketId(): string {
  const date = new Date();
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const seq = String(Math.floor(Math.random() * 9999) + 1).padStart(4, '0');
  return `LS-SUP-${yyyy}${mm}${dd}-${seq}`;
}

export const statusColors: Record<TicketStatus, string> = {
  'Open': 'border-primary/30 bg-primary/10 text-primary',
  'In Progress': 'border-accent/30 bg-accent/10 text-accent-foreground',
  'Waiting for User': 'border-warning/30 bg-warning/10 text-warning-foreground',
  'Resolved': 'border-success/30 bg-success/10 text-success',
  'Closed': 'border-muted bg-muted/50 text-muted-foreground',
};

export const priorityColors: Record<TicketPriority, string> = {
  'Low': 'border-muted bg-muted/30 text-muted-foreground',
  'Normal': 'border-border bg-card text-foreground',
  'High': 'border-accent/30 bg-accent/10 text-accent-foreground',
  'Urgent': 'border-destructive/30 bg-destructive/10 text-destructive',
};
