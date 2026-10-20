import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  teluguTitle?: string;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const titleSizes = {
  sm: 'text-lg sm:text-xl',
  md: 'text-xl sm:text-2xl',
  lg: 'text-2xl sm:text-3xl lg:text-4xl',
};

export function SectionHeading({
  title,
  subtitle,
  teluguTitle,
  align = 'left',
  size = 'md',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      {teluguTitle && (
        <p className="font-telugu text-sm font-medium text-primary/80">
          {teluguTitle}
        </p>
      )}
      <h2
        className={cn(
          'font-semibold tracking-tight text-foreground',
          titleSizes[size]
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-muted-foreground sm:text-base max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
