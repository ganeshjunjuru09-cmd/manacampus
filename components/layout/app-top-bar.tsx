'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Bell } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const WHATSAPP_URL = 'https://wa.me/';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export interface AppTopBarConfig {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showLogo?: boolean;
  logoSrc?: string;
  logoAlt?: string;
  showNotifications?: boolean;
  showWhatsApp?: boolean;
  whatsappUrl?: string;
  notificationDot?: boolean;
  notificationsHref?: string;
  notificationsAriaLabel?: string;
  whatsAppAriaLabel?: string;
  backAriaLabel?: string;
  actions?: ReactNode;
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  position?: 'fixed' | 'sticky' | 'relative';
  height?: string;
  background?: string;
  textColor?: string;
  borderColor?: string;
  shadow?: string;
  transparent?: boolean;
  className?: string;
  style?: CSSProperties;
  showTitleOnLogo?: boolean;
}

export function AppTopBar({
  title,
  subtitle,
  showBack = true,
  showLogo = false,
  logoSrc = '/file_00000000490882119bfd983e06365328.png',
  logoAlt = 'ManaCampus — Learn, Grow, Belong',
  showNotifications = false,
  showWhatsApp = false,
  whatsappUrl = WHATSAPP_URL,
  notificationDot = false,
  notificationsHref = '/updates',
  notificationsAriaLabel = 'Notifications',
  whatsAppAriaLabel = 'Open WhatsApp community',
  backAriaLabel = 'Go back',
  actions,
  left,
  center,
  right,
  position = 'fixed',
  height,
  background,
  textColor,
  borderColor,
  shadow,
  transparent = false,
  className,
  style,
  showTitleOnLogo = false,
}: AppTopBarConfig) {
  const router = useRouter();

  const computedStyle: CSSProperties = {
    position,
    ...(height ? { height, minHeight: height } : undefined),
    ...(background ? { background } : undefined),
    ...(textColor ? { color: textColor } : undefined),
    ...(borderColor ? { borderBottom: `1px solid ${borderColor}` } : undefined),
    ...(shadow ? { boxShadow: shadow } : undefined),
    ...(transparent ? { background: 'transparent', backdropFilter: 'none', WebkitBackdropFilter: 'none' } : undefined),
    ...style,
  };

  const titleBlock = (
    <>
      {showLogo ? (
        <Link href="/home" className="flex min-w-0 items-center" aria-label={logoAlt}>
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-8 w-auto max-w-[140px] shrink-0 rounded-md object-contain object-left"
          />
          {showTitleOnLogo && title && (
            <span className="ls-app-topbar-title ml-2 hidden xs:inline">{title}</span>
          )}
        </Link>
      ) : (
        <span className="ls-app-topbar-title-block">
          {title && <span className="ls-app-topbar-title">{title}</span>}
          {subtitle && <span className="ls-app-topbar-subtitle">{subtitle}</span>}
        </span>
      )}
    </>
  );

  const centerBlock = center ?? titleBlock;

  return (
    <header className={cn('ls-app-topbar', className)} style={computedStyle}>
      {left ?? (showBack && (
        <button
          type="button"
          onClick={() => router.back()}
          className="ls-app-topbar-back"
          aria-label={backAriaLabel}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      ))}

      <div className="ls-app-topbar-center">{centerBlock}</div>

      <div className="ls-app-topbar-actions">
        {showWhatsApp && whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ls-home-topbar-bell"
            aria-label={whatsAppAriaLabel}
            data-interactive="true"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
        )}
        {showNotifications && (
          <Link
            href={notificationsHref}
            className="ls-home-topbar-bell"
            aria-label={notificationsAriaLabel}
            data-interactive="true"
          >
            <Bell className="h-[18px] w-[18px]" />
            {notificationDot && <span className="ls-home-topbar-bell-dot" />}
          </Link>
        )}
        {actions}
        {right}
      </div>
    </header>
  );
}
