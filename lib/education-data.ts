import type { TrustBadgeType } from '@/components/trust/trust-badge';

// ===== Data Trust Sources =====
export type DataSourceType =
  | 'official'
  | 'government'
  | 'college-provided'
  | 'student-experience'
  | 'community-report'
  | 'needs-verification';

export interface DataSource {
  type: DataSourceType;
  label: string;
  lastVerified?: string;
  url?: string;
}

// ===== University =====
export interface University {
  id: string;
  name: string;
  teluguName?: string;
  type: 'state' | 'central' | 'deemed' | 'private';
  location: string;
  district: string;
  established: string;
  description: string;
  website: string;
  logoUrl?: string;
  recognition: string[];
  source: DataSource;
}

// ===== Course Detail =====
export interface CourseDetail {
  name: string;
  degreeType: string;
  duration: string;
  eligibility: string;
  intake?: string;
  admissionMethod: string;
  admissionStartDate?: string;
  admissionDeadline?: string;
  notes?: string;
}

// ===== Fee Info =====
export interface FeeInfo {
  category: string;
  amount: string;
  frequency: 'annual' | 'semester' | 'one-time';
  sourceType: 'official' | 'college-provided' | 'student-reported';
  lastVerified?: string;
}

// ===== Management Person =====
export interface ManagementPerson {
  name: string;
  designation: string;
  info?: string;
}

// ===== Facility =====
export interface Facility {
  name: string;
  description?: string;
  available: boolean;
}

// ===== Student Review =====
export interface StudentReview {
  id: string;
  authorName: string;
  category: 'academics' | 'campus' | 'experience' | 'transparency';
  rating: number;
  text: string;
  date: string;
  courseYear?: string;
  verifiedStudent: boolean;
  helpfulCount: number;
  replies?: { author: string; text: string; date: string }[];
}

// ===== Full Institution =====
export interface InstitutionProfile {
  id: string;
  name: string;
  teluguName?: string;
  type: 'engineering' | 'degree' | 'university' | 'medical' | 'law' | 'pharmacy' | 'polytechnic' | 'school' | 'other';
  location: string;
  district: string;
  state: string;
  pincode?: string;
  distanceKm?: number;
  description: string;
  website?: string;
  logoUrl?: string;
  oamdcCode?: string;
  institutionCode?: string;
  established?: string;
  address?: string;
  contactPhone?: string;
  email?: string;
  nearbyLandmark?: string;
  courses: CourseDetail[];
  fees: FeeInfo[];
  management: ManagementPerson[];
  facilities: Facility[];
  reviews: StudentReview[];
  affiliation: {
    affiliatedUniversity?: string;
    ugcStatus?: string;
    aicteStatus?: string;
    naacAccreditation?: string;
    nirfRank?: string;
    aisheCode?: string;
    other?: string;
  };
  place?: string;
  region?: string;
  coEducation?: 'Co-Education' | 'Boys Only' | 'Girls Only';
  seatsAvailable?: number;
  imageUrl?: string;
  trustBadge: TrustBadgeType;
  source: DataSource;
  affiliationSource?: DataSource;
}

