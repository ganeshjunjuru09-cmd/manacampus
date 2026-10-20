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
    className: 'border-primary/15 bg-primary/[0.03] text-foreground',
    iconClass: 'text-primary',
  },
  warning: {
    icon: AlertTriangle,
    className: 'border-amber-500/20 bg-amber-500/[0.04] text-foreground',
    iconClass: 'text-amber-600',
  },
  disclaimer: {
    icon: ShieldAlert,
    className: 'border-border bg-muted/30 text-foreground',
    iconClass: 'text-muted-foreground',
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
        'flex items-start gap-2.5 rounded-lg border p-4',
        c.className,
        className
      )}
    >
      <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', c.iconClass)} />
      <div className="flex-1">
        {title && (
          <p className="text-sm font-medium text-foreground">{title}</p>
        )}
        <div className="text-xs text-muted-foreground sm:text-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
