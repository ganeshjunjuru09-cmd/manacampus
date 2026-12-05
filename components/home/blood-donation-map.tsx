'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import 'leaflet/dist/leaflet.css';
import type * as LeafletNS from 'leaflet';
import { Droplet, MapPin, Clock, X, ArrowRight, AlertTriangle } from 'lucide-react';
import type { ActiveBloodRequest } from '@/hooks/use-active-blood-requests';

const EXPANDED_VH = 40;
const COLLAPSE_RANGE_PX = 200;

const URGENCY_STYLES: Record<
  NonNullable<ActiveBloodRequest['urgency']>,
  { label: string; badge: string; color: string }
> = {
  critical: {
    label: 'Critical',
    badge: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-100',
    color: '#dc2626',
  },
  urgent: {
    label: 'Urgent',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-100',
    color: '#d97706',
  },
  moderate: {
    label: 'Moderate',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-100',
    color: '#0879E8',
  },
};

function expiryLabel(expiresAt: string | null): string | null {
  if (!expiresAt) return null;
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (ms <= 0) return null;
  const hours = Math.floor(ms / 3_600_000);
  if (hours < 48) return `expires in ${hours}h`;
  return `expires in ${Math.floor(hours / 24)}d`;
}

// Measure the real rendered top bar (it grows by the safe-area inset on
// notched devices, so the CSS variable alone underestimates it).
function topOffsetPx(): number {
  const bar = document.querySelector('.ls-app-topbar');
  if (bar) {
    const bottom = bar.getBoundingClientRect().bottom;
    if (bottom > 0) return bottom;
  }
  const raw = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--ls-topbar-height')
  );
  return Number.isFinite(raw) ? raw : 56;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function BloodDonationMap({ requests }: { requests: ActiveBloodRequest[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mapWrapRef = useRef<HTMLDivElement | null>(null);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const markersRef = useRef<LeafletNS.LayerGroup | null>(null);
  const lastMapHeightRef = useRef(0);
  const pinnedRef = useRef(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [tilesFailed, setTilesFailed] = useState(false);

  // Only geotagged requests go on the map; all listed requests get alert rows.
  const positions = useMemo(
    () => requests.filter((r) => r.latitude != null && r.longitude != null),
    [requests]
  );
  const selected = positions.find((r) => r.id === selectedId) ?? null;

  useEffect(() => {
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  // Scroll-progress collapse: direct DOM writes only, so scrolling never
  // triggers a React re-render. The Leaflet instance is preserved; only its
  // size is resynced while the wrapper interpolates.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let ticking = false;
    let frame = 0;

    const apply = (p: number) => {
      const wrap = mapWrapRef.current;
      if (wrap) {
        wrap.style.height = `${(1 - p) * EXPANDED_VH}dvh`;
        const px = wrap.clientHeight;
        if (mapRef.current && Math.abs(px - lastMapHeightRef.current) > 2) {
          lastMapHeightRef.current = px;
          mapRef.current.invalidateSize({ pan: false });
        }
      }
      const sum = summaryRef.current;
      if (!sum) return;
      if (p >= 1 && !pinnedRef.current) {
        // Fully collapsed: pin the summary below the nav with position:fixed.
        // (position:sticky is structurally broken here — the swipe-pager panel
        // has overflow-x:hidden, making it a never-scrolling scroll container.)
        pinnedRef.current = true;
        const rect = card.getBoundingClientRect();
        sum.style.position = 'fixed';
        // Below the top bar's own stacking level so it can never cover it.
        sum.style.zIndex = '25';
        sum.style.top = `${topOffsetPx()}px`;
        sum.style.left = `${rect.left}px`;
        sum.style.width = `${rect.width}px`;
        sum.style.height = '44px';
        sum.style.opacity = '1';
        sum.style.pointerEvents = 'auto';
        if (spacerRef.current) spacerRef.current.style.height = '44px';
      } else if (p < 1 && pinnedRef.current) {
        pinnedRef.current = false;
        sum.style.position = '';
        sum.style.zIndex = '';
        sum.style.top = '';
        sum.style.left = '';
        sum.style.width = '';
        sum.style.height = `${Math.round(p * 44)}px`;
        sum.style.opacity = p.toFixed(2);
        sum.style.pointerEvents = p > 0.5 ? 'auto' : 'none';
        if (spacerRef.current) spacerRef.current.style.height = '0px';
      } else if (!pinnedRef.current) {
        sum.style.height = `${Math.round(p * 44)}px`;
        sum.style.opacity = p.toFixed(2);
        sum.style.pointerEvents = p > 0.5 ? 'auto' : 'none';
      }
    };

    const update = () => {
      ticking = false;
      // Reduced motion: skip interpolation entirely — keep the expanded layout.
      if (prefersReducedMotion()) {
        apply(0);
        return;
      }
      const rect = card.getBoundingClientRect();
      const boundary = topOffsetPx();
      const p = Math.min(1, Math.max(0, (boundary - rect.top) / COLLAPSE_RANGE_PX));
      apply(p);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(update);
    };

    apply(0);
    // Capture at the document level so the listener sees scrolling from
    // whichever container actually scrolls (main, panel, or window).
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (positions.length === 0 || !containerRef.current) return;
    let cancelled = false;

    (async () => {
      try {
        const L = await import('leaflet');
        if (cancelled) return;

        let map = mapRef.current;
        if (!map && containerRef.current) {
          map = L.map(containerRef.current, { scrollWheelZoom: false });
          const tiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
          });
          let failures = 0;
          tiles.on('tileerror', () => {
            failures += 1;
            if (failures >= 4) setTilesFailed(true);
          });
          tiles.addTo(map);
          mapRef.current = map;
          lastMapHeightRef.current = containerRef.current.clientHeight;
        }
        if (!map) return;

        markersRef.current?.remove();
        const group = L.layerGroup();
        for (const r of positions) {
          const color = URGENCY_STYLES[r.urgency ?? 'moderate'].color;
          const icon = L.divIcon({
            className: 'ls-blood-marker',
            html: `<span style="background:${color}">${r.bloodGroup ?? '!'}</span>`,
            iconSize: [34, 34],
            iconAnchor: [17, 17],
          });
          L.marker([r.latitude!, r.longitude!], { icon })
            .on('click', () => setSelectedId((prev) => (prev === r.id ? null : r.id)))
            .addTo(group);
        }
        group.addTo(map);
        markersRef.current = group;

        const lats = positions.map((r) => r.latitude!);
        const lngs = positions.map((r) => r.longitude!);
        if (positions.length === 1) {
          map.setView([lats[0], lngs[0]], 14);
        } else {
          map.fitBounds(
            [
              [Math.min(...lats), Math.min(...lngs)],
              [Math.max(...lats), Math.max(...lngs)],
            ],
            { padding: [24, 24] }
          );
        }
        // The container can settle after init (fonts/layout) — resync Leaflet
        // so tiles span the full viewport instead of a clipped square.
        setTimeout(() => map?.invalidateSize(), 150);
      } catch {
        if (!cancelled) setMapError('The map could not be loaded on this device.');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [positions]);

  if (requests.length === 0) return null;

  const first = requests[0];
  const firstUrgency = URGENCY_STYLES[first.urgency ?? 'moderate'];

  return (
    <section aria-label="Active blood donation requests">
      <div
        ref={cardRef}
        className="rounded-2xl border border-rose-200/70 bg-card shadow-sm dark:border-rose-900/50"
        style={{ overflow: 'clip' }}
      >
        <div className="flex items-center gap-2 border-b border-rose-200/70 bg-red-50 px-4 py-2.5 dark:border-rose-900/50 dark:bg-red-950/40">
          <Droplet className="h-4 w-4 text-red-600 dark:text-red-300" />
          <h2 className="text-sm font-bold text-red-900 dark:text-red-100">
            {requests.length} active blood request{requests.length > 1 ? 's' : ''} near you
          </h2>
        </div>

        {/* Compact summary — sticks below the top navigation once the card
            scrolls up; grows from 0 height so the expanded state is unchanged. */}
        <div
          ref={summaryRef}
          className="flex items-center gap-2 overflow-hidden border-b border-rose-200/70 bg-card px-4 backdrop-blur dark:border-rose-900/50"
          style={{
            height: 0,
            opacity: 0,
            pointerEvents: 'none',
          }}
          data-interactive="true"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-xs font-extrabold text-red-800 dark:bg-red-950 dark:text-red-100">
            {first.bloodGroup ?? '—'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-foreground">
              {first.unitsNeeded
                ? `${first.unitsNeeded} unit${first.unitsNeeded > 1 ? 's' : ''} of ${first.bloodGroup ?? ''} blood`
                : first.title}
            </p>
            <p className="truncate text-[10px] font-semibold text-foreground/70">
              {[firstUrgency.label, first.hospital].filter(Boolean).join(' · ')}
            </p>
          </div>
          <Link
            href="/services/blood-donation"
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
            style={{ backgroundColor: '#0879E8' }}
            data-interactive="true"
          >
            View
          </Link>
        </div>

        {/* Holds the summary's flow space while it is pinned fixed. */}
        <div ref={spacerRef} style={{ height: 0 }} aria-hidden="true" />

        {positions.length > 0 && (
          <div
            ref={mapWrapRef}
            className="relative overflow-hidden"
            style={{ height: `${EXPANDED_VH}dvh`, minHeight: 0 }}
            data-interactive="true"
          >
            <div ref={containerRef} className="ls-leaflet-container h-full w-full" />

            {(tilesFailed || mapError) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-muted text-center">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <p className="text-sm font-semibold text-foreground">
                  {mapError ?? 'Map tiles could not load'}
                </p>
                <p className="text-xs text-foreground/70">
                  Check your connection and try again. Request details are still listed below.
                </p>
              </div>
            )}

            {selected && (
              <div
                className="absolute inset-x-2 bottom-2 rounded-xl border border-rose-200/70 bg-card/95 p-3 shadow-lg backdrop-blur dark:border-rose-900/50"
                data-interactive="true"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{selected.title}</p>
                    {(selected.hospital || selected.location) && (
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-foreground/80">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">
                          {[selected.hospital, selected.location].filter(Boolean).join(', ')}
                        </span>
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="rounded p-1 text-foreground/70 hover:bg-muted hover:text-foreground"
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

        <div className="divide-y divide-rose-100 dark:divide-rose-900/40">
          {requests.map((r) => {
            const u = URGENCY_STYLES[r.urgency ?? 'moderate'];
            const exp = expiryLabel(r.expiresAt);
            return (
              <div key={r.id} className="flex items-start gap-3 px-4 py-3">
                <span
                  className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-100"
                  aria-hidden="true"
                >
                  <span className="text-sm font-extrabold leading-none">{r.bloodGroup ?? '—'}</span>
                  {r.unitsNeeded != null && (
                    <span className="mt-0.5 text-[9px] font-semibold leading-none text-red-600 dark:text-red-300">
                      {r.unitsNeeded} unit{r.unitsNeeded > 1 ? 's' : ''}
                    </span>
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${u.badge}`}>
                      {u.label}
                    </span>
                    {exp && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-foreground/70">
                        <Clock className="h-3 w-3" /> {exp}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-semibold text-foreground">
                    {r.unitsNeeded
                      ? `${r.unitsNeeded} unit${r.unitsNeeded > 1 ? 's' : ''} of ${r.bloodGroup ?? ''} blood needed`
                      : r.title}
                    {r.hospital ? ` — ${r.hospital}` : ''}
                  </p>
                  {r.content && (
                    <p className="mt-0.5 truncate text-xs font-medium text-foreground/70">{r.content}</p>
                  )}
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

        {positions.length < requests.length && (
          <p className="flex items-center gap-1.5 border-t border-rose-100 px-4 py-2 text-[10px] font-medium text-foreground/60 dark:border-rose-900/40">
            <AlertTriangle className="h-3 w-3" />
            {requests.length - positions.length} request{requests.length - positions.length > 1 ? 's' : ''} not shown on map (location not provided)
          </p>
        )}
      </div>
    </section>
  );
}
