'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BellRing } from 'lucide-react';

interface NotificationItem {
  id: string;
  label: string;
  href: string;
}

const notifications: NotificationItem[] = [
  { id: 'eamcet', label: 'AP EAMCET Counselling registration started', href: '/students#admissions' },
  { id: 'scholarship', label: 'New scholarship announced for students', href: '/students#scholarships' },
  { id: 'internship', label: 'New internship opportunity available', href: '/opportunities#jobs' },
  { id: 'camp', label: 'Blood donation camp this Sunday', href: '/services/blood-donation' },
];

export function NotificationTicker() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % notifications.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const item = notifications[current];

  return (
    <div className="px-4 pb-1.5 sm:px-6 lg:px-8">
      <Link
        href={item.href}
        className="mx-auto flex max-w-screen-xl items-center gap-2 rounded-full bg-primary/[0.06] px-3 py-1.5 text-xs text-foreground transition hover:bg-primary/10"
        aria-label={item.label}
      >
        <BellRing className="h-3 w-3 shrink-0 text-primary" />
        <span
          key={item.id}
          className="min-w-0 flex-1 truncate transition-opacity duration-300"
        >
          {item.label}
        </span>
        <ArrowRight className="h-3 w-3 shrink-0 text-primary" />
      </Link>
    </div>
  );
}
