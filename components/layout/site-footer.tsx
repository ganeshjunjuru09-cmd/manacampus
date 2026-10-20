'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/container';
import { footerSections, languages, legalLinks } from '@/lib/navigation';
import { Globe, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SiteFooter() {
  const [selectedLang, setSelectedLang] = useState('en');

  return (
    <footer className="border-t border-border bg-card/50">
      <Container className="py-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/home" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path
                    d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12.5l2 2 4-4.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-base font-semibold text-foreground">
                  ManaCampus
                </span>
                <span className="font-telugu text-2xs font-medium text-primary/70">
                  లోకసాథి
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              A civic-tech platform connecting people with help, government
              services, and trusted information across Andhra Pradesh and India.
            </p>

            {/* Location */}
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Visakhapatnam, Andhra Pradesh</span>
            </div>

            {/* Language selector */}
            <div className="mt-4">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Globe className="h-3.5 w-3.5" />
                Language / భాష
              </label>
              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang) => (
                  <button
                    type="button"
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    className={cn(
                      'rounded-md border px-2.5 py-1 text-xs transition-colors',
                      selectedLang === lang.code
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
                    )}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Social — coming soon */}
            <div className="mt-4 flex items-center gap-2">
              {['Twitter', 'Facebook', 'Instagram', 'YouTube'].map(
                (social) => (
                  <span
                    key={social}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-border text-2xs font-medium text-muted-foreground/50"
                    title={`${social} — coming soon`}
                    aria-label={`${social} — coming soon`}
                  >
                    {social[0]}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Link sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} ManaCampus. All rights reserved.
          </p>
          <nav className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
