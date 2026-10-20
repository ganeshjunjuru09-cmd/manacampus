import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  ShieldCheck,
  Building2,
  FileCheck2,
  Users,
  HelpCircle,
  Flag,
  Eye,
  type LucideIcon,
} from 'lucide-react';

export type TrustBadgeType =
  | 'official'
  | 'verified-org'
  | 'verified-info'
  | 'community'
  | 'needs-verification'
  | 'reported'
  | 'under-review';

interface TrustBadgeConfig {
  label: string;
  teluguLabel: string;
  icon: LucideIcon;
  className: string;
  iconClassName: string;
}

const trustConfig: Record<TrustBadgeType, TrustBadgeConfig> = {
  official: {
    label: 'Official Source',
    teluguLabel: 'అధికారిక మూలం',
    icon: ShieldCheck,
    className:
      'border-success/30 bg-success/10 text-success hover:bg-success/15',
    iconClassName: 'text-success',
  },
  'verified-org': {
    label: 'Verified Organization',
    teluguLabel: 'ధృవీకృత సంస్థ',
    icon: Building2,
    className:
      'border-primary/30 bg-primary/10 text-primary hover:bg-primary/15',
    iconClassName: 'text-primary',
  },
  'verified-info': {
    label: 'Verified Information',
    teluguLabel: 'ధృవీకృత సమాచారం',
    icon: FileCheck2,
    className:
      'border-secondary/30 bg-secondary/10 text-secondary hover:bg-secondary/15',
    iconClassName: 'text-secondary',
  },
  community: {
    label: 'Community Post',
    teluguLabel: 'సంఘ పోస్ట్',
    icon: Users,
    className:
      'border-accent/30 bg-accent/10 text-accent-foreground hover:bg-accent/15',
    iconClassName: 'text-accent',
  },
  'needs-verification': {
    label: 'Needs Verification',
    teluguLabel: 'ధృవీకరణ అవసరం',
    icon: HelpCircle,
    className:
      'border-warning/30 bg-warning/10 text-warning-foreground hover:bg-warning/15',
    iconClassName: 'text-warning',
  },
  reported: {
    label: 'Reported',
    teluguLabel: 'నివేదించబడింది',
    icon: Flag,
    className:
      'border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/15',
    iconClassName: 'text-destructive',
  },
  'under-review': {
    label: 'Under Review',
    teluguLabel: 'సమీక్షలో',
    icon: Eye,
    className:
      'border-warning/30 bg-warning/10 text-warning-foreground hover:bg-warning/15',
    iconClassName: 'text-warning',
  },
};

interface TrustBadgeProps {
  type: TrustBadgeType;
  showTelugu?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function TrustBadge({
  type,
  showTelugu = false,
  size = 'sm',
  className,
}: TrustBadgeProps) {
  const config = trustConfig[type];
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        'inline-flex items-center gap-1.5 border font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-2xs' : 'px-2.5 py-1 text-xs',
        config.className,
        className
      )}
    >
      <Icon
        className={cn(
          size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5',
          config.iconClassName
        )}
        aria-hidden="true"
      />
      <span>{config.label}</span>
      {showTelugu && (
        <span className="font-telugu text-2xs opacity-70">
          · {config.teluguLabel}
        </span>
      )}
    </Badge>
  );
}

export { trustConfig };
