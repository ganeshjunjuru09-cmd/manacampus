export const metadata = {
  title: 'Privacy Policy',
  description: 'How ManaCampus collects, uses, and protects your personal information.',
};

import { PageHeader } from '@/components/layout/page-header';
import { Container } from '@/components/layout/container';
import Link from 'next/link';
import { Shield, MapPin, Bell, Cookie, Lock, Eye, Trash2, Clock, Mail, Users, Phone } from 'lucide-react';

const sections = [
  {
    icon: Shield,
    title: 'Introduction',
    body: (
      <>
        <p>
          ManaCampus (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is a civic-tech platform that
          connects people with help, government services, student resources, volunteer
          opportunities, and trusted information across Andhra Pradesh and India. This Privacy
          Policy explains how we collect, use, store, and protect your personal information when
          you use the ManaCampus platform.
        </p>
        <p className="mt-3">
          By creating an account or using ManaCampus, you consent to the practices described in
          this policy. If you do not agree with these practices, please do not use the platform.
        </p>
        <p className="mt-3 rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          <strong className="text-foreground">Note:</strong> This Privacy Policy is provided for
          general informational purposes. Final legal language should be reviewed by qualified
          legal counsel before production use.
        </p>
      </>
    ),
  },
  {
    icon: Users,
    title: 'Information We Collect',
    body: (
      <>
        <p>We collect the following types of information:</p>
        <ul className="mt-3 space-y-1.5">
          <li><strong>Account information:</strong> Your full name, mobile number, and optionally your email address.</li>
          <li><strong>Profile information:</strong> Location, bio, preferred language, role (student, volunteer, or both), education details, college, course, skills, and volunteer interests.</li>
          <li><strong>Usage data:</strong> Pages you visit, feeds you save, searches you perform, and interactions with content.</li>
          <li><strong>Device information:</strong> Browser type, device type, and approximate location derived from your device or IP address.</li>
        </ul>
      </>
    ),
  },
  {
    icon: Phone,
    title: 'Account & Profile Information',
    body: (
      <p>
        When you create a ManaCampus account, we collect your full name and mobile number. You may
        optionally provide an email address, location, bio, education details, and volunteer
        interests. Profile information helps us personalize your experience and connect you with
        relevant resources, opportunities, and community activities.
      </p>
    ),
  },
  {
    icon: Phone,
    title: 'Mobile Number & OTP Authentication',
    body: (
      <p>
        ManaCampus uses mobile number-based authentication with One-Time Password (OTP) verification.
        When you sign in, we send an OTP to your registered mobile number. We do not store the OTP
        itself after verification. Your mobile number is used for account identification,
        authentication, and essential service notifications only.
      </p>
    ),
  },
  {
    icon: MapPin,
    title: 'Location Information',
    body: (
      <>
        <p>
          ManaCampus requests your location <strong>only when required</strong> — for example, when
          you search for nearby services, blood banks, medical camps, or community events. We do
          not continuously track your location in the background.
        </p>
        <ul className="mt-3 space-y-1.5">
          <li>Location is requested with your explicit permission each time it is needed.</li>
          <li>You can decline location sharing and still use most features of ManaCampus.</li>
          <li>Your <strong>precise location is never publicly displayed</strong> or shared with other users. Only approximate city or district-level information may be shown on your profile if you choose to add it.</li>
          <li>Location data is used solely to surface nearby resources and is not stored unless you explicitly save a location in your profile.</li>
        </ul>
      </>
    ),
  },
  {
    icon: Eye,
    title: 'How We Use Information',
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul className="mt-3 space-y-1.5">
          <li>Authenticate your identity and secure your account.</li>
          <li>Personalize content, feeds, and recommendations based on your role and location.</li>
          <li>Display relevant government schemes, scholarships, jobs, and volunteer opportunities.</li>
          <li>Notify you about important updates, blood requests, and community events.</li>
          <li>Improve platform performance, fix bugs, and develop new features.</li>
          <li>Respond to your support requests and feedback.</li>
        </ul>
      </>
    ),
  },
  {
    icon: Users,
    title: 'User-Generated Content',
    body: (
      <p>
        When you post feeds, comments, community event listings, or blood donation requests, that
        content is visible to other ManaCampus users. You are responsible for the accuracy and
        appropriateness of content you post. We may moderate or remove content that violates our
        Community Guidelines.
      </p>
    ),
  },
  {
    icon: Bell,
    title: 'Notifications',
    body: (
      <p>
        ManaCampus sends push notifications, SMS, and email alerts for important updates such as
        blood donation requests, scholarship deadlines, community events, and account security
        notices. You can manage your notification preferences in Settings at any time.
      </p>
    ),
  },
  {
    icon: Cookie,
    title: 'Cookies & Local Storage',
    body: (
      <p>
        ManaCampus uses browser local storage and session storage to keep you signed in, remember
        your preferences, and improve performance. We do not use third-party advertising cookies.
        You can clear local storage by signing out or clearing your browser data.
      </p>
    ),
  },
  {
    icon: Users,
    title: 'Third-Party Services',
    body: (
      <p>
        ManaCampus may integrate with third-party services for SMS delivery, maps, analytics, and
        hosting. These providers may process limited data (such as your mobile number for SMS)
        solely to deliver their services. We do not sell your personal information to any third
        party.
      </p>
    ),
  },
  {
    icon: Lock,
    title: 'Data Sharing & Disclosure',
    body: (
      <>
        <p>We do not sell, rent, or trade your personal information. We may share data only:</p>
        <ul className="mt-3 space-y-1.5">
          <li>With your consent, when you explicitly choose to share information (e.g., posting a blood request).</li>
          <li>With service providers who help us operate the platform, under appropriate data protection agreements.</li>
          <li>When required by law, court order, or government authority, to the extent permitted by applicable regulations.</li>
        </ul>
      </>
    ),
  },
  {
    icon: Lock,
    title: 'Data Security',
    body: (
      <p>
        We take reasonable technical and organizational measures to protect your data, including
        encrypted communication (HTTPS), secure authentication, and access controls. However, no
        system is completely secure, and we cannot guarantee absolute security of your data.
      </p>
    ),
  },
  {
    icon: Clock,
    title: 'Data Retention',
    body: (
      <p>
        We retain your personal information for as long as your account is active. If you delete
        your account, we will remove your personal data within a reasonable period, except where
        retention is required by law. Anonymous, aggregated data may be retained for analytics
        purposes.
      </p>
    ),
  },
  {
    icon: Eye,
    title: 'User Rights & Controls',
    body: (
      <>
        <p>You have the following rights regarding your data:</p>
        <ul className="mt-3 space-y-1.5">
          <li><strong>Access:</strong> View your profile and account information at any time.</li>
          <li><strong>Correction:</strong> Edit your profile details in Profile or Settings.</li>
          <li><strong>Deletion:</strong> Request deletion of your account and associated data.</li>
          <li><strong>Opt-out:</strong> Disable notifications, location sharing, and activity visibility in Settings.</li>
          <li><strong>Data export:</strong> Request a copy of your personal data (available when backend integration is complete).</li>
        </ul>
      </>
    ),
  },
  {
    icon: Trash2,
    title: 'Account & Data Deletion',
    body: (
      <p>
        You can delete your ManaCampus account at any time from Settings. Account deletion will
        remove your profile, saved items, and personal preferences. Certain content you have
        posted publicly (such as community event listings) may remain visible until moderated.
        To request complete data deletion, contact us through the Support page.
      </p>
    ),
  },
  {
    icon: Shield,
    title: 'Children\'s Privacy',
    body: (
      <p>
        ManaCampus is intended for users aged 18 and above, or younger users with parental consent.
        We do not knowingly collect personal information from children under 13. If you believe a
        child has provided us with personal information, please contact us so we can remove it.
      </p>
    ),
  },
  {
    icon: Eye,
    title: 'Changes to This Policy',
    body: (
      <p>
        We may update this Privacy Policy from time to time. We will notify you of significant
        changes by posting the updated policy on this page and updating the &quot;Last Updated&quot;
        date. Continued use of ManaCampus after changes take effect constitutes acceptance of the
        revised policy.
      </p>
    ),
  },
  {
    icon: Mail,
    title: 'Contact Us',
    body: (
      <>
        <p>
          If you have questions, concerns, or requests regarding this Privacy Policy or your
          personal data, please contact us:
        </p>
        <div className="mt-3 space-y-1.5">
          <p><strong>Email:</strong> privacy@manacampus.in <span className="text-muted-foreground">(placeholder)</span></p>
          <p><strong>Support:</strong> <Link href="/contact" className="text-primary hover:underline">Contact &amp; Support page</Link></p>
        </div>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        teluguTitle="గోప్యతా విధానం"
        description="How ManaCampus collects, uses, and protects your personal information."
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
