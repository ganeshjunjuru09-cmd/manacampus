'use client';

import { useState, useCallback } from 'react';
import { ChevronDown, Award, Sparkles, Check, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hapticLight, hapticMedium } from '@/lib/haptics';
import { type FeedPost } from '@/lib/feeds-data';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';
import { ExpandableText } from '@/components/feeds/expandable-text';
import { VerifiedTick } from '@/components/feeds/verified-tick';

interface BloodDonationContentProps {
  post: FeedPost;
}

export function BloodDonationContent({ post }: BloodDonationContentProps) {
  const { openShare } = useFeedInteraction();
  const [donateState, setDonateState] = useState<'idle' | 'confirm' | 'accepted'>('idle');
  const [perksExpanded, setPerksExpanded] = useState(false);

  const blood = post.blood;

  const handleDonateClick = useCallback(() => {
    hapticLight();
    if (donateState === 'idle') {
      setDonateState('confirm');
    }
  }, [donateState]);

  const handleAcceptDonation = useCallback(() => {
    hapticMedium();
    setDonateState('accepted');
  }, []);

  const handleShareToDonor = useCallback(() => {
    hapticLight();
    openShare(post);
  }, [openShare, post]);

  if (!blood) return null;

  return (
    <div className="ls-blood-compact">
      {/* Blood group + urgency badge */}
      <div className="ls-blood-top-row">
        <div className="flex items-center gap-2">
          <span className="ls-blood-group-badge">{blood.bloodGroup}</span>
          <span className="ls-blood-units">{blood.unitsRequired} units needed</span>
        </div>
        <span className={cn(
          'ls-blood-urgency-badge',
          blood.urgency === 'critical' && 'ls-blood-urgency--critical',
          blood.urgency === 'urgent' && 'ls-blood-urgency--urgent',
          blood.urgency === 'moderate' && 'ls-blood-urgency--moderate',
        )}>
          {blood.urgency}
        </span>
      </div>

      {/* Key details — compact grid */}
      <div className="ls-blood-key-details">
        <div className="ls-blood-key-item">
          <span className="ls-blood-key-label">Hospital</span>
          <span className="ls-blood-key-value">{blood.hospital}</span>
        </div>
        <div className="ls-blood-key-item">
          <span className="ls-blood-key-label">Required by</span>
          <span className="ls-blood-key-value ls-blood-key-value--danger">{blood.requiredDate}</span>
        </div>
        {blood.patientName && (
          <div className="ls-blood-key-item">
            <span className="ls-blood-key-label">Patient</span>
            <span className="ls-blood-key-value">{blood.patientName}</span>
          </div>
        )}
        {blood.distanceKm !== undefined && (
          <div className="ls-blood-key-item">
            <span className="ls-blood-key-label">Distance</span>
            <span className="ls-blood-key-value">{blood.distanceKm} km</span>
          </div>
        )}
      </div>

      {/* Verification + contact */}
      {blood.requesterInfo && (
        <div className="ls-blood-verify-row">
          <ShieldCheck className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-2xs text-muted-foreground">{blood.requesterInfo}</span>
        </div>
      )}

      {/* Impact — compact */}
      <div className="ls-blood-impact-compact">
        Your donation can help save up to 3 lives.
      </div>

      {/* I Can Donate — two-step */}
      <div className="ls-blood-donate-flow" data-interactive="true">
        {donateState === 'idle' && (
          <>
            <button type="button" onClick={handleDonateClick} className="ls-blood-donate-btn">
              I Can Donate
            </button>
            <p className="ls-blood-donate-disclaimer">
              Please accept only if you are genuinely able and willing to donate.
            </p>
          </>
        )}

        {donateState === 'confirm' && (
          <>
            <div className="ls-blood-confirm-box">
              <p className="text-xs font-medium text-foreground">
                When you accept, your relevant contact details will be shared privately with the requester.
              </p>
              <p className="text-2xs text-muted-foreground mt-1">
                Acceptance means intention to help — not confirmed donation. The requirement stays open until the hospital confirms.
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={handleAcceptDonation} className="ls-blood-accept-btn">
                <Check className="h-4 w-4" /> I Accept
              </button>
              <button type="button" onClick={() => setDonateState('idle')} className="ls-blood-cancel-btn">
                Cancel
              </button>
            </div>
          </>
        )}

        {donateState === 'accepted' && (
          <div className="ls-blood-accepted-box">
            <div className="flex items-center gap-2">
              <div className="ls-blood-check-icon">
                <Check className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Thank you for stepping up</p>
                <p className="text-2xs text-muted-foreground">
                  Your contact details have been shared privately. They will reach out to coordinate.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Share to Donor — separate */}
      <button type="button" onClick={handleShareToDonor} className="ls-blood-share-btn" data-interactive="true">
        Share to a Donor
      </button>

      {/* Donate & Get Recognized — collapsible */}
      {post.donorPerks?.eligible && (
        <div className="ls-blood-perks-collapsible" data-interactive="true">
          <button
            type="button"
            onClick={() => {
              hapticLight();
              setPerksExpanded((v) => !v);
            }}
            className="ls-blood-perks-toggle"
          >
            <div className="flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-foreground">Donate &amp; Get Recognized</span>
            </div>
            <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform', perksExpanded && 'rotate-180')} />
          </button>
          {perksExpanded && (
            <div className="ls-blood-perks-content">
              <ul className="ls-blood-perks-list">
                {post.donorPerks.items.map((item, i) => (
                  <li key={i} className="ls-blood-perks-list-item">
                    <Sparkles className="h-3 w-3 text-primary shrink-0" />
                    <span className="text-2xs text-foreground/90">{item}</span>
                  </li>
                ))}
              </ul>
              {post.donorPerks.terms && (
                <p className="ls-blood-perks-terms">{post.donorPerks.terms}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Verification status */}
      <div className="ls-blood-verify-tick">
        <VerifiedTick status={post.author.authorVerification} size="sm" showLabel />
      </div>
    </div>
  );
}
