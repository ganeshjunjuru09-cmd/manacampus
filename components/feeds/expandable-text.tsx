'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ExpandableTextProps {
  text: string;
  clampLines?: number;
  maxLines?: number;
  className?: string;
}

export function ExpandableText({
  text,
  clampLines = 9,
  maxLines = 14,
  className,
}: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  // Detect whether the text exceeds clampLines when collapsed
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const measure = () => {
      setIsClamped(el.scrollHeight > el.clientHeight + 1);
    };

    const frame = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [text, clampLines]);

  const currentClamp = expanded ? maxLines : clampLines;

  return (
    <div className={cn('ls-expandable-text', className)}>
      <p
        ref={textRef}
        className="text-sm leading-relaxed text-foreground/80"
        style={{
          WebkitLineClamp: currentClamp,
          display: '-webkit-box',
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {text}
      </p>
      {isClamped && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="ls-expandable-toggle"
          data-interactive="true"
        >
          Read more
        </button>
      )}
      {expanded && (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="ls-expandable-toggle"
          data-interactive="true"
        >
          Read less
        </button>
      )}
    </div>
  );
}