// ===== Real AP Universities =====
export const apUniversities: University[] = [
  {
    id: 'uni-andhra',
    name: 'Andhra University',
    teluguName: 'ఆంధ్ర విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    established: '1926',
    description: 'One of India\'s oldest and most prestigious universities, offering a wide range of undergraduate, postgraduate, and research programs across arts, science, engineering, law, and management.',
    website: 'https://www.andhrauniversity.edu.in',
    recognition: ['UGC Recognized', 'NAAC A Grade'],
    source: { type: 'official', label: 'Andhra University Official Website', lastVerified: '2026-01', url: 'https://www.andhrauniversity.edu.in' },
  },
  {
    id: 'uni-jntuk',
    name: 'JNTU Kakinada',
    teluguName: 'జెఎన్‌టియూ కాకినాడ',
    type: 'state',
    location: 'Kakinada',
    district: 'East Godavari',
    established: '1946',
    description: 'Jawaharlal Nehru Technological University Kakinada is a premier technical university offering engineering, pharmacy, and management programs across its campus and affiliated colleges.',
    website: 'https://www.jntuk.edu.in',
    recognition: ['UGC Recognized', 'AICTE Approved', 'NAAC A+ Grade'],
    source: { type: 'official', label: 'JNTUK Official Website', lastVerified: '2026-01', url: 'https://www.jntuk.edu.in' },
  },
  {
    id: 'uni-sv',
    name: 'Sri Venkateswara University',
    teluguName: 'శ్రీ వేంకటేశ్వర విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Tirupati',
    district: 'Tirupati',
    established: '1954',
    description: 'A major state university in Rayalaseema region offering programs in arts, science, commerce, engineering, law, and management. Conducts AP ICET annually.',
    website: 'https://www.svuniversity.edu.in',
    recognition: ['UGC Recognized', 'NAAC A Grade'],
    source: { type: 'official', label: 'SVU Official Website', lastVerified: '2026-01', url: 'https://www.svuniversity.edu.in' },
  },
  {
    id: 'uni-nagarjuna',
    name: 'Acharya Nagarjuna University',
    teluguName: 'ఆచార్య నాగార్జున విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Guntur',
    district: 'Guntur',
    established: '1976',
    description: 'A major state university serving the coastal Andhra region, offering programs in arts, science, commerce, law, engineering, and pharmacy. Conducts AP LAWCET.',
    website: 'https://www.nagarjunauniversity.ac.in',
    recognition: ['UGC Recognized', 'NAAC B++ Grade'],
    source: { type: 'official', label: 'ANU Official Website', lastVerified: '2026-01', url: 'https://www.nagarjunauniversity.ac.in' },
  },
  {
    id: 'uni-krishna',
    name: 'Krishna University',
    teluguName: 'కృష్ణా విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Machilipatnam',
    district: 'Krishna',
    established: '2008',
    description: 'State university serving Krishna district, offering undergraduate and postgraduate programs in arts, science, commerce, and management.',
    website: 'https://www.krishnauniversity.ac.in',
    recognition: ['UGC Recognized'],
    source: { type: 'official', label: 'Krishna University Official Website', lastVerified: '2026-01', url: 'https://www.krishnauniversity.ac.in' },
  },
  {
    id: 'uni-vikrama',
    name: 'Vikrama Simhapuri University',
    teluguName: 'విక్రమ సింహపురి విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Nellore',
    district: 'Sri Potti Sriramulu Nellore',
    established: '2008',
    description: 'State university serving Nellore district, offering programs in arts, science, commerce, and management studies.',
    website: 'https://www.vsuniversity.ac.in',
    recognition: ['UGC Recognized'],
    source: { type: 'official', label: 'VSU Official Website', lastVerified: '2026-01', url: 'https://www.vsuniversity.ac.in' },
  },
  {
    id: 'uni-dsnlu',
    name: 'Damodaram Sanjivayya National Law University',
    teluguName: 'దామోదరం సంజీవయ్య జాతీయ న్యాయ విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    established: '2008',
    description: 'National-level law university offering BA-LLB (Hons), LLM, and PhD programs. One of the premier legal education institutions in South India.',
    website: 'https://dsnlu.ac.in',
    recognition: ['UGC Recognized', 'Bar Council of India Approved'],
    source: { type: 'official', label: 'DSNLU Official Website', lastVerified: '2026-01', url: 'https://dsnlu.ac.in' },
  },
  {
    id: 'uni-iit',
    name: 'IIT Tirupati',
    teluguName: 'ఐఐటి తిరుపతి',
    type: 'central',
    location: 'Tirupati',
    district: 'Tirupati',
    established: '2015',
    description: 'Indian Institute of Technology Tirupati is one of the newer IITs established by the Government of India, offering B.Tech, M.Tech, and PhD programs in engineering and science.',
    website: 'https://www.iittp.ac.in',
    recognition: ['Institute of National Importance', 'UGC Recognized', 'AICTE Approved'],
    source: { type: 'official', label: 'IIT Tirupati Official Website', lastVerified: '2026-01', url: 'https://www.iittp.ac.in' },
  },
  {
    id: 'uni-iit',
    name: 'IIIT Sri City',
    teluguName: 'ఐఐఐటి శ్రీ సిటీ',
    type: 'central',
    location: 'Sri City',
    district: 'Chittoor',
    established: '2013',
    description: 'Indian Institute of Information Technology Sri City is an autonomous institute offering B.Tech, M.Tech, and PhD programs focused on IT and computer science.',
    website: 'https://www.iiits.ac.in',
    recognition: ['Institute of National Importance', 'UGC Recognized'],
    source: { type: 'official', label: 'IIIT Sri City Official Website', lastVerified: '2026-01', url: 'https://www.iiits.ac.in' },
  },
  {
    id: 'uni-vssd',
    name: 'Vignan\'s Foundation for Science, Technology & Research',
    teluguName: 'విగ్నన్ విశ్వవిద్యాలయం',
    type: 'deemed',
    location: 'Guntur',
    district: 'Guntur',
    established: '2009',
    description: 'Deemed-to-be university offering engineering, pharmacy, management, and science programs with a focus on research and innovation.',
    website: 'https://vignan.ac.in',
    recognition: ['UGC Deemed University', 'NAAC A Grade', 'AICTE Approved'],
    source: { type: 'official', label: 'VFSTR Official Website', lastVerified: '2026-01', url: 'https://vignan.ac.in' },
  },
  {
    id: 'uni-kl',
    name: 'KL Deemed to be University',
    teluguName: 'కెఎల్ విశ్వవిద్యాలయం',
    type: 'deemed',
    location: 'Vaddeswaram, Guntur',
    district: 'Guntur',
    established: '2009',
    description: 'Deemed university offering engineering, management, law, pharmacy, and sciences. Known for its large campus and strong placement record.',
    website: 'https://www.kluniversity.in',
    recognition: ['UGC Deemed University', 'NAAC A++ Grade', 'AICTE Approved'],
    source: { type: 'official', label: 'KL University Official Website', lastVerified: '2026-01', url: 'https://www.kluniversity.in' },
  },
  {
    id: 'uni-gitam',
    name: 'GITAM University',
    teluguName: 'గితం విశ్వవిద్యాలయం',
    type: 'deemed',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    established: '2009',
    description: 'Gandhi Institute of Technology and Management is a deemed university with campuses in Visakhapatnam, Hyderabad, and Bengaluru, offering programs across engineering, management, pharmacy, law, and sciences.',
    website: 'https://www.gitam.edu',
    recognition: ['UGC Deemed University', 'NAAC A+ Grade', 'AICTE Approved'],
    source: { type: 'official', label: 'GITAM Official Website', lastVerified: '2026-01', url: 'https://www.gitam.edu' },
  },
  {
    id: 'uni-spmvv',
    name: 'Sri Padmavati Mahila Visvavidyalayam',
    teluguName: 'శ్రీ పద్మావతి మహిళా విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Tirupati',
    district: 'Tirupati',
    established: '1983',
    description: 'Women\'s university in Tirupati dedicated to women\'s education, offering programs in arts, science, commerce, engineering, pharmacy, and management.',
    website: 'https://www.spmvv.ac.in',
    recognition: ['UGC Recognized', 'NAAC A Grade'],
    source: { type: 'official', label: 'SPMVV Official Website', lastVerified: '2026-01', url: 'https://www.spmvv.ac.in' },
  },
  {
    id: 'uni-dravidian',
    name: 'Dravidian University',
    teluguName: 'ద్రావిడ విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Kuppam',
    district: 'Chittoor',
    established: '1997',
    description: 'Inter-state university established by the Dravidian family of states (AP, Telangana, Tamil Nadu, Karnataka, Kerala) for research and development in Dravidian languages and culture.',
    website: 'https://www.dravidianuniversity.ac.in',
    recognition: ['UGC Recognized'],
    source: { type: 'official', label: 'Dravidian University Official Website', lastVerified: '2026-01', url: 'https://www.dravidianuniversity.ac.in' },
  },
  {
    id: 'uni-sk',
    name: 'Sri Krishnadevaraya University',
    teluguName: 'శ్రీ కృష్ణదేవరాయ విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Anantapur',
    district: 'Anantapur',
    established: '1981',
    description: 'State university serving the Rayalaseema region, offering undergraduate, postgraduate, and research programs in arts, science, commerce, and engineering.',
    website: 'https://www.skuniversity.ac.in',
    recognition: ['UGC Recognized', 'NAAC B++ Grade'],
    source: { type: 'official', label: 'SKU Official Website', lastVerified: '2026-01', url: 'https://www.skuniversity.ac.in' },
  },
  {
    id: 'uni-yogi',
    name: 'Yogi Vemana University',
    teluguName: 'యోగి వేమన విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Kadapa',
    district: 'YSR Kadapa',
    established: '2006',
    description: 'State university serving the Rayalaseema region, offering programs in arts, science, commerce, and technology with a focus on research.',
    website: 'https://www.yogivemanauniversity.ac.in',
    recognition: ['UGC Recognized', 'NAAC B Grade'],
    source: { type: 'official', label: 'YVU Official Website', lastVerified: '2026-01', url: 'https://www.yogivemanauniversity.ac.in' },
  },
  {
    id: 'uni-vssd2',
    name: 'Veeraya Hemavathi Krishnamma Nayudu University',
    teluguName: 'వీరయ్య హేమవతి కృష్ణమ్మ నాయుడు విశ్వవిద్యాలయం',
    type: 'state',
    location: 'Narsipatnam',
    district: 'Visakhapatnam',
    established: '2019',
    description: 'Newer state university serving the combined Visakhapatnam agency area, offering undergraduate and postgraduate programs.',
    website: 'https://vhknuniversity.edu.in',
    recognition: ['UGC Recognized'],
    source: { type: 'official', label: 'VHKN University Official Website', lastVerified: '2026-01', url: 'https://vhknuniversity.edu.in' },
  },
  {
    id: 'uni-srm',
    name: 'SRM University-AP',
    teluguName: 'ఎస్ఆర్‌ఎం విశ్వవిద్యాలయం',
    type: 'private',
    location: 'Neerukonda, Guntur',
    district: 'Guntur',
    established: '2017',
    description: 'Multi-stream private university offering engineering, liberal arts, science, management, and medical programs with a modern campus and international collaborations.',
    website: 'https://ap.srmuniversity.ac.in',
    recognition: ['UGC Recognized Private University', 'AICTE Approved'],
    source: { type: 'official', label: 'SRM-AP Official Website', lastVerified: '2026-01', url: 'https://ap.srmuniversity.ac.in' },
  },
  {
    id: 'uni-aurora',
    name: 'Aurora Deemed University',
    teluguName: 'అరోరా విశ్వవిద్యాలయం',
    type: 'deemed',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    established: '2020',
    description: 'Deemed university offering engineering, management, and science programs with a focus on industry-aligned education.',
    website: 'https://aurora.ac.in',
    recognition: ['UGC Deemed University'],
    source: { type: 'official', label: 'Aurora University Official Website', lastVerified: '2026-01', url: 'https://aurora.ac.in' },
  },
  {
    id: 'uni-reva',
    name: 'Reva University (AP Campus)',
    teluguName: 'రేవా విశ్వవిద్యాలయం',
    type: 'private',
    location: 'Kuppam',
    district: 'Chittoor',
    established: '2022',
    description: 'Private university campus offering engineering, management, and science programs with a focus on technology and innovation.',
    website: 'https://reva.edu.in',
    recognition: ['UGC Recognized Private University'],
    source: { type: 'official', label: 'Reva University Official Website', lastVerified: '2026-01', url: 'https://reva.edu.in' },
  },
];

