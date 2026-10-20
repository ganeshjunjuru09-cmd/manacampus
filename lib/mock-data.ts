import type { TrustBadgeType } from '@/components/trust/trust-badge';

export interface District {
  id: string;
  name: string;
  teluguName: string;
  state: string;
}

export interface Organization {
  id: string;
  name: string;
  teluguName?: string;
  description: string;
  category: OrganizationCategory;
  trustBadge: TrustBadgeType;
  location: {
    city: string;
    district: string;
    state: string;
  };
  contact: {
    phone?: string;
    email?: string;
    website?: string;
  };
  verified: boolean;
  memberCount?: number;
}

export type OrganizationCategory =
  | 'government'
  | 'ngo'
  | 'community'
  | 'healthcare'
  | 'education'
  | 'legal-aid'
  | 'animal-welfare'
  | 'annadanam';

export interface GovernmentService {
  id: string;
  title: string;
  teluguTitle?: string;
  department: string;
  category: ServiceCategory;
  description: string;
  eligibility: string[];
  documentsRequired: string[];
  trustBadge: TrustBadgeType;
  onlineUrl?: string;
  offlineLocations: string[];
}

export type ServiceCategory =
  | 'welfare'
  | 'healthcare'
  | 'education'
  | 'housing'
  | 'agriculture'
  | 'employment'
  | 'identity'
  | 'certificates'
  | 'pensions';

export interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: BloodGroup;
  unitsNeeded: number;
  hospital: string;
  city: string;
  district: string;
  urgency: 'critical' | 'urgent' | 'moderate';
  contactPhone: string;
  trustBadge: TrustBadgeType;
  postedAt: string;
}

export type BloodGroup =
  | 'A+'
  | 'A-'
  | 'B+'
  | 'B-'
  | 'AB+'
  | 'AB-'
  | 'O+'
  | 'O-';

export interface Scholarship {
  id: string;
  name: string;
  teluguName?: string;
  provider: string;
  category: 'merit' | 'need' | 'minority' | 'disability' | 'sports';
  eligibility: string[];
  amount: string;
  deadline: string;
  trustBadge: TrustBadgeType;
  applyUrl?: string;
}

export interface JobListing {
  id: string;
  title: string;
  organization: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'volunteer';
  location: string;
  salaryRange?: string;
  postedAt: string;
  trustBadge: TrustBadgeType;
  skillsRequired?: string[];
}

export interface LegalResource {
  id: string;
  title: string;
  teluguTitle?: string;
  category: 'rights' | 'consumer' | 'property' | 'family' | 'labor' | 'cyber';
  summary: string;
  trustBadge: TrustBadgeType;
  helplineNumber?: string;
}

export interface HealthResource {
  id: string;
  title: string;
  teluguTitle?: string;
  category: 'general' | 'maternal' | 'child' | 'mental-health' | 'elderly' | 'disability';
  description: string;
  trustBadge: TrustBadgeType;
  helplineNumber?: string;
  nearestFacility?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  teluguTitle?: string;
  type: 'annadanam' | 'cleanup-drive' | 'blood-camp' | 'awareness' | 'workshop' | 'volunteer' | 'animal-welfare';
  date: string;
  time: string;
  location: string;
  city: string;
  district: string;
  organizer: string;
  trustBadge: TrustBadgeType;
  participantsRegistered: number;
  maxParticipants?: number;
  description: string;
}

export interface VolunteerOpportunity {
  id: string;
  title: string;
  organization: string;
  cause: string;
  location: string;
  commitment: 'one-time' | 'weekly' | 'monthly' | 'flexible';
  trustBadge: TrustBadgeType;
  skillsNeeded?: string[];
  description: string;
}

export const districts: District[] = [
  { id: 'vizag', name: 'Visakhapatnam', teluguName: 'విశాఖపట్నం', state: 'Andhra Pradesh' },
  { id: 'vijayawada', name: 'Krishna (Vijayawada)', teluguName: 'కృష్ణా (విజయవాడ)', state: 'Andhra Pradesh' },
  { id: 'guntur', name: 'Guntur', teluguName: 'గుంటూరు', state: 'Andhra Pradesh' },
  { id: 'tirupati', name: 'Tirupati (Tirupati)', teluguName: 'తిరుపతి', state: 'Andhra Pradesh' },
  { id: 'kakinada', name: 'East Godavari (Kakinada)', teluguName: 'తూర్పు గోదావరి (కాకినాడ)', state: 'Andhra Pradesh' },
  { id: 'nellore', name: 'Nellore', teluguName: 'నెల్లూరు', state: 'Andhra Pradesh' },
];

