// Mirrors app/terms/page.tsx from the website.
import { LegalPage, type LegalSection, ContactLink } from '@/components/legal-page';

const SECTIONS: LegalSection[] = [
  {
    icon: 'checkmark-circle' as const,
    title: 'Acceptance of Terms',
    body: [
      'By accessing or using ManaCampus ("the Platform"), you agree to be bound by these Terms & Conditions ("Terms"). If you do not agree to these Terms, please do not use the Platform.',
    ],
  },
  {
    icon: 'information-circle' as const,
    title: 'About ManaCampus',
    body: 'ManaCampus is a civic-tech platform that provides information, discovery, navigation, and community services across Andhra Pradesh and India. It connects users with government services, student resources, volunteer opportunities, blood donation support, medical camps, and community events.',
  },
  {
    icon: 'person' as const,
    title: 'Eligibility',
    body: 'You must be at least 18 years old to create an account on ManaCampus. Users under 18 may use the Platform with parental or guardian consent. By creating an account, you represent that you meet these eligibility requirements.',
  },
  {
    icon: 'person' as const,
    title: 'User Accounts',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information during registration and keep your profile information up to date.',
  },
  {
    icon: 'call' as const,
    title: 'OTP / Login',
    body: 'ManaCampus uses mobile number-based OTP authentication. You are responsible for ensuring that the mobile number registered to your account belongs to you and is active. Sharing OTP codes with others is prohibited and may result in account suspension.',
  },
  {
    icon: 'shield' as const,
    title: 'User Responsibilities',
    body: [
      'Provide truthful and accurate information in your profile and posts.',
      'Respect the rights, dignity, and privacy of other users.',
      'Not use the Platform for any unlawful, harmful, or fraudulent purpose.',
      'Not impersonate another person or organization.',
      'Not interfere with the proper functioning of the Platform.',
    ],
  },
  {
    icon: 'document-text' as const,
    title: 'User-Generated Content',
    body: 'You retain ownership of content you post on ManaCampus, including feeds, comments, and community event listings. By posting content, you grant ManaCampus a non-exclusive license to display, moderate, and distribute that content within the Platform. You are responsible for ensuring your content does not violate any third-party rights or applicable laws.',
  },
  {
    icon: 'shield' as const,
    title: 'Content Verification',
    body: 'ManaCampus uses a trust and verification system to indicate the reliability of information sources. Verified badges indicate that an organization or information source has been reviewed. However, verification does not guarantee the accuracy of every piece of content. Users should independently verify critical information before acting on it.',
  },
  {
    icon: 'business' as const,
    title: 'Government & Third-Party Information',
    body: 'ManaCampus aggregates and displays information from government portals, official websites, and third-party sources for your convenience. ManaCampus is not affiliated with or endorsed by any government body unless explicitly stated. Always verify information on official government portals before making decisions.',
  },
  {
    icon: 'school' as const,
    title: 'Student Services',
    body: 'ManaCampus provides information about scholarships, admissions, exams, certificates, internships, and jobs. This information is aggregated from public sources and may not be current or complete. ManaCampus does not guarantee admission, employment, or scholarship outcomes.',
  },
  {
    icon: 'hand-left' as const,
    title: 'Volunteer Activities',
    body: 'ManaCampus lists volunteer opportunities and community drives. Participating in volunteer activities is at your own risk. ManaCampus is not liable for any injury, loss, or damage that may occur during volunteer activities organized by third parties.',
  },
  {
    icon: 'water' as const,
    title: 'Blood Donation Information',
    body: 'Blood donation requests and donor information displayed on ManaCampus are user-generated. ManaCampus does not verify blood group claims, medical eligibility, or the urgency of requests. Always consult a medical professional before donating or receiving blood.',
  },
  {
    icon: 'gift' as const,
    title: 'Donations & Fundraising',
    body: 'ManaCampus may display information about donation drives and fundraising campaigns organized by third-party organizations. ManaCampus does not process donations directly and is not responsible for how donations are used by organizing entities. Always verify the credibility of an organization before donating.',
  },
  {
    icon: 'business' as const,
    title: 'Organizations & Communities',
    body: 'Organization profiles and community listings on ManaCampus are created by users or organizations themselves. ManaCampus does not endorse any specific organization and is not responsible for their actions, claims, or services.',
  },
  {
    icon: 'ban' as const,
    title: 'Prohibited Activities',
    body: [
      'Posting false, misleading, or fraudulent information.',
      'Harassing, threatening, or abusing other users.',
      'Sharing personal information of others without consent.',
      'Promoting violence, hate speech, or discrimination.',
      'Spamming, phishing, or distributing malware.',
      'Using automated tools to scrape or overload the Platform.',
      'Selling or commercializing user data obtained through the Platform.',
    ],
  },
  {
    icon: 'flag' as const,
    title: 'Reporting & Moderation',
    body: 'ManaCampus provides reporting tools for users to flag inappropriate content or behavior. We review reports and may remove content, suspend accounts, or ban users who violate these Terms or our Community Guidelines. Moderation decisions are at the discretion of ManaCampus.',
  },
  {
    icon: 'document' as const,
    title: 'Intellectual Property',
    body: 'The ManaCampus name, logo, design, and software are owned by ManaCampus and protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works from the Platform without prior written consent. User-generated content remains the property of its respective creators.',
  },
  {
    icon: 'open' as const,
    title: 'Third-Party Links & Services',
    body: 'ManaCampus may contain links to third-party websites and services. ManaCampus is not responsible for the content, policies, or practices of third-party sites. Accessing third-party links is at your own risk.',
  },
  {
    icon: 'warning' as const,
    title: 'Disclaimers',
    body: 'ManaCampus provides information, discovery, navigation, and community services. ManaCampus does not replace professional legal, medical, financial, or other regulated professional advice. Always consult a qualified professional for matters requiring professional expertise. The Platform is provided "as is" and "as available" without warranties of any kind, whether express or implied. We do not guarantee that the Platform will be uninterrupted, error-free, or secure.',
  },
  {
    icon: 'close-circle' as const,
    title: 'Limitation of Liability',
    body: 'To the fullest extent permitted by law, ManaCampus shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Platform. This includes loss of data, revenue, or opportunities. Our total liability shall not exceed any amount you have paid to ManaCampus, if any.',
  },
  {
    icon: 'close-circle' as const,
    title: 'Suspension & Termination',
    body: 'ManaCampus may suspend or terminate your account at any time for violations of these Terms, fraudulent activity, or harmful behavior. You may delete your account at any time from Settings. Upon termination, your right to use the Platform ceases immediately.',
  },
  {
    icon: 'notifications' as const,
    title: 'Changes to Terms',
    body: 'We may update these Terms from time to time. We will notify you of significant changes by posting the updated Terms on this page and updating the "Last Updated" date. Continued use of ManaCampus after changes take effect constitutes acceptance of the revised Terms.',
  },
  {
    icon: 'mail' as const,
    title: 'Contact & Support',
    body: 'If you have questions or concerns about these Terms, please contact us through our support page: Email legal@manacampus.in (placeholder), or reach us via the Contact & Support page.',
  },
];

export default function TermsScreen() {
  return (
    <LegalPage
      title="Terms & Conditions"
      teluguTitle="నిబంధనలు మరియు షరతులు"
      description="The terms and conditions for using ManaCampus."
      lastUpdated="September 21, 2026"
      sections={SECTIONS}
    />
  );
}

// Keep ContactLink referenced for parity with the web page's inline link.
void ContactLink;
