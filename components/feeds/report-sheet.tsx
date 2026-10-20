'use client';

import { useState, useCallback } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Flag, CheckCircle2, Hash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type FeedPost } from '@/lib/feeds-data';
import { useFeedInteraction } from '@/components/feeds/feed-interaction-context';

interface ReportSheetProps {
  post: FeedPost | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const reportReasons = [
  'Incorrect information',
  'Misleading information',
  'Spam',
  'Duplicate content',
  'Inappropriate content',
  'Fraud or scam',
  'Copyright concern',
  'Wrong category',
  'Outdated information',
  'Other',
] as const;

export type ReportReason = (typeof reportReasons)[number];

export interface ReportRecord {
  feedId: string;
  reason: ReportReason;
  comment: string;
  reportedAt: string;
}

export function ReportSheet({ post, open, onOpenChange }: ReportSheetProps) {
  const { recordReport, isReported } = useFeedInteraction();
  const [selectedReason, setSelectedReason] = useState<ReportReason | null>(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const alreadyReported = post ? isReported(post.feedId) : false;

  const reset = useCallback(() => {
    setSelectedReason(null);
    setComment('');
    setSubmitted(false);
    setTouched(false);
  }, []);

  const handleSubmit = useCallback(() => {
    setTouched(true);
    if (!selectedReason || !comment.trim() || !post) return;
    if (alreadyReported) return;

    const record: ReportRecord = {
      feedId: post.feedId,
      reason: selectedReason,
      comment: comment.trim(),
      reportedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('lokasathi-reports') || '[]');
      existing.push(record);
      localStorage.setItem('lokasathi-reports', JSON.stringify(existing));
    } catch {
      // ignore
    }

    recordReport(post.feedId);

    setSubmitted(true);
    setTimeout(() => {
      onOpenChange(false);
      setTimeout(reset, 300);
    }, 2000);
  }, [selectedReason, comment, post, onOpenChange, reset, alreadyReported, recordReport]);

  const canSubmit = selectedReason && comment.trim().length > 0 && !alreadyReported;

  return (
    <Sheet
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setTimeout(reset, 300);
      }}
    >
      <SheetContent side="bottom" className="rounded-t-2xl px-4 pb-6 pt-4 sm:max-w-md sm:mx-auto sm:rounded-2xl sm:bottom-4">
        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </span>
            <h3 className="text-base font-semibold text-foreground">Report submitted</h3>
            <p className="text-sm text-muted-foreground">
              Thank you. Your report has been recorded.
            </p>
          </div>
        ) : alreadyReported ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
              <Flag className="h-7 w-7 text-muted-foreground" />
            </span>
            <h3 className="text-base font-semibold text-foreground">Already reported</h3>
            <p className="text-sm text-muted-foreground">
              You have already reported this update. Thank you for your contribution.
            </p>
          </div>
        ) : (
          <>
            <SheetHeader className="text-center">
              <SheetTitle className="flex items-center justify-center gap-2 text-base font-semibold">
                <Flag className="h-4 w-4 text-destructive" />
                Report this update
              </SheetTitle>
              <SheetDescription className="text-xs">
                Help us keep ManaCampus accurate and safe.
              </SheetDescription>
            </SheetHeader>

            {post && (
              <div className="mt-3 flex items-center gap-2 rounded-md bg-muted px-3 py-2">
                <Hash className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-2xs text-muted-foreground">Feed ID:</span>
                <span className="text-2xs font-mono font-medium text-foreground">
                  {post.feedId}
                </span>
              </div>
            )}

            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-foreground">Select a reason</p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {reportReasons.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setSelectedReason(reason)}
                    className={cn(
                      'flex items-center gap-2 rounded-md border px-3 py-2 text-left text-xs font-medium transition',
                      selectedReason === reason
                        ? 'border-destructive/40 bg-destructive/5 text-destructive'
                        : 'border-border bg-background text-muted-foreground hover:border-destructive/20 hover:text-foreground'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                        selectedReason === reason
                          ? 'border-destructive bg-destructive'
                          : 'border-border'
                      )}
                    >
                      {selectedReason === reason && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    {reason}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-foreground">
                Tell us more <span className="text-destructive">*</span>
              </p>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Explain why you are reporting this update..."
                rows={3}
                className="text-sm"
              />
              {touched && !comment.trim() && (
                <p className="mt-1.5 text-2xs text-destructive">
                  Please explain why you are reporting this update.
                </p>
              )}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                disabled={!canSubmit}
                onClick={handleSubmit}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Submit Report
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
