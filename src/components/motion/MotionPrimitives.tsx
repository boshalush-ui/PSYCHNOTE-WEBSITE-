import { ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Compositor-only scroll entrance using opacity + transform.
 * Uses amount: "some" so tall blocks on mobile viewports always reveal cleanly.
 */
export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 14,
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  className?: string;
}

/**
 * Precision tabular counter that animates smoothly into view once.
 */
export function AnimatedStat({
  value,
  suffix = "",
  className = "",
}: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 680;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    setDisplay(0);
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * Interactive button surface with calm cursor-tracked teal sheen on hover.
 * Strictly respects single-level elevation and subtle 1px hairline borders.
 */
export function SpotlightSurface({
  children,
  className = "",
  onClick,
}: SpotlightSurfaceProps) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
      active: true,
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, rgba(14, 116, 144, 0.11), transparent 70%)`,
        }}
      />
      <span className="relative z-10 flex flex-col justify-between h-full w-full">
        {children}
      </span>
    </button>
  );
}

/**
 * Hairline scroll progress indicator pinned to the bottom edge of the header.
 * Pure compositor scaleX animation.
 */
export function ScrollProgressHairline() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="origin-start absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0E7490] via-teal-400 to-[#0B2340] dark:from-teal-500 dark:via-cyan-300 dark:to-teal-600 pointer-events-none"
    />
  );
}
