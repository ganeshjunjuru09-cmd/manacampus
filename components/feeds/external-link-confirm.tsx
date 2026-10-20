'use client';

import { useState, useCallback, type ReactNode } from 'react';
import { ExternalLink, AlertTriangle, X } from 'lucide-react';

interface ConfirmState {
  url: string;
  resolve: ((ok: boolean) => void) | null;
}

let confirmFn: ((url: string) => Promise<boolean>) | null = null;

export function confirmExternalLink(url: string): Promise<boolean> {
  if (confirmFn) return confirmFn(url);
  window.open(url, '_blank');
  return Promise.resolve(true);
}

export function isExternalLink(href: string): boolean {
  if (!href) return false;
  if (href.startsWith('/')) return false;
  if (href.startsWith('#')) return false;
  return /^https?:\/\//i.test(href);
}

export function ExternalLinkProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ConfirmState>({ url: '', resolve: null });

  const confirm = useCallback((url: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setState({ url, resolve });
    });
  }, []);

  confirmFn = confirm;

  const handleClose = useCallback((ok: boolean) => {
    setState((prev) => {
      prev.resolve?.(ok);
      return { url: '', resolve: null };
    });
  }, []);

  let displayUrl = state.url;
  try {
    const u = new URL(state.url);
    displayUrl = u.hostname + (u.pathname !== '/' ? u.pathname : '');
  } catch {
    // keep raw
  }

  return (
    <>
      {children}
      {state.url && (
        <div className="ls-ext-link-overlay" onClick={() => handleClose(false)}>
          <div className="ls-ext-link-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ls-ext-link-close"
              onClick={() => handleClose(false)}
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="ls-ext-link-icon">
              <ExternalLink className="h-7 w-7" />
            </div>
            <h3 className="ls-ext-link-title">Leaving ManaCampus</h3>
            <p className="ls-ext-link-desc">
              You&apos;re about to visit an external website. We are not responsible for the content on that page.
            </p>
            <div className="ls-ext-link-url-box">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="ls-ext-link-url">{displayUrl}</span>
            </div>
            <p className="ls-ext-link-note">
              Only continue if you trust this link.
            </p>
            <div className="ls-ext-link-buttons">
              <button
                type="button"
                className="ls-ext-link-cancel"
                onClick={() => handleClose(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ls-ext-link-continue"
                onClick={() => handleClose(true)}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
