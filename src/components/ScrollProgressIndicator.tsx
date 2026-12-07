import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollProgressIndicatorProps {
  backToTopLabel: string;
  progressLabel: string;
}

const CIRCLE_SIZE = 52;
const STROKE_WIDTH = 2.75;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ScrollProgressIndicator({
  backToTopLabel,
  progressLabel,
}: ScrollProgressIndicatorProps) {
  const topBarRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const percentTextRef = useRef<HTMLSpanElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const percent = Math.round(ratio * 100);

      if (topBarRef.current) {
        topBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(
          CIRCUMFERENCE * (1 - ratio)
        );
      }

      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${percent}%`;
      }

      if (buttonRef.current) {
        buttonRef.current.setAttribute('aria-valuenow', String(percent));
      }

      const shouldShow = scrollTop > 140;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Top Hairline Gold Reading & Scroll Progress Ribbon */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-[#D4A359]/10 pointer-events-none"
      >
        <div
          ref={topBarRef}
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="h-full w-full bg-gradient-to-r from-[#8C5327] via-[#D4A359] to-[#F3CF8A] shadow-[0_0_10px_rgba(212,163,89,0.55)] will-change-transform"
        />
      </div>

      {/* Bottom-Right Circular Scroll Progress Ring & Back-to-Top Dial */}
      <button
        ref={buttonRef}
        type="button"
        onClick={handleScrollToTop}
        role="progressbar"
        aria-label={`${backToTopLabel} (${progressLabel})`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        title={backToTopLabel}
        className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#18120E]/96 text-[#F5EFE6] shadow-xl shadow-black/55 inline-flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0B09] focus-visible:ring-[#D4A359] ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <svg
          width={CIRCLE_SIZE}
          height={CIRCLE_SIZE}
          viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}
          className="w-full h-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="rgba(212, 163, 89, 0.2)"
            strokeWidth={STROKE_WIDTH}
          />
          <circle
            ref={ringRef}
            cx={CIRCLE_SIZE / 2}
            cy={CIRCLE_SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="#D4A359"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>

        <span className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 pointer-events-none">
          <ArrowUp
            className="w-3.5 h-3.5 text-[#F5EFE6] group-hover:text-[#D4A359] group-hover:-translate-y-0.5 transition-all duration-150"
            strokeWidth={2.2}
          />
          <span
            ref={percentTextRef}
            className="text-[10px] font-semibold leading-none text-[#D4A359] tabular-nums"
          >
            0%
          </span>
        </span>
      </button>
    </>
  );
}
