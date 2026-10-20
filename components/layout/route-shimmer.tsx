'use client';

export function RouteShimmer() {
  return (
    <div className="ls-route-shimmer" aria-hidden="true">
      <div className="ls-route-shimmer-topbar">
        <div className="ls-shimmer-block ls-shimmer-block--circle" />
        <div className="ls-shimmer-block ls-shimmer-block--pill" />
        <div className="ls-shimmer-block ls-shimmer-block--circle" />
      </div>
      <div className="ls-route-shimmer-body">
        <div className="ls-shimmer-block ls-shimmer-block--rect-wide" />
        <div className="ls-shimmer-block ls-shimmer-block--rect" />
        <div className="ls-shimmer-block ls-shimmer-block--rect" />
        <div className="ls-shimmer-block ls-shimmer-block--rect-short" />
      </div>
    </div>
  );
}
