'use client';

import { useEffect, useRef, useState } from 'react';

// The row spans the frieze below it, x 20 to 420, with the outer dentils flush to its ends: 13 blocks and 12 gaps,
// each 16 wide, so the row is symmetrical about the centre line at x 220.
const COUNT = 13;
const ROW_START = 20;
const DENTIL_WIDTH = 16;
const GAP = 16;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

/**
 * Delay before each dentil drops in. The gaps shrink along the row, so it starts deliberate and finishes quickly
 * instead of ticking at a fixed rate.
 */
const delays = Array.from({ length: COUNT }, (_, i) => Math.round(420 * (1 - (1 - i / (COUNT - 1)) ** 1.6)));

/**
 * A cornice with its row of dentils. The dentils drop into place the first time the drawing scrolls into view. It
 * renders complete on the server and only hides the dentils if it mounts below the fold, so it never shows a gap.
 */
export function DentilDrawing() {
  const ref = useRef<SVGSVGElement>(null);
  const [state, setState] = useState<'static' | 'waiting' | 'shown'>('static');

  useEffect(() => {
    const svg = ref.current;
    if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (svg.getBoundingClientRect().top < window.innerHeight) return;

    setState('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setState('shown');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 440 180"
      role="img"
      aria-label="A cornice with a row of dentil blocks beneath it"
      className="text-foreground w-full">
      {/* The dentils, drawn first so they drop out from behind the cornice. */}
      {delays.map((delay, i) => (
        <rect
          key={i}
          x={ROW_START + i * (DENTIL_WIDTH + GAP)}
          y="62"
          width={DENTIL_WIDTH}
          height="26"
          rx="1"
          className="fill-brand"
          style={
            state === 'waiting'
              ? { opacity: 0, transform: 'translateY(-10px)' }
              : state === 'shown'
                ? {
                    transition: `opacity 300ms ${EASE_OUT} ${delay}ms, transform 500ms ${EASE_OUT} ${delay}ms`,
                  }
                : undefined
          }
        />
      ))}
      {/* Cornice, overhanging the wall below. */}
      <rect x="0" y="16" width="440" height="30" rx="2" className="fill-current" />
      <rect x="10" y="50" width="420" height="8" rx="1" className="fill-current opacity-60" />
      {/* Frieze and architrave. */}
      <rect x="20" y="92" width="400" height="6" rx="1" className="fill-current opacity-60" />
      <rect x="20" y="102" width="400" height="34" rx="1" className="fill-current opacity-15" />
      <rect x="20" y="140" width="400" height="4" rx="1" className="fill-current opacity-40" />
      <rect x="20" y="148" width="400" height="16" rx="1" className="fill-current opacity-15" />
    </svg>
  );
}
