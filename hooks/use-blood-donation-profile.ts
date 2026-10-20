'use client';

import { useCallback, useEffect, useState } from 'react';

export interface BloodDonationProfile {
  availableToDonate: boolean;
  bloodGroup: string;
  lastDonationDate: string;
  city: string;
  preferredRadius: string;
  contactPreference: 'phone' | 'email' | 'both';
  willingToReceiveRequests: boolean;
  profileUpdatedAt: string;
}

export const emptyDonorProfile: BloodDonationProfile = {
  availableToDonate: false,
  bloodGroup: '',
  lastDonationDate: '',
  city: '',
  preferredRadius: '',
  contactPreference: 'phone',
  willingToReceiveRequests: true,
  profileUpdatedAt: '',
};

const STORAGE_KEY = 'lokasathi-blood-donation-profile';

export function useBloodDonationProfile() {
  const [profile, setProfile] = useState<BloodDonationProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        setProfile(JSON.parse(raw) as BloodDonationProfile);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  const saveProfile = useCallback((next: BloodDonationProfile) => {
    const withTimestamp = { ...next, profileUpdatedAt: new Date().toISOString() };
    setProfile(withTimestamp);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(withTimestamp));
    } catch {
      // ignore
    }
  }, []);

  const updateProfile = useCallback(
    (partial: Partial<BloodDonationProfile>) => {
      const base = profile ?? emptyDonorProfile;
      saveProfile({ ...base, ...partial });
    },
    [profile, saveProfile]
  );

  const clearProfile = useCallback(() => {
    setProfile(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return { profile, hydrated, saveProfile, updateProfile, clearProfile };
}
