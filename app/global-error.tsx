'use client';

import { useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        <div
          style={{
            display: 'flex',
            minHeight: '100dvh',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            textAlign: 'center',
            backgroundColor: '#f5f8fc',
          }}
        >
          <div
            style={{
              marginBottom: '1rem',
              display: 'flex',
              height: '3.5rem',
              width: '3.5rem',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              backgroundColor: '#fee2e2',
            }}
          >
            <RefreshCw style={{ height: '1.75rem', width: '1.75rem', color: '#dc2626' }} />
          </div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#152238' }}>
            Something went wrong
          </h2>
          <p style={{ marginTop: '0.375rem', maxWidth: '24rem', fontSize: '0.875rem', color: '#64748b' }}>
            An unexpected error occurred. Please try refreshing the page.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '1.25rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              borderRadius: '0.5rem',
              backgroundColor: '#0d4e4a',
              padding: '0.625rem 1rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <RefreshCw style={{ height: '1rem', width: '1rem' }} />
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
