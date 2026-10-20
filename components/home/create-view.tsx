'use client';

import { memo } from 'react';
import Link from 'next/link';
import { FormPost } from '@/components/feeds/form-post';
import { allFeedPosts } from '@/lib/feeds-data';
import { ArrowLeft, Plus, Megaphone, Droplet, HeartPulse, CalendarDays, FileText } from 'lucide-react';

const formPosts = allFeedPosts.filter((p) => p.displayMode === 'form' && p.form);

const createCategories = [
  { icon: Megaphone, label: 'Announcement', desc: 'Share news or updates', href: '/feeds?create=announcement', color: 'bg-blue-500/10 text-blue-500' },
  { icon: Droplet, label: 'Blood Request', desc: 'Request blood donors', href: '/services/blood-donation', color: 'bg-rose-500/10 text-rose-500' },
  { icon: HeartPulse, label: 'Medical Camp', desc: 'Organize a health camp', href: '/services/medical-camps', color: 'bg-emerald-500/10 text-emerald-500' },
  { icon: CalendarDays, label: 'Community Event', desc: 'Create an event', href: '/community/events', color: 'bg-amber-500/10 text-amber-500' },
  { icon: FileText, label: 'Information', desc: 'Share useful info', href: '/feeds?create=info', color: 'bg-cyan-500/10 text-cyan-500' },
  { icon: Plus, label: 'Volunteer Drive', desc: 'Start a volunteer drive', href: '/volunteer/donation-drives', color: 'bg-violet-500/10 text-violet-500' },
];

function CreateViewInner({ onBack }: { onBack: () => void }) {
  return (
    <div className="ls-home-light">
      {/* Create header */}
      <div
        className="ls-create-header"
        style={{ paddingTop: 'calc(0.75rem + env(safe-area-inset-top, 0px))' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="ls-create-back-btn"
          aria-label="Back to Home"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold tracking-tight text-foreground">Create</h1>
      </div>

      <div className="ls-home-content-area">
        {/* Category cards */}
        <div className="mb-5">
          <h2 className="mb-2.5 text-sm font-bold text-slate-800">What would you like to create?</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {createCategories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="ls-create-cat-card"
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${cat.color}`}>
                  <cat.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">{cat.label}</p>
                  <p className="truncate text-[11px] text-slate-400">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Existing form templates */}
        {formPosts.length > 0 && (
          <div className="mb-5">
            <h2 className="mb-2.5 text-sm font-bold text-slate-800">Quick Forms</h2>
            <div className="space-y-3">
              {formPosts.map((post) => (
                <div key={post.feedId} className="rounded-xl border border-border bg-card p-4">
                  <p className="mb-1 text-sm font-semibold text-foreground">{post.title}</p>
                  <p className="mb-3 text-xs text-muted-foreground">{post.description}</p>
                  {post.form && <FormPost form={post.form} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export const CreateView = memo(CreateViewInner);
