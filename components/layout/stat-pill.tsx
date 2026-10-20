import { cn } from '@/lib/utils';

interface StatPillProps {
  label: string;
  value: string | number;
  className?: string;
}

export function StatPill({ label, value, className }: StatPillProps) {
  return (
    <div
      className={cn(
        'inline-flex items-baseline gap-1.5 rounded-md border border-border bg-card px-3 py-1.5',
        className
      )}
    >
      <span className="text-sm font-semibold text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
