'use client';

import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import { homeNavItems } from '@/lib/navigation';
import { useLanguage } from '@/lib/language-context';
import {
  Home,
  Newspaper,
  User,
  Bookmark,
  Search,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

const iconMap: Record<string, LucideIcon> = {
  Home,
  Newspaper,
  User,
  Bookmark,
  Search,
};

const homeTabGroups: Record<string, string> = {
  '/home': '/home',
  '/search': '/search',
  '/saved': '/saved',
  '/profile': '/profile',
};

interface GlobalBottomNavProps {
  visible?: boolean;
}

export function GlobalBottomNav({ visible = true }: GlobalBottomNavProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const activeTab = homeTabGroups[pathname] ?? null;

  const handleNavClick = (_href: string, _e: React.MouseEvent) => {
    // noop — feeds tab removed
  };

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const nav = (
    <nav
      className={cn(
        'ls-global-bottom-nav',
        !visible && 'ls-global-bottom-nav--hidden'
      )}
      aria-label="Bottom navigation"
      aria-hidden={!visible}
      data-interactive="true"
    >
      {homeNavItems.map((item) => {
        const Icon = iconMap[item.icon];
        const isActive = activeTab === item.href;

        return (
          <Fragment key={item.label}>
            <Link
              href={item.href}
              onClick={(e) => handleNavClick(item.href, e)}
              className={cn(
                'ls-global-nav-slot',
                isActive ? 'ls-global-nav-slot--active' : 'ls-global-nav-slot--inactive'
              )}
            >
              <Icon
                className="ls-global-nav-icon"
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="ls-global-nav-label">{t(item.label)}</span>
            </Link>
          </Fragment>
        );
      })}
    </nav>
  );

  if (!mounted) return nav;
  return createPortal(nav, document.body);
}
