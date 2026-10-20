import type { TrustBadgeType } from '@/components/trust/trust-badge';

export interface VolunteerOpportunity {
  id: string;
  title: string;
  organization: string;
  cause: string;
  location: string;
  commitment: 'one-time' | 'weekly' | 'monthly' | 'flexible';
  description: string;
  skillsNeeded: string[];
  contactPhone?: string;
  trustBadge: TrustBadgeType;
}

export interface DonationDrive {
  id: string;
  title: string;
  teluguTitle?: string;
  organization: string;
  category: string;
  location: string;
  date: string;
  description: string;
  itemsNeeded: string[];
  contactPhone?: string;
  trustBadge: TrustBadgeType;
}

export const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    id: 'vol-1',
    title: 'Teach Spoken English — Rural School',
    organization: 'Visakha Forum for Rural Development',
    cause: 'Education',
    location: 'Pendurthi Mandal, Visakhapatnam',
    commitment: 'weekly',
    description: 'Teach spoken English to 6th–8th grade students at a government school on Saturday mornings. Materials and training provided.',
    skillsNeeded: ['English fluency', 'Teaching patience', 'Own transport preferred'],
    contactPhone: '+91-891-2701234',
    trustBadge: 'verified-org',
  },
  {
    id: 'vol-2',
    title: 'Stray Dog Feeding & Sterilization Helper',
    organization: 'Vizag Animal Welfare Trust',
    cause: 'Animal Welfare',
    location: 'Gajuwaka, Visakhapatnam',
    commitment: 'flexible',
    description: 'Assist with feeding rounds and post-surgery care for sterilized stray dogs at the shelter. Training provided.',
    skillsNeeded: ['Comfort around animals', 'Physical stamina'],
    contactPhone: '+91-90000-12345',
    trustBadge: 'verified-org',
  },
  {
    id: 'vol-3',
    title: 'Digital Literacy Workshop Facilitator',
    organization: 'Community Volunteers (Unaffiliated)',
    cause: 'Digital Empowerment',
    location: 'Dwaraka Nagar, Visakhapatnam',
    commitment: 'one-time',
    description: 'Run a 2-hour workshop teaching senior citizens how to use smartphones for banking, Aadhaar, and government apps.',
    skillsNeeded: ['Smartphone basics', 'Patience with elderly learners'],
    trustBadge: 'community',
  },
  {
    id: 'vol-4',
    title: 'Annadanam Volunteer — Simhachalam Temple',
    organization: 'Anna Canteen Seva Samithi',
    cause: 'Food Distribution',
    location: 'Simhachalam, Visakhapatnam',
    commitment: 'weekly',
    description: 'Help serve free meals to 500+ devotees every Sunday. Tasks include food distribution, cleaning, and crowd management.',
    skillsNeeded: ['Teamwork', 'Standing for 2+ hours'],
    contactPhone: '+91-98765-43210',
    trustBadge: 'community',
  },
  {
    id: 'vol-5',
    title: 'Tree Plantation Drive Volunteer',
    organization: 'Vizag Green Initiative',
    cause: 'Environment',
    location: 'Various locations, Visakhapatnam',
    commitment: 'one-time',
    description: 'Participate in quarterly tree plantation drives across the city. Saplings and tools provided.',
    skillsNeeded: ['Physical stamina', 'Enthusiasm'],
    trustBadge: 'verified-org',
  },
  {
    id: 'vol-6',
    title: 'Health Camp Assistant',
    organization: 'LV Prasad Eye Institute',
    cause: 'Healthcare',
    location: 'Gajuwaka, Visakhapatnam',
    commitment: 'monthly',
    description: 'Assist doctors during free eye check-up camps. Help with patient registration, queue management, and post-screening follow-up.',
    skillsNeeded: ['Basic computer literacy', 'Patience', 'Telugu fluency'],
    contactPhone: '+91-891-278-0000',
    trustBadge: 'verified-org',
  },
];

export const donationDrives: DonationDrive[] = [
  {
    id: 'drive-1',
    title: 'Beach Cleanup Drive — RK Beach',
    teluguTitle: 'బీచ్ క్లీనప్ — ఆర్కే బీచ్',
    organization: 'Vizag Green Initiative',
    category: 'Environment',
    location: 'Rama Krishna Beach, Visakhapatnam',
    date: '2026-09-28',
    description: 'Monthly beach cleanup. Gloves and bags provided. Breakfast and certificate of participation included.',
    itemsNeeded: ['Reusable water bottle', 'Hat', 'Sunscreen'],
    trustBadge: 'verified-org',
  },
  {
    id: 'drive-2',
    title: 'Warm Clothes Collection Drive',
    teluguTitle: 'వెచ్చని బట్టల సేకరణ',
    organization: 'Visakha Forum for Rural Development',
    category: 'Clothing',
    location: 'Multiple collection points, Visakhapatnam',
    date: '2026-10-15',
    description: 'Collect warm clothes, blankets, and sweaters for distribution in tribal areas of Visakhapatnam district before winter.',
    itemsNeeded: ['Warm clothes (good condition)', 'Blankets', 'Sweaters'],
    contactPhone: '+91-891-2701234',
    trustBadge: 'verified-org',
  },
  {
    id: 'drive-3',
    title: 'Books & Stationery Donation Drive',
    teluguTitle: 'పుస్తకాలు & స్టేషనరీ దానం',
    organization: 'Anna Canteen Seva Samithi',
    category: 'Education',
    location: 'Gajuwaka & MVP Colony, Visakhapatnam',
    date: '2026-10-01',
    description: 'Collect notebooks, textbooks, and stationery for distribution to government school students in rural Visakhapatnam.',
    itemsNeeded: ['Notebooks', 'Pencils & pens', 'School bags (used, good condition)', 'Geometry boxes'],
    contactPhone: '+91-98765-43210',
    trustBadge: 'community',
  },
  {
    id: 'drive-4',
    title: 'Food Grains Collection for Annadanam',
    teluguTitle: 'అన్నదానం కోసం ఆహార ధాన్యాల సేకరణ',
    organization: 'Anna Canteen Seva Samithi',
    category: 'Food',
    location: 'Simhachalam, Visakhapatnam',
    date: '2026-09-22',
    description: 'Collect rice, dal, and cooking oil for the weekly Annadanam program serving 500+ devotees at Simhachalam Temple.',
    itemsNeeded: ['Rice (5kg+)', 'Toor dal', 'Cooking oil', 'Vegetables'],
    contactPhone: '+91-98765-43210',
    trustBadge: 'community',
  },
];
