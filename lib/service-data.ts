import type { TrustBadgeType } from '@/components/trust/trust-badge';

export interface MedicalCamp {
  id: string;
  title: string;
  teluguTitle?: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  city: string;
  district: string;
  organizer: string;
  description: string;
  trustBadge: TrustBadgeType;
  registrationOpen: boolean;
  freeCheckups: string[];
  maxParticipants?: number;
  participantsRegistered: number;
}

export interface AnimalRescueCase {
  id: string;
  title: string;
  animal: string;
  category: 'rescue' | 'adoption' | 'lost-found';
  status: 'active' | 'resolved' | 'urgent';
  location: string;
  city: string;
  description: string;
  contactPhone: string;
  trustBadge: TrustBadgeType;
  postedAt: string;
}

export interface AnimalWelfareOrg {
  id: string;
  name: string;
  description: string;
  services: string[];
  location: string;
  city: string;
  contactPhone: string;
  website?: string;
  trustBadge: TrustBadgeType;
  verified: boolean;
}

export interface EmergencyResource {
  id: string;
  category: string;
  label: string;
  teluguLabel?: string;
  number: string;
  description: string;
  trustBadge: TrustBadgeType;
  availability: string;
}

export interface CommunityDrive {
  id: string;
  title: string;
  teluguTitle?: string;
  type: 'blood-drive' | 'food-drive' | 'clothing-drive' | 'service-drive';
  date: string;
  time: string;
  location: string;
  city: string;
  district: string;
  organizer: string;
  description: string;
  trustBadge: TrustBadgeType;
  participantsRegistered: number;
  maxParticipants?: number;
  itemsNeeded?: string[];
}

export const medicalCamps: MedicalCamp[] = [
  {
    id: 'camp-1',
    title: 'Free General Health Check-up Camp',
    teluguTitle: 'ఉచిత సాధారణ ఆరోగ్య పరీక్ష శిబిరం',
    specialty: 'General Medicine',
    date: '2026-09-25',
    time: '9:00 AM – 2:00 PM',
    location: 'Andhra University Engineering College Grounds',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'AP State Blood Council + AU NSS',
    description: 'Free health check-up including BP, sugar, and BMI screening. Blood donation drive also happening simultaneously.',
    trustBadge: 'official',
    registrationOpen: true,
    freeCheckups: ['Blood Pressure', 'Blood Sugar', 'BMI', 'General Consultation'],
    maxParticipants: 300,
    participantsRegistered: 85,
  },
  {
    id: 'camp-2',
    title: 'Eye Check-up & Cataract Screening Camp',
    teluguTitle: 'కంటి పరీక్ష & కంటిశుక్తి స్క్రీనింగ్',
    specialty: 'Ophthalmology',
    date: '2026-09-28',
    time: '10:00 AM – 1:00 PM',
    location: 'Zilla Parishad High School, Gajuwaka',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'LV Prasad Eye Institute + District Health Office',
    description: 'Free eye check-up and cataract screening. Free spectacles for eligible patients and surgery referral for cataract cases.',
    trustBadge: 'verified-org',
    registrationOpen: true,
    freeCheckups: ['Vision Test', 'Cataract Screening', 'Free Spectacles'],
    maxParticipants: 200,
    participantsRegistered: 60,
  },
  {
    id: 'camp-3',
    title: 'Diabetes & Cardiac Health Camp',
    teluguTitle: 'మధుమేహం & గుండె ఆరోగ్య శిబిరం',
    specialty: 'Cardiology & Endocrinology',
    date: '2026-10-02',
    time: '8:00 AM – 12:00 PM',
    location: 'Community Hall, Dwaraka Nagar',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Care Hospitals + Indian Medical Association (Vizag Chapter)',
    description: 'Free diabetes screening, ECG, and cardiac consultation. Free dietary counseling for diabetic patients.',
    trustBadge: 'verified-org',
    registrationOpen: true,
    freeCheckups: ['Blood Sugar', 'ECG', 'BP', 'Cardiac Consultation', 'Diet Counseling'],
    maxParticipants: 150,
    participantsRegistered: 40,
  },
  {
    id: 'camp-4',
    title: 'Women & Child Health Camp',
    teluguTitle: 'మహిళా & శిశు ఆరోగ్య శిబిరం',
    specialty: 'Pediatrics & Gynecology',
    date: '2026-10-05',
    time: '10:00 AM – 3:00 PM',
    location: 'Primary Health Centre, Pendurthi',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'District Health & Family Welfare Office',
    description: 'Free antenatal checkups, child immunization, and women health screening. Nutrition counseling for mothers.',
    trustBadge: 'official',
    registrationOpen: true,
    freeCheckups: ['Antenatal Checkup', 'Child Immunization', 'Hemoglobin Test', 'Nutrition Counseling'],
    maxParticipants: 250,
    participantsRegistered: 75,
  },
];

