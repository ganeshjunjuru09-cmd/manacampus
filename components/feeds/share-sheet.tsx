'use client';

import { useState, useCallback } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import {
  Link2,
  MessageCircle,
  Instagram,
  Facebook,
  Twitter,
  Send,
  MoreHorizontal,
  Image as ImageIcon,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { type FeedPost } from '@/lib/feeds-data';
import { buildShareContent, buildWhatsAppText, getFeedUrl } from '@/lib/feed-share';
import { sharePostWithBranding } from '@/lib/branded-share';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';

interface ShareSheetProps {
  post: FeedPost | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ShareOption {
  label: string;
  icon: typeof Link2;
  onClick: () => void;
  accent?: string;
}

export function ShareSheet({ post, open, onOpenChange }: ShareSheetProps) {
  const [copied, setCopied] = useState(false);
  const { recordShare } = useFeedInteraction();

  const handleCopyLink = useCallback(async () => {
    if (!post) return;
    const url = getFeedUrl(post.feedId);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    recordShare(post.feedId);
  }, [post, recordShare]);

  const handleWhatsApp = useCallback(() => {
    if (!post) return;
    const text = encodeURIComponent(buildWhatsAppText(post));
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
    recordShare(post.feedId);
  }, [post, recordShare]);

  const handleBrandedShare = useCallback(async () => {
    if (!post) return;
    await sharePostWithBranding(post);
    recordShare(post.feedId);
  }, [post, recordShare]);

  const handleInstagram = useCallback(() => {
    if (!post) return;
    const url = getFeedUrl(post.feedId);
    navigator.clipboard?.writeText(url).catch(() => {});
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    recordShare(post.feedId);
  }, [post, recordShare]);

  const handleFacebook = useCallback(() => {
    if (!post) return;
    const url = encodeURIComponent(getFeedUrl(post.feedId));
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      '_blank',
      'noopener,noreferrer'
    );
  }, [post]);

  const handleX = useCallback(() => {
    if (!post) return;
    const content = buildShareContent(post);
    const text = encodeURIComponent(`${content.title}\n${content.url}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'noopener,noreferrer');
    recordShare(post.feedId);
  }, [post, recordShare]);

  const handleTelegram = useCallback(() => {
    if (!post) return;
    const content = buildShareContent(post);
    const text = encodeURIComponent(`${content.title}\n${content.url}`);
    window.open(`https://t.me/share/url?url=${encodeURIComponent(content.url)}&text=${text}`, '_blank', 'noopener,noreferrer');
    recordShare(post.feedId);
  }, [post, recordShare]);

  const hasImage = Boolean(post?.image ?? post?.thumbnail);

  const options: ShareOption[] = [
    { label: copied ? 'Link copied' : 'Copy Link', icon: copied ? Check : Link2, onClick: handleCopyLink, accent: 'text-primary' },
    ...(hasImage
      ? [{ label: 'Share with Image', icon: ImageIcon, onClick: handleBrandedShare, accent: 'text-primary' }]
      : [{ label: 'Share', icon: Send, onClick: handleBrandedShare, accent: 'text-primary' }]),
    { label: 'WhatsApp', icon: MessageCircle, onClick: handleWhatsApp, accent: 'text-success' },
    { label: 'Instagram', icon: Instagram, onClick: handleInstagram, accent: 'text-secondary' },
    { label: 'Facebook', icon: Facebook, onClick: handleFacebook, accent: 'text-secondary' },
    { label: 'X', icon: Twitter, onClick: handleX, accent: 'text-foreground' },
    { label: 'Telegram', icon: Send, onClick: handleTelegram, accent: 'text-secondary' },
    { label: 'More', icon: MoreHorizontal, onClick: handleBrandedShare },
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-2xl px-4 pb-8 pt-4 sm:max-w-md sm:mx-auto sm:rounded-2xl sm:bottom-4">
        <SheetHeader className="text-center">
          <SheetTitle className="text-base font-semibold">Share this update</SheetTitle>
          <SheetDescription className="text-xs">
            {post?.title}
          </SheetDescription>
        </SheetHeader>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={opt.onClick}
                className="flex flex-col items-center gap-1.5 rounded-lg p-2 transition hover:bg-muted"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                  <Icon className={cn('h-5 w-5', opt.accent || 'text-foreground')} />
                </span>
                <span className="text-2xs font-medium text-foreground text-center leading-tight">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