export const organizations: Organization[] = [
  {
    id: 'org-1',
    name: 'Visakha Forum for Rural Development',
    teluguName: 'విశాఖ గ్రామీణాభివృద్ధి వేదిక',
    description: 'Community-driven rural development and welfare organization operating across Visakhapatnam district.',
    category: 'ngo',
    trustBadge: 'verified-org',
    location: { city: 'Visakhapatnam', district: 'Visakhapatnam', state: 'Andhra Pradesh' },
    contact: { phone: '+91-891-2701234', email: 'contact@vfrd.org', website: 'https://vfrd.org' },
    verified: true,
    memberCount: 340,
  },
  {
    id: 'org-2',
    name: 'Andhra Pradesh State Blood Council',
    teluguName: 'ఆంధ్రప్రదేశ్ రాష్ట్ర రక్త మండలి',
    description: 'State government body coordinating blood donation drives and maintaining blood bank inventory across AP.',
    category: 'healthcare',
    trustBadge: 'official',
    location: { city: 'Vijayawada', district: 'Krishna', state: 'Andhra Pradesh' },
    contact: { phone: '1800-425-1919', website: 'https://apsbc.ap.gov.in' },
    verified: true,
    memberCount: 1200,
  },
  {
    id: 'org-3',
    name: 'Anna Canteen Seva Samithi',
    teluguName: 'అన్న క్యాంటీన్ సేవా సమితి',
    description: 'Volunteer group serving Annadanam meals at Anna Canteens across coastal Andhra.',
    category: 'annadanam',
    trustBadge: 'community',
    location: { city: 'Visakhapatnam', district: 'Visakhapatnam', state: 'Andhra Pradesh' },
    contact: { phone: '+91-98765-43210', email: 'seva@annacanteen.org' },
    verified: false,
    memberCount: 85,
  },
  {
    id: 'org-4',
    name: 'Vizag Animal Welfare Trust',
    teluguName: 'విశాఖ జంతు సంక్షేమ ట్రస్ట్',
    description: 'Rescue, shelter, and sterilization for stray animals in Visakhapatnam and surrounding areas.',
    category: 'animal-welfare',
    trustBadge: 'verified-org',
    location: { city: 'Visakhapatnam', district: 'Visakhapatnam', state: 'Andhra Pradesh' },
    contact: { phone: '+91-90000-12345', email: 'help@vawt.org', website: 'https://vawt.org' },
    verified: true,
    memberCount: 120,
  },
];

export const governmentServices: GovernmentService[] = [
  {
    id: 'svc-1',
    title: 'Ration Card (New Application)',
    teluguTitle: 'రేషన్ కార్డ్ (కొత్త దరఖాస్తు)',
    department: 'Civil Supplies Department, Govt. of Andhra Pradesh',
    category: 'welfare',
    description: 'Apply for a new ration card for subsidized food grains under the Public Distribution System (PDS).',
    eligibility: [
      'Resident of Andhra Pradesh',
      'Annual family income below ₹1 lakh (APL/BPL criteria)',
      'No existing ration card in the family name',
    ],
    documentsRequired: [
      'Aadhaar card of all family members',
      'Address proof (electricity bill / rental agreement)',
      'Income certificate',
      'Bank passbook copy',
    ],
    trustBadge: 'official',
    onlineUrl: 'https://epds.ap.gov.in',
    offlineLocations: ['Mee Seva Center', 'Gram Sachivalayam', 'Civil Supplies Office — District HQ'],
  },
  {
    id: 'svc-2',
    title: 'Aadhaar Enrollment / Update',
    teluguTitle: 'ఆధార్ నమోదు / నవీకరణ',
    department: 'UIDAI Regional Office, Vijayawada',
    category: 'identity',
    description: 'Enroll for a new Aadhaar number or update demographic/biometric details on an existing Aadhaar.',
    eligibility: ['Indian citizen of any age', 'Resident of India'],
    documentsRequired: ['Proof of identity', 'Proof of address', 'Proof of date of birth', 'Biometric capture at center'],
    trustBadge: 'official',
    onlineUrl: 'https://uidai.gov.in',
    offlineLocations: ['Aadhaar Seva Kendra — Asilmetta, Visakhapatnam', 'Post Office Enrollment Centers'],
  },
  {
    id: 'svc-3',
    title: 'YSR Pension Kanuka (Old Age / Widow / Disabled)',
    teluguTitle: 'వైఎస్ఆర్ పెన్షన్ కనుక (వృద్ధాప్య / వితంతు / వికలాంగ)',
    department: 'Department of Rural Development, Govt. of Andhra Pradesh',
    category: 'pensions',
    description: 'Monthly pension of ₹2,250 for eligible elderly, widows, and disabled persons under the YSR Pension Kanuka scheme.',
    eligibility: [
      'Age 60+ (old age), or widowed, or 40%+ disability',
      'Annual family income below ₹10,000 (rural) / ₹12,000 (urban)',
      'Resident of Andhra Pradesh for 3+ years',
    ],
    documentsRequired: ['Aadhaar card', 'Income certificate', 'Caste/income certificate', 'Disability certificate (if applicable)', 'Death certificate of spouse (widow pension)'],
    trustBadge: 'official',
    onlineUrl: 'https://sspensions.ap.gov.in',
    offlineLocations: ['Gram Sachivalayam (rural)', 'Ward Sachivalayam (urban)', 'Mee Seva Center'],
  },
];

