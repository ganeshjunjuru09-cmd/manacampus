'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Droplet, MapPin, Clock, X, ArrowRight, AlertTriangle } from 'lucide-react';
import type { ActiveBloodRequest } from '@/hooks/use-active-blood-requests';

const URGENCY_STYLES: Record<
  NonNullable<ActiveBloodRequest['urgency']>,
  { label: string; badge: string; dot: string }
> = {
  critical: { label: 'Critical', badge: 'bg-red-50 text-red-700 ring-red-200', dot: '#dc2626' },
  urgent: { label: 'Urgent', badge: 'bg-amber-50 text-amber-700 ring-amber-200', dot: '#d97706' },
  moderate: { label: 'Moderate', badge: 'bg-blue-50 text-blue-700 ring-blue-200', dot: '#0879E8' },
};

function expiryLabel(expiresAt: string | null): string | null {
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (ms <= 0) return null;
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 48) return `expires in ${hours}h`;
  return `expires in ${Math.floor(hours / 24)}d`;
}

export function BloodDonationMap({ requests }: { requests: ActiveBloodRequest[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Only rows the poster geotagged appear on the map; all active requests always get alerts.
  const mapped = useMemo(
    () => requests.filter((r) => r.latitude != null && r.longitude != null),
    [requests]
  );
  const selected = mapped.find((r) => r.id === selectedId) ?? null;

  const positions = useMemo(() => {
    if (mapped.length === 0) return [];
    const lats = mapped.map((r) => r.latitude!);
    const lngs = mapped.map((r) => r.longitude!);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const latSpan = Math.max(maxLat - minLat, 0.02);
    const lngSpan = Math.max(maxLng - minLng, 0.02);
    return mapped.map((r) => ({
      request: r,
      x: 10 + ((r.longitude! - minLng + lngSpan * 0.15) / (lngSpan * 1.3)) * 80,
      y: 10 + (1 - (r.latitude! - minLat + latSpan * 0.15) / (latSpan * 1.3)) * 80,
    }));
  }, [mapped]);

  if (requests.length === 0) return null;

  return (
    <section aria-label="Active blood donation requests" className="px-4">
      <div className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-rose-100 bg-rose-50 px-4 py-2.5">
          <Droplet className="h-4 w-4 text-red-600" />
          <h2 className="text-sm font-bold text-red-900">
            {requests.length} active blood request{requests.length > 1 ? 's' : ''} near you
          </h2>
        </div>

        {mapped.length > 0 && (
          <div className="relative h-[38dvh] min-h-48 bg-blue-50" data-interactive="true">
            <svg className="h-full w-full" role="img" aria-label="Map of active blood request locations">
              <defs>
                <pattern id="blood-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#bfdbfe" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#blood-grid)" />
              <path
                d={`M -40 ${38 + positions.length * 2} Q 30 ${30}, 50 ${44} T 140 ${40 + positions.length * 3}`}
                fill="none"
                stroke="#93c5fd"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {positions.map(({ request, x, y }) => {
                const dot = URGENCY_STYLES[request.urgency ?? 'moderate'].dot;
                const isSel = request.id === selectedId;
                return (
                  <g
                    key={request.id}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => setSelectedId(isSel ? null : request.id)}
                    className="cursor-pointer"
                  >
                    {isSel && <circle r="14" fill={dot} opacity="0.2" className="animate-ping" />}
                    <circle r={isSel ? 9 : 7} fill={dot} stroke="white" strokeWidth="2" />
                    <text
                      x="0" y="3.5" textAnchor="middle"
                      className="pointer-events-none select-none fill-white text-[8px] font-bold"
                    >
                      {request.bloodGroup ?? '!'}
                    </text>
                  </g>
                );
              })}
            </svg>

            {selected && (
              <div
                className="absolute inset-x-2 bottom-2 rounded-xl border border-rose-100 bg-white/95 p-3 shadow-lg backdrop-blur"
                data-interactive="true"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{selected.title}</p>
                    {selected.hospital && (
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {selected.hospital}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="rounded p-1 text-muted-foreground hover:bg-muted"
                    aria-label="Close request details"
                    data-interactive="true"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <Link
                  href="/services/blood-donation"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
                  style={{ color: '#0879E8' }}
                  data-interactive="true"
                >
                  View full request <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="divide-y divide-rose-50">
          {requests.map((r) => {
            const u = URGENCY_STYLES[r.urgency ?? 'moderate'];
            const exp = expiryLabel(r.expiresAt);
            return (
              <div key={r.id} className="flex items-start gap-3 px-4 py-3">
                <span
                  className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-red-50 text-red-700"
                  aria-hidden="true"
                >
                  <span className="text-xs font-extrabold leading-none">{r.bloodGroup ?? '—'}</span>
                  <span className="text-[8px] font-medium leading-none text-red-400">
                    {r.unitsNeeded ? `${r.unitsNeeded}u` : ''}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${u.badge}`}>
                      {u.label}
                    </span>
                    {exp && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-muted-foreground">
                        <Clock className="h-3 w-3" /> {exp}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-foreground">
                    {r.unitsNeeded ? `${r.unitsNeeded} unit${r.unitsNeeded > 1 ? 's' : ''} needed` : r.title}
                    {r.hospital ? ` — ${r.hospital}` : ''}
                  </p>
                </div>
                <Link
                  href="/services/blood-donation"
                  className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: '#0879E8' }}
                  data-interactive="true"
                >
                  View <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            );
          })}
        </div>

        {mapped.length < requests.length && (
          <p className="flex items-center gap-1.5 border-t border-rose-50 px-4 py-2 text-[10px] text-muted-foreground">
            <AlertTriangle className="h-3 w-3" />
            {requests.length - mapped.length} request{requests.length - mapped.length > 1 ? 's' : ''} not shown on map (location not provided)
          </p>
        )}
      </div>
    </section>
  );
}
