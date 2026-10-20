import { ServiceHero } from '@/components/shared/service-hero';
import { PageSection } from '@/components/shared/page-section';
import { InfoBanner } from '@/components/shared/info-banner';
import { SectionNav } from '@/components/shared/section-nav';
import { TrustBadge } from '@/components/trust/trust-badge';
import { emergencyResources } from '@/lib/service-data';
import { Phone } from 'lucide-react';

export const metadata = {
  title: 'Emergency Resources',
  description: 'Emergency contacts, helplines, and resources for Andhra Pradesh.',
};

const categories = Array.from(new Set(emergencyResources.map((r) => r.category)));

const sectionNavItems = categories.map((cat) => ({
  label: cat,
  href: `#${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
}));

export default function EmergencyResourcesPage() {
  return (
    <>
      <ServiceHero
        title="Emergency Resources"
        teluguTitle="అత్యవసర వనరులు"
        description="Important emergency contacts, helplines, and resources across Andhra Pradesh and India."
      >
        <SectionNav items={sectionNavItems} />
      </ServiceHero>

      <PageSection>
        <InfoBanner variant="warning" title="Important Safety Notice">
          ManaCampus is an information platform and <strong>cannot</strong> provide
          real-time emergency response. For life-threatening emergencies, call{' '}
          <strong>108</strong> (Ambulance) or <strong>100</strong> (Police)
          immediately. The contacts listed below are official government helplines
          verified from government sources.
        </InfoBanner>
      </PageSection>

      {categories.map((category) => {
        const resources = emergencyResources.filter((r) => r.category === category);
        const sectionId = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        return (
          <PageSection
            key={category}
            title={category}
            id={sectionId}
            className="bg-card/50"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20 hover:shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-muted px-1.5 py-0.5 text-2xs text-muted-foreground">
                      {resource.availability}
                    </span>
                    <TrustBadge type={resource.trustBadge} size="sm" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {resource.label}
                    {resource.teluguLabel && (
                      <span className="ml-1.5 font-telugu text-xs text-primary/70">
                        {resource.teluguLabel}
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-muted-foreground">{resource.description}</p>
                  <a
                    href={`tel:${resource.number.replace(/\s/g, '')}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <Phone className="h-4 w-4" />
                    {resource.number}
                  </a>
                </div>
              ))}
            </div>
          </PageSection>
        );
      })}

      <PageSection>
        <InfoBanner variant="disclaimer">
          Emergency contact numbers are sourced from official government
          directories. Always call the primary emergency numbers (108, 100) for
          immediate response. ManaCampus does not guarantee real-time availability
          of third-party helplines.
        </InfoBanner>
      </PageSection>
    </>
  );
}