export const animalRescueCases: AnimalRescueCase[] = [
  {
    id: 'rescue-1',
    title: 'Injured stray dog near MVP Colony',
    animal: 'Dog',
    category: 'rescue',
    status: 'urgent',
    location: 'MVP Colony, Sector 8',
    city: 'Visakhapatnam',
    description: 'Stray dog with injured leg seen near MVP Colony main road. Needs immediate rescue and medical attention.',
    contactPhone: '+91-90000-12345',
    trustBadge: 'verified-org',
    postedAt: '2026-09-19T07:00:00+05:30',
  },
  {
    id: 'rescue-2',
    title: 'Puppies available for adoption',
    animal: 'Dog (Puppies)',
    category: 'adoption',
    status: 'active',
    location: 'Vizag Animal Welfare Trust Shelter',
    city: 'Visakhapatnam',
    description: '4 healthy puppies (2 months old) available for adoption. Vaccinated and dewormed. Adoption screening required.',
    contactPhone: '+91-90000-12345',
    trustBadge: 'verified-org',
    postedAt: '2026-09-18T10:00:00+05:30',
  },
  {
    id: 'rescue-3',
    title: 'Lost cat — Asilmetta area',
    animal: 'Cat',
    category: 'lost-found',
    status: 'active',
    location: 'Asilmetta Junction',
    city: 'Visakhapatnam',
    description: 'Orange tabby cat lost near Asilmetta on Sep 17. Wearing blue collar. Friendly temperament. Owner desperately looking.',
    contactPhone: '+91-98765-99887',
    trustBadge: 'community',
    postedAt: '2026-09-18T16:00:00+05:30',
  },
  {
    id: 'rescue-4',
    title: 'Snake rescue needed — Gajuwaka',
    animal: 'Snake',
    category: 'rescue',
    status: 'urgent',
    location: 'Gajuwaka, Near Steel Plant Township',
    city: 'Visakhapatnam',
    description: 'Non-venomous snake spotted in residential compound. Needs safe rescue and relocation. Do not approach.',
    contactPhone: '+91-90000-12345',
    trustBadge: 'verified-org',
    postedAt: '2026-09-19T09:00:00+05:30',
  },
  {
    id: 'rescue-5',
    title: 'Cat available for adoption',
    animal: 'Cat',
    category: 'adoption',
    status: 'active',
    location: 'Seethammadhara',
    city: 'Visakhapatnam',
    description: 'Friendly 1-year-old female cat, spayed and vaccinated. Looking for a loving home. Indoor cat only.',
    contactPhone: '+91-94910-22345',
    trustBadge: 'community',
    postedAt: '2026-09-17T12:00:00+05:30',
  },
  {
    id: 'rescue-6',
    title: 'Found dog — RK Beach area',
    animal: 'Dog',
    category: 'lost-found',
    status: 'active',
    location: 'RK Beach Road',
    city: 'Visakhapatnam',
    description: 'Friendly male dog found wandering near RK Beach on Sep 18. No collar. Appears well-fed. Looking for owner or adopter.',
    contactPhone: '+91-99490-11234',
    trustBadge: 'community',
    postedAt: '2026-09-18T18:00:00+05:30',
  },
];

