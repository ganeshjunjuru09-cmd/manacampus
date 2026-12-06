// Mirrors app/services/medical-camps, app/services/animal-welfare,
// app/services/blood-donation, app/services/annadanam,
// app/community/drives, app/community/events,
// app/help/emergency-resources, and app/discover hub structures.
import { HubScreen, type HubSection } from '@/components/hub-screen';
import { medicalCamps, animalRescueCases, animalWelfareOrgs, emergencyResources, communityDrives } from '@/data/service-data';
import { communityEvents, bloodRequests } from '@/data/mock-data';

export function MedicalCampsScreen() {
  const sections: HubSection[] = medicalCamps.map((c) => ({
    title: c.title,
    subtitle: `${c.specialty} · ${c.date} · ${c.time}`,
    items: [
      {
        title: 'Free Check-ups',
        description: c.freeCheckups.join(', '),
        href: '/services/medical-camps',
        badge: c.registrationOpen ? 'Registration Open' : 'Closed',
        trustBadgeType: c.trustBadge,
        meta: [
          { icon: 'location' as const, text: `${c.location}, ${c.city}` },
          { icon: 'phone' as const, text: `${c.participantsRegistered}${c.maxParticipants ? ` / ${c.maxParticipants}` : ''} registered` },
        ],
        actionLabel: 'Camp Details',
      },
      {
        title: 'Organizer',
        description: `${c.organizer} — ${c.description}`,
        href: '/services/medical-camps',
        actionLabel: 'View Camp',
      },
    ],
  }));
  return (
    <HubScreen
      title="Medical Camps"
      teluguTitle="వైద్య శిబిరాలు"
      description="Free health camps and screening programs across Andhra Pradesh."
      sections={sections}
    />
  );
}

export function AnimalWelfareScreen() {
  const sections: HubSection[] = [
    {
      title: 'Rescue & Adoption Cases',
      subtitle: 'Active cases in Visakhapatnam',
      items: animalRescueCases.map((r) => ({
        title: r.title,
        description: `${r.animal} · ${r.description}`,
        href: '/services/animal-welfare',
        badge: r.status.replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: r.trustBadge,
        meta: [
          { icon: 'location' as const, text: r.location },
          { icon: 'phone' as const, text: r.contactPhone },
        ],
        actionLabel: 'Case Details',
      })),
    },
    {
      title: 'Welfare Organizations',
      subtitle: 'Verified animal welfare groups',
      items: animalWelfareOrgs.map((o) => ({
        title: o.name,
        description: `${o.description} — Services: ${o.services.join(', ')}`,
        href: '/services/animal-welfare',
        badge: o.verified ? 'Verified' : 'Community',
        trustBadgeType: o.trustBadge,
        meta: [
          { icon: 'location' as const, text: `${o.location}, ${o.city}` },
          { icon: 'phone' as const, text: o.contactPhone },
        ],
        actionLabel: 'View Organization',
      })),
    },
  ];
  return (
    <HubScreen
      title="Animal Welfare"
      teluguTitle="జంతు సంక్షేమం"
      description="Rescue cases, adoptions, and verified welfare organizations in Visakhapatnam."
      sections={sections}
    />
  );
}

export function BloodDonationServiceScreen() {
  const sections: HubSection[] = [
    {
      title: 'Active Blood Requests',
      subtitle: 'Community-posted requests across AP',
      items: bloodRequests.map((b) => ({
        title: b.patientName,
        description: `${b.hospital} · ${b.city}, ${b.district}`,
        href: '/blood',
        badge: `${b.bloodGroup} · ${b.unitsNeeded} unit${b.unitsNeeded > 1 ? 's' : ''}`,
        trustBadgeType: b.trustBadge,
        meta: [
          { icon: 'location' as const, text: b.hospital },
          { icon: 'phone' as const, text: b.contactPhone },
        ],
        actionLabel: 'Open Blood Hub',
      })),
    },
    {
      title: 'Donate Blood',
      subtitle: 'Find a drive or register as a donor',
      items: [
        {
          title: 'Blood Donation Hub',
          description: 'Live requests from the community, donor registration, and nearby drives.',
          href: '/blood',
          actionLabel: 'Open Hub',
        },
      ],
    },
  ];
  return (
    <HubScreen
      title="Blood Donation"
      teluguTitle="రక్తదానం"
      description="Find blood requests and donation drives across Andhra Pradesh."
      sections={sections}
    />
  );
}

