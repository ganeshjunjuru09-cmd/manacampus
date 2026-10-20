import type { TrustBadgeType } from '@/components/trust/trust-badge';

export interface ExamResult {
  id: string;
  examName: string;
  teluguName?: string;
  board: string;
  category: string;
  resultDate: string;
  status: 'announced' | 'expected';
  url: string;
  trustBadge: TrustBadgeType;
}

export interface CETExam {
  id: string;
  name: string;
  fullName: string;
  teluguName?: string;
  description: string;
  conductingBody: string;
  category: string;
  applicationDates: string;
  examDate: string;
  resultsDate: string;
  officialUrl: string;
  trustBadge: TrustBadgeType;
}

export interface Admission {
  id: string;
  title: string;
  teluguTitle?: string;
  institution: string;
  category: string;
  location: string;
  deadline: string;
  description: string;
  officialUrl: string;
  trustBadge: TrustBadgeType;
}

export interface Course {
  id: string;
  title: string;
  provider: string;
  category: string;
  duration: string;
  mode: 'online' | 'offline' | 'hybrid';
  certification: string;
  description: string;
  officialUrl: string;
  trustBadge: TrustBadgeType;
}

export interface BookResource {
  id: string;
  title: string;
  author: string;
  category: string;
  format: 'PDF' | 'eBook' | 'Textbook';
  description: string;
  downloadUrl: string;
  trustBadge: TrustBadgeType;
}

export interface College {
  id: string;
  name: string;
  teluguName?: string;
  type: 'university' | 'engineering' | 'degree' | 'medical' | 'law' | 'pharmacy';
  location: string;
  description: string;
  courses: string[];
  website: string;
  trustBadge: TrustBadgeType;
}

export interface Institution {
  id: string;
  name: string;
  teluguName?: string;
  category: string;
  location: string;
  description: string;
  contact: string;
  website?: string;
  trustBadge: TrustBadgeType;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  teluguTitle?: string;
  department: string;
  category: string;
  description: string;
  eligibility: string[];
  benefits: string;
  officialUrl: string;
  trustBadge: TrustBadgeType;
}

export const examResults: ExamResult[] = [
  {
    id: 'er-1',
    examName: 'SSC (Class 10) Results',
    teluguName: 'ఎస్ఎస్సి (10వ తరగతి) ఫలితాలు',
    board: 'AP Board of Secondary Education',
    category: 'Secondary',
    resultDate: '2026-05-10',
    status: 'announced',
    url: 'https://www.bse.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'er-2',
    examName: 'Intermediate (Class 11-12) Results',
    teluguName: 'ఇంటర్మీడియట్ ఫలితాలు',
    board: 'AP Board of Intermediate Education',
    category: 'Intermediate',
    resultDate: '2026-04-25',
    status: 'announced',
    url: 'https://wwwbie.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'er-3',
    examName: 'AP EAPCET Results',
    teluguName: 'ఎపి ఈఎప్‌సెట్ ఫలితాలు',
    board: 'JNTU Kakinada',
    category: 'Entrance',
    resultDate: '2026-06-15',
    status: 'announced',
    url: 'https://sche.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'er-4',
    examName: 'Degree Exam Results',
    teluguName: 'డిగ్రీ పరీక్షా ఫలితాలు',
    board: 'Andhra University',
    category: 'University',
    resultDate: '2026-07-01',
    status: 'announced',
    url: 'https://www.andhrauniversity.edu.in',
    trustBadge: 'official',
  },
  {
    id: 'er-5',
    examName: 'AP ICET Results',
    teluguName: 'ఎపి ఐసెట్ ఫలితాలు',
    board: 'Sri Venkateswara University',
    category: 'Entrance',
    resultDate: '2026-08-20',
    status: 'announced',
    url: 'https://sche.ap.gov.in/ICET',
    trustBadge: 'official',
  },
  {
    id: 'er-6',
    examName: 'PGCET Results',
    teluguName: 'పిజిసెట్ ఫలితాలు',
    board: 'Andhra University',
    category: 'Postgraduate',
    resultDate: '2026-09-30',
    status: 'expected',
    url: 'https://sche.ap.gov.in/PGCET',
    trustBadge: 'official',
  },
];

