'use client';

import { AppTopBar, WHATSAPP_URL } from '@/components/layout/app-top-bar';

// Only show a WhatsApp community button when a real destination is configured.
// Never invent a placeholder invite URL / phone number.
const configuredWhatsAppUrl =
  process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL?.trim() || WHATSAPP_URL;

export function HomeTopBar() {
  return (
    <AppTopBar
      showBack={false}
      showLogo
      showNotifications
      notificationDot
      notificationsHref="/updates"
      notificationsAriaLabel="Notifications"
      showWhatsApp
      whatsappUrl={configuredWhatsAppUrl}
      className="ls-app-topbar--contained"
    />
  );
}
