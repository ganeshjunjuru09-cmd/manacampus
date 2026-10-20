export const metadata = {
  title: 'Terms & Conditions',
  description: 'The terms and conditions for using ManaCampus.',
};

import { PageHeader } from '@/components/layout/page-header';
import { Container } from '@/components/layout/container';
import Link from 'next/link';
import {
  Scale,
  CheckCircle,
  Info,
  User,
  Phone,
  Shield,
  FileText,
  MapPin,
  GraduationCap,
  HandHeart,
  Droplet,
  Gift,
  Building2,
  Ban,
  Flag,
  Copyright,
  ExternalLink,
  AlertTriangle,
  XCircle,
  Bell,
  Mail,
} from 'lucide-react';

const sections = [
  {
    icon: CheckCircle,
    title: 'Acceptance of Terms',
    body: (
      <>
        <p>
          By accessing or using ManaCampus (&quot;the Platform&quot;), you agree to be bound by these
          Terms &amp; Conditions (&quot;Terms&quot;). If you do not agree to these Terms, please do
          not use the Platform.
        </p>
        <p className="mt-3 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          <strong className="text-foreground">Note:</strong> These Terms are provided as
          professional placeholder wording and should be reviewed by qualified legal counsel before
          production use.
        </p>
      </>
    ),
  },
  {
    icon: Info,
    title: 'About ManaCampus',
    body: (
      <p>
        ManaCampus is a civic-tech platform that provides information, discovery, navigation, and
        community services across Andhra Pradesh and India. It connects users with government
        services, student resources, volunteer opportunities, blood donation support, medical
        camps, and community events.
      </p>
    ),
  },
  {
    icon: User,
    title: 'Eligibility',
    body: (
      <p>
        You must be at least 18 years old to create an account on ManaCampus. Users under 18 may use
        the Platform with parental or guardian consent. By creating an account, you represent that
        you meet these eligibility requirements.
      </p>
    ),
  },
  {
    icon: User,
    title: 'User Accounts',
    body: (
      <p>
        You are responsible for maintaining the confidentiality of your account credentials and for
        all activities that occur under your account. You must provide accurate and complete
        information during registration and keep your profile information up to date.
      </p>
    ),
  },
  {
    icon: Phone,
    title: 'OTP / Login',
    body: (
      <p>
        ManaCampus uses mobile number-based OTP authentication. You are responsible for ensuring
        that the mobile number registered to your account belongs to you and is active. Sharing OTP
        codes with others is prohibited and may result in account suspension.
      </p>
    ),
  },
  {
    icon: Shield,
    title: 'User Responsibilities',
    body: (
      <>
        <p>As a ManaCampus user, you agree to:</p>
        <ul className="mt-3 space-y-1.5">
          <li>Provide truthful and accurate information in your profile and posts.</li>
          <li>Respect the rights, dignity, and privacy of other users.</li>
          <li>Not use the Platform for any unlawful, harmful, or fraudulent purpose.</li>
          <li>Not impersonate another person or organization.</li>
          <li>Not interfere with the proper functioning of the Platform.</li>
        </ul>
      </>
    ),
  },
  {
    icon: FileText,
    title: 'User-Generated Content',
    body: (
      <p>
        You retain ownership of content you post on ManaCampus, including feeds, comments, and
        community event listings. By posting content, you grant ManaCampus a non-exclusive license
        to display, moderate, and distribute that content within the Platform. You are responsible
        for ensuring your content does not violate any third-party rights or applicable laws.
      </p>
    ),
  },
  {
    icon: Shield,
    title: 'Content Verification',
    body: (
      <p>
        ManaCampus uses a trust and verification system to indicate the reliability of information
        sources. Verified badges indicate that an organization or information source has been
        reviewed. However, verification does not guarantee the accuracy of every piece of content.
        Users should independently verify critical information before acting on it.
      </p>
    ),
  },
  {
    icon: Building2,
    title: 'Government & Third-Party Information',
    body: (
      <p>
        ManaCampus aggregates and displays information from government portals, official websites,
        and third-party sources for your convenience. ManaCampus is not affiliated with or endorsed
        by any government body unless explicitly stated. Always verify information on official
        government portals before making decisions.
      </p>
    ),
  },
  {
    icon: GraduationCap,
    title: 'Student Services',
    body: (
      <p>
        ManaCampus provides information about scholarships, admissions, exams, certificates,
        internships, and jobs. This information is aggregated from public sources and may not be
        current or complete. ManaCampus does not guarantee admission, employment, or scholarship
        outcomes.
      </p>
    ),
  },
  {
    icon: HandHeart,
    title: 'Volunteer Activities',
    body: (
      <p>
        ManaCampus lists volunteer opportunities and community drives. Participating in volunteer
        activities is at your own risk. ManaCampus is not liable for any injury, loss, or damage
        that may occur during volunteer activities organized by third parties.
      </p>
    ),
  },
  {
    icon: Droplet,
    title: 'Blood Donation Information',
    body: (
      <p>
        Blood donation requests and donor information displayed on ManaCampus are user-generated.
        ManaCampus does not verify blood group claims, medical eligibility, or the urgency of
        requests. Always consult a medical professional before donating or receiving blood.
      </p>
    ),
  },
  {
    icon: Gift,
    title: 'Donations & Fundraising',
    body: (
      <p>
        ManaCampus may display information about donation drives and fundraising campaigns organized
        by third-party organizations. ManaCampus does not process donations directly and is not
        responsible for how donations are used by organizing entities. Always verify the
        credibility of an organization before donating.
      </p>
    ),
  },
  {
    icon: Building2,
    title: 'Organizations & Communities',
    body: (
      <p>
        Organization profiles and community listings on ManaCampus are created by users or
        organizations themselves. ManaCampus does not endorse any specific organization and is not
        responsible for their actions, claims, or services.
      </p>
    ),
  },
  {
    icon: Ban,
    title: 'Prohibited Activities',
    body: (
      <>
        <p>The following activities are prohibited on ManaCampus:</p>
        <ul className="mt-3 space-y-1.5">
          <li>Posting false, misleading, or fraudulent information.</li>
          <li>Harassing, threatening, or abusing other users.</li>
          <li>Sharing personal information of others without consent.</li>
          <li>Promoting violence, hate speech, or discrimination.</li>
          <li>Spamming, phishing, or distributing malware.</li>
          <li>Using automated tools to scrape or overload the Platform.</li>
          <li>Selling or commercializing user data obtained through the Platform.</li>
        </ul>
      </>
    ),
  },
  {
    icon: Flag,
    title: 'Reporting & Moderation',
    body: (
      <p>
        ManaCampus provides reporting tools for users to flag inappropriate content or behavior. We
        review reports and may remove content, suspend accounts, or ban users who violate these
        Terms or our Community Guidelines. Moderation decisions are at the discretion of ManaCampus.
      </p>
    ),
  },
  {
    icon: Copyright,
    title: 'Intellectual Property',
    body: (
      <p>
        The ManaCampus name, logo, design, and software are owned by ManaCampus and protected by
        intellectual property laws. You may not copy, modify, distribute, or create derivative
        works from the Platform without prior written consent. User-generated content remains the
        property of its respective creators.
      </p>
    ),
  },
  {
    icon: ExternalLink,
    title: 'Third-Party Links & Services',
    body: (
      <p>
        ManaCampus may contain links to third-party websites and services. ManaCampus is not
        responsible for the content, policies, or practices of third-party sites. Accessing
        third-party links is at your own risk.
      </p>
    ),
  },
  {
    icon: AlertTriangle,
    title: 'Disclaimers',
    body: (
      <>
        <p>
          ManaCampus provides information, discovery, navigation, and community services. ManaCampus
          does <strong>not</strong> replace professional legal, medical, financial, or other
          regulated professional advice. Always consult a qualified professional for matters
          requiring professional expertise.
        </p>
        <p className="mt-3">
          The Platform is provided &quot;as is&quot; and &quot;as available&quot; without
          warranties of any kind, whether express or implied. We do not guarantee that the Platform
          will be uninterrupted, error-free, or secure.
        </p>
      </>
    ),
  },
  {
    icon: XCircle,
    title: 'Limitation of Liability',
    body: (
      <p>
        To the fullest extent permitted by law, ManaCampus shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages arising from your use of or
        inability to use the Platform. This includes loss of data, revenue, or opportunities. Our
        total liability shall not exceed any amount you have paid to ManaCampus, if any.
      </p>
    ),
  },
  {
    icon: XCircle,
    title: 'Suspension & Termination',
    body: (
      <p>
        ManaCampus may suspend or terminate your account at any time for violations of these Terms,
        fraudulent activity, or harmful behavior. You may delete your account at any time from
        Settings. Upon termination, your right to use the Platform ceases immediately.
      </p>
    ),
  },
  {
    icon: Bell,
    title: 'Changes to Terms',
    body: (
      <p>
        We may update these Terms from time to time. We will notify you of significant changes by
        posting the updated Terms on this page and updating the &quot;Last Updated&quot; date.
        Continued use of ManaCampus after changes take effect constitutes acceptance of the revised
        Terms.
      </p>
    ),
  },
  {
    icon: Mail,
    title: 'Contact & Support',
    body: (
      <>
        <p>
          If you have questions or concerns about these Terms, please contact us through our
          support page:
        </p>
        <div className="mt-3 space-y-1.5">
          <p><strong>Email:</strong> legal@manacampus.in <span className="text-muted-foreground">(placeholder)</span></p>
          <p><strong>Support:</strong> <Link href="/contact" className="text-primary hover:underline">Contact &amp; Support page</Link></p>
        </div>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        teluguTitle="నిబంధనలు మరియు షరతులు"
        description="The terms and conditions for using ManaCampus."
      />
      <Container size="md" className="py-8">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Last Updated:</strong> September 21, 2026
        </p>

        <div className="mt-8 space-y-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <section key={section.title} id={section.title.toLowerCase().replace(/[^a-z]+/g, '-')} className="scroll-mt-20">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-3 pl-11 text-sm leading-relaxed text-muted-foreground sm:text-[0.9rem] [&_a]:text-primary [&_a]:hover:underline [&_li]:mt-1 [&_strong]:text-foreground [&_ul]:space-y-1.5 [&_ul]:mt-3">
                  {section.body}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    </>
  );
}
