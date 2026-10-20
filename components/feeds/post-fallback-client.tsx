'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowLeft,
  Share2,
  ShieldCheck,
  MapPin,
  Clock,
  Building2,
  ArrowRight,
  Smartphone,
  ChevronRight,
} from 'lucide-react';
import { getFeedById, getFeedTypeIcon } from '@/lib/feeds-data';
import { TrustBadge } from '@/components/trust/trust-badge';
import { sharePostWithBranding } from '@/lib/branded-share';
import type { FeedPost } from '@/lib/feeds-data';

const APP_PACKAGE = 'org.manacampus.app';
const APP_STORE_URL = 'https://apps.apple.com/app/manacampus/id6712345678';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=org.manacampus.app';

export function PostFallbackClient({ postId }: { postId: string }) {
  const post = getFeedById(postId);
  const pathname = usePathname();
  const [shareAttempted, setShareAttempted] = useState(false);

  useEffect(() => {
    const intentUrl = `intent://${pathname?.replace(/^\//, '')}#Intent;scheme=https;package=${APP_PACKAGE};S.post_id=${postId};end`;
    try {
      window.location.href = intentUrl;
    } catch {
      // stay on web fallback
    }
    const timer = setTimeout(() => setShareAttempted(true), 1500);
    return () => clearTimeout(timer);
  }, [postId, pathname]);

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
        <h1 className="text-xl font-semibold text-foreground">Post not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This post may have been removed or the link is incorrect.
        </p>
        <Link
          href="/home"
          className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Go to ManaCampus
        </Link>
      </div>
    );
  }

  const Icon = getFeedTypeIcon(post.type);
  const actionLabel = post.actionLabel || 'View Details';
  const hasAction = Boolean(post.actionLabel);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Minimal branded header — no full portal nav */}
      <header className="border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/home" className="flex items-center gap-2">
            <span className="text-base font-bold text-primary">ManaCampus</span>
          </Link>
          <button
            type="button"
            onClick={() => sharePostWithBranding(post)}
            className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted"
            aria-label="Share"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Post content */}
      <main className="flex-1 overflow-y-auto">
        <article className="mx-auto max-w-2xl px-4 py-6">
          {post.image && (
            <div className="mb-4 overflow-hidden rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full object-cover"
              />
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-primary">
                <Icon className="h-3 w-3" />
              </span>
              {post.categoryLabel}
            </span>
            <TrustBadge type={post.trustBadge} size="sm" />
          </div>

          <h1 className="mt-3 text-xl font-bold leading-snug text-foreground sm:text-2xl">
            {post.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-foreground/80 sm:text-base">
            {post.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {post.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.publishedDate} · {post.publishedTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {post.source}
            </span>
          </div>

          {post.trustBadge === 'official' && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-success">
              <ShieldCheck className="h-3.5 w-3.5" />
              Official source verified by ManaCampus
            </div>
          )}
        </article>
      </main>

      {/* App CTA footer */}
      <footer className="border-t border-border bg-card px-4 py-5">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-semibold text-foreground">
            You&apos;re viewing this on the web.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Get the full ManaCampus experience in the app. For actions like Apply, Register,
            Participate, Donate, Save and more, continue in the ManaCampus app.
          </p>

          {hasAction && (
            <div className="mt-3 rounded-lg border border-primary/20 bg-primary/5 p-3">
              <p className="text-xs font-medium text-foreground">
                This post has an action: <span className="font-semibold text-primary">{actionLabel}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Open this post in ManaCampus to continue.
              </p>
            </div>
          )}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
            >
              <Smartphone className="h-4 w-4" />
              Get it on Google Play
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted"
            >
              <Smartphone className="h-4 w-4" />
              Download on the App Store
            </a>
          </div>

          <Link
            href="/home"
            className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3" />
            Continue on web
          </Link>
        </div>
      </footer>
    </div>
  );
}
