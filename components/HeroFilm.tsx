"use client";

import { useState, useSyncExternalStore } from "react";
import { heroFilm } from "@/lib/content";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const portraitLayout = "(max-width: 767px), (orientation: portrait)";

function subscribe(onChange: () => void) {
  const queries = [reducedMotion, portraitLayout].map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

function getSource() {
  if (window.matchMedia(reducedMotion).matches) return null;
  return window.matchMedia(portraitLayout).matches ? heroFilm.mobile : heroFilm.desktop;
}

export default function HeroFilm({ onPlaying }: { onPlaying: () => void }) {
  const source = useSyncExternalStore<string | null | undefined>(subscribe, getSource, () => undefined);
  const [failedSource, setFailedSource] = useState<string>();

  if (source === undefined || source === null || source === failedSource) return null;

  return (
    <video
      key={source}
      src={source}
      autoPlay
      muted
      playsInline
      loop
      aria-hidden="true"
      onPlaying={(event) => {
        event.currentTarget.classList.remove("opacity-0");
        onPlaying();
      }}
      onError={() => setFailedSource(source)}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0"
    />
  );
}
