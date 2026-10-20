export function RouteLoading() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background" aria-busy="true" aria-live="polite">
      {/* Top bar skeleton */}
      <div className="flex items-center gap-3 border-b border-border/40 bg-card px-4 py-3">
        <div className="ls-shimmer-block ls-shimmer-block--circle" style={{ width: '2rem', height: '2rem' }} />
        <div className="ls-shimmer-block ls-shimmer-block--pill" style={{ width: '8rem', height: '1.25rem' }} />
        <div className="flex-1" />
        <div className="ls-shimmer-block ls-shimmer-block--circle" style={{ width: '2rem', height: '2rem' }} />
      </div>

      {/* Body skeleton */}
      <div className="flex flex-col gap-3 p-4">
        <div className="ls-shimmer-block ls-shimmer-block--rect-wide" style={{ height: '2.5rem' }} />
        <div className="ls-shimmer-block ls-shimmer-block--rect" style={{ height: '5rem' }} />
        <div className="ls-shimmer-block ls-shimmer-block--rect" style={{ height: '5rem' }} />
        <div className="ls-shimmer-block ls-shimmer-block--rect" style={{ height: '5rem' }} />
        <div className="ls-shimmer-block ls-shimmer-block--rect-short" style={{ height: '4rem' }} />
      </div>
    </div>
  );
}