export const cetExams: CETExam[] = [
  {
    id: 'cet-eapcet',
    name: 'AP EAPCET',
    fullName: 'AP Engineering, Agriculture & Pharmacy Common Entrance Test',
    teluguName: 'ఎపి ఈఎప్‌సెట్',
    description: 'Common entrance test for admission into engineering, agriculture, and pharmacy colleges across Andhra Pradesh.',
    conductingBody: 'JNTU Kakinada on behalf of APSCHE',
    category: 'Engineering / Agriculture / Pharmacy',
    applicationDates: 'Mar 12 – Apr 15, 2026',
    examDate: 'May 20–24, 2026',
    resultsDate: 'Jun 15, 2026',
    officialUrl: 'https://sche.ap.gov.in/EAPCET',
    trustBadge: 'official',
  },
  {
    id: 'cet-icet',
    name: 'AP ICET',
    fullName: 'AP Integrated Common Entrance Test (MBA/MCA)',
    teluguName: 'ఎపి ఐసెట్',
    description: 'Entrance exam for admission into MBA and MCA programs in universities and affiliated colleges across AP.',
    conductingBody: 'Sri Venkateswara University on behalf of APSCHE',
    category: 'MBA / MCA',
    applicationDates: 'Apr 10 – May 10, 2026',
    examDate: 'Jul 15, 2026',
    resultsDate: 'Aug 20, 2026',
    officialUrl: 'https://sche.ap.gov.in/ICET',
    trustBadge: 'official',
  },
  {
    id: 'cet-lawcet',
    name: 'AP LAWCET',
    fullName: 'AP Law Common Entrance Test',
    teluguName: 'ఎపి లాసెట్',
    description: 'Entrance exam for admission into 3-year and 5-year LLB programs in law colleges across Andhra Pradesh.',
    conductingBody: 'Acharya Nagarjuna University on behalf of APSCHE',
    category: 'Law (LLB)',
    applicationDates: 'May 1 – Jun 15, 2026',
    examDate: 'Aug 5, 2026',
    resultsDate: 'Sep 10, 2026',
    officialUrl: 'https://sche.ap.gov.in/LAWCET',
    trustBadge: 'official',
  },
  {
    id: 'cet-ecet',
    name: 'AP ECET',
    fullName: 'AP Engineering Common Entrance Test (Lateral Entry)',
    teluguName: 'ఎపి ఈసెట్',
    description: 'Lateral entry entrance test for diploma holders and B.Sc graduates into 2nd year engineering programs.',
    conductingBody: 'JNTU Anantapur on behalf of APSCHE',
    category: 'Engineering (Lateral Entry)',
    applicationDates: 'Mar 20 – Apr 25, 2026',
    examDate: 'May 30, 2026',
    resultsDate: 'Jun 20, 2026',
    officialUrl: 'https://sche.ap.gov.in/ECET',
    trustBadge: 'official',
  },
  {
    id: 'cet-pgecet',
    name: 'AP PGECET',
    fullName: 'AP Postgraduate Engineering Common Entrance Test',
    teluguName: 'ఎపి పిజిఈసెట్',
    description: 'Entrance exam for admission into M.Tech, M.Pharmacy, and Pharm.D postgraduate programs in AP.',
    conductingBody: 'Andhra University on behalf of APSCHE',
    category: 'Postgraduate Engineering / Pharmacy',
    applicationDates: 'Apr 15 – May 20, 2026',
    examDate: 'Jul 25, 2026',
    resultsDate: 'Sep 15, 2026',
    officialUrl: 'https://sche.ap.gov.in/PGECET',
    trustBadge: 'official',
  },
  {
    id: 'cet-edcet',
    name: 'AP EDCET',
    fullName: 'AP Education Common Entrance Test (B.Ed)',
    teluguName: 'ఎపి ఎడ్‌సెట్',
    description: 'Entrance exam for admission into B.Ed and B.Ed Special Education programs across AP.',
    conductingBody: 'Andhra University on behalf of APSCHE',
    category: 'Education (B.Ed)',
    applicationDates: 'May 5 – Jun 20, 2026',
    examDate: 'Aug 10, 2026',
    resultsDate: 'Sep 20, 2026',
    officialUrl: 'https://sche.ap.gov.in/EDCET',
    trustBadge: 'official',
  },
];

