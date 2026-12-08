// Mirrors app/privacy/page.tsx from the website.
import { LegalPage, type LegalSection } from '@/components/legal-page';

const SECTIONS: LegalSection[] = [
  {
    icon: 'shield' as const,
    title: 'Introduction',
    body: 'ManaCampus ("we", "us", or "our") is a civic-tech platform that connects people with help, government services, student resources, volunteer opportunities, and trusted information across Andhra Pradesh and India. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use the ManaCampus platform. By creating an account or using ManaCampus, you consent to the practices described in this policy. If you do not agree with these practices, please do not use the platform.',
  },
  {
    icon: 'people' as const,
    title: 'Information We Collect',
    body: [
      'Account information: Your full name, mobile number, and optionally your email address.',
      'Profile information: Location, bio, preferred language, role (student, volunteer, or both), education details, college, course, skills, and volunteer interests.',
      'Usage data: Pages you visit, feeds you save, searches you perform, and interactions with content.',
      'Device information: Browser type, device type, and approximate location derived from your device or IP address.',
    ],
  },
  {
    icon: 'call' as const,
    title: 'Account & Profile Information',
    body: 'When you create a ManaCampus account, we collect your full name and mobile number. You may optionally provide an email address, location, bio, education details, and volunteer interests. Profile information helps us personalize your experience and connect you with relevant resources, opportunities, and community activities.',
  },
  {
    icon: 'call' as const,
    title: 'Mobile Number & OTP Authentication',
    body: 'ManaCampus uses mobile number-based authentication with One-Time Password (OTP) verification. When you sign in, we send an OTP to your registered mobile number. We do not store the OTP itself after verification. Your mobile number is used for account identification, authentication, and essential service notifications only.',
  },
  {
    icon: 'location' as const,
    title: 'Location Information',
    body: 'ManaCampus requests your location only when required — for example, when you search for nearby services, blood banks, medical camps, or community events. We do not continuously track your location in the background. Location is requested with your explicit permission each time it is needed. You can decline location sharing and still use most features. Your precise location is never publicly displayed or shared with other users. Location data is used solely to surface nearby resources and is not stored unless you explicitly save a location in your profile.',
  },
  {
    icon: 'eye' as const,
    title: 'How We Use Information',
    body: [
      'Authenticate your identity and secure your account.',
      'Personalize content, feeds, and recommendations based on your role and location.',
      'Display relevant government schemes, scholarships, jobs, and volunteer opportunities.',
      'Notify you about important updates, blood requests, and community events.',
      'Improve platform performance, fix bugs, and develop new features.',
      'Respond to your support requests and feedback.',
    ],
  },
  {
    icon: 'people' as const,
    title: 'User-Generated Content',
    body: 'When you post feeds, comments, community event listings, or blood donation requests, that content is visible to other ManaCampus users. You are responsible for the accuracy and appropriateness of content you post. We may moderate or remove content that violates our Community Guidelines.',
  },
  {
    icon: 'notifications' as const,
    title: 'Notifications',
    body: 'ManaCampus sends push notifications, SMS, and email alerts for important updates such as blood donation requests, scholarship deadlines, community events, and account security notices. You can manage your notification preferences in Settings at any time.',
  },
  {
    icon: 'file-tray-full' as const,
    title: 'Cookies & Local Storage',
    body: 'ManaCampus uses local storage to keep you signed in, remember your preferences, and improve performance. We do not use third-party advertising cookies. You can clear local storage by signing out or clearing your app data.',
  },
  {
    icon: 'people' as const,
    title: 'Third-Party Services',
    body: 'ManaCampus may integrate with third-party services for SMS delivery, maps, analytics, and hosting. These providers may process limited data (such as your mobile number for SMS) solely to deliver their services. We do not sell your personal information to any third party.',
  },
  {
    icon: 'lock-closed' as const,
    title: 'Data Sharing & Disclosure',
    body: 'We do not sell, rent, or trade your personal information. We may share data only: with your consent, when you explicitly choose to share information (e.g., posting a blood request); with service providers who help us operate the platform, under appropriate data protection agreements; and when required by law, court order, or government authority, to the extent permitted by applicable regulations.',
  },
  {
    icon: 'lock-closed' as const,
    title: 'Data Security',
    body: 'We take reasonable technical and organizational measures to protect your data, including encrypted communication (HTTPS), secure authentication, and access controls. However, no system is completely secure, and we cannot guarantee absolute security of your data.',
  },
  {
    icon: 'time' as const,
    title: 'Data Retention',
    body: 'We retain your personal information for as long as your account is active. If you delete your account, we will remove your personal data within a reasonable period, except where retention is required by law. Anonymous, aggregated data may be retained for analytics purposes.',
  },
  {
    icon: 'eye' as const,
    title: 'User Rights & Controls',
    body: [
      'Access: View your profile and account information at any time.',
      'Correction: Edit your profile details in Profile or Settings.',
      'Deletion: Request deletion of your account and associated data.',
      'Opt-out: Disable notifications, location sharing, and activity visibility in Settings.',
      'Data export: Request a copy of your personal data (available when backend integration is complete).',
    ],
  },
  {
    icon: 'trash' as const,
    title: 'Account & Data Deletion',
    body: 'You can delete your ManaCampus account at any time from Settings. Account deletion will remove your profile, saved items, and personal preferences. Certain content you have posted publicly (such as community event listings) may remain visible until moderated. To request complete data deletion, contact us through the Support page.',
  },
  {
    icon: 'shield' as const,
    title: "Children's Privacy",
    body: 'ManaCampus is intended for users aged 18 and above, or younger users with parental consent. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us so we can remove it.',
  },
  {
    icon: 'eye' as const,
    title: 'Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the updated policy on this page and updating the "Last Updated" date. Continued use of ManaCampus after changes take effect constitutes acceptance of the revised policy.',
  },
  {
    icon: 'mail' as const,
    title: 'Contact Us',
    body: 'If you have questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us: Email privacy@manacampus.in (placeholder), or reach us via the Contact & Support page.',
  },
];

export default function PrivacyScreen() {
  return (
    <LegalPage
      title="Privacy Policy"
      teluguTitle="గోప్యతా విధానం"
      description="How ManaCampus collects, uses, and protects your personal information."
      lastUpdated="September 21, 2026"
      sections={SECTIONS}
    />
  );
}
