'use client';

import { PageHeader } from '@/components/layout/page-header';
import { TopBarActions } from '@/components/layout/topbar-actions';
import { PageSection } from '@/components/shared/page-section';
import { ResourceCard } from '@/components/shared/resource-card';
import { SectionNav } from '@/components/shared/section-nav';
import { DiscussionForum } from '@/components/community/discussion-forum';
import { communityEvents, volunteerOpportunities } from '@/lib/mock-data';
import Link from 'next/link';

const sectionNavItems = [
  { label: 'Discussions', teluguLabel: 'చర్చలు', href: '#discussions' },
  { label: 'Events', teluguLabel: 'కార్యక్రమాలు', href: '#events' },
  { label: 'Annadanam', teluguLabel: 'అన్నదానం', href: '#annadanam' },
  { label: 'Drives', teluguLabel: 'డ్రైవ్‌లు', href: '#drives' },
  { label: 'Blood Drives', teluguLabel: 'రక్త డ్రైవ్‌లు', href: '#blood-drives' },
  { label: 'Medical Camps', teluguLabel: 'వైద్య శిబిరాలు', href: '#medical-camps' },
  { label: 'Animal Welfare', teluguLabel: 'జంతు సంక్షేమం', href: '#animal-welfare' },
  { label: 'Initiatives', teluguLabel: 'సామాజిక కార్యక్రమాలు', href: '#initiatives' },
];

export function CommunityPageContent() {
  const events = communityEvents;
  const annadanamEvents = events.filter((e) => e.type === 'annadanam');
  const bloodCamps = events.filter((e) => e.type === 'blood-camp');
  const cleanupDrives = events.filter((e) => e.type === 'cleanup-drive');
  const animalVol = volunteerOpportunities.filter((v) => v.cause === 'Animal Welfare');
  const socialInit = volunteerOpportunities.filter((v) => v.cause !== 'Animal Welfare');

  return (
    <>
      <PageHeader
        title="Community"
        teluguTitle="సంఘం"
        description="Events, Annadanam, community drives, blood drives, medical camps, animal welfare, and social initiatives."
        showBack={false}
      >
        <TopBarActions />
      </PageHeader>

      <SectionNav items={sectionNavItems} className="px-4 pt-2" />

      <DiscussionForum />

      <PageSection
        title="Events"
        teluguTitle="కార్యక్రమాలు"
        subtitle="Upcoming community events near you"
        id="events"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((evt) => (
            <ResourceCard
              key={evt.id}
              title={evt.title}
              teluguTitle={evt.teluguTitle}
              description={evt.description}
              href="/community#events"
              badge={evt.type}
              trustBadgeType={evt.trustBadge}
              meta={[
                { icon: 'date', text: `${evt.date} · ${evt.time}` },
                { icon: 'location', text: `${evt.location}, ${evt.city}` },
              ]}
              actionLabel="Join Event"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Annadanam"
        teluguTitle="అన్నదానం"
        subtitle="Food donation programs and meal services"
        id="annadanam"
        className="bg-card/50"
      >
        {annadanamEvents.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {annadanamEvents.map((evt) => (
              <ResourceCard
                key={evt.id}
                title={evt.title}
                teluguTitle={evt.teluguTitle}
                description={evt.description}
                href="/community#annadanam"
                badge={evt.type}
                trustBadgeType={evt.trustBadge}
                meta={[
                  { icon: 'date', text: `${evt.date} · ${evt.time}` },
                  { icon: 'location', text: evt.location },
                ]}
                actionLabel="Volunteer"
              />
            ))}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">No Annadanam events scheduled.</div>
        )}
      </PageSection>

      <PageSection
        title="Community Drives"
        teluguTitle="సంఘ డ్రైవ్‌లు"
        subtitle="Community-led cleanup and awareness drives"
        id="drives"
      >
        {cleanupDrives.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cleanupDrives.map((evt) => (
              <ResourceCard
                key={evt.id}
                title={evt.title}
                teluguTitle={evt.teluguTitle}
                description={evt.description}
                href="/community#drives"
                badge={evt.type}
                trustBadgeType={evt.trustBadge}
                meta={[
                  { icon: 'date', text: `${evt.date} · ${evt.time}` },
                  { icon: 'location', text: evt.location },
                ]}
                actionLabel="Join Drive"
              />
            ))}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">No community drives scheduled.</div>
        )}
      </PageSection>

      <PageSection
        title="Blood Drives"
        teluguTitle="రక్త డ్రైవ్‌లు"
        subtitle="Organized blood donation camps"
        id="blood-drives"
        className="bg-card/50"
      >
        {bloodCamps.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bloodCamps.map((evt) => (
              <ResourceCard
                key={evt.id}
                title={evt.title}
                teluguTitle={evt.teluguTitle}
                description={evt.description}
                href="/community#blood-drives"
                badge={evt.type}
                trustBadgeType={evt.trustBadge}
                meta={[
                  { icon: 'date', text: `${evt.date} · ${evt.time}` },
                  { icon: 'location', text: evt.location },
                ]}
                actionLabel="Register"
              />
            ))}
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">No blood drives scheduled.</div>
        )}
      </PageSection>

      <PageSection
        title="Medical Camps"
        teluguTitle="వైద్య శిబిరాలు"
        subtitle="Health camps organized by community groups"
        id="medical-camps"
      >
        <div className="text-sm text-muted-foreground">
          Medical camps are listed under <Link href="/health#medical-camps" className="text-primary hover:underline">Health</Link> and
          blood donation camps above. Visit the Health page for the full list.
        </div>
      </PageSection>

      <PageSection
        title="Animal Welfare"
        teluguTitle="జంతు సంక్షేమం"
        subtitle="Animal rescue, shelter, and welfare activities"
        id="animal-welfare"
        className="bg-card/50"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {animalVol.map((vol) => (
            <ResourceCard
              key={vol.id}
              title={vol.title}
              description={vol.description}
              href="/opportunities#volunteer"
              badge={vol.cause}
              trustBadgeType={vol.trustBadge}
              meta={[{ icon: 'location', text: vol.location }]}
              actionLabel="Get Involved"
            />
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Social Initiatives"
        teluguTitle="సామాజిక కార్యక్రమాలు"
        subtitle="Social impact projects and community programs"
        id="initiatives"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {socialInit.map((vol) => (
            <ResourceCard
              key={vol.id}
              title={vol.title}
              description={vol.description}
              href="/opportunities#volunteer"
              badge={vol.cause}
              trustBadgeType={vol.trustBadge}
              meta={[{ icon: 'location', text: vol.location }]}
              actionLabel="Get Involved"
            />
          ))}
        </div>
      </PageSection>
    </>
  );
}
