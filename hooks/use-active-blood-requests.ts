'use client';

import { useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

export interface ActiveBloodRequest {
  id: string;
  title: string;
  content: string;
  fullContent: string | null;
  bloodGroup: string | null;
  unitsNeeded: number | null;
  urgency: 'critical' | 'urgent' | 'moderate' | null;
  hospital: string | null;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  expiresAt: string | null;
  createdAt: string;
}

const SELECT_COLUMNS =
  'id, title, content, full_content, location, blood_group, units_needed, urgency, hospital, latitude, longitude, expires_at, created_at';

export function useActiveBloodRequests() {
  const [requests, setRequests] = useState<ActiveBloodRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    let cancelled = false;

    async function fetchActive() {
      // PostgREST rejects now() in filters — pass a literal ISO timestamp
      const nowIso = new Date().toISOString();
      const { data, error: queryError } = await client
        .from('posts')
        .select(SELECT_COLUMNS)
        .eq('category', 'blood-request')
        .eq('status', 'active')
        .not('blood_group', 'is', null)
        .not('units_needed', 'is', null)
        .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
        .order('created_at', { ascending: false })
        .limit(20);

      if (cancelled) return;
      if (queryError || !data) {
        console.error('[blood-requests] query failed:', queryError?.message, queryError?.details, queryError?.hint);
        setError(queryError?.message ?? 'Unknown query error');
        setRequests([]);
        return;
      }
      setError(null);
      setRequests(
        data.map((row) => ({
          id: row.id as string,
          title: row.title as string,
          content: (row.content as string | null) ?? '',
          fullContent: (row.full_content as string | null) ?? null,
          location: (row.location as string | null) ?? null,
          bloodGroup: (row.blood_group as string | null) ?? null,
          unitsNeeded: (row.units_needed as number | null) ?? null,
          urgency: (row.urgency as ActiveBloodRequest['urgency']) ?? null,
          hospital: (row.hospital as string | null) ?? null,
          latitude: (row.latitude as number | null) ?? null,
          longitude: (row.longitude as number | null) ?? null,
          expiresAt: (row.expires_at as string | null) ?? null,
          createdAt: row.created_at as string,
        }))
      );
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

  return { requests, error };
}
