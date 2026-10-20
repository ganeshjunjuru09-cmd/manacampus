import { cn } from '@/lib/utils';
import {
  ShieldCheck,
  BadgeCheck,
  Building2,
  Landmark,
  type LucideIcon,
} from 'lucide-react';
import type { AuthorVerificationStatus } from '@/lib/feeds-data';

interface VerifiedTickConfig {
  icon: LucideIcon;
  title: string;
  className: string;
}

const verifiedConfig: Record<AuthorVerificationStatus, VerifiedTickConfig> = {
  'mobile-verified': {
    icon: ShieldCheck,
    title: 'Mobile Verified',
    className: 'text-success',
  },
  'email-verified': {
    icon: ShieldCheck,
    title: 'Email Verified',
    className: 'text-success',
  },
  'identity-verified': {
    icon: BadgeCheck,
    title: 'Identity Verified',
    className: 'text-primary',
  },
  'organization-verified': {
    icon: Building2,
    title: 'Organization Verified',
    className: 'text-primary',
  },
  'official-organization': {
    icon: BadgeCheck,
    title: 'Official Organization',
    className: 'text-secondary',
  },
  'official-government': {
    icon: Landmark,
    title: 'Official Government Account',
    className: 'text-primary',
  },
};

interface VerifiedTickProps {
  status: AuthorVerificationStatus;
  size?: 'sm' | 'md';
  showLabel?: boolean;
  className?: string;
}

export function VerifiedTick({
  status,
  size = 'sm',
  showLabel = false,
  className,
}: VerifiedTickProps) {
  const config = verifiedConfig[status];
  const Icon = config.icon;
  const iconSize = size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5';

  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      title={config.title}
    >
      <Icon className={cn(iconSize, config.className)} aria-label={config.title} />
      {showLabel && (
        <span className={cn('text-2xs font-medium', config.className)}>
          {config.title}
        </span>
      )}
    </span>
  );
}

export { verifiedConfig };
