import Link from 'next/link';
import {
  GraduationCap,
  Droplet,
  Landmark,
  Scale,
  Stethoscope,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

export interface ChatSuggestion {
  icon: LucideIcon;
  label: string;
  href: string;
}

export interface ChatResourceCard {
  title: string;
  description: string;
  href: string;
  badge: string;
}

export interface LokacoreResponse {
  text: string;
  teluguText?: string;
  resources: ChatResourceCard[];
  suggestions: ChatSuggestion[];
  isDemo: boolean;
}

interface MockRule {
  keywords: string[];
  response: LokacoreResponse;
}

const mockRules: MockRule[] = [
  {
    keywords: ['scholarship', 'scholar', 'financial aid', 'education fund', 'fee help'],
    response: {
      text: "Here are scholarship opportunities available in Andhra Pradesh. I found 3 matching scholarships based on your request. Check the eligibility criteria and deadlines below — you can apply directly through the provider's portal.",
      teluguText: 'ఆంధ్రప్రదేశ్‌లో అందుబాటులో ఉన్న వృత్తులు ఇవ్వబడ్డాయి.',
      resources: [
        {
          title: 'AP Social Welfare Scholarship (SC/ST)',
          description: 'Up to ₹20,000/year · Deadline: Oct 31, 2026',
          href: '/students#scholarships',
          badge: 'Official',
        },
        {
          title: 'National Merit-cum-Means Scholarship',
          description: '₹12,000–₹24,000/year · Deadline: Oct 15, 2026',
          href: '/students#scholarships',
          badge: 'Official',
        },
        {
          title: 'Vizag Steel Plant Rural Merit Scholarship',
          description: '₹15,000/year + mentorship · Deadline: Nov 30, 2026',
          href: '/students#scholarships',
          badge: 'Verified Org',
        },
      ],
      suggestions: [
        { icon: GraduationCap, label: 'Browse all scholarships', href: '/students#scholarships' },
        { icon: Landmark, label: 'Check government schemes', href: '/government#schemes' },
      ],
      isDemo: true,
    },
  },
  {
    keywords: ['blood', 'donor', 'donate blood', 'blood group', 'blood bank'],
    response: {
      text: "I found active blood requests near Visakhapatnam. The most urgent is a B+ request at King George Hospital needing 2 units. Please contact the relative directly if you can help. You can also register as a donor for future requests.",
      teluguText: 'విశాఖపట్నం సమీపంలో రక్త అభ్యర్థనలు కనుగొన్నాను.',
      resources: [
        {
          title: 'B+ blood needed — 2 units',
          description: 'King George Hospital, Visakhapatnam · Critical urgency',
          href: '/help#blood',
          badge: 'Needs Verification',
        },
        {
          title: 'O- blood needed — 3 units',
          description: 'Apollo Hospitals, Vijayawada · Urgent',
          href: '/help#blood',
          badge: 'Verified Org',
        },
        {
          title: 'Blood Donation Camp — Andhra University',
          description: 'Sep 25, 9 AM – 2 PM · Free health check-up',
          href: '/community#events',
          badge: 'Official',
        },
      ],
      suggestions: [
        { icon: Droplet, label: 'View all blood requests', href: '/help#blood' },
        { icon: Stethoscope, label: 'Find medical camps', href: '/health#medical-camps' },
      ],
      isDemo: true,
    },
  },
  {
    keywords: ['government', 'scheme', 'schemes', 'eligible', 'entitlement', 'benefit', 'pension', 'ration', 'aadhaar'],
    response: {
      text: "Based on common eligibility in Andhra Pradesh, here are government schemes you may qualify for. I've listed the key requirements — tap any scheme to see full eligibility, documents needed, and how to apply online or at a Mee Seva center.",
      teluguText: 'ఆంధ్రప్రదేశ్‌లో మీకు అర్హత ఉన్న ప్రభుత్వ పథకాలు ఇవ్వబడ్డాయి.',
      resources: [
        {
          title: 'Ration Card (New Application)',
          description: 'Subsidized food grains under PDS · Apply online or at Mee Seva',
          href: '/government#schemes',
          badge: 'Official',
        },
        {
          title: 'YSR Pension Kanuka',
          description: '₹2,250/month for elderly, widows, disabled · Apply at Sachivalayam',
          href: '/government#schemes',
          badge: 'Official',
        },
        {
          title: 'Aadhaar Enrollment / Update',
          description: 'New enrollment or update demographic/biometric details',
          href: '/government#services',
          badge: 'Official',
        },
      ],
      suggestions: [
        { icon: Landmark, label: 'Browse all government schemes', href: '/government#schemes' },
        { icon: Scale, label: 'Know your legal rights', href: '/legal' },
      ],
      isDemo: true,
    },
  },
  {
    keywords: ['legal', 'consumer', 'complaint', 'fir', 'cyber', 'property', 'rights', 'lawyer', 'court'],
    response: {
      text: "Here's legal information relevant to your query. I found guides on consumer complaints, property registration, and cybercrime reporting. These include step-by-step processes, required documents, and helpline numbers you can call for free assistance.",
      teluguText: 'మీ ప్రశ్నకు సంబంధిత న్యాయ సమాచారం ఇవ్వబడ్డాయి.',
      resources: [
        {
          title: 'Consumer Rights — Filing a Complaint in AP',
          description: 'District Consumer Forum process · Helpline: 1800-11-4000',
          href: '/legal',
          badge: 'Verified Info',
        },
        {
          title: 'Property Registration and Mutation',
          description: 'Sale deed registration at Sub-Registrar Office',
          href: '/legal',
          badge: 'Verified Info',
        },
        {
          title: 'Cybercrime Reporting — File FIR Online',
          description: 'National Cyber Crime Portal · Helpline: 1930',
          href: '/legal',
          badge: 'Verified Info',
        },
      ],
      suggestions: [
        { icon: Scale, label: 'Browse legal resources', href: '/legal' },
        { icon: Landmark, label: 'Government grievances', href: '/government#grievances' },
      ],
      isDemo: true,
    },
  },
  {
    keywords: ['medical', 'camp', 'health', 'hospital', 'doctor', 'checkup', 'vaccination', 'immunization', 'mental health'],
    response: {
      text: "I found medical camps and health resources near Visakhapatnam. There's a blood donation camp at Andhra University on Sep 25, and free health resources covering maternal care, mental health support, and child immunization. Helpline 104 is available 24/7.",
      teluguText: 'విశాఖపట్నం సమీపంలో వైద్య శిబిరాలు మరియు ఆరోగ్య సమాచారం కనుగొన్నాను.',
      resources: [
        {
          title: 'Blood Donation Camp — Andhra University',
          description: 'Sep 25, 9 AM – 2 PM · Free health check-up for donors',
          href: '/community#events',
          badge: 'Official',
        },
        {
          title: 'Maternal Health — Antenatal Care in AP',
          description: 'Free checkups under YSR Aarogya Sri · Helpline: 104',
          href: '/health#resources',
          badge: 'Official',
        },
        {
          title: 'Mental Health Support — Tele-MANAS',
          description: 'Free 24/7 counseling in Telugu · Call: 14416',
          href: '/health#resources',
          badge: 'Verified Info',
        },
      ],
      suggestions: [
        { icon: Stethoscope, label: 'Find medical camps', href: '/health#medical-camps' },
        { icon: Droplet, label: 'Blood support', href: '/help#blood' },
      ],
      isDemo: true,
    },
  },
  {
    keywords: ['job', 'jobs', 'work', 'employment', 'career', 'internship', 'volunteer'],
    response: {
      text: "Here are current job and volunteer opportunities in Andhra Pradesh. I found a Community Health Worker position, a field survey enumerator contract role, and volunteer teaching opportunities. Check the requirements and apply through the listed organizations.",
      teluguText: 'ఆంధ్రప్రదేశ్‌లో ప్రస్తుత ఉద్యోగాలు మరియు స్వచ్ఛ అవకాశాలు ఇవ్వబడ్డాయి.',
      resources: [
        {
          title: 'Community Health Worker (ASHA)',
          description: '₹12,000–₹15,000/month · Visakhapatnam · Full-time',
          href: '/opportunities#jobs',
          badge: 'Official',
        },
        {
          title: 'Field Survey Enumerator (Contract)',
          description: '₹18,000/month · 3-month contract · Multiple districts',
          href: '/opportunities#jobs',
          badge: 'Official',
        },
        {
          title: 'Volunteer Teacher — After-School Program',
          description: 'Weekend teaching · Gajuwaka, Visakhapatnam',
          href: '/opportunities#volunteer',
          badge: 'Verified Org',
        },
      ],
      suggestions: [
        { icon: GraduationCap, label: 'Browse all opportunities', href: '/opportunities' },
        { icon: Landmark, label: 'Government jobs', href: '/government#services' },
      ],
      isDemo: true,
    },
  },
];

const fallbackResponse: LokacoreResponse = {
  text: "I can help you find scholarships, government schemes, blood donors, legal information, medical camps, jobs, and community events near you. Try asking about any of these topics, or pick a suggestion below to get started.",
  teluguText: 'నేను వృత్తులు, ప్రభుత్వ పథకాలు, రక్త దాతలు, న్యాయ సమాచారం, వైద్య శిబిరాలు మరియు మరెన్నో కనుగొనడంలో సహాయపడగలను.',
  resources: [],
  suggestions: [
    { icon: GraduationCap, label: 'I need a scholarship', href: '/students#scholarships' },
    { icon: Droplet, label: 'I need blood in Visakhapatnam', href: '/help#blood' },
    { icon: Landmark, label: 'What government schemes am I eligible for?', href: '/government#schemes' },
    { icon: Scale, label: 'Legal information about a consumer complaint', href: '/legal' },
    { icon: Stethoscope, label: 'Find medical camps near me', href: '/health#medical-camps' },
  ],
  isDemo: true,
};

export function getLokacoreResponse(userInput: string): LokacoreResponse {
  const lower = userInput.toLowerCase().trim();
  if (!lower) return fallbackResponse;

  for (const rule of mockRules) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.response;
    }
  }

  return fallbackResponse;
}

export const chatSuggestions: ChatSuggestion[] = [
  { icon: GraduationCap, label: 'I need a scholarship', href: '/students#scholarships' },
  { icon: Droplet, label: 'I need blood in Visakhapatnam', href: '/help#blood' },
  { icon: Landmark, label: 'What government schemes am I eligible for?', href: '/government#schemes' },
  { icon: Scale, label: 'I need legal information about a consumer complaint', href: '/legal' },
  { icon: Stethoscope, label: 'Find medical camps near me', href: '/health#medical-camps' },
];
