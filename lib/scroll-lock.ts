// Single coordinator for body scroll locks. Every feature that needs to lock
// page scrolling registers a named lock here instead of writing
// document.body.style directly, so concurrent locks (entry flow, onboarding,
// modals) can never fight each other and locks can never leak.

const locks = new Set<string>();

function apply(): void {
  if (typeof document === 'undefined') return;
  if (locks.size > 0) {
    document.body.style.overflowY = 'hidden';
    document.body.style.overflowX = 'hidden';
  } else {
    document.body.style.overflowY = 'auto';
    document.body.style.overflowX = 'hidden';
  }
}

export function lockScroll(key: string): void {
  locks.add(key);
  apply();
}

export function unlockScroll(key: string): void {
  locks.delete(key);
  apply();
}

// Called after route changes. If no dialog is actually open, drops any stale
// overlay locks and restores body scrolling directly — an overlay that
// unmounted without its exit animation (e.g. mid-navigation) can otherwise
// leave the body stuck on overflow: hidden.
export function releaseStaleOverlayLocks(): void {
  if (typeof document === 'undefined') return;
  const openOverlays = document.querySelectorAll('[data-state="open"][role="dialog"]').length;
  if (openOverlays > 0) return;
  for (const key of Array.from(locks)) {
    if (key.startsWith('overlay:')) locks.delete(key);
  }
  apply();
}
