'use client';

import { WifiOff, RotateCw } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/use-online-status';
import { useState, useEffect } from 'react';

export function OfflineBanner() {
  const online = useOnlineStatus();
  const [showRetry, setShowRetry] = useState(false);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    if (!online) {
      setShowRetry(false);
    }
  }, [online]);

  if (online) return null;

  const handleRetry = () => {
    setRetrying(true);
    window.location.reload();
  };

  return (
    <div className="ls-offline-banner" role="alert" aria-live="assertive">
      <div className="ls-offline-banner-content">
        <WifiOff className="h-4 w-4 shrink-0" />
        <span className="ls-offline-banner-text">
          No internet connection. Showing cached content.
        </span>
        {showRetry ? (
          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying}
            className="ls-offline-banner-retry"
          >
            <RotateCw className="h-3.5 w-3.5" />
            {retrying ? 'Retrying…' : 'Retry'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowRetry(true)}
            className="ls-offline-banner-retry"
          >
            <RotateCw className="h-3.5 w-3.5" />
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
