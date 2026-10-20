'use client';

import Link from 'next/link';
import {
  Briefcase,
  GraduationCap,
  Landmark,
  Users,
  BookOpen,
  Award,
  Sparkles,
  FileText,
  ArrowRight,
  Bookmark,
  MapPin,
  Building2,
  Calculator,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

interface CategoryCard {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

const categories: CategoryCard[] = [
  { id: 'private-jobs', label: 'Private Jobs', href: '/student/jobs', icon: Briefcase, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'campus-placements', label: 'Campus Placements', href: '/student/internships', icon: Users, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'govt-jobs', label: 'Government Jobs', href: '/government', icon: Landmark, color: '#FFA500', bgColor: '#FFA5000F' },
  { id: 'internships', label: 'Internships', href: '/student/internships', icon: GraduationCap, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'colleges', label: 'Colleges & Courses', href: '/student/colleges', icon: BookOpen, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'scholarships', label: 'Scholarships', href: '/student/scholarships', icon: Award, color: '#FFA500', bgColor: '#FFA5000F' },
  { id: 'counselling', label: 'Counselling Simulation', href: '/student/counselling', icon: Calculator, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'skills', label: 'Skills & Learning', href: '/student/online-courses', icon: Sparkles, color: '#0879E8', bgColor: '#0879E80F' },
  { id: 'career-resources', label: 'Career Resources', href: '/opportunities', icon: FileText, color: '#0B2F6B', bgColor: '#0B2F6B0F' },
  { id: 'latest-updates', label: 'Latest Updates', href: '/updates', icon: TrendingUp, color: '#FFA500', bgColor: '#FFA5000F' },
];

interface OpportunityCard {
  id: string;
  title: string;
  company: string;
  type: string;
  location: string;
  experience: string;
  salary?: string;
  isSample: boolean;
  href: string;
}

const opportunities: OpportunityCard[] = [
  {
    id: 'opp-1',
    title: 'Associate Software Engineer',
    company: 'TCS',
    type: 'Full-time',
    location: 'Hyderabad',
    experience: '0-2 years',
    salary: '₹3.5-5.0 LPA',
    isSample: true,
    href: '/student/jobs',
  },
  {
    id: 'opp-2',
    title: 'Business Analyst',
    company: 'WNS Global',
    type: 'Full-time',
    location: 'Visakhapatnam',
    experience: '1-3 years',
    salary: '₹4.0-6.5 LPA',
    isSample: true,
    href: '/student/jobs',
  },
  {
    id: 'opp-3',
    title: 'Systems Engineer Trainee',
    company: 'Infosys',
    type: 'Fresher',
    location: 'Bangalore',
    experience: 'Fresher',
    isSample: true,
    href: '/student/jobs',
  },
];

export function ManaCampusHero() {
  return (
    <section className="mc-hero">
      <div className="mc-hero-content">
        <h1 className="mc-hero-headline">Your Future Starts Here</h1>
        <p className="mc-hero-subtitle">
          Discover jobs, placements, scholarships and learning opportunities — all in one place.
        </p>
        <Link href="/opportunities" className="mc-hero-cta">
          Explore Opportunities
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mc-hero-illustration">
        <svg viewBox="0 0 200 160" fill="none" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          {/* Building */}
          <rect x="40" y="50" width="55" height="90" rx="4" fill="#0B2F6B" opacity="0.85" />
          <path d="M40 50L67 30l27 20" stroke="#0B2F6B" strokeWidth="3" strokeLinejoin="round" fill="none" />
          <rect x="48" y="60" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="60" y="60" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="72" y="60" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="48" y="75" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="60" y="75" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="72" y="75" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="48" y="90" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="60" y="90" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="72" y="90" width="8" height="8" rx="1.5" fill="#F5F8FC" />
          <rect x="54" y="110" width="16" height="30" rx="2" fill="#0879E8" />
          {/* Graduation cap */}
          <g transform="translate(115, 35)">
            <path d="M0 15L30 5l30 10-30 10z" fill="#0879E8" />
            <path d="M12 20v12c0 4 8 7 18 7s18-3 18-7V20" stroke="#0879E8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="15" r="3" fill="#FFA500" />
            <path d="M60 18v8" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Briefcase */}
          <g transform="translate(120, 95)">
            <rect x="0" y="10" width="40" height="28" rx="4" fill="#FFA500" />
            <rect x="12" y="4" width="16" height="8" rx="2" fill="none" stroke="#FFA500" strokeWidth="2.5" />
            <rect x="0" y="20" width="40" height="3" fill="#0B2F6B" opacity="0.2" />
          </g>
          {/* Ground */}
          <rect x="0" y="148" width="200" height="2" rx="1" fill="#0B2F6B" opacity="0.1" />
          {/* Small tree */}
          <circle cx="120" cy="125" r="10" fill="#0879E8" opacity="0.3" />
          <rect x="118" y="125" width="4" height="20" fill="#0B2F6B" opacity="0.3" />
        </svg>
      </div>
    </section>
  );
}

export function ManaCampusCategories() {
  return (
    <section className="mc-section">
      <h2 className="mc-section-title">Explore Your Path</h2>
      <div className="mc-category-grid">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link key={cat.id} href={cat.href} className="mc-category-card">
              <span className="mc-category-icon" style={{ backgroundColor: cat.bgColor, color: cat.color }}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="mc-category-label">{cat.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ManaCampusLatestOpportunities() {
  return (
    <section className="mc-section">
      <div className="mc-section-header">
        <h2 className="mc-section-title">Latest Opportunities</h2>
        <Link href="/opportunities" className="mc-view-all">
          View All
        </Link>
      </div>
      <div className="mc-opp-list">
        {opportunities.map((opp) => (
          <div key={opp.id} className="mc-opp-card">
            <div className="mc-opp-card-header">
              <div className="mc-opp-logo" style={{ backgroundColor: '#0B2F6B0F', color: '#0B2F6B' }}>
                <Building2 className="h-5 w-5" />
              </div>
              <div className="mc-opp-card-info">
                <h3 className="mc-opp-title">{opp.title}</h3>
                <p className="mc-opp-company">{opp.company}</p>
              </div>
              <button type="button" className="mc-opp-bookmark" aria-label="Save opportunity">
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
            <div className="mc-opp-card-meta">
              <span className="mc-opp-tag">{opp.type}</span>
              <span className="mc-opp-meta-item">
                <MapPin className="h-3 w-3" />
                {opp.location}
              </span>
              <span className="mc-opp-meta-item">{opp.experience}</span>
              {opp.salary && <span className="mc-opp-salary">{opp.salary}</span>}
            </div>
            <Link href={opp.href} className="mc-opp-details-btn">
              View Details
              <ArrowRight className="h-3 w-3" />
            </Link>
            {opp.isSample && <span className="mc-sample-badge">Sample</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ManaCampusCTABanner() {
  return (
    <section className="mc-section">
      <div className="mc-cta-banner">
        <div className="mc-cta-content">
          <h2 className="mc-cta-title">Campus to Career</h2>
          <p className="mc-cta-subtitle">
            Discover placement drives, fresher opportunities and your next career move.
          </p>
          <Link href="/student/internships" className="mc-cta-btn">
            Explore Placements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mc-cta-illustration">
          <svg viewBox="0 0 100 100" fill="none" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 15L15 30l35 15 25-10.7V50" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M30 35v15c0 6 9 10 20 10s20-4 20-10V35" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="75" cy="30" r="3" fill="#FFA500" />
            <path d="M75 33v10" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
