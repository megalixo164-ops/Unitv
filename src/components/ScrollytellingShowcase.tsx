import React, { useEffect, useRef } from 'react';

/**
 * Lightweight section wrapper that preserves active compositor animations
 * when scrolling up and down the page.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};

/**
 * Top Scroll Progress Indicator Bar in the official LeandroTV+ rainbow gradient.
 * Pure GPU-composited scaleX driven by passive scroll + rAF (zero motion/react
 * in the critical entry bundle and zero forced layout reads on mount).
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      style={{ transform: 'scaleX(0)' }}
      className="fixed top-0 left-0 right-0 h-1 z-[60] origin-left bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] via-50% to-[#00A8FF] pointer-events-none will-change-transform transition-transform duration-100 ease-out"
    />
  );
};