export const admissions: Admission[] = [
  {
    id: 'adm-1',
    title: 'B.Tech Admissions — Andhra University',
    teluguTitle: 'బి.టెక్ ప్రవేశాలు — ఆంధ్ర విశ్వవిద్యాలయం',
    institution: 'Andhra University College of Engineering',
    category: 'Engineering',
    location: 'Visakhapatnam, AP',
    deadline: '2026-07-31',
    description: 'Admission through AP EAPCET counselling for B.Tech in CSE, ECE, Mech, Civil, and IT branches. 2026–27 batch.',
    officialUrl: 'https://www.andhrauniversity.edu.in',
    trustBadge: 'official',
  },
  {
    id: 'adm-2',
    title: 'Degree Admissions (AP OAMDC)',
    teluguTitle: 'డిగ్రీ ప్రవేశాలు',
    institution: 'AP Online Admission Management System',
    category: 'Undergraduate',
    location: 'Across Andhra Pradesh',
    deadline: '2026-08-15',
    description: 'Online admission portal for BA, BSc, BCom, BBA across government and private degree colleges in AP.',
    officialUrl: 'https://oamdc.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'adm-3',
    title: 'MBA Admissions — AU School of Management',
    teluguTitle: 'ఎంబిఎ ప్రవేశాలు',
    institution: 'Andhra University School of Management Studies',
    category: 'Management',
    location: 'Visakhapatnam, AP',
    deadline: '2026-09-15',
    description: 'Admission through AP ICET counselling for MBA program with specializations in Finance, HR, and Marketing.',
    officialUrl: 'https://www.andhrauniversity.edu.in',
    trustBadge: 'official',
  },
  {
    id: 'adm-4',
    title: 'B.Pharmacy Admissions — GVP College',
    teluguTitle: 'బి.ఫార్మసీ ప్రవేశాలు',
    institution: 'Gayatri Vidya Parishad College of Pharmacy',
    category: 'Pharmacy',
    location: 'Visakhapatnam, AP',
    deadline: '2026-08-05',
    description: 'B.Pharmacy admissions through AP EAPCET. 60 seats available for the 2026–27 academic year.',
    officialUrl: 'https://gvpce.ac.in',
    trustBadge: 'verified-org',
  },
];

export const certificateCourses: Course[] = [
  {
    id: 'course-1',
    title: 'Python Programming Certification',
    provider: 'APSSDC',
    category: 'IT / Programming',
    duration: '3 months',
    mode: 'online',
    certification: 'APSSDC Certificate',
    description: 'Learn Python fundamentals, data structures, and basic data analysis with hands-on projects.',
    officialUrl: 'https://apssdc.in',
    trustBadge: 'official',
  },
  {
    id: 'course-2',
    title: 'Web Development Bootcamp',
    provider: 'NIELIT',
    category: 'IT / Web',
    duration: '6 weeks',
    mode: 'hybrid',
    certification: 'NIELIT Certificate',
    description: 'HTML, CSS, JavaScript, and React basics with a capstone project building a responsive website.',
    officialUrl: 'https://nielit.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'course-3',
    title: 'Digital Marketing Fundamentals',
    provider: 'PMKVY',
    category: 'Marketing',
    duration: '2 months',
    mode: 'online',
    certification: 'PMKVY Certificate',
    description: 'SEO, social media marketing, Google Ads, and content strategy with practical assignments.',
    officialUrl: 'https://pmkvyofficial.org',
    trustBadge: 'official',
  },
  {
    id: 'course-4',
    title: 'Tally with GST',
    provider: 'APSSDC',
    category: 'Accounting',
    duration: '1 month',
    mode: 'offline',
    certification: 'APSSDC Certificate',
    description: 'Accounting with Tally Prime, GST filing, and inventory management for small businesses.',
    officialUrl: 'https://apssdc.in',
    trustBadge: 'official',
  },
  {
    id: 'course-5',
    title: 'Spoken English & Communication Skills',
    provider: 'NIELIT',
    category: 'Soft Skills',
    duration: '4 weeks',
    mode: 'online',
    certification: 'NIELIT Certificate',
    description: 'Improve spoken English fluency, interview skills, and workplace communication.',
    officialUrl: 'https://nielit.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'course-6',
    title: 'Data Science with R',
    provider: 'APSSDC',
    category: 'Data Science',
    duration: '4 months',
    mode: 'online',
    certification: 'APSSDC Certificate',
    description: 'R programming, statistical analysis, data visualization, and machine learning basics.',
    officialUrl: 'https://apssdc.in',
    trustBadge: 'official',
  },
];

