"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Word-by-word reveal: each word fades in from blur(5px) and a small
 * vertical offset, staggered — the signature heading animation.
 * `parts` lets a heading mix tones, e.g. a black lead and a muted tail.
 */
export function WordReveal({
  parts,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
  ready = true,
}: {
  parts: { text: string; className?: string; br?: boolean }[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  ready?: boolean;
}) {
  const Tag = as;
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const show = ready && (immediate || inView);
  let i = 0;

  return (
    <Tag ref={ref} className={className}>
      {parts.map((part, p) => (
        <span key={p} className={part.className}>
          {part.text.split(" ").map((word, w, arr) => {
            const idx = i++;
            return (
              <span key={w}>
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { opacity: 0, filter: "blur(5px)", y: 12 }}
                  animate={show ? { opacity: 1, filter: "blur(0px)", y: 0 } : undefined}
                  transition={{ duration: 0.7, ease: EASE, delay: delay + idx * stagger }}
                >
                  {word}
                </motion.span>
                {w < arr.length - 1 ? " " : ""}
              </span>
            );
          })}
          {part.br ? <br /> : p < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/** Fade + rise into place when scrolled into view. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  y = 24,
  immediate = false,
  ready = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  ready?: boolean;
  as?: "div" | "li" | "article" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const vis = { opacity: 1, y: 0 };
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      {...(immediate ? { animate: ready ? vis : undefined } : { whileInView: ready ? vis : undefined })}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const defaultFormat = (n: number) => Math.round(n).toLocaleString("en-US");

/** Number that settles at its final value when the count finishes or leaves view. */
export function Counter({
  to,
  from = 0,
  suffix = "",
  duration = 1.8,
  className = "",
  format = defaultFormat,
}: {
  to: number;
  from?: number;
  suffix?: string;
  duration?: number;
  className?: string;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const animatedValue = useRef<number | null>(null);
  const inView = useInView(ref, { amount: "all" });
  const reduce = useReducedMotion();
  const finalText = `${format(to)}${suffix}`;

  // Writes straight to the DOM node so counting doesn't re-render React.
  useEffect(() => {
    if (!inView || reduce || !ref.current || animatedValue.current === to) return;
    animatedValue.current = to;
    const node = ref.current;
    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${format(v)}${suffix}`;
      },
      onComplete: () => { node.textContent = finalText; },
    });
    return () => {
      controls.stop();
      node.textContent = finalText;
    };
  }, [inView, to, from, suffix, duration, reduce, format, finalText]);

  return (
    <span className={`tabular-nums ${className}`}>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true">{finalText}</span>
    </span>
  );
}

/** Horizontal bar that grows to `pct` when in view. */
export function Bar({ pct, className = "" }: { pct: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`h-[3px] w-full bg-black/10 ${className}`}>
      <motion.div
        className="h-full origin-left bg-current"
        style={{ width: `${pct}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
      />
    </div>
  );
}

/**
 * Background image layer that drifts slower than the page (parallax)
 * and slowly zooms while its section scrolls through the viewport.
 */
export function ParallaxLayer({
  children,
  className = "",
  distance = 120,
  zoom = 0.08,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  zoom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const scale = useTransform(scrollYProgress, [0, 1], [1 + zoom, 1]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute -inset-y-[140px] inset-x-0 will-change-transform"
        style={reduce ? undefined : { y, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Hero-specific parallax: content drifts down + image scales as you scroll away. */
export function HeroParallax({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 260]);
  const scale = useTransform(scrollY, [0, 900], [1.08, 1.2]);
  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      initial={reduce ? false : { scale: 1.25, opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, ease: EASE }}
      style={reduce ? undefined : { y, scale }}
    >
      {children}
    </motion.div>
  );
}
