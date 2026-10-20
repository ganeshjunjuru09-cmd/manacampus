'use client';

export function LogoShimmerLoader({ fullScreen = true }: { fullScreen?: boolean }) {
  const content = (
    <div className="ls-logo-shimmer-wrap">
      <div className="ls-logo-shimmer-icon">
        <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
          <path
            d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.5l2 2 4-4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="ls-logo-shimmer-bar" />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="ls-logo-shimmer-screen">{content}</div>
    );
  }

  return content;
}
