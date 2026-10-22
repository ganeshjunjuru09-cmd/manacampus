import { cn } from '@/lib/utils';

interface PageSectionProps {
  id?: string;
  title?: string;
  teluguTitle?: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function PageSection({
  id,
  title,
  teluguTitle,
  subtitle,
  children,
  action,
  className,
}: PageSectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-20', className)}>
      <div className="mx-auto max-w-screen-xl px-4 py-5 sm:px-6 lg:px-8">
        {(title || action) && (
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              {title && (
                <div className="flex items-baseline gap-2.5">
                  <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                    {title}
                  </h2>
                  {teluguTitle && (
                    <span className="font-telugu text-sm text-primary/60">
                      {teluguTitle}
                    </span>
                  )}
                </div>
              )}
              {subtitle && (
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {subtitle}
                </p>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
