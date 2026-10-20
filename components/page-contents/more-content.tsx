'use client';

import Link from 'next/link';
import {
  Compass,
  HandHeart,
  Settings,
  User,
  Newspaper,
  Users,
  Sparkles,
  LifeBuoy,
  Briefcase,
  Info,
  HeartPulse,
  GraduationCap,
  Landmark,
  Scale,
  Building2,
  Phone,
  FileText,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

interface MenuItem {
  label: string;
  icon: LucideIcon;
  href: string;
}

const allFeatures: MenuItem[] = [
  { label: 'Discover', icon: Compass, href: '/discover' },
  { label: 'Volunteer', icon: HandHeart, href: '/volunteer' },
  { label: 'Updates', icon: Newspaper, href: '/updates' },
  { label: 'Organizations', icon: Users, href: '/organizations' },
  { label: 'LokaCore AI', icon: Sparkles, href: '/ai' },
  { label: 'About', icon: Info, href: '/about' },
  { label: 'Help', icon: LifeBuoy, href: '/help' },
  { label: 'Opportunities', icon: Briefcase, href: '/opportunities' },
  { label: 'Government', icon: Landmark, href: '/government' },
  { label: 'Legal', icon: Scale, href: '/legal' },
  { label: 'Health', icon: HeartPulse, href: '/health' },
  { label: 'Students', icon: GraduationCap, href: '/students' },
  { label: 'Community', icon: Users, href: '/community' },
  { label: 'Contact', icon: Phone, href: '/contact' },
  { label: 'Services', icon: Building2, href: '/services' },
  { label: 'Resources', icon: FileText, href: '/resources' },
  { label: 'Verification', icon: ShieldCheck, href: '/verification' },
  { label: 'Settings', icon: Settings, href: '/settings' },
  { label: 'Profile', icon: User, href: '/profile' },
];

export function MorePageContent() {
  return (
    <div className="h-full overflow-y-auto bg-background pb-24 -webkit-overflow-scrolling-touch">
      <div
        className="px-4 py-4 border-b border-border sticky top-0 bg-background z-10"
        style={{ paddingTop: 'calc(1rem + env(safe-area-inset-top, 0px))' }}
      >
        <h1 className="text-xl font-bold text-foreground">More</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Explore all sections</p>
      </div>

      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3">
          {allFeatures.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 transition active:scale-95"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold text-foreground text-center">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
