import './globals.css';
import type { Metadata } from 'next';
import { Inter, Noto_Sans_Telugu } from 'next/font/google';
import { MobileNav } from '@/components/layout/mobile-nav';
import { MainPaddingAdjuster } from '@/components/layout/main-padding-adjuster';
import { PullToRefreshWrapper } from '@/components/layout/pull-to-refresh-wrapper';
import { SwipeNavWrapper } from '@/components/layout/swipe-nav-wrapper';
import { AuthProvider } from '@/lib/auth-context';
import { AuthGate } from '@/components/auth/auth-gate';
import { EntryFlow } from '@/components/entry/entry-flow';
import { WelcomeLoginProvider } from '@/components/entry/welcome-login-provider';
import { ThemeProvider } from '@/lib/theme-context';
import { LanguageProvider } from '@/lib/language-context';
import { HapticsSettingsProvider } from '@/lib/haptics-settings';
import { ExternalLinkProvider } from '@/components/feeds/external-link-confirm';
import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/sonner';
import { SWRegister } from '@/components/layout/sw-register';
import { CommandPalette } from '@/components/layout/command-palette';


const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  variable: '--font-telugu',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const siteUrl = 'https://manacampus.org';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ManaCampus — Connecting People with Help, Services & Information',
    template: '%s | ManaCampus',
  },
  description:
    'ManaCampus is a civic-tech platform connecting people with government services, legal information, health resources, blood support, scholarships, jobs, organizations, and community activities across Andhra Pradesh and India.',
  keywords: [
    'ManaCampus',
    'civic tech India',
    'government services Andhra Pradesh',
    'blood donation Visakhapatnam',
    'scholarships India',
    'legal information India',
    'community help India',
    'Annadanam',
    'NGO volunteering',
  ],
  authors: [{ name: 'ManaCampus' }],
  creator: 'ManaCampus',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['te_IN'],
    url: siteUrl,
    siteName: 'ManaCampus',
    title: 'ManaCampus — Connecting People with Help, Services & Information',
    description:
      'A civic-tech platform connecting people with government services, health resources, blood support, scholarships, jobs, and community activities across Andhra Pradesh and India.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ManaCampus',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ManaCampus — Connecting People with Help, Services & Information',
    description:
      'A civic-tech platform connecting people with government services, health resources, blood support, scholarships, and community activities.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      'en-IN': siteUrl,
      'te-IN': `${siteUrl}/te`,
    },
  },
  category: 'civic technology',
  manifest: '/manifest.json',
  icons: [
    { url: '/file_00000000490882119bfd983e06365328.png', sizes: '192x192', type: 'image/png' },
    { url: '/file_00000000490882119bfd983e06365328.png', sizes: '512x512', type: 'image/png' },
    { url: '/file_00000000490882119bfd983e06365328.png', sizes: '180x180', type: 'image/png', rel: 'apple-touch-icon' },
  ],
};

export const viewport = {
  themeColor: '#0d4e4a',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  appleWebApp: {
    capable: true,
    title: 'ManaCampus',
    statusBarStyle: 'black-translucent',
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'apple-mobile-web-app-title': 'ManaCampus',
    'application-name': 'ManaCampus',
    'msapplication-TileColor': '#0d4e4a',
    'msapplication-tap-highlight': 'no',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('lokasathi-theme');var d=t==='dark'||((t==='auto'||!t)&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased overscroll-none select-none">
        <ThemeProvider>
          <Providers>
          <LanguageProvider>
          <HapticsSettingsProvider>
          <AuthProvider>
            <WelcomeLoginProvider>
              <EntryFlow>
                <ExternalLinkProvider>
                <div className="ls-app-shell flex flex-col">
                  <MobileNav />
                  <MainPaddingAdjuster />
                  <main id="main-content" className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
                    <PullToRefreshWrapper>
                      <SwipeNavWrapper>
                        {children}
                      </SwipeNavWrapper>
                    </PullToRefreshWrapper>
                  </main>
                </div>
                </ExternalLinkProvider>
                <AuthGate />
                <Toaster position="top-center" richColors />
                <CommandPalette />
                <SWRegister />
              </EntryFlow>
            </WelcomeLoginProvider>
          </AuthProvider>
          </HapticsSettingsProvider>
          </LanguageProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
