'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'lokasathi-location';
const STATE_FALLBACK = 'India';

export interface LocationInfo {
  state: string;
  city: string | null;
}

export function useLocation(): LocationInfo {
  const [location, setLocation] = useState<LocationInfo>({
    state: STATE_FALLBACK,
    city: null,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as LocationInfo;
        if (parsed?.state) {
          setLocation(parsed);
          return;
        }
      }
    } catch {
      // ignore
    }

    if (!('geolocation' in navigator)) return;

    let cancelled = false;

    const timer = setTimeout(() => {
      if (!cancelled) {
        const fallback: LocationInfo = { state: STATE_FALLBACK, city: null };
        setLocation(fallback);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
        } catch {
          // ignore
        }
      }
    }, 8000);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        clearTimeout(timer);
        if (cancelled) return;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&zoom=10&accept-language=en`,
            { headers: { Accept: 'application/json' } }
          );
          const data = await res.json();
          const rawState =
            data?.address?.state ||
            data?.address?.state_district ||
            data?.address?.region ||
            STATE_FALLBACK;
          const rawCity = data?.address?.city || data?.address?.town || data?.address?.village || null;
          const info: LocationInfo = { state: rawState, city: rawCity };
          if (!cancelled) {
            setLocation(info);
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
            } catch {
              // ignore
            }
          }
        } catch {
          if (!cancelled) {
            const fallback: LocationInfo = { state: STATE_FALLBACK, city: null };
            setLocation(fallback);
            try {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
            } catch {
              // ignore
            }
          }
        }
      },
      () => {
        clearTimeout(timer);
        if (!cancelled) {
          const fallback: LocationInfo = { state: STATE_FALLBACK, city: null };
          setLocation(fallback);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
          } catch {
            // ignore
          }
        }
      },
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
    );

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return location;
}

export function getStoredLocation(): LocationInfo {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as LocationInfo;
      if (parsed?.state) return parsed;
    }
  } catch {
    // ignore
  }
  return { state: STATE_FALLBACK, city: null };
}
