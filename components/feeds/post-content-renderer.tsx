'use client';

import { memo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronDown, Phone, GraduationCap, Briefcase, FileText, CalendarDays, Stethoscope, PawPrint, UtensilsCrossed, Megaphone, HeartPulse, Landmark, Droplet, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type FeedPost, type FeedItemType, type FeedDisplayMode } from '@/lib/feeds-data';
import { VerifiedTick, verifiedConfig } from '@/components/feeds/verified-tick';
import { ExpandableText } from '@/components/feeds/expandable-text';
import { BloodDonationContent } from '@/components/feeds/blood-donation-content';
import { QuizPost } from '@/components/feeds/quiz-post';
import { FormPost } from '@/components/feeds/form-post';
import { ResultPost } from '@/components/feeds/result-post';
import { VideoPost } from '@/components/feeds/video-post';
import { confirmExternalLink, isExternalLink } from '@/components/feeds/external-link-confirm';

const typeIconMap: Record<FeedItemType, LucideIcon> = {
  'government-update': Landmark,
  scholarship: GraduationCap,
  job: Briefcase,
  internship: Briefcase,
  'college-update': FileText,
  'blood-request': Droplet,
  'medical-camp': Stethoscope,
  'community-event': CalendarDays,
  'animal-welfare': PawPrint,
  annadanam: UtensilsCrossed,
  announcement: Megaphone,
  'health-resource': HeartPulse,
};

interface PostContentRendererProps {
  post: FeedPost;
  active: boolean;
  onViewDetails?: () => void;
}

function PostContentRendererInner({ post, active, onViewDetails }: PostContentRendererProps) {
  const displayMode: FeedDisplayMode = post.displayMode ?? 'standard';
  const TypeIcon = typeIconMap[post.type];
  const verifiedCfg = verifiedConfig[post.author.authorVerification];
  const VerifiedIcon = verifiedCfg.icon;
  const router = useRouter();

  const handleCtaClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (isExternalLink(href)) {
      confirmExternalLink(href).then((ok) => {
        if (ok) window.open(href, '_blank');
      });
    } else {
      router.push(href);
    }
  };

  // Blood donation posts get the specialized content
  if (post.type === 'blood-request' && post.blood) {
    return (
      <div className="space-y-3">
        <ExpandableText text={post.description} clampLines={2} />
        <BloodDonationContent post={post} />
      </div>
    );
  }

  // Full-screen video
  if (displayMode === 'full-screen-video' && post.video) {
    return (
      <div className="space-y-3">
        <VideoPost video={post.video} active={active} />
        <ExpandableText text={post.description} clampLines={3} />
        {post.actionLabel && (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <VerifiedIcon className={cn('h-3.5 w-3.5', verifiedCfg.className)} />
              <span className="text-2xs font-medium text-muted-foreground">{verifiedCfg.title}</span>
            </div>
            {post.actionLabel && (
              <a href={post.actionHref} className="ls-post-cta-btn" onClick={(e) => handleCtaClick(e, post.actionHref!)}>
                {post.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    );
  }

  // Quiz post
  if (displayMode === 'quiz' && post.quiz) {
    return (
      <div className="space-y-3">
        <ExpandableText text={post.description} clampLines={2} />
        <QuizPost quiz={post.quiz} />
        <div className="flex items-center gap-1.5">
          <VerifiedIcon className={cn('h-3.5 w-3.5', verifiedCfg.className)} />
          <span className="text-2xs font-medium text-muted-foreground">{verifiedCfg.title}</span>
        </div>
      </div>
    );
  }

  // Form post
  if (displayMode === 'form' && post.form) {
    return (
      <div className="space-y-3">
        <ExpandableText text={post.description} clampLines={2} />
        <FormPost form={post.form} />
        <div className="flex items-center gap-1.5">
          <VerifiedIcon className={cn('h-3.5 w-3.5', verifiedCfg.className)} />
          <span className="text-2xs font-medium text-muted-foreground">{verifiedCfg.title}</span>
        </div>
      </div>
    );
  }

  // Result post
  if (displayMode === 'result' && post.result) {
    return (
      <div className="space-y-3">
        <ExpandableText text={post.description} clampLines={2} />
        <ResultPost result={post.result} />
        <div className="flex items-center gap-1.5">
          <VerifiedIcon className={cn('h-3.5 w-3.5', verifiedCfg.className)} />
          <span className="text-2xs font-medium text-muted-foreground">{verifiedCfg.title}</span>
        </div>
      </div>
    );
  }

  // Standard / full-screen-image / info-notification — all use the same content structure
  // The difference is in the image area (handled by the parent), not the content area
  return (
    <div className="space-y-3">
      <ExpandableText
        text={post.fullContent || post.description}
        clampLines={9}
        maxLines={14}
      />

      {/* View Details button for job posts */}
      {post.job && onViewDetails && (
        <button
          type="button"
          className="ls-view-details-btn"
          onClick={onViewDetails}
          data-interactive="true"
        >
          View Details
          <ChevronDown className="h-4 w-4" />
        </button>
      )}

      {post.scholarship && (
        <div className="ls-post-details-box">
          {post.scholarship.eligibility && <p><span className="ls-detail-label">Eligibility:</span> <span className="ls-detail-value">{post.scholarship.eligibility}</span></p>}
          {post.scholarship.amount && <p><span className="ls-detail-label">Amount:</span> <span className="text-primary font-medium">{post.scholarship.amount}</span></p>}
          {post.scholarship.lastDate && <p><span className="ls-detail-label">Last date:</span> <span className="text-destructive font-medium">{post.scholarship.lastDate}</span></p>}
        </div>
      )}

      {post.government && (
        <div className="ls-post-details-box">
          {post.government.department && <p><span className="ls-detail-label">Department:</span> <span className="ls-detail-value">{post.government.department}</span></p>}
          {post.government.effectiveDate && <p><span className="ls-detail-label">Effective:</span> <span className="ls-detail-value">{post.government.effectiveDate}</span></p>}
          {post.government.deadline && <p><span className="ls-detail-label">Deadline:</span> <span className="text-destructive font-medium">{post.government.deadline}</span></p>}
        </div>
      )}

      {post.medicalCamp && (
        <div className="ls-post-details-box">
          <p><span className="ls-detail-label">Services:</span> <span className="ls-detail-value">{post.medicalCamp.services.join(', ')}</span></p>
          <p><span className="ls-detail-label">Date:</span> <span className="ls-detail-value">{post.medicalCamp.date}</span></p>
          <p><span className="ls-detail-label">Time:</span> <span className="ls-detail-value">{post.medicalCamp.time}</span></p>
        </div>
      )}

      {post.event && (
        <div className="ls-post-details-box">
          <p><span className="ls-detail-label">Date:</span> <span className="ls-detail-value">{post.event.date}</span></p>
          <p><span className="ls-detail-label">Organizer:</span> <span className="ls-detail-value">{post.event.organizer}</span></p>
        </div>
      )}

      {/* Trust badge only — CTA is rendered by parent above the bottom action bar */}
      <div className="mt-3 flex items-center gap-1.5">
        <VerifiedIcon className={cn('h-3.5 w-3.5', verifiedCfg.className)} />
        <span className="text-2xs font-medium text-muted-foreground">{verifiedCfg.title}</span>
      </div>
    </div>
  );
}

export const PostContentRenderer = memo(PostContentRendererInner);