export const bloodRequests: BloodRequest[] = [
  {
    id: 'blood-1',
    patientName: 'K. Ramesh (relative: K. Lakshmi)',
    bloodGroup: 'B+',
    unitsNeeded: 2,
    hospital: 'King George Hospital (KGH)',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    urgency: 'critical',
    contactPhone: '+91-98480-11223',
    trustBadge: 'needs-verification',
    postedAt: '2026-09-19T08:30:00+05:30',
  },
  {
    id: 'blood-2',
    patientName: 'S. Anitha (relative: S. Murthy)',
    bloodGroup: 'O-',
    unitsNeeded: 3,
    hospital: 'Apollo Hospitals, Ramavarappadu',
    city: 'Vijayawada',
    district: 'Krishna',
    urgency: 'urgent',
    contactPhone: '+91-99495-55667',
    trustBadge: 'verified-org',
    postedAt: '2026-09-19T06:00:00+05:30',
  },
  {
    id: 'blood-3',
    patientName: 'D. Prasad (relative: D. Suvarna)',
    bloodGroup: 'AB+',
    unitsNeeded: 1,
    hospital: 'Guntur Government General Hospital',
    city: 'Guntur',
    district: 'Guntur',
    urgency: 'moderate',
    contactPhone: '+91-90001-22334',
    trustBadge: 'community',
    postedAt: '2026-09-18T14:00:00+05:30',
  },
];

export const scholarships: Scholarship[] = [
  {
    id: 'sch-1',
    name: 'AP Social Welfare Scholarship (SC/ST)',
    teluguName: 'ఎపి సామాజిక సంక్షేమ వృద్ధి వృత్తి (ఎస్సీ/ఎస్టీ)',
    provider: 'Department of Social Welfare, Govt. of Andhra Pradesh',
    category: 'need',
    eligibility: ['SC/ST students studying in Andhra Pradesh', 'Family income below ₹2 lakh/year', 'Minimum 75% attendance'],
    amount: 'Up to ₹20,000/year (tuition + maintenance)',
    deadline: '2026-10-31',
    trustBadge: 'official',
    applyUrl: 'https://apscholarships.ap.gov.in',
  },
  {
    id: 'sch-2',
    name: 'National Merit-cum-Means Scholarship',
    teluguName: 'జాతీయ మెరిట్-కమ్-మీన్స్ వృత్తి',
    provider: 'Ministry of Education, Government of India',
    category: 'merit',
    eligibility: ['Class 9–12 students', 'Family income below ₹1.5 lakh/year', 'Minimum 55% in previous class'],
    amount: '₹12,000/year (Class 9–10), ₹24,000/year (Class 11–12)',
    deadline: '2026-10-15',
    trustBadge: 'official',
    applyUrl: 'https://nmskscholarships.mhrd.gov.in',
  },
  {
    id: 'sch-3',
    name: 'Vizag Steel Plant Rural Merit Scholarship',
    teluguName: 'విశాఖ ఉక్కు కర్మాగారం గ్రామీణ మెరిట్ వృత్తి',
    provider: 'RINL — Visakhapatnam Steel Plant (CSR)',
    category: 'merit',
    eligibility: ['Students from Visakhapatnam district rural schools', 'Top 10 in class 10 board exams', 'Government school students only'],
    amount: '₹15,000/year + mentorship',
    deadline: '2026-11-30',
    trustBadge: 'verified-org',
    applyUrl: 'https://vizagsteel.com/csr',
  },
];