export const bookResources: BookResource[] = [
  {
    id: 'book-1',
    title: 'AP Intermediate Mathematics — Textbook',
    author: 'AP Board of Intermediate Education',
    category: 'Intermediate',
    format: 'Textbook',
    description: 'Complete mathematics textbook for Intermediate 1st and 2nd year, covering algebra, calculus, and coordinate geometry.',
    downloadUrl: 'https://bie.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'book-2',
    title: 'Telugu Grammar Guide (తెలుగు వ్యాకరణం)',
    author: 'APSCERT',
    category: 'Languages',
    format: 'PDF',
    description: 'Comprehensive Telugu grammar reference for students from Class 6 to Intermediate level.',
    downloadUrl: 'https://apscert.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'book-3',
    title: 'General Knowledge & Current Affairs 2026',
    author: 'ManaCampus Team',
    category: 'Competitive Exams',
    format: 'PDF',
    description: 'Curated GK and current affairs guide covering national and AP-specific events for competitive exam preparation.',
    downloadUrl: '/resources/gk-2026.pdf',
    trustBadge: 'verified-info',
  },
  {
    id: 'book-4',
    title: 'Python Programming — Notes for Beginners',
    author: 'APSSDC',
    category: 'IT / Programming',
    format: 'PDF',
    description: 'Step-by-step Python notes with examples, exercises, and mini-projects for absolute beginners.',
    downloadUrl: 'https://apssdc.in',
    trustBadge: 'official',
  },
  {
    id: 'book-5',
    title: 'SSC Science Study Material',
    author: 'APSCERT',
    category: 'Secondary',
    format: 'PDF',
    description: 'Physics, chemistry, and biology study material aligned with AP SSC syllabus.',
    downloadUrl: 'https://apscert.gov.in',
    trustBadge: 'official',
  },
];

export const colleges: College[] = [
  {
    id: 'col-1',
    name: 'Andhra University College of Engineering',
    teluguName: 'ఆంధ్ర విశ్వవిద్యాలయం ఇంజనీరింగ్ కళాశాల',
    type: 'engineering',
    location: 'Waltair, Visakhapatnam, AP',
    description: 'Premier government engineering college offering B.Tech, M.Tech, and PhD programs across multiple branches.',
    courses: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech Mechanical', 'B.Tech Civil', 'M.Tech', 'PhD'],
    website: 'https://www.andhrauniversity.edu.in',
    trustBadge: 'official',
  },
  {
    id: 'col-2',
    name: 'Gayatri Vidya Parishad College of Engineering',
    teluguName: 'గాయత్రి విద్యా పరిషత్ ఇంజనీరింగ్',
    type: 'engineering',
    location: 'Madhurawada, Visakhapatnam, AP',
    description: 'Autonomous engineering college affiliated to JNTU Kakinada with excellent placement record.',
    courses: ['B.Tech CSE', 'B.Tech IT', 'B.Tech ECE', 'B.Tech AI&ML', 'M.Tech'],
    website: 'https://gvpce.ac.in',
    trustBadge: 'verified-org',
  },
  {
    id: 'col-3',
    name: 'Mrs. AVN College',
    teluguName: 'ఎ.వి.ఎన్ కళాశాల',
    type: 'degree',
    location: 'Visakhapatnam, AP',
    description: 'One of the oldest degree colleges in Andhra Pradesh offering BA, BSc, and BCom programs.',
    courses: ['BA', 'BSc', 'BCom', 'MSc'],
    website: 'https://avncollege.ac.in',
    trustBadge: 'verified-org',
  },
  {
    id: 'col-4',
    name: 'Andhra Medical College',
    teluguName: 'ఆంధ్ర వైద్య కళాశాల',
    type: 'medical',
    location: 'Visakhapatnam, AP',
    description: 'Government medical college offering MBBS, MD, MS, and super-specialty courses.',
    courses: ['MBBS', 'MD', 'MS', 'DM', 'MCh'],
    website: 'https://amc.edu.in',
    trustBadge: 'official',
  },
  {
    id: 'col-5',
    name: 'Damodaram Sanjivayya National Law University',
    teluguName: 'దామోదరం సంజీవయ్య జాతీయ న్యాయ విశ్వవిద్యాలయం',
    type: 'law',
    location: 'Visakhapatnam, AP',
    description: 'National-level law university offering BA-LLB, LLM, and PhD programs in law.',
    courses: ['BA-LLB (Hons)', 'LLM', 'PhD'],
    website: 'https://dsnlu.ac.in',
    trustBadge: 'official',
  },
];