// ===== Institution Profiles =====
export const institutionProfiles: InstitutionProfile[] = [
  {
    id: 'col-1',
    name: 'Andhra University College of Engineering',
    teluguName: 'ఆంధ్ర విశ్వవిద్యాలయం ఇంజనీరింగ్ కళాశాల',
    type: 'engineering',
    location: 'Waltair, Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530003',
    distanceKm: 3.2,
    description: 'Premier government engineering college established in 1955, offering B.Tech, M.Tech, and PhD programs across multiple branches. One of the oldest engineering colleges in South India.',
    website: 'https://www.andhrauniversity.edu.in',
    established: '1955',
    address: 'Andhra University College of Engineering, Waltair Junction, Visakhapatnam, Andhra Pradesh 530003',
    contactPhone: '+91-891-2844000',
    email: 'info@andhrauniversity.edu.in',
    nearbyLandmark: 'Andhra University Main Gate, Waltair Junction',
    oamdcCode: 'Not available',
    institutionCode: 'AUCE-VSKP',
    courses: [
      { name: 'B.Tech Computer Science & Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '120', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech Electronics & Communication', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '120', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech Mechanical Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech Civil Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'M.Tech Computer Science', degreeType: 'M.Tech', duration: '2 years', eligibility: 'B.Tech, GATE/PGECET', intake: '24', admissionMethod: 'AP PGECET Counselling', admissionStartDate: 'Aug 2026', admissionDeadline: 'Sep 15, 2026' },
      { name: 'PhD Engineering', degreeType: 'PhD', duration: '3-5 years', eligibility: 'M.Tech/M.E.', admissionMethod: 'University Entrance + Interview' },
    ],
    fees: [
      { category: 'Tuition (B.Tech)', amount: '₹10,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹2,500', frequency: 'one-time', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Examination Fee', amount: '₹1,500/semester', frequency: 'semester', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Hostel Fee', amount: '₹8,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-10' },
      { category: 'Library Fee', amount: '₹500/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
    ],
    management: [
      { name: 'Prof. P.V. Arunachalam', designation: 'Principal', info: 'Department of Mechanical Engineering' },
      { name: 'Prof. G. Satyanarayana', designation: 'Vice-Principal', info: 'Department of CSE' },
    ],
    facilities: [
      { name: 'Central Library', available: true, description: 'Over 200,000 books and journals' },
      { name: 'Hostel (Boys)', available: true, description: 'Capacity: 400 students' },
      { name: 'Hostel (Girls)', available: true, description: 'Capacity: 200 students' },
      { name: 'Sports Complex', available: true },
      { name: 'Computer Labs', available: true, description: 'Multiple labs with high-speed internet' },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Transport', available: true, description: 'College bus service from city' },
      { name: 'Medical Center', available: true },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 4, text: 'Good faculty in CSE department. The professors are experienced and the curriculum is updated regularly. Lab facilities are decent but some equipment needs upgrading.', date: '2026-01-15', courseYear: 'B.Tech CSE, 3rd year', verifiedStudent: false, helpfulCount: 12 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'campus', rating: 3, text: 'Campus is beautiful and green. Library is excellent. However, hostel food quality needs improvement. Wi-Fi is available but can be slow during peak hours.', date: '2025-12-20', courseYear: 'B.Tech ECE, 2nd year', verifiedStudent: false, helpfulCount: 8 },
      { id: 'r3', authorName: 'Anonymous Student', category: 'experience', rating: 4, text: 'Placements are good for CSE and IT branches. Core branches have fewer placement opportunities. The training and placement cell is supportive.', date: '2025-11-10', courseYear: 'B.Tech Mech, Final year', verifiedStudent: false, helpfulCount: 15 },
      { id: 'r4', authorName: 'Anonymous Student', category: 'transparency', rating: 3, text: 'No hidden fees. Admission process was transparent through EAPCET. However, some lab fees were collected mid-semester which was unexpected.', date: '2025-10-05', courseYear: 'B.Tech Civil, 1st year', verifiedStudent: false, helpfulCount: 5 },
    ],
    affiliation: {
      affiliatedUniversity: 'Andhra University (Constituent College)',
      ugcStatus: 'UGC Recognized',
      aicteStatus: 'AICTE Approved',
      naacAccreditation: 'NAAC A Grade (2022)',
      nirfRank: 'Ranked in engineering category',
      aisheCode: 'Not available',
    },
    trustBadge: 'official',
    source: { type: 'official', label: 'Andhra University Official Website', lastVerified: '2026-01', url: 'https://www.andhrauniversity.edu.in' },
    affiliationSource: { type: 'government', label: 'UGC / NAAC Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-2',
    name: 'Gayatri Vidya Parishad College of Engineering',
    teluguName: 'గాయత్రి విద్యా పరిషత్ ఇంజనీరింగ్',
    type: 'engineering',
    location: 'Madhurawada, Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530048',
    distanceKm: 8.5,
    description: 'Autonomous engineering college affiliated to JNTU Kakinada with excellent placement record. Offers B.Tech and M.Tech programs in modern branches including AI & ML.',
    website: 'https://gvpce.ac.in',
    established: '2001',
    address: 'GVP College of Engineering, Madhurawada, Visakhapatnam, Andhra Pradesh 530048',
    contactPhone: '+91-891-2670501',
    email: 'principal@gvpce.ac.in',
    nearbyLandmark: 'Madhurawada IT Hill',
    oamdcCode: 'Not available',
    institutionCode: 'GVPCE-VSKP',
    courses: [
      { name: 'B.Tech Computer Science & Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '180', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech Information Technology', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '120', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech Electronics & Communication', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '120', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'B.Tech AI & Machine Learning', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, AP EAPCET rank', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 31, 2026' },
      { name: 'M.Tech Computer Science', degreeType: 'M.Tech', duration: '2 years', eligibility: 'B.Tech, PGECET', intake: '24', admissionMethod: 'AP PGECET Counselling' },
    ],
    fees: [
      { category: 'Tuition (B.Tech)', amount: '₹35,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Admission Fee', amount: '₹5,000', frequency: 'one-time', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Examination Fee', amount: '₹2,000/semester', frequency: 'semester', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Transport', amount: '₹12,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Hostel', amount: '₹45,000/year', frequency: 'annual', sourceType: 'student-reported', lastVerified: '2025-09' },
    ],
    management: [
      { name: 'Dr. K. Somi Raju', designation: 'Principal', info: 'Department of CSE' },
      { name: 'Sri M. V. V. Prasad', designation: 'Correspondent', info: 'Gayatri Vidya Parishad' },
    ],
    facilities: [
      { name: 'Central Library', available: true, description: 'Digital library with e-resources' },
      { name: 'Hostel (Boys)', available: true },
      { name: 'Hostel (Girls)', available: true },
      { name: 'Sports Ground', available: true },
      { name: 'Computer Labs', available: true, description: 'Modern labs with latest software' },
      { name: 'Auditorium', available: true, description: '500-seater auditorium' },
      { name: 'Cafeteria', available: true },
      { name: 'Transport', available: true, description: 'Bus service across the city' },
      { name: 'Gym', available: true },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 4, text: 'Autonomous status allows updated curriculum. Faculty is well-qualified. Practical sessions are good. AI&ML branch has dedicated labs.', date: '2026-01-20', courseYear: 'B.Tech AI&ML, 2nd year', verifiedStudent: false, helpfulCount: 10 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'experience', rating: 5, text: 'Excellent placements in 2025. Over 80% of CSE students placed with average package of 5.5 LPA. Top recruiters include TCS, Infosys, Wipro, and some product companies.', date: '2025-12-15', courseYear: 'B.Tech CSE, Final year', verifiedStudent: false, helpfulCount: 20 },
      { id: 'r3', authorName: 'Anonymous Student', category: 'campus', rating: 3, text: 'Campus is compact. Labs are good but the library could be bigger. Canteen food is average. Good Wi-Fi coverage across campus.', date: '2025-11-08', courseYear: 'B.Tech IT, 3rd year', verifiedStudent: false, helpfulCount: 7 },
    ],
    affiliation: {
      affiliatedUniversity: 'JNTU Kakinada (Autonomous)',
      ugcStatus: 'UGC Recognized (Autonomous)',
      aicteStatus: 'AICTE Approved',
      naacAccreditation: 'NAAC A Grade',
      aisheCode: 'Not available',
    },
    trustBadge: 'verified-org',
    source: { type: 'college-provided', label: 'GVPCE Official Website', lastVerified: '2026-01', url: 'https://gvpce.ac.in' },
    affiliationSource: { type: 'government', label: 'AICTE / NAAC Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-3',
    name: 'Mrs. AVN College',
    teluguName: 'ఎ.వి.ఎన్ కళాశాల',
    type: 'degree',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530001',
    distanceKm: 2.1,
    description: 'One of the oldest degree colleges in Andhra Pradesh, established in 1860. Offers BA, BSc, BCom, and MSc programs. Heritage institution with a long academic tradition.',
    website: 'https://avncollege.ac.in',
    established: '1860',
    address: 'Mrs. AVN College, Waltair Road, Visakhapatnam, Andhra Pradesh 530001',
    contactPhone: '+91-891-2564567',
    nearbyLandmark: 'Waltair Junction, near AU Main Gate',
    oamdcCode: 'Not available',
    institutionCode: 'AVN-VSKP',
    courses: [
      { name: 'BA (History, Economics, Political Science)', degreeType: 'BA', duration: '3 years', eligibility: '10+2 any stream', intake: '60', admissionMethod: 'AP OAMDC', admissionStartDate: 'Jun 2026', admissionDeadline: 'Aug 15, 2026' },
      { name: 'BSc (Mathematics, Physics, Chemistry)', degreeType: 'BSc', duration: '3 years', eligibility: '10+2 with MPC', intake: '60', admissionMethod: 'AP OAMDC', admissionStartDate: 'Jun 2026', admissionDeadline: 'Aug 15, 2026' },
      { name: 'BSc (Botany, Zoology, Chemistry)', degreeType: 'BSc', duration: '3 years', eligibility: '10+2 with BiPC', intake: '40', admissionMethod: 'AP OAMDC', admissionStartDate: 'Jun 2026', admissionDeadline: 'Aug 15, 2026' },
      { name: 'BCom (General)', degreeType: 'BCom', duration: '3 years', eligibility: '10+2 any stream', intake: '80', admissionMethod: 'AP OAMDC', admissionStartDate: 'Jun 2026', admissionDeadline: 'Aug 15, 2026' },
      { name: 'MSc Mathematics', degreeType: 'MSc', duration: '2 years', eligibility: 'BSc Maths', intake: '30', admissionMethod: 'AU PGCET' },
    ],
    fees: [
      { category: 'Tuition (BA/BSc/BCom)', amount: '₹4,500/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹1,000', frequency: 'one-time', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Examination Fee', amount: '₹800/semester', frequency: 'semester', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Library Fee', amount: '₹300/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
    ],
    management: [
      { name: 'Dr. K. Lakshmi Narayana', designation: 'Principal', info: 'Department of Chemistry' },
    ],
    facilities: [
      { name: 'Library', available: true, description: 'Historic collection with rare books' },
      { name: 'Science Labs', available: true },
      { name: 'Sports Ground', available: true },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Hostel', available: false },
      { name: 'Transport', available: false },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 3, text: 'Experienced faculty especially in science departments. The chemistry and physics labs are well-equipped. Some departments need modernization.', date: '2026-01-10', courseYear: 'BSc MPC, 2nd year', verifiedStudent: false, helpfulCount: 6 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'campus', rating: 4, text: 'Beautiful heritage campus with large trees. The old library building is impressive. No hostel facility which is a drawback for outstation students.', date: '2025-12-05', courseYear: 'BA, 1st year', verifiedStudent: false, helpfulCount: 4 },
    ],
    affiliation: {
      affiliatedUniversity: 'Andhra University',
      ugcStatus: 'UGC Recognized',
      naacAccreditation: 'NAAC B Grade',
      aisheCode: 'Not available',
    },
    trustBadge: 'verified-org',
    source: { type: 'college-provided', label: 'AVN College Official Website', lastVerified: '2026-01', url: 'https://avncollege.ac.in' },
    affiliationSource: { type: 'government', label: 'UGC / NAAC Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-4',
    name: 'Andhra Medical College',
    teluguName: 'ఆంధ్ర వైద్య కళాశాల',
    type: 'medical',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530002',
    distanceKm: 1.5,
    description: 'One of the oldest and most prestigious medical colleges in India, established in 1923. Offers MBBS, MD, MS, and super-specialty courses. Attached to King George Hospital.',
    website: 'https://amc.edu.in',
    established: '1923',
    address: 'Andhra Medical College, Waltair Road, Visakhapatnam, Andhra Pradesh 530002',
    contactPhone: '+91-891-2571111',
    email: 'principal@amc.edu.in',
    nearbyLandmark: 'King George Hospital, Waltair',
    oamdcCode: 'Not available',
    institutionCode: 'AMC-VSKP',
    courses: [
      { name: 'MBBS', degreeType: 'MBBS', duration: '5.5 years (incl. internship)', eligibility: '10+2 with BiPC, NEET-UG qualified', intake: '200', admissionMethod: 'NEET-UG Counselling (MCC)', admissionStartDate: 'Jul 2026', admissionDeadline: 'Sep 2026' },
      { name: 'MD General Medicine', degreeType: 'MD', duration: '3 years', eligibility: 'MBBS, NEET-PG qualified', intake: '12', admissionMethod: 'NEET-PG Counselling' },
      { name: 'MS General Surgery', degreeType: 'MS', duration: '3 years', eligibility: 'MBBS, NEET-PG qualified', intake: '10', admissionMethod: 'NEET-PG Counselling' },
      { name: 'DM Cardiology', degreeType: 'DM', duration: '3 years', eligibility: 'MD Medicine/Pediatrics', admissionMethod: 'NEET-SS Counselling' },
      { name: 'MCh Neurosurgery', degreeType: 'MCh', duration: '3 years', eligibility: 'MS Surgery', admissionMethod: 'NEET-SS Counselling' },
    ],
    fees: [
      { category: 'Tuition (MBBS)', amount: '₹10,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹5,000', frequency: 'one-time', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Examination Fee', amount: '₹2,000/semester', frequency: 'semester', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Hostel', amount: '₹6,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-10' },
    ],
    management: [
      { name: 'Dr. G. Butchi Raju', designation: 'Principal', info: 'Department of General Medicine' },
      { name: 'Dr. P. V. Sudhakar', designation: 'Vice-Principal', info: 'Department of ENT' },
    ],
    facilities: [
      { name: 'Central Library', available: true, description: 'Medical library with 50,000+ books' },
      { name: 'Hostel (Boys)', available: true },
      { name: 'Hostel (Girls)', available: true },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Sports Ground', available: true },
      { name: 'Medical Skills Lab', available: true },
      { name: 'Dissection Hall', available: true },
      { name: 'Mortuary', available: true },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 5, text: 'Excellent clinical exposure at King George Hospital. Huge patient load gives great learning opportunities. Faculty are highly experienced senior doctors.', date: '2026-01-25', courseYear: 'MBBS, Final year', verifiedStudent: false, helpfulCount: 18 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'experience', rating: 4, text: 'Hostel facilities are basic but manageable. The real strength is the clinical training. Postings at KGH are invaluable for practical learning.', date: '2025-12-10', courseYear: 'MBBS, 3rd year', verifiedStudent: false, helpfulCount: 14 },
      { id: 'r3', authorName: 'Anonymous Student', category: 'campus', rating: 3, text: 'Infrastructure is old but functional. Labs need modernization. The library is good with medical journals available. Sports facilities are limited.', date: '2025-11-20', courseYear: 'MBBS, 2nd year', verifiedStudent: false, helpfulCount: 6 },
    ],
    affiliation: {
      affiliatedUniversity: 'Dr. NTR University of Health Sciences, Vijayawada',
      ugcStatus: 'UGC Recognized',
      naacAccreditation: 'NAAC A Grade',
      nirfRank: 'Ranked in medical category',
      aisheCode: 'Not available',
    },
    trustBadge: 'official',
    source: { type: 'official', label: 'Andhra Medical College Official Website', lastVerified: '2026-01', url: 'https://amc.edu.in' },
    affiliationSource: { type: 'government', label: 'NMC / NAAC Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-5',
    name: 'Damodaram Sanjivayya National Law University',
    teluguName: 'దామోదరం సంజీవయ్య జాతీయ న్యాయ విశ్వవిద్యాలయం',
    type: 'law',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530017',
    distanceKm: 12.0,
    description: 'National-level law university established in 2008. Offers BA-LLB (Hons), LLM, and PhD programs. One of the premier legal education institutions in South India.',
    website: 'https://dsnlu.ac.in',
    established: '2008',
    address: 'DSNLU, Sabbavaram, Visakhapatnam, Andhra Pradesh 530017',
    contactPhone: '+91-891-2871111',
    email: 'info@dsnlu.ac.in',
    nearbyLandmark: 'Sabbavaram Village, Tagarapuvalasa Road',
    oamdcCode: 'Not available',
    institutionCode: 'DSNLU-VSKP',
    courses: [
      { name: 'BA-LLB (Hons)', degreeType: 'Integrated LLB', duration: '5 years', eligibility: '10+2 any stream, CLAT score', intake: '120', admissionMethod: 'CLAT Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'LLM (Constitutional Law)', degreeType: 'LLM', duration: '1 year', eligibility: 'LLB, CLAT-PG score', intake: '30', admissionMethod: 'CLAT-PG Counselling' },
      { name: 'LLM (Corporate Law)', degreeType: 'LLM', duration: '1 year', eligibility: 'LLB, CLAT-PG score', intake: '30', admissionMethod: 'CLAT-PG Counselling' },
      { name: 'PhD Law', degreeType: 'PhD', duration: '3-5 years', eligibility: 'LLM with 55%', admissionMethod: 'University Entrance + Interview' },
    ],
    fees: [
      { category: 'Tuition (BA-LLB)', amount: '₹1,20,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹10,000', frequency: 'one-time', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Hostel', amount: '₹30,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Examination Fee', amount: '₹3,000/semester', frequency: 'semester', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Library Fee', amount: '₹2,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
    ],
    management: [
      { name: 'Prof. A. Satya Prasad', designation: 'Vice-Chancellor', info: 'Constitutional Law scholar' },
      { name: 'Prof. S. R. Subramanyam', designation: 'Registrar', info: 'Department of Law' },
    ],
    facilities: [
      { name: 'Law Library', available: true, description: 'Extensive legal database and journals' },
      { name: 'Hostel (Boys)', available: true },
      { name: 'Hostel (Girls)', available: true },
      { name: 'Moot Court', available: true, description: 'Full-size moot court hall' },
      { name: 'Computer Lab', available: true },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Sports', available: true },
      { name: 'Transport', available: true, description: 'Bus service from city' },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 4, text: 'Good faculty with strong academic credentials. The moot court competitions are well-organized. Curriculum is rigorous and covers contemporary legal issues.', date: '2026-01-18', courseYear: 'BA-LLB, 4th year', verifiedStudent: false, helpfulCount: 11 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'experience', rating: 4, text: 'Placements are improving with law firms visiting campus. Internship support is good. The university has a good reputation in the legal fraternity.', date: '2025-12-22', courseYear: 'BA-LLB, 5th year', verifiedStudent: false, helpfulCount: 9 },
      { id: 'r3', authorName: 'Anonymous Student', category: 'campus', rating: 3, text: 'Campus is away from the city which is both peaceful and inconvenient. Hostels are decent. Food is average. Good greenery on campus.', date: '2025-11-15', courseYear: 'LLM, 1st year', verifiedStudent: false, helpfulCount: 4 },
    ],
    affiliation: {
      affiliatedUniversity: 'Autonomous (National Law University)',
      ugcStatus: 'UGC Recognized',
      naacAccreditation: 'Not available',
      aisheCode: 'Not available',
      other: 'Bar Council of India Approved',
    },
    trustBadge: 'official',
    source: { type: 'official', label: 'DSNLU Official Website', lastVerified: '2026-01', url: 'https://dsnlu.ac.in' },
    affiliationSource: { type: 'government', label: 'UGC / BCI Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-6',
    name: 'GVP College of Pharmacy',
    teluguName: 'గాయత్రి విద్యా పరిషత్ ఫార్మసీ కళాశాల',
    type: 'pharmacy',
    location: 'Madhurawada, Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530048',
    distanceKm: 8.7,
    description: 'Pharmacy college offering B.Pharmacy and M.Pharmacy programs, affiliated to JNTU Kakinada. Modern labs and good industry connections.',
    website: 'https://gvpce.ac.in',
    established: '2005',
    address: 'GVP College of Pharmacy, Madhurawada, Visakhapatnam, Andhra Pradesh 530048',
    contactPhone: '+91-891-2670501',
    nearbyLandmark: 'Madhurawada IT Hill',
    oamdcCode: 'Not available',
    institutionCode: 'GVPCP-VSKP',
    courses: [
      { name: 'B.Pharmacy', degreeType: 'B.Pharm', duration: '4 years', eligibility: '10+2 with BiPC/MPC, AP EAPCET rank', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Aug 2026' },
      { name: 'M.Pharmacy (Pharmaceutics)', degreeType: 'M.Pharm', duration: '2 years', eligibility: 'B.Pharm, PGECET', intake: '12', admissionMethod: 'AP PGECET Counselling' },
      { name: 'M.Pharmacy (Pharmaceutical Analysis)', degreeType: 'M.Pharm', duration: '2 years', eligibility: 'B.Pharm, PGECET', intake: '6', admissionMethod: 'AP PGECET Counselling' },
    ],
    fees: [
      { category: 'Tuition (B.Pharm)', amount: '₹45,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Admission Fee', amount: '₹5,000', frequency: 'one-time', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Lab Fee', amount: '₹3,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
    ],
    management: [
      { name: 'Dr. K. V. Ramanamurty', designation: 'Principal', info: 'Department of Pharmaceutics' },
    ],
    facilities: [
      { name: 'Pharmaceutical Labs', available: true, description: 'Modern equipment for research' },
      { name: 'Library', available: true },
      { name: 'Computer Lab', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Transport', available: true },
      { name: 'Hostel', available: false },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 4, text: 'Good practical exposure in pharmaceutics labs. Faculty is knowledgeable. The curriculum covers industry-relevant topics.', date: '2026-01-12', courseYear: 'B.Pharm, 3rd year', verifiedStudent: false, helpfulCount: 7 },
    ],
    affiliation: {
      affiliatedUniversity: 'JNTU Kakinada',
      ugcStatus: 'UGC Recognized',
      aicteStatus: 'AICTE Approved',
      naacAccreditation: 'NAAC A Grade',
      aisheCode: 'Not available',
      other: 'Pharmacy Council of India Approved',
    },
    trustBadge: 'verified-org',
    source: { type: 'college-provided', label: 'GVP Official Website', lastVerified: '2026-01', url: 'https://gvpce.ac.in' },
    affiliationSource: { type: 'government', label: 'PCI / AICTE Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-7',
    name: 'Government Polytechnic, Visakhapatnam',
    teluguName: 'ప్రభుత్వ పాలిటెక్నిక్, విశాఖపట్నం',
    type: 'polytechnic',
    location: 'Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530007',
    distanceKm: 4.5,
    description: 'Government polytechnic offering diploma programs in engineering branches. Well-established institution for technical education after Class 10.',
    website: 'Not available',
    established: '1957',
    address: 'Government Polytechnic, Kancharapalem, Visakhapatnam, Andhra Pradesh 530007',
    contactPhone: '+91-891-2541234',
    nearbyLandmark: 'Kancharapalem Junction',
    oamdcCode: 'Not available',
    institutionCode: 'GP-VSKP',
    courses: [
      { name: 'Diploma in Civil Engineering', degreeType: 'Diploma', duration: '3 years', eligibility: 'Class 10 (SSC)', intake: '60', admissionMethod: 'Polycet Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'Diploma in Mechanical Engineering', degreeType: 'Diploma', duration: '3 years', eligibility: 'Class 10 (SSC)', intake: '60', admissionMethod: 'Polycet Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'Diploma in Electrical Engineering', degreeType: 'Diploma', duration: '3 years', eligibility: 'Class 10 (SSC)', intake: '60', admissionMethod: 'Polycet Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'Diploma in Electronics Engineering', degreeType: 'Diploma', duration: '3 years', eligibility: 'Class 10 (SSC)', intake: '60', admissionMethod: 'Polycet Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
    ],
    fees: [
      { category: 'Tuition', amount: '₹3,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹500', frequency: 'one-time', sourceType: 'official', lastVerified: '2025-12' },
    ],
    management: [
      { name: 'Sri K. Srinivasa Rao', designation: 'Principal', info: 'Department of Mechanical Engineering' },
    ],
    facilities: [
      { name: 'Workshops', available: true, description: 'Mechanical and electrical workshops' },
      { name: 'Library', available: true },
      { name: 'Computer Lab', available: true },
      { name: 'Hostel', available: true },
      { name: 'Sports Ground', available: true },
      { name: 'Cafeteria', available: true },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 3, text: 'Good for practical technical skills. Workshops are well-equipped. Faculty are experienced but some teaching methods are outdated.', date: '2025-12-28', courseYear: 'Diploma Mech, 2nd year', verifiedStudent: false, helpfulCount: 5 },
    ],
    affiliation: {
      affiliatedUniversity: 'State Board of Technical Education & Training, AP',
      aicteStatus: 'AICTE Approved',
      aisheCode: 'Not available',
    },
    trustBadge: 'official',
    source: { type: 'government', label: 'SBTET AP Official Website', lastVerified: '2026-01', url: 'https://sbtet.ap.gov.in' },
    affiliationSource: { type: 'government', label: 'AICTE Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-8',
    name: 'Vignan Institute of Information Technology',
    teluguName: 'విగ్నన్ ఐఐటి',
    type: 'engineering',
    location: 'Duvvada, Visakhapatnam',
    district: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '530049',
    distanceKm: 15.0,
    description: 'Engineering college affiliated to JNTU Kakinada, offering B.Tech programs in core and emerging branches. Part of Vignan Group of Institutions.',
    website: 'https://www.viit.ac.in',
    established: '2002',
    address: 'Vignan Institute of IT, Duvvada, Visakhapatnam, Andhra Pradesh 530049',
    contactPhone: '+91-891-2513167',
    nearbyLandmark: 'Duvvada Railway Station',
    oamdcCode: 'Not available',
    institutionCode: 'VIIT-VSKP',
    courses: [
      { name: 'B.Tech CSE', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 MPC, AP EAPCET', intake: '180', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'B.Tech ECE', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 MPC, AP EAPCET', intake: '120', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'B.Tech Mechanical', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 MPC, AP EAPCET', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
      { name: 'B.Tech Civil', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 MPC, AP EAPCET', intake: '60', admissionMethod: 'AP EAPCET Counselling', admissionStartDate: 'Jun 2026', admissionDeadline: 'Jul 2026' },
    ],
    fees: [
      { category: 'Tuition (B.Tech)', amount: '₹40,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Admission Fee', amount: '₹5,000', frequency: 'one-time', sourceType: 'college-provided', lastVerified: '2025-11' },
      { category: 'Transport', amount: '₹15,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-11' },
    ],
    management: [
      { name: 'Dr. M. S. R. Murty', designation: 'Principal', info: 'Department of ECE' },
    ],
    facilities: [
      { name: 'Library', available: true },
      { name: 'Hostel (Boys)', available: true },
      { name: 'Hostel (Girls)', available: true },
      { name: 'Computer Labs', available: true },
      { name: 'Sports Ground', available: true },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Transport', available: true, description: 'Bus service from city and suburbs' },
    ],
    reviews: [
      { id: 'r1', authorName: 'Anonymous Student', category: 'academics', rating: 3, text: 'Decent college for engineering. Faculty quality varies by department. CSE department is better than others in terms of placements.', date: '2026-01-08', courseYear: 'B.Tech CSE, 3rd year', verifiedStudent: false, helpfulCount: 6 },
      { id: 'r2', authorName: 'Anonymous Student', category: 'experience', rating: 3, text: 'Placements are average. Mass recruiters visit campus. If you work hard, you can get better opportunities. Campus is far from city.', date: '2025-12-18', courseYear: 'B.Tech ECE, Final year', verifiedStudent: false, helpfulCount: 8 },
    ],
    affiliation: {
      affiliatedUniversity: 'JNTU Kakinada',
      aicteStatus: 'AICTE Approved',
      naacAccreditation: 'NAAC B Grade',
      aisheCode: 'Not available',
    },
    trustBadge: 'verified-org',
    source: { type: 'college-provided', label: 'VIIT Official Website', lastVerified: '2026-01', url: 'https://www.viit.ac.in' },
    affiliationSource: { type: 'government', label: 'AICTE / NAAC Public Records', lastVerified: '2026-01' },
  },
  {
    id: 'col-vitap',
    name: 'VIT-AP University',
    teluguName: 'విటాప్ విశ్వవిద్యాలయం',
    type: 'university',
    location: 'AMARAVATI',
    district: 'Guntur',
    state: 'Andhra Pradesh',
    pincode: '522241',
    place: 'AMARAVATI',
    region: 'SW',
    coEducation: 'Co-Education',
    seatsAvailable: 2400,
    description: 'VIT-AP University is a private university offering B.Tech, M.Tech, BBA, B.Com, B.Sc, MBA, and integrated programs with a modern campus beside the AP Secretariat.',
    website: 'https://vitap.ac.in/',
    established: '2020',
    address: 'VIT-AP University, Beside AP Secretariat, Amaravati, Andhra Pradesh – 522241',
    contactPhone: '9908503491',
    email: 'dean.vsl@vitap.ac.in',
    nearbyLandmark: 'Beside AP Secretariat',
    institutionCode: 'VITAP-AMR',
    affiliation: {
      affiliatedUniversity: 'VIT-AP UNIVERSITY',
      ugcStatus: 'UGC Recognized Private University',
      naacAccreditation: 'Not available',
    },
    courses: [
      { name: 'B.Tech Computer Science & Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, VITEEE rank', intake: '600', admissionMethod: 'VITEEE Counselling', admissionStartDate: 'Apr 2026', admissionDeadline: 'Jun 2026' },
      { name: 'B.Tech Electronics & Communication', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, VITEEE rank', intake: '300', admissionMethod: 'VITEEE Counselling', admissionStartDate: 'Apr 2026', admissionDeadline: 'Jun 2026' },
      { name: 'B.Tech Mechanical Engineering', degreeType: 'B.Tech', duration: '4 years', eligibility: '10+2 with MPC, VITEEE rank', intake: '180', admissionMethod: 'VITEEE Counselling', admissionStartDate: 'Apr 2026', admissionDeadline: 'Jun 2026' },
      { name: 'BBA', degreeType: 'BBA', duration: '3 years', eligibility: '10+2 any stream', intake: '120', admissionMethod: 'Merit + Interview' },
      { name: 'Integrated M.Tech', degreeType: 'Integrated M.Tech', duration: '5 years', eligibility: '10+2 with MPC, VITEEE', intake: '60', admissionMethod: 'VITEEE Counselling' },
    ],
    fees: [
      { category: 'Tuition (B.Tech)', amount: '₹1,98,000/year', frequency: 'annual', sourceType: 'official', lastVerified: '2026-01' },
      { category: 'Hostel', amount: '₹95,000/year', frequency: 'annual', sourceType: 'college-provided', lastVerified: '2025-12' },
      { category: 'Admission Fee', amount: '₹12,000', frequency: 'one-time', sourceType: 'official', lastVerified: '2026-01' },
    ],
    management: [
      { name: 'Dr. S.V. Kota Reddy', designation: 'Vice-Chancellor', info: 'Academic Affairs' },
    ],
    facilities: [
      { name: 'Central Library', available: true, description: 'Digital library with e-resources' },
      { name: 'Hostel (Boys)', available: true },
      { name: 'Hostel (Girls)', available: true },
      { name: 'Sports Complex', available: true },
      { name: 'Computer Labs', available: true },
      { name: 'Auditorium', available: true },
      { name: 'Cafeteria', available: true },
      { name: 'Transport', available: true },
      { name: 'Gym', available: true },
    ],
    reviews: [],
    trustBadge: 'official',
    source: { type: 'official', label: 'VIT-AP University Official Website', lastVerified: '2026-01', url: 'https://vitap.ac.in/' },
    affiliationSource: { type: 'government', label: 'UGC Public Records', lastVerified: '2026-01' },
  },
];

// ===== Helper Functions =====
export function getInstitutionById(id: string): InstitutionProfile | undefined {
  return institutionProfiles.find((c) => c.id === id);
}

export const institutionTypeLabels: Record<InstitutionProfile['type'], string> = {
  engineering: 'Engineering',
  degree: 'Degree',
  university: 'University',
  medical: 'Medical',
  law: 'Law',
  pharmacy: 'Pharmacy',
  polytechnic: 'Polytechnic',
  school: 'School',
  other: 'Other',
};

export const universityTypeLabels: Record<University['type'], string> = {
  state: 'State University',
  central: 'Central University',
  deemed: 'Deemed University',
  private: 'Private University',
};

export const apDistricts: string[] = [
  'All Districts',
  'Visakhapatnam',
  'East Godavari',
  'West Godavari',
  'Krishna',
  'Guntur',
  'Sri Potti Sriramulu Nellore',
  'Chittoor',
  'Tirupati',
  'YSR Kadapa',
  'Anantapur',
  'Kurnool',
  'Prakasam',
  'Srikakulam',
  'Vizianagaram',
];

export const dataSourceLabels: Record<DataSourceType, string> = {
  'official': 'Official Source',
  'government': 'Government Source',
  'college-provided': 'College Provided',
  'student-experience': 'Student Experience',
  'community-report': 'Community Report',
  'needs-verification': 'Needs Verification',
};

export const reviewCategoryLabels: Record<StudentReview['category'], string> = {
  academics: 'Academics',
  campus: 'Campus',
  experience: 'Student Experience',
  transparency: 'Transparency',
};

export function getMapUrl(address: string): string {
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(address)}`;
}

export function getDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}
