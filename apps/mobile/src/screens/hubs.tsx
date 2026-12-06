// Mirrors app/community/page.tsx, app/legal/page.tsx, app/health/page.tsx,
// app/help/page.tsx, and app/government/page.tsx hub structures.
import { HubScreen, type HubSection } from '@/components/hub-screen';
import { communityEvents, healthResources, legalResources, governmentServices } from '@/data/mock-data';
import { communityDrives, emergencyResources } from '@/data/service-data';

export function CommunityScreen() {
  const sections: HubSection[] = [
    {
      title: 'Community Events',
      subtitle: 'Events and activities across Visakhapatnam',
      items: communityEvents.map((e) => ({
        title: e.title,
        teluguTitle: e.teluguTitle,
        description: `${e.organizer} · ${e.location}`,
        href: '/community/events',
        badge: e.type.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: e.trustBadge,
        meta: [
          { icon: 'date' as const, text: e.date },
          { icon: 'location' as const, text: e.location },
        ],
        actionLabel: 'View Events',
      })),
    },
    {
      title: 'Community Drives',
      subtitle: 'Blood, food, clothing, and service drives',
      items: communityDrives.slice(0, 4).map((d) => ({
        title: d.title,
        teluguTitle: d.teluguTitle,
        description: `${d.organizer} · ${d.location}`,
        href: '/community/drives',
        badge: d.type.replace('-drive', '').replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: d.trustBadge,
        meta: [{ icon: 'date' as const, text: d.date }],
        actionLabel: 'View Drives',
      })),
    },
  ];
  return (
    <HubScreen
      title="Community"
      teluguTitle="సంఘం"
      description="Community events, drives, and activities across Andhra Pradesh."
      sections={sections}
    />
  );
}

export function LegalScreen() {
  const sections: HubSection[] = [
    {
      title: 'Legal Information',
      subtitle: 'General legal knowledge and resources',
      items: legalResources.map((l) => ({
        title: l.title,
        teluguTitle: l.teluguTitle,
        description: l.summary,
        href: '/legal',
        badge: l.category.replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: l.trustBadge,
        meta: l.helplineNumber ? [{ icon: 'phone' as const, text: l.helplineNumber }] : undefined,
        actionLabel: 'Read Guide',
      })),
    },
    {
      title: 'Legal Aid Helplines',
      subtitle: 'Free legal assistance',
      items: emergencyResources
        .filter((e) => e.category === 'Legal')
        .map((e) => ({
          title: e.label,
          teluguTitle: e.teluguLabel,
          description: e.description,
          href: '/help/emergency-resources',
          badge: e.number,
          trustBadgeType: e.trustBadge,
          meta: [{ icon: 'phone' as const, text: e.availability }],
          actionLabel: 'Call Helpline',
        })),
    },
  ];
  return (
    <HubScreen
      title="Legal"
      teluguTitle="న్యాయం"
      description="Legal information, rights, and aid resources for citizens of Andhra Pradesh."
      sections={sections}
    />
  );
}

export function HealthScreen() {
  const sections: HubSection[] = [
    {
      title: 'Health Resources',
      subtitle: 'Official health programs and support',
      items: healthResources.map((h) => ({
        title: h.title,
        teluguTitle: h.teluguTitle,
        description: h.description,
        href: '/health',
        badge: h.category.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: h.trustBadge,
        meta: h.helplineNumber ? [{ icon: 'phone' as const, text: h.helplineNumber }] : undefined,
        actionLabel: 'View Details',
      })),
    },
    {
      title: 'Emergency Medical',
      subtitle: 'Urgent health helplines',
      items: emergencyResources
        .filter((e) => e.category === 'Medical')
        .map((e) => ({
          title: e.label,
          teluguTitle: e.teluguLabel,
          description: e.description,
          href: '/help/emergency-resources',
          badge: e.number,
          trustBadgeType: e.trustBadge,
          meta: [{ icon: 'phone' as const, text: e.availability }],
          actionLabel: 'Call Now',
        })),
    },
  ];
  return (
    <HubScreen
      title="Health"
      teluguTitle="ఆరోగ్యం"
      description="Health resources, programs, and emergency support."
      sections={sections}
    />
  );
}

export function HelpScreen() {
  const sections: HubSection[] = [
    {
      title: 'Emergency Resources',
      subtitle: 'Urgent support — available across Andhra Pradesh',
      items: emergencyResources.slice(0, 6).map((e) => ({
        title: e.label,
        teluguTitle: e.teluguLabel,
        description: e.description,
        href: '/help/emergency-resources',
        badge: e.number,
        trustBadgeType: e.trustBadge,
        meta: [{ icon: 'phone' as const, text: e.availability }],
        actionLabel: 'Call Now',
      })),
    },
    {
      title: 'Find More Help',
      subtitle: 'Specialized support categories',
      items: [
        {
          title: 'All Emergency Resources',
          description: 'Medical, police, women & child, disaster, fire, legal, and consumer helplines.',
          href: '/help/emergency-resources',
          actionLabel: 'View All',
        },
        {
          title: 'Blood Support',
          description: 'Blood donation and requests across Andhra Pradesh.',
          href: '/blood',
          actionLabel: 'Open',
        },
        {
          title: 'Medical Camps',
          description: 'Free health camps near you.',
          href: '/services/medical-camps',
          actionLabel: 'Open',
        },
      ],
    },
  ];
  return (
    <HubScreen
      title="Help"
      teluguTitle="సహాయం"
      description="Find emergency resources, request help, and get support."
      sections={sections}
    />
  );
}

export function GovernmentScreen() {
  const sections: HubSection[] = [
    {
      title: 'Government Schemes',
      subtitle: 'Central and state welfare schemes',
      items: governmentServices.map((s) => ({
        title: s.title,
        teluguTitle: s.teluguTitle,
        description: `${s.department} · ${s.description}`,
        href: '/government',
        badge: s.category.replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: s.trustBadge,
        meta: s.onlineUrl ? [{ icon: 'website' as const, text: 'Apply Online' }] : undefined,
        actionLabel: 'View Details',
      })),
    },
    {
      title: 'Student Schemes',
      subtitle: 'Education-focused programs',
      items: [
        {
          title: 'Government Schemes for Students',
          description: 'Scholarships, school kits, and education incentives.',
          href: '/student/government-schemes',
          actionLabel: 'Open',
        },
      ],
    },
  ];
  return (
    <HubScreen
      title="Government"
      teluguTitle="ప్రభుత్వం"
      description="Government schemes, services, and public resources."
      sections={sections}
    />
  );
}
