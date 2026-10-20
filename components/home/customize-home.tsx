'use client';

import { useState, useEffect } from 'react';
import {
  X,
  ChevronUp,
  ChevronDown,
  Eye,
  EyeOff,
  RotateCcw,
  Settings2,
} from 'lucide-react';
import { useHomeSections } from '@/hooks/use-home-sections';
import { cn } from '@/lib/utils';

interface CustomizeHomeProps {
  open: boolean;
  onClose: () => void;
}

export function CustomizeHome({ open, onClose }: CustomizeHomeProps) {
  const { sections, toggleVisible, moveUp, moveDown, reset } = useHomeSections();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || !open) return null;

  return (
    <div className="ls-customize-overlay" onClick={onClose}>
      <div
        className="ls-customize-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Customize home screen"
        aria-modal="true"
      >
        <div className="ls-customize-header">
          <div className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-primary" />
            <h2 className="text-base font-bold text-foreground">Customize Home</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ls-customize-close"
            aria-label="Close customization"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="ls-customize-desc">
          Toggle sections on or off and reorder them. Essential sections like
          navigation and safety notices stay visible.
        </p>

        <div className="ls-customize-list">
          {sections.map((section, idx) => (
            <div
              key={section.id}
              className={cn(
                'ls-customize-row',
                !section.visible && 'ls-customize-row--hidden'
              )}
            >
              <div className="ls-customize-row-info">
                <span className="ls-customize-row-label">{section.label}</span>
              </div>
              <div className="ls-customize-row-actions">
                <button
                  type="button"
                  onClick={() => moveUp(section.id)}
                  disabled={idx === 0}
                  className="ls-customize-btn"
                  aria-label={`Move ${section.label} up`}
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(section.id)}
                  disabled={idx === sections.length - 1}
                  className="ls-customize-btn"
                  aria-label={`Move ${section.label} down`}
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleVisible(section.id)}
                  className={cn(
                    'ls-customize-btn ls-customize-toggle',
                    section.visible
                      ? 'ls-customize-toggle--on'
                      : 'ls-customize-toggle--off'
                  )}
                  aria-label={section.visible ? `Hide ${section.label}` : `Show ${section.label}`}
                  role="switch"
                  aria-checked={section.visible}
                >
                  {section.visible ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={reset}
          className="ls-customize-reset"
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Default
        </button>
      </div>
    </div>
  );
}
