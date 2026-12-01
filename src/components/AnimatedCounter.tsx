import React, { useEffect, useRef, useState } from 'react';
import { formatNumberLocale } from '../data/impactData';
import type { Lang } from '../types/ngo';

export function AnimatedCounter({
  value,
  lang,
  reduceMotion,
  className = '',
}: {
  value: number;
  lang: Lang;
  reduceMotion: boolean;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const hasAnimatedRef = useRef<boolean>(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayValue(value);
      hasAnimatedRef.current = true;
      return;
    }

    const node = elRef.current;
    if (!node || hasAnimatedRef.current) {
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(value);
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            const startVal = Math.round(value * 0.55);
            const duration = 700;
            const start = performance.now();
            const step = (now: number) => {
              const elapsed = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - elapsed, 3);
              setDisplayValue(Math.round(startVal + eased * (value - startVal)));
              if (elapsed < 1) {
                rafId = requestAnimationFrame(step);
              } else {
                setDisplayValue(value);
              }
            };
            rafId = requestAnimationFrame(step);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, reduceMotion]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {formatNumberLocale(displayValue, lang)}
    </span>
  );
}