export const animalWelfareOrgs: AnimalWelfareOrg[] = [
  {
    id: 'awo-1',
    name: 'Vizag Animal Welfare Trust',
    description: 'Rescue, shelter, and sterilization for stray animals in Visakhapatnam and surrounding areas.',
    services: ['Rescue', 'Shelter', 'Sterilization', 'Adoption', 'Veterinary Care'],
    location: 'Gajuwaka Shelter',
    city: 'Visakhapatnam',
    contactPhone: '+91-90000-12345',
    website: 'https://vawt.org',
    trustBadge: 'verified-org',
    verified: true,
  },
  {
    id: 'awo-2',
    name: 'APSPCA — Andhra Pradesh Society for Prevention of Cruelty to Animals',
    description: 'State-level animal welfare body handling cruelty complaints, rescue coordination, and animal welfare policy.',
    services: ['Cruelty Complaints', 'Rescue Coordination', 'Legal Support', 'Shelter'],
    location: 'Asilmetta',
    city: 'Visakhapatnam',
    contactPhone: '+91-891-2745678',
    trustBadge: 'official',
    verified: true,
  },
  {
    id: 'awo-3',
    name: 'Friends of Animals Vizag',
    description: 'Volunteer group feeding stray animals and organizing adoption drives across the city.',
    services: ['Feeding Drives', 'Adoption Drives', 'Community Awareness'],
    location: 'Dwaraka Nagar',
    city: 'Visakhapatnam',
    contactPhone: '+91-94910-55667',
    trustBadge: 'community',
    verified: false,
  },
];

export const emergencyResources: EmergencyResource[] = [
  { id: 'em-1', category: 'Medical', label: 'Ambulance', teluguLabel: 'అంబులెన్స్', number: '108', description: 'Free government ambulance service for medical emergencies', trustBadge: 'official', availability: '24/7' },
  { id: 'em-2', category: 'Medical', label: 'Health Helpline', teluguLabel: 'ఆరోగ్య హెల్ప్‌లైన్', number: '104', description: 'Free health advice and information', trustBadge: 'official', availability: '24/7' },
  { id: 'em-3', category: 'Police', label: 'Police', teluguLabel: 'పోలీస్', number: '100', description: 'Police emergency response', trustBadge: 'official', availability: '24/7' },
  { id: 'em-4', category: 'Police', label: 'Cyber Crime Helpline', teluguLabel: 'సైబర్ క్రైమ్', number: '1930', description: 'Report online fraud and cybercrime', trustBadge: 'official', availability: '24/7' },
  { id: 'em-5', category: 'Women & Child', label: 'Women Helpline', teluguLabel: 'మహిళా హెల్ప్‌లైన్', number: '181', description: 'Support for women in distress', trustBadge: 'official', availability: '24/7' },
  { id: 'em-6', category: 'Women & Child', label: 'Child Helpline', teluguLabel: 'శిశు హెల్ప్‌లైన్', number: '1098', description: 'Child protection and rescue', trustBadge: 'official', availability: '24/7' },
  { id: 'em-7', category: 'Mental Health', label: 'Tele-MANAS Mental Health', teluguLabel: 'మానసిక ఆరోగ్యం', number: '14416', description: 'Free 24/7 mental health counseling in Telugu', trustBadge: 'official', availability: '24/7' },
  { id: 'em-8', category: 'Blood', label: 'Blood Bank Helpline', teluguLabel: 'రక్త బ్యాంక్', number: '1919', description: 'Find blood bank availability', trustBadge: 'official', availability: '24/7' },
  { id: 'em-9', category: 'Disaster', label: 'Disaster Management (AP)', teluguLabel: 'విపత్తు నిర్వహణ', number: '1070', description: 'AP State Disaster Management Authority helpline', trustBadge: 'official', availability: '24/7' },
  { id: 'em-10', category: 'Fire', label: 'Fire & Rescue', teluguLabel: 'అగ్నిమాపక', number: '101', description: 'Fire emergency and rescue services', trustBadge: 'official', availability: '24/7' },
  { id: 'em-11', category: 'Consumer', label: 'Consumer Helpline', teluguLabel: 'వినియోగదారు హెల్ప్‌లైన్', number: '1800-11-4000', description: 'National consumer complaints and guidance', trustBadge: 'official', availability: '9 AM – 9 PM' },
  { id: 'em-12', category: 'Legal', label: 'Legal Aid (AP SLSA)', teluguLabel: 'న్యాయ సహాయం', number: '1800-599-6969', description: 'Free legal aid from AP State Legal Services Authority', trustBadge: 'official', availability: '10 AM – 5 PM' },
];

