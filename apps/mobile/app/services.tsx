// Mirrors app/services/page.tsx + the four service subpages' structure.
import { HubScreen, type HubSection } from '@/components/hub-screen';
import { medicalCamps, communityDrives } from '@/data/service-data';
import { bloodRequests } from '@/data/mock-data';

const sections: HubSection[] = [
  {
    title: 'Government & Public Services',
    subtitle: 'Official services, schemes, and public resources',
    items: [
      {
        title: 'Government Schemes',
        description: 'Education-focused welfare programs for students.',
        href: '/student/government-schemes',
        actionLabel: 'Open',
      },
      {
        title: 'Institutions',
        description: 'Educational institutions and governing bodies in AP.',
        href: '/student/institutions',
        actionLabel: 'Open',
      },
    ],
  },
  {
    title: 'Medical Camps',
    subtitle: 'Free health camps across Visakhapatnam',
    items: medicalCamps.slice(0, 4).map((c) => ({
      title: c.title,
      teluguTitle: c.teluguTitle,
      description: `${c.specialty} · ${c.organizer}`,
      href: '/services/medical-camps',
      badge: c.specialty,
      trustBadgeType: c.trustBadge,
      meta: [
        { icon: 'date' as const, text: c.date },
        { icon: 'location' as const, text: c.location },
      ],
      actionLabel: 'View Camps',
    })),
  },
  {
    title: 'Blood Donation',
    subtitle: 'Active blood requests from the community',
    items: bloodRequests.map((b) => ({
      title: b.patientName,
      description: `${b.hospital} · ${b.city}`,
      href: '/services/blood-donation',
      badge: `${b.bloodGroup} · ${b.unitsNeeded} unit${b.unitsNeeded > 1 ? 's' : ''}`,
      trustBadgeType: b.trustBadge,
      meta: [{ icon: 'location' as const, text: b.hospital }],
      actionLabel: 'View Requests',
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
  {
    title: 'Annadanam',
    subtitle: 'Free meal programs across coastal Andhra',
    items: [
      {
        title: 'Annadanam Programs',
        description: 'Community kitchens and temple meal services you can join or support.',
        href: '/services/annadanam',
        actionLabel: 'Open',
      },
    ],
  },
  {
    title: 'Animal Welfare',
    subtitle: 'Rescue, adoption, and welfare organizations',
    items: [
      {
        title: 'Animal Welfare Hub',
        description: 'Rescue cases, adoptions, and verified welfare organizations in Visakhapatnam.',
        href: '/services/animal-welfare',
        actionLabel: 'Open',
      },
    ],
  },
];

export default function ServicesScreen() {
  return (
    <HubScreen
      title="Services"
      teluguTitle="సేవలు"
      description="Government and public services for citizens of Andhra Pradesh."
      sections={sections}
    />
  );
}
