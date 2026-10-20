'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useSavedFeeds } from '@/hooks/use-saved-feeds';
import { useBloodDonationProfile } from '@/hooks/use-blood-donation-profile';
import { getFeedsByIds, getFeedTypeIcon } from '@/lib/feeds-data';
import { AppTopBar } from '@/components/layout/app-top-bar';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Bookmark,
  Activity,
  Clock,
  HandHeart,
  Droplet,
  MapPin,
  Users,
  ArrowRight,
  Calendar,
  Award,
  Trophy,
  Sparkles,
} from 'lucide-react';

const mockActivity = [
  { action: 'Viewed', target: 'Government Schemes', time: '2 hours ago' },
  { action: 'Saved', target: 'AP Social Welfare Scholarship', time: '5 hours ago' },
  { action: 'Searched', target: 'blood donation near me', time: '1 day ago' },
  { action: 'Viewed', target: 'Medical Camps', time: '2 days ago' },
];

const mockRequests = [
  { title: 'Blood request — B+ needed', status: 'Active', date: 'Sep 18, 2026' },
  { title: 'Help with ration card application', status: 'Resolved', date: 'Sep 10, 2026' },
];

const mockMilestones = [
  { title: 'Joined ManaCampus', date: 'Aug 2026', icon: Sparkles },
  { title: 'First blood donation', date: 'Aug 2026', icon: Droplet },
  { title: 'Volunteered at Medical Camp', date: 'Sep 2026', icon: HandHeart },
];

const mockCertificates = [
  { title: 'Blood Donation Certificate', issuer: 'ManaCampus', date: 'Aug 2026' },
  { title: 'Community Volunteer Award', issuer: 'Visakhapatnam Blood Donors', date: 'Sep 2026' },
];

const mockParticipation = [
  { event: 'Medical Camp — Vizag', date: 'Sep 2026', role: 'Volunteer' },
  { event: 'Annadanam Drive — Gajuwaka', date: 'Aug 2026', role: 'Organizer' },
  { event: 'Blood Donation Camp — Asilmetta', date: 'Aug 2026', role: 'Donor' },
];

const mockCommunities = [
  { name: 'Visakhapatnam Blood Donors', members: '1.2k members' },
  { name: 'AP Student Network', members: '856 members' },
];

type Tab = 'saved' | 'activity' | 'requests' | 'donations' | 'communities';

const tabIds: Tab[] = ['saved', 'activity', 'requests', 'donations', 'communities'];
const tabs: { id: Tab; label: string }[] = [
  { id: 'saved', label: 'Saved' },
  { id: 'activity', label: 'Activity' },
  { id: 'requests', label: 'Requests' },
  { id: 'donations', label: 'Donations' },
  { id: 'communities', label: 'Communities' },
];

export default function SavedPage() {
  const { state: _state } = useAuth();
  const { savedIds, hydrated } = useSavedFeeds();
  const { profile: donorProfile, hydrated: donorHydrated } = useBloodDonationProfile();
  const [activeTab, setActiveTab] = useState<Tab>('saved');

  useEffect(() => {
    const hash = window.location.hash.slice(1) as Tab;
    if (tabIds.includes(hash)) setActiveTab(hash);
  }, []);

  const savedFeeds = useMemo(
    () => (hydrated ? getFeedsByIds(Array.from(savedIds)) : []),
    [hydrated, savedIds]
  );

  return (
    <div className="flex h-full flex-col">
      <AppTopBar title="Saved" showBack={true} />

      <div className="ls-saved-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn('ls-saved-tab', activeTab === tab.id && 'ls-saved-tab--active')}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 -webkit-overflow-scrolling-touch">
        {activeTab === 'saved' && (
          <div className="space-y-2">
            {!hydrated ? (
              <p className="py-8 text-center text-sm text-muted-foreground">Loading saved items...</p>
            ) : savedFeeds.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <Bookmark className="h-10 w-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">You haven&apos;t saved any updates yet.</p>
                <Link href="/feeds" className="rounded-lg border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
                  Browse Feeds
                </Link>
              </div>
            ) : (
              savedFeeds.map((feed) => {
                const Icon = getFeedTypeIcon(feed.type);
                return (
                  <Link key={feed.feedId} href={`/feeds/${feed.feedId}`} className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 transition active:bg-muted">
                    {feed.thumbnail || feed.image ? (
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={feed.thumbnail || feed.image} alt={feed.title} className="h-full w-full object-cover" />
                      </div>
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{feed.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{feed.categoryLabel} · {feed.date}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-2">
            {mockActivity.map((act, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Activity className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-foreground">
                    <span className="text-muted-foreground">{act.action}</span>{' '}
                    <span className="font-medium">{act.target}</span>
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-2">
            {mockRequests.map((req, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <HandHeart className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{req.title}</p>
                  <p className="text-xs text-muted-foreground">{req.date}</p>
                </div>
                <Badge variant="outline" className={cn('shrink-0', req.status === 'Active' ? 'border-accent/30 bg-accent/10 text-accent-foreground' : 'border-success/30 bg-success/10 text-success')}>
                  {req.status}
                </Badge>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'donations' && (
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Droplet className="h-4 w-4 text-destructive" fill="currentColor" />
                Blood Donation Profile
              </h2>
              {!donorHydrated ? (
                <p className="py-4 text-center text-sm text-muted-foreground">Loading donor profile...</p>
              ) : donorProfile ? (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <Droplet className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="w-24 shrink-0 text-xs text-muted-foreground">Blood Group</span>
                    <span className="flex-1 text-sm font-semibold text-foreground">{donorProfile.bloodGroup || 'Not set'}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="w-24 shrink-0 text-xs text-muted-foreground">Location</span>
                    <span className="flex-1 truncate text-sm font-medium text-foreground">{donorProfile.city || 'Not set'}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="w-24 shrink-0 text-xs text-muted-foreground">Last Donation</span>
                    <span className="flex-1 truncate text-sm font-medium text-foreground">{donorProfile.lastDonationDate || 'Not provided'}</span>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex flex-col items-center gap-2 text-center">
                  <Droplet className="h-7 w-7 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">No donor profile yet.</p>
                  <Link href="/services/blood-donation" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                    Add Donor Info
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Trophy className="h-4 w-4" />
                Milestones
              </h2>
              <div className="mt-3 space-y-2">
                {mockMilestones.map((m, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <m.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Award className="h-4 w-4" />
                Certificates
              </h2>
              <div className="mt-3 space-y-2">
                {mockCertificates.map((c, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10 text-success">
                      <Award className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{c.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{c.issuer} · {c.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border from-border bg-card p-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Calendar className="h-4 w-4" />
                Participation History
              </h2>
              <div className="mt-3 space-y-2">
                {mockParticipation.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <HandHeart className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{p.event}</p>
                      <p className="text-xs text-muted-foreground">{p.date}</p>
                    </div>
                    <Badge variant="outline" className="shrink-0 border-accent/30 bg-accent/10 text-accent-foreground">{p.role}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'communities' && (
          <div className="space-y-2">
            {mockCommunities.map((c, i) => (
              <Link key={i} href="/community" className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 transition active:bg-muted">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Users className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.members}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
