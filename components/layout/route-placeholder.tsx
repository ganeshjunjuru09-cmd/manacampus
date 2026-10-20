import { PageHeader } from '@/components/layout/page-header';
import { Container } from '@/components/layout/container';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/layout/empty-state';
import { navSections } from '@/lib/navigation';
import Link from 'next/link';
import { Construction } from 'lucide-react';

interface RoutePlaceholderProps {
  title: string;
  teluguTitle?: string;
  description: string;
  sectionHref?: string;
}

export function RoutePlaceholder({
  title,
  teluguTitle,
  description,
  sectionHref,
}: RoutePlaceholderProps) {
  const section = sectionHref
    ? navSections.find((s) => s.href === sectionHref)
    : undefined;

  return (
    <>
      <PageHeader title={title} teluguTitle={teluguTitle} description={description}>
        {section && section.items.length > 0 && (
          <nav
            aria-label={`${title} sections`}
            className="flex flex-wrap gap-2"
          >
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-border bg-card px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </PageHeader>
      <Container className="py-10">
        <EmptyState
          icon={<Construction className="h-6 w-6" />}
          title="This page is under construction"
          description="The foundation and navigation are ready. Content for this section will be added in the next phase."
        />
      </Container>
    </>
  );
}
