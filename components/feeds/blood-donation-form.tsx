'use client';

import { useState } from 'react';
import { Droplet, X, CheckCircle2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  useBloodDonationProfile,
  type BloodDonationProfile,
} from '@/hooks/use-blood-donation-profile';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

interface BloodDonationFormProps {
  open: boolean;
  onClose: () => void;
  onRequestFeedId?: string;
}

export function BloodDonationForm({
  open,
  onClose,
  onRequestFeedId,
}: BloodDonationFormProps) {
  const { profile, saveProfile } = useBloodDonationProfile();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<BloodDonationProfile>(
    profile ?? {
      availableToDonate: false,
      bloodGroup: '',
      lastDonationDate: '',
      city: '',
      preferredRadius: '',
      contactPreference: 'phone',
      willingToReceiveRequests: true,
      profileUpdatedAt: '',
    }
  );

  if (!open) return null;

  const handleSubmit = () => {
    saveProfile(form);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-card p-5 shadow-xl sm:rounded-2xl sm:p-6">
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </span>
            <h3 className="text-lg font-semibold text-foreground">
              Donor Information Saved
            </h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              Your donor details have been saved to your profile. If a matching
              blood request is found, you may be contacted. Final eligibility is
              determined by the blood bank or medical professional.
            </p>
            <Button onClick={handleClose} className="mt-2">
              Done
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10">
                  <Droplet className="h-5 w-5 text-destructive" fill="currentColor" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Blood Donation
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Can you donate blood?
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {onRequestFeedId && (
              <div className="mb-4 flex items-start gap-2 rounded-lg bg-destructive/5 px-3 py-2.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />
                <span>
                  You are responding to a blood request. Your information will be
                  saved to your donor profile for matching.
                </span>
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Are you currently available to donate?</Label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, availableToDonate: true })}
                    className={cn(
                      'flex-1 rounded-md border px-4 py-2 text-sm font-medium transition',
                      form.availableToDonate
                        ? 'border-success bg-success/10 text-success'
                        : 'border-border bg-background text-muted-foreground hover:border-success/30'
                    )}
                  >
                    Yes, available
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, availableToDonate: false })}
                    className={cn(
                      'flex-1 rounded-md border px-4 py-2 text-sm font-medium transition',
                      !form.availableToDonate
                        ? 'border-muted-foreground bg-muted text-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-muted-foreground/30'
                    )}
                  >
                    Not right now
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <div className="grid grid-cols-4 gap-2">
                  {bloodGroups.map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setForm({ ...form, bloodGroup: bg })}
                      className={cn(
                        'rounded-md border py-2 text-sm font-semibold transition',
                        form.bloodGroup === bg
                          ? 'border-destructive bg-destructive/10 text-destructive'
                          : 'border-border bg-background text-muted-foreground hover:border-destructive/30'
                      )}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastDonation">Last Blood Donation Date</Label>
                <Input
                  id="lastDonation"
                  type="date"
                  value={form.lastDonationDate}
                  onChange={(e) =>
                    setForm({ ...form, lastDonationDate: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="city">Current City / Location</Label>
                  <Input
                    id="city"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Visakhapatnam"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="radius">Preferred Donation Radius</Label>
                  <Input
                    id="radius"
                    value={form.preferredRadius}
                    onChange={(e) =>
                      setForm({ ...form, preferredRadius: e.target.value })
                    }
                    placeholder="10 km"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Contact Preference</Label>
                <div className="flex gap-2">
                  {(['phone', 'email', 'both'] as const).map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() =>
                        setForm({ ...form, contactPreference: pref })
                      }
                      className={cn(
                        'flex-1 rounded-md border px-3 py-2 text-xs font-medium capitalize transition',
                        form.contactPreference === pref
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-background text-muted-foreground hover:border-primary/30'
                      )}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Willing to receive future blood donation requests?</Label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, willingToReceiveRequests: true })
                    }
                    className={cn(
                      'flex-1 rounded-md border px-4 py-2 text-sm font-medium transition',
                      form.willingToReceiveRequests
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:border-primary/30'
                    )}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, willingToReceiveRequests: false })
                    }
                    className={cn(
                      'flex-1 rounded-md border px-4 py-2 text-sm font-medium transition',
                      !form.willingToReceiveRequests
                        ? 'border-muted-foreground bg-muted text-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-muted-foreground/30'
                    )}
                  >
                    No
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Final eligibility to donate blood is determined by the blood
                  bank or medical professional. This information helps match you
                  with requests but does not guarantee eligibility.
                </span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1" onClick={handleClose}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleSubmit}>
                  Save Donor Info
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