export function AnnadanamScreen() {
  const sections: HubSection[] = [
    {
      title: 'Annadanam Programs',
      subtitle: 'Free meal services you can join or support',
      items: communityEvents
        .filter((e) => e.type === 'annadanam')
        .concat(communityDrives.filter((d) => d.type === 'food-drive').map((d) => ({
          id: d.id, title: d.title, teluguTitle: d.teluguTitle, type: 'annadanam' as const,
          date: d.date, time: d.time, location: d.location, city: d.city, district: d.district,
          organizer: d.organizer, trustBadge: d.trustBadge,
          participantsRegistered: d.participantsRegistered, maxParticipants: d.maxParticipants,
          description: d.description,
        })))
        .map((e) => ({
          title: e.title,
          teluguTitle: e.teluguTitle,
          description: `${e.organizer} · ${e.description}`,
          href: '/services/annadanam',
          badge: 'Annadanam',
          trustBadgeType: e.trustBadge,
          meta: [
            { icon: 'date' as const, text: e.date },
            { icon: 'location' as const, text: e.location },
          ],
          actionLabel: 'View Details',
        })),
    },
  ];
  return (
    <HubScreen
      title="Annadanam"
      teluguTitle="అన్నదానం"
      description="Free meal programs across coastal Andhra."
      sections={sections}
    />
  );
}

export function CommunityDrivesScreen() {
  const sections: HubSection[] = [
    {
      title: 'Active Drives',
      subtitle: 'Blood, food, clothing, and service drives',
      items: communityDrives.map((d) => ({
        title: d.title,
        teluguTitle: d.teluguTitle,
        description: `${d.organizer} · ${d.description}`,
        href: '/community/drives',
        badge: d.type.replace('-drive', '').replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: d.trustBadge,
        meta: [
          { icon: 'date' as const, text: `${d.date} · ${d.time}` },
          { icon: 'location' as const, text: `${d.location}, ${d.city}` },
        ],
        actionLabel: 'View Drive',
      })),
    },
  ];
  return (
    <HubScreen
      title="Community Drives"
      teluguTitle="సంఘ కార్యక్రమాలు"
      description="Blood, food, clothing, and service drives across Andhra Pradesh."
      sections={sections}
    />
  );
}

export function CommunityEventsScreen() {
  const sections: HubSection[] = [
    {
      title: 'Upcoming Events',
      subtitle: 'Community events and activities',
      items: communityEvents.map((e) => ({
        title: e.title,
        teluguTitle: e.teluguTitle,
        description: `${e.organizer} · ${e.description}`,
        href: '/community/events',
        badge: e.type.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
        trustBadgeType: e.trustBadge,
        meta: [
          { icon: 'date' as const, text: `${e.date} · ${e.time}` },
          { icon: 'location' as const, text: `${e.location}, ${e.city}` },
        ],
        actionLabel: 'View Event',
      })),
    },
  ];
  return (
    <HubScreen
      title="Community Events"
      teluguTitle="సంఘ కార్యక్రమాలు"
      description="Events and activities across Visakhapatnam."
      sections={sections}
    />
  );
}

export function EmergencyResourcesScreen() {
  const categories = Array.from(new Set(emergencyResources.map((e) => e.category)));
  const sections: HubSection[] = categories.map((cat) => ({
    title: cat,
    subtitle: undefined,
    items: emergencyResources
      .filter((e) => e.category === cat)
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
  }));
  return (
    <HubScreen
      title="Emergency Resources"
      teluguTitle="అత్యవసర వనరులు"
      description="Emergency helplines available across Andhra Pradesh."
      sections={sections}
    />
  );
}