export const jobListings: JobListing[] = [
  {
    id: 'job-1',
    title: 'Community Health Worker (ASHA)',
    organization: 'District Health & Family Welfare Office, Visakhapatnam',
    type: 'full-time',
    location: 'Visakhapatnam, AP',
    salaryRange: '₹12,000–₹15,000/month + incentives',
    postedAt: '2026-09-17T09:00:00+05:30',
    trustBadge: 'official',
    skillsRequired: ['Local language fluency (Telugu)', 'Class 12 pass', 'Willing to travel to villages'],
  },
  {
    id: 'job-2',
    title: 'Volunteer Teacher — After-School Program',
    organization: 'Visakha Forum for Rural Development',
    type: 'volunteer',
    location: 'Gajuwaka, Visakhapatnam',
    postedAt: '2026-09-15T11:00:00+05:30',
    trustBadge: 'verified-org',
    skillsRequired: ['Math/Science/English', 'Patience with children', 'Weekend availability'],
  },
  {
    id: 'job-3',
    title: 'Field Survey Enumerator (Contract — 3 months)',
    organization: 'AP State Planning Society',
    type: 'contract',
    location: 'Multiple districts, AP',
    salaryRange: '₹18,000/month + travel allowance',
    postedAt: '2026-09-18T10:30:00+05:30',
    trustBadge: 'official',
    skillsRequired: ['Smartphone literacy', 'Data entry', 'Local language fluency'],
  },
];

export const legalResources: LegalResource[] = [
  {
    id: 'legal-1',
    title: 'Consumer Rights — Filing a Complaint in Andhra Pradesh',
    teluguTitle: 'వినియోగదారు హక్కులు — ఆంధ్రప్రదేశ్‌లో ఫిర్యాదు దాఖలు',
    category: 'consumer',
    summary: 'How to file a consumer complaint at the District Consumer Disputes Redressal Forum — eligibility, documents, and fee structure.',
    trustBadge: 'verified-info',
    helplineNumber: '1800-11-4000 (National Consumer Helpline)',
  },
  {
    id: 'legal-2',
    title: 'Property Registration and Mutation in AP',
    teluguTitle: 'ఆస్తి నమోదు మరియు మ్యూటేషన్',
    category: 'property',
    summary: 'Step-by-step process for registering a property sale deed and applying for mutation in revenue records at the Sub-Registrar Office.',
    trustBadge: 'verified-info',
  },
  {
    id: 'legal-3',
    title: 'Cybercrime Reporting — How to File an FIR Online',
    teluguTitle: 'సైబర్ క్రైమ్ నివేదన — ఆన్‌లైన్ FIR ఎలా దాఖలు',
    category: 'cyber',
    summary: 'Guide to reporting online fraud, harassment, and cybercrime through the National Cyber Crime Reporting Portal and AP Cyber Crime cell.',
    trustBadge: 'verified-info',
    helplineNumber: '1930 (Cyber Crime Helpline)',
  },
];

