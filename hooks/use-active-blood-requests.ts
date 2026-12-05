'use client';

import { useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export interface ActiveBloodRequest {
  id: string;
  title: string;
  description: string;
  bloodGroup: string | null;
  unitsNeeded: number | null;
  urgency: 'critical' | 'urgent' | 'moderate' | null;
  hospital: string | null;
  latitude: number | null;
  longitude: number | null;
  expiresAt: string | null;
  createdAt: string;
}

const SELECT_COLUMNS =
  'id, title, description, blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, created_at';

export function useActiveBloodRequests() {
  const [requests, setRequests] = useState<ActiveBloodRequest[] | null>(null);

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    let cancelled = false;

    async function fetchActive() {
      const { data, error } = await client
        .from('posts')
        .select(SELECT_COLUMNS)
        .eq('category', 'blood-request')
        .eq('status', 'active')
        .or('expires_at.is.null,expires_at.gt.now()')
        .order('created_at', { ascending: false })
        .limit(20);

      if (cancelled) return;
      setRequests(error ? [] : (data as ActiveBloodRequest[] ?? []));
    }

    fetchActive();

    const channel = client
      .channel('home-blood-requests')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts', filter: 'category=eq.blood-request' },
        () => { fetchActive(); }
      )
      .subscribe();

    return () => {
      cancelled = true;
      client.removeChannel(channel);
    };
  }, []);

  return requests;
}