export const institutions: Institution[] = [
  {
    id: 'inst-1',
    name: 'AP State Council of Higher Education (APSCHE)',
    teluguName: 'ఎపి ఉన్నత విద్యా మండలి',
    category: 'Higher Education',
    location: 'Hyderabad',
    description: 'Statutory body that conducts all common entrance tests and admission counselling in Andhra Pradesh.',
    contact: '+91-40-2360-4007',
    website: 'https://apsche.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'inst-2',
    name: 'Board of Intermediate Education, AP',
    teluguName: 'ఇంటర్మీడియట్ విద్యా బోర్డు',
    category: 'Intermediate Education',
    location: 'Vijayawada, AP',
    description: 'Governing body for Intermediate (Class 11–12) education, syllabus, and examinations across AP.',
    contact: '+91-866-257-8001',
    website: 'https://bie.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'inst-3',
    name: 'AP State Skill Development Corporation (APSSDC)',
    teluguName: 'ఎపి నైపుణ్యాభివృద్ధి సంస్థ',
    category: 'Skill Development',
    location: 'Vijayawada, AP',
    description: 'Government body providing free skill training and certification programs for students and unemployed youth.',
    contact: '+91-866-299-5500',
    website: 'https://apssdc.in',
    trustBadge: 'official',
  },
  {
    id: 'inst-4',
    name: 'APSCERT (State Council of Educational Research & Training)',
    teluguName: 'ఎపిఎస్‌సర్ట్',
    category: 'School Education',
    location: 'Vijayawada, AP',
    description: 'Develops curriculum, textbooks, and training for school education (Class 1–10) across AP.',
    contact: '+91-866-299-5100',
    website: 'https://apscert.gov.in',
    trustBadge: 'official',
  },
];

export const governmentSchemes: GovernmentScheme[] = [
  {
    id: 'sch-sch-1',
    title: 'AP Social Welfare Scholarship (SC/ST)',
    teluguTitle: 'ఎపి సామాజిక సంక్షేమ వృత్తి',
    department: 'Department of Social Welfare, Govt. of AP',
    category: 'Education',
    description: 'Financial assistance for SC/ST students for tuition and maintenance during their studies.',
    eligibility: ['SC/ST students studying in AP', 'Family income below ₹2 lakh/year', 'Minimum 75% attendance'],
    benefits: 'Up to ₹20,000/year (tuition + maintenance)',
    officialUrl: 'https://apscholarships.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'sch-sch-2',
    title: 'National Merit-cum-Means Scholarship',
    teluguTitle: 'జాతీయ మెరిట్-కమ్-మీన్స్ వృత్తి',
    department: 'Ministry of Education, Government of India',
    category: 'Education',
    description: 'Merit-cum-means based scholarship for Class 9–12 students from low-income families.',
    eligibility: ['Class 9–12 students', 'Family income below ₹1.5 lakh/year', 'Minimum 55% in previous class'],
    benefits: '₹12,000/year (Class 9–10), ₹24,000/year (Class 11–12)',
    officialUrl: 'https://nmskscholarships.mhrd.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'sch-sch-3',
    title: 'YSR Vidya Kanuka (School Kit Scheme)',
    teluguTitle: 'వైఎస్ఆర్ విద్యా కనుక',
    department: 'Department of School Education, Govt. of AP',
    category: 'Education',
    description: 'Free school kit with textbooks, notebooks, uniforms, shoes, and a school bag for government school students.',
    eligibility: ['Students in government schools (Class 1–10)', 'Residents of Andhra Pradesh'],
    benefits: 'Free school kit (books, 3 uniforms, shoes, belt, bag, socks)',
    officialUrl: 'https://samagraonline.ap.gov.in',
    trustBadge: 'official',
  },
  {
    id: 'sch-sch-4',
    title: 'Amma Vodi Scheme',
    teluguTitle: 'అమ్మ ఒడి పథకం',
    department: 'Department of School Education, Govt. of AP',
    category: 'Education',
    description: 'Financial incentive of ₹15,000/year to mothers/guardians to ensure children attend school.',
    eligibility: ['Children aged 6–18 enrolled in school', 'Family income below eligibility threshold', '75% attendance mandatory'],
    benefits: '₹15,000/year per child to the mother/guardian',
    officialUrl: 'https://jaganannaammavodi.ap.gov.in',
    trustBadge: 'official',
  },
];

