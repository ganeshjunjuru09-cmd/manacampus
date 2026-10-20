import { cn } from '@/lib/utils';

interface ServiceHeroProps {
  title: string;
  teluguTitle?: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
}

export function ServiceHero({
  title,
  teluguTitle,
  description,
  children,
  className,
}: ServiceHeroProps) {
  return (
    <header className={cn('border-b border-border bg-card/50', className)}>
      <div className="mx-auto max-w-screen-xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {teluguTitle && (
          <p className="font-telugu text-sm font-medium text-primary/80">
            {teluguTitle}
          </p>
        )}
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </header>
  );
}
