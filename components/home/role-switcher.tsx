'use client';

import { cn } from '@/lib/utils';
import { GraduationCap, Users } from 'lucide-react';

export type HomeMode = 'student' | 'volunteer';

interface RoleSwitcherProps {
  mode: HomeMode;
  onChange: (mode: HomeMode) => void;
}

export function RoleSwitcher({ mode, onChange }: RoleSwitcherProps) {
  return (
    <div
      className="ls-mode-switcher"
      data-interactive="true"
      role="tablist"
      aria-label="Home mode"
    >
      <button
        type="button"
        onClick={() => onChange('student')}
        className={cn(
          'ls-mode-switcher-tab',
          mode === 'student' ? 'ls-mode-switcher-tab--active' : 'ls-mode-switcher-tab--inactive'
        )}
        role="tab"
        aria-selected={mode === 'student'}
      >
        <GraduationCap className="h-3.5 w-3.5" />
        Student
      </button>
      <button
        type="button"
        onClick={() => onChange('volunteer')}
        className={cn(
          'ls-mode-switcher-tab',
          mode === 'volunteer' ? 'ls-mode-switcher-tab--active ls-mode-switcher-tab--volunteer' : 'ls-mode-switcher-tab--inactive'
        )}
        role="tab"
        aria-selected={mode === 'volunteer'}
      >
        <Users className="h-3.5 w-3.5" />
        Volunteer
      </button>
      <div
        className={cn(
          'ls-mode-switcher-indicator',
          mode === 'volunteer' && 'ls-mode-switcher-indicator--right'
        )}
      />
    </div>
  );
}