export const communityDrives: CommunityDrive[] = [
  {
    id: 'drive-1',
    title: 'Blood Donation Camp — Andhra University',
    teluguTitle: 'రక్త దాన శిబిరం — ఆంధ్ర విశ్వవిద్యాలయం',
    type: 'blood-drive',
    date: '2026-09-25',
    time: '9:00 AM – 2:00 PM',
    location: 'Andhra University Engineering College Grounds',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'AP State Blood Council + AU NSS',
    description: 'Organized blood donation drive. Free health check-up for all donors. Refreshments provided.',
    trustBadge: 'official',
    participantsRegistered: 85,
    maxParticipants: 300,
  },
  {
    id: 'drive-2',
    title: 'Annadanam at Simhachalam Temple',
    teluguTitle: 'సింహాచలం ఆలయంలో అన్నదానం',
    type: 'food-drive',
    date: '2026-09-22',
    time: '12:00 PM – 2:00 PM',
    location: 'Sri Varaha Lakshmi Narasimha Temple, Simhachalam',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Anna Canteen Seva Samithi',
    description: 'Volunteer to serve free meals to 500+ devotees. Tasks include food distribution, cleaning, and crowd management.',
    trustBadge: 'community',
    participantsRegistered: 45,
    maxParticipants: 100,
  },
  {
    id: 'drive-3',
    title: 'Winter Clothing Drive — Vizag',
    teluguTitle: 'శీతాకాల వస్త్ర దానం',
    type: 'clothing-drive',
    date: '2026-10-05',
    time: '10:00 AM – 5:00 PM',
    location: 'Collection Centers: Asilmetta, Dwaraka Nagar, Gajuwaka',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Visakha Forum for Rural Development',
    description: 'Donate warm clothes, blankets, and sweaters for rural communities. Collection boxes at multiple locations.',
    trustBadge: 'verified-org',
    participantsRegistered: 30,
    maxParticipants: 200,
    itemsNeeded: ['Blankets', 'Sweaters', 'Warm clothes', 'Children\'s winter wear'],
  },
  {
    id: 'drive-4',
    title: 'Beach Cleanup Drive — RK Beach',
    teluguTitle: 'బీచ్ క్లీనప్ — ఆర్కే బీచ్',
    type: 'service-drive',
    date: '2026-09-28',
    time: '6:00 AM – 9:00 AM',
    location: 'Rama Krishna Beach, Visakhapatnam',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Vizag Green Initiative',
    description: 'Monthly beach cleanup. Gloves and bags provided. Breakfast and certificate of participation included.',
    trustBadge: 'verified-org',
    participantsRegistered: 120,
    maxParticipants: 200,
  },
  {
    id: 'drive-5',
    title: 'Food Distribution Drive — Old Age Home',
    teluguTitle: 'ఆహార పంపిణీ — వృద్ధాశ్రమం',
    type: 'food-drive',
    date: '2026-10-01',
    time: '11:00 AM – 1:00 PM',
    location: 'Sai Brindavan Old Age Home, Malkapuram',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Community Volunteers (Unaffiliated)',
    description: 'Distribute home-cooked meals and spend time with elderly residents. Donations of groceries also welcome.',
    trustBadge: 'community',
    participantsRegistered: 15,
    maxParticipants: 50,
    itemsNeeded: ['Rice (10kg)', 'Dal (2kg)', 'Cooking oil', 'Vegetables', 'Biscuits'],
  },
  {
    id: 'drive-6',
    title: 'Books & Stationery Drive for Rural Schools',
    teluguTitle: 'పుస్తకాలు & స్టేషనరీ దానం',
    type: 'service-drive',
    date: '2026-10-10',
    time: '9:00 AM – 4:00 PM',
    location: 'Collection: VFRD Office, Jagadamba Junction',
    city: 'Visakhapatnam',
    district: 'Visakhapatnam',
    organizer: 'Visakha Forum for Rural Development',
    description: 'Collect notebooks, pens, pencils, and educational supplies for 5 rural government schools in Pendurthi Mandal.',
    trustBadge: 'verified-org',
    participantsRegistered: 25,
    maxParticipants: 100,
    itemsNeeded: ['Notebooks', 'Pens & Pencils', 'Erasers', 'Geometry boxes', 'School bags'],
  },
];