export const healthResources: HealthResource[] = [
  {
    id: 'health-1',
    title: 'Maternal Health — Antenatal Care in AP',
    teluguTitle: 'మాతృ ఆరోగ్యం — ఆంధ్రప్రదేశ్‌లో ప్రసూతి సంరక్షణ',
    category: 'maternal',
    description: 'Free antenatal checkups, institutional delivery, and postnatal care under the YSR Aarogya Sri scheme at government hospitals.',
    trustBadge: 'official',
    helplineNumber: '104 (Health Helpline)',
    nearestFacility: 'Primary Health Centre (PHC) — nearest to your Gram Panchayat',
  },
  {
    id: 'health-2',
    title: 'Mental Health Support — Tele-MANAS Andhra Pradesh',
    teluguTitle: 'మానసిక ఆరోగ్య సహాయం — టెలి-మనస్ ఆంధ్రప్రదేశ్',
    category: 'mental-health',
    description: 'Free 24/7 confidential mental health counseling in Telugu and Hindi via the Tele-MANAS helpline.',
    trustBadge: 'verified-info',
    helplineNumber: '14416 or 1800-891-4416',
  },
  {
    id: 'health-3',
    title: 'Child Immunization Schedule (0–5 years)',
    teluguTitle: 'శిశు రోగనిరోధక షెడ్యూల్ (0–5 సంవత్సరాలు)',
    category: 'child',
    description: 'Complete vaccination schedule from birth to age 5, available free at all government health centers under the Universal Immunization Programme.',
    trustBadge: 'verified-info',
    helplineNumber: '104 (Health Helpline)',
    nearestFacility: 'Anganwadi Center / PHC / Government Hospital',
  },
];

export const communityEvents: CommunityEvent[] = [
  {
    id: 'evt-1',
    title: 'Annadanam at Simhachalam Temple',
    teluguTitle: 'సింహాచలం ఆలయంలో అన్నదానం',
    type: 'annadanam',
    date: '2026-09-22',
    time: '12:00 PM – 2:00 PM',
    location: 'Sri Varaha Lakshmi Narasimha Temple, Simhachalam',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Anna Canteen Seva Samithi',
    trustBadge: 'community',
    participantsRegistered: 45,
    maxParticipants: 100,
    description: 'Volunteer to serve free meals to 500+ devotees. Tasks include food distribution, cleaning, and crowd management.',
  },
  {
    id: 'evt-2',
    title: 'Beach Cleanup Drive — RK Beach',
    teluguTitle: 'బీచ్ క్లీనప్ — ఆర్కే బీచ్',
    type: 'cleanup-drive',
    date: '2026-09-28',
    time: '6:00 AM – 9:00 AM',
    location: 'Rama Krishna Beach, Visakhapatnam',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Vizag Green Initiative',
    trustBadge: 'verified-org',
    participantsRegistered: 120,
    maxParticipants: 200,
    description: 'Monthly beach cleanup. Gloves and bags provided. Breakfast and certificate of participation included.',
  },
  {
    id: 'evt-3',
    title: 'Blood Donation Camp — Andhra University',
    teluguTitle: 'రక్త దాన శిబిరం — ఆంధ్ర విశ్వవిద్యాలయం',
    type: 'blood-camp',
    date: '2026-09-25',
    time: '9:00 AM – 2:00 PM',
    location: 'Andhra University Engineering College Grounds',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'AP State Blood Council + AU NSS',
    trustBadge: 'official',
    participantsRegistered: 85,
    maxParticipants: 300,
    description: 'Organized blood donation drive. Free health check-up for all donors. Refreshments provided.',
  },
];

export const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    id: 'vol-1',
    title: 'Teach Spoken English — Rural School',
    organization: 'Visakha Forum for Rural Development',
    cause: 'Education',
    location: 'Pendurthi Mandal, Visakhapatnam',
    commitment: 'weekly',
    trustBadge: 'verified-org',
    skillsNeeded: ['English fluency', 'Teaching patience', 'Own transport preferred'],
    description: 'Teach spoken English to 6th–8th grade students at a government school on Saturday mornings.',
  },
  {
    id: 'vol-2',
    title: 'Stray Dog Feeding & Sterilization Helper',
    organization: 'Vizag Animal Welfare Trust',
    cause: 'Animal Welfare',
    location: 'Gajuwaka, Visakhapatnam',
    commitment: 'flexible',
    trustBadge: 'verified-org',
    skillsNeeded: ['Comfort around animals', 'Physical stamina'],
    description: 'Assist with feeding rounds and post-surgery care for sterilized stray dogs at the shelter.',
  },
  {
    id: 'vol-3',
    title: 'Digital Literacy Workshop Facilitator',
    organization: 'Community Volunteers (Unaffiliated)',
    cause: 'Digital Empowerment',
    location: 'Dwaraka Nagar, Visakhapatnam',
    commitment: 'one-time',
    trustBadge: 'community',
    skillsNeeded: ['Smartphone basics', 'Patience with elderly learners'],
    description: 'Run a 2-hour workshop teaching senior citizens how to use smartphones for banking, Aadhaar, and government apps.',
  },
];
