"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

export default function LoopVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const reduceMotion = useSyncExternalStore(subscribe, getReducedMotion, () => true);

  return (
    <video
      key={reduceMotion ? poster : src}
      src={reduceMotion ? undefined : src}
      poster={poster}
      autoPlay={!reduceMotion}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-[1.2s] motion-safe:ease-[var(--ease-out-expo)] motion-safe:group-hover:scale-[1.06]"
    />
  );
}
