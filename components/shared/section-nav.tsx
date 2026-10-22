import Link from 'next/link';
import { cn } from '@/lib/utils';

interface SectionNavProps {
  items: { label: string; teluguLabel?: string; href: string; icon?: React.ReactNode }[];
  className?: string;
}

export function SectionNav({ items, className }: SectionNavProps) {
  return (
    <nav
      aria-label="Page sections"
      className={cn('flex flex-wrap gap-2', className)}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground/80 shadow-xs transition-all hover:border-primary/30 hover:bg-primary/5 hover:text-primary hover:shadow-sm"
        >
          {item.icon}
          <span>{item.label}</span>
          {item.teluguLabel && (
            <span className="font-telugu text-xs text-muted-foreground/60">
              {item.teluguLabel}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
