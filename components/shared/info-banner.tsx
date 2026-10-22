import { cn } from '@/lib/utils';
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';

interface InfoBannerProps {
  variant?: 'info' | 'warning' | 'disclaimer';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const config = {
  info: {
    icon: Info,
    className: 'border-primary/15 bg-primary/[0.04]',
    iconClass: 'text-primary',
    titleClass: 'text-primary',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-500/20 bg-amber-500/[0.05]',
    iconClass: 'text-amber-600 dark:text-amber-500',
    titleClass: 'text-amber-700 dark:text-amber-500',
  },
  disclaimer: {
    icon: ShieldAlert,
    className: 'border-border bg-muted/30',
    iconClass: 'text-muted-foreground',
    titleClass: 'text-foreground',
  },
};

export function InfoBanner({
  variant = 'info',
  title,
  children,
  className,
}: InfoBannerProps) {
  const c = config[variant];
  const Icon = c.icon;

  return (
    <div
      className={cn(
        'flex items-start gap-3 rounded-xl border p-4',
        c.className,
        className
      )}
    >
      <div className={cn('mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-foreground/[0.03]', c.iconClass)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1">
        {title && (
          <p className={cn('text-sm font-semibold', c.titleClass)}>{title}</p>
        )}
        <div className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