export interface StudentInternship {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  duration: string;
  stipend: string;
  description: string;
  skillsRequired: string[];
  trustBadge: TrustBadgeType;
}

export const studentInternships: StudentInternship[] = [
  {
    id: 'intern-1',
    title: 'Data Science Intern',
    company: 'Tech Mahindra',
    category: 'IT / Data',
    location: 'Rushikonda, Visakhapatnam',
    duration: '6 months',
    stipend: '₹15,000/month',
    description: 'Work on real-world data analytics projects. Learn Python, SQL, and data visualization tools.',
    skillsRequired: ['Python basics', 'Statistics', 'SQL'],
    trustBadge: 'verified-org',
  },
  {
    id: 'intern-2',
    title: 'Web Development Intern',
    company: 'Photon Interactive',
    category: 'IT / Web',
    location: 'Dwaraka Nagar, Visakhapatnam',
    duration: '3 months',
    stipend: '₹10,000/month',
    description: 'Build responsive web applications using React and Next.js under senior developer mentorship.',
    skillsRequired: ['HTML/CSS', 'JavaScript', 'React basics'],
    trustBadge: 'verified-org',
  },
  {
    id: 'intern-3',
    title: 'Digital Marketing Intern',
    company: 'LocalStart Agency',
    category: 'Marketing',
    location: 'Remote / Visakhapatnam',
    duration: '2 months',
    stipend: '₹8,000/month',
    description: 'Manage social media campaigns, create content calendars, and learn SEO and Google Ads.',
    skillsRequired: ['Social media familiarity', 'Good written English'],
    trustBadge: 'community',
  },
  {
    id: 'intern-4',
    title: 'Civil Engineering Intern',
    company: 'Visakhapatnam Port Trust',
    category: 'Civil',
    location: 'Port Area, Visakhapatnam',
    duration: '4 months',
    stipend: '₹12,000/month',
    description: 'Assist with site surveys, structural drawings, and quality control on port infrastructure projects.',
    skillsRequired: ['AutoCAD', 'Surveying basics', 'Civil fundamentals'],
    trustBadge: 'official',
  },
];

export interface StudentJob {
  id: string;
  title: string;
  organization: string;
  category: string;
  location: string;
  salaryRange: string;
  type: string;
  description: string;
  skillsRequired: string[];
  trustBadge: TrustBadgeType;
}

export const studentJobs: StudentJob[] = [
  {
    id: 'sjob-1',
    title: 'Community Health Worker (ASHA)',
    organization: 'District Health & Family Welfare Office',
    category: 'Healthcare',
    location: 'Visakhapatnam, AP',
    salaryRange: '₹12,000–₹15,000/month + incentives',
    type: 'Full-time',
    description: 'Community health worker role serving rural villages. Conduct health surveys, awareness programs, and maternal care follow-ups.',
    skillsRequired: ['Telugu fluency', 'Class 12 pass', 'Willing to travel'],
    trustBadge: 'official',
  },
  {
    id: 'sjob-2',
    title: 'Field Survey Enumerator',
    organization: 'AP State Planning Society',
    category: 'Government',
    location: 'Multiple districts, AP',
    salaryRange: '₹18,000/month + travel allowance',
    type: 'Contract (3 months)',
    description: 'Conduct household surveys using a mobile app for government data collection programs.',
    skillsRequired: ['Smartphone literacy', 'Data entry', 'Local language fluency'],
    trustBadge: 'official',
  },
  {
    id: 'sjob-3',
    title: 'Junior Software Developer',
    organization: 'Photon Interactive',
    category: 'IT / Software',
    location: 'Dwaraka Nagar, Visakhapatnam',
    salaryRange: '₹25,000–₹35,000/month',
    type: 'Full-time',
    description: 'Develop and maintain web applications using React, Node.js, and PostgreSQL.',
    skillsRequired: ['JavaScript', 'React', 'Node.js basics'],
    trustBadge: 'verified-org',
  },
  {
    id: 'sjob-4',
    title: 'Bank Probationary Officer (PO)',
    organization: 'Andhra Pradesh Grameena Vikas Bank',
    category: 'Banking',
    location: 'Across AP',
    salaryRange: '₹36,000–₹42,000/month',
    type: 'Full-time',
    description: 'Entry-level banking officer role. Training in banking operations, customer service, and branch management.',
    skillsRequired: ['Graduate in any discipline', 'Computer basics', 'IBPS score'],
    trustBadge: 'official',
  },
];
